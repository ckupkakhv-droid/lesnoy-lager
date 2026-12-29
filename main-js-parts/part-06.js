// @camp-part
var CAMP_REVEALS195 = Object.freeze({
  "river.road": ["build", "riverroad", "riverdepot", ["Дорога к реке открыта", "Road to the river is open"], ["Привези доски на речной склад. Во дворе из них сделают балки.", "Bring planks to the river depot. The yard turns them into beams."], ["К речному складу", "To the river depot"]],
  "river.deck": ["build", "riverdeck", "rivernext", ["Эстакада готова", "Receiving deck complete"], ["Приёмка работает. Следом бригада соберёт пильный зал.", "The receiving deck is open. The saw hall comes next."], ["Дальше по стройке", "Next building step"]],
  "river.saw": ["build", "riversaw", "rivernext", ["Пильный зал готов", "Saw hall complete"], ["Балки пилятся быстрее. Теперь можно надстроить второй этаж.", "Beams are sawn faster. The loft can now be added."], ["Дальше по стройке", "Next building step"]],
  "river.loft": ["build", "riverloft", "rivernext", ["Второй этаж готов", "Timber loft complete"], ["Во дворе больше места. Для навеса нужны балки и железные скобы.", "The yard has more room. The drying shed needs beams and iron brackets."], ["Дальше по стройке", "Next building step"]],
  "river.dryer": ["build", "riverdryer", "rivernext", ["Сушильный навес готов", "Drying shed complete"], ["Дубовые доски уже можно сушить для первого стола.", "Oak planks can now dry for the first table."], ["Дальше по стройке", "Next building step"]],
  "river.joinery": ["build", "riverjoinery", "rivernext", ["Столярный цех готов", "Joinery complete"], ["Две сухие доски и скоба превратятся в обеденный стол.", "Two dry planks and an iron bracket make a dining table."], ["К первому заказу", "To the first order"]],
  "river.table": ["mechanic", "rivertable", "rivertable", ["Первый стол готов", "First table ready"], ["Забери стол у цеха и отвези в столовую.", "Pick up the table at the workshop and take it to the mess hall."], ["К столу", "To the table"]],
  "river.sale": ["receipt", "riversale", "riverhome", ["Столовая приняла первый стол", "First table delivered"], ["Заказ оплачен. Теперь можно обставлять дом речной бригады.", "The order is paid. You can now furnish the river crew’s house."], ["К дому бригады", "To the crew’s house"]],
  "north.rail": ["build", "northrail", "northwoods", ["Северная ветка открыта", "Northern line is open"], ["Поднеси брёвна к площадке у разъезда. Поезд заберёт их в лагерь.", "Bring logs to the siding bay. The train will carry them to camp."], ["К разъезду", "To the siding"]],
  "north.logs": ["cargo", "northlogs", "northcamp", ["Первые брёвна доехали", "First logs delivered"], ["Лагерь принял груз с Северной ветки. Теперь поезд может возить брёвна регулярно.", "Camp has accepted its first load from the northern line. The train can now run regular deliveries."], ["К приёмке", "To receiving"]],
  "north.mill": ["build", "northmill", "northmill", ["Цех в Ключевом бору готов", "Springwood mill is ready"], ["Подай брёвна на дальнюю площадку. Обеды для смены привозит поезд.", "Drop logs at the far bay. The train brings meals for the shift."], ["К цеху", "To the mill"]],
  "north.boards": ["mechanic", "northboards", "northmill", ["Первая доска в Ключевом бору", "First board at Springwood"], ["Цех распилил первое бревно. Готовые доски уедут в лагерь следующим поездом.", "The first log is sawn. The next train takes finished boards to camp."], ["К цеху", "To the mill"]],
  "mine.portal": ["build", "portal", "face", ["Штольня открыта", "The adit is open"], ["Железная руда у забоя. Вагонетка отвезёт её к приёмным ящикам.", "Mine iron at the face. The cart takes it to the receiving bins."], ["К забою", "To the face"]],
  "mine.hamlet": ["build", "hamlet", "office", ["Посёлок шахтёров готов", "The miners’ settlement is ready"], ["Нанимай бригаду. Вместе с железом шахта теперь даёт уголь.", "Hire a crew. The mine now yields coal alongside iron."], ["К бригаде", "To the crew"]],
  "mine.drill": ["build", "drill", "office", ["Бур установлен", "Drill installed"], ["Добыча ускорилась. Следующий шаг: склад и грузовая ветка.", "Production speeds up. Build a depot and freight siding next."], ["К участку", "To the site"]],
  "mine.yard1": ["build", "yard", "depot", ["Грузовой двор открыт", "Freight yard open"], ["Уголь можно отправлять поездом. Позже по ветке пойдёт и драгоценная руда.", "Ship coal by train. Precious ore can use the same route later."], ["К складу", "To the depot"]],
  "mine.yard2": ["build", "yard2", "depot", ["Склад руды II готов", "Ore depot II complete"], ["Больше места для руды. Доступно углубление штольни.", "More room for ore. The adit can now be deepened."], ["К складу", "To the depot"]],
  "mine.yard3": ["build", "yard3", "depot", ["Склад руды III готов", "Ore depot III complete"], ["Появились дополнительные штабеля и место для больших партий.", "Extra stock bays make room for larger shipments."], ["К складу", "To the depot"]],
  "mine.iron": ["mechanic", "iron", "smelt", ["Первая руда на плавильне", "First iron at the smelter"], ["Плавильня примет железо. Подай древесный уголь, чтобы выплавить слиток.", "Add charcoal at the smelter to turn the iron into an ingot."], ["К плавильне", "To the smelter"]],
  "mine.deep": ["mechanic", "deep", "office", ["Найдена глубокая жила", "Deep vein discovered"], ["Бур начнёт добывать драгоценную руду для отправки поездом.", "The drill now extracts precious ore for rail export."], ["К шахте", "To the mine"]],
  "mine.miner": ["unit", "miner", "office", ["Первый шахтёр в бригаде", "Your first miner joins"], ["Шахтёр добывает руду сам, пока в приёмных ящиках есть место.", "The miner works while there is room in the receiving bins."], ["К бригаде", "To the crew"]],
  "port.build1": ["build", "port", "port", ["Причал Соляной бухты готов", "Saltwind Bay wharf complete"], ["Можно готовить первый морской заказ на 500 брёвен.", "Prepare your first 500-log sea contract."], ["К причалу", "To the wharf"]],
  "port.build2": ["build", "station", "port", ["Грузовая станция готова", "Freight terminal complete"], ["Поезд теперь возит древесину между бухтой и общим складом.", "The train now moves timber between the bay and the main depot."], ["К станции", "To the terminal"]],
  "port.build3": ["build", "logging", "port", ["База делянок готова", "Logging base complete"], ["Доступны ещё две бригады. Путь к заказам на 1 000 и 5 000 брёвен открыт.", "Two more crews are available. Work toward 1,000 and 5,000-log orders."], ["К делянкам", "To the logging base"]],
  "mine.freight": ["receipt", "freight", "yarddesk", ["Первый груз шахты принят", "First mine shipment delivered"], ["Выручка уже в кассе шахты. Здесь же можно подготовить следующий состав.", "Payment is in the mine till. Prepare the next train at the office."], ["К кассе шахты", "To the mine till"]],
  "port.paid500": ["receipt", "paid500", "orders", ["Приняли 500 брёвен", "500 logs delivered"], ["Оплата в кассе лагеря. Теперь доступны заказы на 1 000 брёвен.", "Payment is in the camp till. 1,000-log orders are now available."], ["К заказам", "To the orders"]],
  "port.paid1000": ["receipt", "paid1000", "orders", ["Приняли 1 000 брёвен", "1,000 logs delivered"], ["Оплата в кассе лагеря. Открыт самый крупный заказ на 5 000 брёвен.", "Payment is in the camp till. The largest order, 5,000 logs, is now open."], ["К заказам", "To the orders"]],
  "port.paid5000": ["receipt", "paid5000", "orders", ["Приняли 5 000 брёвен", "5,000 logs delivered"], ["Крупнейший заказ выполнен. Выручка уже в кассе лагеря.", "The largest order is fulfilled. Payment is in the camp till."], ["К заказам", "To the orders"]],
  "port.voyage": ["mechanic", "voyage", "port", ["Первый рейс отправлен", "First ship underway"], ["Груз в море. Оплата поступит после завершения рейса.", "Cargo is at sea. Payment arrives when the voyage finishes."], ["К бухте", "To the bay"]]
}), CampRevealQueue195 = /* @__PURE__ */ (() => {
  let valid = (k) => typeof k == "string" && (Object.hasOwn(CAMP_REVEALS195, k) || /^native:[a-z0-9_]{1,35}$/.test(k) && B.builds.some((o) => o.id === k.slice(7))), receipt = (k) => CAMP_REVEALS195[k]?.[0] === "receipt", has = (g, k) => !!(g.reveals195?.seen.includes(k) || g.reveals195?.pending.includes(k));
  function sanitize(k, raw) {
    return k === "north.logs" ? Number.isSafeInteger(raw?.cargo) && raw.cargo > 0 && raw.cargo <= 54 ? { cargo: raw.cargo } : null : k === "river.sale" ? Number.isSafeInteger(raw?.paid) && raw.paid > 0 && raw.paid <= 1e3 && raw?.cargo === 1 && typeof raw?.till == "boolean" ? { paid: raw.paid, cargo: 1, till: raw.till } : null : !receipt(k) || !Number.isSafeInteger(raw?.paid) || raw.paid < 1 || raw.paid > 1e9 || !Number.isSafeInteger(raw?.cargo) || raw.cargo < 1 || raw.cargo > 5e3 ? null : { paid: raw.paid, cargo: raw.cargo };
  }
  function restore(raw) {
    let clean = (a) => Array.isArray(a) ? [...new Set(a.slice(0, 96).filter(valid))] : [], seen = clean(raw?.seen), pending = clean(raw?.pending).filter((k) => !seen.includes(k)), facts = {};
    for (let k of pending) {
      let f = sanitize(k, raw?.facts?.[k]);
      f && (facts[k] = f);
    }
    return { seen, pending, facts };
  }
  function add(g, k, payload) {
    if (!valid(k)) return !1;
    let s = g.reveals195 ??= { seen: [], pending: [] };
    if (s.seen.includes(k) || s.pending.includes(k) || s.pending.length >= 96) return !1;
    let v = sanitize(k, payload);
    return (receipt(k) || k === "north.logs") && !v ? !1 : (v && ((s.facts ??= {})[k] = v), s.pending.push(k), g.estateCommitted = !0, !0);
  }
  function ack(s, k) {
    let i = s.pending.indexOf(k);
    return i < 0 ? !1 : (s.pending.splice(i, 1), s.facts && delete s.facts[k], s.seen.includes(k) || s.seen.push(k), s.seen.length > 96 && s.seen.shift(), !0);
  }
  return { restore, add, ack, has };
})(), CAMP_REVEAL_LABEL195 = { build: ["Строительство завершено", "Construction complete"], mechanic: ["Новая возможность", "New ability"], unit: ["Пополнение бригады", "New crew member"], receipt: ["Оплата получена", "Payment received"], cargo: ["Груз принят", "Cargo accepted"] }, CAMP_REVEAL_MARK195 = { build: "M9 25V14L20 6l11 8v11M5 25h30M16 25v-8h8v8", mechanic: "M5 23h30M8 23l3-11h18l3 11M15 12V8h10v4M11 27l-3 4m21-4 3 4", unit: "M11 21V16a9 9 0 0 1 18 0v5M7 21h26M12 24c1 11 15 11 16 0m-8-19v7", receipt: "M8 28V9h24v19l-5-3-7 4-7-4-5 3m5-14h14m-14 5h9", cargo: "M8 14h24v13H8zm0 0 5-5h14l5 5m-12 0v13m-7-13v5m14-5v5" };
function campRevealArt195(k) {
  return CAMP_REVEAL_ART195[k] || "";
}
function campRevealCard195(h, key, navigate, g) {
  let [style, art, spot, title, copy, cta] = CAMP_REVEALS195[key], w = estateWords, receipt = g.reveals195?.facts?.[key];
  key === "port.paid500" && campPortLevel172(g.port160) < 3 && (spot = "portbuild", copy = ["Заказы на 1 000 брёвен откроются после постройки базы делянок.", "Build the logging base to unlock orders for 1,000 logs."], cta = ["К стройке порта", "To harbor construction"]), key === "river.table" && RiverLogic.info(g).tablesDelivered ? (spot = "riverhome", copy = ["Первый заказ уже закрыт. Следующий шаг: дом речной бригады.", "The first order is done. Next: the river crew’s house."], cta = ["К дому бригады", "To the crew’s house"]) : key === "river.table" && RiverLogic.info(g).carryingTable && (spot = "riverhall", copy = ["Стол уже в тележке. Отвези его в столовую.", "The table is loaded. Take it to the mess hall."], cta = ["К столовой", "To the mess hall"]), key === "river.sale" && receipt?.till && (copy = ["Носильщик сдал заказ. Монеты поступили в общую кассу.", "The porter delivered the order. Coins went to the camp till."]);
  let num = (x) => Number(x).toLocaleString(w("ru-RU", "en-US")), receiptDom = key === "river.sale" && receipt ? `<div class="unlock196-receipt"><span>+${num(receipt.paid)}<small>${w("монет", "coins")}</small></span><span>+8<small>${w("самоцветов", "gems")}</small></span></div>` : key === "north.logs" && receipt ? `<div class="unlock196-receipt unlock197-cargo"><span>${num(receipt.cargo)}<small>${w("принято лагерем", "logs accepted by camp")}</small></span></div>` : receipt ? `<div class="unlock196-receipt"><span>${num(receipt.cargo)}<small>${key.startsWith("mine.") ? w("ед. груза", "units shipped") : w("брёвен", "logs shipped")}</small></span><span>+${num(receipt.paid)}<small>${key.startsWith("mine.") ? w("игровых $", "game dollars") : w("монет", "coins")}</small></span></div>` : "", metric = key === "mine.iron" ? Math.min(4, g?.mine184?.iron193?.delivered ?? 0) : null, a = campRevealArt195(art), html = `<div class="unlock195" data-unlock-key="${key}" data-unlock-style="${style}">
 <div class="unlock195-art">${a ? `<img src="${a}" alt="" width="720" height="450" decoding="async">` : ""}<div class="unlock195-vignette"></div><span class="unlock195-region">${key.startsWith("mine.") ? w("Каменный перевал", "Stone Pass") : key.startsWith("river.") ? w("Речная долина", "River Valley") : key.startsWith("north.") ? w(key === "north.mill" || key === "north.boards" ? "Ключевой бор" : "Северная ветка", key === "north.mill" || key === "north.boards" ? "Springwood" : "Northern line") : w("Соляная бухта", "Saltwind Bay")}</span></div>
 <div class="unlock195-frame"><div class="unlock195-mark"><svg viewBox="0 0 40 40" width="29" height="29" aria-hidden="true"><path d="${CAMP_REVEAL_MARK195[style]}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg></div>
 <span class="unlock195-tag">${w(...CAMP_REVEAL_LABEL195[style])}</span><h2 id="unlock195-title">${w(...title)}</h2><p id="unlock195-copy">${w(...copy)}</p>
 ${receiptDom}
 ${metric !== null ? `<div class="unlock195-metric"><b>${metric} / 4</b> ${w("до открытия стройки посёлка", "toward settlement construction")}</div>` : ""}
 <button type="button" class="unlock195-primary">${w(...cta)}<span aria-hidden="true">›</span></button>
 <button type="button" class="unlock195-later">${w("Продолжить игру", "Continue playing")}</button></div></div>`, invoker = document.activeElement, wrap = h.mountSheet("unlock195", "", w(...title), html, "unlock195-sheet"), panel = wrap.querySelector('[role="dialog"]'), close = wrap.querySelector('[data-k="close"]');
  return panel.setAttribute("aria-labelledby", "unlock195-title"), panel.setAttribute("aria-describedby", "unlock195-copy"), h.sheetInvoker = invoker instanceof HTMLElement ? invoker : null, panel.prepend(close), close.classList.add("unlock195-close"), close.innerHTML = '<span aria-hidden="true">×</span>', panel.querySelector(".sheet-h")?.remove(), panel.classList.remove("camp-frame46"), wrap.querySelector(".unlock195-primary").onclick = () => {
    h.sheet === wrap && (h.closeSheet(), navigate(spot));
  }, wrap.querySelector(".unlock195-later").onclick = () => {
    h.sheet === wrap && h.closeSheet();
  }, panel.tabIndex = -1, panel.focus({ preventScroll: !0 }), wrap;
}
function campRevealPump195(g, h, save, gate, native, go2) {
  let active = null, nextAt = 0, acknowledge = (s, key) => {
    s && CampRevealQueue195.ack(s, key) && save();
  };
  return (now) => {
    let s = g.reveals195;
    if (active) {
      if (h.sheet === active.sheet) return;
      acknowledge(s, active.key), active = null, nextAt = now + 950;
      return;
    }
    if (!s?.pending.length || now < nextAt || !gate()) return;
    let key = s.pending[0];
    if ((key.startsWith("native:") ? native(key.slice(7)) : campRevealCard195(h, key, go2, g)) && h.sheet) {
      active = { key, sheet: h.sheet };
      return;
    }
    acknowledge(s, key), nextAt = now + 450;
  };
}
function campMineTick184(g, dt) {
  if (!g.mine184?.building && !g.mine184?.phase || !CampMine184.ready(g)) return;
  let s = g.mine184, old = s.phase, y = s.yard.level, iron = s.iron193.delivered, firstRail = !s.yard.runs, beforeCash = s.cash, beforeCargo = s.soldCoal + s.soldMetal;
  CampMine184.work(s, dt, g) && (s.phase > old && CampRevealQueue195.add(g, ["", "mine.portal", "mine.hamlet", "mine.drill"][s.phase]), s.yard.level > y && CampRevealQueue195.add(g, "mine.yard" + s.yard.level), !iron && s.iron193.delivered && CampRevealQueue195.add(g, "mine.iron"), firstRail && s.yard.runs && s.cash > beforeCash && CampRevealQueue195.add(g, "mine.freight", { paid: s.cash - beforeCash, cargo: s.soldCoal + s.soldMetal - beforeCargo }), campMineGround184(g), g.estateCommitted = !0);
}
var campMineNear184 = (g, p, r = 2) => Math.hypot(g.world.hero.x - p.x, g.world.hero.z - p.z) <= r;
function campMinePaint184(stage, g, dt) {
  stage.mineBank192 && (stage.mineBank192.visible = !(g.mine184?.yard?.level > 0 && CampMine184.ready(g)));
  let near = g.world.hero.x < -19 && g.world.hero.z < -62 && g.world.hero.z > -122, v = stage.mineView184 ?? (near ? stage.mineView184 = campMineArt184(stage, g) : null);
  v && (v.root.visible = near, near && v.update(CampMine184.ready(g) ? g.mine184 : CampMine184.newState(), dt));
}
var CAMP_MINE_DEPOT193 = { x: -39.35, z: -94.9 };
function campMineSmelter193(g) {
  let p = g.pads?.get("smelt_ore")?.spot;
  return p && Number.isFinite(p.x) && Number.isFinite(p.z) ? { x: p.x, z: p.z } : { x: -8.4, z: -12.88 };
}
function campMineObjective193(g, w) {
  let s = g.mine184, y = s.yard ?? {}, iron = s.iron193 ?? {}, at = (reason, spot = CAMP_MINE_OFFICE184) => ({ reason, spot });
  if (!CampMine184.ready(g)) return at(w("Построить плавильню", "Build the smelter"), campMineSmelter193(g));
  if (s.building) return at(w("Идёт строительство", "Building in progress"));
  if (!s.phase) return at(w("Возвести портал и открыть жилу железа", "Build the portal to reach the iron seam"));
  if (s.phase === 1 && CampMine184.can(g, s, "build") === "needFirstIron") {
    let d = iron.delivered || 0, tail = " · " + Math.min(d, 4) + "/4";
    return iron.cargo ? at(w("Первая партия идёт на плавильню", "First shipment en route to the smelter") + tail, campMineSmelter193(g)) : (s.haul?.store?.iron || 0) > 0 ? at(w("Отправить железную руду на плавильню", "Ship iron ore to the smelter") + tail) : (s.iron || 0) + (s.haul?.iron || 0) > 0 ? at(w("Дождаться вагонетки с железной рудой", "Wait for the iron ore cart") + tail) : at(w("Добыть железную руду у забоя", "Mine iron ore at the face") + tail, CAMP_MINE_DIG184);
  }
  return s.phase === 1 ? at(w("Построить шахтёрский посёлок", "Build the miners’ settlement")) : s.phase === 2 && s.miners < 2 ? at(w("Нанять двух шахтёров", "Hire two miners")) : s.phase === 2 && CampMine184.can(g, s, "build") === "needTownII" ? at(w("Развить посёлок Ключевого бора до II", "Upgrade the Springwood settlement to II"), campNorthStops38.ridge) : s.phase === 2 ? at(w("Установить бур", "Install the drill rig")) : y.build ? at(w("Идёт строительство грузового склада", "Freight depot under construction")) : !y.level && g.township38?.level < 3 ? at(w("Развить посёлок Ключевого бора до III", "Upgrade the Springwood settlement to III"), campNorthStops38.ridge) : y.level ? y.level < 2 ? at(w("Улучшить грузовой склад до II", "Upgrade the freight depot to II")) : (y.shaft || 0) < 2 ? at(w("Углубить штольню до II", "Deepen the adit to II")) : at(w("Глубокая жила: драгоценная руда", "Deep seam: precious ore")) : at(w("Построить грузовой склад", "Build the freight depot"));
}
function campMineStep184(s, w, g) {
  return campMineObjective193(g, w).reason;
}
function campMineJournal184(j) {
  let e = j.el?.querySelector("[data-cj=port172]");
  if (!e || !j.g.mine184) return;
  let g = j.g, h = j.overlay, w = estateWords, row = e.parentElement.querySelector(".mine184-guide");
  row || (row = document.createElement("button"), row.type = "button", row.className = "hg38-jump port174-guide mine184-guide", row.hidden = !0, row.innerHTML = campMineIcon184 + '<span class="port174-guide-text"><strong></strong><b></b></span><i aria-hidden="true">›</i>', e.after(row), row.onclick = (ev) => {
    ev.stopPropagation();
    let plan = campMineObjective193(g, w);
    plan.spot === CAMP_MINE_OFFICE184 && campMineNear184(g, plan.spot) && CampMine184.ready(g) ? h.openMine184() : j.navigateToTask({ spot: plan.spot }) && h.closeSheet();
  }), row.hidden = !CampMine184.ready(g) && !g.forestLine38?.rail, row.hidden || (campTownText46(row.querySelector("strong"), w("Каменный перевал", "Stone Pass")), campTownText46(row.querySelector("b"), campMineStep184(g.mine184, w, g)));
}
function campMineDesk184(h, g, save, go2) {
  let w = estateWords, s = g.mine184;
  if (!CampMine184.ready(g) || !s || !campMineNear184(g, CAMP_MINE_OFFICE184)) return;
  let names = [w("Шахтный портал", "Mine portal"), w("Шахтёрский посёлок", "Mining hamlet"), w("Буровая установка", "Drill rig")], ico = campMineIcon184, button = (key, label) => '<button type="button" class="btn" data-mine184="' + key + '">' + label + "</button>", box = h.mountSheet(
    "mine184",
    ico,
    w("Каменный перевал", "Stone Pass"),
    '<div class="mine184-body"><header class="mine184-hero">' + ico + '<div><b data-m-title></b><small data-m-stage></small></div></header><div class="mine184-stock"><span>' + w("Железная руда", "Iron ore") + "<b data-m-iron></b></span><span data-m-coalcell>" + w("Уголь", "Coal") + "<b data-m-coal></b></span><span data-m-metalcell>" + w("Драг. руда", "Precious ore") + "<b data-m-metal></b></span><span data-m-cashcell>" + w("Касса", "Till") + '<b data-m-cash></b></span></div><section data-m-ironroute><strong data-m-ironstatus></strong><div class="mine184-actions">' + button("sendIron193", w("Руду на плавильню", "Send ore to smelter")) + button("smelter193", w("К плавильне", "To the smelter")) + '</div></section><section data-m-build><strong data-m-cost></strong><progress data-m-progress max="1" value="0"></progress><div class="mine184-actions">' + button("deposit", w("Внести доски", "Deposit boards")) + button("build", w("Начать стройку", "Start building")) + '</div></section><section data-m-crew><strong data-m-personnel></strong><div class="mine184-actions">' + button("hire", w("Нанять шахтёра", "Hire miner")) + button("walk", w("К забою", "To the face")) + '</div><small data-m-crewstatus></small></section><section data-m-sale><div class="mine184-actions">' + button("sellCoal", w("Продать уголь", "Sell coal")) + button("sellMetal", w("Продать драг. руду", "Sell precious ore")) + '</div><small class="mine185-haul" data-m-haul></small></section><details class="yard187" data-m-yard><summary>' + w("Грузовой двор и прокачка", "Rail yard and upgrades") + '</summary><strong data-m-yardcost></strong><progress data-m-yardprogress max="1" value="0"></progress><small data-m-train></small><div class="mine184-actions">' + button("yardDeposit", w("Доски на склад", "Depot boards")) + button("yardBuild", w("Строить склад", "Build depot")) + button("railSend", w("Отправить поезд", "Send train")) + button("wagonUp", w("Вагоны", "Wagons")) + button("crewUp", w("Бригада", "Crew")) + button("shaftUp", w("Штольня", "Adit")) + button("depot193", w("К складу", "To the depot")) + '</div><small data-m-yardtip></small></details><details class="yard187 light190" data-m-lights><summary>' + w("Освещение", "Lighting") + '</summary><small data-m-lighttime></small><div class="mine184-actions">' + button("lightMine190", w("Фонари штольни", "Adit lamps")) + button("lightYard190", w("Окна и фары", "Windows and headlamps")) + '</div></details><p class="mine184-notice" data-m-notice aria-live="polite"></p><details><summary>' + w("Как работает шахта", "How it works") + "</summary><p>" + w("Железная руда идёт на плавильню лагеря. Уголь и драгоценную руду с грузового двора можно продать за игровые доллары. На стройку идут доски из ранца и монеты.", "Iron ore feeds the camp smelter. Coal and precious ore can be sold from the depot for game dollars. Construction uses boards from your backpack and coins.") + "</p></details></div>",
    "mine184-sheet"
  ), q = (x) => box.querySelector(x), txt = (k, v) => campTownText46(q("[data-m-" + k + "]"), v), notice = "", unavailable = { firstSale: w("Сначала продай первую партию.", "Sell the first batch."), needFirstIron: w("Доставь 4 железной руды на плавильню.", "Deliver 4 iron ore to the smelter."), needMiners: w("Найми двух шахтёров.", "Hire two miners."), needTownII: w("Нужен посёлок Ключевого бора II.", "Springwood settlement II required.") }, draw = () => {
    if (!box.isConnected) return;
    txt("title", campMineStep184(s, w, g)), txt("stage", w("Участок", "Site") + " " + s.phase + "/3");
    let h3 = s.haul, iron = s.iron193 ?? {}, y = s.yard, stored = h3.store.iron || 0, cartIron = h3.iron || 0, hasCoal = s.phase >= 2 || (s.coal || 0) + (h3.coal || 0) + h3.store.coal > 0, hasMetal = CampIronMine193.deep(s) || (s.metal || 0) + (h3.metal || 0) + h3.store.metal > 0;
    q("[data-m-coalcell]").hidden = !hasCoal, q("[data-m-metalcell]").hidden = !hasMetal, q("[data-m-cashcell]").hidden = !hasCoal && !hasMetal && !s.cash, txt("iron", stored + ""), txt("coal", h3.store.coal + ""), txt("metal", h3.store.metal + ""), txt("cash", s.cash + " $"), q("[data-m-ironroute]").hidden = !s.phase;
    let ironStatus = CampMine184.can(g, s, "sendIron193"), orePad = g.pads?.get("smelt_ore");
    txt("ironstatus", iron.cargo ? ((iron.time || 0) < 26 ? w("Руда в пути", "Ore in transit") + " · " + Math.ceil(26 - (iron.time || 0)) + w(" с", " s") : w("Груз ждёт место на плавильне", "Shipment waiting for smelter space")) + " · " + iron.cargo : ironStatus === "needSmelter" ? w("Нужна плавильня лагеря", "Camp smelter required") : w("Плавильня получила", "Delivered to the smelter") + " " + (iron.delivered || 0) + (orePad?.built ? " · " + w("на подаче ", "in input ") + (orePad.stock?.length || 0) : "")), q("[data-mine184=smelter193]").disabled = !orePad?.built, campTownText46(q("[data-mine184=sendIron193]"), w("Руду на плавильню", "Send ore to smelter") + (stored > 0 ? " · " + Math.min(6, stored) : ""));
    let capNow = CampMineYard187.capacity(s), dockFull = h3.at === "dock" && (h3.coal > 0 && h3.store.coal + h3.coal > capNow.coal || h3.metal > 0 && h3.store.metal + h3.metal > capNow.metal || cartIron > 0 && stored + cartIron > CampIronMine193.depot(s)), journey = h3.at === "out" ? w("Вагонетка в пути", "Ore cart en route") : h3.at === "dock" ? dockFull ? w("Приёмные ящики полны", "Receiving bins full") : w("Вагонетка разгружается", "Ore cart unloading") : h3.at === "back" ? w("Вагонетка возвращается", "Ore cart returning") : w("Вагонетка у забоя", "Ore cart at the face"), cargo = [cartIron ? w("железо ", "iron ") + cartIron : "", h3.coal ? w("уголь ", "coal ") + h3.coal : "", h3.metal ? w("драг. руда ", "precious ore ") + h3.metal : ""].filter(Boolean).join(" · ");
    txt("haul", journey + (cargo ? " · " + cargo : ""));
    let d = CampMine184.stages[s.phase];
    if (q("[data-m-build]").hidden = !d, q("[data-m-crew]").hidden = q("[data-m-sale]").hidden = s.phase === 0, q("[data-mine184=sellCoal]").hidden = !hasCoal, q("[data-mine184=sellMetal]").hidden = !hasMetal, txt("crewstatus", s.miners ? dockFull ? w("Бригада ждёт: приёмные ящики полны", "Crew waiting: receiving bins full") : s.phase === 3 ? w("Бригада обслуживает бур и вагонетку", "Crew operates the drill and cart") : w("Бригада работает у забоя", "Crew works at the face") : w("Пока добываешь сам", "You are mining by hand")), d) {
      let warning = unavailable[CampMine184.can(g, s, "build")];
      txt("cost", s.building ? names[s.phase] + " · " + Math.ceil(s.building.left) + w(" с", " s") : (warning ? warning + " · " : "") + names[s.phase] + " · " + s.boards + "/" + d.boards + w(" досок · ", " boards · ") + d.coins + w(" монет", " coins"));
      let p = q("[data-m-progress]");
      p.value = s.building ? 1 - s.building.left / s.building.total : s.boards / d.boards;
    }
    txt("personnel", w("Шахтёры", "Miners") + " " + s.miners + "/" + CampMine184.maxMiners(s) + (s.miners < CampMine184.maxMiners(s) ? " · " + CampMine184.hirePrice(s) + w(" монет", " coins") : ""));
    let bld = CampMineYard187.builds[y.level], train = y.train;
    q("[data-m-yard]").hidden = s.phase < 3 && !y.level, q("[data-mine184=depot193]").disabled = !y.level, txt("yardtip", !y.level && g.township38?.level < 3 ? w("Для склада нужен посёлок III.", "District III required for the depot.") : CampIronMine193.deep(s) ? w("Драгоценную руду можно везти поездом.", "The train can export precious ore.") : w("Глубокая жила: склад II, штольня II, плавильня II.", "Deep seam: depot II, adit II, smelter II."));
    let cap = CampMineYard187.capacity(s), railcap = CampMineYard187.trainCapacity(s);
    txt("yardcost", y.build ? w("Строится · ", "Building · ") + Math.ceil(y.build.left) + w(" с", " s") : bld ? w("Склад ", "Depot ") + (y.level + 1) + " · " + y.deposited + "/" + bld.boards + w(" досок · ", " boards · ") + bld.coins + w(" монет", " coins") : w("Склад расширен", "Depot expanded")), q("[data-m-yardprogress]").value = y.build ? 1 - y.build.left / y.build.total : bld ? y.deposited / bld.boards : 1;
    let phase = { home: w("Поезд готов", "Train ready"), load: w("Кран грузит", "Crane loading"), out: w("Поезд в пути", "Train in transit"), return: w("Поезд возвращается", "Train returning") };
    txt("train", (phase[train.phase] || phase.home) + " · " + w("склад ", "depot ") + cap.coal + "/" + cap.metal + " · " + w("поезд ", "train ") + railcap);
    for (let [key, tag, label] of [["wagonUp", "wagon", w("Вагоны", "Wagons")], ["crewUp", "crew", w("Бригада", "Crew")], ["shaftUp", "shaft", w("Штольня", "Adit")]]) {
      let cost = CampMineYard187.costs[tag]?.[y[tag]], gate = CampMine184.can(g, s, key);
      campTownText46(q("[data-mine184=" + key + "]"), label + (Number.isFinite(cost) ? " " + (y[tag] + 1) + " · " + (gate === "needSmelterII" ? w("Нужна плавильня II", "Smelter II required") : cost) : " · " + w("Макс.", "Max")));
    }
    q("[data-m-lights]").hidden = !s.phase;
    let n = CampDay190.night(g.lightClock190);
    txt("lighttime", (n > 0.78 ? w("Ночь", "Night") : n > 0.02 ? w("Сумерки", "Twilight") : w("День", "Day")) + " · " + w("ночь короче дня", "shorter nights"));
    for (let [tag, key, label] of [["mine", "lightMine190", w("Штольня", "Adit")], ["yard", "lightYard190", w("Окна и фары", "Windows and lamps")]]) {
      let ql2 = CampLighting190.next(s, tag), tier = CampLighting190.get(s, tag), btn = q("[data-mine184=" + key + "]"), names2 = tag === "mine" ? [w("Свет у входа", "Portal lighting"), w("Свет у бура", "Drill lighting")] : [w("Склад, дорожка и фары", "Depot, path and lamps"), w("Свет у крана и рельсов", "Crane and rail lighting")], prereq = tag === "mine" ? tier === 0 ? w("Нужен вход в шахту", "Build the mine entrance") : w("Нужен бур", "Build the drill") : tier === 0 ? w("Нужен склад I", "Build warehouse I") : w("Нужен склад II", "Build warehouse II");
      campTownText46(btn, ql2 ? names2[tier] + " · " + (CampLighting190.can(g, s, tag) === "locked" ? prereq : ql2.coins) : label + " · " + w("Макс.", "Max")), ql2 ? btn.setAttribute("aria-label", names2[tier] + ". " + prereq + ". " + ql2.coins) : btn.removeAttribute("aria-label");
    }
    txt("notice", notice);
    for (let b of box.querySelectorAll("[data-mine184]")) if (!["walk", "smelter193", "depot193"].includes(b.dataset.mine184)) {
      let k = b.dataset.mine184;
      b.disabled = k === "lightMine190" || k === "lightYard190" ? CampLighting190.can(g, s, k === "lightMine190" ? "mine" : "yard") !== "ok" : CampMine184.can(g, s, k) !== "ok";
    }
  };
  box.onclick = (ev) => {
    let b = ev.target.closest("[data-mine184]");
    if (!b || !campMineNear184(g, CAMP_MINE_OFFICE184) || !CampMine184.ready(g)) return;
    if (["walk", "smelter193", "depot193"].includes(b.dataset.mine184)) {
      let spot = b.dataset.mine184 === "smelter193" ? campMineSmelter193(g) : b.dataset.mine184 === "depot193" ? CAMP_MINE_DEPOT193 : CAMP_MINE_DIG184;
      go2({ spot }) ? h.closeSheet() : (notice = w("Маршрут пока недоступен.", "Route is not yet available."), draw());
      return;
    }
    if (b.dataset.mine184 === "lightMine190" || b.dataset.mine184 === "lightYard190") {
      let key = b.dataset.mine184 === "lightMine190" ? "mine" : "yard";
      CampLighting190.buy(g, s, key) && (notice = w("Установлено новое освещение.", "Lighting installed."), save(), draw());
      return;
    }
    let firstHire = !s.miners, deep = CampIronMine193.deep(s), r = CampMine184.action(g, s, b.dataset.mine184);
    r.ok && (firstHire && r.code === "hired" && CampRevealQueue195.add(g, "mine.miner"), !deep && CampIronMine193.deep(s) && CampRevealQueue195.add(g, "mine.deep"), b.dataset.mine184 === "sendIron193" ? notice = w("Руда отправлена на плавильню: ", "Ore sent to the smelter: ") + (r.count ?? s.iron193?.cargo ?? 0) : r.code === "reserved" ? notice = w("Кран начал погрузку.", "Crane started loading.") : r.code === "upgraded" ? notice = w("Улучшение установлено.", "Upgrade installed.") : r.code === "sold" ? notice = w("Зачислено ", "Credited ") + r.value + " $" : r.code === "deposited" ? notice = w("Досок внесено: ", "Boards delivered: ") + r.count : r.code === "hired" ? notice = w("Шахтёр принят.", "Miner hired.") : notice = w("Строительство началось.", "Construction started."), r.code === "deposited" && (g.unloadCommit = !1), campMineGround184(g), save(), draw());
  }, h.refreshMine184 = draw, draw();
}
function campMineMarker184(h, g, root, save) {
  let btn = document.createElement("button");
  return btn.type = "button", btn.className = "port160-open mine184-open", btn.hidden = !0, btn.innerHTML = campMineIcon184 + "<span></span>", root.append(btn), btn.onclick = () => {
    CampMine184.ready(g) && (g.mine184.phase && campMineNear184(g, CAMP_MINE_DIG184, 1.6) ? CampMine184.action(g, g.mine184, "dig").ok && save() : campMineNear184(g, CAMP_MINE_OFFICE184) && h.openMine184());
  }, btn;
}
function campMineHUD184(h, g, btn, blocked, dt) {
  let s = g.mine184, on2 = CampMine184.ready(g), dig = on2 && s.phase > 0 && campMineNear184(g, CAMP_MINE_DIG184, 1.6);
  if (btn.hidden = !!(blocked || !on2 || !(dig || campMineNear184(g, CAMP_MINE_OFFICE184))), !btn.hidden) {
    let w = estateWords, code = dig && CampMine184.can(g, s, "dig");
    btn.disabled = !!(dig && code !== "ok"), campTownText46(btn.querySelector("span"), dig ? code === "stockFull" ? w("Склад полон", "Storage full") : s.cooldown > 0 ? w("Железо у забоя ", "Iron at face ") + (s.iron || 0) : s.phase === 1 ? w("Добыть железную руду", "Mine iron ore") : w("Добыть породу", "Mine rock") : w("Каменный перевал", "Stone Pass"));
  }
  h.sheetKind === "mine184" && (h.mineDelta184 = (h.mineDelta184 || 0) - dt) <= 0 && (h.mineDelta184 = 0.25, h.refreshMine184?.());
}
function campNorthGroundArt38(stage, g) {
  let root = new rt(), base = new CampTimberBatch(), r = new za(384030), land = ["#79955e", "#7d9964", "#829c66", "#859f69", "#789360"], x02 = -55, z02 = -131, step = 4, points = [];
  for (let j = 0; j <= 22; j++) {
    points[j] = [];
    for (let i = 0; i <= 26; i++) points[j][i] = [x02 + i * step + (r.next() - 0.5) * 1.6, 0.022, z02 + j * step + (r.next() - 0.5) * 1.6];
  }
  for (let j = 0; j < 22; j++) for (let i = 0; i < 26; i++) {
    let a = points[j][i], b = points[j + 1][i], c = points[j + 1][i + 1], d = points[j][i + 1];
    for (let point of [a, b, c, a, c, d]) {
      let grass = 0.5 + 0.24 * Math.sin(point[0] * 0.12 + point[2] * 0.052) + 0.23 * Math.cos(point[2] * 0.11 - point[0] * 0.041);
      base.tint.set(land[Math.min(4, Math.max(0, Math.floor(grass * 4.99)))]), base.ps.push(...point), base.cs.push(base.tint.r, base.tint.g, base.tint.b);
    }
  }
  let floor = base.mesh("north-forest-floor");
  floor.castShadow = !1, campSidingGround250(floor, g), root.add(floor), stage.terrainPilot187 = campTerrainArt187(root, points, land);
  let sidingPines192 = new CampTimberBatch(), sidingRiver192 = new CampTimberBatch(), riverFringe43 = new CampTimberBatch(), mineFringe186 = new CampTimberBatch(), fieldFringe42 = new CampTimberBatch(), sectors = /* @__PURE__ */ new Map(), get = (x, z) => {
    let k = Math.floor(x / 20) + "," + Math.floor(z / 20), v = sectors.get(k);
    return v || (v = new CampTimberBatch(), sectors.set(k, v)), v;
  }, railTrees = campRailFenceSamples171(6);
  campSidingEdge252(root, g, railTrees), campSidingWildEdge183(root, g, railTrees);
  let decorCleared = 0;
  for (let i = 0; i < 670; i++) {
    let x = -52 + r.next() * 100, z = -127 + r.next() * 78;
    if (campForestInside40(x, z) || campNorthAreas38.some((a) => x > a.x0 - 1 && x < a.x1 + 1 && z > a.z0 - 1 && z < a.z1 + 1) || x < -17 && z > -63) continue;
    let h = 3.8 + r.next() * 5.5, clearing = x >= -45.9 && x <= -15.5 && z >= -74.6 && z <= -51.4, reach43 = x < -33.8 && z >= -104.3 && z < -75 || x < -45.7 && z >= -75 && z < -53.4;
    if (railTrees.some((t) => x >= t.x0 - 1.7 && x <= t.x1 + 1.7 && z >= t.z0 - 1.7 && z <= t.z1 + 1.7 && t.samples.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < (1.16 + h * 0.048) ** 2))) {
      decorCleared++;
      continue;
    }
    campNorthPine38(x > -56 && x < -36 && z > -106 && z < -100.2 && !(reach43 && x > -57 && x < -35 && z > -103 && z < -89) ? reach43 ? sidingRiver192 : sidingPines192 : reach43 ? x > -57 && x < -35 && z > -103 && z < -89 ? mineFringe186 : riverFringe43 : clearing ? fieldFringe42 : get(x, z), x, z, h, i);
  }
  for (let i = 0; i < 1200; i++) {
    let x = -35 + r.next() * 67, z = -108 + r.next() * 64;
    if (!campNorthAreas38.some((a) => x >= a.x0 && x <= a.x1 && z >= a.z0 && z <= a.z1) || campNorthClear38(x, z, -0.25)) continue;
    let b = get(x, z), h = 0.11 + r.next() * 0.21, k = r.next(), from187 = b.ps.length;
    if (k < 0.1) {
      campNorthCone38(b, x, z, 0.02, h * 1.3, h * 1.35, "#899081", i, 6), campTerrainLiftBatch187(b, from187, x, z);
      continue;
    }
    for (let j = 0; j < 3; j++) {
      let dx2 = (r.next() - 0.5) * 0.38, dz = (r.next() - 0.5) * 0.34, top = h * (0.68 + r.next() * 0.55);
      b.face([x + dx2 - 0.055, 0.035, z + dz], [x + dx2 + 0.055, 0.035, z + dz], [x + dx2 + 0.07, top, z + dz + 0.06], j % 2 ? "#708552" : "#91a96a"), k > 0.83 && campNorthCone38(b, x + dx2 + 0.07, z + dz + 0.06, top - 0.035, 0.08, 0.067, i % 3 ? "#e5c590" : "#d9d5b2", j, 5);
    }
    campTerrainLiftBatch187(b, from187, x, z);
  }
  for (let [k, b] of sectors) {
    let mesh = b.mesh("north-underbrush-" + k);
    mesh.castShadow = !1, root.add(mesh);
  }
  let paths = new CampTimberBatch(), ballast = new CampTimberBatch(), roadEdge = (i, width, y) => {
    let arr = campNorthTrack38.pts, a = arr[i], before = arr[Math.max(0, i - 1)], after = arr[Math.min(arr.length - 1, i + 1)], dx2 = after[0] - before[0], dz = after[1] - before[1], l = Math.hypot(dx2, dz);
    return [a[0] - dz * width / l, y, a[1] + dx2 * width / l];
  };
  for (let i = 1; i < campNorthTrack38.pts.length; i++) {
    let strip = (lo2, hi2, y, col) => paths.quad(roadEdge(i - 1, lo2, y), roadEdge(i, lo2, y), roadEdge(i, hi2, y), roadEdge(i - 1, hi2, y), col);
    strip(-1.04, 1.04, 0.047, "#ab9b77"), strip(-0.52, -0.41, 0.05, "#a29570"), strip(0.41, 0.52, 0.05, "#a29570");
  }
  for (let row of [[[4, -57.5], [12, -61], [19, -65], [23, -74]], [[-17, -88], [-24, -94]]])
    campRoadRibbon173(paths, row, 0.7, 0.052, "foot"), campRoadRibbon173(ballast, row, 0.7, 0.052, "foot");
  let path = campRoadSurface173(paths.mesh("north-haul-road"));
  root.add(path);
  let railBed = campRoadSurface173(ballast.mesh("north-railway-ballast"));
  railBed.visible = !!g.forestLine38?.rail, path.visible = !railBed.visible, root.add(railBed);
  let rails = new rt();
  rails.name = "north-railway", rails.userData.railDecorCleared177 = decorCleared, root.add(rails), campRailBuild177(rails, campRailNorthernRows177(), "rail-north177");
  let platforms = new CampTimberBatch();
  campSidingPlatform251(platforms, 7.65, -57.75), campNorthDeck38(platforms, -13.45, -90.65, !0), platforms.box(5.15, 0.16, -11.65, 0.87, 0.29, 2.18, "#8e7354");
  for (let i = 0; i < 10; i++) platforms.box(5.15, 0.33, -12.62 + i * 0.218, 1.03, 0.085, 0.204, i % 2 ? "#bc9165" : "#a8815a");
  for (let z of [-12.45, -10.85]) platforms.box(5.49, 0.94, z, 0.095, 1.26, 0.09, "#80674c");
  platforms.box(5.49, 1.46, -11.65, 0.12, 0.22, 1.76, "#d7bb85");
  let oldRidge49 = new CampTimberBatch();
  for (let [x, z] of [[8.54, -60.58], [-12.14, -92.58]]) {
    let jibParts = x < 0 ? oldRidge49 : platforms;
    jibParts.box(x, 0.12, z, 0.68, 0.2, 0.72, "#8e8069"), jibParts.box(x, 1.51, z, 0.22, 2.8, 0.22, "#896548"), campCookRod35(jibParts, [x, 2.72, z], [x - 1.37, 2.9, z], 0.098, 0.088, "#a78355", 7), campCookRod35(jibParts, [x, 1.78, z], [x - 0.96, 2.83, z], 0.076, 0.07, "#9e784f", 7), campCookRod35(jibParts, [x - 1.29, 2.83, z - 0.11], [x - 1.29, 2.83, z + 0.11], 0.145, 0.145, "#514d40", 9), campCookRod35(jibParts, [x - 1.29, 2.82, z], [x - 1.29, 1.63, z], 0.025, 0.024, "#76654a", 5), campCookRod35(jibParts, [x - 1.29, 1.63, z], [x - 1.18, 1.55, z], 0.034, 0.035, "#4e5c55", 6), campCookRod35(jibParts, [x - 1.18, 1.55, z], [x - 1.1, 1.68, z], 0.035, 0.023, "#4e5c55", 6);
  }
  root.userData.ridgeJib49 = oldRidge49.mesh("Legacy ridge timber jib"), root.add(root.userData.ridgeJib49);
  for (let z of [-59.47, -61.03]) platforms.box(8.03, 0.76, z, 0.09, 1.51, 0.087, "#795739");
  platforms.box(8.03, 1.48, -60.25, 0.073, 0.38, 1.58, "#906849");
  for (let i = 0; i < 4; i++) platforms.box(8.12 + i * 0.475, 0.11, -59.44, 0.23, 0.13, 0.18, i % 2 ? "#9e7e4e" : "#c09657");
  root.add(platforms.mesh("north-freight-platforms")), campSidingSigns251(root);
  let frames = new CampTimberBatch();
  for (let [x, z] of [[-24, -94], [-30, -94], [-24, -103], [-30, -103]])
    frames.box(x, 0.49, z, 0.14, 0.93, 0.14, "#a78b65"), frames.box(x, 0.9, z, 0.15, 0.19, 0.15, "#dbbf83");
  root.add(frames.mesh("north-survey-pegs"));
  let piles = [];
  for (let [sx2, sz] of [[8.85, -60.25], [-11.8, -92.1]]) {
    let b = new CampTimberBatch();
    for (let dx2 of [-0.59, 0.6]) b.box(sx2 + dx2, 0.09, sz, 0.14, 0.15, 1.4, "#7b654e");
    root.add(b.mesh("north-loading-cradle"));
    let slots = [];
    for (let i = 0; i < 8; i++) {
      let wood = new CampTimberBatch(), z = (i % 4 - 1.5) * 0.31, y = 0.27 + Math.floor(i / 4) * 0.265;
      campCookRod35(wood, [-0.9, y, z], [0.9, y, z], 0.154, 0.146, i % 2 ? "#76583d" : "#916644", 8), campCookRod35(wood, [0.9, y, z], [0.914, y, z], 0.135, 0.13, "#dec494", 8);
      let log = wood.mesh("north-platform-stock");
      log.position.set(sx2, 0, sz), log.visible = !1, root.add(log), slots.push(log);
    }
    piles.push(slots);
  }
  let arableFringe42 = fieldFringe42.mesh("uncleared west meadow");
  arableFringe42.castShadow = !1, root.add(arableFringe42);
  let floodFringe43 = riverFringe43.mesh("Unworked riverbank · pines");
  floodFringe43.castShadow = !1, root.add(floodFringe43);
  let mineFringe = mineFringe186.mesh("Mine pad · pre-construction conifers");
  mineFringe.castShadow = !1;
  let railFringe192 = sidingPines192.mesh("Mine rail · pre-depot conifers");
  railFringe192.castShadow = !1;
  let railRiver192 = sidingRiver192.mesh("Mine rail · pre-river conifers");
  return railRiver192.castShadow = !1, root.add(mineFringe, railFringe192, railRiver192), stage.scene.add(root), { root, rails, piles, arableFringe42, floodFringe43, mineFringe, railFringe192, railRiver192, road: path, railBed, sidingFloor250: floor };
}
var campRideStops39 = ["camp", "woods", "ridge"];
function campRideState39(raw) {
  let ok = (k) => campRideStops39.includes(k), valid = ok(raw?.from) && ok(raw?.to) && (raw.from !== raw.to || raw.aboard === !0);
  return {
    from: valid ? raw.from : "",
    to: valid ? raw.to : "",
    aboard: valid && raw.aboard === !0,
    trips: Math.min(1e7, Math.max(0, Math.floor(Number(raw?.trips) || 0))),
    last: ok(raw?.last) ? raw.last : ""
  };
}
function campRideName39(k) {
  return estateWords(...{ camp: ["Лагерь", "Camp"], woods: ["Сосновый разъезд", "Pine siding"], ridge: ["Ключевой бор", "Springwood"] }[k] || ["Платформа", "Platform"]);
}
function campRideStopDistance39(k) {
  return k === "camp" ? 0 : k === "ridge" ? campNorthTrack38.end : campNorthTrack38.woods;
}
function campRideDock39(s) {
  return !s?.started || s.wait <= 0 ? "" : campRideStops39.find((k) => (k !== "ridge" || s.rail) && Math.abs(s.distance - campRideStopDistance39(k)) < 0.015) || "";
}
function campRideNear39(g, key, range = 2.15) {
  let h = g.world.hero, p = campNorthStops38[key];
  return !!p && Math.hypot(h.x - p.x, h.z - p.z) <= range;
}
function campRideStopNext39(s) {
  return s.next === "return" ? "woods" : s.next;
}
function campRideSeconds39(s, stop) {
  if (campRideDock39(s) === stop) return 0;
  let next = s.next, d = s.distance, sec = s.wait;
  for (let i = 0; i < 5; i++) {
    let key = next === "return" ? "woods" : next, target = campRideStopDistance39(key);
    if (sec += Math.abs(target - d) / (s.rail ? 4.1 : 2.38), key === stop) return Math.ceil(sec);
    d = target, sec += s.rail ? 2.6 : 2, next = next === "camp" ? "woods" : next === "woods" && s.rail ? "ridge" : next === "ridge" ? "return" : "camp";
  }
  return 0;
}
function campRidePath39(g) {
  let s = g.forestLine38, offset = s.rail ? -3.6 : -1.8, d = (s.started ? s.distance : campNorthTrack38.woods) + offset, p = campNorthAt38(d), rest = d - Math.max(0, Math.min(campNorthTrack38.end, d));
  return p.x += Math.sin(p.yaw) * rest, p.z += Math.cos(p.yaw) * rest, p;
}
function campRidePose39(g, seat = "hero") {
  let p = campRidePath39(g), sin = Math.sin(p.yaw), cos = Math.cos(p.yaw), front = seat === "hero" || seat === "plank50", x = seat === "guest1" ? -0.29 : seat === "guest2" ? 0.29 : seat === "plank50" ? -0.255 : seat === "hero" && campPlankRiding50(g) ? 0.255 : 0, z = front ? 0.59 : -0.6;
  return { x: p.x + cos * x + sin * z, z: p.z - sin * x + cos * z, y: 0.28, yaw: p.yaw + (front ? Math.PI : 0) };
}
function campRideSetHero39(g, p) {
  let h = g.world.hero;
  h.x = p.x, h.z = p.z, h.vx = 0, h.vz = 0, h.speed = 0, Number.isFinite(p.yaw) && (h.rot = p.yaw);
}
function campRideOff39(g, stop) {
  let r = g.passenger39, p = campNorthStops38[stop];
  return !r?.aboard || !p ? !1 : (campRideSetHero39(g, p), stop !== r.from && r.trips++, r.from = "", r.to = "", r.aboard = !1, r.last = stop, g.rideArrival39 = stop, g.estateCommitted = !0, !0);
}
function campRideClear39(g) {
  let r = g.passenger39;
  r && (r.from = "", r.to = "", r.aboard = !1, g.estateCommitted = !0);
}
function campRideService39(g, arrival = "") {
  let r = g.passenger39, s = g.forestLine38;
  if (r?.to) {
    if (!s?.started || !campNorthOpen38(g, r.to)) {
      campRideClear39(g);
      return;
    }
    if (!r.aboard) {
      if (!campRideNear39(g, r.from, 2.55) || g.uf) {
        campRideClear39(g);
        return;
      }
      if ((arrival || campRideDock39(s)) !== r.from) return;
      r.aboard = !0, g.huntFocus = null, g.bookLook37 = !1, g.estateCommitted = !0;
    }
    if (arrival === r.to) {
      campRideOff39(g, arrival);
      return;
    }
    campRideSetHero39(g, campRidePose39(g));
  }
}
function campRideTicket39(g, from, to2) {
  if (!g.forestLine38?.started || !campNorthOpen38(g, from) || !campNorthOpen38(g, to2) || from === to2 || !campRideNear39(g, from) || g.uf || HarborLogic.sailing(g)) return !1;
  let r = g.passenger39 || (g.passenger39 = campRideState39(null));
  return r.aboard ? !1 : (r.from = from, r.to = to2, g.rideArrival39 = "", campRideService39(g), g.estateCommitted = !0, !0);
}
function campRideCoach39() {
  let body = new CampTimberBatch(), wheels = [];
  body.box(0, 0.35, 0, 0.98, 0.15, 1.55, "#5d4a38"), body.box(0, 0.49, 0, 1.04, 0.12, 1.83, "#785b3e");
  for (let i = 0; i < 10; i++) body.box(0, 0.575, (i - 4.5) * 0.175, 1.02, 0.065, 0.164, i % 2 ? "#c39965" : "#b48a58");
  for (let side of [-1, 1]) {
    let z = side * 0.61;
    body.box(0, 0.76, z, 0.88, 0.27, 0.23, "#48776a");
    for (let dx2 of [-0.44, 0.44])
      body.box(dx2, 0.89, z + side * 0.17, 0.064, 0.56, 0.066, "#957246");
    body.box(0, 0.93, z, 0.98, 0.1, 0.37, "#b78956"), body.box(0, 1.11, z + side * 0.18, 0.99, 0.18, 0.065, "#729282"), body.box(0, 1.22, z + side * 0.18, 1.02, 0.05, 0.079, "#e0bf7b"), body.box(0.34, 0.52, side * 0.92, 0.37, 0.08, 0.19, "#9b7954");
  }
  body.box(0, 0.37, 1.06, 0.11, 0.1, 0.49, "#555b53");
  let root = new rt();
  root.name = "north-passenger-coach39", root.add(body.mesh("foresters-brake-coach"));
  for (let z of [-0.52, 0.52]) for (let sign of [-1, 1]) {
    let b = new CampTimberBatch();
    campCookRod35(b, [-0.06, 0, 0], [0.06, 0, 0], 0.235, 0.235, "#464e49", 12), campCookRod35(b, [sign * 0.062, 0, 0], [sign * 0.07, 0, 0], 0.147, 0.147, "#957e5c", 10);
    for (let i = 0; i < 3; i++) {
      let y = 0.14 * Math.cos(i * Math.PI / 3), z3 = 0.14 * Math.sin(i * Math.PI / 3);
      campCookRod35(b, [sign * 0.074, -y, -z3], [sign * 0.074, y, z3], 0.015, 0.015, "#56594d", 5);
    }
    let w = b.mesh("coach-wheel");
    w.position.set(sign * 0.47, 0.28, z), root.add(w), wheels.push(w);
  }
  return { root, wheels };
}
var campSeatedRigs39 = /* @__PURE__ */ new WeakMap();
function campPoseSeated39(char, yaw, active) {
  if (!char) return;
  let rig = campSeatedRigs39.get(char);
  if (!active) {
    if (rig?.applied) {
      for (let l of rig.legs)
        l.hip.quaternion.copy(l.hipQ), l.knee.quaternion.copy(l.kneeQ), l.foot.position.copy(l.footPos);
      rig.applied = !1;
    }
    return;
  }
  if (!rig) {
    let bones = char.skinMesh?.skeleton?.bones || [], find = (name) => bones.find((b) => b.name === name), legs = [];
    for (let suffix of ["L", "R"]) {
      let hip = find("UpperLeg" + suffix), knee = find("LowerLeg" + suffix), foot = find("Foot" + suffix);
      hip && knee && foot && legs.push({ hip, knee, foot, hipQ: hip.quaternion.clone(), kneeQ: knee.quaternion.clone(), footPos: foot.position.clone() });
    }
    rig = { legs, a: new T(), b: new T(), c: new T(), q: char.body.quaternion.clone(), turn: char.body.quaternion.clone(), applied: !1 }, campSeatedRigs39.set(char, rig);
  }
  rig.applied && campPoseSeated39(char, yaw, !1);
  let sin = Math.sin(yaw), cos = Math.cos(yaw), steer = (bone, dx2, dy, dz) => {
    bone.getWorldQuaternion(rig.q), rig.a.set(0, 1, 0).applyQuaternion(rig.q), bone.parent.getWorldQuaternion(rig.q).invert(), rig.a.applyQuaternion(rig.q).normalize(), rig.b.set(dx2, dy, dz).normalize().applyQuaternion(rig.q), rig.turn.setFromUnitVectors(rig.a, rig.b), bone.quaternion.premultiply(rig.turn);
  };
  for (let l of rig.legs)
    l.hipQ.copy(l.hip.quaternion), l.kneeQ.copy(l.knee.quaternion), l.footPos.copy(l.foot.position), steer(l.hip, sin * 0.93, -0.27, cos * 0.93), steer(l.knee, -sin * 0.12, -1, -cos * 0.12), rig.c.set(0, Math.max(0.25, l.knee.position.length()), 0), l.knee.localToWorld(rig.c), l.foot.parent.worldToLocal(rig.c), l.foot.position.copy(rig.c);
  rig.applied = !0;
}
function campRideSeatActor39(stage) {
  let g = stage.gameRef, actor = stage.hero, char = actor?.char, active = !!g?.passenger39?.aboard;
  if (!active && !stage.rideActor39) return;
  if (!active) {
    stage.handAxe && (stage.handAxe.group.visible = stage.rideActor39.axe), actor?.shadow && (actor.shadow.visible = stage.rideActor39.shadow), stage.rideActor39 = null;
    return;
  }
  if (!char) return;
  stage.rideActor39 ??= { axe: stage.handAxe?.group.visible ?? !0, shadow: actor.shadow.visible };
  let h = g.world.hero;
  actor.root.position.set(h.x, 0.28, h.z), actor.shadow.visible = !1, char.body.rotation.y = h.rot, stage.handAxe && (stage.handAxe.group.visible = !1), campPoseSeated39(char, h.rot, !0), campPlankSeatHeight50(char, actor.root);
}
function campRideRestoreActor39(stage) {
  stage.rideActor39 && campPoseSeated39(stage.hero?.char, 0, !1);
}
function campRideClearTrack39(g, dt) {
  let s = g.forestLine38;
  if (!s?.started || !dt || s.wait > 0) return;
  let p = campNorthAt38(s.distance), hero = g.world.hero;
  if (Math.abs(p.x - hero.x) > 29 || Math.abs(p.z - hero.z) > 29) return;
  let sin = Math.sin(p.yaw), cos = Math.cos(p.yaw), forward = s.next === "woods" || s.next === "ridge", back = s.rail ? 4.75 : 2.88, ahead = s.rail ? 8.1 : 5.35, low = forward ? -back - 0.8 : -back - ahead, high = forward ? ahead : 2.3;
  function clear(a, bounds, isQuarry) {
    if ((isQuarry ? !a.live || a.respawn || a.down : !a.alive) || a.hp <= 0) return;
    let dx2 = a.x - p.x, dz = a.z - p.z, along = dx2 * sin + dz * cos, across = dx2 * cos - dz * sin, edge = a.kind === "moose" || a.kind === "bull" ? 1.82 : 1.56;
    if (along < low || along > high || Math.abs(across) >= edge) return;
    let side = across < 0 ? -1 : 1, length = Math.min(2.8 * dt, edge - Math.abs(across) + 0.025);
    for (let bias of [0, 0.56, -0.56]) {
      let x = a.x + (cos * side + sin * bias) * length, z = a.z + (-sin * side + cos * bias) * length;
      if (!(bounds && (x < bounds.x0 || x > bounds.x1 || z < bounds.z0 || z > bounds.z1)) && !(!g.world.inAreas(x, z) || g.world.obstacles.some((o) => Math.abs(o.x - x) < o.r + 0.35 && Math.abs(o.z - z) < o.r + 0.35 && (x - o.x) ** 2 + (z - o.z) ** 2 < (o.r + 0.35) ** 2 && (x - o.x) ** 2 + (z - o.z) ** 2 < (a.x - o.x) ** 2 + (a.z - o.z) ** 2))) {
        a.rot = Math.atan2(x - a.x, z - a.z), a.x = x, a.z = z, isQuarry ? (a.mode = "run", a.surge = 0, a.windup = 0) : a.aggro || (a.tx = x, a.tz = z, a.state = "wander", a.speed = 2.8);
        return;
      }
    }
  }
  for (let a of g.beasts.list) clear(a, ir[a.kind], !1);
  for (let i = 0; i < g.rifleHunt.animals.length; i++) {
    let a = g.rifleHunt.animals[i], den = campDens[i];
    !den || !a.live || clear(a, { x0: den.x - den.r - 0.28, x1: den.x + den.r + 0.28, z0: den.z - den.r - 0.28, z1: den.z + den.r + 0.28 }, !0);
  }
}
function campRouteDesks46(desks) {
  for (let [kind, desk] of Object.entries(desks)) {
    let method = kind === "market" ? "paint" : "draw", paint = desk[method];
    desk[method] = function(...args) {
      let result = paint.apply(this, args), wrap = this.panel || this.wrap;
      return wrap?.isConnected && (this.route46?.wrap !== wrap && (this.route46 = campRouteLayout46(this, wrap, kind)), this.route46.refresh()), result;
    };
  }
}
function campRouteLayout46(d, wrap, kind) {
  let g = d.g, h = d.hud, w = estateWords, sheet = wrap.querySelector(".sheet"), q = (s) => wrap.querySelector(s), el2 = (tag, cls = "", copy = "") => {
    let node = document.createElement(tag);
    return node.className = cls, node.textContent = copy, node;
  }, text = (node, value) => {
    node.textContent !== String(value) && (node.textContent = value);
  }, art = (id2) => {
    let n = el2("i", "rv46-art");
    return n.dataset.art = id2, n.setAttribute("aria-hidden", "true"), n;
  }, heading = (label) => el2("h3", "rv46-heading", label), card = (root, title2 = "") => {
    let n = el2("section", "rv46-card");
    return root.append(n), title2 && n.append(heading(title2)), n;
  }, native = (root, selector) => {
    let node = q(selector);
    return node && root.append(node), node;
  }, link = (label, go2, cls = "") => {
    let b = el2("button", cls, label);
    return b.type = "button", b.onclick = go2, b;
  }, more = (root, selectors, label = w("Подробности", "Details")) => {
    let row = el2("details", "rv46-more"), toggle = el2("summary", "", label);
    row.append(toggle);
    for (let s of selectors) native(row, s);
    return root.append(row), row;
  }, title = q(".sheet-h h2"), group = el2("div", "rv46-body");
  sheet.append(group), sheet.classList.add("rv46-sheet"), sheet.dataset.rv46 = kind;
  let top = q(".sheet-h");
  function tabs(entries, selected) {
    let n = el2("nav", "rv46-tabs");
    return n.setAttribute("aria-label", w("Разделы", "Sections")), entries.forEach(([key, label, on2, enabled = !0]) => {
      let b = link(label, on2);
      b.dataset.rv46tab = key, b.setAttribute("aria-pressed", String(key === selected)), b.disabled = !enabled, n.append(b);
    }), top.after(n), n;
  }
  let badge = () => el2("span", "rv46-badge"), valueRow = (root, picture, caption) => {
    let n = el2("div", "rv46-item"), v = el2("strong"), p = el2("div");
    return p.append(heading(caption), v), n.append(art(picture), p), root.append(n), v;
  };
  function trainMap(root, focus) {
    let s = g.forestLine38, keys = s.rail ? ["camp", "woods", "ridge"] : ["camp", "woods"], box = card(root), stage = el2("div", "rv46-track"), tag = badge(), line = el2("div", "rv46-line"), car = art(s.rail ? "train" : "cart"), labels = el2("div", "rv46-stops");
    return box.classList.add("rv46-map"), stage.append(tag, line), line.append(car), keys.forEach((key, i) => {
      let marker = el2("i");
      marker.style.left = i / (keys.length - 1) * 100 + "%", line.append(marker), labels.append(el2("span", "", campRideName39(key)));
    }), box.append(stage, labels), () => {
      let a = campNorthTrack38.woods, b = campNorthTrack38.end, v = s.started ? s.distance : a, fraction = s.rail ? v <= a ? 0.5 * v / a : 0.5 + 0.5 * (v - a) / (b - a) : v / a;
      car.style.left = Math.min(100, Math.max(0, 100 * fraction)) + "%";
      let dock = campRideDock39(s), stop = focus() || "camp";
      text(tag, s.started ? dock ? campRideName39(dock) : w("В пути", "In transit") + " · " + campRideSeconds39(s, stop) + w(" с", " s") : w("Ожидает груз", "Awaiting cargo"));
    };
  }
  let refresh = () => {
  };
  if (kind === "raft") {
    text(title, w("Лесосплав", "Timber rafting"));
    let raft = el2("div", "rv46-page"), wharf = el2("div", "rv46-page");
    group.append(raft, wharf);
    let active = "raft", select = (k) => {
      active = k, raft.hidden = k !== "raft", wharf.hidden = k !== "wharf";
      for (let b of nav.children) b.setAttribute("aria-pressed", String(k === b.dataset.rv46tab));
    }, nav = tabs([["raft", w("Сплав", "Rafting"), () => select("raft")], ["wharf", w("Пристань", "Wharf"), () => select("wharf")]], active), hero = card(raft), scene = art("water"), flow = el2("div", "rv46-water-flow");
    native(flow, ".rf43-progress");
    let ends = el2("div", "rv46-ends");
    ends.append(el2("b", "", w("Запань", "Log boom")), el2("b", "", w("Водопилка", "Watermill")));
    let phase = badge();
    flow.append(ends), hero.classList.add("rv46-water"), hero.append(scene, flow, phase);
    let mill = card(raft), stock = valueRow(mill, "wheel", w("Водяная лесопилка", "Water sawmill")), supply = el2("small", "rv46-muted");
    mill.append(supply), native(mill, "[data-rf43=main]").classList.add("rv46-action"), more(raft, [".rf43-band", ".rf43-note", ".rf43-stocks", ".rf43-actions"], w("Смена и улучшения", "Shift and upgrades"));
    let trade = native(wharf, ".rf43-contract"), details = trade.querySelector("details");
    details.open = !0, details.classList.add("rv46-card", "rv46-wharf");
    let lead = el2("div", "rv46-item"), boatcopy = el2("div");
    boatcopy.append(heading(w("Торговая баржа", "Trading barge"))), lead.append(art("barge"), boatcopy), details.prepend(lead);
    let order = details.querySelector(".wh43-order");
    boatcopy.append(order), details.querySelector("[data-wh43=book]").classList.add("rv46-gold"), more(details, [".wh43-volume"]);
    let carter = card(wharf);
    carter.append(heading(w("Извозчик", "Carter"))), trade.append(carter), native(carter, ".wh43-line"), native(carter, "[data-wh43=driver]");
    let lock = el2("p", "rv46-card rv46-lock", w("Пристань откроется после первой доски на водопилке.", "Saw the first plank at the watermill to open the wharf."));
    wharf.append(lock), select("raft"), refresh = () => {
      let s = g.raft43, count = campRaftCount43, logs = count(s.raft?.cargo), ready = count(s.boards), room = campRaftRoom43(g);
      text(phase, s.raft ? w("Брёвна на плоту", "Logs aboard") + " · " + logs : s.built ? w("У весов", "At the scales") + " · " + g.forestLine38.concession40.stock : w("Место запани", "Log boom site")), flow.classList.toggle("idle", !s.raft), text(stock, ready + " / " + room + " " + w("досок", "planks")), text(supply, s.saw ? w("Идёт распил", "Sawing") : s.worker ? w("Сплавщик", "Raftsman") + " · " + (s.auto ? w("на смене", "on duty") : w("отдыхает", "off duty")) : w("Ручной сплав", "Hand rafting")), lock.hidden = !trade.hidden;
    };
  } else if (kind === "join") {
    text(title, w("Столярная", "Joinery"));
    let maker = card(group, w("Комплекты мебели", "Furniture kits")), recipe = el2("div", "rv46-recipe");
    ["plank", "+", "plank", "+", "plank", "→", "kit"].forEach((x) => recipe.append(x === "+" || x === "→" ? el2("b", "", x) : art(x))), maker.append(recipe), native(maker, ".join41-progress");
    let status = el2("div", "rv46-pills"), made = badge(), staff = badge();
    status.append(made, staff), maker.append(status);
    let main = native(maker, "[data-join41=main]");
    main.classList.add("rv46-action");
    let ship = native(group, ".join41-shipping");
    ship.classList.add("rv46-card", "rv46-order");
    let shiphead = ship.querySelector(".bn41-heading"), qty = shiphead.querySelector("small"), prize = el2("div", "rv46-prize"), reward = el2("span");
    shiphead.prepend(art("cart")), qty.classList.add("rv46-badge"), reward.dataset.bench65Reward = "", prize.append(art("coins"), reward), shiphead.append(prize);
    let store = native(group, ".join41-store44"), det = store.querySelector("details");
    det.open = !0, det.classList.add("rv46-card", "rv46-stockroom");
    let gauge = el2("div", "rv46-stock-meter"), bar = el2("progress");
    bar.setAttribute("aria-label", w("Запас досок", "Plank stock")), gauge.append(art("plank"), bar), det.querySelector("summary").after(gauge);
    let stMore = el2("details", "rv46-more");
    stMore.append(el2("summary", "", w("Поставки", "Deliveries"))), det.append(stMore);
    for (let cls of [".store-status44", ".store-tally44"]) native(stMore, cls);
    more(group, [".join41-hint", ".join41-stock", ".join41-actions", ".inn44-link"], w("Снабжение", "Supplies"));
    let finish50 = campJoineryFinish50(d, wrap, { maker, recipe, staff, main, det, gauge });
    refresh = () => {
      let s = g.joinery41;
      d.shipping41?.(), text(made, w("Готово", "Ready") + " · " + s.ready + "/" + campJoineryLimit41), text(staff, s.job ? s.job.hand ? w("У верстака", "At the bench") : w("Столяр работает", "Joiner at work") : s.staff ? s.auto ? w("Столяр на смене", "Joiner on duty") : w("Выходной", "Off duty") : w("Ручная сборка", "Hand assembly")), bar.max = campStoreSizes44[g.store44.tier], bar.value = g.store44.stock.length, finish50();
    };
  } else if (kind === "forest" || kind === "market") {
    let nav = tabs([["forest", w("Дальний бор", "Far Forest"), () => h.openConcession40()], ["market", w("Торговые ряды", "Market square"), () => h.openMarket40(), campMarketOpen40(g)]], kind);
    if (kind === "forest") {
      let tally = native(group, ".f40-tally");
      tally.classList.add("rv46-tally");
      let stock = badge();
      tally.append(stock);
      let staff = card(group), rheading = heading(""), faces = el2("div", "rv46-faces"), food = badge();
      staff.append(rheading, faces, food);
      for (let i = 0; i < 3; i++) faces.append(art("forester" + i));
      let shift = el2("div", "forest64-shift"), message = el2("span"), kitchen = link(w("Открыть лесной двор", "Open forest yard"), () => {
        h.openYard38();
        let head = h.sheet?.querySelector(".sheet-h");
        if (!head || !h.estate46) return;
        let back = head.querySelector(".eh46-back");
        if (!back) {
          back = h.estate46.backButton("", () => {
          });
          let icon = head.querySelector(".ico");
          icon && (icon.hidden = !0), head.prepend(back);
        }
        back.title = w("В Дальний бор", "Back to Far Forest"), back.setAttribute("aria-label", back.title), back.onclick = () => {
          h.openConcession40();
          let focus = h.sheet?.querySelector('.forest64-shift:not([hidden]) button:not([hidden]),[data-forest40="main"]');
          focus?.focus({ preventScroll: !0 }), focus?.scrollIntoView({ block: "nearest" });
        };
      }, "forest64-pantry");
      shift.append(message, kitchen), staff.append(shift), native(staff, "[data-forest40=main]").classList.add("rv46-action"), native(staff, "[data-forest40=hire]");
      let nursery = link("", () => h.openNursery48("forest"), "ns48-entry");
      nursery.dataset.n48entry = "", nursery.innerHTML = campEstateIcon46("nursery48") + "<b>" + w("Лесной питомник", "Forest nursery") + '</b><i aria-hidden="true">›</i>', group.append(nursery);
      let freight49 = campFreightEntryDesk49(h, "forest");
      group.append(freight49);
      let demand = card(group, w("Спрос на рядах", "Market demand")), grid = el2("div", "rv46-goods");
      demand.append(grid);
      let amounts = {};
      for (let key of campMarketKinds40) {
        let td2 = el2("div"), v = el2("b");
        td2.append(art(key), v), grid.append(td2), amounts[key] = v;
      }
      let go2 = link(w("К торгам", "Visit market"), () => h.openMarket40(), "rv46-action");
      demand.append(go2), more(group, [".f40-tip", ".f40-balance", ".nr38-actions"], w("Перевозка и делянки", "Haulage and woodlots")), refresh = () => {
        let a = g.forestLine38.concession40, t = campForestTier40(a), num = a.residents.length;
        nursery.hidden = !a.open, freight49.hidden = !campFreightInfo49(g).open;
        let room = Math.max(0, Math.min(3, g.township38.level >= 3 && t >= 2 ? 3 : Math.min(g.township38.level - 1, 1 + t)));
        text(stock, w("Склад", "Stock") + " · " + a.stock + " / " + campForestCapacity40(a)), text(rheading, w("Бригада лесорубов", "Forestry crew") + " · " + num + "/" + room);
        for (let i = 0; i < 3; i++)
          faces.children[i].hidden = i >= Math.max(1, room), faces.children[i].classList.toggle("vacant", i >= num);
        text(food, w("Пайки", "Rations") + " · " + a.larder + "/5");
        let waiting = num > 0 && !a.larder && a.residents.some((worker) => worker.phase === "idle" && !worker.ration && !worker.load), blocked = a.open && a.stock >= campForestCapacity40(a);
        shift.hidden = !blocked && !waiting, kitchen.hidden = !waiting || blocked || a.mealWagon > 0 || a.mealOrder > 0 || g.yard38.stock.meals > 2, shift.hidden || text(message, blocked ? w("Весы заполнены. Тележкам нужна разгрузка.", "Scales full. The carts need room to unload.") : a.mealWagon ? w("Поезд везёт пайки · ", "Rations on the train · ") + a.mealWagon : a.mealOrder || g.yard38.stock.meals > 2 ? w("Пайки ждут поезда в лагере", "Rations await the train at camp") : w("Смена ждёт еды. Два обеда остаются в посёлке.", "The crew needs food. Two meals stay in town."));
        let open = campMarketOpen40(g);
        go2.disabled = !open, nav.lastChild.disabled = !open;
        for (let key of campMarketKinds40) {
          let offer = campMarketOffers40[key], call = g.market40.calls.find((c) => c.kind === key);
          text(amounts[key], w(...offer.goods) + " · " + (open ? call?.want || Math.min(offer.lots[g.market40.level], campMarketAvailable40(g, key)) : "—"));
        }
      };
    } else {
      let tiles = native(group, ".mk40-tiles");
      tiles.classList.add("rv46-customers");
      for (let row of tiles.children) {
        let a = art(row.dataset.customer);
        row.firstElementChild.replaceWith(a);
      }
      let info = native(group, ".mk40-ledger");
      info.classList.add("rv46-card"), native(info, ".mk40-main").classList.add("rv46-action"), more(group, [".mk40-shift"], w("Смена", "Shift"));
    }
  } else {
    text(title, w("Северная линия", "Northern line"));
    let home = () => h.openForestLine38(d.key || d.from || "camp");
    if (tabs([["north", w("Поезд", "Train"), home], ["tour", w("Экскурсии", "Excursions"), () => h.openOutings39()]], kind === "tour" ? "tour" : "north"), kind === "north") {
      let train = trainMap(group, () => d.key), ride = card(group, w("Поездка героя", "Personal journey")), place = badge();
      ride.append(place), native(ride, "[data-north38=ride39]").classList.add("rv46-action"), native(ride, "[data-north38=walk]").classList.add("rv46-alt");
      let cargo = card(group, w("Лесовозная линия", "Timber freight"));
      native(cargo, ".nr38-flow"), native(cargo, "[data-north38=crew]"), native(cargo, "[data-north38=rail]");
      let freightRail49 = campFreightEntryDesk49(h, "rail", () => d.key);
      cargo.append(freightRail49), more(group, [".nr38-help", ".nr38-head", ".nr38-actions"], w("Станции и маршруты", "Stations and routes")), refresh = () => {
        train(), text(place, campRideName39(d.key)), freightRail49.hidden = !campFreightInfo49(g).open;
      };
    } else if (kind === "ride") {
      let train = trainMap(group, () => g.passenger39.aboard ? d.to : d.from), host = native(group, ".ride39-boarding");
      host.classList.add("rv46-card"), host.prepend(heading(w("Поездка героя", "Personal journey"))), host.querySelector(".ride39-go").classList.add("rv46-action"), refresh = train;
    } else {
      native(group, ".ex39-ticket").classList.add("rv46-card");
      let buy = card(group, w("Группа на обед", "Lunch party")), party = badge();
      buy.append(party), native(buy, ".ex39-balance"), native(buy, "[data-ex39=main]").classList.add("rv46-gold"), native(buy, ".ex39-status");
      let visitLink57 = campVisitTillLink57(h, g, buy, wrap);
      more(group, [".ex39-actions"], w("Расписание и веранда", "Schedule and terrace")), refresh = () => {
        visitLink57();
        let s = g.outings39;
        text(party, w("Гостей", "Guests") + " · " + (s.trip?.size || (s.terrace ? 2 : 1))), group.lastChild.hidden = ![...group.lastChild.querySelectorAll("button")].some((b3) => !b3.hidden);
      };
    }
  }
  return { wrap, refresh };
}
var CampPassengerDesk39 = class {
  constructor(g, hud, parent, save, blocked, stop, line) {
    Object.assign(this, { g, hud, parent, save, blocked, stop, line }), this.next = 0, this.selection = {}, this.local = document.createElement("button"), this.local.type = "button", this.local.className = "ride39-local", this.local.hidden = !0, this.local.innerHTML = '<canvas width="68" height="50" aria-hidden="true"></canvas><span></span>', this.local.onclick = () => this.open(this.localKey), parent.append(this.local);
    let bar = this.bar = document.createElement("section");
    bar.className = "ride39-ticket", bar.hidden = !0, bar.innerHTML = '<canvas width="68" height="50" aria-hidden="true"></canvas><div class="ride39-bound"><small></small><b></b></div><button type="button"></button>', bar.querySelector("button").onclick = () => this.barAction(), parent.append(bar), this.picture(this.local.querySelector("canvas")), this.picture(bar.querySelector("canvas")), hud.openPassenger39 = (key) => this.open(key), this.panel = null;
  }
  picture(canvas) {
    let c = canvas.getContext("2d");
    c.clearRect(0, 0, 68, 50), c.drawImage(campGuideSprite38(this.g.forestLine38?.rail ? "train" : "cart"), 0, 10, 168, 148, 0, 0, 68, 50);
  }
  preferred(from) {
    let s = this.g.forestLine38, r = this.g.passenger39, pick = this.selection[from];
    return r?.from === from && r.to ? r.to : pick && campNorthOpen38(this.g, pick) ? pick : from === "camp" ? "woods" : from === "woods" && s.rail ? "ridge" : "camp";
  }
  open(key) {
    let g = this.g, s = g.forestLine38, r = g.passenger39, w = estateWords;
    if (!s?.started || !campNorthOpen38(g, key)) return !1;
    this.from = campRideStops39.includes(key) ? key : r?.from || "camp", this.to = this.preferred(this.from), this.stop(), this.panel = this.hud.mountSheet(
      "passenger39",
      it.log,
      w("Лесная линия", "Timber line"),
      '<div class="ride39-boarding"><div class="ride39-illustration"><canvas width="416" height="110" aria-hidden="true"></canvas></div><nav></nav><strong></strong><small></small><button class="ride39-go" type="button"></button></div>',
      "ride39-sheet"
    );
    let host = this.panel.querySelector(".ride39-boarding");
    this.host = host;
    let track = s.rail ? campRideStops39 : campRideStops39.slice(0, 2), nav = host.querySelector("nav");
    nav.setAttribute("aria-label", w("Выберите остановку", "Choose a stop"));
    for (let k of track) {
      let btn = document.createElement("button");
      btn.type = "button", btn.dataset.ride39 = k, btn.textContent = campRideName39(k), btn.onclick = () => {
        this.to = k, this.selection[this.from] = k, this.draw();
      }, nav.append(btn);
    }
    return host.querySelector(".ride39-go").onclick = () => this.buy(), this.draw(), !0;
  }
  draw() {
    if (!this.panel?.isConnected) return;
    let g = this.g, s = g.forestLine38, r = g.passenger39, w = estateWords, host = this.host, near = campRideNear39(g, this.from), board = r.aboard, origin = campRideName39(this.from), current = campRideDock39(s), stop = campRideName39(this.to), coords = { camp: 31, woods: 210, ridge: 385 }, stops = s.rail ? campRideStops39 : campRideStops39.slice(0, 2);
    s.rail || (coords.woods = 385), host.querySelectorAll("nav button").forEach((btn) => {
      let k = btn.dataset.ride39;
      btn.disabled = k === this.from && !board, btn.setAttribute("aria-pressed", String(k === this.to)), btn.classList.toggle("origin", k === this.from);
    });
    let txt = (node, text) => {
      node.textContent !== text && (node.textContent = text);
    };
    txt(host.querySelector("strong"), origin + " → " + stop), txt(host.querySelector("small"), board ? w("Билет в пути. Выход на выбранной платформе.", "On board. You will step off at the selected platform.") : near ? current === this.from ? w("Состав у настила. Можно садиться.", "The train is at the platform. You can board.") : w("Подойдёт через ", "Due in ") + campRideSeconds39(s, this.from) + w(" с. Подождите у настила.", " s. Wait beside the platform.") : w("Посадка у настила.", "Board beside the platform.")), txt(host.querySelector(".ride39-go"), board ? w("Выбрать остановку", "Set destination") : near ? current === this.from ? w("Сесть и поехать", "Board and ride") : w("Дождаться рейса", "Wait for the train") : w("К платформе", "Walk to platform"));
    let cv = host.querySelector("canvas"), c = cv.getContext("2d"), ratio = Math.max(0, Math.min(1, s.distance / (s.rail ? campNorthTrack38.end : campNorthTrack38.woods))), bg2 = c.createLinearGradient(0, 0, 0, 110);
    bg2.addColorStop(0, "#b7d6bd"), bg2.addColorStop(1, "#f0e1b6"), c.fillStyle = bg2, c.fillRect(0, 0, 416, 110);
    for (let i = 0; i < 36; i++) {
      let x3 = i * 13 - 4, base = 70 + Math.sin(i * 0.68) * 6, h = 17 + i * 13 % 24;
      c.fillStyle = i % 3 ? "#87a88f" : "#779b83", c.beginPath(), c.moveTo(x3 - h * 0.26, base), c.lineTo(x3, base - h), c.lineTo(x3 + h * 0.26, base), c.fill();
    }
    c.fillStyle = "#a8b98c", c.beginPath(), c.moveTo(0, 73), c.bezierCurveTo(92, 43, 154, 83, 230, 61), c.bezierCurveTo(302, 39, 351, 65, 416, 50), c.lineTo(416, 110), c.lineTo(0, 110), c.fill(), c.fillStyle = "#8a8065";
    for (let i = 0; i < 37; i++) c.fillRect(13 + i * 11, 88, 4, 10);
    c.fillStyle = "#58665b", c.fillRect(14, 89, 388, 2), c.fillRect(14, 95, 388, 2);
    for (let k of stops) {
      let x3 = coords[k];
      c.fillStyle = k === this.to ? "#3f705f" : "#826340", c.fillRect(x3 - 2, 60, 4, 33), c.fillRect(x3 - 14, 57, 29, 10), c.fillStyle = "#edcf8d", c.fillRect(x3 - 9, 61, 17, 2);
    }
    let d = s.distance, woods = campNorthTrack38.woods, end = campNorthTrack38.end, x = s.rail ? d <= woods ? 31 + 179 * d / woods : 210 + 175 * (d - woods) / (end - woods) : 31 + 354 * ratio;
    c.drawImage(campGuideSprite38(s.rail ? "train" : "cart"), x - 41, 25, 82, 82);
  }
  buy() {
    let g = this.g, r = g.passenger39;
    if (r.aboard) {
      if (campNorthOpen38(g, this.to)) {
        r.to = this.to;
        let dock = campRideDock39(g.forestLine38);
        dock === this.to && campRideOff39(g, dock), this.save(), this.hud.closeSheet();
      }
      return;
    }
    if (!campRideNear39(g, this.from)) {
      let k = this.from;
      this.selection[k] = this.to, this.line.journal.navigateToTask({ spot: campNorthSite38(g, k) }) && (this.approaching = k, this.hud.closeSheet());
      return;
    }
    campRideTicket39(g, this.from, this.to) && (this.approaching = "", this.stop(), this.hud.closeSheet(), this.save(), this.next = 0);
  }
  barAction() {
    let g = this.g, r = g.passenger39;
    if (!r.to) return;
    if (!r.aboard) {
      campRideClear39(g), this.save();
      return;
    }
    let dock = campRideDock39(g.forestLine38);
    if (dock) {
      campRideOff39(g, dock), this.save();
      return;
    }
    let next = campRideStopNext39(g.forestLine38);
    next !== r.to ? (r.to = next, this.save()) : this.open(r.from);
  }
  tick(now) {
    let g = this.g, r = g.passenger39, s = g.forestLine38;
    if (!r || !s || (this.lastAboard68 !== r.aboard && (this.parent.classList.toggle("ride39-aboard", r.aboard), this.lastAboard68 = r.aboard), now < this.next)) return;
    this.next = now + 130, this.hud.sheetKind === "passenger39" && this.hud.sheetOpen && this.draw();
    let hidden = this.blocked();
    if (this.approaching && !hidden) {
      if (campRideNear39(g, this.approaching)) {
        let k = this.approaching;
        this.approaching = "", this.open(k);
        return;
      }
      g.journeyWalk || (this.approaching = "");
    }
    let key = !hidden && s.started && !r.to && campRideStops39.find((k) => campNorthOpen38(g, k) && campRideNear39(g, k, 1.95));
    if (this.local.hidden === !!key && (this.local.hidden = !key), key) {
      this.localKey = key;
      let label = this.local.querySelector("span"), message = s.rail ? estateWords("Ехать поездом", "Ride the train") : estateWords("Ехать на тележке", "Ride the trolley");
      label.textContent !== message && (label.textContent = message);
    }
    let hideBar = !!(hidden || !r.to);
    if (this.bar.hidden !== hideBar && (this.bar.hidden = hideBar), !this.bar.hidden) {
      let w = estateWords, dock = campRideDock39(s), next = campRideStopNext39(s), q = (k) => this.bar.querySelector(k), eta = campRideSeconds39(s, r.aboard ? r.to : r.from), assign = (el2, message) => {
        el2.textContent !== message && (el2.textContent = message);
      };
      assign(q("small"), (r.aboard ? w("В пути", "On board") : w("Ожидание", "Waiting")) + " · " + eta + w(" с", " s")), assign(q("b"), campRideName39(r.to)), assign(q("button"), r.aboard ? dock ? w("Выйти здесь", "Step off") : next !== r.to ? w("Выйти на следующей", "Get off at next stop") : w("Остановки", "Stops") : w("Отменить", "Cancel"));
    }
    this.lastRail !== s.rail && (this.lastRail = s.rail, this.picture(this.local.querySelector("canvas")), this.picture(this.bar.querySelector("canvas"))), this.arrived !== r.trips && this.arrived !== void 0 && g.rideArrival39 && typeof this.hud.toast == "function" && (this.hud.toast(estateWords("Прибыли · ", "Arrived · ") + campRideName39(g.rideArrival39)), g.rideArrival39 = ""), this.arrived = r.trips;
  }
}, campCraneBase49 = { x: -16.85, z: -85.62 }, campCraneBunk49 = { x: -19.28, z: -86 }, campCraneLogs49 = /* @__PURE__ */ new Map(), campCraneBelts49 = /* @__PURE__ */ new Map(), campCraneTypes49 = {
  log_pine: ["#9d6e49", "#d09662", "#dfb777", "#ac8050"],
  log_birch: ["#e0d4b4", "#8a8275", "#e3cba3", "#aa906e"],
  log_spruce: ["#795b47", "#a6845b", "#d8b482", "#92714e"],
  log_oak: ["#725744", "#74553e", "#cba16e", "#936a44"]
};
function campCraneLog49(id2) {
  if (campCraneLogs49.has(id2)) return campCraneLogs49.get(id2);
  let [bark, line, cut, ring] = campCraneTypes49[id2], b = new CampTimberBatch(), rod = (a, c, r, s, col, edges = 9) => campCookRod35(b, a, c, r, s, col, edges);
  rod([0, 0, -0.746], [0, 0, 0.746], 0.114, 0.109, bark, 10);
  for (let sign of [-1, 1]) {
    let z = sign * 0.747;
    rod([0, 0, z], [0, 0, z + sign * 7e-3], 0.103, 0.103, cut, 10), rod([9e-3, -4e-3, z + sign * 8e-3], [9e-3, -4e-3, z + sign * 0.011], 0.064, 0.062, ring, 10), rod([9e-3, -4e-3, z + sign * 0.012], [9e-3, -4e-3, z + sign * 0.015], 0.053, 0.053, cut, 9), b.face([0, 0, z + sign * 0.016], [-0.012, 0.095, z + sign * 0.016], [2e-3, 0.097, z + sign * 0.016], ring);
  }
  for (let i = 0; i < 6; i++) {
    let a = i * 2.4, r = 0.113, c = Math.cos(a), s = Math.sin(a), z = -0.57 + i * 0.19;
    id2 === "log_birch" ? b.quad([r * c, r * s, z], [0.112 * Math.cos(a + 0.8), 0.112 * Math.sin(a + 0.8), z + 9e-3], [0.112 * Math.cos(a + 0.68), 0.112 * Math.sin(a + 0.68), z + 0.041], [r * c, r * s, z + 0.036], line) : b.quad([r * c, r * s, z], [r * Math.cos(a + 0.14), r * Math.sin(a + 0.14), z + 0.02], [r * Math.cos(a + 0.19), r * Math.sin(a + 0.19), z + 0.21], [r * Math.cos(a + 0.14), r * Math.sin(a + 0.14), z + 0.244], line);
  }
  let mesh = b.mesh("Cut timber · " + id2);
  return campCraneLogs49.set(id2, mesh), mesh;
}
function campCraneSlot49(i) {
  return [(i % 4 - 1.5) * 0.234, Math.floor(i / 4) * 0.195, (i % 4 % 2 - 0.5) * 0.042];
}
var CampCraneStock49 = class {
  constructor(parent, name) {
    this.root = new rt(), this.root.name = name, parent.add(this.root), this.matrix = new vt(), this.instances = /* @__PURE__ */ new Map(), this.stamp = null;
  }
  set(items, start = 0, landing = start, settle = 0, shiftX = 0, shiftY = 0) {
    let blend = Math.round(settle * 48) / 48, stamp = start + "|" + landing + "|" + blend + "|" + items.join(",");
    if (this.stamp !== stamp) {
      this.stamp = stamp;
      for (let m of this.instances.values()) m.count = 0;
      for (let i = 0; i < Math.min(items.length, 12); i++) {
        let id2 = items[i];
        if (!Object.hasOwn(campCraneTypes49, id2)) continue;
        let mesh = this.instances.get(id2);
        if (!mesh) {
          let src = campCraneLog49(id2);
          mesh = new ze(src.geometry, src.material, 12), mesh.name = this.root.name + " · " + id2, mesh.castShadow = !0, mesh.receiveShadow = !0, mesh.frustumCulled = !1, mesh.count = 0, this.instances.set(id2, mesh), this.root.add(mesh);
        }
        let slot = campCraneSlot49(start + i);
        if (blend) {
          let end = campCraneSlot49(landing + i);
          slot[0] += (end[0] - shiftX - slot[0]) * blend, slot[1] += (end[1] - shiftY - slot[1]) * blend, slot[2] += (end[2] - slot[2]) * blend;
        }
        this.matrix.makeTranslation(...slot), mesh.setMatrixAt(mesh.count++, this.matrix);
      }
      for (let m of this.instances.values())
        m.visible = m.count > 0, m.instanceMatrix.needsUpdate = !0;
    }
  }
};
function campCraneLash49(count, lifting) {
  let key = count + (lifting ? "lift" : "secure");
  if (campCraneBelts49.has(key)) return campCraneBelts49.get(key).clone();
  let b = new CampTimberBatch(), n = Math.max(1, Math.min(12, count)), x02 = 1 / 0, x12 = -1 / 0, y12 = 0;
  for (let i = 0; i < n; i++) {
    let [x, y] = campCraneSlot49(i);
    x02 = Math.min(x02, x - 0.11), x12 = Math.max(x12, x + 0.11), y12 = Math.max(y12, y + 0.105);
  }
  let pts = [];
  for (let i = 0; i < n; i++) {
    let [x, y] = campCraneSlot49(i);
    for (let k = 0; k < 10; k++) {
      let a = k * Math.PI / 5;
      pts.push([x + Math.cos(a) * 0.118, y + Math.sin(a) * 0.118]);
    }
  }
  pts.sort((a, b3) => a[0] - b3[0] || a[1] - b3[1]);
  let cross = (a, b3, c) => (b3[0] - a[0]) * (c[1] - a[1]) - (b3[1] - a[1]) * (c[0] - a[0]), half = (arr) => {
    let h = [];
    for (let p of arr) {
      for (; h.length > 1 && cross(h.at(-2), h.at(-1), p) <= 0; ) h.pop();
      h.push(p);
    }
    return h.pop(), h;
  }, hull = half(pts).concat(half([...pts].reverse())), xm2 = (x02 + x12) / 2, rod = (a, c, r, col) => campCookRod35(b, a, c, r, r, col, 5), shoulder = (side) => hull.reduce((a, b3) => side * (b3[0] - a[0]) + (b3[1] - a[1]) > 0 ? b3 : a);
  for (let z of [-0.45, 0.45]) {
    let p = hull.map((pt2) => [pt2[0], pt2[1], z]);
    for (let i = 0; i < p.length; i++) rod(p[i], p[(i + 1) % p.length], 0.015, "#b9a174");
    if (lifting) {
      for (let side of [-1, 1]) {
        let [x, y] = shoulder(side);
        rod([x, y, z], [xm2, y12 + 0.29, z], 0.016, "#a49571");
      }
      rod([xm2, y12 + 0.29, z], [xm2, y12 + 0.47, 0], 0.018, "#64625a");
    } else {
      let [x, y] = shoulder(1);
      b.box(x, y + 5e-3, z, 0.052, 0.031, 0.055, "#4f5751");
    }
  }
  let m = b.mesh(lifting ? "Two lifting slings and bridle" : "Railway load binders");
  return campCraneBelts49.set(key, m), m.clone();
}
function campCraneSetLash49(parent, n, lift) {
  parent.lashCount49 !== n && (parent.lashCount49 = n, parent.lash49 && (parent.remove(parent.lash49), parent.lash49 = null), n && (parent.lash49 = campCraneLash49(n, lift), parent.add(parent.lash49)));
}
function campCraneMill49() {
  let root = new rt();
  root.name = "Springwood timber yard";
  let b = new CampTimberBatch(), mast = campCraneBase49, bunk = campCraneBunk49, beam = "#94714d", trim = "#c49b67", steel = "#59625e", sole = "#6b6656", brown = "#72553e", rod = (p, q, r, s, c, e = 7) => campCookRod35(b, p, q, r, s, c, e);
  for (let dx2 of [-0.34, 0.34]) for (let dz of [-0.32, 0.32]) b.box(mast.x + dx2, 0.15, mast.z + dz, 0.37, 0.22, 0.35, "#8d8b78");
  for (let dx2 of [-0.34, 0.34]) b.box(mast.x + dx2, 0.32, mast.z, 0.19, 0.18, 0.97, beam);
  for (let dz of [-0.32, 0.32]) b.box(mast.x, 0.48, mast.z + dz, 0.92, 0.15, 0.18, trim);
  rod([mast.x, 0.3, mast.z], [mast.x, 3.33, mast.z], 0.185, 0.137, beam, 10);
  for (let y of [0.54, 1.14, 2.92, 3.23]) rod([mast.x, y, mast.z], [mast.x, y + 0.075, mast.z], y > 2.8 ? 0.173 : 0.191, y > 2.8 ? 0.173 : 0.191, steel, 10);
  for (let dx2 of [-0.36, 0.36]) for (let dz of [-0.33, 0.33]) rod([mast.x + dx2, 0.52, mast.z + dz], [mast.x + 0.06 * Math.sign(dx2), 1.24, mast.z + 0.06 * Math.sign(dz)], 0.047, 0.05, trim);
  rod([mast.x, 3.32, mast.z], [mast.x, 3.43, mast.z], 0.16, 0.092, "#b49b63", 9);
  for (let z of [-0.51, 0.52]) {
    b.box(bunk.x, 0.145, bunk.z + z, 1.3, 0.15, 0.16, brown), rod([bunk.x - 0.57, 0.24, bunk.z + z], [bunk.x + 0.57, 0.24, bunk.z + z], 0.07, 0.069, trim, 9);
    for (let x of [-0.6, 0.6])
      rod([bunk.x + x, 0.19, bunk.z + z], [bunk.x + x * 1.09, 0.59, bunk.z + z], 0.047, 0.043, beam), rod([bunk.x + x, 0.215, bunk.z + z], [bunk.x + x, 0.27, bunk.z + z], 0.058, 0.054, steel);
  }
  let wx2 = mast.x + 0.49, wz = mast.z + 0.37;
  for (let dx2 of [-0.2, 0.2])
    b.box(wx2 + dx2, 0.46, wz, 0.073, 0.49, 0.33, beam), rod([wx2 + dx2, 0.66, wz], [wx2 + dx2 + 0.036, 0.66, wz], 0.092, 0.089, steel);
  rod([wx2 - 0.24, 0.66, wz], [wx2 + 0.25, 0.66, wz], 0.102, 0.102, steel, 10);
  for (let i = 0; i < 7; i++) rod([wx2 - 0.15 + i * 0.044, 0.66, wz], [wx2 - 0.11 + i * 0.044, 0.66, wz], 0.128, 0.122, "#baa073", 10);
  rod([wx2 - 0.28, 0.66, wz], [wx2 - 0.22, 0.66, wz], 0.14, 0.14, steel, 10);
  let guide = { x: -20.62, z: -84.52 };
  for (let z of [-0.09, 0.09]) b.box(guide.x, 0.21, guide.z + z, 0.14, 0.35, 0.07, beam);
  rod([guide.x, 0.3, guide.z - 0.07], [guide.x, 0.3, guide.z + 0.07], 0.072, 0.071, steel, 8), rod([wx2 - 0.06, 0.58, wz], [wx2 - 0.34, 0.2, wz + 0.29], 0.016, 0.016, "#aa956e", 5), rod([wx2 - 0.34, 0.2, wz + 0.29], [guide.x, 0.28, guide.z], 0.016, 0.016, "#aa956e", 5);
  let towBatch = new CampTimberBatch();
  campCookRod35(towBatch, [0, 0, 0], [0, 1, 0], 0.016, 0.016, "#a68e69", 5);
  let tow = towBatch.mesh("Weigh cart haul rope");
  tow.castShadow = !1, tow.position.set(guide.x, 0.28, guide.z), root.add(tow);
  let foot = b.mesh("Timber and stone foundations · log yard");
  root.add(foot);
  let crank = new rt(), cr2 = new CampTimberBatch();
  crank.position.set(wx2 + 0.255, 0.66, wz);
  for (let i = 0; i < 12; i++) {
    let a = i * 0.524, v = (i + 1) * 0.524;
    campCookRod35(cr2, [0.025, Math.cos(a) * 0.205, Math.sin(a) * 0.205], [0.025, Math.cos(v) * 0.205, Math.sin(v) * 0.205], 0.02, 0.02, steel, 5), i % 3 === 0 && campCookRod35(cr2, [0.025, 0, 0], [0.025, Math.cos(a) * 0.2, Math.sin(a) * 0.2], 0.019, 0.017, "#9f916a", 6);
  }
  campCookRod35(cr2, [0, 0, 0.19], [0.115, 0, 0.19], 0.025, 0.032, brown, 6), crank.add(cr2.mesh("Winch wheel")), root.add(crank);
  let plaque = new rt(), pb2 = new CampTimberBatch();
  plaque.position.set(bunk.x - 0.91, 0.024, bunk.z + 0.4), pb2.box(0, 0.61, 0.01, 0.067, 1.15, 0.07, beam), pb2.box(0, 1.03, 0, 0.53, 0.36, 0.066, brown), pb2.box(0, 1.03, 0.039, 0.485, 0.314, 0.024, "#577567");
  let cream = "#ead1a0";
  for (let [x, y] of [[-0.1, 0.987], [0.028, 0.987], [-0.035, 1.085]]) campCookRod35(pb2, [x, y, 0.053], [x, y, 0.065], 0.043, 0.043, cream, 8);
  pb2.box(0.115, 1.101, 0.062, 0.13, 0.025, 0.021, cream), pb2.box(0.164, 1.057, 0.062, 0.022, 0.083, 0.021, cream), plaque.add(pb2.mesh("Timber hoist · wooden pictogram")), plaque.rotation.y = 0.19, root.add(plaque);
  let jib = new rt(), arm = new CampTimberBatch();
  jib.position.set(mast.x, 0, mast.z);
  let railLen = 3.73;
  for (let side of [-1, 1])
    arm.box(0.086 * side, 2.94, 1.42, 0.077, 0.153, railLen + 0.25, beam), campCookRod35(arm, [0.1 * side, 3.36, 0], [0.1 * side, 3.02, railLen - 0.28], 0.029, 0.027, steel, 6), campCookRod35(arm, [0.1 * side, 1.89, 0.07], [0.1 * side, 2.89, 1.48], 0.06, 0.055, trim);
  for (let z of [-0.44, -0.16, 0.6, 1.34, 2.06, 2.85, 3.39]) arm.box(0, 2.946, z, 0.265, 0.156, 0.067, "#626a62");
  arm.box(0, 2.7, -0.43, 0.37, 0.39, 0.31, "#69716b"), arm.box(0, 2.8, -0.43, 0.386, 0.048, 0.324, "#b19a6b"), jib.add(arm.mesh("Iron-bound slewing boom")), root.add(jib);
  let head = new rt(), hd2 = new CampTimberBatch();
  head.position.y = 2.88, campCookRod35(hd2, [-0.125, -0.06, 0], [0.125, -0.06, 0], 0.101, 0.1, sole, 10);
  for (let side of [-1, 1]) hd2.box(side * 0.117, -0.04, 0, 0.035, 0.196, 0.167, steel);
  head.add(hd2.mesh("Pulley carriage")), jib.add(head);
  let cab = new CampTimberBatch();
  campCookRod35(cab, [0, 0, 0], [0, 1, 0], 0.017, 0.017, "#695f4a", 6);
  let cable = cab.mesh("Moving hoist rope");
  head.add(cable), cable.castShadow = !1;
  let hk = new CampTimberBatch();
  for (let side of [-1, 1]) hk.box(side * 0.045, -5e-3, 0, 0.036, 0.12, 0.088, steel);
  campCookRod35(hk, [0, -0.029, 0], [0, -0.122, 0.01], 0.022, 0.021, "#515c58", 7), campCookRod35(hk, [0, -0.122, 0.01], [0, -0.153, 0.069], 0.022, 0.022, "#515c58", 7), campCookRod35(hk, [0, -0.153, 0.069], [0, -0.11, 0.095], 0.023, 0.016, "#69736a", 7);
  let hook = hk.mesh("Iron hook");
  return root.add(hook), { root, crank, plaque, jib, head, cable, hook, tow };
}
var campCraneSmooth49 = (t) => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
function campCraneMix49(a, b, t) {
  return a + (b - a) * t;
}
function campCraneYaw49(a, b, t) {
  return a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
}
var CampCraneYard49 = class {
  constructor(stage) {
    this.mill = campCraneMill49();
    let root = this.mill.root;
    stage.scene.add(root), this.rack = new CampCraneStock49(root, "Sorted railway timber"), this.carried = new CampCraneStock49(root, "Bound load on hook"), this.cart = campForestCart40(), this.cart.root.name = "Weighing cart", root.add(this.cart.root), this.cart.rows.forEach((m) => m.visible = !1), this.cartStock = new CampCraneStock49(root, "Load from forest scales"), this.up = new T(0, 1, 0), this.lineEnd = new T(), this.quay = campNorthAt38(campNorthTrack38.end - 1.5), this.returned = 0, this.lifting = !1;
  }
  async operator() {
    this.loading = !0;
    try {
      let look = a1.forester, asset = await Xe(look.key), p = new _n(asset, { ...look.palette, Shirt: "#c7a474", Vest: "#567261", Hat: "#ac784f", ClothCap: "#ac784f", Pants: "#625b50" }, look.height * 0.96, !1, { hide: look.hide });
      p.root.name = "Springwood railway slinger", p.root.position.set(campCraneBase49.x + 1.08, 0.067, campCraneBase49.z + 0.57), p.root.rotation.y = -1.93, p.root.add(ui(0.36, 0.24)), p.root.visible = !1, this.mill.root.add(p.root), this.person = p;
    } catch {
      this.retry = performance.now() + 5e3;
    } finally {
      this.loading = !1;
    }
  }
  tick(g, d, dt) {
    let s = g.forestLine38, m = this.mill, bunk = campCraneBunk49, base = campCraneBase49;
    m.plaque.visible = g.township38?.signs !== !1;
    let hauling = d.pile.length > 0 && d.travel < 1, n = Math.min(d.lift || 0, d.pile.length), now = g.time, from = { x: -19.25, z: -89.33 }, to2 = { x: bunk.x - 1.21, z: bunk.z - 0.23 }, cart = this.cart;
    hauling && (this.hauledAt = now);
    let t = hauling ? campCraneSmooth49(d.travel / 0.8) : 1 - campCraneSmooth49((now - (this.hauledAt ?? now - 5)) / 2.1), cx2 = campCraneMix49(from.x, to2.x, t), cz = campCraneMix49(from.z, to2.z, t), cyaw = Math.atan2(to2.x - from.x, to2.z - from.z);
    cart.root.position.set(cx2, 0.055, cz), cart.root.rotation.y = cyaw;
    for (let w of cart.wheels) w.rotation.x = -t * 11.5;
    this.lineEnd.set(cx2 + Math.sin(cyaw) * 0.75, 0.52, cz + Math.cos(cyaw) * 0.75).sub(m.tow.position), m.tow.scale.y = this.lineEnd.length(), m.tow.quaternion.setFromUnitVectors(this.up, this.lineEnd.normalize());
    let spill = hauling ? campCraneSmooth49((d.travel - 0.8) / 0.2) : 0, cs2 = this.cartStock;
    cs2.root.visible = hauling, hauling && (cs2.set(d.pile), cs2.root.position.set(campCraneMix49(cx2, bunk.x, spill), campCraneMix49(0.61, 0.428, spill), campCraneMix49(cz, bunk.z, spill)), cs2.root.rotation.y = campCraneYaw49(cyaw, 0, spill), campCraneSetLash49(cs2.root, d.pile.length, !1)), this.rack.root.position.set(bunk.x, 0.428, bunk.z), this.rack.set(hauling ? [] : n ? d.pile.slice(n) : d.pile, n);
    let seat = s.load.length + d.wagon.length, coal = this.carried, tip = this.quay, railYaw = Math.atan2(Math.sin(tip.yaw), Math.cos(tip.yaw)), pickupX = n && n < 4 ? (n - 4) * 0.117 : 0, u = n ? Math.max(0, Math.min(1, (2.6 - s.wait) / (2.6 - 0.38))) : 0, slew = n ? campCraneSmooth49((u - 0.32) / 0.45) : 0, up2 = n ? campCraneSmooth49((u - 0.13) / 0.22) : 0, down = n ? campCraneSmooth49((u - 0.74) / 0.26) : 0, y12 = 0.105 + 0.195 * Math.floor((Math.max(1, n) - 1) / 4), slot = campCraneSlot49(Math.min(seat, 11)), first = campCraneSlot49(0), endShift = n ? (slot[0] - first[0]) * (n + seat <= 4 ? 1 : 0) : 0, cargoX = tip.x + Math.cos(railYaw) * endShift, cargoZ = tip.z - Math.sin(railYaw) * endShift, restingY = 0.685 + (n ? slot[1] : 0), endX = cargoX + Math.cos(railYaw) * pickupX, endZ = cargoZ - Math.sin(railYaw) * pickupX, a02 = Math.atan2(bunk.x + pickupX - base.x, bunk.z - base.z), a1p = Math.atan2(endX - base.x, endZ - base.z), r02 = Math.hypot(bunk.x + pickupX - base.x, bunk.z - base.z), r12 = Math.hypot(endX - base.x, endZ - base.z), angle, radius, hookY;
    if (n) {
      let cargoY = campCraneMix49(campCraneMix49(0.428, 1.61, up2), restingY, down);
      angle = campCraneYaw49(a02, a1p, slew), radius = campCraneMix49(r02, r12, slew);
      let x = base.x + Math.sin(angle) * radius, z = base.z + Math.cos(angle) * radius, yaw = campCraneYaw49(0, railYaw, slew);
      coal.set(d.pile.slice(0, n), 0, seat, down, endShift, slot[1]), coal.root.visible = !0, coal.root.position.set(x - pickupX * Math.cos(yaw), cargoY, z + pickupX * Math.sin(yaw)), coal.root.rotation.y = yaw, campCraneSetLash49(coal.root, n, !0), hookY = campCraneMix49(1.85, cargoY + y12 + 0.6, campCraneSmooth49(u / 0.13)), this.lastPose = { angle, radius, height: hookY }, this.lifting = !0;
    } else {
      coal.root.visible = !1, this.lifting && (this.returned = now, this.lifting = !1);
      let home = campCraneSmooth49((now - this.returned) / 1.65);
      if (this.lastPose && home < 1) {
        let q = this.lastPose;
        angle = campCraneYaw49(q.angle, a02, home), radius = campCraneMix49(q.radius, r02, home), hookY = campCraneMix49(q.height, 1.85, campCraneSmooth49(home * 2));
      } else
        angle = a02, radius = r02, hookY = 1.85;
    }
    m.jib.rotation.y = angle, m.head.position.z = radius, m.hook.position.set(base.x + Math.sin(angle) * radius, hookY, base.z + Math.cos(angle) * radius), m.hook.rotation.y = angle, m.cable.position.y = hookY - 2.88, m.cable.scale.y = Math.max(0.025, 2.82 - hookY);
    let active = n > 0 || hauling;
    active && (m.crank.rotation.x += dt * (n ? 6 : 4)), d.hired && !this.person && !this.loading && !(this.retry > performance.now()) && this.operator(), this.person && (this.person.root.visible = d.hired, d.hired && (this.person.play(active && this.person.has("Interact") ? "Interact" : "Idle", 0.16), this.person.mixer.update(dt)));
  }
};
function campCraneDraw49(view, dt) {
  let g = view.g, s = g.forestLine38, d = s.concession40?.freight49, open = !!(s.rail && s.started && s.concession40?.open && d), local = open && campForestNear40(g.world.hero, campCraneBase49, 32);
  if (view.land.root.userData.ridgeJib49 && (view.land.root.userData.ridgeJib49.visible = !open || s.ridge.length > 0), !local && view.yard49 && (view.yard49.mill.root.visible = !1), !open) {
    view.wagon?.logs49 && (view.wagon.logs49.root.visible = !1);
    return;
  }
  if (view.wagon) {
    let v = view.wagon;
    v.logs49 || (v.logs49 = new CampCraneStock49(v.root, "Northern flatcar timber"), v.logs49.root.position.y = 0.67);
    let stock = v.logs49, all = s.load.concat(d.wagon, (s.empireRail75?.wagon || []).filter((t) => !t.car75 && t.type === "logs").map((t) => "log_" + t.kind));
    stock.root.visible = !0, stock.set(all), campCraneSetLash49(stock.root, all.length, !1);
    for (let old of v.loads) old.visible = !1;
    for (let parcel of view.freight) parcel.position.y = all.length ? 0.21 + Math.floor((all.length - 1) / 4) * 0.195 : 0;
  }
  if (local) {
    let yard = view.yard49 || (view.yard49 = new CampCraneYard49(view.stage));
    yard.mill.root.visible = !0, yard.tick(g, d, dt);
  }
}
var campPlankSkids50 = { x: -0.7, z: -12.91 }, campPlankTimber50 = /* @__PURE__ */ new Map();
function campPlankBoard50(id2) {
  let src = campPlankTimber50.get(id2);
  if (src) return src;
  let wood = campJoineryWood41[id2] || "#d8ad70", colors = {
    plank_pine: ["#aa794e", "#e4bf88"],
    plank_birch: ["#bd9b70", "#edd4a6"],
    plank_spruce: ["#966e52", "#d2a677"],
    plank_oak: ["#81593f", "#bc8e63"]
  }, [line, cut] = colors[id2] || colors.plank_pine, b = new CampTimberBatch();
  b.box(0, 0.035, 0, 0.182, 0.07, 1.065, wood);
  for (let z of [-0.533, 0.533]) {
    b.box(0, 0.036, z, 0.176, 0.062, 5e-3, cut);
    for (let i = 0; i < 2; i++) b.box(-0.043 + i * 0.075, 0.035, z + Math.sign(z) * 3e-3, 4e-3, 0.049, 4e-3, line);
  }
  for (let side of [-1, 1]) {
    let x = side * 0.049;
    b.quad([x - 6e-3, 0.071, -0.43], [x + 2e-3, 0.071, -0.43], [x + 0.016, 0.071, -0.09], [x + 9e-3, 0.071, 0.36], line);
  }
  return b.quad([0.017, 0.071, -0.08], [0.047, 0.071, -0.01], [0.034, 0.071, 0.066], [0.011, 0.071, 0], line), b.quad([0.024, 0.072, -0.04], [0.038, 0.072, -0.01], [0.03, 0.072, 0.03], [0.02, 0.072, 0], wood), src = b.mesh("Joinery consignment · " + id2), campPlankTimber50.set(id2, src), src;
}
var CampPlankStack50 = class {
  constructor(parent, name, columns, pitch, capacity = 12) {
    this.root = new rt(), this.root.name = name, parent.add(this.root), this.columns = columns, this.pitch = pitch, this.capacity = capacity, this.types = /* @__PURE__ */ new Map(), this.helper = new vt();
  }
  set(ids, under = 0, flatcar = !1) {
    let key = under + "|" + ids.join("|");
    if (key === this.key) return this.top;
    this.key = key, this.root.visible = ids.length > 0;
    for (let m of this.types.values()) m.count = 0;
    let n = this.columns, height = Array.from({ length: n }, (_, i) => flatcar && under > i ? 0.775 + Math.floor((under - 1 - i) / n) * 0.195 : 0);
    if (flatcar) for (let i = 0; i < n; i++) height[i] || (height[i] = 0.592);
    for (let i = 0; i < Math.min(this.capacity, ids.length); i++) {
      let id2 = ids[i], col = (under + i) % n, m = this.types.get(id2);
      if (!m) {
        let src = campPlankBoard50(id2);
        m = new ze(src.geometry, src.material, this.capacity), m.name = this.root.name + " · " + id2, m.receiveShadow = m.castShadow = !0, m.frustumCulled = !1, m.count = 0, this.types.set(id2, m), this.root.add(m);
      }
      this.helper.makeTranslation((col - (n - 1) * 0.5) * this.pitch, height[col], (i * 5 % 3 - 1) * 0.014), m.setMatrixAt(m.count++, this.helper), height[col] += 0.071;
    }
    for (let m of this.types.values())
      m.visible = m.count > 0, m.count && (m.instanceMatrix.needsUpdate = !0);
    return this.top = Math.max(...height), this.top;
  }
};
function campPlankTrolley50() {
  let root = new rt(), bed = new CampTimberBatch(), metal = "#48544e", timber = "#977048", paint = "#476a62", gold = "#ba9564";
  for (let x of [-0.2, 0.2]) {
    bed.box(x, 0.221, 0, 0.067, 0.1, 0.925, timber);
    for (let z of [-0.38, 0.38]) bed.box(x, 0.245, z, 0.079, 0.124, 0.058, metal);
  }
  for (let i = 0; i < 6; i++) bed.box(0, 0.292, (i - 2.5) * 0.151, 0.554, 0.066, 0.145, i % 2 ? "#c59e6d" : "#b98f62");
  for (let x of [-0.235, 0.235]) for (let z of [-0.38, 0.38]) bed.box(x, 0.35, z, 0.053, 0.13, 0.061, paint);
  campCookRod35(bed, [-0.343, 0.202, 0], [0.343, 0.202, 0], 0.032, 0.032, metal, 8), root.add(bed.mesh("Plank trolley · oak bed and axle"));
  let pivot = new rt(), bars = new CampTimberBatch();
  pivot.position.set(0, 0.279, -0.137);
  for (let k of [-1, 1])
    campCookRod35(bars, [k * 0.223, 0, 0], [k * 0.153, 0.166, -0.248], 0.024, 0.019, paint, 7), campCookRod35(bars, [k * 0.153, 0.166, -0.248], [k * 0.144, 0.187, -0.302], 0.029, 0.027, timber, 8), campCookRod35(bars, [k * 0.238, 0, 0], [k * 0.21, 0, 0], 0.036, 0.036, gold, 7);
  pivot.add(bars.mesh("Trolley · hinged ash handles")), root.add(pivot);
  let wheels = [];
  for (let side of [-1, 1]) {
    let b = new CampTimberBatch();
    campCookRod35(b, [-0.031, 0, 0], [0.031, 0, 0], 0.194, 0.194, metal, 14), campCookRod35(b, [-0.034, 0, 0], [0.034, 0, 0], 0.171, 0.171, "#b38d61", 14);
    for (let i = 0; i < 4; i++) {
      let a = Math.PI * i / 4, y = Math.sin(a) * 0.16, z = Math.cos(a) * 0.16;
      campCookRod35(b, [side * 0.037, y, z], [side * 0.037, -y, -z], 0.012, 0.012, "#775e42", 5);
    }
    campCookRod35(b, [-0.047, 0, 0], [0.047, 0, 0], 0.053, 0.053, "#748076", 7);
    let m = b.mesh("Trolley · spoked wheel");
    m.position.set(side * 0.293, 0.2, 0), root.add(m), wheels.push(m);
  }
  return root.name = "Joinery supply trolley", { root, pivot, wheels, stock: new CampPlankStack50(root, "Boards on the joinery trolley", 3, 0.186) };
}
function campPlankRailside50() {
  let root = new rt(), b = new CampTimberBatch();
  for (let z of [-0.38, 0.38]) {
    b.box(0, 0.08, z, 0.87, 0.13, 0.132, "#897152"), b.box(0, 0.159, z, 0.9, 0.048, 0.149, "#ad8960");
    for (let x of [-0.414, 0.414])
      b.box(x, 0.235, z, 0.054, 0.23, 0.079, "#886b4d"), b.box(x, 0.214, z, 0.061, 0.036, 0.086, "#6a7366");
  }
  root.add(b.mesh("Camp departure · plank sleepers")), root.position.set(campPlankSkids50.x, 0.02, campPlankSkids50.z);
  let pile = new CampPlankStack50(root, "Waybilled boards awaiting their train", 4, 0.19);
  return pile.root.position.y = 0.183, { root, pile };
}
function campPlankBaggage50() {
  let root = new rt(), b = new CampTimberBatch();
  root.name = "Coach · folding baggage irons";
  for (let z of [-0.315, 0.315])
    b.box(-0.554, 0.75, z, 0.072, 0.29, 0.063, "#637468"), b.box(-0.61, 0.628, z, 0.174, 0.058, 0.079, "#647268"), b.box(-0.694, 0.68, z, 0.055, 0.16, 0.066, "#957850");
  return root.add(b.mesh("Coach trolley brackets")), root;
}
function campPlankRiding50(g) {
  let d = g.forestLine38?.plank50;
  return d?.phase === "up" || d?.phase === "down";
}
function campPlankSeatHeight50(person, root) {
  let hip = person.railHip50 ??= person.skinMesh?.skeleton?.bones.find((b) => b.name === "UpperLegL");
  if (!hip) return;
  let point = person.railSeatPoint50 ??= new T();
  hip.getWorldPosition(point), root.position.y += 1.025 - point.y;
}
function campPlankFlatcar50(view) {
  let g = view.g, s = g.forestLine38, d = s?.plank50, v = view.wagon;
  if (!v || !d) return;
  let allBoards = d.wagon.concat((s.empireRail75?.wagon || []).filter((t) => !t.car75 && t.type === "boards").map((t) => "plank_" + t.kind)), visible = allBoards.length > 0;
  if (!v.planks50 && !visible) return;
  let stack = v.planks50 ??= new CampPlankStack50(v.root, "Camp boards on the northern flatcar", 4, 0.231), regular = s.load.length + (s.concession40?.freight49?.wagon.length || 0) + (s.empireRail75?.wagon || []).filter((t) => !t.car75 && t.type === "logs").length, height = stack.set(allBoards, regular, !0), newYardOpen = !!(s.rail && s.started && s.concession40?.open && s.concession40.freight49);
  if (newYardOpen && v.plankOldLoads50 && (v.plankOldLoads50.root.visible = !1), !newYardOpen)
    if (visible) {
      let timber = v.plankOldLoads50 ??= new CampCraneStock49(v.root, "Railway timber beside camp planks");
      timber.root.position.y = 0.67, timber.root.visible = !0, timber.set(s.load);
      for (let load of v.loads) load.visible = !1;
    } else v.plankOldLoads50 && (v.plankOldLoads50.root.visible = !1);
  if (visible) for (let crate of view.freight) crate.position.y = Math.max(newYardOpen ? crate.position.y : 0, height - 0.574);
  else if (!newYardOpen) for (let crate of view.freight) crate.position.y = 0;
}
function campPlankDraw50(view, elapsed) {
  let g = view.g, d = g.forestLine38?.plank50;
  if (!d) return;
  let scene = view.stage.scene, hero = g.world.hero, active = d.sent > 0 || d.hired, inCamp = active && campForestNear40(hero, campPlankSkids50, 27), freight = view.plankTrip50;
  if (!freight && !active) return;
  freight || (freight = view.plankTrip50 = {}), inCamp && !freight.stand && (freight.stand = campPlankRailside50(), scene.add(freight.stand.root)), freight.stand && (freight.stand.root.visible = inCamp, inCamp && freight.stand.pile.set(d.platform));
  let riding = campPlankRiding50(g), w = d.worker, at = riding ? campRidePath39(g) : w;
  if (!(active && campForestNear40(hero, at, 29))) {
    freight.cart && (freight.cart.root.visible = !1), freight.person && (freight.person.root.visible = !1), freight.brackets && (freight.brackets.visible = !1), freight.lastX = null;
    return;
  }
  freight.cart || (freight.cart = campPlankTrolley50(), freight.brackets = campPlankBaggage50(), scene.add(freight.cart.root, freight.brackets));
  let cart = freight.cart, brackets = freight.brackets;
  if (cart.root.visible = !0, brackets.visible = riding, riding)
    cart.root.parent !== brackets && brackets.add(cart.root), brackets.position.set(at.x, 0.015, at.z), brackets.rotation.y = at.yaw, cart.root.position.set(-0.414, 0.971, 0.015), cart.root.rotation.set(0, 0, Math.PI / 2), cart.pivot.rotation.x = 2.56, freight.lastX = null;
  else {
    cart.root.parent !== scene && scene.add(cart.root);
    let yaw2 = w.rot || 0, lead = 0.69;
    if (cart.root.position.set(w.x + Math.sin(yaw2) * lead, 0.031, w.z + Math.cos(yaw2) * lead), cart.root.rotation.set(0, yaw2, 0), cart.pivot.rotation.x = 0, w.walking && freight.lastX != null) {
      let dist = Math.min(0.45, Math.hypot(w.x - freight.lastX, w.z - freight.lastZ));
      for (let wheel of cart.wheels) wheel.rotation.x += dist / 0.194;
    }
    freight.lastX = w.x, freight.lastZ = w.z;
  }
  if (cart.stock.set(d.cart), !riding && d.cart.length) {
    let wait = Math.max(0, Math.min(1, d.wait)), progress = 1 - wait, loading = d.phase === "loading", unloading = d.phase === "unload", f = loading ? campJoineryMix41(wait) : unloading ? campJoineryMix41(progress) : 0, packed = cart.stock.root;
    if (packed.position.set(0, 0.327, 0), f) {
      let target = loading ? { x: -3.72, z: 7.33 } : campStoreSite44, dx2 = target.x - cart.root.position.x, dz = target.z + (unloading ? 0.23 : 0) - cart.root.position.z, cos = Math.cos(cart.root.rotation.y), sin = Math.sin(cart.root.rotation.y);
      packed.position.x = (cos * dx2 - sin * dz) * f, packed.position.z = (sin * dx2 + cos * dz) * f;
      let level = unloading ? 0.326 + 0.087 * Math.floor((g.store44?.stock.length || 0) / 6) : 0.29;
      packed.position.y = 0.327 + (level - 0.327) * f + 0.16 * Math.sin(Math.PI * f);
    }
  }
  if (!view.asset) {
    !view.loading && !(view.retry > performance.now()) && view.prepare();
    return;
  }
  let man = freight.person;
  if (!man) {
    let l = view.look;
    man = freight.person = new _n(view.asset, { ...l.palette, Hat: "#a47850", ClothCap: "#a47850", Vest: "#49756b", Shirt: "#d4b983", Pants: "#655a51" }, l.height * 0.95, !1, { hide: l.hide });
    let satchel = new CampTimberBatch();
    satchel.box(-0.146, 0.481, -0.063, 0.105, 0.174, 0.142, "#87654d"), satchel.box(-0.146, 0.538, -0.047, 0.113, 0.072, 0.148, "#ab8761"), satchel.box(-0.147, 0.532, 0.03, 0.028, 0.039, 0.01, "#d6b684"), man.root.add(satchel.mesh("Conductor · leather waybill pouch")), man.root.name = "Joinery freight conductor", scene.add(man.root);
  }
  man.root.visible = !0;
  let p = riding ? campRidePose39(g, "plank50") : w, yaw = riding ? p.yaw : w.rot || 0;
  campPoseSeated39(man, yaw, !1), man.root.position.set(p.x, riding ? 0.28 : 0.05, p.z), man.root.rotation.y = yaw;
  let working = d.phase === "loading" || d.phase === "unload";
  if (man.play(!riding && w.walking ? man.has("Walk_Carry") ? "Walk_Carry" : "Walk" : working && man.has("Interact") ? "Interact" : "Idle", 0.14), man.mixer.update(elapsed), riding)
    campPoseSeated39(man, yaw, !0), campPlankSeatHeight50(man, man.root);
  else if (!working) {
    let solver = view.stage.joineryView41?.solver;
    if (solver) {
      man.root.updateWorldMatrix(!0, !0), cart.root.updateWorldMatrix(!0, !1);
      for (let side of ["L", "R"])
        cart.root.localToWorld(solver.target.set(side === "L" ? 0.144 : -0.144, 0.466, -0.439)), campJoineryArm41(man, side, solver.target, solver);
    }
  }
}
var campRailServiceBounds150 = { start: 9, end: campNorthTrack38.end - 9, split: 26, merge: 49, dwell: 7, run: 35 };
function campRailServiceOffset150(d, lane) {
  let p = campRailServiceBounds150, u = Math.max(0, Math.min(1, (d - p.split) / (p.merge - p.split)));
  return 4.35 + (lane === 1 ? 3.1 * Math.sin(Math.PI * u) ** 2 : 0);
}
function campRailServiceCenter150(d, lane) {
  let p = campNorthAt38(d), o = campRailServiceOffset150(d, lane);
  return { x: p.x + Math.cos(p.yaw) * o, z: p.z - Math.sin(p.yaw) * o };
}
function campRailServiceRun150(seconds) {
  let b = campRailServiceBounds150, leg = b.run + b.dwell, p = (seconds % (2 * leg) + 2 * leg) % (2 * leg), back = p >= leg, local = p - (back ? leg : 0), u = Math.max(0, Math.min(1, (local - b.dwell) / b.run)), move = u * u * (3 - 2 * u);
  return { d: b.start + (b.end - b.start) * (back ? 1 - move : move), lane: back ? 1 : 0, moving: u > 0 && u < 1, back };
}
function campRailServiceClearTrees150(trees) {
  let b = campRailServiceBounds150, samples = [];
  for (let d = b.start - 3; d <= b.end + 3; d += 0.22) for (let lane of [0, 1]) samples.push(campRailServiceCenter150(d, lane));
  let clear = (x, z, r = 2.18) => !samples.some((q) => (q.x - x) ** 2 + (q.z - z) ** 2 < r * r);
  for (let t of trees) {
    if (clear(t.x, t.z)) continue;
    let a = campNorthAreas38.find((v) => v.id === t.zone);
    if (!a) continue;
    let pick = null;
    for (let r = 0.65; r <= 8.5 && !pick; r += 0.35) for (let n = 0; n < 32 && !pick; n++) {
      let v = n * Math.PI / 16, x = t.x + r * Math.cos(v), z = t.z + r * Math.sin(v);
      x <= a.x0 + 1 || x >= a.x1 - 1 || z <= a.z0 + 1 || z >= a.z1 - 1 || campNorthClear38(x, z, 0.4) || !clear(x, z, 2.37) || trees.some((q) => q !== t && (q.x - x) ** 2 + (q.z - z) ** 2 < 2.67 ** 2) || (pick = { x, z });
    }
    pick && (t.x = pick.x, t.z = pick.z);
  }
}
function campTurnoutForest178(oaks, spruce, game) {
  let points = campRailFenceSamples171(2).filter((t) => ["north", "service", "service-siding"].includes(t.kind)).flatMap((t) => t.samples.filter((p) => p.z > -65 && p.z < -30)), clear = (x, z, r) => !points.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < r * r), all = [...oaks, ...spruce], moved = [], softZones = game.trees.filter((p) => p.x > -14 && p.x < 16 && p.z > -70 && p.z < -28);
  for (let list of [oaks, spruce]) for (let i = list.length - 1; i >= 0; i--) {
    let t = list[i];
    if (t.z < -64.8 || t.z > -31 || t.x < -11 || t.x > 14) continue;
    let radius = 1.32 + (list === oaks ? 0.64 : 0.55) * t.s;
    if (clear(t.x, t.z, radius)) continue;
    let before = [t.x, t.z], after = null, side = (Math.sign(t.x - campRailServiceCenter177(36, 0).x) || 1) > 0 ? 0 : Math.PI;
    for (let r = 1; r <= 7 && !after; r += 0.38) for (let k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8]) {
      let a = side + k * Math.PI / 8, x = t.x + r * Math.cos(a), z = t.z + r * Math.sin(a);
      if (!(!clear(x, z, radius + 0.26) || campNorthClear38(x, z, 0.42)) && ![...all, ...softZones].some((p) => p !== t && (p.x - x) ** 2 + (p.z - z) ** 2 < 1.82 ** 2)) {
        after = [x, z];
        break;
      }
    }
    after ? (t.x = after[0], t.z = after[1]) : list.splice(i, 1), moved.push({ before, after });
  }
  return moved;
}
function campTurnoutSide178(d, lane, x, y) {
  let p = campRailServicePose177(d, lane);
  return [p.x + Math.cos(p.yaw) * x, y, p.z - Math.sin(p.yaw) * x];
}
function campTurnoutFrogs178() {
  let b = campRailServiceBounds150, loc = (d, lane, side) => campTurnoutSide178(d, lane, side * 0.47, 0.177), cmp = (d, l) => loc(d, l, l ? -1 : 1), cross = (a, b3) => a[0] * b3[2] - a[2] * b3[0], vec = (a, b3) => [b3[0] - a[0], 0, b3[2] - a[2]], result = [];
  for (let [end, dir] of [[b.split, 1], [b.merge, -1]]) {
    let picked = null;
    for (let k = 0.25; k < 9 && !picked; k += 0.11) {
      let t = end + dir * k, a = cmp(t, 0), b3 = cmp(t + dir * 0.11, 0), v = vec(a, b3);
      for (let h = -1.6; h < 1.6; h += 0.11) {
        let u = t + h, c = cmp(u, 1), d = cmp(u + 0.11, 1), w = vec(c, d), ca2 = vec(a, c), det = cross(v, w);
        if (Math.abs(det) < 1e-8) continue;
        let s = cross(ca2, w) / det, r = cross(ca2, v) / det;
        if (s >= 0 && s <= 1 && r >= 0 && r <= 1) {
          picked = { end, dir, main: t + dir * 0.11 * s, branch: u + 0.11 * r, x: a[0] + s * v[0], z: a[2] + s * v[2] };
          break;
        }
      }
    }
    picked && result.push(picked);
  }
  return result;
}
function campTurnoutHardware178(parent) {
  let parts = new CampTimberBatch(), frogs = campTurnoutFrogs178(), bar = (a, b, w, y, h, col) => {
    let dx2 = b[0] - a[0], dz = b[2] - a[2], n = Math.hypot(dx2, dz) || 1, nx2 = -dz / n * w * 0.5, nz = dx2 / n * w * 0.5, face = (p, s, Y) => [p[0] + s * nx2, Y, p[2] + s * nz], A = face(a, 1, y), B3 = face(b, 1, y), C = face(b, -1, y), D = face(a, -1, y);
    parts.quad(A, B3, C, D, col), parts.quad(A, face(a, 1, y - h), face(b, 1, y - h), B3, col, 0.72), parts.quad(D, C, face(b, -1, y - h), face(a, -1, y - h), col, 0.8);
  };
  for (let f of frogs) {
    for (let [lane, d3, side] of [[0, f.main, -1], [1, f.branch, 1]])
      for (let u = -0.99; u < 0.98; u += 0.165) {
        let q = (v) => side * (0.355 + 0.06 * Math.max(0, (Math.abs(v) - 0.61) / 0.38)), a = campTurnoutSide178(d3 + u, lane, q(u), 0), b = campTurnoutSide178(d3 + u + 0.165, lane, q(u + 0.165), 0);
        bar(a, b, 0.037, 0.154, 0.048, "#a5a69a");
      }
    bar(campTurnoutSide178(f.main - 0.49, 0, 0.47, 0), campTurnoutSide178(f.main + 0.49, 0, 0.47, 0), 0.154, 0.11, 0.021, "#676253");
    let d = f.end + f.dir * 1.52, frame = (x, y) => campTurnoutSide178(d, 0, x, y), housing = frame(-1.03, 0.12), cap = frame(-1.03, 0.235), post = frame(-1.26, 0.16), tip = frame(-1.46, 0.46);
    parts.box(housing[0], housing[1], housing[2], 0.33, 0.18, 0.31, "#473f32"), parts.box(cap[0], cap[1], cap[2], 0.27, 0.05, 0.26, "#80745f"), bar(frame(-1.1, 0), frame(0.75, 0), 0.055, 0.107, 0.032, "#55534b"), campCookRod35(parts, post, tip, 0.025, 0.023, "#50594d", 8), parts.box(tip[0], tip[1], tip[2], 0.14, 0.11, 0.095, "#cb9b49");
  }
  if (parts.ps.length) {
    let mesh = parts.mesh("north-turnout-fittings178");
    mesh.castShadow = !1, parent.add(mesh);
  }
  parent.userData.turnouts178 = frogs;
}
function campRailServiceMesh150(parent, stage) {
  let b = campRailServiceBounds150, bld = (book, a, c, width, y, color) => {
    let dx2 = c.x - a.x, dz = c.z - a.z, l = Math.hypot(dx2, dz);
    if (l < 1e-3) return;
    let nx2 = -dz * width / (2 * l), nz = dx2 * width / (2 * l);
    book.quad([a.x + nx2, y, a.z + nz], [c.x + nx2, y, c.z + nz], [c.x - nx2, y, c.z - nz], [a.x - nx2, y, a.z - nz], color);
  }, side = (q, d) => ({ x: q.x + Math.cos(q.yaw) * d, z: q.z - Math.sin(q.yaw) * d });
  campRailBuild177(parent, campRailServiceRows177(b.start - 3, b.end + 3, 0), "rail-service177", { throwTies: !0 }), campRailBuild177(parent, campRailServiceRows177(b.split, b.merge, 1), "rail-service-bay177", { branch: !0, tight: !0 }), campTurnoutHardware178(parent);
  let signs = new CampTimberBatch();
  for (let d of [b.start - 2.9, b.end + 2.9]) {
    let a = campRailServicePose177(d, 0), left = side(a, -0.67), right = side(a, 0.67);
    for (let p of [left, right]) signs.box(p.x, 0.27, p.z, 0.16, 0.49, 0.16, "#69523b");
    bld(signs, left, right, 0.16, 0.51, "#b87b42");
  }
  for (let d of [b.split - 1.3, b.merge + 1.3]) {
    let q = side(campRailServicePose177(d, 0), -1.17);
    signs.box(q.x, 0.51, q.z, 0.11, 1.02, 0.11, "#4b4b3f"), signs.box(q.x, 1.09, q.z, 0.27, 0.4, 0.22, "#354139");
  }
  let poles = signs.mesh("north-service-stops-and-points");
  poles.castShadow = !1, parent.add(poles);
  let indicators = [b.split - 1.3, b.merge + 1.3].map((k) => {
    let p = side(campRailServicePose177(k, 0), -1.17);
    function lamp(color, y) {
      let b3 = new CampTimberBatch();
      b3.box(p.x, y, p.z, 0.125, 0.085, 0.225, color);
      let mesh = b3.mesh("north-service-signal");
      return mesh.castShadow = !1, parent.add(mesh), mesh;
    }
    return { red: lamp("#e86b45", 1.17), green: lamp("#8ae79b", 1.04) };
  }), stock = new rt();
  stock.name = "north-maintenance-consist", stage.scene.add(stock);
  let engine = campNorthVehicle38(!0), car = campNorthVehicle38(!0, !0);
  for (let l of car.loads) l.visible = !1;
  let crate = new CampTimberBatch();
  for (let x of [-0.32, 0.32])
    crate.box(x, 0.71, -0.23, 0.39, 0.3, 0.47, "#b17d48"), crate.box(x, 0.87, -0.23, 0.41, 0.058, 0.49, "#c09457");
  crate.box(0, 0.63, 0.38, 0.88, 0.14, 0.48, "#c2975f");
  let crateMesh = crate.mesh("north-service-tool-car");
  car.root.add(crateMesh);
  let stripe = new CampTimberBatch();
  return stripe.box(0, 0.73, 0.97, 0.87, 0.115, 0.09, "#e2b25d"), stripe.box(0, 1.02, -0.86, 0.86, 0.08, 0.082, "#e2b25d"), engine.root.add(stripe.mesh("north-service-locomotive-mark")), stock.add(engine.root, car.root), { stock, engine, car, indicators };
}
function campUpdateRailService150(view) {
  if (!(view.g.forestLine38?.rail && view.land)) {
    view.railService150 && (view.railService150.track.visible = !1, view.railService150.stock.visible = !1);
    return;
  }
  let s = view.railService150;
  if (!s) {
    let track = new rt();
    track.name = "north-maintenance-siding", view.stage.scene.add(track), s = view.railService150 = { track, ...campRailServiceMesh150(track, view.stage) };
  }
  s.track.visible = !0;
  let phase = campRailServiceRun150(view.g.time + 19), h = view.g.world.hero, p = campRailServicePose177(phase.d, phase.lane);
  s.stock.visible = (p.x - h.x) ** 2 + (p.z - h.z) ** 2 < 47 ** 2;
  for (let i = 0; i < s.indicators.length; i++)
    s.indicators[i].green.visible = phase.lane === i, s.indicators[i].red.visible = phase.lane !== i;
  if (s.stock.visible)
    for (let [v, offset] of [[s.engine, 0], [s.car, -2.12]]) {
      let q = campRailServicePose177(phase.d + offset, phase.lane);
      v.root.position.set(q.x, 0.015, q.z), v.root.rotation.y = q.yaw;
      for (let w of v.wheels) w.rotation.x = -phase.d / 0.235;
    }
}
var CAMP_PERMANENT_WAY177 = { pitch: 0.55, step: 0.3, head: 0.037, foot: 0.058 }, campStoneTexture177, campSteelMaterial177, campTieMaterial177;
function campRailStone177() {
  if (campStoneTexture177) return campStoneTexture177;
  let c = document.createElement("canvas");
  c.width = c.height = 256;
  let g = c.getContext("2d"), r = campFloorSeed175("crushed granite 177");
  g.fillStyle = "#706d62", g.fillRect(0, 0, 256, 256);
  let cells = 18, step = 256 / cells;
  for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
    let x = (i + 0.5) * step + (r() - 0.5) * 9, y = (j + 0.5) * step + (r() - 0.5) * 9, rad = 4.3 + r() * 5, turn = r() * 6.28, v = Math.round(121 + 34 * r()), ring = Array.from({ length: 6 }, (_, k) => {
      let a = turn + k * Math.PI / 3, R = rad * (0.7 + r() * 0.5);
      return [Math.cos(a) * R, Math.sin(a) * R];
    }), draw = () => {
      g.beginPath(), ring.forEach(([dx3, dy3], k) => k ? g.lineTo(dx3, dy3) : g.moveTo(dx3, dy3)), g.closePath(), g.fillStyle = "rgb(" + v + "," + (v - 3) + "," + (v - 10) + ")", g.fill();
      let [dx2, dy] = ring[0], [dx1, dy1] = ring[1], [dx22, dy2] = ring[2];
      g.beginPath(), g.moveTo(dx2, dy), g.lineTo(dx1, dy1), g.lineTo(dx22, dy2), g.lineTo(-0.8, -0.5), g.closePath(), g.fillStyle = "rgba(242,235,218,.11)", g.fill();
    };
    for (let ox2 of [-256, 0, 256]) for (let oy of [-256, 0, 256])
      x + ox2 < -12 || x + ox2 > 268 || y + oy < -12 || y + oy > 268 || (g.save(), g.translate(x + ox2, y + oy), draw(), g.restore());
  }
  let t = campStoneTexture177 = new _o(c);
  return t.wrapS = t.wrapT = Ps, t.colorSpace = Qe, t.anisotropy = 4, t;
}
function campRailFrames177(from, to2, point, segments = Math.ceil(Math.abs(to2 - from) / CAMP_PERMANENT_WAY177.step), cuts = []) {
  let params = [...Array.from({ length: segments + 1 }, (_, i) => from + (to2 - from) * i / segments), ...cuts].sort((a, b) => (a - b) * Math.sign(to2 - from)), rows = [], previous = null, length = 0;
  for (let u of params) {
    if (previous && Math.abs(u - previous.u) < 1e-8) continue;
    let p = point(u);
    previous && (length += Math.hypot(p.x - previous.x, p.z - previous.z, p.y - previous.y)), previous = { ...p, u, d: length }, rows.push(previous);
  }
  for (let i = 0; i < rows.length; i++) {
    let r = rows[i];
    if (Number.isFinite(r.yaw)) {
      r.nx = Math.cos(r.yaw), r.nz = -Math.sin(r.yaw);
      continue;
    }
    let a = rows[Math.max(0, i - 1)], b = rows[Math.min(rows.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    r.nx = (b.z - a.z) / l, r.nz = (a.x - b.x) / l;
  }
  return rows;
}
var campWestFade179 = (d) => Math.min(1, Math.max(0, (d - 0.5) / 2.2), Math.max(0, (20.6 - d) / 3));
function campWestRailBed179(r, b, skirt) {
  let v = r.westBank179, x = b.at(-1)[0], y = b.at(-1)[1], a = [-(x + 0.27 * v + 2e-3), y + 3e-3 * v, [0.62 - 0.12 * v, 0.62 - 0.08 * v, 0.62 - 0.2 * v]], c = [-(x + 0.13 * v + 1e-3), y + 0.018 * v, [0.62 - 0.1 * v, 0.62 - 0.15 * v, 0.62 - 0.27 * v]], d = [-Math.max(x - 0.13 * v, -b[1][0] + 0.012), y + 0.037 * v, [0.62 + 0.19 * v, 0.62 + 0.105 * v, 0.62 - 0.09 * v]];
  return [a, c, d, ...b.slice(1, -1), [-d[0], d[1], d[2]], [-c[0], c[1], c[2]], [-a[0], a[1], a[2]]];
}
function campWestRailDressing179(parent, rows) {
  let b = new CampTimberBatch(), rng = campFloorSeed175("cordon-litter179"), leaves = 0;
  for (let i = 4; i < rows.length - 4; i++) {
    let p = rows[i], w = p.westBank179;
    if (w < 0.34) continue;
    let skirt = 0.3 + 0.035 * Math.sin(p.x * 1.87 + p.z * 0.81) + 0.022 * Math.sin(p.x * 4.5 - p.z * 2.8), x = (p.g ?? 0.52) + 0.28 + skirt;
    for (let sign of [-1, 1]) for (let k = 0; k < 4; k++) {
      if (rng() > 0.81 * w) continue;
      let lateral = x + (0.018 + 0.13 * rng()) * w, forward = (rng() - 0.5) * 0.23, y = 0.015 + 0.03 * w * (1 - (lateral - x) / (0.3 * w)) + 5e-3, center = [p.x + p.nx * sign * lateral - p.nz * forward, y, p.z + p.nz * sign * lateral + p.nx * forward], a = rng() * 6.28, L = 0.032 + 0.081 * rng(), W = L * (0.28 + 0.39 * rng()), t = Math.sin(a), c = Math.cos(a), xy = (s, j, h = 0) => [center[0] + s * c - j * t, y + h, center[2] + s * t + j * c], tone = ["#a78049", "#b38a53", "#83653f", "#986945", "#c59858"][Math.floor(rng() * 5)], mid = xy(0, 0, 4e-3);
      b.face(xy(-L, 0), xy(-L * 0.15, W * 0.7), mid, tone, 0.83), b.face(xy(-L * 0.15, W * 0.7), xy(L, 0), mid, tone), b.face(xy(L, 0), xy(L * 0.1, -W), mid, tone, 0.91), b.face(xy(L * 0.1, -W), xy(-L, 0), mid, tone, 0.73), leaves++;
    }
  }
  if (leaves) {
    let m = b.mesh("cordon-flat-leaf-litter179");
    m.castShadow = !1, m.receiveShadow = !0, parent.add(m);
  }
  parent.userData.westShoulder179 = { leaves, draws: leaves ? 1 : 0 };
}
function campWestSmoothRoad179(poly) {
  let mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], mag = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), out = [poly[0]];
  for (let i = 1; i < poly.length - 1; i++) {
    let a = poly[i - 1], p = poly[i], b = poly[i + 1], lo2 = mag(a, p), hi2 = mag(p, b), cut = 0.32 * Math.min(lo2, hi2);
    if (cut < 0.01) {
      out.push(p);
      continue;
    }
    let A = mix(p, a, cut / lo2), B3 = mix(p, b, cut / hi2), ctrl = [A, mix(A, p, 0.4), mix(A, p, 0.8), mix(B3, p, 0.8), mix(B3, p, 0.4), B3];
    out.push(A);
    let n = Math.max(5, Math.ceil(cut * 2 / 0.105));
    for (let k = 1; k <= n; k++) {
      let q = ctrl;
      for (; q.length > 1; ) q = q.slice(1).map((v, j) => mix(q[j], v, k / n));
      out.push(q[0]);
    }
  }
  return out.push(poly.at(-1)), out;
}
var CAMP_OAK_RAIL_APRON179 = { id: "oak-rail-apron179", x0: 1.6, x1: 3.35, z0: -16.8, z1: -14.75, need: "gate_oak" };
function campRailWalkmask179(g) {
  let w = g.world, flags = campRailFenceFlags171(g);
  w.railWalkFlags179 = flags;
  let i = w.areas.findIndex((p) => p.id === "oak-rail-apron179");
  flags & 2 && i < 0 && w.areas.push(CAMP_OAK_RAIL_APRON179), !(flags & 2) && i >= 0 && w.areas.splice(i, 1);
}
var CAMP_RIVER_RAIL_WALK195 = Object.freeze({ id: "river-rail-walk195", x0: -45.05, x1: -42.35, z0: -19.4, z1: -14.4, need: "gate_spruce" });
function campRiverRailWalk195(g) {
  let a = g.world.areas, i = a.findIndex((r) => r.id === CAMP_RIVER_RAIL_WALK195.id), open = !!(g.world.railWalkFlags179 & 4) && g.isBuilt("gate_spruce") && a.some((r) => r.id === "spruce") && a.some((r) => r.id === "river_yard");
  open && i < 0 && a.push(CAMP_RIVER_RAIL_WALK195), !open && i >= 0 && a.splice(i, 1);
}
function campRailWorldFences179(p, flags) {
  return campRailFenceRuns171(p, [[p.from, p.to]], campRailFenceSamples171(flags)).map(([from, to2]) => ({ ...p, from, to: to2 }));
}
function campStationNav216(g, view, westbound = !1) {
  let d = RailLogic.visual(g);
  if (!d || !westbound && !d.bank || d.stage < 2 || d.cargo || !view.profile?.length) return null;
  let base = estateWorkerNav(g.workers), nav = new lu({ x0: base.x0, z0: base.z0, x1: base.x0 + base.nx * base.cell, z1: base.z0 + base.nz * base.cell });
  nav.blocked.set(base.blocked), nav.estateWorld = base.estateWorld, nav.estateNetwork = !0, nav.regions = base.regions;
  let home = FactoryLogic.visual(g)?.stage === 3 ? 9.62 : 8.72, bodies = [[0, 1.11, 1.6], [-3.19, 1, 1.5]];
  d.stage >= 3 && bodies.push([-6.04, 1, 1.5]), view.van && bodies.push([-8.92, 1, 1.48]);
  let sample = { position: { set(x, _y, z) {
    this.x = x, this.z = z;
  } }, rotation: { y: 0 } };
  for (let [offset, bodyW, bodyL] of bodies) {
    view.placeOnTrack(sample, home + offset);
    let x = sample.position.x, z = sample.position.z, c = Math.cos(sample.rotation.y), s = Math.sin(sample.rotation.y), w = bodyW + 0.29, l = bodyL + 0.29, span = Math.hypot(w, l);
    for (let j = nav.cj(z - span); j <= nav.cj(z + span); j++) for (let i = nav.ci(x - span); i <= nav.ci(x + span); i++) {
      let [px2, pz] = nav.center(i, j), ax2 = px2 - x, az = pz - z;
      Math.abs(ax2 * c - az * s) <= w && Math.abs(ax2 * s + az * c) <= l && (nav.blocked[j * nav.nx + i] = 1);
    }
  }
  return nav;
}
function campRailStockFraction218(o, w, l, x, z, hx2, hz, safe) {
  if (!o?.visible || Math.abs(o.position.x - x) > 4 || Math.abs(o.position.z - z) > 4) return safe;
  let c = Math.cos(o.rotation.y), s = Math.sin(o.rotation.y), ax2 = x - o.position.x, az = z - o.position.z, bx2 = hx2 - x, bz = hz - z, a02 = ax2 * c - az * s, a12 = ax2 * s + az * c, b02 = bx2 * c - bz * s, b12 = bx2 * s + bz * c;
  if (Math.abs(a02) < w - 1e-5 && Math.abs(a12) < l - 1e-5) {
    let before = Math.min(w - Math.abs(a02), l - Math.abs(a12));
    return Math.min(w - Math.abs(a02 + b02), l - Math.abs(a12 + b12)) > before + 1e-4 ? 0 : safe;
  }
  let lo2 = 0, hi2 = 1;
  if (Math.abs(b02) < 1e-7) {
    if (Math.abs(a02) >= w) return safe;
  } else {
    let m = (-w - a02) / b02, n = (w - a02) / b02;
    lo2 = Math.max(lo2, Math.min(m, n)), hi2 = Math.min(hi2, Math.max(m, n));
  }
  if (Math.abs(b12) < 1e-7) {
    if (Math.abs(a12) >= l) return safe;
  } else {
    let m = (-l - a12) / b12, n = (l - a12) / b12;
    lo2 = Math.max(lo2, Math.min(m, n)), hi2 = Math.min(hi2, Math.max(m, n));
  }
  return hi2 > lo2 && lo2 < safe ? Math.max(0, lo2 - 0.012) : safe;
}
function campRailStockStep179(g, dt, input, stage, cedar, north) {
  let h = g.world.hero, x = h.x, z = h.z;
  if (campCrossPlayerStep164(g, dt, input), !(dt > 0) || g.heroLocked() || Math.hypot(h.x - x, h.z - z) < 1e-6 || z < -42 || z > -8 || x < -90 || x > 10) return;
  let safe = 1;
  if (g.forestLine38?.rail && north.vehicle?.visible && (safe = campRailStockFraction218(north.engine?.root, 0.81, 1.21, x, z, h.x, h.z, safe), safe = campRailStockFraction218(north.wagon?.root, 0.76, 1.16, x, z, h.x, h.z, safe), safe = campRailStockFraction218(north.coach39?.root, 0.83, 1.24, x, z, h.x, h.z, safe)), cedar.root?.visible) {
    safe = campRailStockFraction218(cedar.engine, 1.11, 1.6, x, z, h.x, h.z, safe);
    for (let w of cedar.wagons) safe = campRailStockFraction218(w, 1, 1.5, x, z, h.x, h.z, safe);
    safe = campRailStockFraction218(cedar.van, 1, 1.48, x, z, h.x, h.z, safe);
  }
  if (stage.railLinkView151?.root.visible) for (let v of stage.railLinkView151.roster) v.unit.visible && (safe = campRailStockFraction218(v.loco.root, 0.81, 1.24, x, z, h.x, h.z, safe), safe = campRailStockFraction218(v.car.root, 0.76, 1.17, x, z, h.x, h.z, safe));
  safe < 1 && (h.x = x + (h.x - x) * safe, h.z = z + (h.z - z) * safe, h.vx = h.vz = h.speed = 0);
}
async function campCordonFeeders179(view) {
  try {
    let assets = await Promise.all([Xe("q:TimberLocomotive"), Xe("q:LogWagon")]), parts = view.roster.map((v) => assets.map((asset, i) => {
      let mesh = asset.scene.clone(!0), box = new Ee().setFromObject(mesh), span = box.max.z - box.min.z;
      if (!(span > 1 && span < 7) || !Number.isFinite(box.min.y)) throw Error("Unexpected Cordon train extents");
      let zscale = Math.min(1, 2.62 / span), sy = 0.92, kind = i ? "wagon" : "engine", fitting = new rt();
      fitting.name = "cordon-link-" + kind + "179", fitting.add(mesh), fitting.scale.set(1, sy, zscale), mesh.position.z = -(box.max.z + box.min.z) / 2, fitting.position.y = 0.16 - box.min.y * sy, mesh.traverse((n) => {
        n.isMesh && (n.castShadow = !1, n.receiveShadow = !0);
      });
      let gear = cedarArticulate(mesh, kind);
      return { fitting, gear, span: span * zscale, axles: kind === "engine" ? 0.895 * zscale : 0.786 * zscale, minY: box.min.y * sy };
    }));
    for (let j = 0; j < view.roster.length; j++) {
      let v = view.roster[j];
      for (let [i, car] of [v.loco, v.car].entries()) {
        let part = parts[j][i];
        for (let q of car.root.children) q !== v.pile && (q.visible = !1);
        part.fitting.visible = !0, car.root.add(part.fitting), car.cordon179 = part;
      }
      v.pile.position.y = 0.18, v.pile.scale.set(0.95, 0.88, 0.89);
    }
    view.cordon179 = "ready";
  } catch (error) {
    view.cordon179 = "fallback", console.warn("Cordon rolling stock", error);
  }
}
var campCordonArcs179;
function campCordonArc179(lane) {
  if (campCordonArcs179 || (campCordonArcs179 = [null, null]), campCordonArcs179[lane]) return campCordonArcs179[lane];
  let end = campLinkPath151().at(-1).distance, count = Math.ceil(end / 0.075), s = [0], last = campLinkPoint151(0, lane);
  for (let i = 1; i <= count; i++) {
    let p = campLinkPoint151(end * i / count, lane);
    s.push(s.at(-1) + Math.hypot(p.x - last.x, p.z - last.z)), last = p;
  }
  let u = (d) => {
    let k = Math.min(count, Math.max(0, d * count / end)), i = Math.min(count - 1, Math.floor(k));
    return s[i] + (s[i + 1] - s[i]) * (k - i);
  }, at = (metres) => {
    let lo2 = 0, hi2 = count;
    for (; hi2 - lo2 > 1; ) {
      let m = lo2 + hi2 >> 1;
      s[m] < metres ? lo2 = m : hi2 = m;
    }
    let t = Math.min(1, Math.max(0, (metres - s[lo2]) / (s[hi2] - s[lo2])));
    return campLinkPoint151(end * (lo2 + t) / count, lane);
  };
  return campCordonArcs179[lane] = { u, at, total: s.at(-1) };
}
function campCordonRailPose179(d, lane, part) {
  let ar2 = campCordonArc179(lane), u = ar2.u(d);
  if (Math.min(u, ar2.total - u) < part.axles * 1.3)
    return { ...campLinkPoseGeo151(d, lane), u };
  let lo2 = part.axles * 0.97, hi2 = part.axles * 1.44;
  for (let i = 0; i < 8; i++) {
    let m = (lo2 + hi2) * 0.5, a3 = ar2.at(u - m), b3 = ar2.at(u + m);
    Math.hypot(a3.x - b3.x, a3.z - b3.z) < 2 * part.axles ? lo2 = m : hi2 = m;
  }
  let a = ar2.at(u - lo2), b = ar2.at(u + lo2);
  return { x: (a.x + b.x) * 0.5, z: (a.z + b.z) * 0.5, y: (a.y + b.y) * 0.5, yaw: Math.atan2(b.x - a.x, b.z - a.z), pitch: -Math.atan2(b.y - a.y, 2 * part.axles), u };
}
function campCordonSetUnit179(car, d, lane) {
  let part = car.cordon179, q = part ? campCordonRailPose179(d, lane, part) : campLinkPoseGeo151(d, lane);
  if (car.root.position.set(q.x, q.y, q.z), car.root.rotation.set(q.pitch || 0, q.yaw, 0, "YXZ"), part) {
    let end = campLinkPath151().at(-1).distance, t = Math.max(0, Math.min(1, (d - end + 6) / 6));
    part.fitting.scale.x = 1 - 0.05 / 0.52 * t * t * (3 - 2 * t);
    let rise = (1 - d / end) * 0.048 * (1 - Math.min(1, d / 2));
    part.fitting.position.y = 0.16 - part.minY + Math.max(0, rise) + (lane ? 2e-3 : 0), cedarTurn(part.gear, -q.u / part.fitting.scale.z);
  } else for (let w of car.wheels) w.rotation.x = -d / 0.235;
}
function campRailShoulderMaterial220(mat) {
  return mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
   attribute float aRailShoulder220; varying float vRailShoulder220;`).replace("#include <begin_vertex>", `#include <begin_vertex>
   vRailShoulder220=aRailShoulder220;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
   varying float vRailShoulder220;`).replace("#include <color_fragment>", `#include <color_fragment>
   if(vRailShoulder220>.002){
    vec2 q=vMapUv;
    float blotch=.50+.24*sin(q.x*2.8+q.y*1.7)+.18*sin(q.y*6.1-q.x*3.4);
    float ripple=.075*sin(q.y*16.7+q.x*13.1)+.035*sin(q.y*31.6-q.x*25.4);
    float skin=smoothstep(.14,.99,vRailShoulder220+ripple*vRailShoulder220);
    float grit=dot(diffuseColor.rgb,vec3(.299,.587,.114));
    float cover=smoothstep(.43,.86,vRailShoulder220+blotch*.16);
    vec3 packed=mix(vec3(.203,.143,.073),vec3(.264,.204,.108),blotch);
    vec3 moss=mix(vec3(.158,.199,.087),vec3(.234,.275,.112),blotch);
    vec3 soil=mix(packed,moss,cover*smoothstep(.20,.78,blotch));
    soil*=mix(.83,1.14,smoothstep(.065,.285,grit));
    diffuseColor.rgb=mix(diffuseColor.rgb,soil,skin*.96);
   }`);
  }, mat.customProgramCacheKey = () => "rail-stone-earth-shoulder220", mat;
}
function campRailShoulderFactor220(i, n, r, opt) {
  let k = Math.min(i, n - i - 1), v = (n === 10 ? [1, 0.82, 0.51, 0.28] : [1, 0.52])[k] ?? 0;
  if (!opt.branch) return v;
  let t = Math.min(1, Math.max(0, ((r.separation ?? 1) - 0.74) / 0.76));
  return v * t * t * (3 - 2 * t) * 0.72;
}
function campRailBuild177(parent, rows, label, opt = {}) {
  if (opt.west) for (let i = 0; i < rows.length; i++) {
    let r = rows[i], p = rows[Math.max(0, i - 1)], q = rows[Math.min(rows.length - 1, i + 1)], k = Math.hypot(p.nx - q.nx, p.nz - q.nz) / (q.d - p.d || 1);
    r.westBank179 = campWestFade179(r.u) * Math.min(1, Math.max(0, (0.88 / (k || 5e-3) - 1.17) / 0.27));
  }
  let { pitch, head, foot } = CAMP_PERMANENT_WAY177, ties = 0, omitted = 0, tiesMesh = new CampTimberBatch(), gauge = (r) => r.g ?? 0.52, at = (r, x, y) => [r.x + x * r.nx, y, r.z + x * r.nz], defaultBed = (r) => {
    let shoulder = gauge(r) + 0.28, t02 = r.y - 0.106, t12 = Math.min(t02 - 0.014, 0.015), skirt = 0.3 + 0.035 * Math.sin(r.x * 1.87 + r.z * 0.81) + 0.022 * Math.sin(r.x * 4.5 - r.z * 2.8);
    return [[-shoulder - skirt, t12, 0.62], [-shoulder - 0.16, t02 - 0.027, 0.82], [-shoulder, t02, 0.99], [shoulder, t02, 0.99], [shoulder + 0.16, t02 - 0.027, 0.82], [shoulder + skirt, t12, 0.62]];
  }, profile = [
    [-foot, -0.086, "#54524b"],
    [-foot, -0.07, "#68615a"],
    [-0.018, -0.059, "#4e4b45"],
    [-0.018, -0.027, "#716961"],
    [-head, -0.019, "#867f74"],
    [-head, -9e-3, "#a5a499"],
    [-0.028, 0, "#b0b3a8"],
    [0.028, 0, "#acb1a8"],
    [head, -9e-3, "#91978f"],
    [head, -0.019, "#6f7068"],
    [0.018, -0.027, "#595751"],
    [0.018, -0.059, "#605a50"],
    [foot, -0.07, "#6c6356"],
    [foot, -0.086, "#514f47"]
  ], mesh = (name, stations, material, bed = !1, lay = null) => {
    let ps2 = [], uv = [], color = [], indices = [], shoulder220 = [], tint = new lt(), columns = 0;
    stations.forEach((r, i) => {
      let s = lay(r);
      columns = s.length;
      for (let [ci, [x, y, v]] of s.entries()) {
        let p = at(r, x, y);
        ps2.push(...p), bed ? (shoulder220.push(campRailShoulderFactor220(ci, columns, r, opt)), uv.push(p[0] * 0.89, p[2] * 0.89), Array.isArray(v) ? color.push(...v) : color.push(v, v, v)) : (tint.set(v), color.push(tint.r, tint.g, tint.b));
      }
      if (i)
        for (let j = 0; j < s.length - 1; j++) {
          let a = (i - 1) * columns + j, b = i * columns + j;
          indices.push(a, b, a + 1, a + 1, b, b + 1);
        }
    });
    let geom = new ke();
    geom.setAttribute("position", new ce(ps2, 3)), geom.setAttribute("color", new ce(color, 3)), bed && (geom.setAttribute("uv", new ce(uv, 2)), geom.setAttribute("aRailShoulder220", new ce(shoulder220, 1))), geom.setIndex(indices), geom.computeVertexNormals(), geom.computeBoundingSphere();
    let obj = new Ft(geom, material);
    return obj.name = name, obj.castShadow = !1, obj.receiveShadow = !0, parent.add(obj), obj;
  }, steel = campSteelMaterial177 ??= new _s({ vertexColors: !0, side: oi }), ballast = opt.bed === !1 ? null : campRailBuild177.ballast ??= campRailShoulderMaterial220(new _s({ map: campRailStone177(), vertexColors: !0, side: oi })), chunks = (stations, cb2) => {
    for (let i = 0; i < stations.length - 1; ) {
      let j = i + 1;
      for (; j < stations.length - 1 && stations[j].d - stations[i].d < 18; ) j++;
      cb2(stations.slice(i, j + 1), i), i = j;
    }
  };
  ballast && chunks(rows, (s, i) => mesh(label + "-stone-" + i, s, ballast, !0, (r) => {
    let b = defaultBed(r);
    if (opt.west) return campWestRailBed179(r, b);
    if (opt.branch) {
      let sh2 = Math.min(1, Math.max(0.04, (r.separation ?? 1) / 1.15));
      return b.map(([x, y, c]) => [x * sh2 * (opt.tight ? 0.84 : 1), y - 3e-3, c]);
    }
    return b;
  }));
  let count = 0;
  for (let side of [-1, 1]) {
    let active = rows;
    active.length < 2 || chunks(active, (s, i) => {
      mesh(label + "-steel-" + side + "-" + i, s, steel, !1, (r) => {
        let delta = r.separation ?? 1, scale = opt.branch ? Math.max(0.08, Math.min(1, delta * 5)) : 1, inside = r.branchSide === -side, nearFrog = inside ? Math.max(0, 1 - Math.abs(delta - 2 * gauge(r)) / 0.18) : 0, recess = opt.branch ? 0.018 * Math.max(0, 1 - delta / 0.2) + 0.022 * nearFrog : 0, west = opt.west ? campWestFade179(r.u) : 0;
        return profile.map(([w, y, c]) => [gauge(r) * side + w * scale * (1 + 0.13 * west), r.y + y * (1 + 0.115 * west) - recess, c]);
      }), count++;
    });
  }
  let palette = ["#8c6b50", "#7c6049", "#967359", "#826047", "#927259"], cursor = 1, layoutStart = Math.ceil((rows[0].d - 0.17) / pitch) * pitch + 0.17;
  for (let d = layoutStart; d <= rows.at(-1).d - 0.065; d += pitch) {
    if (d < rows[0].d + 0.06) continue;
    for (; cursor < rows.length - 1 && rows[cursor].d < d; ) cursor++;
    let a = rows[cursor - 1], b = rows[cursor], t = (d - a.d) / (b.d - a.d || 1), lerp = (k) => a[k] + (b[k] - a[k]) * t, len = Math.hypot(lerp("nx"), lerp("nz")) || 1, x = lerp("x"), y = lerp("y"), z = lerp("z"), nx2 = lerp("nx") / len, nz = lerp("nz") / len, g = gauge(a) + (gauge(b) - gauge(a)) * t, f = (dx2, dz, dy) => [x + dx2 * nx2 - dz * nz, y + dy, z + dx2 * nz + dz * nx2], separation = a.separation + (b.separation - a.separation) * t;
    if (opt.branch && separation < 0.76) {
      omitted++;
      continue;
    }
    let i = Math.round(d / pitch), w = g + 0.25, sw = 0.095, top = -0.077, low = -0.136, inner = opt.branch ? Math.max(0.2, Math.min(w, separation - w - 0.025)) : w, u = lerp("u"), n = opt.throwTies ? campRailServiceOffset150(u, 1) - campRailServiceOffset150(u, 0) : 0, spread = opt.throwTies && n < 1.06 ? Math.min(n, 1.25 * (1.06 - n)) + 0.08 * Math.min(1, n * 3) : 0, lo2 = a.branchSide === 1 ? -inner : -w, hi2 = a.branchSide === -1 ? inner : w + spread, core = [f(lo2 + 0.024, -sw + 0.018, top), f(hi2 - 0.024, -sw + 0.018, top), f(hi2 - 0.024, sw - 0.018, top), f(lo2 + 0.024, sw - 0.018, top)], edge = [f(lo2, -sw, top - 0.019), f(hi2, -sw, top - 0.019), f(hi2, sw, top - 0.019), f(lo2, sw, top - 0.019)], base = [f(lo2, -sw, low), f(hi2, -sw, low), f(hi2, sw, low), f(lo2, sw, low)], col = palette[(i % 5 + 5) % 5];
    tiesMesh.quad(...core, col);
    for (let j = 0; j < 4; j++) {
      let n3 = (j + 1) % 4;
      tiesMesh.quad(core[j], edge[j], edge[n3], core[n3], col, 0.89), tiesMesh.quad(edge[j], base[j], base[n3], edge[n3], col, 0.72);
    }
    for (let s of [-1, 1]) {
      let p = s * g;
      if (!(p - 0.09 < lo2 || p + 0.09 > hi2)) {
        tiesMesh.quad(f(p - 0.087, -0.071, top + 3e-3), f(p + 0.087, -0.071, top + 3e-3), f(p + 0.087, 0.071, top + 3e-3), f(p - 0.087, 0.071, top + 3e-3), "#595448");
        for (let m of [-0.072, 0.072]) {
          let u3 = p + m;
          tiesMesh.quad(f(u3 - 0.012, -0.028, top + 4e-3), f(u3 + 0.012, -0.028, top + 4e-3), f(u3 + 0.012, 0.028, top + 4e-3), f(u3 - 0.012, 0.028, top + 4e-3), "#aaa18b");
        }
      }
    }
    ties++;
  }
  if (ties) {
    let m = tiesMesh.mesh(label + "-timber");
    m.material.dispose(), m.material = campTieMaterial177 ??= new _s({ vertexColors: !0, side: oi }), m.castShadow = !1, parent.add(m);
  }
  (parent.userData.rail177 ??= []).push({
    label,
    ties,
    omitted,
    sections: count,
    length: rows.at(-1).d - rows[0].d,
    start: [rows[0].x, rows[0].y, rows[0].z, gauge(rows[0])],
    end: [rows.at(-1).x, rows.at(-1).y, rows.at(-1).z, gauge(rows.at(-1))]
  });
}
function campRailLinkRows177(lane) {
  let length = campLinkPath151().at(-1).distance;
  return campRailFrames177(lane ? 22 : 0, lane ? 50 : length, (d) => {
    let p = campLinkPoint151(d, lane), a = campLinkPoint151(Math.max(0, d - 0.42), lane), b = campLinkPoint151(Math.min(length, d + 0.42), lane), q = campLinkPoint151(d, 0), yaw = Math.atan2(b.x - a.x, b.z - a.z);
    if (!d)
      yaw = Math.atan2(1, (campCedarTrackZ171(-48.5 + 0.05) - campCedarTrackZ171(-48.5 - 0.05)) / 0.1);
    else if (d === length) {
      let n = campNorthTrack38.dist[42], a3 = campNorthAt38(n - 0.4), b3 = campNorthAt38(n + 0.4);
      yaw = Math.atan2(b3.x - a3.x, b3.z - a3.z);
    }
    let f = Math.max(0, Math.min(1, (d - length + 6) / 6)), g = 0.52 - 0.05 * f * f * (3 - 2 * f);
    return {
      x: p.x,
      z: p.z,
      y: p.y + 0.16 + (1 - d / length) * 0.048 * (1 - Math.min(1, d / 2)),
      g,
      yaw,
      branchSide: -1,
      separation: Math.hypot(p.x - q.x, p.z - q.z)
    };
  }, void 0, lane ? [] : [54.5]);
}
function campRailNorthernRows177() {
  let t = campNorthTrack38;
  return campRailFrames177(0, t.end, (d) => {
    let a = campNorthAt38(d - 0.4), b = campNorthAt38(d + 0.4);
    return { ...campNorthAt38(d), y: 0.177, g: 0.47, yaw: Math.atan2(b.x - a.x, b.z - a.z) };
  }, void 0, t.dist);
}
function campRailServiceCenter177(d, lane) {
  let p = campNorthAt38(d), dx2 = 0, dz = 0;
  for (let w of [1.8, 2.2, 2.6, 3, 3.4]) {
    let a = campNorthAt38(d - w), b = campNorthAt38(d + w);
    dx2 += (b.x - a.x) / (2 * w), dz += (b.z - a.z) / (2 * w);
  }
  let n = Math.hypot(dx2, dz) || 1, o = campRailServiceOffset150(d, lane);
  return { x: p.x + dz / n * o, z: p.z - dx2 / n * o };
}
function campRailServicePose177(d, lane) {
  let p = campRailServiceCenter177(d, lane), a = campRailServiceCenter177(d - 0.4, lane), b = campRailServiceCenter177(d + 0.4, lane);
  return { ...p, yaw: Math.atan2(b.x - a.x, b.z - a.z) };
}
function campRailServiceRows177(from, to2, lane) {
  return campRailFrames177(from, to2, (d) => {
    let p = campRailServicePose177(d, lane), q = campRailServiceCenter177(d, 0);
    return { ...p, y: 0.177 + (lane ? 3e-3 : 0), g: 0.47, branchSide: 1, separation: Math.hypot(p.x - q.x, p.z - q.z) };
  });
}
function campRailCedarRows177(view, from, to2, cuts = []) {
  return campRailFrames177(from, to2, (x) => ({ ...view.trackPoint(x), y: 0.249, g: 0.52 }), void 0, cuts);
}
var CAMP_BANK_RANGE180 = [37.8, 51.25];
function campBankEase180(x) {
  let t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}
function campBankSample180(d, o) {
  let [a, b] = CAMP_BANK_RANGE180, p = campLinkPoseGeo151(d, 0), fade = campBankEase180((d - a) / 2.05) * campBankEase180((b - d) / 2.3), u = (o - 1.1) / 3.18, crown = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, u)))), 1.45), relief = 0.21 + 0.074 * Math.sin((d - 38) * 0.81) + 0.043 * Math.cos(d * 1.72 + o * 0.93), knoll = 0.145 * Math.exp(-((d - 44) ** 2) / 3.1 - (o - 2.85) ** 2 / 0.82), x = p.x + Math.cos(p.yaw) * o, z = p.z - Math.sin(p.yaw) * o, y = 0.019 + fade * crown * (relief + knoll);
  return { x, z, y, fade, crown };
}
function campBankMaterial180() {
  let mat = new _s({ vertexColors: !0, side: oi, transparent: !0, depthWrite: !1 });
  return mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
attribute float bankFade180; varying float vBank180; varying vec2 vSoil180;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vBank180=bankFade180;vSoil180=position.xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying float vBank180; varying vec2 vSoil180;
float bankHash180(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bankNoise180(vec2 p){
 vec2 a=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
 return mix(mix(bankHash180(a),bankHash180(a+vec2(1.,0.)),f.x),
   mix(bankHash180(a+vec2(0.,1.)),bankHash180(a+vec2(1.)),f.x),f.y);
}
`).replace("#include <color_fragment>", `#include <color_fragment>
float fade180=smoothstep(.0,.97,vBank180);
float leafBreak180=bankNoise180(vSoil180*7.5)-.5;
diffuseColor.a*=clamp(fade180+leafBreak180*fade180*(1.0-fade180)*.52,0.0,1.0);
if(diffuseColor.a<.004)discard;
float noise180=bankNoise180(vSoil180*15.0);
float wear180=1.0-smoothstep(.27,1.0,length(fwidth(vSoil180*15.0)));
diffuseColor.rgb*=1.0+wear180*.16*(noise180-.48)+(bankNoise180(vSoil180*2.7)-.5)*.117;
`);
  }, mat.customProgramCacheKey = () => "north-connector-earth-180", mat;
}
function campConnectorBank180(parent, g) {
  let [start, end] = CAMP_BANK_RANGE180, cols = 11, steps = 58, points = [], color = [], alpha = [], indices = [], nearby = g.world.areas.filter((a) => a.x0 < -9 && a.x1 > -29 && a.z0 < -10 && a.z1 > -24), sample = (d, o) => {
    let q = campBankSample180(d, o), best = 1;
    for (let a of nearby) {
      let f = Math.hypot(Math.max(a.x0 - q.x, 0, q.x - a.x1), Math.max(a.z0 - q.z, 0, q.z - a.z1));
      f < best && g.world.inAreas(Math.max(a.x0 + 0.012, Math.min(a.x1 - 0.012, q.x)), Math.max(a.z0 + 0.012, Math.min(a.z1 - 0.012, q.z))) && (best = f);
    }
    return q.y = Math.min(q.y, 0.036 + 0.45 * campBankEase180(best / 0.85)), q;
  }, shade = new lt(), humus = new lt("#7b7144"), loam = new lt("#8a7b50"), grass = new lt("#7b884f"), top = 0, rendered = [];
  for (let i = 0; i <= steps; i++) for (let j = 0; j < cols; j++) {
    let d = start + (end - start) * i / steps, f = j / (cols - 1), o = 1.1 + 3.18 * f, q = sample(d, o);
    top = Math.max(top, q.y);
    let a = q.fade * campBankEase180(f / 0.19) * campBankEase180((1 - f) / 0.24);
    if (alpha.push(a), points.push(q.x, q.y, q.z), shade.copy(humus).lerp(loam, 0.45 + 0.26 * Math.cos(d * 0.59 + o * 1.86)).lerp(grass, campBankEase180((f - 0.25) / 0.66)), shade.multiplyScalar(0.96 + 0.045 * Math.sin(d * 1.51 + o * 2.7)), color.push(shade.r, shade.g, shade.b), i && j) {
      let k = i * cols + j;
      indices.push(k - cols - 1, k - 1, k - cols, k - 1, k, k - cols);
    }
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(points, 3)), geo.setAttribute("color", new ce(color, 3)), geo.setAttribute("bankFade180", new ce(alpha, 1)), geo.setIndex(indices), geo.computeVertexNormals(), geo.computeBoundingSphere();
  let earth = new Ft(geo, campBankMaterial180());
  earth.name = "middle-connector-woodland-bank180", earth.receiveShadow = !0, earth.castShadow = !1, parent.add(earth);
  let b = new CampTimberBatch(), r = campFloorSeed175("middle fern bank 180"), tracks = campRailFenceSamples171(4), obstacles = g.world.obstacles.filter((o) => o.x > -29 && o.x < -10 && o.z > -21 && o.z < -8), clear = (q, reach) => g.world.inAreas(q.x, q.z) || obstacles.some((o) => Math.hypot(q.x - o.x, q.z - o.z) < o.r + reach + 0.12) ? !1 : campFenceDistance171(q.x, q.z, tracks).m >= 1.4 + reach;
  function shard(q, scale, tone) {
    let reach = scale * 0.72;
    if (!clear(q, reach)) return;
    let phase = r() * 6.28, pts = Array.from({ length: 6 }, (_, i) => {
      let a3 = phase + i * Math.PI / 3, L = scale * (0.48 + r() * 0.21);
      return [q.x + L * Math.cos(a3), q.y + 0.012, q.z + L * Math.sin(a3)];
    }), a = [q.x - 0.13 * scale, q.y + scale * 0.48, q.z + 0.15 * scale], z = [q.x + scale * 0.32, q.y + scale * 0.29, q.z - scale * 0.11];
    for (let i = 0; i < 6; i++) b.face(pts[i], pts[(i + 1) % 6], i < 3 ? a : z, tone, 0.8 + r() * 0.28);
    b.face(a, z, pts[0], tone, 1.12), b.face(a, pts[3], z, tone, 0.95), rendered.push({ kind: "stone", x: q.x, z: q.z, r: reach });
  }
  function fern(q, s) {
    if (clear(q, 0.42 * s)) {
      for (let row = 0; row < 5; row++) {
        let yaw = row * 1.257 + q.x * 0.47, L = s * (0.25 + r() * 0.14), W = 0.053 * s, cs2 = Math.cos(yaw), sn2 = Math.sin(yaw), p = (u, v) => [q.x + cs2 * L * u - sn2 * v, q.y + 0.013 + (0.115 * Math.sin(u * Math.PI * 0.71) + 0.038 * u) * s, q.z + sn2 * L * u + cs2 * v], col = ["#66763c", "#7d8c49", "#526639"][row % 3];
        for (let j = 1; j <= 6; j++) {
          let u = j / 7, w = W * Math.sin(Math.PI * u) ** 0.65;
          b.face(p(u - 0.11, 0), p(u, -w), p(u + 0.08, 0), col, 0.91), b.face(p(u - 0.11, 0), p(u + 0.07, 0), p(u, w), col, 1.09);
        }
      }
      rendered.push({ kind: "fern", x: q.x, z: q.z, r: 0.42 * s });
    }
  }
  for (let [d, o, s] of [[40.1, 2.1, 0.37], [40.6, 2.62, 0.29], [41.1, 2.3, 0.16], [44.55, 2.9, 0.54], [44.02, 3.21, 0.34], [45.27, 3.08, 0.22], [48.3, 1.9, 0.27], [49.1, 2.36, 0.21]])
    shard(sample(d, o), s, "#8e9280");
  for (let i = 0; i < 22; i++) {
    let d = start + 1.6 + r() * (end - start - 3), o = 1.72 + r() * 2.2;
    fern(sample(d, o), 0.64 + r() * 0.61);
  }
  let leaves = 0;
  for (let i = 0; i < 166; i++) {
    let d = start + 0.8 + r() * (end - start - 1.6), o = 1.63 + r() * 2.6, q = sample(d, o);
    if (q.fade < 0.6 || !clear(q, 0.141) || r() < 0.21) continue;
    let a = r() * 6.28, L = 0.035 + r() * 0.061, W = L * 0.36, c = Math.cos(a), s = Math.sin(a), p = (u, v, y = 0) => [q.x + c * u - s * v, q.y + 7e-3 + y, q.z + s * u + c * v], tone = ["#a77844", "#967045", "#b38b51", "#76643f"][i % 4];
    b.face(p(-L, 0), p(0, W), p(L, 0, 4e-3), tone), b.face(p(-L, 0), p(L, 0, 4e-3), p(0, -W), tone, 0.83), leaves++;
  }
  if (b.ps.length) {
    let m = b.mesh("middle-connector-ground-cover180");
    m.castShadow = !1, m.receiveShadow = !0, parent.add(m);
  }
  parent.userData.bank180 = { top, leaves, details: rendered, draws: b.ps.length ? 2 : 1, triangles: indices.length / 3 + b.ps.length / 9 };
}
function campCedarNorthCrossoverPoints97() {
  let north = campNorthTrack38.pts, first = [-48.5, -29.4 + 0.56 * (6.5 / 7) ** 2 * (3 - 2 * (6.5 / 7)), 0.201], last = [north[42][0], north[42][1], 0.177], p = [
    first,
    [-46, -28.84, 0.2],
    [-43.4, -26.5, 0.21],
    [-43.9, -20, 0.25],
    [-42.6, -14, 0.36],
    [-34.2, -12.2, 0.38],
    [-28.1, -12.1, 0.38],
    [-22.1, -15.4, 0.36],
    [-16.1, -18.9, 0.32],
    [-9.5, -20.8, 0.25],
    [-3.9, -23.5, 0.23],
    [-0.12, -27.3, 0.2],
    last
  ], tangent = [north[43][0] - north[41][0], north[43][1] - north[41][1]], tangentLength = Math.hypot(...tangent) || 1, prior = p.at(-2), before = [first[0] - 2, p[1][1], first[2]], after = [prior[0] + tangent[0] * 8 / tangentLength, prior[1] + tangent[1] * 8 / tangentLength, last[2]], arr = [];
  for (let i = 0; i < p.length - 1; i++) {
    let a = p[i], b = p[i + 1], v = i ? p[i - 1] : before, n = p[i + 2] || after, divisions = Math.max(4, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.48));
    for (let j = 0; j < divisions; j++) {
      let t = j / divisions, t22 = t * t, t3 = t22 * t;
      arr.push(a.map((x, k) => 0.5 * (2 * x + (-v[k] + b[k]) * t + (2 * v[k] - 5 * x + 4 * b[k] - n[k]) * t22 + (-v[k] + 3 * x - 3 * b[k] + n[k]) * t3)));
    }
  }
  arr.push(last);
  let length = 0;
  return arr.map(([x, z, y], i) => {
    let prev = arr[i - 1] || before, next = arr[i + 1] || after, dx2 = i === 0 ? 1 : i === arr.length - 1 ? tangent[0] : next[0] - prev[0], dz = i === 0 ? 0 : i === arr.length - 1 ? tangent[1] : next[1] - prev[1], len = Math.hypot(dx2, dz) || 1;
    return i && (length += Math.hypot(x - arr[i - 1][0], z - arr[i - 1][1])), { x, y, z, nx: -dz / len, nz: dx2 / len, distance: length };
  });
}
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
function campCordonFeather186(mesh) {
  let g = mesh.geometry, ps2 = Array.from(g.attributes.position.array), cs2 = Array.from(g.attributes.color.array), alpha = Array.from(g.attributes.cover175.array), col = ["#867341", "#84734a", "#68753d", "#6a783e", "#788b49"].map((html) => new lt(html)), grid = campLinkPath151().filter((p) => p.distance > 2.4 && p.distance < 13.5).map((p, i) => {
    let end = Math.max(0, Math.min(1, (p.distance - 2.65) / 2.4, (13.35 - p.distance) / 2.9)), wave = Math.sin(i * 0.68) * 0.087 + Math.cos(i * 0.31) * 0.075;
    return [1.31, 1.51, 1.76, 2.08, 2.42].map((off, k) => {
      let w = off + wave * k / 4, m = 1 + 0.105 * Math.sin(i * 0.9 + k * 0.72);
      return [
        [p.x + p.nx * w, 0.04 + 12e-4 * k, p.z + p.nz * w],
        [col[k].r * m, col[k].g * m, col[k].b * m],
        [0, 0.38, 0.57, 0.42, 0][k] * end
      ];
    });
  }), push = (a, b, c) => {
    for (let q of [a, b, c])
      ps2.push(...q[0]), cs2.push(...q[1]), alpha.push(q[2]);
  };
  for (let i = 1; i < grid.length; i++) for (let k = 1; k < 5; k++) {
    let a = grid[i - 1][k - 1], b = grid[i][k - 1], c = grid[i][k], d = grid[i - 1][k];
    push(a, b, c), push(a, c, d);
  }
  g.setAttribute("position", new ce(ps2, 3)), g.setAttribute("color", new ce(cs2, 3)), g.setAttribute("cover175", new ce(alpha, 1)), g.computeVertexNormals(), g.computeBoundingSphere();
}
function campCordonUndergrowth186(root, g) {
  let art = new CampTimberBatch(), patches = [], rng = campFloorSeed175("west-turn186"), mask = campFloorMask175(g), near = [[-45.34, -24], [-45.42, -25.1], [-45.63, -26.23], [-46.13, -27.2], [-47.18, -25.13], [-46.58, -21.75], [-47.63, -22.75], [-46.48, -24.58]], used = [], clear = (x, z, r) => campWestRailGap166(x, z) >= 1.53 + r && mask(x, z, r);
  for (let [x, z] of near) {
    clear(x, z, 0.62) && (patches.push({ x, z, r: 0.59 + rng() * 0.16, a: 0.52, pine: !0, key: "woodedge186-" + x }), used.push([x, z, "duff"]));
    for (let j = 0; j < 11; j++) {
      let angle = rng() * 6.283, rad = 0.09 + rng() * 0.67, X = x + Math.cos(angle) * rad, Z = z + Math.sin(angle) * rad;
      clear(X, Z, 0.11) && (campFloorLeaf175(art, X, Z, rng, j % 3 !== 0), j % 4 === 0 && campFloorStone175(art, X, Z, rng));
    }
    if (clear(x, z, 0.37)) {
      campFloorFern175(art, x, z, rng, 0.75 + rng() * 0.29), used.push([x, z, "fern"]);
      for (let j = 0; j < 2; j++) {
        let X = x - 0.23 - j * 0.13, Z = z + 0.145 + j * 0.095;
        clear(X, Z, 0.12) && (campWoodlandMushroom176(art, X, Z, 0.105 + rng() * 0.078, !0, rng() * 6.28), used.push([X, Z, "mushroom"]));
      }
    }
  }
  if (art.ps.length) {
    let m = art.mesh("cordon-verge-fern-litter186");
    m.castShadow = !1, root.add(m);
  }
  let p = campFloorHumus175(patches);
  p.name = "cordon-forest-duff186", campCordonFeather186(p), root.add(p), root.userData.cordonUndergrowth186 = used;
}
function campCedarNorthCrossoverArt97() {
  let g = arguments[0], root = new rt();
  root.name = "cedar-north-connecting-line";
  let path = campRailLinkRows177(0);
  return campRailBuild177(root, path, "rail-link177", { west: !0 }), campWestRailDressing179(root, path), campConnectorBank180(root, g), campCordonUndergrowth186(root, g), root;
}
function campLinkLandforms226(root, g, stage) {
  let land = stage.scene.getObjectByName("ground");
  if (!land) return null;
  let spans = [
    { box: [-55, -46.8, -25.1, -15.2], m: [[-49.6, -21.4, 1.42, 2.6, 3.25], [-52.9, -18.8, 0.83, 2.45, 2.75]], rock: [[-49.2, -21.76, 0.84], [-50.4, -20.92, 0.56], [-49.85, -22.72, 0.49]] }
  ], rails = campRailFenceSamples171(7), obstacles = g.world.obstacles, ease = (x) => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x)), pro = (x, z) => {
    let gap = 1 / 0;
    for (let r of rails)
      x < r.x0 - 2.8 || x > r.x1 + 2.8 || z < r.z0 - 2.8 || z > r.z1 + 2.8 || (gap = Math.min(gap, campFenceDistance171(x, z, [r]).m));
    let edge = 1 / 0;
    for (let a of g.world.areas) edge = Math.min(edge, Math.hypot(Math.max(a.x0 - x, 0, x - a.x1), Math.max(a.z0 - z, 0, z - a.z1)));
    for (let o of obstacles) Math.abs(o.x - x) < 3 && Math.abs(o.z - z) < 3 && (edge = Math.min(edge, Math.max(0, Math.hypot(x - o.x, z - o.z) - (o.r || 0))));
    return ease((gap - 1.72) / 0.96) * ease((edge - 0.29) / 0.88);
  }, top = 0, rockCount = 0, verts = 0, triangles = 0, part = new rt();
  part.name = "rail-forest-ridges226", root.add(part);
  let ps2 = [], idx = [], rock = [];
  for (let s of spans) {
    let [a, b, c, d] = s.box, nx2 = Math.ceil((b - a) / 0.57), nz = Math.ceil((d - c) / 0.57), row = nx2 + 1, o = ps2.length / 3, heights = new Float32Array(row * (nz + 1));
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx2; i++) {
      let u = i / nx2, v = j / nz, x = a + (b - a) * u, z = c + (d - c) * v, rim = ease(Math.min(x - a, b - x, z - c, d - z) / 0.93), h = 0;
      for (let [X, Z, H, rx2, rz] of s.m) h += H * Math.exp(-(((x - X) / rx2) ** 2 + ((z - Z) / rz) ** 2));
      let y = h * rim * pro(x, z) * (0.94 + 0.065 * Math.cos(x * 0.84 - z * 0.52));
      if (heights[j * row + i] = y, top = Math.max(top, y), ps2.push(x, 6e-3 + y, z), i && j) {
        let k = o + j * row + i;
        idx.push(k - row - 1, k - 1, k, k - row - 1, k, k - row);
      }
    }
    for (let [x, z, k] of s.rock) {
      let X = (x - a) / (b - a) * nx2, Z = (z - c) / (d - c) * nz, i = Math.floor(X), j = Math.floor(Z), u = X - i, v = Z - j, l = j * row + i, A = heights[l], B3 = heights[l + 1], C = heights[l + row], D = heights[l + row + 1], y = u >= v ? A + (B3 - A) * u + (D - B3) * v : A + (D - C) * u + (C - A) * v;
      y > 0.3 && [[0, 0], [-k * 0.8, 0], [k * 0.8, 0], [0, -k * 0.8], [0, k * 0.8]].every(([a3, b3]) => pro(x + a3, z + b3) > 0.4) && rock.push([x, y, z, k]);
    }
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(ps2, 3)), geo.setIndex(idx), geo.computeVertexNormals(), geo.computeBoundingSphere();
  let soil = new Ft(geo, land.material);
  if (soil.name = "rail-forest-soil226", soil.receiveShadow = !0, part.add(soil), verts = ps2.length / 3, triangles = idx.length / 3, rock.length) {
    let shape = new qi(1, 1), mat = new _s({ color: 16777215 }), p = shape.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x3 = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 0.86 + 0.14 * Math.cos(x3 * 7 + z * 5 - y * 4);
      p.setXYZ(i, x3 * f, Math.max(-0.61, y) * f, z * f);
    }
    shape.computeVertexNormals();
    let stones = new ze(shape, mat, rock.length), m = new vt(), q = new pe(), x = new T(), sz = new T();
    rock.forEach(([X, y, Z, k], i) => {
      x.set(X, y + 0.1 * k, Z), q.setFromAxisAngle(Xt.DEFAULT_UP, i * 2.39996), sz.set(k, k * 0.61, k * 0.68), stones.setMatrixAt(i, m.compose(x, q, sz)), stones.setColorAt(i, new lt(["#788270", "#858477", "#6f805e", "#7b8673", "#828470"][i % 5]));
    }), stones.receiveShadow = !0, stones.name = "rail-forest-boulders226", stones.computeBoundingSphere(), part.add(stones), rockCount = rock.length;
  }
  return part.userData.terrain226 = { top, rockCount, verts, triangles }, part;
}
function campCedarNorthCrossover97(stage, g, railView) {
  let group = stage.cedarNorthCrossover97, pos = g.world.hero;
  if (pos.x < -89 || pos.x > 39 || pos.z < -73 || pos.z > 22) {
    group && (group.visible = !1);
    return;
  }
  if (!g.forestLine38?.rail || !g.isBuilt("gate_oak") || (RailLogic.visual(g)?.stage || 0) < 1) {
    group && (group.visible = !1), railView?.eastBuffer && (railView.eastBuffer.visible = !0);
    return;
  }
  group || (group = stage.cedarNorthCrossover97 = campCedarNorthCrossoverArt97(g), stage.scene.add(group));
  let near226 = pos.x > -68 && pos.x < 1 && pos.z > -42 && pos.z < -4;
  near226 && !group.userData.landforms226 && (group.userData.landforms226 = campLinkLandforms226(group, g, stage)), group.userData.landforms226 && (group.userData.landforms226.visible = near226), railView?.eastBuffer && (railView.eastBuffer.visible = !1), group.visible = !0;
}
var CAMP_LINK_DISPATCH_151 = Object.freeze({
  length: 72.55,
  berthWest: 6,
  berthEast: 60.55,
  middle: 72.55 / 2,
  turnoutWest: 22,
  turnoutEast: 50,
  bayWest: 28,
  bayEast: 44,
  halfLength: 2.8,
  approach: 15,
  sidingApproach: 12,
  cross: 13,
  dwell: 5,
  maxStep: 3600
});
function campLinkDispatchRestore151(raw) {
  let cfg = CAMP_LINK_DISPATCH_151;
  if (!raw || !["dwell", "approach", "cross"].includes(raw.phase)) return { phase: "dwell", t: 0, leg: 0 };
  let phase = raw.phase, n = raw.t;
  return { phase, t: typeof n == "number" && Number.isFinite(n) ? Math.max(0, Math.min(cfg[phase], n)) : 0, leg: raw.leg === 1 ? 1 : 0 };
}
function campLinkDispatchPose151(state, trainIndex) {
  let c = CAMP_LINK_DISPATCH_151, lane = trainIndex === 1 ? 1 : 0, dir = (lane ^ state.leg) === 0 ? 1 : -1, origin = dir === 1 ? c.berthWest : c.berthEast, target = dir === 1 ? c.berthEast : c.berthWest;
  if (state.phase === "dwell") return { d: origin, lane, dir, held: !1 };
  let a = state.phase === "approach" ? origin : c.middle, b = state.phase === "approach" ? c.middle : target, sidingApproach = state.phase === "approach" && lane === 1, t = Math.min(1, Math.max(0, state.t / (sidingApproach ? c.sidingApproach : c[state.phase]))), fraction = t * t * (3 - 2 * t);
  return { d: a + (b - a) * fraction, lane, dir, held: sidingApproach && state.t >= c.sidingApproach };
}
function campLinkDispatchBerth151(state, trainIndex) {
  return state.phase !== "dwell" ? null : ((trainIndex === 1 ? 1 : 0) ^ state.leg) === 0 ? "west" : "east";
}
function campLinkDispatchStep151(state, dt, onArrival) {
  let c = CAMP_LINK_DISPATCH_151;
  if (!Number.isFinite(dt) || dt <= 0) return state;
  let remaining = Math.min(c.maxStep, dt);
  for (; remaining > 0; ) {
    let end = c[state.phase], left = end - state.t;
    if (remaining < left) {
      state.t += remaining;
      break;
    }
    remaining -= left, state.t = 0, state.phase === "dwell" ? state.phase = "approach" : state.phase === "approach" ? state.phase = "cross" : (state.phase = "dwell", state.leg ^= 1, typeof onArrival == "function" && (onArrival(0, campLinkDispatchBerth151(state, 0)), onArrival(1, campLinkDispatchBerth151(state, 1))));
  }
  return state;
}
function campLinkMillRoom161(g) {
  return g.isBuilt("sawmill") ? campFreightPadRoom49(g, "mill", "log_pine") : 0;
}
var campLinkEastMoves163 = Object.freeze({ o5: [-5.8, -23.6, -9.35, -25.35], o10: [-7.3, -29.6, -11.2, -30.5] });
function campLinkEastClear163(g) {
  for (let t of g.trees) {
    let move = campLinkEastMoves163[t.id];
    move && t.zone === "oak" && t.x === move[0] && t.z === move[1] && (t.x = move[2], t.z = move[3]);
  }
}
var campLinkHandoffTime163 = /* @__PURE__ */ new WeakMap(), campLinkHandoffSeconds163 = 1.25;
function campLinkHandoffPose163(elapsed) {
  if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed >= campLinkHandoffSeconds163) return null;
  let t = elapsed / campLinkHandoffSeconds163, u = t * t * (3 - 2 * t);
  return { x: 0.33 + 1.38 * u, y: 0.735 - 0.253 * u, z: 0.23, angle: -9.5 * u };
}
function campLinkEastRack163(parent) {
  let p = campLinkPlatform151("east"), q = campLinkPoseGeo151(CAMP_LINK_DISPATCH_151.berthEast, 0), root = new rt();
  root.name = "east-transfer-landing", root.position.set(p.x, 0, p.z), root.rotation.y = q.yaw, parent.add(root);
  let b = new CampTimberBatch();
  b.box(0.55, 0.038, 0.2, 3.05, 0.047, 3.18, "#9f9674"), b.box(-0.12, 0.155, 0, 1.97, 0.235, 2.46, "#856244");
  for (let i = 0; i < 12; i++) b.box(-0.12, 0.315, -1.14 + i * 0.207, 2.01, 0.065, 0.196, i % 3 === 1 ? "#d4a772" : "#bd915e");
  for (let i = 0; i < 8; i++) b.box(0.92 + i * 0.141, 0.25 - i * 0.03, -0.74, 0.14, 0.06, 0.84, i % 2 ? "#c6996a" : "#d7ad78");
  for (let z of [-1.18, 1.1]) b.box(-0.53, 0.394, z, 1.12, 0.095, 0.075, "#946f48");
  let a = (x, y, z) => [x, y, z];
  for (let z of [-0.31, 0.76]) {
    b.quad(a(0.24, 0.66, z - 0.045), a(1.79, 0.375, z - 0.045), a(1.79, 0.375, z + 0.045), a(0.24, 0.66, z + 0.045), "#a8ada0");
    for (let x of [0.34, 1.68]) b.box(x, x < 1 ? 0.405 : 0.203, z, 0.092, x < 1 ? 0.51 : 0.4, 0.092, "#695a49");
  }
  for (let i = 0; i < 9; i++) {
    let x = 0.32 + i * 0.177, y = 0.62 - i * 0.033;
    campCookRod35(b, [x, y, -0.37], [x, y, 0.82], 0.042, 0.042, i % 2 ? "#776c58" : "#8e9487", 6);
  }
  b.box(1.69, 0.337, 0.23, 0.66, 0.12, 1.24, "#8f633c");
  for (let z of [-0.33, 0.79]) b.box(1.69, 0.447, z, 0.68, 0.105, 0.085, "#d2a465");
  for (let z of [-0.3, 0.83]) b.box(1.89, 0.18, z, 0.14, 0.28, 0.14, "#46544d");
  b.box(-0.72, 0.71, 1.041, 0.12, 0.83, 0.12, "#714b35"), b.box(-0.72, 1.1, 1.041, 0.29, 0.19, 0.25, "#50766a"), b.box(-0.72, 1.232, 1.041, 0.18, 0.082, 0.175, "#eab969");
  let frame = b.mesh("east-log-transfer-frame");
  root.add(frame);
  let stacks = [];
  for (let n = 1; n <= 4; n++) {
    let v = new CampTimberBatch();
    for (let k = 0; k < n; k++) {
      let x = -0.33 + 0.25 * (k % 2), y = 0.46 + Math.floor(k / 2) * 0.155;
      campCookRod35(v, [x, y, -0.45], [x, y, 0.85], 0.102, 0.102, k % 2 ? "#bd9468" : "#a67a55", 8);
    }
    let mesh = v.mesh("east-yard-logs-" + n);
    mesh.visible = !1, mesh.castShadow = !1, stacks.push(mesh), root.add(mesh);
  }
  let log = new CampTimberBatch();
  campCookRod35(log, [0, 0, -0.6], [0, 0, 0.6], 0.101, 0.101, "#b98554", 10);
  for (let z of [-0.603, 0.603]) campCookRod35(log, [0, 0, z - 5e-3], [0, 0, z + 5e-3], 0.076, 0.076, "#e0b389", 9);
  let rolling = log.mesh("east-committed-rolling-log");
  return rolling.visible = !1, rolling.castShadow = !1, root.add(rolling), { root, stacks, rolling };
}
function campLinkEastView163(view, g, s) {
  let { root, stacks, rolling } = view.east, h = g.world.hero, dx2 = root.position.x - h.x, dz = root.position.z - h.z;
  if (root.visible = dx2 * dx2 + dz * dz < 841, !root.visible) return;
  let n = Math.min(4, s.mill.queue + s.depot.east);
  for (let i = 0; i < stacks.length; i++) stacks[i].visible = i + 1 === n;
  let pose = campLinkHandoffPose163(g.time - campLinkHandoffTime163.get(g));
  rolling.visible = !!pose, pose && (rolling.position.set(pose.x, pose.y, pose.z), rolling.rotation.z = pose.angle);
}
function campLinkMillTick161(g, s, dt) {
  if (!s.mill.queue || !Number.isFinite(dt) || dt <= 0) return;
  if (!campLinkMillRoom161(g)) {
    s.mill.timer = 0;
    return;
  }
  s.mill.timer += dt, !(s.mill.timer < 2) && (s.mill.timer = 0, g.pads.get("saw_in").stock.push("log_pine"), g.itemSeen.log_pine ??= g.time, campLinkHandoffTime163.set(g, g.time), s.mill.queue--, campFirstFeed170(s), s.mill.fed = Math.min(1e7, s.mill.fed + 1), g.estateCommitted = !0);
}
function campLinkMillRelease161(g, s) {
  return s.mill.queue ? (s.depot.east += s.mill.queue, s.mill.queue = s.mill.timer = 0, campFirstUnmark170(s, "queue"), g.estateCommitted = !0, !0) : !1;
}
function campLinkDepotUsed161(s, side) {
  return s.depot[side] + (side === "east" ? s.mill.queue : s.cart?.phase === "out" ? 4 : 0) + s.load.reduce((n, c) => n + (c?.dest === side ? c.qty : 0), 0);
}
var CAMP_LINK_LOAD_151 = 4, CAMP_LINK_DEPOT_151 = 24;
function campLinkRestore151(raw) {
  let count = (n, max) => typeof n == "number" && Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0, load = Array.from({ length: 2 }, (_, i) => {
    let c = raw?.load?.[i], qty = count(c?.qty, CAMP_LINK_LOAD_151);
    return qty && (c?.dest === "west" || c?.dest === "east") ? { qty, dest: c.dest, ...c.dest === "east" && c.mill === !0 ? { mill: !0 } : {} } : null;
  }), east = count(raw?.depot?.east, CAMP_LINK_DEPOT_151), s = {
    cart: campCartRestore167(raw?.cart),
    dispatch: campLinkDispatchRestore151(raw?.dispatch),
    depot: { west: count(raw?.depot?.west, CAMP_LINK_DEPOT_151), east },
    load,
    mill: {
      queue: count(raw?.mill?.queue, CAMP_LINK_DEPOT_151 - east),
      fed: count(raw?.mill?.fed, 1e7),
      timer: Number.isFinite(raw?.mill?.timer) ? Math.max(0, Math.min(1.999, raw.mill.timer)) : 0
    }
  };
  return s.firstOrder = campFirstRestore170(raw?.firstOrder, s), s;
}
function campLinkData151(g) {
  return g.estateRailLink151 || (g.estateRailLink151 = campLinkRestore151(null));
}
function campLinkEnabled151(g) {
  return !!(g.forestLine38?.rail && g.isBuilt("gate_oak") && (RailLogic.visual(g)?.stage || 0) >= 1);
}
function campLinkIdleTrain151(s, side) {
  return [0, 1].find((i) => campLinkDispatchBerth151(s.dispatch, i) === side);
}
function campLinkSpare151(g) {
  let wanted = campOrderActive(g)?.goods?.log_pine || 0;
  return Math.max(0, g.bag.reduce((n, id2) => n + (id2 === "log_pine" ? 1 : 0), 0) - wanted);
}
function campLinkSend151(g, side, mill = !1) {
  if (side !== "west" && side !== "east" || mill && (side !== "west" || !g.isBuilt("sawmill"))) return !1;
  let s = campLinkData151(g), i = campLinkIdleTrain151(s, side), dest = side === "west" ? "east" : "west";
  if (i === void 0 || s.load[i] || campLinkSpare151(g) < CAMP_LINK_LOAD_151 || campLinkDepotUsed161(s, dest) + CAMP_LINK_LOAD_151 > CAMP_LINK_DEPOT_151) return !1;
  let left = CAMP_LINK_LOAD_151;
  for (let j = g.bag.length - 1; j >= 0 && left; j--) g.bag[j] === "log_pine" && (g.bag.splice(j, 1), left--);
  return s.load[i] = { qty: CAMP_LINK_LOAD_151, dest, ...mill ? { mill: !0 } : {} }, g.estateCommitted = !0, !0;
}
function campLinkReceive151(g, side) {
  if (side !== "west" && side !== "east") return 0;
  let s = campLinkData151(g), qty = Math.min(s.depot[side], Math.max(0, g.cap - g.bag.length - (g.pending?.length || 0)), CAMP_LINK_LOAD_151);
  if (qty === 0) return 0;
  for (let i = 0; i < qty; i++) g.bag.push("log_pine");
  return s.depot[side] -= qty, side === "west" && campFirstUnmark170(s, "west"), g.estateCommitted = !0, qty;
}
function campLinkArrival151(g, s, i, side) {
  let c = s.load[i];
  if (!c || c.dest !== side) return;
  let n = Math.min(c.qty, CAMP_LINK_DEPOT_151 - s.depot[side] - (side === "east" ? s.mill.queue : 0));
  n <= 0 || (c.mill && side === "east" ? s.mill.queue += n : s.depot[side] += n, campFirstArrival170(s, i, side, c, n), c.qty -= n, c.qty === 0 && (s.load[i] = null), campCorridorEvent168(g, "train-unloaded", { train: i, pine: n, at: side, mill: c.mill === !0 }), g.estateCommitted = !0);
}
function campLinkTick151(g, dt) {
  if (!campLinkEnabled151(g)) return;
  let s = campLinkData151(g);
  campLinkMillTick161(g, s, dt), campCartStep167(g, s, dt);
  for (let i of [0, 1]) {
    let side = campLinkDispatchBerth151(s.dispatch, i);
    side && campLinkArrival151(g, s, i, side);
  }
  let previous = campCorridorObserver168?.game === g ? s.dispatch.phase : null;
  campLinkDispatchStep151(s.dispatch, dt, (i, side) => campLinkArrival151(g, s, i, side)), previous && previous !== s.dispatch.phase && campCorridorEvent168(g, "train-phase", { phase: s.dispatch.phase, leg: s.dispatch.leg });
}
var campLinkPathCache151;
function campLinkPath151() {
  return campLinkPathCache151 ??= campCedarNorthCrossoverPoints97();
}
function campLinkPoint151(distance, lane) {
  let p = campLinkPath151(), d = Math.max(0, Math.min(p.at(-1).distance, distance)), lo2 = 1, hi2 = p.length - 1;
  for (; lo2 < hi2; ) {
    let m = lo2 + hi2 >> 1;
    p[m].distance < d ? lo2 = m + 1 : hi2 = m;
  }
  let a = p[lo2 - 1], b = p[lo2], t = (d - a.distance) / (b.distance - a.distance), mix = (k) => a[k] + (b[k] - a[k]) * t, smooth = (v) => (v = Math.max(0, Math.min(1, v)), v * v * (3 - 2 * v)), shift = lane ? 4.25 * smooth((d - 22) / 6) * smooth((50 - d) / 6) : 0;
  return { x: mix("x") + mix("nx") * shift, z: mix("z") + mix("nz") * shift, y: mix("y") - 0.16 };
}
function campLinkPoseGeo151(d, lane) {
  let p = campLinkPoint151(d, lane), a = campLinkPoint151(d - 0.13, lane), b = campLinkPoint151(d + 0.13, lane);
  return { ...p, yaw: Math.atan2(b.x - a.x, b.z - a.z) };
}
function campLinkPlatform151(side) {
  let c = CAMP_LINK_DISPATCH_151, p = campLinkPoseGeo151(side === "west" ? c.berthWest : c.berthEast, 0);
  return { x: p.x + Math.cos(p.yaw) * 1.95, z: p.z - Math.sin(p.yaw) * 1.95 };
}
function campLinkStation151(g) {
  if (!campLinkEnabled151(g) || g.heroLocked()) return "";
  let h = g.world.hero;
  for (let side of ["west", "east"]) {
    let p = campLinkPlatform151(side);
    if (Math.hypot(h.x - p.x, h.z - p.z) < 2.5) return side;
  }
  return "";
}
var CAMP_CROSS_STATION164 = 54.5, CAMP_CROSS_GATE164 = 2, CAMP_CROSS_WIDTH164 = 1.1, CAMP_CROSS_BUFFER164 = 4.65, CAMP_CROSS_LOOKAHEAD164 = 4.6, campCrossFrame164;
function campCrossBasis164() {
  if (campCrossFrame164) return campCrossFrame164;
  let p = campLinkPoseGeo151(CAMP_CROSS_STATION164, 0);
  return campCrossFrame164 = { ...p, c: Math.cos(p.yaw), s: Math.sin(p.yaw) };
}
function campCrossLocal164(x, z) {
  let p = campCrossBasis164(), dx2 = x - p.x, dz = z - p.z;
  return { x: dx2 * p.c - dz * p.s, z: dx2 * p.s + dz * p.c };
}
function campCrossWorld164(x, z) {
  let p = campCrossBasis164();
  return { x: p.x + p.c * x + p.s * z, z: p.z - p.s * x + p.c * z };
}
function campCrossNear164(x, z, r = 9) {
  let p = campCrossBasis164(), dx2 = p.x - x, dz = p.z - z;
  return dx2 * dx2 + dz * dz < r * r;
}
function campCrossBlocked164(dispatch) {
  if (!dispatch) return !0;
  let lo2 = CAMP_CROSS_STATION164 - CAMP_CROSS_BUFFER164, hi2 = CAMP_CROSS_STATION164 + CAMP_CROSS_BUFFER164, probe = { phase: dispatch.phase, t: dispatch.t, leg: dispatch.leg }, dt = CAMP_CROSS_LOOKAHEAD164 / 8;
  for (let k = 0; k < 8; k++) {
    let p02 = campLinkDispatchPose151(probe, 0).d, p12 = campLinkDispatchPose151(probe, 1).d;
    campLinkDispatchStep151(probe, dt);
    let q02 = campLinkDispatchPose151(probe, 0).d, q12 = campLinkDispatchPose151(probe, 1).d;
    if (Math.min(p02, q02) <= hi2 && Math.max(p02, q02) >= lo2 || Math.min(p12, q12) <= hi2 && Math.max(p12, q12) >= lo2) return !0;
  }
  return !1;
}
var campCrossForecast164 = /* @__PURE__ */ new WeakMap();
function campCrossStop164(g) {
  let d = g.estateRailLink151?.dispatch;
  if (!d) return !0;
  let cache = campCrossForecast164.get(g);
  if (cache && cache.phase === d.phase && cache.leg === d.leg && d.t >= cache.t && d.t - cache.t < 0.17) return cache.stop;
  let stop = campCrossBlocked164(d);
  return cache || (cache = {}, campCrossForecast164.set(g, cache)), cache.phase = d.phase, cache.leg = d.leg, cache.t = d.t, cache.stop = stop, stop;
}
function campCrossConstrain164(a, b) {
  if (Math.abs(a.x) < CAMP_CROSS_GATE164 - 2e-3) return null;
  let side = Math.sign(a.x), boundary = side * CAMP_CROSS_GATE164;
  if (side * b.x >= CAMP_CROSS_GATE164) return null;
  let t = Math.max(0, Math.min(1, (boundary - a.x) / (b.x - a.x)));
  return Math.abs(a.z + (b.z - a.z) * t) > CAMP_CROSS_WIDTH164 ? null : { x: boundary + side * 0.015, z: b.z };
}
function campCrossPlayerStep164(g, dt, input) {
  let h = g.world.hero;
  if (!g.estateRailLink151 || !campCrossNear164(h.x, h.z, 7) || !campLinkEnabled151(g) || g.heroLocked() || !campCrossStop164(g)) return g.step(dt, input);
  let a = campCrossLocal164(h.x, h.z);
  g.step(dt, input);
  let b = campCrossLocal164(h.x, h.z), limit = campCrossConstrain164(a, b);
  if (limit) {
    let p = campCrossWorld164(limit.x, limit.z);
    h.x = p.x, h.z = p.z, h.vx = h.vz = h.speed = 0;
  }
}
var campEastApproachCache172;
function campEastApproach172() {
  if (campEastApproachCache172) return campEastApproachCache172;
  let end = campLinkPlatform151("east"), q = campCrossLocal164(end.x, end.z), local = [[2.76, 0], [2.73, 0.94], [2.68, 2.12], [2.6, 3.3], [2.5, 4.37], [q.x, q.z]], world = local.map(([x, z]) => {
    let p = campCrossWorld164(x, z);
    return [p.x, p.z];
  });
  return campEastApproachCache172 = { local, world };
}
function campCrossStartSide172(g, h) {
  let local = campCrossLocal164(h.x, h.z), main = campCrossGuideSide165(local);
  if (main) return main;
  let p = campLinkPlatform151("east");
  return local.x > 2.12 && local.x < 4.5 && local.z > 3.35 && Math.hypot(h.x - p.x, h.z - p.z) < 1.45 ? 1 : 0;
}
function campEastApproachSafe172(g, from, points) {
  let p = from, obstacles = g.world.obstacles.filter((o) => o.x > -14 && o.x < -1 && o.z > -29 && o.z < -16), fences = meadowFenceCache(g.world).borders, tracks = campRailFenceSamples171(campRailFenceFlags171(g));
  for (let q of points) {
    let dx2 = q[0] - p[0], dz = q[1] - p[1], steps = Math.max(1, Math.ceil(Math.hypot(dx2, dz) / 0.19));
    for (let i = 0; i <= steps; i++) {
      let px2 = p[0] + dx2 * i / steps, pz = p[1] + dz * i / steps;
      if (campCrossLocal164(px2, pz).x <= 2.07 || !g.world.inAreas(px2, pz) || obstacles.some((o) => Math.hypot(px2 - o.x, pz - o.z) < o.r + 0.38) || fences.some((f) => {
        let along = f.vertical ? pz : px2, across = f.vertical ? px2 : pz;
        return Math.hypot(across - f.line, along - Math.max(f.from, Math.min(f.to, along))) < 0.36;
      }) || campFenceDistance171(px2, pz, tracks).m < 1.43) return !1;
    }
    p = q;
  }
  return !0;
}
function campEastApproachPath172(g, h) {
  let points = campEastApproach172().world.slice(0, -1).reverse().map((p) => [...p]);
  return campEastApproachSafe172(g, [h.x, h.z], points) ? points : null;
}
function campApronEase181(a) {
  let t = Math.max(0, Math.min(1, a));
  return t * t * (3 - 2 * t);
}
function campCrossApronY181(x, z) {
  let t = campApronEase181((Math.abs(x) - 1.87) / 0.88);
  return 0.15 - 0.094 * t + 3e-3 * Math.cos(z * 0.75) * t;
}
function campCrossApronShape181(x, z, curves) {
  let u = x >= 0 ? 1 : -1;
  if (Math.abs(x) < 1.849) return 0;
  let band = -1 / 0, values = [];
  for (let line of curves[u]) {
    let max = -1 / 0;
    for (let i = 1; i < line.length; i++) {
      let [x02, z02, r02] = line[i - 1], [x12, z12, r12] = line[i], dx2 = x12 - x02, dz = z12 - z02, t = Math.max(0, Math.min(1, ((x - x02) * dx2 + (z - z02) * dz) / (dx2 * dx2 + dz * dz || 1))), r = r02 + (r12 - r02) * t, dist = Math.hypot(x - x02 - dx2 * t, z - z02 - dz * t);
      max = Math.max(max, r - dist);
    }
    values.push(max);
  }
  band = values[0];
  for (let p of values.slice(1)) {
    let r = Math.max(0.24 - Math.abs(band - p), 0) / 0.24;
    band = Math.max(band, p) + r * r * 0.06;
  }
  return campApronEase181((band + 0.13) / 0.37);
}
function campCrossJoinedApron181(root) {
  let spur = campEastApproach172().local, curves = {
    1: [
      [[1.858, 0, 0.864], [2.12, 0, 0.85], [2.63, 0, 0.8], [3.25, -0.11, 0.69], [3.95, -0.29, 0.49]],
      [[2.34, 0.04, 0.58], [2.66, 0.47, 0.69], ...spur.slice(1).map(([x, z], i) => [x, z, 0.69 - i * 0.025])]
    ],
    "-1": [
      [[-1.858, 0, 0.864], [-2.27, 0, 0.81], [-2.86, 0.16, 0.71], [-3.4, 0.49, 0.59]],
      [[-2.53, 0.3, 0.64], [-2.67, 1.1, 0.58], [-2.58, 2.4, 0.51]]
    ]
  }, pos = [], rgb = [], weights = [], indices = [], lo2 = -4.25, hi2 = 4.82, z02 = -1.24, z12 = 6.36, nx2 = 55, nz = 46, xs2 = [.../* @__PURE__ */ new Set([-1.851, 1.851, ...Array.from({ length: nx2 + 1 }, (_, i) => lo2 + (hi2 - lo2) * i / nx2)])].sort((a, b) => a - b), columns = xs2.length, muted = new lt("#b2a183"), warm = new lt("#a78d65"), edge = new lt("#8d9163"), c = new lt();
  for (let i = 0; i <= nz; i++) for (let j = 0; j < columns; j++) {
    let x = xs2[j], z = z02 + (z12 - z02) * i / nz, w = campCrossApronShape181(x, z, curves), y = campCrossApronY181(x, z);
    if (weights.push(w), pos.push(x, y, z), c.copy(muted).lerp(warm, 0.25 + 0.24 * Math.cos(x * 2.7 + z * 2.1)).lerp(edge, (1 - w) * 0.48), rgb.push(c.r, c.g, c.b), !i || !j) continue;
    let d = i * columns + j, a = d - columns - 1, b = a + 1, e = d - 1;
    Math.max(weights[a], weights[b], weights[d], weights[e]) <= 1e-3 || [a, b, d, e].some((k) => Math.sign(pos[k * 3]) !== Math.sign(x) || Math.abs(pos[k * 3]) < 1.83) || indices.push(a, e, b, b, e, d);
  }
  let mesh = new ke();
  mesh.setAttribute("position", new ce(pos, 3)), mesh.setAttribute("color", new ce(rgb, 3)), mesh.setAttribute("apronFade181", new ce(weights, 1)), mesh.setIndex(indices), mesh.computeVertexNormals(), mesh.computeBoundingSphere();
  let mat = new _s({ vertexColors: !0, side: oi, transparent: !0, depthWrite: !1 });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
attribute float apronFade181; varying float vApron181; varying vec2 vGravel181;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vApron181=apronFade181;vGravel181=position.xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying float vApron181; varying vec2 vGravel181;
float apronHash181(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float apronNoise181(vec2 p){
 vec2 a=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
 return mix(mix(apronHash181(a),apronHash181(a+vec2(1.,0.)),f.x),
   mix(apronHash181(a+vec2(0.,1.)),apronHash181(a+vec2(1.)),f.x),f.y);
}
`).replace("#include <color_fragment>", `#include <color_fragment>
float a181=smoothstep(.03,.93,vApron181);
float edge181=apronNoise181(vGravel181*6.2)-.5;
diffuseColor.a*=clamp(a181+edge181*a181*(1.0-a181)*.64,0.0,1.0);
if(diffuseColor.a<.004)discard;
float sharp181=1.0-smoothstep(.32,1.1,length(fwidth(vGravel181*19.0)));
float grit181=apronNoise181(vGravel181*21.0)-.5;
diffuseColor.rgb*=1.0+sharp181*.16*grit181+.13*(apronNoise181(vGravel181*3.1)-.5);
`);
  }, mat.customProgramCacheKey = () => "cross-joined-apron-181";
  let o = new Ft(mesh, mat);
  o.name = "east-gravel-surface173", o.receiveShadow = !0, o.castShadow = !1, root.add(o), root.userData.seam181 = { sections: 1, triangles: indices.length / 3, head: 0.15, toe: 0.056, overlays: 0 };
}
function campCrossApproachArt172(a, root) {
  campCrossJoinedApron181(root), a.box(3.5, 0.27, 3.57, 0.09, 0.5, 0.095, "#76553a"), a.box(3.5, 0.56, 3.57, 0.118, 0.118, 0.12, "#e8bd75"), a.box(3.46, 0.69, 3.57, 0.18, 0.12, 0.42, "#475c48");
  for (let u of [-1, 1]) {
    let x = u * 2.34;
    for (let j = 0; j < 5; j++) {
      let v = -0.71 + j * 0.34;
      a.box(x, campCrossApronY181(x, v) + 4e-3, v, 0.073, 0.011, 0.253, "#e9d4a4");
    }
  }
}
function campCrossArt164(parent, g) {
  let c = campCrossBasis164(), root = new rt();
  root.name = "east-pedestrian-crossing", root.position.set(c.x, 0, c.z), root.rotation.y = c.yaw, parent.add(root);
  let a = new CampTimberBatch();
  for (let u of [-1, 1]) {
    for (let k = 0; k < 8; k++) {
      let x = u * (0.8 + k * 0.143);
      a.box(x, 0.15 - (Math.abs(x) - 0.8) * 0.033, 0, 0.139, 0.064, 1.72, k % 3 === 1 ? "#d2ab74" : "#b69164");
    }
    a.box(u * 1.873, 0.121, 0, 0.068, 0.056, 1.7, "#926d49");
    for (let z of [-1.16, 1.16]) for (let k = 0; k < 2; k++)
      a.box(u * (2.14 + k * 0.72), 0.25, z, 0.1, 0.49, 0.1, "#77583c");
    for (let z of [-1.16, 1.16]) a.box(u * 2.5, 0.36, z, 0.84, 0.09, 0.083, "#ab8256");
    a.box(u * 2.01, 0.46, -0.95, 0.16, 0.89, 0.17, "#506057"), a.box(u * 2.01, 0.88, -0.95, 0.27, 0.19, 0.25, "#31463d"), a.box(u * 2.17, 1.1, -0.95, 0.32, 0.11, 0.34, "#debf83", 0.66), a.box(u * 2.17, 1.1, -0.95, 0.32, 0.11, 0.34, "#dcae6d", -0.66);
  }
  for (let k = 0; k < 6; k++) a.box(-0.4 + k * 0.16, 0.154, 0, 0.151, 0.064, 1.73, k % 2 ? "#c99f6e" : "#a77f55");
  for (let s of [-1, 1]) {
    let x = s * 2.68, at = (x3, z) => [x3, campCrossApronY181(x3, z) + 8e-3, z];
    a.face(at(x - s * 0.31, 0), at(x + s * 0.15, -0.22), at(x + s * 0.15, 0.22), "#f0d294");
  }
  campCrossApproachArt172(a, root), campCrossTimberFinish176(a), campCrossClearing176(root, g);
  let base = a.mesh("crossing-timber-inset-and-trails");
  base.castShadow = !1, root.add(base);
  let arms = [], lights = [];
  for (let side of [-1, 1]) {
    let arm = new rt();
    arm.position.set(side * CAMP_CROSS_GATE164, 0.75, -0.95), root.add(arm);
    let b = new CampTimberBatch();
    for (let k = 0; k < 7; k++) b.box(0, 0, 0.14 + k * 0.237, 0.095, 0.095, 0.236, k % 2 ? "#b95238" : "#f0d894");
    let boom = b.mesh("crossing-moving-arm");
    boom.castShadow = !1, arm.add(boom), arms.push(arm);
  }
  for (let key of ["stop", "walk"]) {
    let b = new CampTimberBatch();
    for (let u of [-1, 1]) b.box(u * 2.01, 0.88, -0.95, 0.225, 0.12, 0.269, key === "stop" ? "#f85437" : "#a9e580");
    let lamp = b.mesh("crossing-light-" + key);
    lamp.castShadow = !1, root.add(lamp), lights.push(lamp);
  }
  return { root, arms, lights };
}
function campCrossDraw164(view, g) {
  let h = g.world.hero, v = view.cross;
  if (v.root.visible = campCrossNear164(h.x, h.z, 25), !v.root.visible) return;
  let stop = campCrossStop164(g);
  for (let arm of v.arms) arm.rotation.x = stop ? 0 : -1.28;
  v.lights[0].visible = stop, v.lights[1].visible = !stop;
}
var CAMP_CROSS_STAGE165 = 2.76, CAMP_CROSS_EXIT165 = 3.25;
function campCrossGuideSide165(p) {
  return Math.abs(p.x) < 2.16 || Math.abs(p.x) > 6.85 || Math.abs(p.z) > 3.35 ? 0 : Math.sign(p.x);
}
function campCrossGuideTarget165(side, stage) {
  return campCrossWorld164(side * (stage === "exit" ? -CAMP_CROSS_EXIT165 : CAMP_CROSS_STAGE165), 0);
}
function campCrossGuidePath165(side, path) {
  return Array.isArray(path) && path.length > 0 && path.every(([x, z]) => side * campCrossLocal164(x, z).x > 2.07);
}
var campCrossGuideZero165 = Object.freeze({ x: 0, y: 0 }), CampCrossGuide165 = class {
  constructor(g, tapWalk) {
    this.g = g, this.walk = tapWalk, this.job = null, this.pulse = 0;
    let b = this.button = document.createElement("button");
    b.className = "cross-guide165", b.type = "button", b.hidden = !0, b.dataset.crossGuide = "", b.innerHTML = '<span class="cross-guide-icon165" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 12l8-8M6 4h6v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><i>×</i></span><b></b>', b.addEventListener("click", () => {
      this.job ? this.cancel() : this.begin(), this.paint(!0);
    }), document.getElementById("ui").append(b);
  }
  canRun() {
    let h = this.g.world.hero;
    return campCrossNear164(h.x, h.z, 8) && campLinkEnabled151(this.g) && !this.g.heroLocked() && !this.walk.isBlocked();
  }
  cancel() {
    this.job?.route && this.walk.path === this.job.route && this.walk.path.length && this.walk.cancel(), this.job = null, this.pulse = 0;
  }
  begin() {
    if (!this.canRun()) return !1;
    let g = this.g, h = g.world.hero, start = campCrossLocal164(h.x, h.z), side = campCrossStartSide172(g, h);
    if (!side) return !1;
    let p = campCrossGuideTarget165(side, "stage"), e = campCrossGuideTarget165(side, "exit");
    if (!g.world.inAreas(p.x, p.z) || !g.world.inAreas(e.x, e.z)) return !1;
    this.walk.cancel();
    let near = Math.hypot(h.x - p.x, h.z - p.z) < 0.42;
    if (!near) {
      if (side === 1 && start.z > 3.35) {
        let path = campEastApproachPath172(g, h), t = this.walk;
        if (!path)
          return t.showBlocked68(p.x, p.z), !1;
        t.path = path, t.marks.lay(path, h), t.tree = null, t.ring.position.set(p.x, 0.08, p.z), t.ring.visible = !0, t.stick.movedOnce = !0, t.anchorX = h.x, t.anchorZ = h.z, t.idle = 0;
      } else if (!this.walk.destination(p.x, p.z, null) || !campCrossGuidePath165(side, this.walk.path))
        return this.walk.showBlocked68(p.x, p.z), !1;
    }
    return this.job = {
      side,
      phase: near ? "wait" : "approach",
      route: near ? null : this.walk.path,
      exit: e,
      lastX: h.x,
      lastZ: h.z,
      idle: 0
    }, !0;
  }
  read(manual, dt) {
    let t = this.walk, s = this.job;
    if (!s) return t.read(manual, dt);
    if (t.stick.id !== null || t.stick.keys.size || t.stick.override || !this.canRun() || (s.phase === "approach" ? t.path !== s.route : t.path.length > 0))
      return this.cancel(), t.read(manual, dt);
    let g = this.g, h = g.world.hero, l = campCrossLocal164(h.x, h.z);
    if (s.phase === "approach") {
      let p = campCrossGuideTarget165(s.side, "stage");
      if (Math.hypot(h.x - p.x, h.z - p.z) < 0.43 && Math.abs(l.z) < 0.42)
        t.cancel(), s.route = null, s.phase = "wait", this.pulse = 0;
      else return t.path.length ? t.read(manual, dt) : (this.cancel(), manual);
      return campCrossGuideZero165;
    }
    if (s.phase === "wait") {
      if (campCrossStop164(g)) return campCrossGuideZero165;
      s.phase = "walking", s.lastX = h.x, s.lastZ = h.z, s.idle = 0, this.pulse = 0;
    }
    if (s.side * l.x < -2.97)
      return this.cancel(), campCrossGuideZero165;
    if (s.side * l.x >= CAMP_CROSS_GATE164 && campCrossStop164(g))
      return s.phase = "wait", this.pulse = 0, campCrossGuideZero165;
    let dx2 = s.exit.x - h.x, dz = s.exit.z - h.z, len = Math.hypot(dx2, dz);
    if (len < 0.18)
      return this.cancel(), campCrossGuideZero165;
    if (Math.hypot(h.x - s.lastX, h.z - s.lastZ) > 0.13 ? (s.lastX = h.x, s.lastZ = h.z, s.idle = 0) : s.idle += dt, s.idle > 1.4)
      return this.cancel(), campCrossGuideZero165;
    let strength = Math.min(1, Math.max(0.35, len * 0.84));
    return { x: strength * dx2 / len, y: -strength * dz / len };
  }
  tick(now) {
    now < this.pulse || (this.pulse = now + 150, this.paint());
  }
  paint(force = !1) {
    let h = this.g.world.hero, ok = this.canRun();
    !ok && this.job && this.cancel();
    let side = ok && !this.job ? campCrossStartSide172(this.g, h) : 0, b = this.button, mode = this.job?.phase || "ready";
    if (b.hidden = !ok || !side && !this.job, b.hidden || b.dataset.state === mode && !force) return;
    b.dataset.state = mode;
    let w = estateWords, labels = {
      ready: w("Перейти пути", "Cross tracks"),
      approach: w("К переходу", "To crossing"),
      wait: w("Ждём поезд", "Waiting for train"),
      walking: w("Переходим", "Crossing")
    }, m = b.querySelector("b");
    m.textContent = labels[mode], b.firstElementChild.dataset.active = this.job ? "1" : "0", b.setAttribute("aria-label", this.job ? labels[mode] + ". " + w("Нажмите, чтобы отменить", "Tap to cancel") : labels[mode]);
  }
}, CAMP_WEST_WALK166 = [
  [-41.42, -28.9],
  [-41.08, -30.04],
  [-40.47, -31.45],
  [-38.27, -33.89],
  [-36.54, -35.3],
  [-34.71, -36.42],
  [-32.65, -36.86],
  [-29.71, -36.91],
  [-28.03, -36.99]
], CAMP_CORDON_LANES200 = [
  [[0, -7], [0, -20.35], [-0.1, -27.15]],
  [[0.05, -27.6], [-7.9, -28.68], [-14, -29.65], [-19.04, -30.21], [-23, -28.76], [-27.2, -23.8], [-29.02, -20.33]],
  [[-29, -21], [-37.2, -22.35], [-44.65, -22.8], [-45, -30], [-54.7, -29.95], [-54.65, -36]],
  [[-29, -21], [-30, -27.5], [-36, -28.8], [-43, -33]],
  [[-30.1, -28.7], [-31.8, -33.9], [-32, -40.8]],
  [[-41.6184, -27.3128], ...CAMP_WEST_WALK166]
], CAMP_CORDON_SECTORS200 = [
  ["approach", -13.7, 3.1, -31.6, -7.4, [[0.15, -9.3], [0.02, -16.4], [-0.09, -24], [-8, -28.5]], "dry"],
  ["turn", -31, -12.5, -34, -18.2, [[-14.5, -29.5], [-19.04, -30.21], [-24.9, -27.09], [-28.7, -22.1]], "moss"],
  ["cordon", -56.5, -33, -36.9, -19.45, [[-34.3, -22], [-44.65, -22.8], [-45, -29.93], [-54.7, -30]], "gravel"],
  ["bank", -46.4, -18.8, -40.9, -36.15, [[-46, -39.5], [-38.1, -39.5], [-28, -39.45], [-19.2, -38.6]], "wet"]
];
function campSoftVerge201(name, spots, kind) {
  let P = [], N = [], C = [], F = [], I = [], tmp = new lt(), palette = {
    root: new lt("#55613c"),
    tip: new lt("#99ab62"),
    wet: new lt("#7e9c68"),
    stone: new lt("#7f7b6a"),
    stoneTop: new lt("#aaa697"),
    soil: new lt("#897c51"),
    moss: new lt("#7f8c4b")
  }, vert = (x, y, z, a, b, c, col, fade = 1, wind = 0) => {
    let i = P.length / 3, l = Math.hypot(a, b, c) || 1;
    return P.push(x, y, z), N.push(a / l, b / l, c / l), C.push(col.r, col.g, col.b), F.push(fade, wind), i;
  }, tri = (a, b, c) => I.push(a, b, c), quad = (a, b, c, d) => {
    tri(a, b, c), tri(a, c, d);
  }, lerp = (a, b, t) => a + (b - a) * t;
  for (let [x, z, r, type, prior] of spots) {
    let rng = campFloorSeed175("soft verge201:" + x.toFixed(4) + ":" + z.toFixed(4)), angle = rng() * 6.2831853, bt = Math.cos(angle), st = Math.sin(angle), base = x > -15 ? 0.015 : kind === "wet" ? 0.046 : 0.038, loc = (u, v) => [x + u * bt - v * st, z + u * st + v * bt];
    if (type === "bank") {
      let h = prior * 0.65, b = r * (0.72 + rng() * 0.24), rows = [], inner = 0.47 + rng() * 0.27, slices = 12, at = (q, a) => {
        let u = b * q * Math.cos(a), v = r * q * Math.sin(a), [X, Z] = loc(u, v), f = Math.max(0, 1 - q * q), height = h * f * f, up2 = 4 * h * f * u / (b * b), vp2 = 4 * h * f * v / (r * r);
        tmp.copy(palette.moss).lerp(palette.soil, 0.16 + 0.18 * f);
        let alpha = q < 0.56 ? 0.76 : q < 0.7 ? 0.57 : q < 0.86 ? 0.3 : 0;
        return vert(X, base + height, Z, up2 * bt - vp2 * st, 1, up2 * st + vp2 * bt, tmp, alpha, 0);
      }, tip = at(0, 0);
      for (let q of [inner * 0.53, 0.57, 0.79, 1]) rows.push(Array.from({ length: slices }, (_, i) => at(q, i * 6.2831853 / slices)));
      for (let i = 0; i < slices; i++) {
        let j = (i + 1) % slices;
        tri(tip, rows[0][j], rows[0][i]);
        for (let k = 1; k < rows.length; k++) quad(rows[k - 1][i], rows[k - 1][j], rows[k][j], rows[k][i]);
      }
    } else if (type === "stone") {
      let width = r * 0.94, depth = r * (0.62 + 0.15 * rng()), h = r * (0.4 + 0.18 * rng()), slices = 9, rows = [];
      for (let [ring, y] of [[0.89, 0], [1, 0.22], [0.77, 0.65], [0.37, 0.94]]) {
        let row = [];
        for (let j = 0; j < slices; j++) {
          let a = j * 6.2831853 / slices, co2 = Math.cos(a), si2 = Math.sin(a), shape = 0.96 + 0.12 * Math.sin(a * 3 + angle), [X3, Z3] = loc(width * (co2 * ring * shape + 0.14 * y), depth * si2 * ring * shape);
          tmp.copy(palette.stone).lerp(palette.stoneTop, 0.18 + 0.67 * y + 0.09 * Math.sin(a + angle));
          let up2 = co2 * ring * 0.6, vp2 = si2 * ring * 0.65;
          row.push(vert(X3, base + h * y, Z3, up2 * bt - vp2 * st, Math.max(0.12, y), up2 * st + vp2 * bt, tmp));
        }
        rows.push(row);
      }
      let [X, Z] = loc(width * 0.14, 0), cap = vert(X, base + h, Z, 0, 1, 0, palette.stoneTop);
      for (let j = 0; j < slices; j++) {
        let k = (j + 1) % slices;
        tri(cap, rows.at(-1)[k], rows.at(-1)[j]);
        for (let i = 1; i < rows.length; i++) quad(rows[i][j], rows[i][k], rows[i - 1][k], rows[i - 1][j]);
      }
    } else {
      let wet = kind === "wet", num = wet ? 8 : 7;
      for (let j = 0; j < num; j++) {
        let a = angle + j * 2.399 + (rng() - 0.5) * 0.34, dx2 = Math.cos(a), dz = Math.sin(a), spread = r * (0.05 + rng() * 0.34), lean = Math.min(r + 0.075 - spread, (wet ? 0.21 : 0.15) + r * (0.42 + rng() * 0.72)), height = (wet ? 0.23 : 0.16) + rng() * (wet ? 0.26 : 0.18), width = (wet ? 0.026 : 0.021) * (1 + rng() * 0.65), left = -1, right = -1, u = lerp(0.82, 1.13, rng());
        for (let t of [0, 0.24, 0.51, 0.78]) {
          let w = width * (0.59 + 0.48 * Math.sin(t * 2.67)) * (1 - t * 0.67), dr2 = spread + lean * t * t, cy = base + height * Math.sin(t * 1.96);
          tmp.copy(palette.root).lerp(wet ? palette.wet : palette.tip, 0.22 + t * 0.63).multiplyScalar(u);
          let a02 = vert(x + dx2 * dr2 - dz * w, cy, z + dz * dr2 + dx2 * w, -dx2 * 0.27, 1, -dz * 0.27, tmp, 1, t * t), a12 = vert(x + dx2 * dr2 + dz * w, cy + w * 0.22, z + dz * dr2 - dx2 * w, -dx2 * 0.27, 1, -dz * 0.27, tmp, 1, t * t);
          left >= 0 && quad(left, right, a12, a02), left = a02, right = a12;
        }
        let q = spread + lean, tip = vert(x + dx2 * q, base + height * 0.86, z + dz * q, -dx2 * 0.31, 1, -dz * 0.31, wet ? palette.wet : palette.tip, 1, 1);
        tri(left, right, tip);
      }
    }
  }
  let geo = new ke();
  geo.setAttribute("position", new ce(P, 3)), geo.setAttribute("normal", new ce(N, 3)), geo.setAttribute("color", new ce(C, 3)), geo.setAttribute("vergeShape201", new ce(F, 2)), geo.setIndex(I), geo.computeBoundingSphere(), geo.boundingSphere.radius += 0.055;
  let mat = new _s({ vertexColors: !0, side: oi, transparent: !0, depthWrite: !0 });
  mat.forceSinglePass = !0, mat.customProgramCacheKey = () => "cordon-natural-verge201", mat.onBeforeCompile = (q) => {
    q.uniforms.vergeTime201 = ju, q.uniforms.vergeZone201 = campCanopyZone173, q.vertexShader = q.vertexShader.replace("#include <common>", `#include <common>
attribute vec2 vergeShape201;varying float vVergeOpacity201;
uniform float vergeTime201;uniform vec3 vergeZone201;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vVergeOpacity201=vergeShape201.x;
if(vergeShape201.y>0.){
 vec2 offset201=position.xz-vergeZone201.xy;
 float near201=(1.-smoothstep(20.,115.,dot(offset201,offset201)))*vergeZone201.z*vergeShape201.y;
 float air201=vergeTime201*1.9+position.x*.48+position.z*.49;
 transformed.xz+=vec2(sin(air201),cos(air201*.83))*.021*near201;
}`), q.fragmentShader = q.fragmentShader.replace("#include <common>", `#include <common>
varying float vVergeOpacity201;`).replace("#include <color_fragment>", `#include <color_fragment>
if(vVergeOpacity201<.015)discard;diffuseColor.a*=vVergeOpacity201;`).replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
normal *= gl_FrontFacing ? 1.0 : -1.0;
#endif`);
  };
  let m = new Ft(geo, mat);
  return m.name = "cordon-200-" + name, m.castShadow = !1, m.receiveShadow = !0, m;
}
function campWestLip201(rows) {
  let spots = [];
  for (let i = 6; i < rows.length - 5; i += 7) {
    let q = rows[i], seed = campFloorSeed175("west lip201:" + i);
    for (let s of [-1, 1]) {
      if (seed() < 0.21) continue;
      let offset = s * q.w * (0.95 + seed() * 0.22), x = q.p[0] + q.n[0] * offset, z = q.p[1] + q.n[1] * offset, stone = seed() < 0.68, r = stone ? 0.049 + seed() * 0.047 : 0.112 + seed() * 0.067;
      spots.push([x, z, r, stone ? "stone" : "grass", 0]);
    }
  }
  return campSoftVerge201("west-lip", spots, "dry");
}
var CampCordonDressing200 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.parts = /* @__PURE__ */ new Map(), this.next = -1 / 0;
  }
  tick() {
    let g = this.g, h = g.world.hero, w = g.world;
    if (!w.areas.some((a) => a.id === "river_yard")) {
      for (let m of this.parts.values()) m.visible = !1;
      return;
    }
    for (let [name, x02, x12, z02, z12] of CAMP_CORDON_SECTORS200) {
      let m = this.parts.get(name);
      m && (m.visible = h.x > x02 - 12.5 && h.x < x12 + 12.5 && h.z > z02 - 12.5 && h.z < z12 + 12.5);
    }
    if (!(g.time < this.next)) {
      this.next = g.time + 0.6;
      for (let s of CAMP_CORDON_SECTORS200) {
        let [name, x02, x12, z02, z12] = s;
        this.parts.has(name) || h.x < x02 - 10 || h.x > x12 + 10 || h.z < z02 - 10 || h.z > z12 + 10 || name === "cordon" && !w.areas.some((a) => a.id === "river_cordon") || this.build(s);
      }
    }
  }
  build([name, x02, x12, z02, z12, points, kind]) {
    let g = this.g, w = g.world, rails = campRailFenceSamples171(15), borders = meadowFenceCache(w).footBorders, boxes = [...g.pads.values()].map((p) => p.spot), rng = campFloorSeed175("western contour " + name), spots = [];
    function clear(x, z, r) {
      if (x < x02 + r || x > x12 - r || z < z02 + r || z > z12 - r || !w.inAreas(x, z) || ![[r, 0], [-r, 0], [0, r], [0, -r]].every(([dx2, dz]) => w.inAreas(x + dx2, z + dz)) || w.obstacles.some((o) => Math.abs(o.x - x) < o.r + r + 0.25 && Math.abs(o.z - z) < o.r + r + 0.25 && Math.hypot(o.x - x, o.z - z) < o.r + r + 0.3) || boxes.some((p) => Math.abs(p.x - x) < (p.hw || 0.85) + r + 0.38 && Math.abs(p.z - z) < (p.hd || 0.85) + r + 0.38) || borders.some((f) => {
        let a = f.vertical ? z : x, q = f.vertical ? x : z;
        return Math.hypot(q - f.line, a - Math.max(f.from, Math.min(f.to, a))) < r + 0.31;
      }) || CAMP_CORDON_LANES200.some((p) => campFloorLine175(x, z, p) < r + 1.38)) return !1;
      let space = 1.61 + r;
      return !rails.some((t) => x > t.x0 - space && x < t.x1 + space && z > t.z0 - space && z < t.z1 + space && campFenceDistance171(x, z, [t]).m < space);
    }
    let advance = (n) => {
      for (let i = 0; i < n; i++) rng();
    };
    function mound(x, z, r) {
      let h = 0.13 + rng() * 0.21;
      advance(34), spots.push([x, z, r, "bank", h + 0.02]);
    }
    function tufts(x, z, r) {
      advance(1 + 3 * (kind === "wet" ? 8 : 5)), spots.push([x, z, r, "grass", 0]);
    }
    function stones(x, z, r) {
      advance(12), spots.push([x, z, r, "stone", 0]);
    }
    let banks = 0, plants = 0, rocks = 0;
    for (let n = 0; n < 580; n++) {
      let i = n % (points.length - 1), a = points[i], p = points[i + 1], ux2 = p[0] - a[0], uz = p[1] - a[1], l = Math.hypot(ux2, uz) || 1, t = rng(), side = (rng() < 0.5 ? -1 : 1) * (kind === "wet" ? 0.3 + rng() * 1.03 : 1.75 + rng() * 3), x = a[0] + t * ux2 + uz / l * side, z = a[1] + t * uz - ux2 / l * side, type = n < 175 ? banks < 7 ? "bank" : "" : n % 4 === 0 && rocks < 24 ? "stone" : plants < 52 ? "grass" : "";
      if (!type || kind === "wet" && type === "bank" && z < -39.35) continue;
      let r = type === "bank" ? 0.5 + rng() * 0.56 : type === "stone" ? 0.095 + rng() * 0.18 : 0.19 + rng() * 0.17;
      !clear(x, z, r) || spots.some((p3) => Math.hypot(p3[0] - x, p3[1] - z) < p3[2] + r + 0.13) || (type === "bank" ? (mound(x, z, r), banks++) : type === "stone" ? (stones(x, z, r), rocks++) : (tufts(x, z, r), plants++));
    }
    if (!spots.length) return;
    let m = campSoftVerge201(name, spots, kind);
    m.userData.dressing200 = { banks, plants, rocks, spots }, this.stage.scene.add(m), this.parts.set(name, m);
  }
}, campWestRailSites166;
function campWestRailGap166(x, z) {
  campWestRailSites166 || (campWestRailSites166 = campLinkPath151().filter((t) => t.distance < 36));
  let ret = 1 / 0;
  for (let p of campWestRailSites166) {
    let d = (p.x - x) ** 2 + (p.z - z) ** 2;
    d < ret && (ret = d);
  }
  return Math.sqrt(ret);
}
function campWestPathValid166(g, from, points, padding = 0.44) {
  let a = from, range = [from, ...points], xs2 = range.map((p) => p[0]), zs2 = range.map((p) => p[1]), x02 = Math.min(...xs2) - 3, x12 = Math.max(...xs2) + 3, z02 = Math.min(...zs2) - 3, z12 = Math.max(...zs2) + 3, near = g.world.obstacles.filter((o) => o.x > x02 && o.x < x12 && o.z > z02 && o.z < z12);
  for (let b of points) {
    let dx2 = b[0] - a[0], dz = b[1] - a[1], n = Math.max(1, Math.ceil(Math.hypot(dx2, dz) / 0.23));
    for (let k = 0; k <= n; k++) {
      let x = a[0] + dx2 * k / n, z = a[1] + dz * k / n;
      if (!g.world.inAreas(x, z) || campWestRailGap166(x, z) < 1.6 || near.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + padding)) return !1;
    }
    a = b;
  }
  return !0;
}
function campWestPathArt166(parent) {
  let b = new CampTimberBatch(), floor = new CampTimberBatch(), p = [[-41.6184, -27.3128], ...CAMP_WEST_WALK166], d = [], rows = campRoadRibbon173(floor, campWestSmoothRoad179(p), 0.9, 0.058, "wagon", !0);
  parent.add(campWestLip201(rows)), parent.add(campRoadSurface173(floor.mesh("west-gravel-surface173")));
  for (let i = 0; i < p.length; i++) {
    let a = p[Math.max(0, i - 1)], q = p[Math.min(p.length - 1, i + 1)], dx2 = q[0] - a[0], dz = q[1] - a[1], l = Math.hypot(dx2, dz) || 1;
    d.push([dz / l, -dx2 / l]);
  }
  let edge = (i, width, y) => [p[i][0] + d[i][0] * width, y, p[i][1] + d[i][1] * width];
  for (let j of [1, 3, 5, 7]) for (let side of [-1, 1]) {
    let [x, , z] = edge(j, side * 0.97, 0);
    b.box(x, 0.24, z, 0.11, 0.43, 0.11, "#8b623e"), b.box(x, 0.475, z, 0.129, 0.09, 0.127, "#ead8b2");
  }
  for (let [j, dir] of [[1, 1], [7, -1]]) {
    let [x, , z] = edge(j, -1.13, 0);
    b.box(x, 0.41, z, 0.13, 0.79, 0.15, "#735338"), b.box(x + dir * 0.12, 0.81, z, 0.62, 0.24, 0.15, "#426449"), b.face([x + dir * 0.58, 0.81, z + 0.08], [x + dir * 0.42, 0.93, z + 0.08], [x + dir * 0.42, 0.69, z + 0.08], "#e9c786");
  }
  let mesh = b.mesh("west-post-warehouse-footpath");
  return mesh.castShadow = !1, parent.add(mesh), mesh;
}
var CampWestWalk166 = class {
  constructor(g, tap) {
    this.g = g, this.tap = tap, this.route = null, this.until = 0;
    let b = this.button = document.createElement("button");
    b.type = "button", b.className = "west-walk166", b.dataset.westWalk = "", b.innerHTML = '<span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M4 12l7-7M5 5h6v6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><i>×</i></span><b></b>', b.hidden = !0, b.addEventListener("click", () => {
      this.active() ? this.cancel() : this.start(), this.paint();
    }), document.getElementById("ui").append(b);
  }
  active() {
    return this.route && this.tap.path === this.route && this.route.length > 0;
  }
  side() {
    let h = this.g.world.hero, p = CAMP_WEST_WALK166, d = (a) => (h.x - a[0]) ** 2 + (h.z - a[1]) ** 2;
    return d(p[0]) < 3.05 ** 2 ? "post" : d(p.at(-1)) < 2.77 ** 2 ? "warehouse" : "";
  }
  enabled() {
    let h = this.g.world.hero;
    return h.x > -45 && h.x < -24.4 && h.z < -24 && h.z > -40.3 && campLinkEnabled151(this.g) && !this.g.heroLocked() && !this.tap.isBlocked();
  }
  cancel() {
    this.active() && this.tap.cancel(), this.route = null;
  }
  start() {
    if (!this.enabled()) return !1;
    let side = this.side();
    if (!side) return !1;
    let g = this.g, h = g.world.hero, t = this.tap, p = CAMP_WEST_WALK166, points = (side === "post" ? p.slice(1) : p.slice(0, -1).reverse()).map((a) => [...a]);
    if (!campWestPathValid166(g, [h.x, h.z], points))
      return this.refusedUntil = performance.now() + 1600, !1;
    this.refusedUntil = 0, t.cancel(), this.route = t.path = points, t.tree = null, t.marks.lay(points, h);
    let at = points.at(-1);
    return t.ring.position.set(at[0], 0.08, at[1]), t.ring.visible = !0, t.stick.movedOnce = !0, t.anchorX = h.x, t.anchorZ = h.z, t.idle = 0, !0;
  }
  tick(now) {
    now < this.until || (this.until = now + 150, this.paint());
  }
  paint() {
    let enabled = this.enabled();
    enabled || this.cancel();
    let active = this.active(), side = enabled ? this.side() : "", b = this.button;
    if (b.hidden = !enabled || !side && !active, b.hidden) return;
    let w = estateWords, blocked = (this.refusedUntil || 0) > performance.now(), label = active ? w("Отменить путь", "Cancel walk") : blocked ? w("Подойдите к тропе", "Approach the path") : side === "post" ? w("К грузовому складу", "To freight warehouse") : w("К перемычке", "To rail link");
    b.querySelector("b").textContent !== label && (b.querySelector("b").textContent = label, b.dataset.mode = active ? "walking" : blocked ? "blocked" : "ready");
  }
}, CAMP_WEST_CART167 = (() => {
  let points = [[-28.26, -36.83], ...CAMP_WEST_WALK166.slice(0, -1).reverse()], lengths = [0];
  for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return { points, lengths, length: lengths.at(-1), qty: 4 };
})();
function campCartRestore167(raw) {
  let phase = ["out", "back"].includes(raw?.phase) ? raw.phase : "idle";
  return {
    phase,
    m: phase !== "idle" && Number.isFinite(raw?.m) ? Math.max(0, Math.min(CAMP_WEST_CART167.length, raw.m)) : 0,
    delivered: Number.isSafeInteger(raw?.delivered) ? Math.max(0, Math.min(1e7, raw.delivered)) : 0
  };
}
function campCartEnabled167(g) {
  return (WharfLogic.known(g)?.stage || 0) >= 1;
}
function campCartNear167(g) {
  let h = g.world.hero, p = CAMP_WEST_CART167.points[0];
  return h.x > -32 && h.x < -25 && h.z > -40 && h.z < -34 && Math.hypot(h.x - p[0], h.z - p[1]) < 2.4 && campLinkEnabled151(g) && campCartEnabled167(g) && !g.heroLocked();
}
function campCartStart167(g) {
  if (!campCartNear167(g)) return !1;
  let s = campLinkData151(g), c = s.cart;
  if (c.phase !== "idle" || campLinkSpare151(g) < 4 || campLinkDepotUsed161(s, "west") + 4 > CAMP_LINK_DEPOT_151) return !1;
  let p = CAMP_WEST_CART167.points;
  if (!campWestPathValid166(g, p[0], p.slice(1), 0.64)) return !1;
  let n = 4;
  for (let i = g.bag.length - 1; i >= 0 && n; i--) g.bag[i] === "log_pine" && (g.bag.splice(i, 1), n--);
  return c.phase = "out", c.m = 0, campFirstCart170(s, "cart"), g.estateCommitted = !0, campCorridorEvent168(g, "cart-loaded", { pine: 4 }), !0;
}
function campCartStep167(g, s, dt) {
  let c = s.cart, L = CAMP_WEST_CART167.length;
  if (c.phase === "idle" || !(dt > 0) || !Number.isFinite(dt)) return;
  let d = dt * (c.phase === "out" ? 1.52 : 1.84);
  c.phase === "out" ? (c.m = Math.min(L, c.m + d), c.m >= L && campLinkDepotUsed161(s, "west") <= CAMP_LINK_DEPOT_151 && (s.depot.west += 4, c.phase = "back", campFirstCart170(s, "west"), c.delivered = Math.min(1e7, c.delivered + 4), g.estateCommitted = !0, campCorridorEvent168(g, "cart-unloaded-west", { pine: 4 }))) : (c.m = Math.max(0, c.m - d)) === 0 && (c.phase = "idle", g.estateCommitted = !0, campCorridorEvent168(g, "cart-returned"));
}
function campCartForward167(g, side) {
  if (side !== "west" || campLinkStation151(g) !== side || !g.isBuilt("sawmill")) return !1;
  let s = campLinkData151(g), i = campLinkIdleTrain151(s, "west");
  return i === void 0 || s.load[i] || s.depot.west < 4 || campLinkDepotUsed161(s, "east") + 4 > CAMP_LINK_DEPOT_151 ? !1 : (s.depot.west -= 4, s.load[i] = { qty: 4, dest: "east", mill: !0 }, campFirstForward170(s, i), g.estateCommitted = !0, campCorridorEvent168(g, "train-loaded-from-west", { train: i, pine: 4, to: "east" }), !0);
}
function campCartPose167(m, back = !1) {
  let { points: p, lengths: d, length } = CAMP_WEST_CART167, at = (input) => {
    let m3 = Math.max(0, Math.min(length, input)), i = 1;
    for (; i < d.length - 1 && d[i] < m3; ) i++;
    let t = (m3 - d[i - 1]) / (d[i] - d[i - 1]), a3 = p[i - 1], b3 = p[i];
    return [a3[0] + (b3[0] - a3[0]) * t, a3[1] + (b3[1] - a3[1]) * t];
  }, [x, z] = at(m), a = at(m - 0.45), b = at(m + 0.45);
  return { x, z, yaw: Math.atan2(b[0] - a[0], b[1] - a[1]) + (back ? Math.PI : 0) };
}
function campCartDraw167(view, g, s) {
  let c = s.cart, h = g.world.hero, p = campCartPose167(c.m, c.phase !== "out"), near = campCartEnabled167(g) && Math.hypot(p.x - h.x, p.z - h.z) < 17, v = view.westCart;
  if (!near) {
    v && (v.cart.root.visible = !1, v.person && (v.person.root.visible = !1), v.last = g.time);
    return;
  }
  if (!v) {
    let cart = campForestCart40(!0);
    cart.root.name = "warehouse service handcart", cart.rows.forEach((m) => m.visible = !1);
    let pile = new CampTimberBatch();
    for (let [x, y] of [[-0.27, 0.55], [0, 0.55], [0.27, 0.55], [0, 0.76]]) {
      campCookRod35(pile, [x, y, -0.65], [x, y, 0.65], 0.119, 0.119, "#916849", 8);
      for (let z of [-0.651, 0.651]) campCookRod35(pile, [x, y, z - 6e-3], [x, y, z + 6e-3], 0.095, 0.095, "#d9ae75", 8);
    }
    let logs = pile.mesh("warehouse cart · four accounted logs");
    logs.castShadow = !1, logs.visible = !1, cart.root.add(logs), view.root.add(cart.root), v = view.westCart = { cart, logs, last: g.time };
  }
  let moving = c.phase !== "idle" && !(c.phase === "out" && c.m >= CAMP_WEST_CART167.length), dt = Math.max(0, Math.min(0.15, g.time - v.last));
  if (v.last = g.time, v.cart.root.visible = !0, v.cart.root.position.set(p.x, 0.036, p.z), v.cart.root.rotation.y = p.yaw, v.cart.wheels.forEach((w) => {
    w.rotation.x = -(c.phase === "out" ? c.m : CAMP_WEST_CART167.length - c.m) / 0.29;
  }), v.logs.visible = c.phase === "out", c.phase !== "idle" && !v.person && !v.loading && !(v.retry > performance.now())) {
    v.loading = !0;
    let look = a1.forester;
    Xe(look.key).then((asset) => {
      let person = new _n(asset, { ...look.palette, Hat: "#9c6a42", Vest: "#52664a", Shirt: "#d4b587", Pants: "#515849" }, look.height * 0.98, !1, { hide: look.hide });
      person.root.name = "warehouse handcart porter", person.root.visible = !1, view.root.add(person.root), v.person = person;
    }).catch(() => {
      v.retry = performance.now() + 5e3;
    }).finally(() => {
      v.loading = !1;
    });
  }
  if (v.person) {
    let u = v.person;
    u.root.visible = c.phase !== "idle", u.root.visible && (u.root.position.set(p.x + Math.sin(p.yaw) * 1.02, 0.052, p.z + Math.cos(p.yaw) * 1.02), u.root.rotation.y = p.yaw + Math.PI, u.play(moving ? u.has("Walk_Carry") ? "Walk_Carry" : "Walk" : "Idle", 0.15), u.mixer.update(dt));
  }
}
var CampCartDesk167 = class {
  constructor(g, hud, save, blocked) {
    Object.assign(this, { g, hud, save, blocked, next: 0 });
    let b = this.button = document.createElement("button");
    b.type = "button", b.hidden = !0, b.className = "link-entry151 cart-entry167", b.dataset.cartEntry = "", b.innerHTML = campEstateIcon46("log") + "<b></b>", b.onclick = () => this.open(), document.getElementById("ui").append(b);
  }
  open() {
    let g = this.g, w = estateWords;
    if (this.blocked() || this.hud.sheetOpen || !campCartNear167(g)) return;
    this.el = this.hud.mountSheet(
      "westCart167",
      campEstateIcon46("log"),
      w("Грузовой склад", "Freight warehouse"),
      '<div class="camp-storage camp-files ll-rail-mill-panel ll-cart167"><div class="ll-cart-stage167">' + campEstateIcon46("train") + "<div><b>" + w("Тележка до западного поста", "Handcart to the west terminal") + '</b><p data-cart-status role="status"></p></div></div><progress max="100" value="0" aria-label="' + w("Путь тележки", "Handcart progress") + '"></progress><div class="camp-storage-buttons"><button type="button" data-cart-send>' + w("Загрузить 4 сосновых бревна", "Load 4 pine logs") + "</button></div><p>" + w("Из рюкзака на пост. Там груз можно забрать или отправить поездом на лесопилку.", "From your bag to the terminal. Collect there or forward by train to the sawmill.") + "</p></div>",
      ""
    ), this.el.querySelector("[data-cart-send]").onclick = () => {
      campCartStart167(g) && this.save(), this.paint();
    }, this.paint();
    let route = document.createElement("button");
    route.type = "button", route.dataset.routeOpen = "warehouse", route.className = "ll-route-open169", route.textContent = w("Карта грузового маршрута", "Freight route map"), route.onclick = () => this.hud.openFreight169("warehouse"), this.el.querySelector(".ll-cart167").append(route);
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 220, this.button.hidden = this.blocked() || !!this.hud.sheetOpen || !campCartNear167(this.g);
    let label = estateWords("Тележка", "Handcart");
    this.button.lastChild.textContent !== label && (this.button.lastChild.textContent = label), this.el?.isConnected && this.hud.sheetKind === "westCart167" && this.paint();
  }
  paint() {
    let g = this.g, w = estateWords, s = campLinkData151(g), c = s.cart, full = campLinkDepotUsed161(s, "west") + 4 > CAMP_LINK_DEPOT_151, status = c.phase === "out" ? c.m >= CAMP_WEST_CART167.length ? w("Ждёт разгрузки", "Waiting to unload") : w("Везёт 4 бревна", "Carrying 4 logs") : c.phase === "back" ? w("Возвращается порожней", "Returning empty") : full ? w("На посту нет места для 4 брёвен", "No room for 4 logs at the terminal") : campLinkSpare151(g) < 4 ? w("Нужно 4 свободных сосновых бревна", "Needs 4 unreserved pine logs") : w("Готова к погрузке", "Ready to load"), node = this.el.querySelector("[data-cart-status]");
    node.textContent !== status && (node.textContent = status), this.el.querySelector("progress").value = c.phase === "idle" ? 0 : Math.round((c.phase === "out" ? c.m : CAMP_WEST_CART167.length - c.m) * 100 / CAMP_WEST_CART167.length), this.el.querySelector("[data-cart-send]").disabled = !campCartNear167(g) || c.phase !== "idle" || full || campLinkSpare151(g) < 4;
  }
}, campCorridorObserver168 = null;
function campCorridorEvent168(g, type, detail = null) {
  let o = campCorridorObserver168;
  if (o?.game === g)
    try {
      o.listener(performance.now(), type, detail);
    } catch {
      campCorridorObserver168 = null;
    }
}
var CAMP_ROUTE_STOPS169 = ["warehouse", "west", "east", "mill"];
function campRouteSpot169(g, key) {
  if (key === "warehouse") return WharfLogic.spots.site;
  if (key === "west" || key === "east") return campLinkPlatform151(key);
  if (key === "mill") return g.pads.get("saw_in")?.spot;
}
function campRouteSummary169(g) {
  let s = g.estateRailLink151;
  if (!s) return null;
  let c = s.cart, pine = (dest, mode) => s.load.reduce((n, l) => n + (l && l.dest === dest && (!mode || l.mill) ? l.qty : 0), 0);
  return {
    cart: c.phase === "out" ? 4 : 0,
    cartPhase: c.phase,
    cartPercent: Math.round((c.phase === "idle" ? 0 : c.phase === "out" ? c.m : CAMP_WEST_CART167.length - c.m) / CAMP_WEST_CART167.length * 100),
    west: s.depot.west,
    westInbound: pine("west"),
    east: s.depot.east,
    millQueue: s.mill.queue,
    millTrain: pine("east", !0),
    millHand: pine("east") - pine("east", !0),
    millFed: s.mill.fed,
    millRoom: s.mill.queue ? campLinkMillRoom161(g) : null
  };
}
var campRouteArtwork169 = `<svg class="ll-route-terrain169" viewBox="0 0 290 298" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <linearGradient id="ll-route-land169" x2=".9" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#e8e4b3"/><stop offset="1" stop-color="#a6bb7b"/></linearGradient>
  <pattern id="ll-route-grain169" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M1 4l3-1m5 7h2" stroke="#61512d" opacity=".19" stroke-width=".8"/></pattern>
  <path id="ll-route-tree169" d="M0-10 5-2 3-2 7 4 1 4 1 7-1 7-1 4-7 4-3-2-5-2Z"/>
 </defs>
 <rect width="290" height="298" fill="url(#ll-route-land169)"/><rect width="290" height="298" fill="url(#ll-route-grain169)"/>
 <path d="M-15 21Q64 4 88 41T137 91Q169 124 122 168T131 276L114 314" fill="none" stroke="#c7d2a2" stroke-width="29"/>
 <path d="M-15 21Q64 4 88 41T137 91Q169 124 122 168T131 276L114 314" fill="none" stroke="#81ad9d" stroke-width="13" opacity=".66"/>
 <path d="M-15 20Q64 3 88 40T137 90Q169 123 122 167T131 275L114 313" fill="none" stroke="#d6e6c7" stroke-width="1.5" stroke-dasharray="10 6"/>
 <g fill="#79944e" opacity=".74">
 <use href="#ll-route-tree169" x="97" y="15"/><use href="#ll-route-tree169" x="115" y="28"/><use href="#ll-route-tree169" x="109" y="49"/>
 <use href="#ll-route-tree169" x="126" y="62"/><use href="#ll-route-tree169" x="15" y="93"/><use href="#ll-route-tree169" x="11" y="108"/>
 <use href="#ll-route-tree169" x="88" y="147"/><use href="#ll-route-tree169" x="106" y="157"/><use href="#ll-route-tree169" x="81" y="175"/>
 <use href="#ll-route-tree169" x="85" y="228"/><use href="#ll-route-tree169" x="67" y="238"/><use href="#ll-route-tree169" x="91" y="248"/>
 <use href="#ll-route-tree169" x="16" y="263"/><use href="#ll-route-tree169" x="95" y="285"/></g>
 <g fill="none" stroke-linecap="round">
  <path d="M42 38Q25 66 42 109" stroke="#fff0bd" stroke-width="11"/><path d="M42 38Q25 66 42 109" stroke="#a77b49" stroke-width="6" stroke-dasharray="1 8"/>
  <path d="M42 109Q76 149 42 183" stroke="#9a8460" stroke-width="14"/>
  <path d="M42 109Q76 149 42 183" stroke="#554b38" stroke-width="10" stroke-dasharray="2 5"/>
  <path d="M42 109Q76 149 42 183" stroke="#e6cb94" stroke-width="2"/>
  <path d="M42 183Q23 216 42 259" stroke="#f7e8ba" stroke-width="10"/><path d="M42 183Q23 216 42 259" stroke="#498260" stroke-width="5" stroke-dasharray="2 7"/>
 </g>
</svg>`, CampFreightMap169 = class {
  constructor(g, hud, tap, west, stage, save, blocked) {
    Object.assign(this, { g, hud, tap, west, stage, save, blocked, next: 0, target: null }), this.direction = new T();
    let mk = (cls, data, html, fn2) => {
      let b = document.createElement("button");
      return b.type = "button", b.hidden = !0, b.className = cls, b.dataset[data] = "", b.innerHTML = html, b.onclick = fn2, document.getElementById("ui").append(b), b;
    };
    this.millButton = mk("link-entry151 ll-route-intake169", "routeIntake", campEstateIcon46("train") + "<b></b>", () => this.open("mill")), this.marker = mk("ll-route-marker169", "routeMarker", '<span aria-hidden="true"><svg viewBox="0 0 24 24" width="21" height="21"><path d="M12 3 20 20 12 16 4 20Z" fill="currentColor"/></svg></span><b></b><i aria-hidden="true">×</i>', () => {
      this.target = null, this.drawMarker();
    });
  }
  label(key) {
    let w = estateWords;
    return key === "warehouse" ? w("Грузовой склад", "Freight warehouse") : key === "west" ? w("Западный пост", "West terminal") : key === "east" ? w("Восточный пост", "East terminal") : w("Лесопилка", "Sawmill");
  }
  available(key) {
    return key === "warehouse" ? campCartEnabled167(this.g) : key === "mill" ? this.g.isBuilt("sawmill") : !0;
  }
  millNear() {
    let h = this.g.world.hero, p = campRouteSpot169(this.g, "mill");
    return p && this.available("mill") && Math.hypot(h.x - p.x, h.z - p.z) < 3.2;
  }
  open(key) {
    if (!CAMP_ROUTE_STOPS169.includes(key) || !campLinkEnabled151(this.g) || this.blocked()) return !1;
    this.selected = key;
    let w = estateWords, icons = ["log", "train", "train", "plank"], nodes = CAMP_ROUTE_STOPS169.map((k, i) => `<button type="button" data-route-node="${k}" aria-pressed="false"><span class="route-medal169">${campEstateIcon46(icons[i])}</span><span class="route-tag169"><b>${this.label(k)}</b><small></small></span></button>`).join("");
    return this.el = this.hud.mountSheet(
      "freight169",
      campEstateIcon46("train"),
      w("Грузовой маршрут", "Freight route"),
      `<div class="ll-route169">${campFirstCard170(this)}<div class="ll-route-map169" role="group" aria-label="${w("Схема маршрута", "Route diagram")}">${campRouteArtwork169}${nodes}</div>
   <div class="ll-route-info169" role="status"></div>
   <div class="ll-route-actions169"><button type="button" data-route-walk></button><button type="button" data-route-pin>${w("Отметить на местности", "Mark destination")}</button></div></div>`,
      "ll-route-sheet169"
    ), this.el.addEventListener("click", (event) => {
      let action = event.target.closest("[data-first-action]")?.dataset.firstAction;
      if (action) {
        campFirstClick170(this, action);
        return;
      }
      let key2 = event.target.closest("[data-route-node]")?.dataset.routeNode;
      if (key2) {
        this.selected = key2, this.paint();
        return;
      }
      event.target.closest("[data-route-pin]") && this.pin(), event.target.closest("[data-route-walk]") && this.walk();
    }), this.paint(), !0;
  }
  pin() {
    let k = this.selected;
    !this.available(k) || !campRouteSpot169(this.g, k) || (this.target = k, this.hud.closeSheet(), this.drawMarker());
  }
  walkable() {
    let side = this.west.side();
    return (side === "post" && this.selected === "warehouse" || side === "warehouse" && this.selected === "west") && this.available(this.selected);
  }
  walk() {
    if (!this.walkable()) return;
    let k = this.selected;
    this.hud.closeSheet(), this.target = k, this.west.start(), this.west.paint(), this.drawMarker();
  }
  drawMarker() {
    let h = this.g.world.hero, key = this.target, p = key && campRouteSpot169(this.g, key), b = this.marker;
    if (b.hidden = !p || this.blocked() || this.hud.sheetOpen || this.g.heroLocked(), b.hidden) return;
    let dx2 = p.x - h.x, dz = p.z - h.z, metres = Math.hypot(dx2, dz), arrived = metres < 2.15;
    this.stage.camera.getWorldDirection(this.direction);
    let f = this.direction, front = f.x * dx2 + f.z * dz, right = f.z * dx2 - f.x * dz;
    b.style.setProperty("--heading169", Math.atan2(-right, front) + "rad"), b.dataset.arrived = arrived ? "1" : "0";
    let w = estateWords, title = this.label(key) + " · " + (arrived ? w("Вы на месте", "You are here") : Math.round(metres) + w(" м", " m")), node = b.querySelector("b");
    node.textContent !== title && (node.textContent = title), b.setAttribute("aria-label", title + ". " + w("Убрать метку", "Clear marker"));
  }
  tick(now) {
    if (!(now < this.next)) {
      if (this.next = now + 240, this.millButton.hidden = !!this.hud.sheetOpen || this.blocked() || !this.millNear() || !campLinkEnabled151(this.g), !this.millButton.hidden) {
        let title = estateWords("Грузовой маршрут", "Freight route");
        this.millButton.lastChild.textContent !== title && (this.millButton.lastChild.textContent = title);
      }
      this.el?.isConnected && this.hud.sheetKind === "freight169" && this.paint(), (this.target || !this.marker.hidden) && this.drawMarker();
    }
  }
  paint() {
    let s = campRouteSummary169(this.g);
    if (!s) return;
    let w = estateWords, key = this.selected, open = this.available(key), labels = [
      this.available("warehouse") ? s.cart ? w("В тележке: ", "On cart: ") + s.cart : s.cartPhase === "back" ? w("Тележка возвращается", "Cart returning") : w("Тележка готова", "Cart ready") : w("Не построен", "Not built"),
      w("Штабель: ", "Stack: ") + s.west,
      w("На посту: ", "At terminal: ") + (s.east + s.millQueue),
      this.available("mill") ? w("Принято: ", "Fed: ") + s.millFed : w("Не построена", "Not built")
    ];
    this.el.querySelectorAll("[data-route-node]").forEach((btn, i) => {
      let active = btn.dataset.routeNode === key, small = btn.querySelector("small");
      btn.getAttribute("aria-pressed") !== String(active) && btn.setAttribute("aria-pressed", String(active)), small.textContent !== labels[i] && (small.textContent = labels[i]);
    });
    let detail = open ? key === "warehouse" ? s.cart ? w("Тележка едет на западный пост · ", "Cart to the west terminal · ") + s.cartPercent + "%" : w("Тележка берёт 4 свободных сосновых бревна из рюкзака.", "The cart takes 4 unreserved pine logs from your bag.") : key === "west" ? w("К посту: ", "Inbound by train: ") + s.westInbound + w(" · К лесопилке: ", " · Mill freight in transit: ") + s.millTrain : key === "east" ? w("Ручная выдача: ", "Manual pickup: ") + s.east + w(" · В очереди в цех: ", " · Mill queue: ") + s.millQueue : w("На приёмке: ", "At intake: ") + (this.g.pads.get("saw_in")?.stock.length ?? 0) + " / " + (this.g.pads.get("saw_in")?.cap ?? 0) : w("Откроется после строительства.", "Unlocks after construction.");
    key === "mill" && s.millQueue && s.millRoom === 0 && (detail += w(" · Ждём места", " · Waiting for room"));
    let box = this.el.querySelector(".ll-route-info169");
    box.textContent !== detail && (box.textContent = detail);
    let walk = this.el.querySelector("[data-route-walk]");
    walk.hidden = !this.walkable();
    let label = key === "warehouse" ? w("По тропе к складу", "Walk to warehouse") : w("По тропе к посту", "Walk to west terminal");
    walk.textContent !== label && (walk.textContent = label), this.el.querySelector("[data-route-pin]").disabled = !open, campFirstPaint170(this);
  }
}, CAMP_FIRST_REWARD170 = 60;
function campFirstBlank170(mode = "off") {
  return { mode, train: -1, ride: 0, queue: 0, fed: mode === "done" || mode === "paid" ? 4 : 0 };
}
function campFirstRestore170(raw, s) {
  let mode = raw?.mode;
  if (mode === "paid") return campFirstBlank170("paid");
  if (mode === "done" && raw.fed === 4) return campFirstBlank170("done");
  if (mode === "cart" && s.cart.phase === "out") return campFirstBlank170("cart");
  if (mode === "west" && s.depot.west >= 4) return campFirstBlank170("west");
  if (mode === "haul") {
    let { train, ride, queue, fed } = raw, l = s.load[train];
    if ([0, 1].includes(train) && [ride, queue, fed].every((n) => Number.isInteger(n) && n >= 0 && n <= 4) && ride + queue + fed === 4 && fed < 4 && s.mill.queue >= queue && (!ride || l?.dest === "east" && l.mill && l.qty >= ride)) return { mode, train, ride, queue, fed };
  }
  return campFirstBlank170(["ready", "cart", "west", "haul", "done"].includes(mode) ? "ready" : "off");
}
function campFirstEnable170(g) {
  return campLinkEnabled151(g) && campCartEnabled167(g) && g.isBuilt("sawmill");
}
function campFirstAccept170(g) {
  if (!campFirstEnable170(g)) return !1;
  let s = campLinkData151(g);
  return s.firstOrder.mode !== "off" ? !1 : (s.firstOrder = campFirstBlank170("ready"), g.estateCommitted = !0, !0);
}
function campFirstCart170(s, next) {
  let q = s.firstOrder;
  q?.mode === (next === "cart" ? "ready" : "cart") && (q.mode = next);
}
function campFirstForward170(s, i) {
  s.firstOrder?.mode === "west" && (s.firstOrder = { mode: "haul", train: i, ride: 4, queue: 0, fed: 0 });
}
function campFirstArrival170(s, i, side, c, n) {
  let q = s.firstOrder;
  if (q?.mode !== "haul" || q.train !== i || side !== "east" || !c.mill || n <= 0) return;
  let count = Math.min(q.ride, n);
  q.ride -= count, q.queue += count;
}
function campFirstFeed170(s) {
  let q = s.firstOrder;
  q?.mode !== "haul" || !q.queue || (q.queue--, ++q.fed === 4 && (s.firstOrder = campFirstBlank170("done")));
}
function campFirstUnmark170(s, where) {
  let q = s.firstOrder;
  q && (where === "west" && q.mode === "west" && s.depot.west < 4 || where === "queue" && q.mode === "haul" && q.queue > 0) && (s.firstOrder = campFirstBlank170("ready"));
}
function campFirstPay170(g) {
  let s = campLinkData151(g);
  return s.firstOrder.mode !== "done" || s.firstOrder.fed !== 4 ? !1 : (s.firstOrder = campFirstBlank170("paid"), g.coins += CAMP_FIRST_REWARD170, g.stats.earned += CAMP_FIRST_REWARD170, g.estateCommitted = !0, !0);
}
function campFirstCard170(map) {
  let w = estateWords;
  return `<section class="ll-first170"><div class="ll-first-title170">${campEstateIcon46("log")}<div><b>${w("Первый грузовой рейс", "First freight run")}</b><span>${w("Награда", "Reward")} · ${CAMP_FIRST_REWARD170}</span></div></div>
 <div class="ll-first-steps170" aria-label="${w("Этапы доставки", "Delivery stages")}">
 <span>${w("Тележка", "Cart")}</span><span>${w("Поезд", "Train")}</span><span>${w("Приёмка", "Intake")}</span></div>
 <p data-first-status role="status"></p><button type="button" data-first-action hidden></button></section>`;
}
function campFirstPaint170(map) {
  let g = map.g, s = campLinkData151(g), q = s.firstOrder, c = map.el.querySelector(".ll-first170"), w = estateWords;
  if (!c) return;
  let it2 = q.mode, step = it2 === "off" || it2 === "ready" || it2 === "cart" ? 0 : it2 === "west" || it2 === "haul" && q.ride ? 1 : it2 === "haul" ? 2 : 3;
  c.querySelectorAll(".ll-first-steps170 span").forEach((a, i) => {
    a.dataset.stage = i < step ? "complete" : i === step ? "current" : "next";
  });
  let info = "", action = "", label = "", blocked = !1, atWarehouse = it2 === "ready" && campCartNear167(g), atWest = it2 === "west" && campLinkStation151(g) === "west";
  if (it2 === "off")
    campFirstEnable170(g) ? (info = w("Доставь 4 бревна со склада на лесопилку.", "Deliver 4 logs from the warehouse to the sawmill."), action = "accept", label = w("Взять задание", "Accept job")) : info = w("Нужны грузовой склад и лесопилка.", "Requires the freight warehouse and sawmill.");
  else if (it2 === "ready")
    info = w("У склада загрузи 4 свободных сосновых бревна.", "Load 4 unreserved pine logs at the warehouse."), atWarehouse && (action = "load", label = w("Загрузить тележку", "Load handcart"), blocked = s.cart.phase !== "idle" || campLinkSpare151(g) < 4 || campLinkDepotUsed161(s, "west") + 4 > CAMP_LINK_DEPOT_151, s.cart.phase !== "idle" ? info = w("Дождись возвращения тележки.", "Wait for the cart to return.") : campLinkDepotUsed161(s, "west") + 4 > CAMP_LINK_DEPOT_151 && (info = w("На западном посту нет места.", "No room at the west terminal.")));
  else if (it2 === "cart") info = w("Тележка везёт груз на западный пост.", "The cart is hauling to the west terminal.");
  else if (it2 === "west") {
    if (info = w("Отправь штабель с западного поста на лесопилку.", "Forward the west terminal stack to the sawmill."), atWest) {
      action = "forward", label = w("Отправить поездом", "Send by train");
      let i = campLinkIdleTrain151(s, "west");
      blocked = i === void 0 || !!s.load[i] || campLinkDepotUsed161(s, "east") + 4 > CAMP_LINK_DEPOT_151, i === void 0 || s.load[i] ? info = w("Дождись свободного состава у платформы.", "Wait for an empty train at the platform.") : blocked && (info = w("На восточном посту нет места.", "No room at the east terminal."));
    }
  } else it2 === "haul" ? info = q.ride ? w("Состав везёт заказ на восточный пост.", "The train is hauling your order to the east terminal.") : w("Лесопилка приняла ", "Sawmill received ") + q.fed + "/4" + (campLinkMillRoom161(g) === 0 ? w(" · ждём места", " · waiting for room") : "") : it2 === "done" ? (info = w("Все 4 бревна на приёмке.", "All 4 logs reached the sawmill."), action = "pay", label = w("Забрать 60 монет", "Claim 60 coins")) : info = w("Рейс закрыт · награда получена.", "Freight complete · reward collected.");
  let status = c.querySelector("[data-first-status]"), button = c.querySelector("[data-first-action]");
  status.textContent !== info && (status.textContent = info), button.textContent !== label && (button.textContent = label), button.dataset.firstAction !== action && (button.dataset.firstAction = action), button.hidden = !action, button.disabled = blocked, c.dataset.complete = it2 === "done" || it2 === "paid" ? "1" : "0";
}
function campFirstClick170(map, action) {
  let g = map.g, q = campLinkData151(g).firstOrder;
  (action === "accept" ? campFirstAccept170(g) : action === "load" && q.mode === "ready" ? campCartStart167(g) : action === "forward" && q.mode === "west" ? campCartForward167(g, "west") : action === "pay" ? campFirstPay170(g) : !1) && map.save(), map.paint();
}
var CAMP_RAIL_FENCE_RADIUS171 = 1.68, campRailFenceSampleCache171 = /* @__PURE__ */ new Map();
function campCedarTrackZ171(x) {
  let smooth = (n) => (n = Math.max(0, Math.min(1, n)), n * n * (3 - 2 * n));
  return -29.4 - 3.42 * smooth((-x - 64) / 9) + 0.56 * smooth((x + 55) / 7);
}
function campRailFenceFlags171(g) {
  let cedar = RailLogic.visual(g), north = !!g.forestLine38?.rail && g.isBuilt("gate_oak");
  return (cedar ? 1 : 0) | (north ? 2 : 0) | (north && cedar?.stage >= 1 ? 4 : 0) | (cedar && FactoryLogic.visual(g)?.stage > 0 ? 8 : 0);
}
function campRailFenceSamples171(flags) {
  if (campRailFenceSampleCache171.has(flags)) return campRailFenceSampleCache171.get(flags);
  let tracks = [], add = (kind, from, to2, fn2) => {
    let n = Math.max(1, Math.ceil(Math.abs(to2 - from) / 0.2)), samples = Array.from({ length: n + 1 }, (_, i) => fn2(from + (to2 - from) * i / n)), xs2 = samples.map((p) => p.x), zs2 = samples.map((p) => p.z);
    tracks.push({ kind, samples, x0: Math.min(...xs2), x1: Math.max(...xs2), z0: Math.min(...zs2), z1: Math.max(...zs2) });
  };
  if (flags & 1 && add("cedar", -48.5, flags & 8 ? -90.88 : -79.7, (x) => ({ x, z: campCedarTrackZ171(x) })), flags & 2) {
    add("north", 0, campNorthTrack38.end, campNorthAt38);
    let { start, end, split, merge } = campRailServiceBounds150;
    add("service", start - 3, end + 3, (d) => campRailServiceCenter177(d, 0)), add("service-siding", split + 0.25, merge - 0.25, (d) => campRailServiceCenter177(d, 1));
  }
  return flags & 4 && (add("link", 0, campLinkPath151().at(-1).distance, (d) => campLinkPoint151(d, 0)), add("link-siding", 22, 50, (d) => campLinkPoint151(d, 1))), campRailFenceSampleCache171.set(flags, tracks), tracks;
}
function campRailFenceRuns171(p, runs, tracks) {
  if (!tracks.length || !runs.length) return runs;
  let R = CAMP_RAIL_FENCE_RADIUS171, cuts = [];
  for (let t of tracks) {
    let lo2 = p.vertical ? t.x0 : t.z0, hi2 = p.vertical ? t.x1 : t.z1, v02 = p.vertical ? t.z0 : t.x0, v12 = p.vertical ? t.z1 : t.x1;
    if (!(p.line < lo2 - R || p.line > hi2 + R || p.to < v02 - R || p.from > v12 + R))
      for (let a of t.samples) {
        let d = (p.vertical ? a.x : a.z) - p.line, u = p.vertical ? a.z : a.x;
        if (Math.abs(d) >= R || u < p.from - R || u > p.to + R) continue;
        let r = Math.sqrt(R * R - d * d);
        cuts.push([u - r, u + r]);
      }
  }
  if (!cuts.length) return runs;
  cuts.sort((a, b) => a[0] - b[0]);
  let merged = [];
  for (let c of cuts) {
    let last = merged.at(-1);
    last && last[1] + 0.06 >= c[0] ? last[1] = Math.max(last[1], c[1]) : merged.push(c);
  }
  return runs.flatMap(([a, b]) => {
    let out = [], start = a;
    for (let [lo2, hi2] of merged)
      hi2 <= start || lo2 >= b || (lo2 - start > 0.28 && out.push([start, lo2]), start = Math.max(start, hi2));
    return b - start > 0.28 && out.push([start, b]), out;
  });
}
function campDecorOutsideWay185(p) {
  if (p.x < -58 || p.x > 9 || p.z < -49 || p.z > -8) return !0;
  let gap = 1.02 + Math.min(0.4, (p.s ?? 1) * 0.29), r22 = gap * gap;
  for (let t of campRailFenceSamples171(6))
    if (!(p.x < t.x0 - gap || p.x > t.x1 + gap || p.z < t.z0 - gap || p.z > t.z1 + gap) && t.samples.some((a) => (a.x - p.x) ** 2 + (a.z - p.z) ** 2 < r22))
      return !1;
  return !0;
}
function campFenceDistance171(x, z, tracks) {
  let best = 1 / 0, kind = null;
  for (let t of tracks)
    if (!(x < t.x0 - best || x > t.x1 + best || z < t.z0 - best || z > t.z1 + best))
      for (let i = 1; i < t.samples.length; i++) {
        let a = t.samples[i - 1], b = t.samples[i], dx2 = b.x - a.x, dz = b.z - a.z, v = Math.max(0, Math.min(1, ((x - a.x) * dx2 + (z - a.z) * dz) / (dx2 * dx2 + dz * dz || 1))), d = Math.hypot(x - a.x - v * dx2, z - a.z - v * dz);
        d < best && (best = d, kind = t.kind);
      }
  return { m: best, kind };
}
var campRoadSurfaceMaterial173;
function campRoadSurface173(mesh) {
  if (!campRoadSurfaceMaterial173) {
    let mat = campRoadSurfaceMaterial173 = new _s({ vertexColors: !0, side: oi });
    mat.customProgramCacheKey = () => "forest-gravel-world-173", mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 campRoadXY173;`).replace("#include <begin_vertex>", `#include <begin_vertex>
campRoadXY173=(modelMatrix*vec4(transformed,1.0)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
    varying vec2 campRoadXY173;
    float rdHash173(vec2 p){p=fract(p*vec2(.1031,.1099));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
    float rdNoise173(vec2 p){
     vec2 i=floor(p), f=fract(p);f=f*f*(3.0-2.0*f);
     return mix(mix(rdHash173(i),rdHash173(i+vec2(1,0)),f.x),mix(rdHash173(i+vec2(0,1)),rdHash173(i+vec2(1,1)),f.x),f.y);
    }`).replace("#include <color_fragment>", `#include <color_fragment>
    vec2 rd=campRoadXY173;
    float macro=rdNoise173(rd*1.9);
    vec2 cells=rd*12.0;float aa=max(fwidth(cells.x),fwidth(cells.y));
    float detail=1.0-smoothstep(.28,.78,aa);
    vec2 cell=floor(cells);
    float rnd=rdHash173(cell+vec2(13.0,22.0)), jig=rdHash173(cell+vec2(2.0,5.0));
    vec2 center=.17+.66*vec2(jig,rdHash173(cell+vec2(7.0,19.0))), v=(fract(cells)-center)*vec2(.80+rnd*.44,.67+jig*.65);
    float rad=.10+rnd*.115, r=length(v);
    float stone=(1.0-smoothstep(rad-max(.03,aa*.40),rad+max(.04,aa*.40),r))*smoothstep(.48,.79,rnd)*detail;
    float lit=clamp(.55-v.x*.65-v.y*.95,.24,.82);
    diffuseColor.rgb*=.91+macro*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*(.80+lit*.61)+vec3(.024,.018,.012),stone*.61);
   `);
    };
  }
  let old = mesh.material;
  return mesh.material = campRoadSurfaceMaterial173, old?.dispose(), mesh.castShadow = !1, mesh.userData.roadSurface173 = !0, mesh;
}
function campRoadRibbon173(b, poly, width, y, style = "foot", smooth = !1) {
  let start = poly[0], end = poly.at(-1), rounded = [start];
  for (let i = 1; i < poly.length - 1; i++) {
    if (smooth) {
      rounded.push(poly[i]);
      continue;
    }
    let p = poly[i], a = poly[i - 1], c = poly[i + 1], cut = 0.16;
    rounded.push(
      [p[0] + (a[0] - p[0]) * cut, p[1] + (a[1] - p[1]) * cut],
      [p[0] + (c[0] - p[0]) * cut, p[1] + (c[1] - p[1]) * cut]
    );
  }
  rounded.push(end);
  let rows = [{ p: start, d: 0 }], dist = 0;
  for (let i = 1; i < rounded.length; i++) {
    let a = rounded[i - 1], c = rounded[i], dx2 = c[0] - a[0], dz = c[1] - a[1], len = Math.hypot(dx2, dz);
    if (len < 2e-3) continue;
    let n = Math.ceil(len / 0.31);
    for (let k = 1; k <= n; k++) rows.push({ p: [a[0] + dx2 * k / n, a[1] + dz * k / n], d: dist + len * k / n });
    dist += len;
  }
  let dirt = new lt(style === "ballast" ? "#969487" : "#b5a284"), mid = new lt(style === "wagon" ? "#b9a785" : "#b7a788"), edge = new lt("#8d9b68"), shoulder = new lt(style === "ballast" ? "#999080" : "#a39a75"), tmp = new lt(), columns = [-1, -0.82, -0.64, -0.48, -0.34, -0.23, 0, 0.23, 0.34, 0.48, 0.64, 0.82, 1];
  for (let i = 0; i < rows.length; i++) {
    let r = rows[i], a = rows[Math.max(0, i - 1)].p, c = rows[Math.min(rows.length - 1, i + 1)].p, dx2 = c[0] - a[0], dz = c[1] - a[1], len = Math.hypot(dx2, dz) || 1;
    r.n = [-dz / len, dx2 / len], r.w = width * (0.96 + 0.047 * Math.sin(r.d * 1.31) + 0.032 * Math.cos(r.d * 3.52)), r.cs = columns.map((f, j) => {
      let s = Math.abs(f) + 0.027 * Math.sin(r.d * 0.95 + j * 0.6), v = 0.97 + 0.023 * Math.sin(r.d * 1.13) + 0.019 * Math.sin(r.d * 2.18 + j), c3 = s > 0.83 ? tmp.copy(shoulder).lerp(edge, Math.min(1, (s - 0.83) / 0.17)) : s > 0.64 ? tmp.copy(dirt).lerp(shoulder, (s - 0.64) / 0.19) : tmp.copy(mid).lerp(dirt, style === "wagon" && Math.abs(s - 0.37) < 0.16 ? 0.85 : 0.31);
      return c3.multiplyScalar(v * (style === "wagon" && Math.abs(s - 0.37) < 0.12 ? 0.9 : 1)), [c3.r, c3.g, c3.b];
    }), r.v = columns.map((f) => {
      let w = f * r.w * (1 + 0.026 * Math.sin(r.d * 6.7 + f * 4));
      return [r.p[0] + r.n[0] * w, y - 0.016 * Math.pow(Math.abs(f), 1.8), r.p[1] + r.n[1] * w];
    });
  }
  let push = (r, j) => {
    b.ps.push(...r.v[j]), b.cs.push(...r.cs[j]);
  };
  for (let row = 1; row < rows.length; row++) for (let j = 0; j < columns.length - 1; j++) {
    let a = rows[row - 1], c = rows[row];
    push(a, j), push(c, j), push(c, j + 1), push(a, j), push(c, j + 1), push(a, j + 1);
  }
  return rows;
}
var CAMP_FLOOR_CAP175 = 7, CAMP_FLOOR_RADIUS175 = 13.8, CAMP_FLOOR_SPURS175 = [
  { id: "verge-west", x: -39.24, z: -33.95, kind: "oak" },
  { id: "verge-east", x: -8.12, z: -24.96, kind: "oak" },
  { id: "verge-joint", x: -13.52, z: -21.92, kind: "oak" }
];
function campFloorLine175(x, z, points) {
  let best = 1 / 0;
  for (let i = 1; i < points.length; i++) {
    let a = points[i - 1], b = points[i], dx2 = b[0] - a[0], dz = b[1] - a[1], p = Math.max(0, Math.min(1, ((x - a[0]) * dx2 + (z - a[1]) * dz) / (dx2 * dx2 + dz * dz || 1))), d = (x - a[0] - dx2 * p) ** 2 + (z - a[1] - dz * p) ** 2;
    d < best && (best = d);
  }
  return Math.sqrt(best);
}
function campFloorSeed175(id2) {
  let n = 2166136261;
  for (let c of String(id2))
    n ^= c.charCodeAt(0), n = Math.imul(n, 16777619);
  return () => (n = Math.imul(n, 1664525) + 1013904223 | 0, (n >>> 0) / 4294967296);
}
function campFloorRoads175(g) {
  let paths = gt.paths.map(([x, z, xx2, zz]) => ({ r: 1.43, p: [[x, z], [xx2, zz]] }));
  if (!campLinkEnabled151(g)) return paths;
  paths.push({ r: 1.15, p: [[-41.6184, -27.3128], ...CAMP_WEST_WALK166] }, { r: 1, p: campEastApproach172().world });
  let traverse = [-4.6, 4.6].map((x) => {
    let p = campCrossWorld164(x, 0);
    return [p.x, p.z];
  });
  paths.push({ r: 1.26, p: traverse });
  let around = [[-2.7, 0.58], [-2.64, 2.4]].map(([x, z]) => {
    let p = campCrossWorld164(x, z);
    return [p.x, p.z];
  });
  return paths.push({ r: 0.99, p: around }), paths;
}
function campFloorMask175(g) {
  let hero = g.world.hero, obstacles = g.world.obstacles.filter((o) => Math.abs(o.x - hero.x) < 21 && Math.abs(o.z - hero.z) < 21), paths = campFloorRoads175(g), rails = campRailFenceSamples171(campRailFenceFlags171(g)), pads = [...g.pads.values()].filter((p) => p.built).map((p) => p.spot), pens = (g.pastures?.pens || []).map((p) => Meadow.bounds(p)), fences = meadowFenceCache(g.world).borders;
  return (x, z, r = 0) => {
    if (!g.world.inAreas(x, z) || !g.world.inAreas(x + r, z) || !g.world.inAreas(x - r, z) || !g.world.inAreas(x, z + r) || !g.world.inAreas(x, z - r) || obstacles.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + 0.14 + r) ** 2) || pads.some((p) => Math.abs(p.x - x) < (p.hw || 0.9) + r + 0.34 && Math.abs(p.z - z) < (p.hd || 0.9) + r + 0.34) || pens.some((p) => x > p.x0 - r - 0.2 && x < p.x1 + r + 0.2 && z > p.z0 - r - 0.2 && z < p.z1 + r + 0.2) || fences.some((f) => {
      let a = f.vertical ? z : x, b = f.vertical ? x : z;
      return Math.hypot(b - f.line, a - Math.max(f.from, Math.min(f.to, a))) < r + 0.26;
    }) || paths.some((p) => campFloorLine175(x, z, p.p) < p.r + r)) return !1;
    let gap = 1.5 + r;
    for (let rail of rails)
      if (!(x < rail.x0 - gap || x > rail.x1 + gap || z < rail.z0 - gap || z > rail.z1 + gap) && campFenceDistance171(x, z, [rail]).m < gap)
        return !1;
    return !0;
  };
}
function campFloorFern175(b, x, z, rng, amp) {
  let spin = rng() * 6.283;
  for (let f = 0; f < 6; f++) {
    let a = spin + f * 1.047 + rng() * 0.2, dx2 = Math.cos(a), dz = Math.sin(a), size = (0.19 + rng() * 0.17) * amp, rise = (0.16 + rng() * 0.18) * amp, at = (t, v, y = 0) => [x + dx2 * size * t - dz * v, 0.048 + rise * Math.sin(t * 1.95) + y, z + dz * size * t + dx2 * v];
    for (let k = 1; k <= 5; k++) {
      let t = 0.12 * k, spread = Math.sin(Math.PI * t) * (0.063 + rng() * 0.03) * amp;
      for (let d of [-1, 1]) {
        let mid = at(t, 0), tip = at(t + 0.15, d * spread, -0.021), head = at(t + 0.12, 0, 7e-3), lead = at(t + 0.062, d * spread * 0.43, 0.013);
        b.face(mid, lead, tip, d > 0 ? "#59743d" : "#749451"), b.face(lead, head, tip, d > 0 ? "#8da65a" : "#688345");
      }
      let a02 = at(t - 0.06, 0, 3e-3), p = at(t + 0.08, 0, 4e-3);
      b.face(a02, at(t + 0.043, 6e-3), p, "#9ba365");
    }
  }
}
function campFloorLeaf175(b, x, z, rng, pine) {
  let a = rng() * 6.283, dx2 = Math.cos(a), dz = Math.sin(a), size = 0.052 + rng() * 0.077, at = (f, w, y) => [x + size * (dx2 * f - dz * w), 0.052 + y, z + size * (dz * f + dx2 * w)], root = at(-0.47, 0, 0), mid = at(-0.09, 0, 0.019), tip = at(0.72, 0, 9e-3), palette = pine ? ["#8b744a", "#aa8952", "#aa965d"] : ["#967342", "#af884b", "#c19555", "#997844", "#b77444"], color = palette[Math.floor(rng() * palette.length)];
  for (let side of [-1, 1]) {
    let one = at(-0.2, side * (pine ? 0.1 : 0.28), 5e-3), two = at(0.22, side * (pine ? 0.08 : 0.33), 9e-3);
    b.face(root, one, mid, color, side === 1 ? 0.94 : 1.08), b.face(one, two, mid, color, side === 1 ? 1.03 : 0.86), b.face(mid, two, tip, color, side === 1 ? 1.05 : 0.91);
  }
}
function campFloorStone175(b, x, z, rng) {
  let r = 0.055 + rng() * 0.068, v = 0.025 + rng() * 0.048, a = [x - r, 0.047, z - 0.31 * r], c = [x + 0.11 * r, 0.045, z - 0.67 * r], d = [x + 0.8 * r, 0.046, z + 0.2 * r], e = [x - 0.09 * r, 0.043, z + 0.65 * r], top = [x + 0.08 * r, 0.052 + v, z - 0.1 * r];
  b.face(a, c, top, "#827d64"), b.face(c, d, top, "#979080"), b.face(d, e, top, "#6f735b"), b.face(e, a, top, "#8c826b"), rng() < 0.43 && b.face(c, top, [x + 0.65 * r, 0.06 + v * 0.32, z + 0.22 * r], "#69784c", 1.1);
}
var campFloorHumusMat175 = null;
function campFloorHumus175(rows) {
  let p = [], a = [], c = [];
  for (let v of rows) {
    let rng = campFloorSeed175(v.key), N = 13, edge = [], tint = new lt(v.tint219 || (v.pine ? "#706248" : "#6d6247"));
    for (let i = 0; i < N; i++) {
      let br2 = 2 * Math.PI * i / N, s = v.r * (0.78 + rng() * 0.33), x = v.x + s * Math.cos(br2), z = v.z + s * Math.sin(br2);
      edge.push([x, 0.037 + CAMP_TERRAIN_187.offsetAt(x, z) + campWoodlandY202(x, z), z]);
    }
    let center = [v.x, 0.038 + CAMP_TERRAIN_187.offsetAt(v.x, v.z) + campWoodlandY202(v.x, v.z), v.z];
    for (let i = 0; i < N; i++) {
      p.push(...center, ...edge[i], ...edge[(i + 1) % N]), a.push(v.a, 0, 0);
      for (let j = 0; j < 3; j++) c.push(tint.r, tint.g, tint.b);
    }
  }
  let geo = new ke();
  if (geo.setAttribute("position", new ce(p, 3)), geo.setAttribute("color", new ce(c, 3)), geo.setAttribute("cover175", new ce(a, 1)), geo.computeVertexNormals(), geo.computeBoundingSphere(), !campFloorHumusMat175) {
    let mat = campFloorHumusMat175 = new _s({ vertexColors: !0, transparent: !0, depthWrite: !1, side: oi });
    mat.customProgramCacheKey = () => "forest-humus-175", mat.onBeforeCompile = (q) => {
      q.vertexShader = q.vertexShader.replace("#include <common>", `#include <common>
attribute float cover175; varying float vCover175;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vCover175=cover175;`), q.fragmentShader = q.fragmentShader.replace("#include <common>", `#include <common>
varying float vCover175;`).replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.a*=vCover175;`);
    };
  }
  let mesh = new Ft(geo, campFloorHumusMat175);
  return mesh.name = "forest-humus175", mesh.receiveShadow = !0, mesh;
}
function campOakBanks192(view) {
  let g = view.g, h = g.world.hero;
  if (!(g.isBuilt("gate_oak") && h.x > -5 && h.x < 29 && h.z > -54 && h.z < -12)) {
    view.oakBanks192 && (view.oakBanks192.visible = !1);
    return;
  }
  if (view.oakBanks192) {
    view.oakBanks192.visible = !0;
    return;
  }
  let ids = /* @__PURE__ */ new Set(["o7", "o9", "o11", "o12", "o15", "o18", "o20"]), meshData = new CampTimberBatch(), marks = [], fernRanges = [], rails = campRailFenceSamples171(7), roads = campFloorRoads175(g), gates = meadowFenceCache(g.world).borders, obstacles = g.world.obstacles.filter((o) => o.x > 2 && o.x < 17 && o.z > -45 && o.z < -21), dry = ["#9a7340", "#ae8546", "#b2834a", "#a5924f", "#946038"], clear = (x, z, r, tree) => {
    if (x < 4.1 + r || x > 14.92 - r || z < -43.4 + r || z > -22.8 - r || !g.world.inAreas(x, z, r)) return !1;
    for (let rail of rails) {
      let d = 1.52 + r;
      if (!(x < rail.x0 - d || x > rail.x1 + d || z < rail.z0 - d || z > rail.z1 + d) && campFenceDistance171(x, z, [rail]).m < d)
        return !1;
    }
    return roads.some((p) => campFloorLine175(x, z, p.p) < p.r + r) || gates.some((f) => {
      let a = f.vertical ? z : x, b = f.vertical ? x : z;
      return Math.hypot(b - f.line, a - Math.max(f.from, Math.min(f.to, a))) < r + 0.21;
    }) ? !1 : !obstacles.some((o) => Math.hypot(o.x - tree.x, o.z - tree.z) > 0.1 && Math.hypot(o.x - x, o.z - z) < o.r + r + 0.16);
  };
  function root(points, base, colors) {
    let rings = points.map(([x, y, z, t, r], i) => {
      let a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)], dx2 = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx2, dz) || 1;
      return Array.from({ length: 7 }, (_, j) => {
        let u = j * 6.283185 / 7, w = Math.cos(u) * base * r, v = Math.sin(u);
        return [x - dz * w / l, y + v * base * r * (0.8 + 0.23 * Math.cos(i * 0.73 + j)), z + dx2 * w / l];
      });
    });
    for (let i = 1; i < rings.length; i++) for (let j = 0; j < 7; j++) {
      let k = (j + 1) % 7;
      meshData.quad(rings[i - 1][j], rings[i][j], rings[i][k], rings[i - 1][k], colors[j % colors.length], 0.85 + 0.101 * Math.sin(j + 0.35));
    }
  }
  for (let t of g.trees) {
    if (!ids.has(t.id) || !g.world.inAreas(t.x, t.z)) continue;
    let rng = campFloorSeed175("oak-base192:" + t.id), startAngle = rng() * 6.283, rootCount = 0, leafCount = 0;
    for (let arm = 0; arm < 5; arm++) {
      let a = startAngle + arm * 1.256637 + (rng() - 0.5) * 0.34, ux2 = Math.cos(a), uz = Math.sin(a), reach = 0.71 + rng() * 0.65, bend = (rng() - 0.5) * 0.5, pts = [];
      for (let k = 0; k <= 5; k++) {
        let p = k / 5, r = 0.19 + reach * p, b = bend * Math.sin(Math.PI * p) * p, x = t.x + ux2 * r - uz * b, z = t.z + uz * r + ux2 * b, y = (0.117 + 0.054 * Math.cos(arm * 0.84)) * (1 - p) ** 1.42 - 0.015 * p, broad = 1 - p * 0.93;
        if (!clear(x, z, 0.185 * broad, t)) break;
        pts.push([x, y, z, p, broad]);
      }
      if (pts.length < 4) continue;
      let tip = pts.at(-1);
      tip[1] = -0.012, tip[4] = 0.055;
      let bark = arm % 2 ? ["#624634", "#866344", "#71543b", "#553e30"] : ["#654830", "#856647", "#755338", "#69503b"];
      root(pts, 0.126 + rng() * 0.027, bark), marks.push(...pts.map((q) => [q[0], q[2], "root"])), rootCount++;
    }
    for (let i = 0; i < 25; i++) {
      let a = rng() * 6.283, r = 0.38 + Math.sqrt(rng()) * 1.62, x = t.x + r * Math.cos(a), z = t.z + r * Math.sin(a);
      if (clear(x, z, 0.155, t) && (campFloorLeaf175(meshData, x, z, rng, !1), marks.push([x, z, "leaf"]), leafCount++, i % 7 === 2 && campFloorStone175(meshData, x + 0.023, z, rng), i % 11 === 1 && clear(x, z, 0.34, t))) {
        let from = meshData.ps.length;
        campFloorFern175(meshData, x, z, rng, 0.78), fernRanges.push([from, meshData.ps.length, x, z, 0]);
      }
    }
    for (let j = 0; j < 7; j++) {
      let a = rng() * 6.283, r = 0.68 + 0.69 * rng(), x = t.x + r * Math.cos(a), z = t.z + r * Math.sin(a);
      if (!clear(x, z, 0.12, t)) continue;
      let dx2 = Math.cos(a) * 0.035, dz = Math.sin(a) * 0.035;
      meshData.face([x - dx2, 0.018, z - dz], [x + 0.025, 0.12 + rng() * 0.1, z - 0.045], [x + dx2, 0.021, z + dz], dry[j % dry.length]);
    }
    rootCount && marks.push([t.x, t.z, t.id, rootCount, leafCount]);
  }
  let rockMask = campFloorMask175(g), ledges = campGroveLedges199(meshData, "oak", [[6.5, -27.1, 0.53], [9.1, -25.85, 0.42], [11.05, -28.85, 0.57], [7.25, -32.6, 0.58], [12.15, -33.4, 0.47], [9.4, -37.65, 0.53], [12.55, -40.7, 0.6], [7.3, -41, 0.4]], (x, z, r) => clear(x, z, r, { x: 1 / 0, z: 1 / 0 }) && rockMask(x, z, r)), mesh = meshData.mesh("oak-roots-and-litter192");
  mesh.userData.groveLedges199 = ledges, mesh.castShadow = !1, campFernBrush196(mesh, meshData, fernRanges, h), mesh.userData.oakBanks192 = marks, view.stage.scene.add(mesh), view.oakBanks192 = mesh;
}
var campFernActors198 = /* @__PURE__ */ new WeakMap(), campFernMotion198 = matchMedia("(prefers-reduced-motion: reduce)");
function campFernStrike223(hero, tree) {
  campFernMotion198.matches || campFernActor198(hero).strike(tree.x, tree.z);
}
function campFernActor198(hero) {
  let state = campFernActors198.get(hero);
  if (state) return state;
  let touch = { value: new Zt(hero.x, hero.z, 0, 0) }, power = { value: 0 }, impulse = { value: new Zt(hero.x, hero.z, 1, 0) }, struck = -1 / 0, strike = (x, z) => {
    impulse.value.set(x, z, 0, 1), struck = performance.now();
  }, last = -1, lastX = hero.x, lastZ = hero.z, dx2 = 0, dz = 0;
  return state = { touch, power, update: () => {
    let now = performance.now(), x = hero.x, z = hero.z, dt = (now - last) * 1e-3;
    if (impulse.value.w > 0) {
      let age = Math.max(0, (now - struck) * 1e-3);
      impulse.value.z = age, (age > 0.86 || campFernMotion198.matches || Math.hypot(x - impulse.value.x, z - impulse.value.y) > 4.1) && (impulse.value.w = 0);
    }
    if (last >= 0 && dt >= 0 && dt < 3e-3 && !campFernMotion198.matches) return;
    let px2 = x - lastX, pz = z - lastZ;
    if (lastX = x, lastZ = z, last < 0 || dt > 0.55 || dt <= 0 || px2 * px2 + pz * pz > 1.69 || campFernMotion198.matches) {
      last = now, dx2 = 0, dz = 0, power.value = 0, touch.value.set(x, z, 0, 0);
      return;
    }
    last = now;
    let step = Math.hypot(px2, pz), speed = step / Math.max(8e-3, dt), v = touch.value, moving = step > 5e-4 && speed > 0.1, frame = Math.min(dt, 0.12), follow = 1 - Math.exp(-frame * 20);
    v.x += (x - v.x) * follow, v.y += (z - v.y) * follow, moving && (dx2 += (px2 / step - dx2) * follow, dz += (pz / step - dz) * follow), v.z = dx2, v.w = dz;
    let goal = moving ? Math.min(1, speed / 2.1) : 0;
    power.value += (goal - power.value) * (1 - Math.exp(-frame * (moving ? 20 : 4.8))), power.value < 2e-3 && (power.value = 0);
  }, impulse, strike }, campFernActors198.set(hero, state), state;
}
function campFernBrush196(mesh, b, ranges, hero) {
  if (!ranges.length) return;
  let attr = new Float32Array(b.ps.length), geo = mesh.geometry;
  for (let [from, to2, x, z, base = 0] of ranges) for (let i = from; i < to2; i += 3) {
    let weight = Math.min(1, Math.max(0, (b.ps[i + 1] - base - 0.075) / 0.25));
    weight > 0 && (attr[i] = x, attr[i + 1] = z, attr[i + 2] = weight * weight);
  }
  geo.setAttribute("fernBrush196", new ce(attr, 3)), geo.boundingSphere.radius += 0.33;
  let material = mesh.material, state = campFernActor198(hero), { touch, power, update, impulse } = state;
  material.customProgramCacheKey = () => "forest-frond-touch-and-strike223", material.onBeforeCompile = (q) => {
    q.uniforms.fernTouch196 = touch, q.uniforms.fernPower196 = power, q.uniforms.fernStrike223 = impulse, q.uniforms.fernWind198 = ju, q.uniforms.fernZone198 = campCanopyZone173, q.vertexShader = q.vertexShader.replace("#include <common>", `#include <common>
attribute vec3 fernBrush196;
uniform vec4 fernTouch196;
uniform float fernPower196;
uniform vec4 fernStrike223;
uniform float fernWind198;
uniform vec3 fernZone198;`).replace("#include <begin_vertex>", `#include <begin_vertex>
if(fernBrush196.z>0.0){
 vec2 crown=fernBrush196.xy-fernZone198.xy;
 float nearWind=fernZone198.z*(1.0-smoothstep(22.0,110.0,dot(crown,crown)));
 float phase=fernWind198*1.8+fernBrush196.x*.43+fernBrush196.y*.29;
 transformed.xz+=vec2(sin(phase),cos(phase*.81))*nearWind*fernBrush196.z*.026;
 if(fernPower196>0.002){
  vec2 away=fernBrush196.xy-fernTouch196.xy;
  float d=dot(away,away);
  if(d<0.81){
   vec2 direction=away*inversesqrt(max(d,0.0225));
   float bend=fernBrush196.z*fernPower196*(1.0-smoothstep(0.05,0.81,d));
   transformed.xz+=(0.12*direction+0.075*fernTouch196.zw)*bend;
   transformed.y-=0.103*bend;
  }
 }
 if(fernStrike223.w>0.){
  vec2 delta223=fernBrush196.xy-fernStrike223.xy;
  float ring223=dot(delta223,delta223);
  if(ring223<5.29){
   float range223=sqrt(ring223);
   float t223=fernStrike223.z-range223*.102;
   if(t223>0.0&&t223<.62){
    float envelope223=smoothstep(0.,.06,t223)*(1.-smoothstep(.23,.62,t223));
    float spring223=cos(t223*10.8);
    float impulse223=fernBrush196.z*fernStrike223.w*envelope223*(1.-smoothstep(.42,2.3,range223));
    transformed.xz+=delta223*inversesqrt(max(ring223,.081))*spring223*impulse223*.29;
    transformed.y-=max(spring223,0.)*impulse223*.16;
   }
  }
 }
}`);
  }, mesh.onBeforeRender = update, material.userData.fernBrush196 = { touch, power, impulse, count: ranges.length };
}
function campSpruceDamp193(view) {
  let g = view.g, h = g.world.hero;
  if (!(g.isBuilt("gate_spruce") && h.x < -12 && h.x > -50 && h.z > -11 && h.z < 20)) {
    view.spruceDamp193 && (view.spruceDamp193.visible = !1);
    return;
  }
  if (view.spruceDamp193) {
    view.spruceDamp193.visible = !0;
    return;
  }
  let ids = /* @__PURE__ */ new Set(["s6", "s8", "s9", "s15", "s17", "s20", "s21"]), b = new CampTimberBatch(), details = [], fernRanges = [], roads = campFloorRoads175(g), rail = campRailFenceSamples171(7), fences = meadowFenceCache(g.world).borders, solid = g.world.obstacles.filter((q) => q.x < -15 && q.x > -44 && q.z > -5 && q.z < 15), pads = [...g.pads.values()].filter((p) => p.built).map((p) => p.spot), clear = (x, z, r) => {
    if (x < -41 + r || x > -17 - r || z < -2.3 + r || z > 12.75 - r || !g.world.inAreas(x, z, r) || roads.some((p) => campFloorLine175(x, z, p.p) < p.r + r) || solid.some((q) => Math.hypot(q.x - x, q.z - z) < q.r + r + 0.14) || pads.some((p) => Math.abs(p.x - x) < (p.hw || 0.9) + r + 0.3 && Math.abs(p.z - z) < (p.hd || 0.9) + r + 0.3) || fences.some((f) => {
      let a = f.vertical ? z : x, c = f.vertical ? x : z;
      return Math.hypot(c - f.line, a - Math.max(f.from, Math.min(f.to, a))) < r + 0.22;
    })) return !1;
    let gap = 1.59 + r;
    return !rail.some((t) => x > t.x0 - gap && x < t.x1 + gap && z > t.z0 - gap && z < t.z1 + gap && campFenceDistance171(x, z, [t]).m < gap);
  };
  function moss(x, z, r, rng) {
    let col = ["#6a8558", "#7e965e", "#517553", "#8aa169"], s = r * (0.17 + rng() * 0.14), ori = rng() * 6.28, center = [x + 0.16 * r, 0.035 + s, z - 0.04 * r], mid = [], edge = [];
    for (let i = 0; i < 8; i++) {
      let a = ori + i * 6.283 / 8, v = 0.71 + rng() * 0.29, dx2 = Math.cos(a) * r * v, dz = Math.sin(a) * r * v;
      edge.push([x + dx2, 0.025, z + dz]), mid.push([x + dx2 * 0.62, 0.041 + s * (0.3 + rng() * 0.35), z + dz * 0.62]);
    }
    for (let i = 0; i < 8; i++) {
      let j = (i + 1) % 8;
      b.face(center, mid[j], mid[i], col[i % 4], 0.9 + rng() * 0.21), b.quad(mid[i], mid[j], edge[j], edge[i], col[(i + 2) % 4], 0.72 + rng() * 0.16);
    }
  }
  function branch(x, z, a, l, r, rng, host) {
    let dx2 = Math.cos(a), dz = Math.sin(a), p = (t, y, w = 0) => [x + dx2 * l * t - dz * w, y, z + dz * l * t + dx2 * w];
    for (let i = 0; i <= 5; i++) {
      let q3 = p(i / 5, 0.06);
      if (!clear(q3[0], q3[2], r + 0.11) || Math.hypot(q3[0] - host.x, q3[2] - host.z) < 0.6) return !1;
    }
    let A = p(0, 0.038 + r), M = p(0.47, 0.072 + r, -0.065), B3 = p(1, 0.038 + r * 0.65);
    campCookRod35(b, A, M, r * 0.92, r * 0.8, "#605244", 7), campCookRod35(b, M, B3, r * 0.8, r * 0.48, "#594c3f", 7);
    let q = p(0.77, 0.045 + r, 0.1), tip = p(0.87, 0.075 + r, 0.27);
    clear(tip[0], tip[2], 0.07) && campCookRod35(b, q, tip, r * 0.39, r * 0.15, "#63564a", 5);
    for (let i = 0; i < 5; i++) {
      let t = 0.13 + i * 0.153, y = 0.053 + r * (0.45 + 0.34 * rng()), m = p(t, y, -0.035 + 0.08 * rng()), d = 0.035 + 0.052 * rng();
      b.face(
        [m[0] - d, m[1], m[2]],
        [m[0] + d * 0.82, m[1] + 0.022, m[2] + 0.04],
        [m[0] + 0.016, m[1] + 0.014, m[2] - 0.077],
        i % 2 ? "#6d8658" : "#819769"
      );
    }
    return details.push(["wood", x, z, l]), !0;
  }
  for (let t of g.trees) {
    if (!ids.has(t.id) || !g.world.inAreas(t.x, t.z)) continue;
    let rng = campFloorSeed175("damp spruce / " + t.id);
    for (let j = 0; j < 12; j++) {
      let a = j * 2.399 + rng() * 0.32, d = 0.77 + rng() * 1.11, x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d;
      if (clear(x, z, 0.17)) {
        if (campFloorLeaf175(b, x, z, rng, !0), j % 4 === 1 && clear(x, z, 0.34)) {
          let from = b.ps.length;
          campFloorFern175(b, x, z, rng, 0.83 + rng() * 0.22), details.push(["fern", x, z]), fernRanges.push([from, b.ps.length, x, z]);
        }
        if (j % 3 === 0) {
          let r = 0.105 + rng() * 0.115;
          clear(x, z, r) && (moss(x, z, r, rng), details.push(["moss", x, z, r]));
        }
      }
    }
    for (let j = 0; j < 5; j++) {
      let a = rng() * 6.283, r = 0.98 + rng() * 0.55, x = t.x + Math.cos(a) * r, z = t.z + Math.sin(a) * r;
      if (branch(x, z, a + (rng() - 0.5) * 1.46, 0.65 + rng() * 0.71, 0.06 + rng() * 0.04, rng, t)) break;
    }
  }
  let rockMask = campFloorMask175(g), ledges = campGroveLedges199(b, "spruce", [[-23.3, -1.55, 0.5], [-24.4, 2.1, 0.58], [-27.2, 3.55, 0.53], [-30.9, 6.6, 0.52], [-35.4, 3.25, 0.57], [-37.9, 7.6, 0.61], [-28, 10.1, 0.5], [-21.7, 7.7, 0.54]], (x, z, r) => clear(x, z, r) && rockMask(x, z, r)), mesh = b.mesh("spruce-damp-floor193");
  mesh.userData.groveLedges199 = ledges, mesh.castShadow = !1, campFernBrush196(mesh, b, fernRanges, h);
  let verts = mesh.geometry.attributes.position;
  for (let i = 0; i < verts.count; i++) verts.setY(i, verts.getY(i) + campSpruceY201(verts.getX(i), verts.getZ(i)));
  verts.needsUpdate = !0, mesh.geometry.computeVertexNormals(), mesh.geometry.computeBoundingSphere(), mesh.geometry.boundingSphere.radius += 0.33, mesh.userData.spruceDamp193 = details, view.spruceDamp193 = mesh, view.stage.scene.add(mesh);
}
var CAMP_FLOOR_BIOMES219 = {
  birch: { leaf: ["#71904c", "#87a458", "#99ae66"], stalk: "#7a8451", soil: "#76634c", h: [0.31, 0.48] },
  oak: { leaf: ["#52753e", "#648746", "#7e9d52"], stalk: "#746447", soil: "#685f40", h: [0.41, 0.64] },
  spruce: { leaf: ["#43624a", "#557b50", "#73915a"], stalk: "#61664d", soil: "#4d6047", h: [0.25, 0.4] },
  pine: { leaf: ["#657f4f", "#80a068", "#91a875"], stalk: "#717d54", soil: "#68704a", h: [0.26, 0.41] }
};
function campFloorBiome219(t) {
  return t.kind === "birch" || t.zone === "birch" ? "birch" : t.kind === "oak" || t.zone === "oak" ? "oak" : t.kind === "spruce" || t.zone === "spruce" ? "spruce" : "pine";
}
function campFloorFan219(b, x, z, rng, p, kind) {
  let turn = rng() * 6.283185, palette = p.leaf, wet = kind === "spruce";
  for (let i = 0; i < 8; i++) {
    let a = turn + i * 2.39996, dx2 = Math.cos(a), dz = Math.sin(a), h = p.h[0] + rng() * (p.h[1] - p.h[0]), l = 0.105 + 0.175 * rng(), w = 0.012 + 0.023 * rng(), lean = (rng() - 0.5) * 0.09, c02 = 0.025 + rng() * 0.03, r = w * (0.7 + 0.3 * rng()), at = (t, side) => [x + dx2 * (l * t * t + c02) - dz * (w * side + lean * t), 0.035 + h * (t - 0.25 * t * t * t), z + dz * (l * t * t + c02) + dx2 * (w * side + lean * t)], low = at(0, -0.42), high = at(0, 0.42);
    for (let t of [0.24, 0.5, 0.74]) {
      let v = Math.pow(Math.sin(Math.PI * t), 0.75) * (wet ? 1 : 0.78) + 0.13, left = at(t, -v), right = at(t, v);
      b.face(low, left, high, palette[i % 3], 0.84 + t * 0.26), b.face(left, right, high, palette[(i + 1) % 3], 0.9 + t * 0.19), low = left, high = right;
    }
    b.face(low, at(1, 0), high, palette[(i + 1) % 3], 1.12);
  }
}
function campFloorSapling219(b, x, z, rng, p, kind) {
  let spin = rng() * 6.283, h = p.h[0] + (p.h[1] - p.h[0]) * rng(), damp = kind === "oak";
  for (let stem = 0; stem < 4; stem++) {
    let a = spin + stem * 1.571 + (rng() - 0.5) * 0.44, dx2 = Math.cos(a), dz = Math.sin(a), root = 0.035 + rng() * 0.023, run = 0.1 + rng() * 0.09, k = (0.69 + rng() * 0.33) * h, stemAt = (t) => [x + dx2 * (root + run * t), 0.034 + k * t, z + dz * (root + run * t)];
    campCookRod35(b, stemAt(0), stemAt(1), 0.012, 2e-3, p.stalk, 3);
    for (let knot = 0; knot < 6; knot++) {
      let t = 0.28 + knot * 0.123, base = stemAt(t), a22 = a + (knot % 2 ? 1 : -1) * (0.78 + rng() * 0.39), vx2 = Math.cos(a22), vz = Math.sin(a22), l = (0.11 + rng() * 0.069) * (1 - 0.4 * t), w = l * (damp ? 0.47 : 0.3), rise = l * (0.2 + 0.27 * rng()), q = (a3, r, y = 0) => [base[0] + vx2 * l * a3 - vz * w * r, base[1] + rise * a3 + y, base[2] + vz * l * a3 + vx2 * w * r], center = q(0.53, 0, 0.012), side = q(0.49, -1), other = q(0.51, 1), tip = q(1, 0, -7e-3);
      b.face(q(0, 0), side, center, p.leaf[0]), b.face(side, tip, center, p.leaf[1]), b.face(q(0, 0), center, other, p.leaf[1]), b.face(center, tip, other, p.leaf[(knot + stem) % 3], 1.08);
    }
  }
}
function campFloorPlant219(b, x, z, t, slot) {
  let kind = campFloorBiome219(t), rng = campFloorSeed175("local-understory:" + t.id + ":" + slot), p = CAMP_FLOOR_BIOMES219[kind];
  return (kind === "birch" || kind === "oak") && slot === 0 ? (campFloorSapling219(b, x, z, rng, p, kind), "sapling") : (kind === "spruce" || kind === "oak") && slot === 1 ? (campFloorFern175(b, x, z, rng, kind === "spruce" ? 1.04 : 0.96), "fern") : (campFloorFan219(b, x, z, rng, p, kind), kind === "spruce" ? "sedge" : "grass");
}
function campUnderstoryKey225(g, chosen, base) {
  let w = g.world, h = w.hero, areas = [], obstacles = [], pads = [], pens = [], borders = [];
  for (let a of w.areas) areas.push([a.x0, a.x1, a.z0, a.z1]);
  for (let o of w.obstacles) {
    if (Math.abs(o.x - h.x) >= 21 || Math.abs(o.z - h.z) >= 21) continue;
    let bound = 3.6 + o.r;
    chosen.some((t) => Math.abs(t.x - o.x) < bound && Math.abs(t.z - o.z) < bound) && obstacles.push([o.x, o.z, o.r]);
  }
  for (let p of g.pads.values()) if (p.built) {
    let a = p.spot;
    pads.push([a.x, a.z, a.hw || 0.9, a.hd || 0.9]);
  }
  for (let p of g.pastures?.pens || []) {
    let a = Meadow.bounds(p);
    pens.push([a.x0, a.x1, a.z0, a.z1]);
  }
  for (let f of meadowFenceCache(w).borders) borders.push([f.vertical, f.line, f.from, f.to]);
  return base + JSON.stringify([campLinkEnabled151(g), chosen.map((t) => [t.x, t.z, t.kind, t.zone]), areas, obstacles, pads, pens, borders]);
}
function campUnderstoryUse225(view, key, chosen) {
  let cache = view.cache225, qa2 = view.root.userData.floorCache225;
  if (key === view.active225) {
    view.root.visible = view.root.children.length > 0;
    return;
  }
  view.active225 = key, view.root.clear();
  let entry = cache.get(key);
  if (entry) {
    qa2.reused++, cache.delete(key);
    for (let mesh of entry.meshes) view.root.add(mesh);
    view.current = entry.items, view.root.visible = entry.meshes.length > 0;
  } else
    qa2.created++, view.rebuild(chosen), entry = { meshes: [...view.root.children], items: view.current };
  for (cache.set(key, entry); cache.size > 3; ) {
    let first = cache.keys().next().value, old = cache.get(first);
    for (let m of old.meshes)
      m.geometry.dispose(), m.name === "forest-understory175" && m.material.dispose();
    cache.delete(first), qa2.evicted++;
  }
  qa2.entries = cache.size;
}
var CampForestFloor175 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.at = 0, this.key = "", this.current = [], this.root = new rt(), this.root.name = "forest-floor175", stage.scene.add(this.root), this.cache225 = /* @__PURE__ */ new Map(), this.active225 = null, this.root.userData.floorCache225 = { created: 0, reused: 0, evicted: 0, entries: 0 };
  }
  tick(now) {
    if (now < this.at) return;
    this.at = now + 460, campOakBanks192(this), campSpruceDamp193(this);
    let g = this.g, h = g.world.hero;
    if (!g.world.inAreas(h.x, h.z) || h.z < -64 || h.z > 16 || h.x < -57 || h.x > 24) {
      this.root.visible = !1;
      return;
    }
    let max = CAMP_FLOOR_RADIUS175 ** 2, candidates = [];
    for (let t of g.trees) {
      if (t.state !== "grown" && t.state !== "stump") continue;
      let d = (t.x - h.x) ** 2 + (t.z - h.z) ** 2;
      d < max && candidates.push({ t, d });
    }
    if (campLinkEnabled151(g)) for (let t of CAMP_FLOOR_SPURS175) {
      let d = (t.x - h.x) ** 2 + (t.z - h.z) ** 2;
      d < max && candidates.push({ t, d: d * 0.65 });
    }
    candidates.sort((a, b) => a.d - b.d);
    let chosen = candidates.slice(0, CAMP_FLOOR_CAP175).map((x) => x.t).sort((a, b) => String(a.id).localeCompare(String(b.id)));
    if (!chosen.length) {
      this.root.visible = !1;
      return;
    }
    let k = chosen.map((t) => t.id).join("|") + "#" + g.world.obstacles.length + "#" + g.world.areas.length + "#" + (g.pastures?.layout || 0) + "#" + campRailFenceFlags171(g);
    this.key = k, campUnderstoryUse225(this, campUnderstoryKey225(g, chosen, k), chosen);
  }
  rebuild(chosen) {
    let g = this.g, test = campFloorMask175(g), b = new CampTimberBatch(), patches = [], objects = [], fernRanges = [];
    for (let t of chosen) {
      let pine = t.kind === "pine" || t.kind === "spruce", rng = campFloorSeed175(t.id);
      for (let i = 0; i < 23; i++) {
        let a = rng() * 6.283, r = 0.55 + rng() * (pine ? 1.7 : 2.08), x = t.x + r * Math.cos(a), z = t.z + r * Math.sin(a);
        if (!test(x, z, 0.16)) continue;
        let from187 = b.ps.length;
        if (campFloorLeaf175(b, x, z, rng, pine), campTerrainLiftBatch187(b, from187, x, z), objects.push({ kind: "leaf", x, z, r: 0.16 }), i % 5 === 0) {
          let rr2 = 0.27 + rng() * 0.17;
          test(x, z, rr2 * 1.11) && (patches.push({ x, z, r: rr2, key: t.id + "-" + i, pine, a: 0.57, tint219: CAMP_FLOOR_BIOMES219[campFloorBiome219(t)].soil }), objects.push({ kind: "humus", x, z, r: rr2 * 1.11 }));
        }
      }
      for (let i = 0; i < 8; i++) {
        let a = rng() * 6.283, r = 0.91 + rng() * 2.01, x = t.x + r * Math.cos(a), z = t.z + r * Math.sin(a);
        if (i < 3) {
          if (test(x, z, 0.43)) {
            let from187 = b.ps.length, bio = campFloorBiome219(t), kind = campFloorPlant219(b, x, z, t, i);
            campTerrainLiftBatch187(b, from187, x, z), fernRanges.push([from187, b.ps.length, x, z, CAMP_TERRAIN_187.offsetAt(x, z) + campWoodlandY202(x, z)]), objects.push({ kind, bio, x, z, r: 0.43, triangles: (b.ps.length - from187) / 9 });
          }
        } else if (test(x, z, 0.16)) {
          let from187 = b.ps.length;
          campFloorStone175(b, x, z, rng), campTerrainLiftBatch187(b, from187, x, z), objects.push({ kind: "stone", x, z, r: 0.16 });
        }
      }
    }
    if (b.ps.length) {
      let m = b.mesh("forest-understory175");
      m.castShadow = !1, campFernBrush196(m, b, fernRanges, g.world.hero), this.root.add(m);
    }
    patches.length && this.root.add(campFloorHumus175(patches)), this.root.visible = this.root.children.length > 0, this.current = objects;
  }
};
function campCrossTimberFinish176(a) {
  let rng = campFloorSeed175("east-seam176");
  for (let side of [-1, 1]) for (let k = 0; k < 8; k++) {
    let x = side * (0.8 + k * 0.143), y = 0.183 - (Math.abs(x) - 0.8) * 0.033;
    for (let z of [-0.719, 0.729]) campCookRod35(a, [x, y, z], [x, y + 0.01, z], 0.015, 0.011, "#4d4f49", 5);
    for (let j = 0; j < 4; j++) {
      let dx2 = (rng() - 0.5) * 0.098, z = -0.61 + rng() * 1.12, span = 0.075 + rng() * 0.25;
      a.quad(
        [x + dx2 - 6e-3, y + 2e-3, z],
        [x + dx2 + 5e-3, y + 2e-3, z - 0.016],
        [x + dx2 + 0.01, y + 2e-3, Math.min(0.63, z + span)],
        [x + dx2 + 2e-3, y + 2e-3, Math.min(0.66, z + span + 0.012)],
        j % 2 ? "#b99468" : "#dcc097"
      );
    }
  }
}
function campWoodlandMushroom176(b, x, z, scale, variant, angle) {
  let h = scale * (variant ? 0.74 : 0.92), top = 0.05 + h, base = 0.047, r = scale * (variant ? 0.52 : 0.6), ox2 = Math.cos(angle) * scale * 0.13, oz = Math.sin(angle) * scale * 0.13;
  campCookRod35(b, [x, base, z], [x + ox2, top - scale * 0.08, z + oz], scale * 0.13, scale * 0.078, variant ? "#d5a467" : "#d8c59d", 7);
  let rings = [[0.19, 0.39], [0.52, 0.31], [0.82, 0.18], [1, 0.025], [0.85, -0.085], [0.29, -0.105]].map(([w, y], i) => Array.from({ length: 12 }, (_, j) => {
    let a = angle + j * 2 * Math.PI / 12, k = 1 + 0.09 * Math.sin(j * 1.73 + i * 0.35), f = variant ? 0.028 * Math.sin(j * Math.PI * 0.64) : 0.015 * Math.sin(j);
    return [x + ox2 + r * w * k * Math.cos(a), top + scale * (y + f), z + oz + r * w * k * Math.sin(a)];
  })), cols = variant ? ["#dda052", "#d7974d", "#c1803f", "#a7713e", "#d4a461"] : ["#aa7047", "#a16740", "#95613f", "#7a5038", "#d5ba81"];
  for (let k = 1; k < rings.length; k++) for (let j = 0; j < 12; j++) {
    let i = (j + 1) % 12;
    b.quad(rings[k - 1][j], rings[k][j], rings[k][i], rings[k - 1][i], cols[k - 1], 1 + 0.065 * Math.sin(j * 0.84 + 1.8));
  }
  for (let j = 0; j < 12; j++) b.face([x + ox2, top + scale * 0.415, z + oz], rings[0][j], rings[0][(j + 1) % 12], cols[0], 1.07);
}
function campCrossClearing176(root, g) {
  let mask = campFloorMask175(g), f = new CampTimberBatch(), patches = [], marks = [], near = [[-4.15, -0.27], [-3.65, -1.17], [4.36, 1.94], [4.37, 2.69], [3.94, 3.52], [4.5, -2], [3.69, -2.04], [-3.94, 1.82], [-3.61, 2.61]];
  for (let i = 0; i < near.length; i++) {
    let [lx2, lz] = near[i], center = campCrossWorld164(lx2, lz), rng = campFloorSeed175("clearing176-" + i);
    if (mask(center.x, center.z, 0.4)) {
      for (let j = 0; j < 14; j++) {
        let a = rng() * 6.283, r = 0.12 + rng() * 0.61, x = lx2 + Math.cos(a) * r, z = lz + Math.sin(a) * r, w = campCrossWorld164(x, z);
        if (mask(w.x, w.z, 0.17) && (campFloorLeaf175(f, x, z, rng, !1), j < 8)) {
          let width = 0.025 + rng() * 0.028, h = 0.07 + rng() * 0.11;
          f.face([x - width, 0.041, z], [x + width, 0.042, z + 0.014], [x + Math.cos(a) * 0.055, h, z + Math.sin(a) * 0.068], j % 2 ? "#7a9252" : "#627a48"), f.face([x, 0.045, z - width], [x + 0.018, 0.041, z + width], [x - 0.032, h * 0.82, z + 0.026], j % 2 ? "#8a9b59" : "#738853");
        }
      }
      i % 2 === 0 && mask(center.x, center.z, 0.47) && (campFloorFern175(f, lx2, lz, rng, 1.2), marks.push({ kind: "fern", x: center.x, z: center.z, r: 0.47 })), mask(center.x, center.z, 0.51) && (patches.push({ x: lx2, z: lz, r: 0.45, a: 0.4, key: "copse176-" + i, pine: !1 }), marks.push({ kind: "humus", x: center.x, z: center.z, r: 0.51 }));
      for (let j = 0; j < 4; j++) {
        let k = rng() * 6.283, rr2 = 0.1 + j * 0.117, x = lx2 + Math.cos(k) * rr2, z = lz + Math.sin(k) * rr2, w = campCrossWorld164(x, z), size = 0.111 + rng() * 0.128;
        mask(w.x, w.z, size * 0.69) && (campWoodlandMushroom176(f, x, z, size, i % 2 === 1, k), marks.push({ kind: "mushroom", x: w.x, z: w.z, r: size * 0.69 }));
      }
    }
  }
  if (f.ps.length) {
    let m = f.mesh("crossing-woodland-pocket176");
    m.castShadow = !1, root.add(m);
  }
  if (patches.length) {
    let m = campFloorHumus175(patches);
    m.name = "crossing-leaf-duff176", root.add(m);
  }
  root.userData.verge176 = marks;
}
function campLinkTrackArt151(parent) {
  let deck = new CampTimberBatch();
  campRailBuild177(parent, campRailLinkRows177(1), "rail-link-bay177", { branch: !0 });
  for (let name of ["west"]) {
    let p = campLinkPlatform151(name);
    deck.box(p.x, 0.145, p.z, 2.05, 0.24, 2.25, "#ac835b"), deck.box(p.x, 0.32, p.z, 2.12, 0.08, 2.32, "#d7ad77");
    let sign = p.x + (name === "west" ? -1 : 1);
    deck.box(sign, 0.79, p.z, 0.11, 0.96, 0.11, "#644b3a"), deck.box(sign, 1.2, p.z, 0.76, 0.28, 0.12, "#439278");
  }
  parent.add(deck.mesh("link-loading-platforms"));
}
function campLinkArt151(stage, g) {
  let root = new rt();
  root.name = "connector-operating-feeders", campLinkTrackArt151(root);
  let roster = Array.from({ length: 2 }, (_, i) => {
    let unit = new rt();
    unit.name = "link-feeder-" + i;
    let loco = campNorthVehicle38(!0), car = campNorthVehicle38(!0, !0), cargo = new CampTimberBatch();
    for (let k = 0; k < 4; k++) campCookRod35(cargo, [-0.36 + k * 0.23, 0.72, -0.68], [-0.36 + k * 0.23, 0.72, 0.66], 0.117, 0.117, k % 2 ? "#d8b07a" : "#ad8359", 8);
    let pile = cargo.mesh("link-real-consignment");
    car.root.add(pile);
    let accent = new CampTimberBatch();
    accent.box(0, 0.72, 0.97, 0.88, 0.12, 0.07, i ? "#deb577" : "#c27150"), loco.root.add(accent.mesh("link-feeder-mark")), unit.add(loco.root, car.root), root.add(unit);
    let lamp = new CampTimberBatch();
    lamp.box(0, 1.03, 0, 0.14, 0.14, 0.14, "#ecb348");
    let signal = lamp.mesh("link-holding-lamp");
    return signal.castShadow = !1, root.add(signal), { unit, loco, car, pile, signal };
  }), east = campLinkEastRack163(root), cross = campCrossArt164(root, g), west = campWestPathArt166(root);
  stage.scene.add(root);
  let view = { root, roster, east, cross, west, cordon179: "loading" };
  return campCordonFeeders179(view), view;
}
function campUpdateLinkArt151(stage, g) {
  let view = stage.railLinkView151, h = g.world.hero;
  if (!(h.x >= -70 && h.x <= 20 && h.z >= -59 && h.z <= 5) || !campLinkEnabled151(g)) {
    view && (view.root.visible = !1);
    return;
  }
  view || (view = stage.railLinkView151 = campLinkArt151(stage, g)), view.root.visible = !0;
  let state = campLinkData151(g);
  campLinkEastView163(view, g, state), campCrossDraw164(view, g), campCartDraw167(view, g, state), view.west.visible = h.x > -68 && h.x < -8 && h.z > -62 && h.z < -8;
  for (let i = 0; i < 2; i++) {
    let v = view.roster[i], p = campLinkDispatchPose151(state.dispatch, i), center = campLinkPoseGeo151(p.d, p.lane);
    if (v.unit.visible = Math.hypot(center.x - h.x, center.z - h.z) < 52, v.unit.visible) {
      for (let [car, pos] of [[v.loco, 1.48], [v.car, -1.48]])
        campCordonSetUnit179(car, p.d + pos, p.lane);
      v.pile.visible = !!state.load[i];
    }
    if (v.signal.visible = v.unit.visible && p.held === !0, v.signal.visible) {
      let q = campLinkPoseGeo151(p.d + 2.4, p.lane);
      v.signal.position.set(q.x - 0.6, q.y, q.z);
    }
  }
}
var CampLinkDesk151 = class {
  constructor(g, hud, save) {
    this.g = g, this.hud = hud, this.save = save, this.pulse = 0;
    let b = this.button = document.createElement("button");
    b.type = "button", b.hidden = !0, b.className = "link-entry151", b.dataset.linkEntry = "", b.innerHTML = campEstateIcon46("train") + "<b>" + estateWords("Перемычка", "Rail link") + "</b>", b.addEventListener("click", () => this.open()), document.getElementById("ui").append(b);
  }
  open() {
    let g = this.g, w = estateWords, side = campLinkStation151(g);
    if (!side || this.hud.sheetOpen) return !1;
    this.side = side, this.el = this.hud.mountSheet(
      "railLink151",
      campEstateIcon46("train"),
      w("Рельсовая перемычка", "Rail link"),
      '<div class="camp-storage camp-files ll-rail-mill-panel"><p data-link-status role="status"></p><div class="camp-storage-buttons"><button type="button" data-link-send>' + w("На соседний пост · 4 бревна", "Next post · 4 pine logs") + '</button><button type="button" data-link-mill>' + w("На лесопилку · 4 бревна", "To sawmill · 4 pine logs") + '</button><button type="button" data-cart-forward>' + w("С поста на лесопилку · 4", "From terminal to sawmill · 4") + '</button><button type="button" data-link-receive>' + w("Забрать брёвна", "Collect logs") + '</button><button type="button" data-link-release>' + w("Оставить груз на посту", "Keep cargo at the post") + '</button></div><div class="ll-rail-mill-ledger"><b>' + w("Поставка на лесопилку", "Sawmill freight") + '</b><div class="ll-rail-mill-meters"><span>' + w("В пути", "In transit") + "<strong data-link-way></strong></span><span>" + w("На посту", "At the post") + "<strong data-link-queue></strong></span><span>" + w("Подано", "Fed") + '<strong data-link-fed></strong></span></div><p data-link-mill-status role="status" hidden></p></div></div>',
      ""
    );
    for (let [query, fn2] of [
      ["[data-link-send]", campLinkSend151],
      ["[data-link-receive]", campLinkReceive151],
      ["[data-cart-forward]", campCartForward167],
      ["[data-link-mill]", (g3, side2) => campLinkSend151(g3, side2, !0)],
      ["[data-link-release]", (g3, side2) => side2 === "east" && campLinkMillRelease161(g3, campLinkData151(g3))]
    ])
      this.el.querySelector(query).onclick = () => {
        campLinkStation151(g) === this.side && fn2(g, this.side) && this.save(), this.paint();
      };
    let route = document.createElement("button");
    return route.type = "button", route.dataset.routeOpen = side, route.className = "ll-route-open169", route.textContent = w("Карта грузового маршрута", "Freight route map"), route.onclick = () => this.hud.openFreight169(side), this.el.querySelector(".ll-rail-mill-panel").append(route), this.paint(), !0;
  }
  tick(now) {
    if (now < this.pulse) return;
    this.pulse = now + 250;
    let side = campLinkStation151(this.g);
    this.button.hidden = !!this.hud.sheetOpen || !side, side && (this.button.dataset.side = side), this.el?.isConnected && this.hud.sheetKind === "railLink151" && this.paint();
  }
  paint() {
    if (!this.el?.isConnected) return;
    let g = this.g, w = estateWords, s = campLinkData151(g), side = this.side, active = campLinkStation151(g) === side, dest = side === "west" ? "east" : "west", i = campLinkIdleTrain151(s, side), incoming = s.load.reduce((n, c) => n + (c?.dest === side ? c.qty : 0), 0), line = (side === "west" ? w("Западный пост", "West terminal") : w("Восточный пост", "East terminal")) + " · " + w("На складе ", "At the depot ") + s.depot[side] + "/" + CAMP_LINK_DEPOT_151 + " · " + w("В пути к вам ", "Inbound ") + incoming + ". ", posed = [0, 1].some((i3) => campLinkDispatchPose151(s.dispatch, i3).held === !0), detail = i !== void 0 ? w("Состав у платформы.", "A train is at the platform.") : posed ? w("Состав ждёт, пока освободится разъезд.", "A train is holding at the passing loop.") : w("Составы в пути.", "Trains are on the move."), node = this.el.querySelector("[data-link-status]");
    node.textContent !== line + detail && (node.textContent = line + detail);
    let cannotShip = !active || i === void 0 || !!s.load[i] || campLinkSpare151(g) < CAMP_LINK_LOAD_151 || campLinkDepotUsed161(s, dest) + CAMP_LINK_LOAD_151 > CAMP_LINK_DEPOT_151;
    this.el.querySelector("[data-link-send]").disabled = cannotShip;
    let mill = this.el.querySelector("[data-link-mill]"), release = this.el.querySelector("[data-link-release]"), forward = this.el.querySelector("[data-cart-forward]");
    forward.hidden = side !== "west" || s.depot.west < 4, forward.disabled = !active || i === void 0 || !!s.load[i] || !g.isBuilt("sawmill") || campLinkDepotUsed161(s, "east") + 4 > CAMP_LINK_DEPOT_151, mill.hidden = side !== "west", mill.disabled = cannotShip || !g.isBuilt("sawmill"), release.hidden = side !== "east" || !s.mill.queue, release.disabled = !active || release.hidden;
    let onTrain = s.load.reduce((n, c) => n + (c?.mill ? c.qty : 0), 0);
    for (let [field, value] of [["way", onTrain], ["queue", s.mill.queue], ["fed", s.mill.fed]]) {
      let node2 = this.el.querySelector("[data-link-" + field + "]"), text = String(value);
      node2.textContent !== text && (node2.textContent = text);
    }
    let info = side === "west" && !g.isBuilt("sawmill") ? w("Сначала постройте лесопилку.", "Build a sawmill first.") : s.mill.queue && !campLinkMillRoom161(g) ? w("Ждём свободного места на приёмке.", "Waiting for room at the mill.") : "", m = this.el.querySelector("[data-link-mill-status]");
    m.hidden = !info, m.textContent !== info && (m.textContent = info), this.el.querySelector("[data-link-receive]").disabled = !active || !s.depot[side] || g.cap <= g.bag.length + (g.pending?.length || 0);
  }
};
function campDisposeNorthFreight182(view) {
  let meshes = [view.engine?.root, view.wagon?.root, ...view.puffs || []], geometry = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set();
  for (let root of meshes) root?.traverse((node) => {
    node.geometry && geometry.add(node.geometry);
    for (let m of Array.isArray(node.material) ? node.material : [node.material]) m && materials.add(m);
  });
  for (let g of geometry) g.dispose();
  for (let m of materials) m.dispose();
}
function campShadowQuality182(shadow, size) {
  let changed = size > 0 && (shadow.mapSize.x !== size || shadow.mapSize.y !== size);
  (!size || changed) && (shadow.map?.dispose(), shadow.map = null, shadow.mapPass?.dispose(), shadow.mapPass = null), changed && shadow.mapSize.setScalar(size);
}
var CampNorthView38 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.people = {}, stage.northLine38 = this;
  }
  update(dt) {
    let g = this.g, s = g.forestLine38, h = g.world.hero;
    if (dt = Math.max(0, Math.min(0.2, g.time - (this.motionAt39 ?? g.time))), this.motionAt39 = g.time, !s || !campNorthOpen38(g, "woods")) return;
    if (this.land || (this.land = campNorthGroundArt38(this.stage, g), this.vehicle = new rt(), this.vehicle.name = "north-freight", this.stage.scene.add(this.vehicle)), this.lod || (this.lod = campNorthLod38(this)), (this.lastLX !== h.x || this.lastLZ !== h.z || g.time > (this.nextLod ?? 0)) && (this.lod(), this.lastLX = h.x, this.lastLZ = h.z, this.nextLod = g.time + 0.65), campUpdateRailService150(this), this.land.rails.visible = s.rail, this.land.road.visible = !s.rail, this.land.railBed.visible = !!s.rail, this.land.arableFringe42.visible = !campSlobodaReady42(g), this.land.floodFringe43.visible = !campRaftReady43(g), this.land.mineFringe.visible = this.land.floodFringe43.visible && !(g.mine184?.phase > 0 && CampMine184.ready(g)), this.land.railFringe192.visible = !(g.mine184?.yard?.level > 0 && CampMine184.ready(g)), this.land.railRiver192.visible = this.land.railFringe192.visible && this.land.floodFringe43.visible, this.land.piles.forEach((pile, j) => pile.forEach((log, i) => {
      log.visible = i < (j ? s.ridge : s.queue).length;
    })), this.type !== s.rail) {
      if (this.type = s.rail, campDisposeNorthFreight182(this), this.vehicle.clear(), this.engine = campNorthVehicle38(s.rail), this.vehicle.add(this.engine.root), this.wagon = s.rail ? campNorthVehicle38(!0, !0) : null, this.wagon && this.vehicle.add(this.wagon.root), this.freight = [], this.wagon) for (let i = 0; i < 3; i++) {
        let b = new CampTimberBatch(), x = (i - 1) * 0.31;
        b.box(x, 0.76, -0.09, 0.29, 0.36, 0.48, "#c8955c"), b.box(x, 0.92, -0.09, 0.31, 0.06, 0.5, "#e0b77d"), b.box(x, 0.76, 0.156, 0.045, 0.33, 0.02, "#895e3c");
        let mesh = b.mesh("town-freight-crate");
        this.wagon.root.add(mesh), this.freight.push(mesh);
      }
      if (this.puffs = [], s.rail) {
        let b = new CampTimberBatch();
        campNorthCone38(b, 0, 0, -0.06, 0.18, 0.11, "#d8d9c7", 0, 7), campNorthCone38(b, 0.02, 0.01, -0.06, 0.12, 0.17, "#d6d3bc", 0.4, 7);
        let puff = b.mesh("north-engine-steam");
        puff.castShadow = !1;
        for (let i = 0; i < 4; i++) {
          let m = puff.clone();
          this.vehicle.add(m), this.puffs.push(m);
        }
      }
    }
    let dist = s.started ? s.distance : campNorthTrack38.woods, move = (v, offset) => {
      let d = dist + offset, p3 = campNorthAt38(d), rest = d - Math.max(0, Math.min(campNorthTrack38.end, d));
      p3.x += Math.sin(p3.yaw) * rest, p3.z += Math.cos(p3.yaw) * rest, v.root.position.set(p3.x, 0.015, p3.z), v.root.rotation.y = p3.yaw;
      for (let w of v.wheels) w.rotation.x = -dist / 0.24;
      return p3;
    }, p = move(this.engine, s.rail ? 0.69 : 0);
    this.wagon && move(this.wagon, -1.5);
    let dusk190 = CampDay190.night(g.lightClock190);
    this.engine.lamp190?.(dusk190), this.wagon?.lamp190?.(dusk190), this.coach39 || (this.coach39 = campRideCoach39()), this.coach39.root.parent !== this.vehicle && this.vehicle.add(this.coach39.root), move(this.coach39, s.rail ? -3.6 : -1.8), campMarketRailView40(this, g, move), campBenchVanView41(this, g, move), campWharfRailView43(this, g, move), campInnRailArt44(this, g, move), campBreadParcelRail42(this, g);
    let loads = (this.wagon || this.engine).loads;
    for (let i = 0; i < loads.length; i++) loads[i].visible = s.load.length > i;
    campCraneDraw49(this, dt), campPlankFlatcar50(this), campEmpireRailDraw75(this, g, move, dist);
    let town = (s.rail && typeof campTownTrain38 == "function" ? campTownTrain38(g, "count") : 0) + (s.rail && s.concession40?.mealWagon || 0);
    this.freight.forEach((m, i) => m.visible = i < town), this.puffs.forEach((m, i) => {
      let f = (g.time * 0.77 + i * 0.25) % 1;
      m.position.set(p.x + 0.51 * Math.sin(p.yaw) + f * 0.43, 1.84 + f * 1.28, p.z + 0.51 * Math.cos(p.yaw) + f * 0.11), m.scale.setScalar(0.74 + Math.sin(f * Math.PI) * 1.36), m.visible = f < 0.93 && Math.hypot(p.x - h.x, p.z - h.z) < 37;
    });
    for (let [key, w] of Object.entries(g.northWorkers38 || {})) {
      if (Math.hypot(w.x - h.x, w.z - h.z) > 36) {
        this.people[key] && (this.people[key].root.visible = !1, this.people[key].rig && (this.people[key].rig.axe.visible = !1));
        continue;
      }
      let person = this.people[key];
      person || (person = this.people[key] = new iA(), person.root.name = "north-woodcutter-" + key, person.root.scale.setScalar(0.91), this.stage.scene.add(person.root), person.load(g.heroKind === "goblin" ? "goblin" : "forester").then(() => {
        person.setOutline(!1);
        let fist = person.char?.skinMesh?.skeleton.bones.find((b) => b.name === "FistR");
        if (fist) {
          let axe = campCrewAxe();
          this.stage.scene.add(axe), person.rig = { fist, axe, grip: new T(), toolScale: 0.92, yaw: 0 };
        }
      }).catch(() => {
      })), person.root.visible = !0, person.update(Math.min(0.12, dt), w, g.time), person.root.position.y = CAMP_TERRAIN_187.heightAt(w.x, w.z), person.rig && (person.rig.yaw = w.rot, campCrewPlaceTool(person.rig, w, w.workTree ? w.workPhase : -1));
    }
  }
}, CampNorthControl38 = class {
  constructor(g, hud, save, journal) {
    this.g = g, this.hud = hud, this.save = save, this.journal = journal, this.key = "woods";
  }
  near(key) {
    let p = campNorthSite38(this.g, key), h = this.g.world.hero;
    return Math.hypot(h.x - p.x, h.z - p.z) < 2.1;
  }
  walk(key) {
    if (!campNorthOpen38(this.g, key)) return !1;
    let spot = campNorthSite38(this.g, key);
    return this.journal.navigateToTask({ spot }) ? (this.target = key, this.hud.closeSheet(), !0) : !1;
  }
  open(key = "woods") {
    let g = this.g, w = estateWords;
    if (g.isBuilt("gate_oak")) {
      this.key = campNorthStops38[key] ? key : "woods", this.target = null, this.panel = this.hud.mountSheet(
        "north38",
        it.log ?? it.bag,
        w("Северная лесная линия", "Northern forest line"),
        '<div class="nr38-head"><b></b><span></span></div><div class="nr38-flow"><b></b><small></small></div><p class="nr38-help"></p><div class="nr38-actions"></div>',
        "nr38-sheet"
      );
      for (let id2 of ["walk", "crew", "rail", "ride39", "concession40", "other"]) {
        let b = document.createElement("button");
        b.type = "button", b.dataset.north38 = id2, b.onclick = () => this.act(id2), this.panel.querySelector(".nr38-actions").append(b);
      }
      this.draw();
    }
  }
  act(id2) {
    let g = this.g, s = g.forestLine38;
    if (id2 === "concession40") {
      this.hud.openConcession40();
      return;
    }
    if (id2 === "ride39") {
      this.hud.openPassenger39(this.key);
      return;
    }
    if (id2 === "walk") {
      this.walk(this.key);
      return;
    }
    if (id2 === "other") {
      this.open(this.key === "camp" ? "woods" : this.key === "woods" && s.rail ? "ridge" : "camp");
      return;
    }
    if (!(!s.started || !s.delivered)) {
      if (!this.near("woods") && !this.near("camp")) {
        this.walk("woods");
        return;
      }
      if (id2 === "crew" && !s.crew && g.coins >= 30)
        g.coins -= 30, s.crew = !0;
      else if (id2 === "rail" && s.crew && !s.rail && g.coins >= 70)
        g.coins -= 70, s.rail = !0, campNorthGround38(g), CampRevealQueue195.add(g, "north.rail");
      else return;
      pt.play("upgrade_bought"), this.save(), id2 === "rail" ? this.open(this.key) : this.draw();
    }
  }
  tick() {
    let g = this.g;
    if (this.target && this.near(this.target) && !this.hud.sheetOpen) {
      let next = this.target;
      this.target = null, this.open(next);
    }
    this.panel?.isConnected && g.time >= (this.drawAt || 0) && (this.drawAt = g.time + 0.35, this.draw());
  }
  draw() {
    if (!this.panel?.isConnected) return;
    let g = this.g, s = g.forestLine38, w = estateWords, k = this.key, rail = s.rail, near = this.near(k), stop = k === "camp" ? w("Платформа лагеря", "Camp platform") : k === "ridge" ? w("Ключевой бор", "Springwood stand") : w("Сосновый разъезд", "Pine siding"), set = (q, v) => {
      let n = this.panel.querySelector(q);
      n.textContent !== v && (n.textContent = v);
    };
    set(".nr38-head b", stop), set(".nr38-head span", rail ? w("Грузовая узкоколейка", "Narrow-gauge railway") : w("Лесовозная тележка", "Timber trolley")), set(".nr38-flow b", w("На погрузке ", "For loading ") + (s.queue.length + s.ridge.length + (s.concession40?.freight49?.pile.length || 0) + (s.plank50?.platform.length || 0) + (s.empireRail75?.platform.length || 0)) + "  ·  " + w("В пути ", "In transit ") + (s.load.length + (s.concession40?.freight49?.wagon.length || 0) + (s.plank50?.wagon.length || 0) + (s.empireRail75?.wagon.length || 0))), set(".nr38-flow small", w("Доставлено в лагерь ", "Delivered to camp ") + s.delivered + "  ·  " + w("Рейсов с грузом ", "Loaded arrivals ") + s.trips);
    let hint = s.started ? s.delivered ? s.crew ? rail ? w("Поезд останавливается у обеих делянок. Обед из посёлка ускоряет две рубки.", "The train calls at both stands. A village meal speeds up two cuts.") : w("Тележка берёт 4 бревна. Рельсы откроют Ключевой бор и состав на 12 брёвен.", "The trolley carries four logs. Rails open Springwood stand and a train with twelve log spaces.") : w("Наймите лесоруба, чтобы он сам рубил деревья и грузил их для следующего рейса.", "A woodcutter can fell standing timber and load the next shipment.") : w("Тележка довезёт первую партию. На станции лагеря можно нанять лесоруба.", "Your first shipment is on its way. Hire a woodcutter at the camp platform or siding.") : w("Срубите дерево у разъезда. Подойдите с брёвнами к настилу — тележка отвезёт их на пилораму.", "Fell a tree near the siding. Walk your logs to the platform and the trolley will take them to the mill.");
    set(".nr38-help", hint);
    let btn = (id2, text, show, enabled = !0) => {
      let b = this.panel.querySelector("[data-north38=" + id2 + "]");
      b.hidden = !show, b.disabled = !enabled, b.textContent !== text && (b.textContent = text);
    };
    btn("walk", w("Дойти до платформы", "Walk to the platform"), !near, campNorthOpen38(g, k)), btn("crew", w("Нанять лесоруба · 30", "Hire a woodcutter · 30"), !s.crew, s.delivered > 0 && g.coins >= 30), btn("concession40", w("Дальний бор", "Far Forest"), rail && k === "ridge"), btn("ride39", w("Пассажирская посадка", "Passenger boarding"), s.started), btn("rail", w("Проложить рельсы · 70", "Lay the rails · 70"), s.crew && !rail, g.coins >= 70), btn("other", k === "camp" ? w("Сосновый разъезд", "Pine siding") : k === "woods" && rail ? w("Ключевой бор", "Springwood stand") : w("Платформа лагеря", "Camp platform"), !0);
  }
};
function campNorthLowTree38(kind) {
  let b = new CampTimberBatch();
  if (kind === "pine" || kind === "spruce") campNorthPine38(b, 0, 0, kind === "spruce" ? 6 : 5.1, kind === "spruce" ? 0 : 2);
  else {
    let birch = kind === "birch", bark = birch ? "#dbc9af" : "#765942", crown = birch ? "#93ac64" : "#62874d";
    b.box(0, 1.44, 0, 0.28, 2.88, 0.3, bark);
    for (let [x, y, z, r] of [[-0.67, 3.25, 0.18, 1.11], [0.63, 3.53, -0.28, 1.15], [0, 4.32, -0.05, 1.21]]) {
      let side = [], top = [x, y + r * 1.03, z], bottom = [x, y - r * 0.85, z];
      for (let j = 0; j < 7; j++) {
        let a = j * Math.PI * 2 / 7;
        side.push([x + Math.sin(a) * r, y + Math.cos(a * 2) * 0.14, z + Math.cos(a) * r]);
      }
      for (let j = 0; j < 7; j++) {
        let q = side[j], k = side[(j + 1) % 7];
        b.face(q, k, top, crown, 0.9 + j * 0.023), b.face(k, q, bottom, crown, 0.8 + j * 0.016);
      }
    }
  }
  return b.mesh("north-distance-tree");
}
function campNorthLod38(view) {
  let g = view.g, m = new vt(), v = new T(), q = new pe(), size = new T(), meshes = campNorthKinds38.map((kind) => {
    let design = campNorthLowTree38(kind), mesh = new ze(design.geometry, design.material, g.northTrees38.length);
    return mesh.name = "distant-harvestable-" + kind, mesh.count = 0, mesh.frustumCulled = !1, mesh.castShadow = !1, mesh.receiveShadow = !0, view.stage.scene.add(mesh), mesh;
  });
  return view.stage.trees.northFar38 = meshes, function() {
    let used = [0, 0, 0, 0], h = g.world.hero;
    for (let t of g.northTrees38) {
      if (t.zone === "concession40" && (h.z > -58 || Math.abs(t.z - h.z) > 68 || Math.abs(t.x - h.x) > 68) || (h.x - t.x) ** 2 + (h.z - t.z) ** 2 < 529 || t.state === "stump" || t.state === "falling") continue;
      let i = campNorthKinds38.indexOf(t.kind), s = (1 + t.idx * 7 % 5 * 0.04) * (t.state === "growing" ? Math.max(0.1, Math.min(1, t.t / B.trees[t.kind].regrow)) : 1), y = CAMP_TERRAIN_187.offsetAt(t.x, t.z), scale = s * (t.zone === "concession40" ? campForestSize40(t) : 1), yaw = t.idx * 1.3, stable = t.state !== "growing", pose = stable ? campForestPose203(view, t, t.x, y, t.z, scale, yaw) : m.compose(v.set(t.x, y, t.z), q.setFromAxisAngle(Xt.DEFAULT_UP, yaw), size.setScalar(scale));
      campForestMat203(meshes[i], used[i]++, pose, stable);
    }
    for (let i = 0; i < 4; i++)
      meshes[i].count = used[i], campForestFlush203(meshes[i].instanceMatrix);
  };
}
var campSortCabinet52 = { x: -4.54, z: -2.42 };
function campSortStand52() {
  let b = new CampTimberBatch(), oak = "#a7764d", end = "#ce9e6b", dark = "#724c37", pine = "#d6b282", green = "#376456", brass = "#c69a53", box = (x, y, z, w, h, d, t, r = 0) => b.box(x, y, z, w, h, d, t, r), peg = (a, c, r, t) => campCookRod35(b, a, c, r, r, t, 8);
  for (let x of [-0.77, 0.77]) for (let z of [-0.29, 0.3])
    box(x, 0.071, z, 0.149, 0.14, 0.147, "#827769"), box(x, 0.44, z, 0.104, 0.75, 0.105, oak), z < 0 && box(x, 1.01, z, 0.102, 1.22, 0.101, dark);
  for (let i = 0; i < 7; i++) {
    let x = (i - 3) * 0.245;
    box(x, 0.218, 0, 0.232, 0.072, 0.74, i % 3 === 0 ? end : oak), box(x, 0.76, 0, 0.232, 0.084, 0.76, i % 3 === 0 ? pine : end);
  }
  box(0, 0.625, -0.27, 1.55, 0.134, 0.085, dark), box(0, 0.662, 0.312, 1.59, 0.1, 0.076, oak);
  for (let x of [-0.78, 0, 0.78]) box(x, 0.386, 0.021, 0.046, 0.29, 0.67, oak);
  for (let x of [-0.39, 0.39])
    box(x, 0.324, 0.3, 0.717, 0.16, 0.04, "#aa8155"), box(x, 0.402, 0.309, 0.716, 0.023, 0.052, end), box(x, 0.337, 0.333, 0.185, 0.069, 0.025, green), box(x, 0.337, 0.349, 0.081, 0.018, 5e-3, brass);
  for (let i = 0; i < 6; i++) box(-0.4 + i * 0.15, 0.91, -0.28, 0.137, 0.21, 0.045, i % 2 ? oak : end);
  let roofL = [-0.88, 1.48, 0.44], roofR = [0.88, 1.48, 0.44], backR = [0.88, 1.66, -0.44], backL = [-0.88, 1.66, -0.44];
  b.quad(roofL, roofR, backR, backL, "#527b62"), b.quad([-0.88, 1.419, 0.44], [0.88, 1.419, 0.44], roofR, roofL, green);
  for (let i = 0; i < 8; i++) peg([-0.85 + 0.243 * i, 1.484, 0.44], [-0.85 + 0.243 * i, 1.664, -0.44], 0.014, "#63866b");
  box(0, 1.66, -0.448, 1.81, 0.046, 0.085, green);
  for (let x of [-0.335, 0.335]) peg([x, 1.43, 0.445], [x, 1.308, 0.445], 0.016, dark);
  box(0, 1.226, 0.442, 0.92, 0.265, 0.052, dark), box(0, 1.232, 0.475, 0.867, 0.207, 0.028, end), box(0, 1.232, 0.494, 0.826, 0.17, 0.012, green);
  let icon = "#fae4a7";
  box(-0.189, 1.232, 0.505, 0.116, 0.09, 0.012, icon), box(-0.189, 1.232, 0.516, 0.075, 0.058, 6e-3, "#5a7661"), box(-0.189, 1.235, 0.522, 0.018, 0.066, 7e-3, icon, -0.68), peg([-0.065, 1.23, 0.512], [0.065, 1.23, 0.512], 0.012, icon);
  for (let sign of [-1, 1]) {
    let yy = 1.23 + sign * 0.05;
    peg([0.048, 1.23, 0.512], [0.107, yy, 0.512], 0.012, icon), peg([0.098, yy, 0.512], [0.218, yy, 0.512], 0.012, icon), peg([0.186, yy + 0.024, 0.512], [0.218, yy, 0.512], 0.011, icon), peg([0.186, yy - 0.024, 0.512], [0.218, yy, 0.512], 0.011, icon);
  }
  for (let x of [-0.37, 0.37]) peg([x, 1.23, 0.502], [x, 1.23, 0.512], 0.014, brass);
  for (let z of [-0.16, 0.14])
    peg([0.896, 0.206, z], [0.995, 0.955, z], 0.026, dark), peg([0.965, 0.776, z], [0.997, 0.958, z], 0.032, pine), campCookRod35(b, [0.861, 0.132, z], [0.922, 0.132, z], 0.122, 0.122, "#504b45", 12), campCookRod35(b, [0.922, 0.132, z], [0.932, 0.132, z], 0.067, 0.067, brass, 10);
  for (let j = 0; j < 4; j++) box(0.899 + j * 0.015, 0.31 + j * 0.124, -0.01, 0.058, 0.061, 0.335, oak);
  box(0.786, 0.16, -0.01, 0.28, 0.046, 0.35, "#62736e");
  let root = b.mesh("Сортировочная • приёмный стол");
  return root.position.set(campSortCabinet52.x, 0.012, campSortCabinet52.z), root;
}
function campSortSlot52(n, point) {
  if (n >= 9) return point.set(campSortCabinet52.x + ((n - 9) % 2 ? 0.39 : -0.39), 0.41, campSortCabinet52.z + 0.17);
  let i = Math.max(0, n), cell = i % 3, depth = Math.floor(i / 3) % 2, layer = Math.floor(i / 6);
  return point.set(campSortCabinet52.x + (cell - 1) * 0.486, 0.849 + 0.135 * layer, campSortCabinet52.z + (depth - 0.5) * 0.288);
}
function campMillLash55(count) {
  let band = new CampTimberBatch(), centres = count === 1 ? [[0.313, 0]] : [[0.313, -0.151], [0.313, 0.151]];
  count === 3 && centres.push([0.565, 0]);
  let outline = [];
  for (let step = 0; step < 36; step++) {
    let a = (step + 0.15) / 36 * Math.PI * 2, dy = Math.cos(a), dz = Math.sin(a), top = centres[0];
    for (let p of centres) p[0] * dy + p[1] * dz > top[0] * dy + top[1] * dz && (top = p);
    outline.push([top[0] + 0.151 * dy, top[1] + 0.151 * dz]);
  }
  for (let x of [-0.32, 0.32])
    for (let i = 0; i < outline.length; i++) {
      let [y, z] = outline[i], [v, w] = outline[(i + 1) % outline.length];
      band.quad([x - 0.022, y, z], [x + 0.022, y, z], [x + 0.022, v, w], [x - 0.022, v, w], i % 4 === 0 ? "#b59358" : "#d2b37a"), band.quad([x + 0.0115, y + 2e-3, z], [x + 0.0165, y + 2e-3, z], [x + 0.0165, v + 2e-3, w], [x + 0.0115, v + 2e-3, w], "#e0c794");
    }
  return band.mesh("Linen binding · " + count);
}
function campFeedBoard56(rack) {
  let sign = campTimberSign40("cart", 0.95, 0.71), assembly = new rt();
  assembly.name = "Timber dispatch board", assembly.position.set(-0.69, 0, -0.42), assembly.rotation.y = -rack.rotation.y, rack.add(assembly), assembly.add(sign);
  let b = new CampTimberBatch();
  b.box(0, 0, 0, 0.061, 0.255, 0.048, "#9b7642"), b.box(0, 0.092, 0.013, 0.081, 0.084, 0.056, "#dda959"), b.box(0, -0.085, 0.011, 0.079, 0.059, 0.052, "#556a5d");
  let lever = b.mesh("Dispatch lever");
  return lever.position.set(0.27, 0.927, 0.11), lever.rotation.z = -0.75, assembly.add(lever), { assembly, lever, sign, on: null };
}
function campFeedBoardPaint56(view, g) {
  let b = view.board56, on2 = !!g.millFeed56?.on;
  b.assembly.visible = g.township38?.signs !== !1, on2 !== b.on && (b.on = on2, b.lever.rotation.z = on2 ? 0.67 : -0.75);
}
function campMillTrestle55(stage, pad) {
  let root = new rt(), b = new CampTimberBatch();
  root.name = "Mill timber rack", root.position.set(pad.spot.x - 1.33, 0, pad.spot.z + 0.03), root.rotation.y = 1.48;
  for (let x of [-0.37, 0.37]) {
    b.box(x, 0.048, 0, 0.162, 0.088, 0.72, "#79583c"), b.box(x, 0.133, 0, 0.123, 0.082, 0.61, "#9d784e");
    for (let z of [-0.307, 0.307])
      b.box(x, 0.182, z, 0.093, 0.3, 0.074, "#8a6441"), b.box(x, 0.303, z, 0.097, 0.035, 0.079, "#637169");
  }
  b.box(0, 0.085, 0, 0.85, 0.071, 0.116, "#735438"), b.box(-0.495, 0.193, 0, 0.056, 0.221, 0.314, "#45685a");
  for (let i = 0; i < 12; i++) {
    let pt2 = (radius, angle) => [-0.524, 0.193 + radius * Math.cos(angle), radius * Math.sin(angle)], a = i * Math.PI / 6;
    b.face([-0.524, 0.193, 0], pt2(0.078, a), pt2(0.078, a + Math.PI / 6), "#e7d8ac"), b.face(pt2(0.076, a), pt2(0.094, a + 0.085), pt2(0.076, a + 0.45), "#e7d8ac"), b.face([-0.525, 0.193, 0], [-0.525, 0.193 + 0.022 * Math.cos(a), 0.022 * Math.sin(a)], [-0.525, 0.193 + 0.022 * Math.cos(a + Math.PI / 6), 0.022 * Math.sin(a + Math.PI / 6)], "#837452");
  }
  root.add(b.mesh("Oak trestles and enamel saw stamp"));
  let material = new _s({ vertexColors: !0 }), logs = [];
  for (let i = 0; i < 3; i++) {
    let log = new Ft(campBillet("log_pine"), material);
    log.castShadow = !0, log.receiveShadow = !0, log.visible = !1, log.scale.x = 1.08 - i * 0.045, root.add(log), logs.push(log);
  }
  let bands = [null];
  for (let n = 1; n <= 3; n++) {
    let mesh = campMillLash55(n);
    mesh.visible = !1, root.add(mesh), bands.push(mesh);
  }
  let board56 = campFeedBoard56(root);
  return stage.scene.add(root), { root, logs, bands, count: -1, board56 };
}
function campMillRackRender55(play, g) {
  let pad = g.pads.get("pad_wood"), focus = play.stage.lookAt || g.world.hero;
  if (!(pad?.built && g.isBuilt("sawmill") && Math.abs(focus.x - pad.spot.x) < 31 && Math.abs(focus.z - pad.spot.z) < 31)) {
    play.millRack55 && (play.millRack55.root.visible = !1);
    return;
  }
  let rack = play.millRack55 ??= campMillTrestle55(play.stage, pad);
  rack.root.visible = !0, campFeedBoardPaint56(rack, g);
  let items = g.millOrder55?.rack, n = Math.min(3, items?.length || 0);
  if (rack.count !== n) {
    rack.count > 0 && (rack.bands[rack.count].visible = !1), n && (rack.bands[n].visible = !0);
    for (let i = 0; i < 3; i++) {
      let log = rack.logs[i];
      log.visible = i < n, log.position.set(i === 1 ? 0.033 : 0, i === 2 ? 0.565 : 0.313, n === 1 || i === 2 ? 0 : i === 0 ? -0.151 : 0.151);
    }
    rack.count = n;
  }
  for (let i = 0; i < n; i++) {
    let log = rack.logs[i], kind = items[i];
    log.userData.kind !== kind && (log.geometry = campBillet(kind), log.userData.kind = kind);
  }
}
function campSortYaw63(slot) {
  return slot >= 9 ? 0 : (slot % 3 - 1) * 0.075 + 0.11;
}
function campSortScale63(item) {
  return item.startsWith("log_") || item.startsWith("plank_") ? 0.47 : 0.58;
}
function campSortRender52(play, game) {
  let g = game, hero = g.world.hero;
  if (Math.hypot(hero.x - campSortSpot52.x, hero.z - campSortSpot52.z) > 31) {
    play.sortDesk52 && (play.sortDesk52.visible = !1);
    return;
  }
  (!play.sortInfo52 || g.time >= (play.sortCheck52 || 0)) && (play.sortInfo52 = campSortInfo52(g), play.sortCheck52 = g.time + 0.18);
  let info = play.sortInfo52, visible = !!(info.open || info.rescue || info.stock.length);
  if (!play.sortDesk52 && visible && (play.sortDesk52 = campSortStand52(), play.stage.scene.add(play.sortDesk52)), play.sortDesk52 && (play.sortDesk52.visible = visible), !visible) return;
  let stock = info.stock, end = Math.max(0, stock.length - (play.sortLanding52 || 0)), len = Math.min(9, end);
  for (let i = 0; i < len; i++) {
    let id2 = stock[i];
    campSortSlot52(i, play.p), play.q.setFromAxisAngle(Xt.DEFAULT_UP, campSortYaw63(i)), play.items.add(id2, play.p, play.q, campSortScale63(id2));
  }
}
function campSortFlight52(play, evt) {
  let delivery = evt.type === "sortDeposit52";
  if (Math.hypot(play.game.world.hero.x - campSortSpot52.x, play.game.world.hero.z - campSortSpot52.z) > 14) return;
  let shelfSlot = delivery ? evt.slot : evt.fromSlot, bagSlot = delivery ? evt.fromSlot : evt.slot, at = campSortSlot52(shelfSlot, new T()), bag = () => play.stack.slotPos(bagSlot).clone(), bagYaw = () => play.stack.yaw + bagSlot * 37 % 7 * 0.025 - 0.07, shelfYaw = () => campSortYaw63(shelfSlot), from = delivery ? bag() : at, to2 = delivery ? () => at : bag, wood = evt.item.startsWith("log_") || evt.item.startsWith("plank_"), quiet = play.stage.trees.cuts.quiet.matches, motion = wood ? campTimberHandoff61(play, from, to2(), delivery ? bagYaw() : shelfYaw(), delivery ? shelfYaw : bagYaw, delivery) : { dur: quiet ? 0.19 : 0.33, h: quiet ? 0.035 : 0.24, quiet, carryYaw: delivery ? bagYaw() : shelfYaw(), endYaw: delivery ? shelfYaw : bagYaw }, small = campSortScale63(evt.item), full = play.stack.scale;
  delivery ? play.sortLanding52 = (play.sortLanding52 || 0) + 1 : play.bagIncoming++, play.flights.add(evt.item, from, to2, { ...motion, startScale: delivery ? full : small, endScale: delivery ? small : full, onLand: () => {
    delivery ? play.sortLanding52 = Math.max(0, play.sortLanding52 - 1) : play.bagIncoming = Math.max(0, play.bagIncoming - 1), pt.play("unload_warehouse", { series: !0, vol: 0.38 });
  } });
}
var campTreePickIndex68 = /* @__PURE__ */ new WeakMap();
function campPickTree68(g, x, z) {
  let trees = g.trees, cache = campTreePickIndex68.get(g);
  if (!cache || cache.trees !== trees || cache.size !== trees.length) {
    let cells = /* @__PURE__ */ new Map();
    for (let i = 0; i < trees.length; i++) {
      let tree = trees[i], key = Math.floor(tree.x) + "," + Math.floor(tree.z);
      cells.has(key) || cells.set(key, []), cells.get(key).push(i);
    }
    cache = { trees, size: trees.length, cells }, campTreePickIndex68.set(g, cache);
  }
  let cx2 = Math.floor(x), cz = Math.floor(z), best = null, bestIndex = 1 / 0;
  for (let dx2 = -1; dx2 <= 1; dx2++) for (let dz = -1; dz <= 1; dz++) {
    let bucket = cache.cells.get(cx2 + dx2 + "," + (cz + dz));
    if (bucket)
      for (let i of bucket) {
        if (i >= bestIndex) break;
        let tree = trees[i];
        if (tree.state === "grown" && Math.abs(tree.x - x) < 0.1 && Math.abs(tree.z - z) < 0.1 && g.treeOpen(tree)) {
          best = tree, bestIndex = i;
          break;
        }
      }
  }
  return best;
}
function campTapObstacles68(obstacles, x, z, reach, radius) {
  let near = [];
  for (let ob2 of obstacles) {
    let r = reach + ob2.r + radius;
    Math.abs(ob2.x - x) < r && Math.abs(ob2.z - z) < r && near.push(ob2);
  }
  return near;
}
var CampTapWalk = class {
  constructor(stage, game, stick, isBlocked) {
    this.stage = stage, this.game = game, this.stick = stick, this.isBlocked = isBlocked, this.path = [], this.ray = new Jo(), this.matrix = new vt(), this.point = new T(), this.ring = new Ft(
      new Xs(0.37, 0.45, 32).rotateX(-Math.PI / 2),
      new we({ color: 16771240, transparent: !0, opacity: 0.86, depthWrite: !1 })
    ), this.ring.name = "walk-destination", stage.walkRing44 = this.ring, this.ring.visible = !1, this.ring.renderOrder = 3, stage.scene.add(this.ring), this.marks = new CampWalkingMarks(stage), this.canvas = stage.canvas, this.canvas.addEventListener("pointerdown", (event) => {
      !event.isPrimary || event.button !== 0 || this.isBlocked() || (this.game.huntFocus = null, this.game.huntBenchOrder = !1, this.cancel(), this.down = { id: event.pointerId, x: event.clientX, y: event.clientY, time: performance.now() });
    }), window.addEventListener("pointermove", (event) => {
      this.down?.id === event.pointerId && Math.hypot(event.clientX - this.down.x, event.clientY - this.down.y) > 9 && (this.down = null);
    }), window.addEventListener("pointerup", (event) => {
      let down = this.down;
      !down || down.id !== event.pointerId || (this.down = null, !(this.isBlocked() || performance.now() - down.time > 480 || event.target !== this.canvas || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 9) && this.pick(event.clientX, event.clientY));
    }), window.addEventListener("pointercancel", () => this.cancel()), window.addEventListener("blur", () => this.cancel()), document.addEventListener("visibilitychange", () => {
      document.hidden && this.cancel();
    });
  }
  cancel() {
    this.path.length = 0, this.failedUntil68 = 0, this.ring.material.color.setHex(16771240), this.ring.material.opacity = 0.86, this.game.passingWorkbench62 = !1, this.game.journeyWalk = null, this.game.rangerArrival = null, this.game.atMarketShelf57 = null, this.tree = null, this.down = null, this.marks.mesh.visible = !1, this.ring.visible = !1;
  }
  treeAtRay(groundDistance) {
    let trees = this.stage.trees;
    if (!trees) return null;
    let cast = { ray: this.ray, near: 0, far: Math.min(groundDistance, 65) }, hits = [];
    for (let mesh of [trees.mesh, trees.birch, trees.oak, trees.oakNear174, trees.spruce, trees.spruceNear194, trees.gold.oak, trees.gold.spruce, ...trees.northFar38 || []])
      mesh?.visible && mesh.count && mesh.raycast(cast, hits);
    if (!hits.length) return null;
    let hit = hits.reduce((front, next) => next.distance < front.distance ? next : front);
    hit.object.getMatrixAt(hit.instanceId, this.matrix);
    let trunk = this.point.setFromMatrixPosition(this.matrix).applyMatrix4(hit.object.matrixWorld);
    return campPickTree68(this.game, trunk.x, trunk.z);
  }
  pick(px2, py) {
    let rect = this.canvas.getBoundingClientRect(), camera = this.stage.camera, nx2 = 2 * (px2 - rect.left) / rect.width - 1, ny = 1 - 2 * (py - rect.top) / rect.height, ray = this.ray;
    if (ray.origin.setFromMatrixPosition(camera.matrixWorld), ray.direction.set(nx2, ny, 0.5).unproject(camera).sub(ray.origin).normalize(), this.stage.rangerBoard36?.pick(ray) || this.pickFeed56?.(ray) || this.stage.signposts40?.tapSign40(px2, py, rect, ray) || this.pickTill51?.(ray) || this.pickSort52?.(ray) || ray.direction.y >= -0.025) return;
    let distance = -ray.origin.y / ray.direction.y, start238 = CAMP_START_FLOOR_238, px238 = ray.origin.x + ray.direction.x * distance, pz238 = ray.origin.z + ray.direction.z * distance;
    if (this.stage.campGround238 && (px238 > start238.x0 - 3 && px238 < start238.x1 + 3 && pz238 > start238.z0 - 3 && pz238 < start238.z1 + 3 || px238 > -45 && px238 < -17 && pz238 > -15 && pz238 < 2 || px238 > 14 && px238 < 30 && pz238 > -17 && pz238 < 1)) {
      let hits = [];
      this.stage.campGround238.raycast({ ray, near: 0, far: distance + 1.1 / -ray.direction.y }, hits), hits.length && (distance = Math.min(...hits.map((q) => q.distance)));
    }
    if (this.stage.terrainPilot187?.visible) {
      let hits = [];
      this.stage.terrainPilot187.raycast({ ray, near: 0, far: distance }, hits), hits.length && (distance = hits.reduce((d, h) => Math.min(d, h.distance), distance));
    }
    let gx2 = ray.origin.x + ray.direction.x * distance, gz = ray.origin.z + ray.direction.z * distance, tree = this.treeAtRay(distance), x = tree?.x ?? gx2, z = tree?.z ?? gz;
    !tree && Math.hypot(x - gt.cashier.x, z - gt.cashier.z) < 1.28 && ([x, z] = ei.playerRing), this.game.world.inAreas(x, z) && (this.destination(x, z, tree || null) || this.showBlocked68(x, z));
  }
  showBlocked68(x, z) {
    this.path.length = 0, this.tree = null, this.ring.position.set(x, 0.08 + campTerrainOffset187(this.game, x, z), z), this.ring.material.color.setHex(15097160), this.ring.material.opacity = 0.93, this.ring.visible = !0, this.failedUntil68 = performance.now() + 720;
  }
  destination(x, z, tree, routeNav = null) {
    let g = this.game, hero = g.world.hero, nav = routeNav || estateWorkerNav(g.workers), [col, row] = nav.nearestFree(nav.ci(hero.x), nav.cj(hero.z)), region = nav.regions[row * nav.nx + col];
    if (!region) return;
    let reach = tree ? g.axeDef.radius + tree.r - 0.14 : 1.15, margin = nt.hero.radius + 0.025, nearby = campTapObstacles68(g.world.obstacles, x, z, Math.max(0, reach), margin), available = (px2, pz) => nav.regions[nav.cj(pz) * nav.nx + nav.ci(px2)] === region && g.world.inAreas(px2, pz) && !nearby.some((ob2) => (ob2.x - px2) ** 2 + (ob2.z - pz) ** 2 < (ob2.r + margin) ** 2), chosen = [x, z];
    if (tree || !available(x, z)) {
      let best = 1 / 0;
      chosen = null;
      for (let j = nav.cj(z - reach); j <= nav.cj(z + reach); j++)
        for (let i = nav.ci(x - reach); i <= nav.ci(x + reach); i++) {
          let at = nav.center(i, j), gap = Math.hypot(at[0] - x, at[1] - z);
          if (gap > reach || !available(at[0], at[1])) continue;
          let cost = (tree ? 0.18 : 2) * gap + Math.hypot(at[0] - hero.x, at[1] - hero.z);
          cost < best && (best = cost, chosen = at);
        }
    }
    if (!chosen) return;
    let path = nav.path(hero.x, hero.z, ...chosen);
    if (!path.length) return;
    let bench = Oe.workbench, toWorkbench = !tree && (Math.hypot(x - Cn.x, z - Cn.z) <= Cn.r || Math.hypot(x - bench.x, z - bench.z) <= bench.r);
    return g.passingWorkbench62 = !toWorkbench, this.path = path, this.marks.lay(path, hero), this.tree = tree, this.ring.position.set(chosen[0], 0.08 + campTerrainOffset187(g, chosen[0], chosen[1]), chosen[1]), this.failedUntil68 = 0, this.ring.material.color.setHex(16771240), this.ring.material.opacity = 0.86, this.ring.visible = !0, this.stick.movedOnce = !0, this.anchorX = hero.x, this.anchorZ = hero.z, this.idle = 0, !0;
  }
  read(manual, dt) {
    if ((this.stick.id !== null || this.stick.keys.size || this.stick.override) && (this.game.rangerArrival = null, this.game.huntFocus = null, this.game.huntBenchOrder = !1), !this.path.length)
      return this.failedUntil68 && performance.now() >= this.failedUntil68 && (this.failedUntil68 = 0, this.ring.visible = !1, this.ring.material.color.setHex(16771240), this.ring.material.opacity = 0.86), manual;
    if (this.stick.id !== null || this.stick.keys.size || this.stick.override || this.game.heroLocked())
      return this.cancel(), manual;
    let g = this.game, h = g.world.hero;
    if (this.tree && (this.tree.state !== "grown" || g.axe.target === this.tree))
      return this.cancel(), manual;
    let at = this.path[0], dx2 = at[0] - h.x, dz = at[1] - h.z, distance = Math.hypot(dx2, dz);
    if (distance < (this.path.length > 1 ? 0.26 : 0.13)) {
      if (this.path.shift(), !this.path.length) {
        let arrival = g.journeyWalk?.quarry, shelf = g.journeyWalk?.restock57;
        this.cancel(), shelf && g.onPad(g.pads.get(shelf.pad)) && (g.atMarketShelf57 = shelf), ["yardBerry38", "yardPot38", "yardStore38", "gardenBed39"].includes(arrival) && (g.rangerArrival = arrival), (arrival === "rangerBoard" || arrival === "rangerFuel" || arrival === "kitchen" || arrival === "sledBench" || arrival?.startsWith("sledStall-")) && (g.rangerArrival = arrival);
      }
      return manual;
    }
    if (this.idle += dt, Math.hypot(h.x - this.anchorX, h.z - this.anchorZ) > 0.12 && (this.anchorX = h.x, this.anchorZ = h.z, this.idle = 0), this.idle > 1.2)
      return this.cancel(), manual;
    let strength = this.path.length > 1 ? 1 : Math.max(0.1, Math.min(1, distance * 0.68));
    return { x: dx2 / distance * strength, y: -dz / distance * strength };
  }
}, campJoiningArt = { plane: "assets/images/ui/img-8477c113ac.webp", bench: "assets/images/ui/img-d4f6fccdf8.webp" };
function campJoinStation(g) {
  let d = RiverLogic.siteState(g);
  if (!d?.roadBuilt || g.heroLocked()) return "";
  let h = g.world.hero, spots = RiverLogic.spots, close = (p) => Math.hypot(h.x - p.x, h.z - p.z) < 2.85;
  return Math.hypot(h.x - spots.depot.x, h.z - spots.depot.z) < 1.7 ? "depot" : close(spots.build) || d.stage === 5 && close(spots.output) ? "bench" : "";
}
var CampJoineryPanel = class {
  constructor(g, hud, parent, save, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.blocked = blocked, this.next = 0;
    let local = document.createElement("button");
    local.className = "cj-worksite", local.type = "button", local.dataset.carpentryOpen = "", local.hidden = !0, local.innerHTML = '<i aria-hidden="true"></i><b></b>', local.addEventListener("click", () => this.open(campJoinStation(g))), parent.appendChild(local), this.local = local, hud.openCampJoinery = (place) => this.open(place);
  }
  open(place) {
    let g = this.g, station = campJoinStation(g);
    if (!station || place && place !== station) return !1;
    let W = estateWords, depot = station === "depot", wrap = this.hud.mountSheet(
      "river-bench",
      depot ? it.log : it.plank,
      depot ? W("Речной склад", "River depot") : W("Верстак плотника", "Joiner’s bench"),
      depot ? '<div class="jr-rack"></div><section class="jr-order"><h3></h3><p></p><button type="button" data-carpentry="iron"></button></section>' : '<div class="jr-modes" hidden></div><div class="jr-job"><h3></h3><span></span></div><div class="jr-stock"></div><button type="button" class="jr-surface" data-carpentry="stroke"><span class="jr-line"></span><span class="jr-cut"></span><span class="jr-plane"><img alt="" draggable="false"></span><span class="jr-rule" aria-hidden="true"></span></button><div class="jr-feedback" role="status"></div><div class="jr-progress"><i></i></div><div class="jr-output"><span></span><b></b></div>',
      "jr-sheet"
    );
    this.el = wrap, this.place = station, this.result = null, this.drag = null, this.lastSig = "";
    let q = (sel) => wrap.querySelector(sel);
    if (depot)
      q("[data-carpentry=iron]").addEventListener("click", () => {
        let shown = q("[data-carpentry=iron]"), offer = typeof campIronOffer == "function" && campIronOffer(g);
        offer?.can && shown.dataset.quote === offer.qty + "|" + offer.price && typeof campBuyIron == "function" && campBuyIron(g) && (this.save(), pt.play("coin")), this.paint();
      });
    else {
      this.kind = RiverLogic.siteState(g).stage === 5 ? "table" : "beams";
      let modes = q(".jr-modes");
      for (let [id2, label] of [["beams", W("Балки", "Beams")], ["table", W("Столы", "Tables")]]) {
        let b = document.createElement("button");
        b.type = "button", b.dataset.product = id2, b.textContent = label, b.addEventListener("click", () => {
          this.kind = id2, this.resetDrag(), this.result = null, this.paint();
        }), modes.appendChild(b);
      }
      let surface = q(".jr-surface");
      surface.style.setProperty("--jr-scene", 'url("' + new URL(campJoiningArt.bench, document.baseURI).href + '")'), surface.querySelector(".jr-plane img").src = campJoiningArt.plane, surface.addEventListener("pointerdown", (e) => {
        e.button !== 0 || !e.isPrimary || surface.getAttribute("aria-disabled") === "true" || (e.preventDefault(), surface.focus({ preventScroll: !0 }), surface.setPointerCapture(e.pointerId), this.result = null, this.drag = { id: e.pointerId, start: e.clientX, fraction: 0, batch: RiverLogic.workpiece(g, this.kind)?.batch }, surface.classList.add("is-grabbed"));
      }), surface.addEventListener("pointermove", (e) => {
        if (this.drag?.id !== e.pointerId) return;
        let rail = surface.getBoundingClientRect().width * 0.64;
        this.drag.fraction = Math.max(0, Math.min(1, (e.clientX - this.drag.start) / Math.max(1, rail))), surface.style.setProperty("--jr-travel", this.drag.fraction * 64 + "%"), surface.classList.toggle("at-line", this.drag.fraction >= 0.81);
      }), surface.addEventListener("pointerup", (e) => {
        if (this.drag?.id !== e.pointerId) return;
        let { fraction, batch } = this.drag;
        this.resetDrag(), fraction >= 0.4 ? this.submit(batch, fraction >= 0.81) : fraction < 0.055 ? this.submit(batch, !1) : this.result = { text: W("Проведите дальше по доске", "Make a longer stroke"), until: performance.now() + 1200 }, this.paint();
      });
      for (let type of ["pointercancel", "lostpointercapture"]) surface.addEventListener(type, (e) => {
        this.drag?.id === e.pointerId && this.resetDrag();
      });
      surface.addEventListener("click", (e) => {
        !e.detail && !this.drag && this.submit(RiverLogic.workpiece(g, this.kind)?.batch, !1);
      });
    }
    return this.paint(), !0;
  }
  resetDrag() {
    this.drag = null;
    let s = this.el?.querySelector(".jr-surface");
    s && (s.classList.remove("is-grabbed", "at-line"), s.style.setProperty("--jr-travel", "0%"));
  }
  submit(batch, clean) {
    if (this.hud.sheetKind !== "river-bench" || this.place !== "bench" || !this.el?.isConnected) return;
    let result = RiverLogic.plane(this.g, this.kind, batch, clean);
    if (result) {
      this.save(), typeof campPlaneSound == "function" ? campPlaneSound(clean) : pt.play("unload_warehouse", { vol: 0.38 });
      let W = estateWords;
      this.result = { text: (clean ? W("Ровный проход", "Clean pass") : W("Проход готов", "Pass complete")) + "  ·  +" + new Intl.NumberFormat(qa(), { maximumFractionDigits: 1 }).format(result) + W(" с работы", "s of work"), until: performance.now() + 1700 };
      let surface = this.el.querySelector(".jr-surface");
      surface.classList.remove("jr-shave"), surface.offsetWidth, surface.classList.add("jr-shave");
    }
    this.paint();
  }
  paint() {
    let g = this.g, wrap = this.el;
    if (!wrap?.isConnected) return;
    if (campJoinStation(g) !== this.place) {
      this.hud.closeSheet();
      return;
    }
    let W = estateWords, q = (s3) => wrap.querySelector(s3), d = RiverLogic.siteState(g), s = d.reserve, set = (node, t) => {
      node.textContent !== t && (node.textContent = t);
    }, tile = (icon, label, qty) => '<div><i aria-hidden="true">' + icon + "</i><span>" + label + "</span><b>" + qty + "</b></div>";
    if (this.place === "depot") {
      let stock2 = [tile(it.log, W("Лиственница", "Larch"), s.larch), tile(it.plank, W("Доски", "Boards"), s.boards), tile(it.plank, W("Столярные доски", "Joinery planks"), s.oak + s.dryOak), tile(Mt.ingot, W("Слитки", "Ingots"), s.ingots)].join("");
      stock2 !== this.lastSig && (q(".jr-rack").innerHTML = stock2, this.lastSig = stock2);
      let of2 = typeof campIronOffer == "function" && campIronOffer(g), order = q(".jr-order"), btn = q("[data-carpentry=iron]");
      if (!of2?.visible) {
        set(order.querySelector("h3"), W("Подвода со склада", "Camp cart"));
        let cargo = d.cargo.boards + d.cargo.oak + d.cargo.ingots;
        set(order.querySelector("p"), cargo ? W("Груз в пути · ", "Cargo inbound · ") + Math.ceil(d.cartTime) + W(" с", "s") : W("Сдавайте сюда доски и слитки из рюкзака. Подвода также привозит свободный товар из лагеря.", "Unload boards and ingots from your pack here. The cart also brings available supplies from camp.")), btn.hidden = !0;
        return;
      }
      let desc = {
        idle: W("Кузнец выкует две скобы из каждого слитка.", "The smith forges two brackets per ingot."),
        inbound: W("Груз прибудет через ", "Cargo arrives in "),
        return: W("Подвода вернётся через ", "Cart returns in ")
      };
      set(order.querySelector("h3"), of2.freight ? W("Железо для узкоколейки", "Railway iron") : of2.ship ? W("Крепёж для верфи", "Iron for the shipyard") : of2.village ? W("Железо для посёлка", "Iron for the settlement") : W("Железо для столярки", "Iron for the joinery"));
      let ride = of2.phase === "inbound" || of2.phase === "return", reason = of2.reason === "supplied" ? W("Железа на этот этап достаточно.", "This stage has enough iron.") : of2.reason === "funds" ? W("Один слиток стоит ", "One ingot costs ") + of2.unit + W(" монет.", " coins.") : desc.idle;
      set(order.querySelector("p"), ride ? desc[of2.phase] + Math.ceil(of2.seconds) + W(" с", "s") : reason), btn.hidden = ride || ["complete", "supplied", "locked"].includes(of2.reason), btn.disabled = !of2.can, btn.dataset.quote = of2.qty + "|" + of2.price, set(btn, W("Заказать слитки", "Order iron") + "  ×" + (of2.qty || 1) + "  ·  " + (of2.qty ? of2.price : of2.unit) + W(" мон.", " coins"));
      return;
    }
    let modes = q(".jr-modes");
    modes.hidden = d.stage !== 5;
    for (let b of modes.children) b.setAttribute("aria-pressed", String(b.dataset.product === this.kind));
    let job = RiverLogic.workpiece(g, this.kind), isTable = this.kind === "table";
    if (!job) return;
    set(q(".jr-job h3"), isTable ? W("Дубовый стол", "Oak table") : W("Тесаная балка", "Dressed beam")), set(q(".jr-job span"), W("На выдаче ", "In stock ") + (isTable ? d.ready : s.beams));
    let stock = (isTable ? [tile(it.plank, W("Сухие доски", "Dry boards"), Math.min(2, s.dryOak) + "/2"), tile(Mt.ingot, W("Скобы", "Brackets"), Math.min(1, job.freeIron) + "/1")] : [s.larch || s.boards < 2 ? tile(it.log, W("Лиственница", "Larch"), Math.min(1, s.larch) + "/1") : tile(it.plank, W("Доски", "Boards"), Math.min(2, s.boards) + "/2")]).join("");
    stock !== this.lastSig && (q(".jr-stock").innerHTML = stock, this.lastSig = stock);
    let surface = q(".jr-surface"), enabled = job.working && !job.used;
    surface.setAttribute("aria-disabled", String(!enabled)), surface.setAttribute("aria-label", W("Сделать проход рубанком", "Make a planing pass")), surface.classList.toggle("jr-unavailable", !enabled && !this.drag), q(".jr-progress i").style.transform = "scaleX(" + Math.min(1, job.t / job.duration) + ")";
    let hint = enabled ? W("Проведите рубанком вправо до риски", "Slide the plane right to the mark") : job.working ? W("Плотник завершает работу", "The joiner is finishing") : job.full ? W("Освободите место на выдаче", "Clear the output rack") : isTable ? s.dryOak < 2 ? s.oak ? W("Доски сохнут под навесом", "Boards are drying in the shed") : W("Привезите доски на речной склад", "Bring planks to the river depot") : W("Привезите слиток для скоб", "Bring an ingot for brackets") : W("Срубите лиственницу или привезите две доски", "Fell a larch or deliver two planks");
    set(q(".jr-feedback"), this.result?.until > performance.now() ? this.result.text : hint), set(q(".jr-output span"), isTable ? W("Сборка стола", "Table assembly") : W("Обработка балки", "Shaping the beam")), set(q(".jr-output b"), job.working ? Math.max(1, Math.ceil(job.duration - job.t)) + W(" с", "s") : W("Ожидание", "Waiting"));
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 135, this.el?.isConnected && this.hud.sheetKind === "river-bench" && this.paint();
    let place = !this.blocked() && campJoinStation(this.g);
    !!place === this.local.hidden && (this.local.hidden = !place);
    let cart = place === "bench" && !!RiverLogic.siteState(this.g)?.carry;
    this.local.toggleAttribute("data-loaded-table", cart);
    let name = place + "|" + qa() + "|" + cart;
    if (!place || name === this.localKey) return;
    this.localKey = name;
    let depot = place === "depot";
    this.local.querySelector("i").innerHTML = depot ? Mt.ingot : it.plank, this.local.querySelector("b").textContent = depot ? estateWords("Речной склад", "River depot") : cart ? estateWords("Верстак", "Bench") : estateWords("К верстаку", "Joiner’s bench");
  }
}, CampPrecisionStrike = class {
  constructor(game, play, parent, blocked) {
    this.game = game, this.play = play, this.blocked = blocked, this.cycles = /* @__PURE__ */ new WeakMap();
    let button = this.button = document.createElement("button");
    button.type = "button", button.className = "camp-strike", button.hidden = !0, button.innerHTML = '<span class="cs-tool" aria-hidden="true">' + it.axe + '</span><span class="cs-content"><strong></strong><span class="cs-track" aria-hidden="true"><i></i><b></b></span><small class="cs-hint"></small></span><kbd aria-hidden="true">␣</kbd>', this.title = button.querySelector("strong"), this.hint = button.querySelector("small"), this.marker = button.querySelector(".cs-track b"), this.motion = typeof matchMedia == "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null, button.addEventListener("click", () => this.attempt()), window.addEventListener("keydown", (event) => {
      event.code !== "Space" || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented || button.hidden || event.target !== button && event.target?.closest?.("button,a,input,select,textarea,[contenteditable=true],[role=dialog]") || this.current() && (event.preventDefault(), this.attempt());
    }), parent.appendChild(button);
    let lesson = parent.querySelector(".camp-lesson");
    lesson && typeof ResizeObserver < "u" && (this.lessonSize = new ResizeObserver(() => {
      lesson.hidden || parent.style.setProperty("--camp-tip-above", Math.ceil(lesson.getBoundingClientRect().height) + 27 + "px");
    }), this.lessonSize.observe(lesson));
  }
  current() {
    let g = this.game, tree = g.axe.target, h = g.world.hero;
    if (!tree || tree.state !== "grown" || !g.axe.active || !g.isBuilt("workbench") || g.bagFull() || g.heroLocked() || h.speed > 0.35 || this.blocked() || Math.hypot(h.x - tree.x, h.z - tree.z) > g.axeDef.radius + tree.r + 0.03) return null;
    let cycle = this.cycles.get(tree);
    if (!cycle) {
      let duration = Math.max(1.08, Math.min(1.6, 2.5 / g.axeDef.hitsPerSec));
      cycle = { start: g.time, duration, used: -1, result: "" }, this.cycles.set(tree, cycle);
    }
    let beat = Math.max(0, (g.time - cycle.start) / cycle.duration), id2 = Math.floor(beat), phase = beat - id2;
    return { tree, cycle, id: id2, phase, ready: phase >= 0.4 && phase <= 0.77 };
  }
  attempt() {
    let st = this.current();
    if (!st || this.button.hidden || st.tree !== this.shownTree || st.id === st.cycle.used) return !1;
    if (this.hint.hidden = !0, st.cycle.used = st.id, st.cycle.result = st.ready ? "good" : "late", st.ready) {
      let g = this.game, h = g.world.hero, tree = st.tree, dmg = Math.min(tree.hp, tree.maxHp * 0.24, Math.max(0.55, g.axeDef.dps * (g.bonus.treeDmg || 1) * 0.55));
      tree.hp = Math.max(0, tree.hp - dmg), tree.hitT = 0.18, g.events.push({ type: "hit", tree, dmg }), tree.hp === 0 && g.fellTree(tree, h.x, h.z, 0);
      let dx2 = h.x - tree.x, dz = h.z - tree.z, d = Math.hypot(dx2, dz) || 1;
      this.play.vfx.spawn(5, tree.x + dx2 / d * 0.22, 0.72, tree.z + dz / d * 0.22, { col: ["#ffd588", "#f8e9a4"], speed: 1.55, up: 1.4, life: 0.4, size: 0.75, g: 3 }), this.play.ui.pop(tree.x, 1.45, tree.z, qa() === "ru" ? "Точно!" : "Clean cut!", "");
    }
    return this.tick(), !0;
  }
  tick() {
    let st = this.current();
    if (this.shownTree = st?.tree, !st) {
      this.button.hidden || (this.button.hidden = !0);
      return;
    }
    let ru2 = qa() === "ru", held = st.id === st.cycle.used, state = held ? st.cycle.result : st.ready ? "ready" : "aim", reduced = !!this.motion?.matches, sig = ru2 + "|" + state + "|" + reduced;
    this.labelState !== sig && (this.labelState = sig, this.button.dataset.state = state, this.hint.hidden || (this.hint.textContent = reduced ? ru2 ? "Нажмите при слове «Бей!»" : "Press when it says Strike!" : ru2 ? "Нажмите в золотой зоне" : "Tap in the gold zone"), this.title.textContent = held ? state === "good" ? ru2 ? "Точно!" : "Clean cut!" : ru2 ? "Мимо" : "Missed" : reduced ? st.ready ? ru2 ? "Бей!" : "Strike!" : ru2 ? "Прицельтесь" : "Get ready" : ru2 ? "Точный удар" : "Precision cut", this.button.setAttribute("aria-label", ru2 ? "Точный удар. Нажмите в золотой зоне. На клавиатуре — пробел." : "Precision cut. Press in the gold zone. Use Space on a keyboard."), this.button.title = ru2 ? "Нажмите, когда метка войдёт в золотую зону" : "Press when the marker reaches the gold zone"), reduced || (this.marker.style.left = (st.phase * 100).toFixed(1) + "%"), this.button.hidden = !1;
  }
}, AS = class {
  constructor(t) {
    this.surface = t, this.base.className = "joy", this.knob.className = "joy-knob", this.base.appendChild(this.knob), document.getElementById("ui").appendChild(this.base), t.addEventListener("pointerdown", this.down, { passive: !1 }), window.addEventListener("pointermove", this.move, { passive: !1 }), window.addEventListener("pointerup", this.up), window.addEventListener("pointercancel", this.up), window.addEventListener("blur", () => {
      this.keys.clear(), this.release();
    }), document.addEventListener("focusin", (e) => {
      e.target?.closest?.(".sheet-wrap,.select,.river-details,dialog[open]") && (this.keys.clear(), this.release());
    }), window.addEventListener("keydown", (e) => {
      let i = this.keyName(e.code);
      !i || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.target?.closest?.(".sheet-wrap,.select,.river-details,dialog[open],input,textarea,select,[contenteditable=true]") || document.querySelector(".sheet-wrap,.select,dialog[open]") || (this.keys.add(i), e.preventDefault());
    }), window.addEventListener("keyup", (e) => {
      let i = this.keyName(e.code);
      i && this.keys.delete(i);
    });
  }
  input = { x: 0, y: 0 };
  lastMoveAt = 0;
  movedOnce = !1;
  base = document.createElement("div");
  knob = document.createElement("div");
  id = null;
  bx = 0;
  by = 0;
  keys = /* @__PURE__ */ new Set();
  override = null;
  enabled = !0;
  keyName(t) {
    switch (t) {
      case "KeyW":
      case "ArrowUp":
        return "u";
      case "KeyS":
      case "ArrowDown":
        return "d";
      case "KeyA":
      case "ArrowLeft":
        return "l";
      case "KeyD":
      case "ArrowRight":
        return "r";
    }
    return null;
  }
  down = (t) => {
    !this.enabled || this.id !== null || t.pointerType === "mouse" && t.button !== 0 || t.clientY < innerHeight * nt.joystick.topBlockFrac || (t.preventDefault(), this.id = t.pointerId, this.bx = t.clientX, this.by = t.clientY, this.place(0, 0), this.base.classList.add("on"));
  };
  move = (t) => {
    if (t.pointerId !== this.id) return;
    t.preventDefault();
    let e = nt.joystick, i = t.clientX - this.bx, n = t.clientY - this.by, s = Math.hypot(i, n);
    if (s > e.travel) {
      let r = (s - e.travel) / s;
      this.bx += i * r, this.by += n * r, i = t.clientX - this.bx, n = t.clientY - this.by, s = e.travel;
    }
    if (this.place(i, n), s < e.deadZone) {
      this.input.x = this.input.y = 0;
      return;
    }
    let o = Math.min(1, (s - e.deadZone) / (e.travel - e.deadZone));
    this.input.x = i / s * o, this.input.y = -n / s * o;
  };
  up = (t) => {
    t.pointerId === this.id && this.release();
  };
  release() {
    this.id = null, this.input.x = this.input.y = 0, this.base.classList.remove("on");
  }
  place(t, e) {
    this.base.style.transform = `translate(${this.bx}px, ${this.by}px)`, this.knob.style.transform = `translate(${t}px, ${e}px)`;
  }
  read(t) {
    let e = this.input.x, i = this.input.y;
    if (this.override) ({ x: e, y: i } = this.override);
    else if (this.id === null && this.keys.size) {
      e = (this.keys.has("r") ? 1 : 0) - (this.keys.has("l") ? 1 : 0), i = (this.keys.has("u") ? 1 : 0) - (this.keys.has("d") ? 1 : 0);
      let n = Math.hypot(e, i) || 1;
      e /= n, i /= n;
    }
    return Math.hypot(e, i) > 0.05 && (this.lastMoveAt = t, this.movedOnce = !0), { x: e, y: i };
  }
}, fS = { lodge: { icon: Qt.lodge, chain: [["meat", "log_pine"], ["meat_smoked"]] }, spinning: { icon: Qt.spinning, chain: [["wool", "wool"], ["yarn"]] }, warehouse2: { icon: Qt.warehouse2, chain: [["log_pine"], ["up"]] }, path_birch: { icon: Qt.path, chain: [["log_birch"], ["coin"]] }, pad_wool: { icon: Qt.wool, chain: [["wool"], ["coin"]] }, pad_yarn: { icon: Qt.yarn, chain: [["yarn"], ["coin"]] }, pad_fur: { icon: Qt.fur, chain: [["fur"], ["coin"]] }, pad_smoked: { icon: Qt.smoked, chain: [["smoked_meat"], ["coin"]] }, cashier_hire: { icon: Qt.cashier, chain: [["cashier"], ["coin"]] }, porter_hire: { icon: Qt.porter, chain: [["porter"], ["log_pine"]] }, lumberjack2_hire: { icon: it.axe, chain: [["lumberjack"], ["log_pine"]] }, sawmill2: { icon: it.plank, chain: [["log_pine"], ["up"]] }, lodge2: { icon: Qt.lodge, chain: [["meat_smoked"], ["up"]] }, spinning2: { icon: Qt.spinning, chain: [["yarn"], ["up"]] }, hut2: { icon: Qt.porter, chain: [["porter"], ["up"]] }, gate_oak: { icon: Mt.gateOak, chain: [["plank_pine"], ["log_oak"]] }, gate_spruce: { icon: Mt.gateSpruce, chain: [["plank_oak"], ["log_spruce"]] }, tannery: { icon: Mt.tannery, chain: [["hide", "log_oak"], ["leather"]] }, jam: { icon: Mt.cookhouse, chain: [["berry", "berry", "log_pine"], ["jam"]] }, charcoal: { icon: Mt.charcoal, chain: [["log_pine", "log_pine"], ["coal"]] }, smelter: { icon: Mt.smelter, chain: [["ore", "coal"], ["ingot"]] }, fwd_oak: { icon: Mt.fwd, chain: [["log_oak"], ["up"]] }, fwd_spruce: { icon: Mt.fwd, chain: [["log_spruce"], ["up"]] }, warehouse3: { icon: Qt.warehouse2, chain: [["log_oak"], ["up"]] }, sawmill3: { icon: it.plank, chain: [["log_oak"], ["plank_oak"]] }, sawmill4: { icon: it.plank, chain: [["log_spruce"], ["plank_spruce"]] }, lodge3: { icon: Qt.lodge, chain: [["meat_smoked"], ["up"]] }, hut3: { icon: Qt.porter, chain: [["porter"], ["up"]] }, hut4: { icon: Qt.porter, chain: [["porter"], ["up"]] }, picker_hire: { icon: Mt.picker, chain: [["picker"], ["berry"]] }, hunter_hire: { icon: Mt.hunter, chain: [["hunter"], ["meat"]] }, miner_hire: { icon: Mt.miner, chain: [["miner"], ["ore"]] }, lumberjack3_hire: { icon: it.axe, chain: [["lumberjack"], ["log_oak"]] }, sign: { icon: Mt.sign, chain: [["coin"], ["up"]] }, sign2: { icon: Mt.sign, chain: [["coin"], ["up"]] }, sign3: { icon: Mt.sign, chain: [["coin"], ["up"]] }, sign4: { icon: Mt.sign, chain: [["coin"], ["up"]] }, sign5: { icon: Mt.sign, chain: [["coin"], ["up"]] } }, pS = (a) => a === "coin" ? it.coin : a === "up" ? it.up : Qt[a] ?? Mt[a] ?? ia(a), Hi = (a) => {
  let t = document.createElement("div");
  return t.innerHTML = a.trim(), t.firstElementChild;
};
function campGearTile45(tab, offer, translate) {
  let tile = tab.querySelector(".p45-tier"), startsEquipped = ["axe", "bag", "boots"].includes(offer.kind), rank = offer.level + (startsEquipped ? 1 : 0), max = { axe: B.axes.length, bag: B.bag.caps.length, boots: B.hero.bootsSpeeds.length, hunt: B.hunt.length - 1, pick: B.pick.length - 1, armor: B.armor.length - 1 }[offer.kind], unit = translate("Ур. ", "Lv. ");
  tile.textContent = unit + rank, max > 0 && (tile.setAttribute("title", unit + rank + " / " + max), tile.style.setProperty("--p45-progress", Math.min(100, 100 * rank / max) + "%")), offer.gate && !offer.max && (tile.textContent = translate("Закрыто", "Locked"));
}
function campSwitch45(id2, items) {
  let group = document.createElement("nav");
  group.className = "p45-switch", group.setAttribute("aria-label", id2);
  for (let item of items) {
    let btn = document.createElement("button");
    btn.type = "button", btn.dataset.p45 = item.id, btn.textContent = item.title, item.active ? (btn.setAttribute("aria-current", "page"), btn.disabled = !0) : btn.addEventListener("click", item.go), group.appendChild(btn);
  }
  return group;
}
function campBookSwitch45(hud, wrap, active, unlocked = !0) {
  if (!hud.openJournal45 || !hud.onDaily || !unlocked) return;
  let w = estateWords, nav = campSwitch45(w("Книга лагеря", "Camp book"), [
    { id: "journal", title: w("Дневник", "Journal"), active: active === "journal", go: () => hud.openJournal45() },
    { id: "daily", title: w("Задания дня", "Daily quests"), active: active === "daily", go: () => hud.onDaily() }
  ]);
  wrap.querySelector(".sheet-h").after(nav);
}
function campMillSwitch45(holder, active, go2) {
  let w = estateWords, nav = campSwitch45(w("Лесопильный двор", "Sawmill yard"), [
    { id: "crew", title: w("Бригада", "Crew"), active: active === "crew", go: go2 },
    { id: "mill", title: w("Пилорама", "Sawmill"), active: active === "mill", go: go2 }
  ]);
  holder.after(nav);
}
function campDailyHeader45(sheet, quests, chest, reset) {
  if (!chest || !quests.length) return;
  let root = sheet.querySelector(".q-chest");
  if (!root) return;
  let title = document.createElement("div");
  title.className = "p45-chest-copy";
  let label = document.createElement("b");
  label.textContent = estateWords("Сундук дня", "Daily chest"), title.appendChild(label);
  let time = sheet.querySelector(".q-reset");
  time && title.appendChild(time);
  let progress = document.createElement("progress");
  progress.value = quests.filter((q) => q.done || q.claimed).length, progress.max = quests.length, progress.setAttribute("aria-label", label.textContent), title.appendChild(progress), root.querySelector(".q-chest-ico").after(title), sheet.querySelector(".ups.quests").before(root);
}
function campMapGrove45(district, bounds) {
  let [x, z, w, h] = bounds;
  if (Math.min(w, h) < 12) return "";
  let type = fieldMapTypes[district.id], field = type === "meadow", seed = 0;
  for (let char of district.id) seed = Math.imul(seed, 31) + char.charCodeAt(0) >>> 0;
  let random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0, seed / 4294967296), art = "", sites = field ? [[0.13, 0.27], [0.82, 0.8]] : [[0.17, 0.3], [0.77, 0.76], [0.76, 0.22], [0.24, 0.74]];
  for (let [u, v] of sites) {
    let positions = Array.from({ length: field ? 4 : 7 }, () => [u + (random() - 0.5) * 0.2, v + (random() - 0.5) * 0.19, 0.68 + random() * 0.51, random()]).sort((a, b) => a[1] - b[1]);
    for (let [px2, pz, scale, t] of positions) {
      let k = Math.min(Math.min(w, h) * 0.044, 1.3) * scale, shape = field || district.id === "oak" || district.id === "birch" ? "round" : "fir";
      art += '<use href="#p45-map-' + shape + '" transform="translate(' + (x + px2 * w).toFixed(2) + " " + (z + pz * h).toFixed(2) + ") scale(" + k.toFixed(2) + ')" style="color:' + (t < 0.5 ? "#396746" : "#477551") + '"/>';
    }
  }
  return '<g class="p45-groves" aria-hidden="true" pointer-events="none">' + art + "</g>";
}
var campMapDefs45 = '<defs><linearGradient id="p45-open" x2=".8" y2="1"><stop stop-color="#b3cf87"/><stop offset=".52" stop-color="#a1bd76"/><stop offset="1" stop-color="#73985e"/></linearGradient><linearGradient id="p45-field" x2=".8" y2="1"><stop stop-color="#c7d08d"/><stop offset="1" stop-color="#91ad6c"/></linearGradient><g id="p45-map-fir"><ellipse cx=".65" cy=".96" rx="1.35" ry=".42" fill="#526942" opacity=".34"/><path d="M-.18 1.04V-.25h.36v1.29Z" fill="#85673f"/><path d="M0-2.35.68-.87H.42l.71 1.12H.83l.57.77Q.13 1.44-1.34.96l.65-.82H-.99l.67-1.02h-.3Z" fill="currentColor"/><path d="M0-2.35-.13-.85l-.36.12.44.04L-.24.07l-.54.19.71-.03-.18.82-.96-.11.6-.8H-.99l.67-1.02h-.3Z" fill="#a1b877" opacity=".7"/></g><g id="p45-map-round"><ellipse cx=".55" cy=".96" rx="1.54" ry=".42" fill="#556c43" opacity=".32"/><path d="m-.17 1.17.07-1.5h.35l.16 1.51Z" fill="#856b47"/><path d="M-1.54-.42q-.12-.8.58-1.1.25-1.11 1.17-.96.84-.09 1.06.75.88.44.64 1.23.15.91-.69 1.03-.49.51-1.29.23-.96.32-1.17-.45-.55-.16-.3-.73Z" fill="currentColor"/><path d="M-1.15-.75q.02-.57.59-.68.28-.63.86-.59.52-.04.69.4-.65-.02-.78.44-.83-.21-.96.62Z" fill="#aac482" opacity=".85"/></g></defs>';
function campMapLabel45(drawing, place) {
  let svg = drawing.firstElementChild, bounds = svg.viewBox.baseVal, pin = drawing.querySelector('.em-pin[aria-pressed="true"]');
  if (!pin) return;
  let projected = pin.transform.baseVal.getItem(0).matrix, label = document.createElementNS("http://www.w3.org/2000/svg", "text"), size = bounds.width * 0.034, span = Math.min(bounds.width * 0.42, place.name.length * size * 0.29);
  label.setAttribute("class", "p45-map-label"), label.setAttribute("aria-hidden", "true"), label.setAttribute("x", Math.max(bounds.x + span + 1, Math.min(bounds.x + bounds.width - span - 1, projected.e))), label.setAttribute("y", Math.max(bounds.y + size, Math.min(bounds.y + bounds.height - size * 0.4, projected.f + 4 + size))), label.setAttribute("font-size", size), label.setAttribute("stroke-width", size * 0.17), label.textContent = place.name, svg.appendChild(label);
}
function campFocusSheet(owner, wrapper, previousControl) {
  let sheet = wrapper.querySelector(".sheet"), title = sheet.querySelector(".sheet-h h2"), close = sheet.querySelector('[data-k="close"]');
  title && (title.id = "camp-sheet-title", sheet.setAttribute("aria-labelledby", title.id));
  for (let row of sheet.querySelectorAll(".row")) {
    let choices = row.querySelector(".opts"), heading = row.querySelector(".row-h");
    if (!(!choices || !heading)) {
      choices.setAttribute("role", "group"), choices.setAttribute("aria-label", heading.textContent.trim());
      for (let choice of choices.querySelectorAll(".opt")) choice.setAttribute("aria-pressed", String(choice.classList.contains("on")));
    }
  }
  wrapper.dataset.k === "quests-sheet" && campBookSwitch45(owner, wrapper, "daily");
  let backOrClose = () => (sheet.querySelector(".sheet-h > .eh46-back:not([hidden]):not(:disabled)") || close)?.click(), invoker = document.activeElement;
  owner.sheetInvoker = invoker && !wrapper.contains(invoker) && invoker.tagName !== "BODY" ? invoker : null;
  let focus = close;
  if (previousControl) {
    let match = Array.from(sheet.querySelectorAll("button")).find((b) => previousControl.length && previousControl.every(([key, val]) => b.dataset[key] === val));
    match && (focus = match);
  }
  if (focus?.focus({ preventScroll: !0 }), sheet.matches(".dep38-sheet,.fy49-sheet,.ns48-sheet,.shop47-sheet,.eh46-sheet,.inn44-sheet,.rf43-sheet,.sl42-sheet,.join41-sheet,.mk40-sheet,.ex39-sheet,.hg38-sheet,.ck-sheet,.hp35-sheet,.hr-sheet,.ranger36-sheet,.fb37-sheet,.tv37-sheet")) {
    let handle = new AbortController();
    owner.huntSheetKeys = handle, document.addEventListener("keydown", (event) => {
      if (!(owner.sheet !== wrapper || wrapper.contains(event.target) || document.querySelector("dialog[open]")) && !(event.key !== "Escape" && event.key !== "Tab"))
        if (event.preventDefault(), event.stopPropagation(), event.key === "Escape")
          backOrClose(), document.activeElement === document.body && document.querySelector(".camp-journal-button:not([hidden])")?.focus({ preventScroll: !0 });
        else {
          let controls = [...sheet.querySelectorAll("button:not(:disabled)")].filter((el2) => el2.getClientRects().length);
          (event.shiftKey ? controls.at(-1) : controls[0])?.focus({ preventScroll: !0 });
        }
    }, { capture: !0, signal: handle.signal });
  }
  wrapper.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault(), e.stopPropagation(), backOrClose(), sheet.matches(".dep38-sheet,.fy49-sheet,.ns48-sheet,.shop47-sheet,.eh46-sheet,.inn44-sheet,.rf43-sheet,.sl42-sheet,.join41-sheet,.mk40-sheet,.ex39-sheet,.hg38-sheet,.ck-sheet,.hp35-sheet,.hr-sheet,.ranger36-sheet,.fb37-sheet,.tv37-sheet") && document.activeElement === document.body && document.querySelector(".camp-journal-button:not([hidden])")?.focus({ preventScroll: !0 });
      return;
    }
    if (e.key !== "Tab") return;
    let buttons = Array.from(sheet.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),summary,[tabindex="0"]')).filter((el2) => el2.getClientRects().length > 0), end = e.shiftKey ? buttons[0] : buttons[buttons.length - 1];
    end && document.activeElement === end && (e.preventDefault(), (e.shiftKey ? buttons[buttons.length - 1] : buttons[0]).focus());
  });
}
var campBenchArt = { axe: "assets/images/ui/img-3aa88e1491.webp", bag: "assets/images/ui/img-bdeb9b0b81.webp", boots: "assets/images/ui/img-657ecd1c0c.webp" };
function campStarterChoice(g, kind) {
  return (kind === "axe" || kind === "bag" || kind === "boots") && g.isBuilt("workbench") && !g.up.axe && !g.up.bag && !g.up.boots;
}
function campNextGearGate(g, kind) {
  if (g.upgradeOpen(kind)) return "";
  let step = B.upgradeUnlockLevel[kind]?.[g.up[kind] + 1];
  return step && !g.isBuilt(step) ? estateBld(step) : estateBld(B.upgradeUnlock[kind] || "workbench");
}
function campGearOffer(g, kind) {
  let offer = g.offer(kind), level = g.up[kind] || 0, w = estateWords, names = { axe: w("Топор", "Axe"), bag: w("Рюкзак", "Pack"), boots: w("Сапоги", "Boots"), hunt: w("Охота", "Hunting"), pick: w("Кирка", "Pickaxe"), armor: w("Защита", "Armor") }, def = { axe: B.axes, hunt: B.hunt, pick: B.pick, armor: B.armor }[kind], old = def?.[level], next = def?.[Math.min(level + 1, def.length - 1)], title = names[kind], icon = { axe: I2[1], bag: it.bag, boots: it.boots, hunt: Qt.club, pick: Mt.pick, armor: Mt.armor }[kind], art = kind === "bag" || kind === "boots" ? kind : null, from = offer.from, to2 = offer.to, stat = { axe: w("Урон дереву в секунду", "Tree damage per second"), bag: w("Мест в рюкзаке", "Pack capacity"), boots: w("Скорость без груза, м/с", "Unladen speed, m/s"), hunt: w("Урон зверю в секунду", "Animal damage per second"), pick: w("Урон камню в секунду", "Rock damage per second"), armor: w("Запас здоровья", "Health") }[kind], extra = "";
  if (next) {
    let nameKey = (kind === "hunt" ? "wb." : "wb." + kind + "_") + next.id;
    St(nameKey) !== nameKey && (title = St(nameKey));
  }
  if (kind === "axe") {
    icon = F2[next.id] || icon, next.id === "stone" && (art = "axe");
    let damage = (tool) => tool.dps * tool.n * g.bonus.treeDmg * (g.campJournal?.trade === "axe" ? 1.25 : 1);
    from = damage(old), to2 = damage(next), next.sharp && (extra = w("Заточка ", "Sharpening ") + next.sharp);
  } else if (kind === "hunt")
    from = (level ? old.dps : g.axeDef.dps) * g.bonus.animalDmg, to2 = next.dps * g.bonus.animalDmg, extra = w("Дальность ", "Reach ") + next.radius.toLocaleString(qa()) + w(" м", " m");
  else if (kind === "boots") {
    let k = g.campJournal?.trade === "trail" ? 1.12 : 1;
    from *= k, to2 *= k;
  } else kind === "armor" && next.id === "furhat" && (icon = Mt.furhat, extra = w("Время оглушения −50%", "Stun duration −50%"));
  let materials = Object.entries(offer.items || {}).filter(([, need]) => need > 0).map(([id2, need]) => ({ id: id2, need, have: g.bagCount(id2) })), gate = campNextGearGate(g, kind), free = campStarterChoice(g, kind), can = !gate && !offer.max && g.coins >= offer.price && materials.every((m) => m.have >= m.need);
  return { ...offer, kind, level, title, icon, art, stat, extra, small: names[kind], gate, free, materials, can, fromValue: from, toValue: to2 };
}
function campOpenGearBench(hud, g, buy) {
  if ((g.journeyWalk?.quarry === "sledBench" || g.rangerArrival === "sledBench") && hud.openTravois)
    return;
  if (g.huntBenchOrder && g.huntBenchPack && hud.openHuntPack) {
    g.huntBenchOrder = !1, g.huntBenchPack = !1, hud.openHuntPack("hide");
    return;
  }
  if (g.huntBenchOrder && hud.openHuntingDesk) {
    g.huntBenchOrder = !1, hud.openHuntingDesk();
    return;
  }
  let w = estateWords, types = Gt.upgradeKinds(g), selected = types.includes(hud.campLastTool) ? hud.campLastTool : "axe";
  types.includes(selected) || (selected = types[0]);
  let wrap = hud.mountSheet("workbench", it.hammer, St("wb.title"), `
    <button type="button" class="hr-entry" data-gear-hunt>${w("Охотничий стол · ружьё", "Hunting lodge · rifle")}</button><button type="button" class="hr-entry tv37-entry" data-gear-sled></button><div class="wbv-picker" role="group"></div>
    <div class="wbv-display"><div class="wbv-grain"></div><div class="wbv-object" aria-hidden="true"></div><div class="wbv-caption"><span></span><strong></strong><small></small></div></div>
    <div class="wbv-summary"><span></span><strong></strong></div>
    <div class="wbv-cost"></div><p class="wbv-note" aria-live="polite"></p><button type="button" class="wbv-buy"></button>`, "wbv"), sledEntry = wrap.querySelector("[data-gear-sled]");
  sledEntry.hidden = !campTravoisEligible(g) && !g.travois?.owned, sledEntry.textContent = campTravoisLink(g), sledEntry.onclick = () => hud.openTravois?.(), wrap.querySelector("[data-gear-hunt]").onclick = () => hud.openHuntingDesk?.();
  let pick = wrap.querySelector(".wbv-picker"), object = wrap.querySelector(".wbv-object"), caption = wrap.querySelector(".wbv-caption"), summary = wrap.querySelector(".wbv-summary"), cost = wrap.querySelector(".wbv-cost"), note = wrap.querySelector(".wbv-note"), button = wrap.querySelector(".wbv-buy");
  pick.setAttribute("aria-label", w("Снаряжение", "Equipment"));
  let number = (n) => Number(n.toFixed(2)).toLocaleString(qa()), previous = "", artCache = "", notice = "", holdUntil = 0;
  for (let type of types) {
    let tab = document.createElement("button");
    tab.type = "button", tab.dataset.tool = type;
    let glyph = document.createElement("i");
    glyph.setAttribute("aria-hidden", "true");
    let title = document.createElement("span"), tier = document.createElement("small");
    tier.className = "p45-tier", tab.append(glyph, title, tier), pick.appendChild(tab), tab.addEventListener("click", () => {
      selected = type, hud.campLastTool = type, notice = "", refresh(!0);
    });
  }
  function refresh(force = !1) {
    if (!wrap.isConnected) return;
    let offers = types.map((type) => campGearOffer(g, type)), o = offers.find((item) => item.kind === selected), signature = JSON.stringify([selected, g.coins, offers.map((v) => [v.level, v.gate, v.price, v.can, v.materials, v.free]), notice]);
    if (!force && signature === previous) return;
    previous = signature, [...pick.children].forEach((tab, i) => {
      let v = offers[i];
      tab.setAttribute("aria-pressed", String(v.kind === selected)), tab.dataset.locked = v.gate && !v.max ? "1" : "0", tab.title = v.small, campGearTile45(tab, v, w), tab.dataset.iconLevel !== String(v.level) && (tab.firstChild.innerHTML = v.icon, tab.querySelector("span").textContent = v.small, tab.dataset.iconLevel = String(v.level));
    });
    let artKey = o.art || selected + "-" + o.level;
    artCache !== artKey && (artCache = artKey, object.dataset.art = o.art || selected, object.innerHTML = o.art ? '<img alt="" draggable="false">' : o.icon, o.art && (object.firstChild.src = campBenchArt[o.art])), caption.firstElementChild.textContent = o.free ? w("ПЕРВОЕ УЛУЧШЕНИЕ", "FIRST UPGRADE") : w("СНАРЯЖЕНИЕ", "EQUIPMENT"), caption.querySelector("strong").textContent = o.title, caption.lastElementChild.textContent = o.extra || w("Ступень ", "Tier ") + (o.max ? o.level + 1 : o.level + 2), !o.extra && ["hunt", "pick", "armor"].includes(o.kind) && (caption.lastElementChild.textContent = w("Ступень ", "Tier ") + (o.max ? o.level : o.level + 1)), summary.firstElementChild.textContent = o.stat, summary.lastElementChild.innerHTML = o.max ? number(o.fromValue) : number(o.fromValue) + ' <i aria-hidden="true">→</i> <b>' + number(o.toValue) + "</b>", cost.replaceChildren();
    let price = (icon, label, need, have) => {
      let part = document.createElement("span");
      part.className = have >= need ? "is-full" : "is-short", part.innerHTML = '<i aria-hidden="true">' + icon + "</i><b>" + number(Math.min(have, need)) + " / " + number(need) + "</b>", part.setAttribute("aria-label", label + " " + number(have) + " / " + number(need)), part.title = label, cost.appendChild(part);
    };
    if (!o.free && !o.max) {
      o.price && price(it.coin, w("Монеты", "Coins"), o.price, g.coins);
      for (let m of o.materials) price(ia(m.id), estateItem(m.id), m.need, m.have);
    }
    cost.hidden = !cost.childElementCount, note.textContent = notice || (o.max ? w("Достигнута последняя ступень.", "Final tier reached.") : o.free ? w("Выберите один подарок мастерской.", "Choose one gift from the workbench.") : o.gate ? w("Откроется после постройки «", "Build “") + o.gate + w("».", "” to unlock.") : o.materials.some((m) => m.have < m.need) ? w("Принесите материалы в рюкзаке.", "Bring the required materials in your pack.") : g.coins < o.price ? w("До покупки осталось накопить ", "Save ") + number(o.price - g.coins) + w(" 🪙", " more coins.") : ""), note.hidden = !note.textContent, button.dataset.buy = selected, button.disabled = !o.can, button.setAttribute("aria-disabled", String(!o.can)), button.textContent = o.max ? w("Полностью улучшено", "Fully upgraded") : o.gate ? w("Пока закрыто", "Locked") : o.free ? w("Забрать в подарок", "Claim your gift") : w("Улучшить", "Upgrade");
  }
  button.addEventListener("click", () => {
    if (!(performance.now() < holdUntil)) {
      if (!buy(selected)) {
        refresh(!0);
        return;
      }
      hud.buildRibbon?.dataset.site === "workbench" && hud.buildRibbon.remove(), holdUntil = performance.now() + 480, notice = w("Улучшение установлено.", "Upgrade fitted."), refresh(!0), button.disabled && pick.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: !0 });
    }
  }), hud.refreshGear = refresh, refresh(!0);
}
function campBenchReveal254(hud, openBench) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "workbench",
    art: "assets/images/ui/img-325866fe34.webp",
    label: w("Новая постройка", "New building"),
    title: w("Верстак готов!", "Workbench complete!"),
    copy: w("Теперь можно улучшать инструменты.", "You can now upgrade your tools."),
    cta: w("К улучшениям", "View upgrades"),
    onDone: openBench
  });
}
function campPickerReveal255(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "picker",
    art: "assets/images/ui/img-0bde45574d.webp",
    label: w("Новый работник", "New worker"),
    title: w("Сборщица в лагере!", "The berry picker has arrived!"),
    copy: w("Сама собирает ягоды и относит их к варочной или на прилавок.", "She picks berries and brings them to the cookhouse or market stall."),
    cta: w("Отлично!", "Great!"),
    onDone
  });
}
function campMeatReveal256(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "meat-stall",
    art: "assets/images/ui/img-0612e655dc.webp",
    label: w("Новая постройка", "New building"),
    title: w("Мясной прилавок готов!", "The meat stall is ready!"),
    copy: w("Принеси мясо сюда. Выручку за продажи забирай в кассе.", "Bring meat here. Collect the proceeds at the till."),
    cta: w("Отлично!", "Great!"),
    onDone
  });
}
function campMillReveal257(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "sawmill",
    art: "assets/images/ui/img-00a8c1597a.webp",
    label: w("Новая постройка", "New building"),
    title: w("Лесопилка готова!", "The sawmill is ready!"),
    copy: w("Оставь брёвна на площадке подачи. Готовые доски появятся на соседнем настиле.", "Drop logs at the feed rack. Pick up the finished boards on the next deck."),
    cta: w("К носильщику", "Meet the porter"),
    onDone
  });
}
function campHutReveal258(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "woodcutter-hut",
    art: "assets/images/ui/img-54ba542379.webp",
    label: w("Новая постройка", "New building"),
    title: w("Дом лесоруба готов!", "The woodcutter’s home is ready!"),
    copy: w("Лесоруб сам рубит деревья и носит брёвна на лесопилку или на прилавок.", "The woodcutter fells trees and brings logs to the sawmill or log stall."),
    cta: w("К лесорубу", "Meet the woodcutter"),
    onDone
  });
}
function campBirchReveal259(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "birch-trail",
    art: "assets/images/ui/img-90f3579844.webp",
    label: w("Новая территория", "New area"),
    title: w("Берёзовая тропа открыта!", "The birch trail is open!"),
    copy: w("Руби берёзы в новой роще. Их брёвна можно распилить на берёзовые доски.", "Fell birches in the new grove. The sawmill can turn their logs into birch boards."),
    cta: w("К берёзам", "Walk to the grove"),
    onDone
  });
}
function campLodgeReveal260(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "hunting-lodge",
    art: "assets/images/ui/img-4d402d01ce.webp",
    label: w("Новая постройка", "New building"),
    title: w("Охотничий домик готов!", "The hunting lodge is ready!"),
    copy: w("Принеси мясо и дрова на две площадки. Копчёности появятся на отдельном настиле.", "Bring meat and firewood to the two input racks. Smoked meat goes to a separate deck."),
    cta: w("К коптильне", "Walk to the smokehouse"),
    onDone
  });
}
function campCashierReveal261(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "cashier",
    art: "assets/images/ui/img-19faf01137.webp",
    label: w("Новый работник", "New worker"),
    title: w("Кассир на смене!", "Your cashier is on duty!"),
    copy: w("Он обслуживает покупателей. Выручку забирай со стойки у кассы.", "The cashier serves customers. Collect the proceeds from the till counter."),
    cta: w("Открыть кассу", "Open the till"),
    onDone
  });
}
function campWarehouseReveal262(hud, onDone) {
  let w = estateWords, [before, after] = B.pads.warehouseCaps;
  return campUnlockCard255(hud, {
    kind: "warehouse-expansion",
    art: "assets/images/ui/img-bf234c1bfe.webp",
    label: w("Улучшение склада", "Warehouse upgrade"),
    title: w("Склад расширен!", "Warehouse expanded!"),
    copy: w("На основных торговых площадках теперь больше места.", "The main trading racks can now hold more stock."),
    metric: { before, after, label: w("мест на площадке", "slots per rack") },
    cta: w("К складу брёвен", "Walk to the log rack"),
    onDone
  });
}
function campSpinReveal263(hud, onDone) {
  let w = estateWords, input = B.spinning.woolPer;
  return campUnlockCard255(hud, {
    kind: "spinning-wheel",
    art: "assets/images/ui/img-8619e2e12c.webp",
    label: w("Новая постройка", "New building"),
    title: w("Прялка готова!", "The spinning wheel is ready!"),
    copy: w(
      "Положи шерсть на подачу: " + input + " порции дадут 1 моток. Покупатели сами заберут пряжу с выходного настила.",
      "Bring wool to the intake: " + input + " units make 1 skein. Buyers pick up the yarn from the output rack."
    ),
    cta: w("К прялке", "Walk to the spinning wheel"),
    onDone
  });
}
function campWoolReveal264(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "wool-stall",
    art: "assets/images/ui/img-e6abd40a8d.webp",
    label: w("Новая постройка", "New building"),
    title: w("Шерстяной прилавок готов!", "The wool stall is ready!"),
    copy: w("Здесь шерсть продаётся без переработки. Выручку забирай в кассе.", "Sell raw wool here. Collect the proceeds at the till."),
    cta: w("Отлично!", "Great!"),
    onDone
  });
}
function campYarnReveal265(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "first-yarn",
    art: "assets/images/ui/img-41c26985cf.webp",
    label: w("Первое производство", "First production"),
    title: w("Первая пряжа готова!", "Your first yarn is ready!"),
    copy: w("Моток уже на выходном настиле. Покупатели заберут его оттуда, переносить не нужно.", "The skein is already on the output rack. Buyers pick it up there; no extra trip needed."),
    cta: w("К настилу с пряжей", "Walk to the yarn rack"),
    onDone
  });
}
function campOakReveal266(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "oak-grove",
    art: "assets/images/ui/img-449f5f10cf.webp",
    label: w("Новая территория", "New area"),
    title: w("Дубрава открыта!", "The oak grove is open!"),
    copy: w("За воротами можно рубить дубы. Будь внимателен: в дубраве встречаются кабаны.", "Harvest oak beyond the gate. Watch for wild boars in the grove."),
    cta: w("В дубраву", "Walk to the oak grove"),
    onDone
  });
}
function campTanneryReveal267(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "tannery",
    art: "assets/images/ui/img-cc53082c69.webp",
    label: w("Новая постройка", "New building"),
    title: w("Дубильня готова!", "The tannery is ready!"),
    copy: w("Шкуру и дубовое бревно клади на разные площадки. Кожа появится на выходном настиле.", "Drop a hide and an oak log at the two input racks. Leather appears on the output deck."),
    cta: w("К дубильне", "Walk to the tannery"),
    onDone
  });
}
function campJamReveal268(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "jam-cookhouse",
    art: "assets/images/ui/img-bd62d5fb88.webp",
    label: w("Новая постройка", "New building"),
    title: w("Варочная готова!", "The cookhouse is ready!"),
    copy: w("Клади 3 порции ягод и 1 бревно на разные площадки. Банка варенья появится на выходном настиле.", "Drop 3 portions of berries and 1 log on separate pads. A jar of jam appears on the output deck."),
    cta: w("К варочной", "Walk to the cookhouse"),
    onDone
  });
}
function campPorterReveal269(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "porter-hire",
    art: "assets/images/ui/img-266a800138.webp",
    label: w("Новый работник", "New worker"),
    title: w("Носильщик в лагере!", "A new porter is here!"),
    copy: w("Он развозит грузы по лагерю. Назначь маршрут, например с брёвнами на лесопилку.", "This porter carries goods around camp. Pick a route, such as taking logs to the sawmill."),
    cta: w("К носильщику", "Meet the porter"),
    onDone
  });
}
function campHut2Reveal270(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "hut-expansion",
    art: "assets/images/ui/img-663125817d.webp",
    label: w("Улучшение · Уровень 2", "Upgrade · Level 2"),
    title: w("Дом лесорубов расширен!", "The woodcutters’ cabin is bigger!"),
    copy: w("Теперь можно нанять ещё одного лесоруба за 1000 монет.", "You can now hire one more woodcutter for 1,000 coins."),
    cta: w("К дому лесорубов", "Walk to the cabin"),
    onDone
  });
}
function campLumberjack2Reveal271(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "second-woodcutter",
    art: "assets/images/ui/img-76ad6e29d4.webp",
    label: w("Новый работник", "New worker"),
    title: w("Второй лесоруб в лагере!", "A second woodcutter joins camp!"),
    copy: w("Теперь работают двое. В артели можно выбрать, какие деревья будет рубить каждый.", "Two woodcutters are on the job. Choose which trees each one should cut in the crew menu."),
    cta: w("К лесорубу", "Meet the woodcutter"),
    onDone
  });
}
function campSignReveal272(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "trade-sign",
    art: "assets/images/ui/img-94e99487b6.webp",
    label: w("Новая постройка", "New building"),
    title: w("Торговая вывеска готова!", "The shop sign is up!"),
    copy: w("Покупатели приходят чаще. Цены выше на 10% с округлением до целой монеты.", "Customers come more often. Base sale prices are up 10% before rounding."),
    cta: w("Открыть кассу", "Open the till"),
    onDone
  });
}
function campHunterReveal273(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "hunter-hire",
    art: "assets/images/ui/img-bf77b27cfd.webp",
    label: w("Новый работник", "New worker"),
    title: w("Охотник в лагере!", "The hunter joins camp!"),
    copy: w("Он сам ходит на охоту и приносит добычу в лагерь. В артели видно, чем он занят.", "He hunts on his own and brings his catch to camp. See what he is doing in the crew menu."),
    cta: w("К охотнику", "Meet the hunter"),
    onDone
  });
}
function campSpruceReveal274(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "spruce-grove",
    art: "assets/images/ui/img-ce6ce91346.webp",
    label: w("Новая территория", "New area"),
    title: w("Ельник открыт!", "The spruce grove is open!"),
    copy: w("За воротами начинается тропа к елям. Руби их, чтобы добывать еловые брёвна.", "The trail beyond the gate leads to the spruces. Chop them for spruce logs."),
    cta: w("В Ельник", "Walk to the spruce grove"),
    onDone
  });
}
function campSpruceDepotReveal275(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "spruce-depot",
    art: "assets/images/ui/img-14f0c6cf7c.webp",
    label: w("Новая постройка", "New building"),
    title: w("Склад Ельника готов!", "The spruce depot is ready!"),
    copy: w("Оставляй брёвна и руду на настиле. Носильщики отвезут груз на склад или прямо в цех.", "Leave logs and ore on the deck. Porters deliver to storage or straight to a workshop."),
    cta: w("К складу", "Walk to the depot"),
    onDone
  });
}
function campCharcoalReveal276(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "charcoal-pit",
    art: "assets/images/ui/img-425b111ca7.webp",
    label: w("Новая постройка", "New building"),
    title: w("Углежогная яма готова!", "The charcoal pit is ready!"),
    copy: w("Оставь на площадке 2 бревна любой породы. Получится 1 порция угля для плавильни.", "Drop any 2 logs at the input. They make 1 batch of charcoal for the smelter."),
    cta: w("К площадке", "Walk to the input"),
    onDone
  });
}
function campSmelterReveal277(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "smelter-reveal",
    art: "assets/images/ui/img-7e27ea4337.webp",
    label: w("Новая постройка", "New building"),
    title: w("Плавильня готова!", "The smelter is ready!"),
    copy: w("Клади руду и уголь на разные площадки. Из 1 руды и 1 порции угля получится слиток.", "Put ore and charcoal on separate pads. 1 ore and 1 charcoal make an ingot."),
    cta: w("К плавильне", "Walk to the smelter"),
    onDone
  });
}
function campMinerReveal278(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "miner-reveal",
    art: "assets/images/ui/img-eba05e6968.webp",
    label: w("Новый работник", "New worker"),
    title: w("Рудокоп в лагере!", "The miner joins camp!"),
    copy: w("Он сам добывает руду и относит её на площадку. В артели видно, чем он занят.", "He mines ore on his own and takes it to a drop-off. See what he is doing in the crew menu."),
    cta: w("К рудокопу", "Meet the miner"),
    onDone
  });
}
function campOakDepotReveal279(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "oak-depot",
    art: "assets/images/ui/img-ee35cea3b4.webp",
    label: w("Новая постройка", "New building"),
    title: w("Склад Дубравы готов!", "The oak grove depot is ready!"),
    copy: w("Оставляй брёвна и ягоды на настиле. Носильщики отвезут груз в лагерь или прямо в цех.", "Leave logs and berries on the deck. Porters take them to camp storage or straight to a workshop."),
    cta: w("К складу", "Walk to the depot"),
    onDone
  });
}
function campSawmill2Reveal280(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "sawmill-level2",
    art: "assets/images/ui/img-576f7eff82.webp",
    label: w("Улучшение · Уровень 2", "Upgrade · Level 2"),
    title: w("Лесопилка улучшена!", "The sawmill is upgraded!"),
    copy: w("На подаче теперь 30 брёвен вместо 20. На распил уходит на 15% меньше времени.", "The intake now holds 30 logs instead of 20. Each cut takes 15% less time."),
    cta: w("Настроить лесопилку", "Open sawmill settings"),
    onDone
  });
}
function campLodge2Reveal281(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "lodge-level2",
    art: "assets/images/ui/img-c96b12be01.webp",
    label: w("Улучшение · Уровень 2", "Upgrade · Level 2"),
    title: w("Охотничий домик улучшен!", "The hunting lodge is upgraded!"),
    copy: w("Копчение теперь занимает 5,1 секунды вместо 6. Открыт третий уровень дома лесорубов.", "Smoking now takes 5.1 seconds instead of 6. The woodcutters’ cabin can be upgraded to level 3."),
    cta: w("К площадкам подачи", "Walk to the inputs"),
    onDone
  });
}
function campHut3Reveal282(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "hut-level3",
    art: "assets/images/ui/img-42ea3c5451.webp",
    label: w("Улучшение · Уровень 3", "Upgrade · Level 3"),
    title: w("Дом лесорубов улучшен!", "The woodcutters’ cabin is upgraded!"),
    copy: w("Теперь можно нанять охотника. Найм стоит 1800 монет и оплачивается отдельно.", "You can now hire a hunter. Hiring costs 1,800 coins and is paid separately."),
    cta: w("К дому лесорубов", "Walk to the cabin"),
    onDone
  });
}
function campSpin2Reveal283(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "spin-level2",
    art: "assets/images/ui/img-39855d0543.webp",
    label: w("Улучшение · Уровень 2", "Upgrade · Level 2"),
    title: w("Прялка улучшена!", "The spinning wheel is upgraded!"),
    copy: w("На подаче помещается 30 порций шерсти вместо 20. Пряжа готовится за 4,25 секунды вместо 5.", "The intake holds 30 portions of wool instead of 20. Yarn takes 4.25 seconds instead of 5."),
    cta: w("К подаче шерсти", "Walk to the wool intake"),
    onDone
  });
}
function campWarehouse3Reveal284(hud, onDone) {
  let w = estateWords, [, , after] = B.pads.warehouseCaps, before = B.pads.warehouseCaps[1];
  return campUnlockCard255(hud, {
    kind: "warehouse-level3",
    art: "assets/images/ui/img-4514cecbcd.webp",
    label: w("Улучшение · Уровень 3", "Upgrade · Level 3"),
    title: w("Склад расширен!", "The warehouse is bigger!"),
    copy: w("Больше места на каждой из шести основных торговых площадок.", "More space on each of the six main trading pads."),
    metric: { before, after, label: w("мест на площадке", "slots per rack") },
    cta: w("К складу брёвен", "Walk to the log rack"),
    onDone
  });
}
function campSawmill3Reveal285(hud, onDone) {
  let w = estateWords, info = hud.millUpgradeInfo285?.();
  return campUnlockCard255(hud, {
    kind: "sawmill-third-upgrade",
    art: "assets/images/ui/img-0fc22999e6.webp",
    label: info ? w("Улучшение · Уровень ", "Upgrade · Level ") + info.level : w("Улучшение", "Upgrade"),
    title: w("Лесопилка улучшена!", "The sawmill is upgraded!"),
    copy: w("На подаче больше места. На распил уходит на 15% меньше времени.", "More room at the intake. Each cut takes 15% less time."),
    metric: info ? { before: info.before, after: info.after, label: w("брёвен на подаче", "logs at the intake") } : null,
    cta: w("Настроить лесопилку", "Open sawmill settings"),
    onDone
  });
}
function campLumberjack3Reveal286(hud, onDone) {
  let w = estateWords, three = hud.lumberCrewCount286?.() === 3;
  return campUnlockCard255(hud, {
    kind: "third-woodcutter",
    art: "assets/images/ui/img-838ca277ff.webp",
    label: w("Новый работник", "New worker"),
    title: three ? w("Третий лесоруб в лагере!", "A third woodcutter joins camp!") : w("Лесоруб в лагере!", "A new woodcutter joins camp!"),
    copy: w("Выбери, какую породу будет рубить новичок. Настройки остальных лесорубов не изменятся.", "Choose which tree species the new woodcutter should cut. The others keep their preferences."),
    cta: w("К лесорубу", "Meet the woodcutter"),
    onDone
  });
}
function campHut4Reveal287(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "hut-level4",
    art: "assets/images/ui/img-75f0927c5d.webp",
    label: w("Улучшение · Уровень 4", "Upgrade · Level 4"),
    title: w("Дом лесорубов расширен!", "The woodcutters’ cabin is bigger!"),
    copy: w("Теперь можно нанять третьего лесоруба. Найм стоит 6000 монет и оплачивается отдельно.", "You can now hire a third woodcutter. Hiring costs 6,000 coins and is paid separately."),
    cta: w("К дому лесорубов", "Walk to the cabin"),
    onDone
  });
}
function campSawmill4Reveal288(hud, onDone) {
  let w = estateWords, info = hud.millUpgradeInfo285?.();
  return campUnlockCard255(hud, {
    kind: "sawmill-fourth-upgrade",
    art: "assets/images/ui/img-60c7293209.webp",
    label: info ? w("Улучшение · Уровень ", "Upgrade · Level ") + info.level : w("Улучшение", "Upgrade"),
    title: w("Лесопилка улучшена!", "The sawmill is upgraded!"),
    copy: w("На подаче больше места. На распил уходит на 15% меньше времени.", "More room at the intake. Each cut takes 15% less time."),
    metric: info ? { before: info.before, after: info.after, label: w("брёвен на подаче", "logs at the intake") } : null,
    cta: w("Настроить лесопилку", "Open sawmill settings"),
    onDone
  });
}
function campLodge3Reveal289(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "lodge-level3",
    art: "assets/images/ui/img-b01de9fa09.webp",
    label: w("Улучшение · Уровень 3", "Upgrade · Level 3"),
    title: w("Охотничий домик улучшен!", "The hunting lodge is upgraded!"),
    copy: w("Копчение занимает 4,34 секунды вместо 5,1. Охотник теперь может выбирать кабанов в Дубраве.", "Smoking takes 4.34 seconds instead of 5.1. The hunter can now hunt boars in the oak grove."),
    cta: w("К площадкам подачи", "Walk to the inputs"),
    onDone
  });
}
function campTannery2Reveal290(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "tannery-level2",
    art: "assets/images/ui/img-568e11dbd2.webp",
    label: w("Улучшение дубильни", "Tannery upgrade"),
    title: w("Дубильня улучшена!", "The tannery is upgraded!"),
    copy: w("На выделку кожи уходит на 15% меньше времени. Рецепт прежний: шкура и дубовое бревно.", "Leather takes 15% less time. The recipe is unchanged: a hide and an oak log."),
    cta: w("К площадкам подачи", "Walk to the inputs"),
    onDone
  });
}
function campJam2Reveal291(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "jam-level2",
    art: "assets/images/ui/img-4df6b3ee81.webp",
    label: w("Улучшение варочной", "Cookhouse upgrade"),
    title: w("Варочная улучшена!", "The cookhouse is upgraded!"),
    copy: w("На варку уходит на 15% меньше времени. На банку по-прежнему нужны 3 порции ягод и бревно.", "Each batch takes 15% less time. One jar still needs 3 portions of berries and a log."),
    cta: w("К площадкам подачи", "Walk to the inputs"),
    onDone
  });
}
function campCharcoal2Reveal292(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "charcoal-level2",
    art: "assets/images/ui/img-686e02f689.webp",
    label: w("Улучшение углежогной ямы", "Charcoal pit upgrade"),
    title: w("Углежогная яма улучшена!", "The charcoal pit is upgraded!"),
    copy: w("Из двух брёвен любой породы получается одна порция угля.", "Two logs of any species make one batch of charcoal."),
    metric: { before: w("8 с", "8 s"), after: w("6,8 с", "6.8 s"), label: w("на порцию", "per batch") },
    cta: w("К площадке брёвен", "Walk to the log pad"),
    onDone
  });
}
function campTannery3Reveal293(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "tannery-level3",
    art: "assets/images/ui/img-427efc4d3f.webp",
    label: w("Улучшение дубильни", "Tannery upgrade"),
    title: w("Дубильня улучшена!", "The tannery is upgraded!"),
    copy: w("Для выделки кожи по-прежнему нужны одна шкура и одно бревно.", "Making leather still takes one hide and one log."),
    metric: { before: w("6,8 с", "6.8 s"), after: w("5,78 с", "5.78 s"), label: w("на изделие", "per piece") },
    cta: w("К площадкам подачи", "Walk to the inputs"),
    onDone
  });
}
function campJam3Reveal294(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "jam-level3",
    art: "assets/images/ui/img-a6695b5a4a.webp",
    label: w("Улучшение варочной", "Cookhouse upgrade"),
    title: w("Варочная улучшена!", "The cookhouse is upgraded!"),
    copy: w("На банку варенья нужны 3 порции ягод и одно бревно.", "One jar of jam takes 3 portions of berries and one log."),
    metric: { before: w("5,1 с", "5.1 s"), after: w("≈ 4,34 с", "≈ 4.34 s"), label: w("на банку", "per jar") },
    cta: w("К площадкам подачи", "Walk to the inputs"),
    onDone
  });
}
function campSmelter2Reveal295(hud, onDone) {
  let w = estateWords;
  return campUnlockCard255(hud, {
    kind: "smelter-level2",
    art: "assets/images/ui/img-3481618e6f.webp",
    label: w("Улучшение плавильни", "Smelter upgrade"),
    title: w("Плавильня улучшена!", "The smelter is upgraded!"),
    copy: w("На один слиток нужны одна порция руды и одна порция угля.", "One ingot takes one portion of ore and one of charcoal."),
    metric: { before: w("10 с", "10 s"), after: w("8,5 с", "8.5 s"), label: w("на слиток", "per ingot") },
    cta: w("К площадкам подачи", "Walk to the inputs"),
    onDone
  });
}
function campSign2Reveal296(hud, onDone) {
  let w = estateWords, info = hud.signUpgradeInfo296?.(), sec = (n) => w(String(n).replace(".", ",") + " с", String(n) + " s");
  return campUnlockCard255(hud, {
    kind: "trade-sign-upgrade",
    art: "assets/images/ui/img-53d81ca4b8.webp",
    label: w("Улучшение торговой вывески", "Shop sign upgrade"),
    title: w("Вывеска улучшена!", "The shop sign is upgraded!"),
    copy: info ? w("Покупатели приходят чаще. Базовая наценка за вывеску: +" + info.bonus + "%.", "Customers arrive more often. Sign bonus to base prices: +" + info.bonus + "%.") : w("Покупатели приходят чаще, а цены растут.", "Customers arrive more often and base prices rise."),
    metric: info?.before != null ? { before: sec(info.before), after: sec(info.after), label: w("между визитами", "between arrivals") } : void 0,
    cta: w("Открыть кассу", "Open the till"),
    onDone
  });
}
var campSignArts297 = { sign3: "assets/images/ui/img-a88c86b040.webp", sign4: "assets/images/ui/img-4e8556d464.webp", sign5: "assets/images/ui/img-2466c9a9da.webp" };
function campIsSignSite158(id2) {
  return id2 === "sign" || id2 === "sign2" || id2 === "sign3" || id2 === "sign4" || id2 === "sign5";
}
function campSignHolo158(g) {
  let live = (id2) => campIsSignSite158(id2) && g.builds.get(id2)?.state === "holo";
  if (g.signVisit158 !== void 0) return live(g.signVisit158) ? g.signVisit158 : null;
  let intent = g.journeyWalk?.site || g.journeySite;
  if (live(intent)) return intent;
  for (let id2 of ["sign", "sign2", "sign3", "sign4", "sign5"]) if (live(id2)) return id2;
  return null;
}
function campSignVisit158(g, hero) {
  let at = Oe.sign, d = De(hero.x, hero.z, at.x, at.z);
  if (d > at.r + 0.22) {
    g.signVisit158 = void 0;
    return;
  }
  if (d <= at.r && !g.passenger39?.aboard && g.signVisit158 === void 0) {
    if (g.journeyWalk && !campIsSignSite158(g.journeyWalk.site)) return;
    let id2 = campSignHolo158(g);
    id2 && g.visibleHolos().some((h) => h.id === id2) && (g.signVisit158 = id2);
  }
}
function campSign345Reveal297(hud, onDone, tier) {
  let w = estateWords, info = hud.signUpgradeInfo296?.(), sec = (n) => w(String(n).replace(".", ",") + " с", String(n) + " s");
  return campUnlockCard255(hud, {
    kind: "trade-sign-upgrade",
    tier,
    art: campSignArts297[tier],
    label: w("Улучшение торговой вывески", "Shop sign upgrade"),
    title: w("Вывеска улучшена!", "The shop sign is upgraded!"),
    copy: info ? w("Торговый бонус: +" + info.bonus + "% к базовым ценам. Покупатели приходят чаще.", "Trading bonus: +" + info.bonus + "% to base prices. Customers arrive more often.") : w("Покупатели приходят чаще, а цены растут.", "Customers arrive more often and base prices rise."),
    metric: info?.before != null ? { before: sec(info.before), after: sec(info.after), label: w("между визитами", "between arrivals") } : void 0,
    cta: w("Открыть кассу", "Open the till"),
    onDone
  });
}
function campUnlockCard255(hud, { kind, art, label, title, copy, metric, cta, onDone, tier }) {
  let bench = kind === "workbench", stall = kind === "meat-stall", mill = kind === "sawmill", hut = kind === "woodcutter-hut", birch = kind === "birch-trail", lodge = kind === "hunting-lodge", cashier = kind === "cashier", warehouse = kind === "warehouse-expansion", spin = kind === "spinning-wheel", wool = kind === "wool-stall", yarn = kind === "first-yarn", oak = kind === "oak-grove", tannery = kind === "tannery", jam = kind === "jam-cookhouse", porter = kind === "porter-hire", hut2 = kind === "hut-expansion", lumberjack2 = kind === "second-woodcutter", sign = kind === "trade-sign", hunter = kind === "hunter-hire", spruce = kind === "spruce-grove", depot = kind === "spruce-depot", charcoal = kind === "charcoal-pit", smelter = kind === "smelter-reveal", miner = kind === "miner-reveal", oakDepot = kind === "oak-depot", sawmill2 = kind === "sawmill-level2", lodge2 = kind === "lodge-level2", hut3 = kind === "hut-level3", spin2 = kind === "spin-level2", warehouse3 = kind === "warehouse-level3", sawmill3 = kind === "sawmill-third-upgrade", lumberjack3 = kind === "third-woodcutter", hut4 = kind === "hut-level4", sawmill4 = kind === "sawmill-fourth-upgrade", lodge3 = kind === "lodge-level3", tannery2 = kind === "tannery-level2", jam2 = kind === "jam-level2", coal2 = kind === "charcoal-level2", tan3 = kind === "tannery-level3", jam3 = kind === "jam-level3", smelt2 = kind === "smelter-level2", sign2 = kind === "trade-sign-upgrade", revealKey = bench ? "benchReveal254" : stall ? "meatReveal256" : mill ? "millReveal257" : hut ? "hutReveal258" : birch ? "birchReveal259" : lodge ? "lodgeReveal260" : cashier ? "cashierReveal261" : warehouse ? "warehouseReveal262" : spin ? "spinReveal263" : wool ? "woolReveal264" : yarn ? "yarnReveal265" : oak ? "oakReveal266" : tannery ? "tanneryReveal267" : jam ? "jamReveal268" : porter ? "porterReveal269" : hut2 ? "hut2Reveal270" : lumberjack2 ? "lumberjack2Reveal271" : sign ? "signReveal272" : hunter ? "hunterReveal273" : spruce ? "spruceReveal274" : depot ? "depotReveal275" : charcoal ? "charcoalReveal276" : smelter ? "smelterReveal277" : miner ? "minerReveal278" : oakDepot ? "oakDepotReveal279" : sawmill2 ? "sawmill2Reveal280" : lodge2 ? "lodge2Reveal281" : hut3 ? "hut3Reveal282" : spin2 ? "spin2Reveal283" : warehouse3 ? "warehouse3Reveal284" : sawmill3 ? "sawmill3Reveal285" : lumberjack3 ? "lumberjack3Reveal286" : hut4 ? "hut4Reveal287" : sawmill4 ? "sawmill4Reveal288" : lodge3 ? "lodge3Reveal289" : tannery2 ? "tannery2Reveal290" : jam2 ? "jam2Reveal291" : coal2 ? "coal2Reveal292" : tan3 ? "tannery3Reveal293" : jam3 ? "jam3Reveal294" : smelt2 ? "smelter2Reveal295" : sign2 ? "sign2Reveal296" : "pickerReveal255", content = `<div class="bench-reveal254">
    <div class="bench-reveal-art254"><img alt="" width="848" height="565" fetchpriority="high" src="${art}">
      <span class="bench-reveal-tag254">${label}</span>
    </div>
    <div class="bench-reveal-copy254">
      <h2 id="bench-reveal-title254">${title}</h2>
      <p id="bench-reveal-benefit254">${copy}</p>
      ${metric ? `<div class="warehouse-capacity262"><s>${metric.before}</s><i>→</i><strong>${metric.after}</strong><span>${metric.label}</span></div>` : ""}
      <button type="button" class="btn bench-reveal-go254" ${bench ? 'data-bench-reveal="upgrade"' : 'data-k="ok"'}>${cta} <span aria-hidden="true">${bench || mill || hut || birch || lodge || cashier || warehouse || spin || yarn || oak || tannery || jam || porter || hut2 || lumberjack2 || sign || hunter || spruce || depot || charcoal || smelter || miner || oakDepot || sawmill2 || lodge2 || hut3 || spin2 || warehouse3 || sawmill3 || lumberjack3 || hut4 || sawmill4 || lodge3 || tannery2 || jam2 || coal2 || tan3 || jam3 || smelt2 || sign2 ? "›" : "✓"}</span></button>
    </div>
  </div>`, invoker = document.activeElement, wrap = hud.mountSheet(revealKey, "", title, content, "bench-reveal-sheet254");
  wrap.setAttribute(bench ? "data-construction-reveal" : stall ? "data-stall-reveal" : mill ? "data-mill-reveal" : hut ? "data-hut-reveal" : birch ? "data-birch-reveal" : lodge ? "data-lodge-reveal" : cashier ? "data-cashier-reveal" : warehouse ? "data-warehouse-reveal" : spin ? "data-spin-reveal" : wool ? "data-wool-reveal" : yarn ? "data-yarn-reveal" : oak ? "data-oak-reveal" : tannery ? "data-tannery-reveal" : jam ? "data-jam-reveal" : porter ? "data-porter-reveal" : hut2 ? "data-hut2-reveal" : lumberjack2 ? "data-lumberjack2-reveal" : sign ? "data-sign-reveal" : hunter ? "data-hunter-reveal" : spruce ? "data-spruce-reveal" : depot ? "data-depot-reveal" : charcoal ? "data-charcoal-reveal" : smelter ? "data-smelter-reveal" : miner ? "data-miner-reveal" : oakDepot ? "data-oak-depot-reveal" : sawmill2 ? "data-sawmill2-reveal" : lodge2 ? "data-lodge2-reveal" : hut3 ? "data-hut3-reveal" : spin2 ? "data-spin2-reveal" : warehouse3 ? "data-warehouse3-reveal" : sawmill3 ? "data-sawmill3-reveal" : lumberjack3 ? "data-lumberjack3-reveal" : hut4 ? "data-hut4-reveal" : sawmill4 ? "data-sawmill4-reveal" : lodge3 ? "data-lodge3-reveal" : tannery2 ? "data-tannery2-reveal" : jam2 ? "data-jam2-reveal" : coal2 ? "data-coal2-reveal" : tan3 ? "data-tannery3-reveal" : jam3 ? "data-jam3-reveal" : smelt2 ? "data-smelter2-reveal" : sign2 ? "data-sign2-reveal" : "data-worker-reveal", kind), sign2 && tier && (wrap.dataset.signTier = tier);
  let panel = wrap.querySelector('[role="dialog"]');
  panel.setAttribute("aria-labelledby", "bench-reveal-title254"), panel.setAttribute("aria-describedby", "bench-reveal-benefit254"), hud.sheetInvoker = invoker instanceof HTMLElement ? invoker : null;
  let close = wrap.querySelector('[data-k="close"]');
  return wrap.querySelector(".bench-reveal-go254").addEventListener("click", () => {
    hud.sheet === wrap && (hud.closeSheet(), onDone?.());
  }), panel.prepend(close), close.innerHTML = '<span class="bench-reveal-x254" aria-hidden="true">×</span>', panel.querySelector(".sheet-h")?.remove(), panel.classList.remove("camp-frame46"), panel.tabIndex = -1, panel.focus({ preventScroll: !0 }), !0;
}
function campBuildRibbon(hud, id2, openBench) {
  let w = estateWords, entry = {
    cashier_hire: [it.coin, w("Кассир на смене", "Cashier on duty"), w("Открыть кассу лагеря", "Open the camp till")],
    workbench: [it.hammer, w("Верстак готов", "Workbench complete"), w("Выбрать первое улучшение", "Choose your first upgrade")],
    sign3: [Mt.sign, w("Вывеска улучшена", "Shop sign upgraded"), w("Открыть кассу", "Open the till")],
    sign4: [Mt.sign, w("Вывеска улучшена", "Shop sign upgraded"), w("Открыть кассу", "Open the till")],
    sign5: [Mt.sign, w("Вывеска улучшена", "Shop sign upgraded"), w("Открыть кассу", "Open the till")],
    sign2: [Mt.sign, w("Вывеска улучшена", "Shop sign upgraded"), w("Открыть кассу", "Open the till")],
    smelter2: [Mt.smelter, w("Плавильня улучшена", "Smelter upgraded"), w("К площадкам подачи", "Walk to the inputs")],
    jam3: [Mt.jam, w("Варочная улучшена", "Cookhouse upgraded"), w("К площадкам подачи", "Walk to the inputs")],
    tannery3: [Mt.tannery, w("Дубильня улучшена", "Tannery upgraded"), w("К площадкам подачи", "Walk to the inputs")],
    charcoal2: [Mt.charcoal, w("Углежогная яма улучшена", "Charcoal pit upgraded"), w("К площадке брёвен", "Walk to the log pad")],
    jam2: [Mt.jam, w("Варочная улучшена", "Cookhouse upgraded"), w("Подойти к подаче", "Walk to the inputs")],
    tannery2: [Mt.tannery, w("Дубильня улучшена", "Tannery upgraded"), w("Подойти к подаче", "Walk to the inputs")],
    lodge3: [Qt.lodge, w("Охотничий домик улучшен", "Hunting lodge upgraded"), w("Подойти к подаче", "Walk to the inputs")],
    sawmill4: [it.plank, w("Лесопилка улучшена", "Sawmill upgraded"), w("Открыть настройки", "Open sawmill settings")],
    hut4: [it.hammer, w("Дом лесорубов расширен", "Woodcutters’ cabin expanded"), w("Условия найма", "See hiring options")],
    lumberjack3_hire: [it.axe, w("Новый лесоруб в лагере", "A new woodcutter joins camp"), w("Открыть артель", "Open camp crew")],
    sawmill3: [it.plank, w("Лесопилка улучшена", "Sawmill upgraded"), w("Открыть настройки", "Open sawmill settings")],
    warehouse3: [Qt.warehouse2, w("Склад расширен", "Warehouse expanded"), w("Проверить вместимость", "See new capacity")],
    spinning2: [Qt.spinning, w("Прялка улучшена", "Spinning wheel upgraded"), w("К подаче шерсти", "Walk to the wool intake")],
    hut3: [it.hammer, w("Дом лесорубов улучшен", "Woodcutters’ cabin upgraded"), w("Что открылось", "See what’s new")],
    lodge2: [Qt.lodge, w("Охотничий домик улучшен", "Hunting lodge upgraded"), w("Подойти к подаче", "Walk to the inputs")],
    sawmill2: [it.plank, w("Лесопилка улучшена", "Sawmill upgraded"), w("Открыть настройки", "Open sawmill settings")],
    fwd_oak: [Mt.fwd, w("Склад Дубравы готов", "Oak grove depot complete"), w("Подойти к настилу", "Walk to the deck")],
    miner_hire: [Mt.miner, w("Рудокоп в лагере", "Miner joins camp"), w("Открыть артель", "Open camp crew")],
    smelter: [Mt.smelter, w("Плавильня готова", "Smelter complete"), w("К площадкам подачи", "Walk to the inputs")],
    charcoal: [Mt.charcoal, w("Углежогная яма готова", "Charcoal pit complete"), w("Подойти к площадке", "Walk to the input")],
    fwd_spruce: [Mt.fwd, w("Склад Ельника готов", "Spruce depot complete"), w("Подойти к настилу", "Walk to the deck")],
    gate_spruce: [Mt.gateSpruce, w("Ельник открыт", "Spruce grove open"), w("Пройти в Ельник", "Visit the spruce grove")],
    hunter_hire: [Mt.hunter, w("Охотник в лагере", "Hunter joins camp"), w("Открыть артель", "Open camp crew")],
    sign: [Mt.sign, w("Торговая вывеска готова", "Shop sign complete"), w("Открыть кассу", "Open the till")],
    lumberjack2_hire: [it.axe, w("Второй лесоруб в лагере", "A second woodcutter joins camp"), w("Открыть артель", "Open camp crew")],
    hut2: [it.hammer, w("Дом лесорубов расширен", "Woodcutters’ cabin upgraded"), w("Что открылось", "See what’s new")],
    porter_hire: [Qt.porter, w("Носильщик в лагере", "A new porter is here"), w("Назначить маршрут", "Choose a route")],
    jam: [Mt.jam, w("Варочная готова", "Cookhouse complete"), w("Как сварить варенье", "How to make jam")],
    tannery: [Mt.tannery, w("Дубильня готова", "Tannery complete"), w("Как получить кожу", "How to make leather")],
    gate_oak: [Mt.gateOak, w("Дубрава открыта", "Oak grove open"), w("Пройти в дубраву", "Visit the oak grove")],
    first_yarn265: [Qt.yarn, w("Первая пряжа готова", "First yarn ready"), w("Посмотреть настил", "See the yarn rack")],
    pad_wool: [Qt.wool, w("Шерстяной прилавок готов", "Wool stall complete"), w("Что продавать", "What to sell")],
    spinning: [Qt.spinning, w("Прялка готова", "Spinning wheel complete"), w("Как сделать пряжу", "How to make yarn")],
    warehouse2: [Qt.warehouse2, w("Склад расширен", "Warehouse expanded"), w("Сколько места добавилось", "See new capacity")],
    lodge: [Qt.lodge, w("Охотничий домик готов", "Hunting lodge complete"), w("Как коптить мясо", "How to smoke meat")],
    pad_meat: [it.meat, w("Мясной прилавок готов", "Meat stall complete"), w("Что продавать", "What to sell")],
    trail_birch: [it.log, w("Открыта берёзовая тропа", "Birch trail open"), w("О березняке", "About the grove")],
    sawmill: [it.plank, w("Лесопилка готова", "Sawmill complete"), w("Познакомиться с носильщиком", "Meet the porter")],
    hut: [it.hammer, w("Дом лесоруба готов", "Woodcutter’s hut complete"), w("Познакомиться с лесорубом", "Meet the woodcutter")]
  }[id2];
  if (!entry) return !1;
  hud.buildRibbon?.remove(), clearTimeout(hud.buildRibbonTimer);
  let b = document.createElement("button");
  return b.type = "button", b.className = "camp-build-ribbon", b.dataset.site = id2, b.innerHTML = '<i aria-hidden="true">' + entry[0] + '</i><span><strong></strong><small></small></span><b aria-hidden="true">›</b>', b.querySelector("strong").textContent = entry[1], b.querySelector("small").textContent = entry[2], b.setAttribute("aria-label", entry[1] + ". " + entry[2]), b.onclick = () => {
    b.remove(), id2 === "workbench" ? campBenchReveal254(hud, openBench) : hud.openNewBuilding(Gt.buildModel(id2));
  }, hud.root.appendChild(b), hud.buildRibbon = b, hud.buildRibbonTimer = setTimeout(() => b.remove(), 9e3), !0;
}
function campValidRoute(value) {
  return value === "trade" || value === "mill" ? value : "auto";
}
function campCrewRoute(worker) {
  return campValidRoute(worker.campRoute);
}
function campCrewMarketStock(g, output, item) {
  if (output.spot.id !== "saw_out" || !item.startsWith("plank_")) return 0;
  let ordered = campOrderActive(g)?.goods[item] || 0, held = Math.max(0, ordered - g.bagCount(item));
  return Math.max(0, CampStock.forSale(g, output, item, !0) - held);
}
var campCrewModes = {
  auto: { title: ["По лагерю", "Camp"], hint: ["Берётся за самый нужный груз в лагере.", "Picks the most useful delivery across camp."] },
  mill: { title: ["Лесопилка", "Sawmill"], hint: ["Сперва везёт свободные брёвна к пиле. Когда сырья достаточно, помогает остальным.", "Brings spare logs to the mill first, then helps elsewhere."] },
  trade: { title: ["Торговля", "Trade"], hint: ["Продаёт лишние доски примерно за ¾ цены. Монеты ждут на столе у кассы.", "Sells spare boards for about ¾ of the usual price. Collect the coins at the till."] }
};
function campCrewPlace(g, dest) {
  let words = estateWords, named = {
    saw_in: ["Подача брёвен", "Log intake"],
    saw_out: ["Склад досок", "Board stack"],
    pad_wood: ["Прилавок брёвен", "Log stall"],
    "@mill55": ["Связка на настиле", "Marked log bundle"],
    "@sort52": ["Сортировочная", "Sorting depot"],
    "@kitchen53": ["Кладовая повара", "Cook’s pantry"],
    "@yard52": ["Лесной двор", "Forest yard"],
    "@bench52": ["Охотничий стол", "Hunting bench"],
    "@till": ["Касса", "Till"],
    "@shop": ["Мебельная мастерская", "Furniture shop"],
    "@factory": ["Фабрика", "Factory"],
    "@pen": ["Загон", "Pen"],
    "@timber": ["Лесной двор", "Timber yard"]
  }, id2 = estateReceiverKey(dest);
  if (named[id2]) return words(...named[id2]);
  let pad = g.pads.get(id2);
  return pad ? estateBld(pad.spot.build || id2) : "";
}
var campCashInterval45 = 8;
function campCashRestore45(raw) {
  let count = (v) => Number.isSafeInteger(v) && v >= 0 ? v : 0, seen = raw?.seen === !0;
  return {
    seen,
    auto: seen && raw?.auto === !0,
    elapsed: Number.isFinite(raw?.elapsed) ? Math.max(0, Math.min(campCashInterval45, raw.elapsed)) : 0,
    last: count(raw?.last),
    total: count(raw?.total)
  };
}
function campCashBook45(g) {
  return g.cashDispatch45 || (g.cashDispatch45 = campCashRestore45(null));
}
function campCashLearn45(g) {
  let book = campCashBook45(g);
  !book.seen && g.stats.firstSale >= 0 && (book.seen = !0, g.estateCommitted = !0);
}
function campCashTransfer45(g, seconds, away = !1) {
  let book = g.cashDispatch45;
  if (!book?.auto || !g.isBuilt("cashier_hire")) return 0;
  if (!g.table)
    return book.elapsed = 0, 0;
  if (!(seconds > 0) || (book.elapsed += seconds, book.elapsed < campCashInterval45)) return 0;
  let amount = g.table;
  return g.table = 0, g.coins += amount, book.elapsed = 0, book.last = amount, book.total = Math.min(Number.MAX_SAFE_INTEGER, book.total + amount), away || g.events.push({ type: "cashTransfer45", coins: amount }), g.estateCommitted = !0, amount;
}
function campCashWaiting45(g) {
  let w = estateWords;
  if (campTillCustomer(g)) return w("Расчёт", "At checkout") + " · " + g.queue.length;
  if (g.queue.length || g.customers.some((c) => c.state === "walk" && c.after === "queue")) return w("Покупатель идёт к кассе", "A customer is walking to the till");
  if (g.customers.some((c) => c.state === "take" || c.state === "walk" && c.after === "take")) return w("Покупатель забирает товар", "A customer is collecting goods");
  let claims = estateFetchClaims(g.workers), shelves = g.salePads().filter((p) => p.stock.length);
  if (!shelves.length) return w("Пустые прилавки", "The stalls are empty");
  for (let pad of shelves)
    for (let item of new Set(pad.stock))
      if (CampStock.forSale(g, pad, item) > 0 && CampStock.free(g, pad, item) > estatePlannedPickup(g, pad.spot.id, item, null, claims))
        return w("Ждёт следующего покупателя", "Waiting for the next customer");
  return w("Остаток нужен для работы и строек", "Remaining stock is reserved for camp");
}
function campTillSave(g) {
  let active = g.customers.filter((c) => c.state !== "leave");
  return {
    receipt51: g.tillReceipt51 ? { ...g.tillReceipt51 } : null,
    dispatch45: { ...campCashBook45(g) },
    next: g.nextCustId,
    opened: !!g.firstCustomerDone,
    spawn: g.spawnT,
    service: g.serveT,
    queue: g.queue.map((c) => c.id),
    buyers: active.map((c) => ({
      id: c.id,
      changed57: c.changed57 === !0,
      ticket57: campRetailTag51(c.ticket57),
      outing51: campRetailTag51(c.outing51),
      model: c.model,
      variant: c.variant,
      x: c.x,
      z: c.z,
      rot: c.rot,
      state: c.state,
      after: c.after,
      path: c.path.map((p) => [p[0], p[1]]),
      want: c.want,
      n: c.n,
      got: c.got.slice(),
      pad: c.pad,
      waitT: c.waitT,
      queueT: c.queueT,
      serveT: c.serveT
    }))
  };
}
function campTillRestore(g, raw) {
  if (g.cashDispatch45 = campCashRestore45(raw?.dispatch45), g.tillReceipt51 = campRetailLast51(raw?.receipt51), !raw || !Array.isArray(raw.buyers)) return;
  let nat = (n, cap) => Number.isFinite(n) ? Math.min(cap, Math.max(0, n)) : 0, ids = /* @__PURE__ */ new Map(), maxBuyers = Math.max(...B.customers.maxByLevel);
  g.customers.length = 0, g.queue.length = 0;
  for (let c of raw.buyers.slice(0, maxBuyers + 1)) {
    if (!c || !Number.isSafeInteger(c.id) || c.id < 1 || c.id > 2147483600 || ids.has(c.id) || !["walk", "take", "queue"].includes(c.state)) continue;
    let pad = g.pads.get(c.pad);
    if (!pad?.built || !pad.spot.sale || !is(c.want) || !Number.isFinite(B.prices[c.want]) || !c.n || !Array.isArray(c.got) || !Array.isArray(c.path) || !Number.isFinite(c.x) || !Number.isFinite(c.z) || Math.abs(c.x) > 250 || Math.abs(c.z) > 250) continue;
    let path = c.path.slice(0, campRetailTag51(c.outing51) || c.changed57 === !0 ? 128 : 20).filter((p) => Array.isArray(p) && p.length === 2 && p.every((n3) => Number.isFinite(n3) && Math.abs(n3) < 250)).map((p) => [p[0], p[1]]), n = Math.max(1, Math.floor(nat(c.n, Math.max(B.customers.wantMaxLvl5, B.customers.firstWant)))), got = c.got.filter((good) => good === c.want).slice(0, n), after = c.after === "queue" ? "queue" : "take", restored = {
      id: c.id,
      changed57: c.changed57 === !0,
      ticket57: campRetailTag51(c.ticket57),
      outing51: campRetailTag51(c.outing51),
      model: Math.floor(nat(c.model, 1)),
      variant: Math.floor(nat(c.variant, 5)),
      x: c.x,
      z: c.z,
      rot: Number.isFinite(c.rot) ? c.rot : 0,
      moving: !1,
      state: c.state,
      after,
      path,
      want: c.want,
      n,
      got,
      pad: c.pad,
      waitT: nat(c.waitT, 3600),
      queueT: nat(c.queueT, 86400),
      serveT: nat(c.serveT, 5),
      mood: "",
      moodT: 0
    };
    (c.state === "queue" || c.state === "walk" && after === "queue") && !got.length || (c.state === "walk" && !path.length && (restored.path = after === "take" ? [[pad.spot.sx, pad.spot.sz]] : [g.queueSlot(0)]), ids.set(c.id, restored), g.customers.push(restored));
  }
  for (let id2 of Array.isArray(raw.queue) ? raw.queue : []) {
    let c = ids.get(id2);
    c?.state === "queue" && !g.queue.includes(c) && g.queue.push(c);
  }
  for (let c of ids.values()) c.state === "queue" && !g.queue.includes(c) && g.queue.push(c);
  g.serveT = g.queue.length ? nat(raw.service, B.cashier.selfSec) : 0, g.spawnT = nat(raw.spawn, g.custInterval), g.firstCustomerDone = raw.opened === !0 || g.stats.sold > 0 || ids.size > 0, g.nextCustId = Math.max(1, Math.floor(nat(raw.next, 2147483601)), ...Array.from(ids.values(), (c) => Math.max(c.id, c.ticket57 || 0) + 1));
}
function campTillReceipt(g, goods, tip) {
  if (!goods.length) return 0;
  let sum = 0;
  for (let item of goods)
    sum += Math.round((B.prices[item] || 0) * g.priceK), g.stats.soldBy[item] = (g.stats.soldBy[item] || 0) + 1;
  return g.campJournal?.trade === "market" && sum > 0 && (sum += Math.max(1, Math.round(sum * 0.15))), tip && sum > 0 && (sum += Math.max(1, Math.round(sum * B.cashier.tipK))), g.stats.sold += goods.length, g.stats.earned += sum, g.stats.firstSale < 0 && (g.stats.firstSale = g.time), g.stats.lastProgress = Math.max(g.stats.lastProgress, g.time), sum;
}
function campRetailAvailable51(g, pad, item, claims = estateFetchClaims(g.workers)) {
  if (!pad?.built || !pad.spot.sale || !(B.prices[item] > 0)) return 0;
  let sellable = CampStock.forSale(g, pad, item);
  if (!sellable) return 0;
  let claimed = estatePlannedPickup(g, pad.spot.id, item, null, claims);
  return pad.spot.id === "saw_out" && campWoodKinds38.includes(item) ? (claims.planks59 ??= campPlankShelf59(g), Math.max(0, Math.min(sellable, claims.planks59[item].free - claimed))) : claimed ? Math.max(0, Math.min(sellable, CampStock.free(g, pad, item) - claimed)) : sellable;
}
function campRetailOffers51(g) {
  let claims = estateFetchClaims(g.workers), offers = [];
  for (let pad of g.salePads())
    for (let item of new Set(pad.stock)) {
      let free = campRetailAvailable51(g, pad, item, claims);
      free && offers.push({ pad, item, free });
    }
  return offers;
}
function campRetailTag51(id2) {
  return Number.isSafeInteger(id2) && id2 > 0 ? id2 : 0;
}
function campRetailLast51(raw) {
  return !raw || !is(raw.item) || !(B.prices[raw.item] > 0) || !Number.isSafeInteger(raw.qty) || raw.qty <= 0 || !Number.isSafeInteger(raw.coins) || raw.coins <= 0 ? null : { item: raw.item, qty: raw.qty, coins: raw.coins, outing51: campRetailTag51(raw.outing51) };
}
function campCashInfo51(g) {
  let free = campRetailOffers51(g).reduce((n, offer) => n + offer.free, 0), reserved = g.salePads().reduce((n, pad) => n + pad.stock.length, 0) - free, front = campTillCustomer(g), queuing = g.queue[0] || g.customers.find((c) => c.state === "walk" && c.after === "queue"), shopping = g.customers.find((c) => c.state === "take" || c.state === "walk" && c.after === "take");
  return { free, reserved, phase: front ? "checkout" : queuing ? "toTill" : shopping ? "shopping" : free ? "waiting" : reserved ? "reserved" : "empty", queue: g.queue.length, customer: front || queuing || shopping || null, last: g.tillReceipt51 || null };
}
function campRetailPost51(g, goods, tip, buyer = null) {
  let coins = campTillReceipt(g, goods, tip);
  return coins ? (g.table += coins, g.tillReceipt51 = { item: goods[0], qty: goods.length, coins, outing51: campRetailTag51(buyer?.outing51) }, buyer?.outing51 && typeof campGuestReceipt51 == "function" && campGuestReceipt51(g, buyer, coins), coins) : 0;
}
function campTillServe51(g, dt, away = !1) {
  let buyer = g.queue[0];
  if (!buyer)
    return g.serveT = 0, 0;
  let [x, z] = g.queueSlot(0);
  if (De(buyer.x, buyer.z, x, z) >= 0.15) return 0;
  g.serveT += dt;
  let seconds = away ? g.isBuilt("cashier_hire") ? g.workers.stat("cashier", "sec") : B.cashier.selfSec : g.serveSec();
  if (g.serveT < seconds) return 0;
  g.serveT = 0;
  let qty = buyer.got.length, tip = buyer.queueT < B.cashier.tipFastSec, coins = campRetailPost51(g, buyer.got, tip, buyer);
  return g.queue.shift(), away || g.events.push({ type: "pay", cust: buyer, coins, tip, goods51: buyer.got.slice() }), buyer.got = [], g.leave(buyer, "happy"), qty;
}
function campRetailShift51() {
  return { elapsed: 0, units: 0, received: 0, next: 15, rate: 0, until: 0, offers: [] };
}
function campTillOffline(g, seconds) {
  let ledger = g.awayGoods46?.retail51 || campRetailShift51(), rule = B.offline;
  return ledger.offers = campRetailOffers51(g), ledger.until = seconds, ledger.rate = rule.eff * (g.isBuilt("cashier_hire") ? rule.itemsPerSecCashier * B.workers.cashier.sec / g.workers.stat("cashier", "sec") : rule.itemsPerSec), g.awayGoods46?.retail51 ? 0 : (campRetailFinish51(g, seconds, ledger), g.table -= ledger.received, ledger.received);
}
function campRetailBulk51(g, ledger) {
  if (!ledger.offers.length) return;
  let budget = Math.floor(ledger.rate * Math.min(ledger.until, ledger.elapsed)) - ledger.units;
  if (budget <= 0) return;
  let claims = estateFetchClaims(g.workers), basketLimit = g.level >= 5 ? B.customers.wantMaxLvl5 : B.customers.wantMax;
  for (let offer of ledger.offers) {
    if (!offer.free) continue;
    let { pad, item } = offer, qty = Math.min(budget, offer.free, campRetailAvailable51(g, pad, item, claims));
    for (; qty > 0; ) {
      let n = Math.min(qty, basketLimit), goods = [];
      for (let i = 0; i < n; i++)
        pad.stock.splice(pad.stock.lastIndexOf(item), 1), goods.push(item);
      ledger.received += campRetailPost51(g, goods, !1), budget -= n, ledger.units += n, offer.free -= n, qty -= n;
    }
    if (budget <= 0) break;
  }
  ledger.offers = ledger.offers.filter((o) => o.free && o.pad.stock.includes(o.item));
}
function campTillAwayStep51(g, dt, ledger = g.awayGoods46?.retail51) {
  if (!(!ledger || !(dt > 0))) {
    ledger.elapsed += dt;
    for (let remaining = dt; remaining > 0 && g.customers.length; remaining -= 0.25) {
      let step = Math.min(0.25, remaining);
      g.stepCustomers(step, !0);
      let before = g.table;
      ledger.units += campTillServe51(g, step, !0), ledger.received += g.table - before;
    }
    ledger.elapsed >= ledger.next && (ledger.next = 15 * (1 + Math.floor(ledger.elapsed / 15)), campRetailBulk51(g, ledger));
  }
}
function campRetailFinish51(g, seconds, ledger = g.awayGoods46?.retail51, clock = null) {
  if (!ledger) return 0;
  let limit = Math.min(seconds, B.offline.maxSec);
  for (; ledger.elapsed < limit; ) {
    let left = limit - ledger.elapsed, step = g.customers.length ? Math.min(left, 1) : ledger.offers.length ? Math.min(left, Math.max(1, ledger.next - ledger.elapsed)) : left;
    clock && (clock.elapsed += step, clock.paid += campCashTransfer45(g, step, !0)), campTillAwayStep51(g, step, ledger);
  }
  return ledger.offers.length && campRetailBulk51(g, ledger), ledger.received;
}
function campTillCustomer(g) {
  let c = g.queue[0];
  if (!c || c.state !== "queue") return null;
  let [x, z] = g.queueSlot(0);
  return Math.hypot(c.x - x, c.z - z) < 0.16 ? c : null;
}
function campCrewActivity(g, w) {
  let words = estateWords, j = w.estateJob, k = w.kind;
  if (k === "cashier") return campCashWaiting45(g);
  if (k === "porter" && j?.source === campMillOrderSource55)
    return j.returning ? words("Возвращает брёвна", "Returning logs") : w.state === "take" ? words("Забирает брёвна", "Picking up logs") : j.phase === "fetch" ? words("Идёт к настилу", "Going to the deck") : w.state === "unload" ? words("Разгружает брёвна", "Unloading logs") : words("Несёт на пилораму", "Hauling to the mill");
  if (w.state === "chop" && w.tree) return words("Рубит дерево", "Felling a tree") + " · " + St("tree." + w.tree.kind);
  if (w.state === "toTree" && w.tree) return words("Идёт на делянку", "Walking to a tree") + " · " + St("tree." + w.tree.kind);
  if (j?.product) {
    let goods = { table: ["стол", "table"], chair: ["стул", "chair"], offcuts: ["обрезки", "offcuts"] };
    return words(...j.phase === "fetch" ? ["Забирает груз", "Collecting cargo"] : ["Несёт груз", "Delivering cargo"]) + " · " + words(...goods[j.product] || ["груз", "cargo"]);
  }
  if (j?.phase === "deliver" || w.state === "toPad" || w.state === "unload") {
    if (w.state === "tea" && j?.retryAt > g.time) return words("Ждёт места для груза", "Waiting for space to unload");
    let dest = campCrewPlace(g, j?.dest || w.pad);
    return (w.state === "unload" ? words("Разгружает", "Unloading") : words("Несёт груз", "Delivering cargo")) + (dest ? " · " + dest : "");
  }
  if (j?.pen) return words("Собирает припасы в загоне", "Collecting supplies at the pen");
  if (j?.phase === "fetch" || w.state === "toSrc" || w.state === "take") {
    let src = campCrewPlace(g, j?.source || w.src);
    return (w.state === "take" ? words("Грузит припасы", "Loading supplies") : words("Идёт за грузом", "Walking to collect")) + (src ? " · " + src : "");
  }
  if (w.state === "job" || w.state === "toJob") {
    let tasks = { miner: ["Добывает руду", "Mining ore"], picker: ["Собирает ягоды", "Picking berries"], hunter: ["Добывает припасы", "Gathering provisions"] };
    return w.state === "toJob" ? words("Идёт за припасами", "Walking to gather supplies") : words(...tasks[k] || ["Работает", "Working"]);
  }
  return k === "porter" ? words("Ждёт свободный груз", "Waiting for available cargo") : words("Между заданиями", "Between jobs");
}
function campFoodLink53(hud, from) {
  let current = hud.sheet;
  if (current.foodReturn53) {
    current.foodReturn53();
    return;
  }
  let branch = current.dataset.ebranch || "", isYard = from === "yard", source = () => isYard ? hud.openYard38() : hud.openSort52(), dest = () => isYard ? hud.openSort52() : hud.openYard38(), open = (fn2) => branch ? hud.estate46.into(branch, fn2) : fn2();
  open(dest);
  let panel = hud.sheet;
  if (panel === current) return;
  let back = () => {
    open(source);
    let button = hud.sheet?.querySelector("[data-open-food53]");
    button && !button.hidden && !button.disabled && (button.focus({ preventScroll: !0 }), button.scrollIntoView({ block: "nearest" }));
  };
  panel.foodReturn53 = back, campTillBack51(hud, panel, isYard ? estateWords("Назад во двор", "Back to the yard") : estateWords("Назад к сортировочной", "Back to receiving"), back);
}
function campFoodCard53(hud, g, from, parent) {
  let w = estateWords, isYard = from === "yard", card = document.createElement("section");
  card.className = "food-order53", card.hidden = !0, card.dataset.food53 = from, card.innerHTML = '<i class="food-bowl53" aria-hidden="true"></i><div class="food-copy53"><b></b><small></small></div><strong></strong><div class="food-meter53" aria-hidden="true"><i></i></div><button type="button" data-open-food53></button>', parent.append(card);
  let title = card.querySelector("b"), detail = card.querySelector("small"), count = card.querySelector("strong"), meter = card.querySelector(".food-meter53"), fill = meter.firstElementChild, link = card.querySelector("button");
  link.onclick = () => campFoodLink53(hud, from);
  let write = campTownText46;
  return (order = campFoodOrder53(g)) => {
    let yard = g.yard38, sort = g.sort52, first = !isYard && campYardReady38(g) && !order.active && (sort?.stock.some((id2) => id2 === "meat" || id2 === "berry") || yard.pot || yard.stock.meat + yard.stock.berry > 0);
    if (card.hidden = !first && !order.active, card.hidden) return;
    let limit = order.target, ready = Math.min(order.meals, limit), portions = (n) => Number(n).toLocaleString(qa() === "ru" ? "ru-RU" : "en-US") + w(" порц.", " portions");
    write(title, isYard ? w("Запас на смену", "Shift provisions") : w("Заказ повара", "Cook’s order"));
    let note;
    first ? (write(title, w("Лесная кухня", "Woodland kitchen")), note = campYardCookingLesson38(g) ? w("Можно нанять повара", "Cook available to hire") : w("Первый обед у очага", "First meal at the hearth")) : ready >= limit ? note = w("Смена обеспечена", "Shift stocked") : order.incoming ? note = w("К доставке · ", "For delivery · ") + portions(order.incoming) : order.cooking ? note = w("В котелке · ", "In the pot · ") + portions(order.cooking) : order.ingredients ? note = w("Припасы на ", "Supplies for ") + portions(order.ingredients) : note = w("Нужны мясо или ягоды", "Needs meat or berries"), write(detail, note), write(count, first ? "" : ready + " / " + limit), count.setAttribute("aria-label", w("Готовых обедов ", "Ready meals ") + order.meals + w(", цель на смену ", ", shift target ") + limit), meter.hidden = first, count.hidden = first, first || (fill.style.width = 100 * ready / Math.max(1, limit) + "%");
    let available = !isYard || campSortOpen52(g) || !!sort?.stock.length || g.bag.some((id2) => campSortRescue52(g, id2));
    link.hidden = !available, card.dataset.linked = String(available), available && write(link, isYard ? w("К сортировочной", "View receiving") : w("На кухню", "View kitchen")), card.dataset.stocked = String(!first && ready >= limit);
  };
}
function campSortTitle52(id2) {
  let names = { hide: ["Сырая шкура", "Raw hide"], leather: ["Выделанная кожа", "Tanned leather"], fur: ["Мех", "Fur"], antler: ["Рога", "Antlers"] };
  return names[id2] ? estateWords(...names[id2]) : campTillItem51(id2, estateWords);
}
function campSortPlace52(g, id2) {
  let names = {
    pad_meat: ["Мясной прилавок", "Meat stall"],
    pad_wool: ["Шерстяной прилавок", "Wool stall"],
    pad_fur: ["Меховой прилавок", "Fur stall"],
    pad_hide: ["Шкурный прилавок", "Hide stall"],
    tan_hide: ["Кожевня", "Tannery"],
    lodge_log: ["Коптильня", "Smokehouse"],
    lodge_meat: ["Коптильня", "Smokehouse"],
    lodge_out: ["Копчёности", "Smoked goods"],
    tan_out: ["Кожаные изделия", "Leather goods"],
    spin_in: ["Прядильня", "Spinning shed"],
    spin_out: ["Склад пряжи", "Yarn stock"],
    pad_berry: ["Ягодный прилавок", "Berry stall"],
    jam_berry: ["Вареньеварня", "Preserves kitchen"],
    jam_log: ["Вареньеварня", "Preserves kitchen"],
    jam_out: ["Прилавок варенья", "Jam stall"]
  };
  return names[id2] ? estateWords(...names[id2]) : campCrewPlace(g, id2);
}
function campSortDesk52(h, g, save) {
  let w = estateWords, art = campEstateIcon46, body = '<div class="sg52-body"><section class="sg52-summary"><div class="sg52-view" aria-hidden="true"></div><div><small>' + w("Лагерный склад", "Camp warehouse") + "</small><h3>" + w("Приёмка", "Receiving") + '</h3><strong data-sg52-count></strong><progress data-sg52-meter aria-label="' + w("Занято мест", "Storage used") + '"></progress></div></section><button class="sg52-go" data-sg52-go type="button"></button><section class="sg52-card sg52-porter"><i aria-hidden="true"></i><div><h3>' + w("Носильщики", "Porters") + '</h3><small data-sg52-activity></small></div><b data-sg52-runs></b></section><section class="sg52-card sg52-items"><h3 data-sg52-heading></h3><div data-sg52-list></div><p data-sg52-empty></p><p data-sg52-ticket hidden></p></section></div>', sheet = h.mountSheet("sort52", art("store"), w("Сортировочная", "Sorting depot"), body, "sg52-sheet"), q = (n) => sheet.querySelector("[data-sg52-" + n + "]"), word = campTownText46;
  sheet.querySelector(".sg52-porter>i").style.backgroundImage = 'url("' + campCrewFace(g, "porter") + '")';
  let orderCard = campFoodCard53(h, g, "sort", sheet.querySelector(".sg52-body"));
  sheet.querySelector(".sg52-porter").after(sheet.querySelector("[data-food53]"));
  let routeFailed = 0, stamp = "", items = /* @__PURE__ */ new Map(), walk = () => {
    h.walkSort52() || (routeFailed = performance.now() + 2e3, paint());
  };
  q("go").onclick = () => {
    campSortInfo52(g).near ? h.closeSheet() : walk();
  }, q("list").onclick = (e) => {
    let el2 = e.target.closest("[data-take52]");
    !el2 || el2.disabled || campSortWithdraw52(g, el2.dataset.take52) && (save(), paint());
  };
  function paint() {
    if (!sheet.isConnected) return;
    orderCard();
    let info = campSortInfo52(g), stock = info.stock, used = stock.length + info.carried.length;
    word(q("count"), used + " / " + info.capacity), q("meter").max = info.capacity, q("meter").value = used;
    let failed = performance.now() < routeFailed;
    word(q("go"), failed ? w("Путь закрыт", "Route unavailable") : info.near ? w("К игре", "Resume") : w("К разгрузке", "Walk to receiving"));
    let status;
    info.phase === "deliver" && info.item ? status = campSortTitle52(info.item) + " → " + campSortPlace52(g, info.dest) : info.carried.length ? status = w("В пути · ", "In transit · ") + info.carried.length : info.phase === "fetch" ? status = w("Идёт за грузом", "Walking to the load") : info.porters ? stock.length ? status = w("Ждут свободного приёмника", "Waiting for a free destination") : status = w("Ждут груз", "Waiting for goods") : status = w("Первый придёт с пилорамы", "First porter joins at the sawmill"), info.phase === "deliver" && info.carried.length && (status += " · " + info.carried.length), word(q("activity"), status), q("runs").hidden = !info.delivered, word(q("runs"), w("Доставлено", "Delivered") + " · " + info.delivered), word(q("heading"), stock.length && info.near ? w("Взять с полки", "Take from shelf") : w("На полках", "On the shelves"));
    let ticket = campOrderActive(g), held = [];
    if (info.near && ticket)
      for (let [item, need] of Object.entries(ticket.goods)) {
        let n = Math.min(need, g.bagCount(item));
        n && held.push(campSortTitle52(item) + " ×" + n);
      }
    let note = q("ticket");
    note.hidden = !held.length, held.length && word(note, w("В рюкзаке для заказа «", "In your pack for “") + w(...ticket.name) + w("» · ", "” · ") + held.join(", ")), q("empty").hidden = !!(stock.length || held.length), word(q("empty"), info.rescue && !info.open ? w("Можно оставить прежнюю добычу", "You can store earlier finds here") : w("Подойдите с грузом", "Bring goods to the counter"));
    let counts = /* @__PURE__ */ new Map();
    for (let id2 of stock) counts.set(id2, (counts.get(id2) || 0) + 1);
    let spaceInPack = g.bag.length + g.pending.length < g.cap, canTake = info.near && spaceInPack, sig = [...counts.keys()].join("|");
    if (sig !== stamp) {
      let current = document.activeElement?.dataset?.take52, group = q("list");
      group.replaceChildren(), items.clear();
      for (let id2 of counts.keys()) {
        let b = document.createElement("button");
        b.type = "button", b.className = "sg52-item", b.dataset.take52 = id2, b.innerHTML = '<i aria-hidden="true">' + ia(id2) + "</i><span></span><b></b>", b.querySelector("span").textContent = campSortTitle52(id2), group.append(b), items.set(id2, b);
      }
      current && items.has(current) && canTake && items.get(current).focus({ preventScroll: !0 }), stamp = sig;
    }
    for (let [id2, n] of counts) {
      let b = items.get(id2);
      word(b.lastChild, "×" + n), b.disabled = !canTake, b.setAttribute("aria-label", w("Взять одну единицу · ", "Take one · ") + campSortTitle52(id2) + " · " + n);
    }
    info.near && stock.length && !spaceInPack && word(q("heading"), w("На полках · рюкзак полон", "On the shelves · pack full"));
  }
  h.drawSort52 = paint, paint();
}
function campTillBack51(h, p, label, go2) {
  let head = p?.querySelector(".sheet-h");
  if (!head) return;
  let back = head.querySelector(".eh46-back");
  if (!back) {
    back = h.estate46.backButton("", go2), head.prepend(back);
    let icon = head.querySelector(".ico");
    icon && (icon.hidden = !0);
  }
  back.title = label, back.setAttribute("aria-label", label), back.onclick = go2;
}
function campTillItem51(item, w) {
  if (!item) return w("Прилавок", "Counter");
  let names = campOrderItemNames[item];
  if (names) return w(...names);
  let text = estateItem(item);
  return text.charAt(0).toLocaleUpperCase(qa()) + text.slice(1);
}
function campTillPicture51(node, item) {
  if (node.dataset.good === item) return;
  node.dataset.good = item;
  let kinds = { meat: "meat", smoked_meat: "meat", hide: "hide", berry: "berries", leather: null }, art = item === "kiosk" ? "kiosk" : item.startsWith("log_") ? "log" : item.startsWith("plank_") ? "plank" : kinds[item];
  node.innerHTML = art ? campEstateIcon46(art) : ia(item);
}
function campMarketShelf57(g, item) {
  return campGuestGoods51.includes(item) && g.pads.get(estateProductPad(item) || { wool: "pad_wool", berry: "pad_berry" }[item]) || null;
}
function campMarketCanDisplay57(g, p, item) {
  if (!p?.built || !p.spot.sale || !estatePadCanStore(p, item) || g.bagCount(item) < 1 || campOrderKeeps(g, p, item) || campYardBagFree38(g, item) < 1) return !1;
  let merchant = g.merchant;
  if (merchant?.state === "wait" && merchant.item === item && merchant.got > 0 && g.bagCount(item) <= merchant.need - merchant.got) return !1;
  let id2 = p.spot.id, promised = estateInbound(g, id2) + estatePlannedHaul(g, id2) + estateInbound(g, "@store:" + id2) + estatePlannedHaul(g, "@store:" + id2);
  return p.stock.length + promised < p.cap && CampStock.reserveForBuild(g, item, 1) <= CampStock.count(g, item);
}
function campMarketPack57(g) {
  let best = null, shortest = 1 / 0, hero = g.world.hero;
  for (let item of new Set(g.bag)) {
    let p = campMarketShelf57(g, item);
    if (!campMarketCanDisplay57(g, p, item)) continue;
    let distance = Math.hypot(hero.x - p.spot.x, hero.z - p.spot.z);
    distance < shortest && (best = { item, pad: p.spot.id }, shortest = distance);
  }
  return best;
}
function campMarketStepShelf57(g, p) {
  let job = g.journeyWalk?.restock57 || g.atMarketShelf57, id2 = p.spot.id;
  if (g.stayedAtShelf57 === id2) return !0;
  if (job?.pad !== id2) return !1;
  if (campMarketCanDisplay57(g, p, job.item)) {
    let from = g.bag.lastIndexOf(job.item);
    g.bag.splice(from, 1), p.stock.push(job.item), g.itemSeen[job.item] ??= g.time, g.stats.unloads++, g.events.push({ type: "toPad", item: job.item, pad: id2, fromSlot: from, slot: p.stock.length - 1 });
  }
  return g.journeyWalk && delete g.journeyWalk.restock57, g.atMarketShelf57 = null, g.stayedAtShelf57 = id2, g.estateCommitted = !0, !0;
}
function campMarketClearShelf57(g, p) {
  let id2 = p.spot.id;
  g.stayedAtShelf57 === id2 && (g.stayedAtShelf57 = ""), g.atMarketShelf57?.pad === id2 && (g.atMarketShelf57 = null);
}
function campMarketStartShelf57(h, g, requested) {
  if (!requested || campMarketVisit57(g).state !== "browse") return !1;
  let pad = campMarketShelf57(g, requested.item);
  if (pad?.spot.id !== requested.pad || !campMarketCanDisplay57(g, pad, requested.item) || g.passenger39?.aboard) return !1;
  let job = { item: requested.item, pad: requested.pad };
  return g.onPad(pad) ? (g.stayedAtShelf57 = "", g.atMarketShelf57 = job, h.closeSheet(), !0) : h.campCashWalk45({ spot: pad.spot }) ? (g.journeyWalk.restock57 = job, !0) : !1;
}
function campVisitTicket57(h, g, p) {
  let w = estateWords, write = campTownText46, ticket = document.createElement("div");
  ticket.className = "visit57-ticket", ticket.hidden = !0, ticket.innerHTML = '<div class="visit57-line"><i class="visit57-art" aria-hidden="true"></i><div><small></small><b></b></div><output></output></div><div class="visit57-meter" aria-hidden="true"><i></i></div><button type="button" class="visit57-restock"><i></i><span></span><em aria-hidden="true">›</em></button>', p.querySelector(".ct51-order").append(ticket);
  let line = ticket.querySelector(".visit57-line"), badge = line.querySelector("output"), meter = ticket.querySelector(".visit57-meter"), bar = meter.firstElementChild, title = line.querySelector("small"), label = line.querySelector("b"), art = line.firstElementChild, button = ticket.querySelector("button"), action = button.querySelector("span"), goods = button.firstElementChild;
  title.textContent = w("Гость экскурсии", "Tour guest");
  let delivery = null, noticeUntil = 0;
  button.onclick = () => {
    campMarketStartShelf57(h, g, delivery) || (noticeUntil = performance.now() + 1600, paint());
  };
  function paint(info) {
    let visit = campMarketVisit57(g), primary = visit.buyer && info?.customer?.id === visit.buyer.id, receipt = visit.state === "bought" && info?.last?.outing51 === g.outings39.completed + 1;
    if (ticket.hidden = visit.state === "none" || primary || receipt, ticket.hidden) return;
    let text = {
      browse: ["Ждёт поставку", "Waiting for stock"],
      shopping: ["У прилавка", "At the stall"],
      reroute: ["Выбрал другой товар", "Switched stalls"],
      checkout: ["Идёт к кассе", "Going to the till"],
      bought: ["Покупка оплачена", "Purchase paid"],
      empty: ["К поезду без покупки", "Leaving empty-handed"]
    };
    visit.state === "checkout" && visit.buyer?.state === "queue" && (text.checkout = ["В очереди", "In line"]), write(label, w(...text[visit.state]));
    let icon = visit.item || "visit-train";
    art.dataset.kind !== icon && (art.dataset.kind = icon, visit.item ? campTillPicture51(art, icon) : (art.removeAttribute("data-good"), art.innerHTML = campEstateIcon46("train"))), meter.hidden = visit.state !== "browse", meter.hidden || (bar.style.width = Math.max(0, Math.min(1, visit.left / campBrowseDuration57)) * 100 + "%");
    let fare = g.outings39.trip?.purchase51?.paid, note = visit.state === "browse" ? visit.left + w(" с", " s") : visit.state === "bought" && fare ? "+" + fare : visit.item ? campTillItem51(visit.item, w) : "";
    if (write(badge, note), badge.hidden = !note, delivery = visit.state === "browse" ? campMarketPack57(g) : null, button.hidden = !delivery, delivery) {
      campTillPicture51(goods, delivery.item);
      let nouns = { jam: ["варенье", "jam"], wool: ["шерсть", "wool"], berry: ["ягоду", "a berry"], yarn: ["пряжу", "yarn"], leather: ["кожу", "leather"], meat_smoked: ["копчёное мясо", "smoked meat"] };
      write(action, performance.now() < noticeUntil ? w("Путь закрыт", "Route unavailable") : w("Отнести ", "Bring ") + w(...nouns[delivery.item])), button.title = w("Одна штука из рюкзака", "One item from your pack");
    }
  }
  return paint;
}
function campVisitTillLink57(h, g, host, wrap) {
  let w = estateWords, button = document.createElement("button");
  return button.type = "button", button.className = "visit57-till", button.innerHTML = campEstateIcon46("kiosk") + '<span></span><i aria-hidden="true">›</i>', button.querySelector("span").textContent = w("Касса лагеря", "Camp till"), host.append(button), button.onclick = () => {
    let origin = wrap.dataset.ebranch || "";
    h.openCampTill51({ excursion57: !0, origin });
  }, () => {
    button.hidden = campMarketVisit57(g).state === "none";
  };
}
function campOpenTill51(h, g, save, source) {
  let w = estateWords, art = campEstateIcon46, text = campTownText46, number = (n) => n.toLocaleString(qa()), body = '<div class="ct51-body"><section class="ct51-order"><div class="ct51-shop"><div class="ct51-good" aria-hidden="true"></div><div class="ct51-label"><small data-ct51-customer></small><h3 data-ct51-item></h3><span data-ct51-phase></span></div></div><div class="ct51-ticket"><div>' + art("store") + "<span>" + w("В продаже", "For sale") + '</span><b data-ct51-free></b><span class="ct159-reserved" data-ct51-reserved hidden></span></div><div>' + art("basket") + '<span data-ct51-queue-label></span><b data-ct51-queue></b></div></div></section><section class="ct51-cash"><div class="ct51-balance">' + art("coin") + "<div><small>" + w("На стойке", "At the till") + '</small><h3 data-ct51-balance></h3></div></div><button type="button" class="ct51-pay" data-ct51-visit></button><div class="ct51-receipt" data-ct51-receipt hidden><small>' + w("Последний чек", "Last receipt") + '</small><span></span><b></b></div></section><section class="ct51-staff"><div class="ct51-bio"><i class="ct51-face"></i><div><h3>' + w("Кассир", "Cashier") + '</h3><small data-ct51-duty></small></div><button type="button" class="ct51-profile" data-ct51-profile hidden></button></div><button type="button" class="ct51-auto" role="switch" data-ct51-auto><span>' + w("Перевод в кошелёк", "Wallet transfers") + '</span><i aria-hidden="true"></i></button><button type="button" class="ct51-hire" data-ct51-hire hidden></button></section></div>', p = h.mountSheet("campTill51", art("kiosk"), w("Касса лагеря", "Camp till"), body, "ct51-sheet"), paintVisit57 = campVisitTicket57(h, g, p), q = (key) => p.querySelector("[data-ct51-" + key + "]"), photo = campCrewFace(g, "cashier");
  photo && (p.querySelector(".ct51-face").style.backgroundImage = 'url("' + photo + '")'), source?.excursion57 && campTillBack51(h, p, w("Назад к экскурсии", "Back to the excursion"), () => {
    source.origin ? h.estate46.into(source.origin, () => h.openOutings39()) : h.openOutings39(), requestAnimationFrame(() => {
      (h.sheet?.querySelector(".visit57-till:not([hidden])") || h.sheet?.querySelector("[data-ex39=main]"))?.focus({ preventScroll: !0 });
    });
  }), source?.crew && campTillBack51(h, p, w("Назад в артель", "Back to the crew"), () => {
    source.branch ? h.estate46.into(source.branch, () => h.openCampCrew(source.role)) : h.openCampCrew(source.role);
    let entry = h.sheet?.querySelector("[data-cash51-entry]");
    entry && !entry.hidden && (entry.scrollIntoView({ block: "center" }), entry.focus({ preventScroll: !0 }));
  });
  let routeFailedUntil = 0, restockPlan = null;
  function routeFor(info) {
    if (g.table || campMarketVisit57(g).state === "browse" || !["empty", "reserved"].includes(info.phase)) return null;
    let plan = campJourney(g, "market");
    return plan?.spot && (plan.trees?.length || plan.spot.x !== ei.playerRing[0] || plan.spot.z !== ei.playerRing[1]) ? plan : null;
  }
  let phases = {
    checkout: ["Идёт расчёт", "Checking out"],
    toTill: ["Идёт к кассе", "Going to the till"],
    shopping: ["Собирает корзину", "Filling a basket"],
    waiting: ["Ждём покупателя", "Waiting for a customer"],
    reserved: ["Товары отложены", "Stock reserved"],
    empty: ["Нужен товар", "Waiting for stock"]
  };
  q("visit").onclick = () => {
    if (restockPlan) {
      let plan = routeFor(campCashInfo51(g));
      if (plan) {
        h.campCashWalk45(plan) || (routeFailedUntil = performance.now() + 2600, draw());
        return;
      }
    }
    if (g.playerAtCashier()) {
      h.closeSheet();
      return;
    }
    h.campWalkToTill() || (routeFailedUntil = performance.now() + 2600, draw());
  }, q("hire").onclick = () => {
    h.campHireCashier() || (routeFailedUntil = performance.now() + 2600, draw());
  }, q("auto").onclick = () => {
    let book = campCashBook45(g);
    !g.isBuilt("cashier_hire") || !book.seen || (book.auto = !book.auto, book.elapsed = 0, g.estateCommitted = !0, save(), draw());
  }, q("profile").textContent = w("Артель", "Crew"), q("profile").onclick = () => {
    let branch = p.dataset.ebranch || "";
    h.openCampCrew("cashier"), h.sheetKind === "hut" && campTillBack51(h, h.sheet, w("Назад к кассе", "Back to the till"), () => {
      branch ? h.estate46.into(branch, () => h.openCampTill51(source)) : h.openCampTill51(source);
      let button = h.sheet?.querySelector("[data-ct51-profile]");
      button && (button.scrollIntoView({ block: "nearest" }), button.focus({ preventScroll: !0 }));
    });
  };
  function draw() {
    if (!p.isConnected) return;
    let info = campCashInfo51(g), c = info.customer, last = info.last, at = g.playerAtCashier(), hired = g.isBuilt("cashier_hire"), book = campCashBook45(g);
    paintVisit57(info);
    let phase = c?.changed57 && c.state === "walk" && c.after === "take" ? w("К другому прилавку", "Heading to another stall") : w(...phases[info.phase]);
    text(q("customer"), c ? c.outing51 ? w("Гость экскурсии", "Tour guest") : w("Покупатель", "Customer") : w("Лесной лагерь", "Forest camp")), text(q("item"), c ? campTillItem51(c.want, w) + " × " + (c.got.length && ["toTill", "checkout"].includes(info.phase) ? c.got.length : c.n) : w("Лавка лагеря", "Camp shop")), campTillPicture51(p.querySelector(".ct51-good"), c?.want || "kiosk"), text(q("phase"), phase), text(q("queue-label"), w("В очереди", "In line")), text(q("queue"), number(info.queue)), text(q("free"), number(info.free));
    let blocked = q("reserved");
    blocked.hidden = info.reserved === 0, blocked.hidden || text(blocked, w("Отложено: ", "Set aside: ") + number(info.reserved)), text(q("balance"), number(g.table)), q("balance").setAttribute("aria-label", w("Монеты · ", "Coins · ") + number(g.table)), restockPlan = routeFor(info);
    let action = restockPlan ? restockPlan.label : at ? w("К игре", "Resume") : g.table ? w("К стойке за выручкой", "Collect at till") : w("К стойке", "Visit till");
    text(q("visit"), performance.now() < routeFailedUntil ? w("Путь закрыт", "Route unavailable") : action);
    let receipt = q("receipt");
    receipt.hidden = !last, last && (text(receipt.querySelector("small"), last.outing51 ? w("Чек экскурсанта", "Tour guest receipt") : w("Последний чек", "Last receipt")), text(receipt.querySelector("span"), campTillItem51(last.item, w) + " × " + last.qty), text(receipt.querySelector("b"), "+" + number(last.coins)));
    let hire = q("hire"), auto = q("auto"), plot = g.builds.get("cashier_hire");
    q("profile").hidden = !hired || !g.isBuilt("sawmill") || !!source?.crew, auto.hidden = !hired, auto.disabled = !book.seen, auto.setAttribute("aria-checked", String(book.auto)), hire.hidden = hired || plot?.state !== "holo", hire.hidden || text(hire, w("К найму · ", "Visit hiring point · ") + number(g.remaining("cashier_hire").coins) + w(" мон.", " coins"));
    let duty = hired ? book.seen ? book.auto ? w("Перевод раз в 8 с", "Transfers every 8 s") : w("Выручка на стойке", "Takings stay at till") : w("Заберите первую выручку", "Collect your first takings") : plot?.state === "holo" ? w("Можно нанять", "Available to hire") : plot?.state === "building" ? w("Готовит стойку", "Setting up the counter") : w("После постройки · ", "Build first · ") + St("bld.lodge");
    text(q("duty"), duty);
  }
  h.refreshCampTill51 = draw, draw();
}
function campCrewTraining67(state, lines, training, g, w, crew, offers) {
  let words = estateWords, k = w.kind, firstPorter = k === "porter" && crew.find((x) => x.kind === "porter") === w, applicable = offers.filter((o) => !(firstPorter && o.stat === "cap" && Math.min(4, o.to) === Math.min(4, o.from))), unlocked = g.isBuilt(B.workerUp.unlock), shared = crew.some((other) => other !== w && other.kind === k), sig = JSON.stringify([qa(), w.id, k, unlocked, shared, applicable.map((o) => [o.stat, o.lvl, o.from, o.to, o.max, o.price])]);
  if (state.key !== sig) {
    state.key = sig;
    let label = words("Обучение", "Training"), summary = training.querySelector("summary");
    if (summary.textContent !== label && (summary.textContent = label), state.buttons = [], !applicable.length) {
      lines.textContent = unlocked ? words("У этого работника свои постоянные навыки.", "This worker has fixed skills.") : words("Постройте прядильню, чтобы обучать работников.", "Build the spinning hut to train your crew.");
      return;
    }
    let fmt = (n) => n.toLocaleString(qa(), { maximumFractionDigits: 2 }), trainKeys = { speed: ["Скорость", "Speed"], cap: ["Рюкзак", "Capacity"], power: ["Сила", "Power"] }, intro = shared ? "<p>" + words("Навык улучшится у всех работников этой профессии.", "Training improves the skill for everyone with this role.") + "</p>" : "";
    lines.innerHTML = intro + applicable.map((o) => {
      let skill = k === "cashier" && o.stat === "speed" ? words("Время расчёта", "Checkout time") : words(...trainKeys[o.stat]), unit = k === "cashier" && o.stat === "speed" ? words(" с", " s") : "";
      return '<div class="cw-up"><span><strong>' + skill + "</strong><small>" + fmt(o.from) + unit + (o.max ? "" : " → " + fmt(o.to) + unit) + "</small></span>" + (o.max ? "<small>" + St("wb.max") + "</small>" : '<button type="button" data-crew-train="' + o.stat + '" aria-label="' + skill + " · " + o.price + " " + words("монет", "coins") + '" ' + (g.coins < o.price ? "disabled" : "") + ">" + it.coin + o.price + "</button>") + "</div>";
    }).join("");
    let prices = new Map(applicable.filter((o) => !o.max).map((o) => [o.stat, o.price]));
    state.buttons = Array.from(lines.querySelectorAll("[data-crew-train]"), (node) => ({ node, price: prices.get(node.dataset.crewTrain) }));
  }
  for (let { node, price } of state.buttons || []) {
    let disabled = g.coins < price;
    node.disabled !== disabled && (node.disabled = disabled);
  }
}
function campCrewNames67(crew) {
  let counts = /* @__PURE__ */ new Map(), ordinals = /* @__PURE__ */ new Map(), names = /* @__PURE__ */ new Map();
  for (let person of crew) counts.set(person.kind, (counts.get(person.kind) || 0) + 1);
  for (let person of crew) {
    let n = (ordinals.get(person.kind) || 0) + 1;
    ordinals.set(person.kind, n), names.set(person, St("bld." + person.kind) + (counts.get(person.kind) > 1 ? " " + n : ""));
  }
  return names;
}
function campOpenCrew(hud, g, save, role, preferLatest = !1) {
  let words = estateWords, wrap = hud.mountSheet("hut", Qt.porter, words("Артель лагеря", "Camp crew"), `
    <nav class="cw-roster"></nav><button type="button" class="cw-cashier-hire" hidden></button><button type="button" class="cw-till" hidden></button>
    <section class="cw-person"><div class="cw-photo"></div><div class="cw-bio"><h3></h3><div class="cw-state"></div><div class="cw-bag"></div></div></section>
    <button type="button" class="sh54-watch" hidden></button><button type="button" class="ct51-entry" data-cash51-entry hidden></button>
    <section class="cw-cash45" hidden><header><i aria-hidden="true">${it.coin}</i><h4 class="cw-cash45-name"></h4></header>
    <button type="button" class="cash45-toggle" data-cash45-mode aria-pressed="false"><b></b><small></small></button>
    <p class="cw-cash45-note"></p><small class="cw-cash45-result" hidden></small><button class="cash45-next" type="button" data-cash45-next hidden></button></section>
    <section class="cw-work"><h4></h4><div class="cw-options"></div><p class="cw-hint"></p></section>
    <details class="cw-training"><summary></summary><div class="cw-train-rows"></div></details>`, "cw-sheet"), q = (sel) => wrap.querySelector(sel), roster = q(".cw-roster"), choices = q(".cw-options"), training = q(".cw-training"), lines = q(".cw-train-rows");
  hud.openMillControls45 && campMillSwitch45(wrap.querySelector(".sheet-h"), "crew", () => hud.openMillControls45()), roster.setAttribute("aria-label", words("Работники", "Crew members"));
  let hire = q(".cw-cashier-hire"), hirePriceKey = "";
  hire.onclick = () => {
    hud.campHireCashier?.() || (hire.textContent = words("Вернитесь в лагерь для найма", "Return to camp to hire the cashier"));
  }, wrap.dataset.p45People = g.heroKind;
  let roleIcon = (k) => Qt[k] || { hunter: Qt.club, miner: it.axe, picker: Mt.berry }[k] || it.bag, selected = (Number.isSafeInteger(preferLatest) && preferLatest >= 0 ? g.workers.list.filter((w) => w.kind === role)[preferLatest] : null) || (preferLatest === !0 && (role === "porter" || role === "lumberjack") ? g.workers.list.slice().reverse().find((w) => w.kind === role) : null) || g.workers.list.find((w) => w.kind === role) || g.workers.list.find((w) => w.id === hud.campCrewId) || g.workers.list.find((w) => w.kind === "porter") || g.workers.list[0], desk = q(".cw-cash45"), cashMode = q("[data-cash45-mode]"), cashNote = q(".cw-cash45-note"), cashResult = q(".cw-cash45-result"), cashAction = q("[data-cash45-next]");
  function drawCash() {
    let hired = g.isBuilt("cashier_hire"), book = campCashBook45(g), current = selected?.kind === "cashier", entry = q("[data-cash51-entry]");
    if (entry.hidden = hired ? !current : !1, !entry.hidden && !entry.firstChild && (entry.innerHTML = campEstateIcon46("kiosk") + "<b>" + words("Касса лагеря", "Camp till") + '</b><i aria-hidden="true">›</i>', entry.onclick = () => hud.openCampTill51({ crew: !0, role: selected?.kind || "", branch: wrap.dataset.ebranch || "" })), desk.hidden = hired ? !current : g.builds.get("cashier_hire")?.state === "holo", desk.hidden) return;
    let ready = hired && book.seen;
    q(".cw-cash45-name").textContent = words("Кассовая книга", "Cash ledger"), cashMode.hidden = !hired, cashMode.disabled = !ready, cashMode.setAttribute("aria-pressed", String(book.auto)), cashMode.querySelector("b").textContent = words("Автоперевод", "Auto-transfer"), cashMode.querySelector("small").textContent = book.auto ? words("Вкл.", "On") : words("Выкл.", "Off"), cashResult.hidden = !book.total, book.total && (cashResult.textContent = words("Последний перевод +", "Last transfer +") + book.last + words(" · Всего ", " · Total ") + book.total);
    let next = null;
    if (hired)
      book.seen ? book.auto ? cashNote.textContent = words("Раз в 8 секунд кассир переводит свободную выручку со стола в кошелёк.", "Every 8 seconds the cashier transfers the available till balance to your wallet.") : cashNote.textContent = words("Выручка остаётся на столе. Кассиру можно поручить её перевод.", "Coins stay on the counter. Turn on transfers to have the cashier collect them.") : cashNote.textContent = words("Один раз заберите монеты у кассы, чтобы открыть автоперевод.", "Collect coins at the till once to unlock automatic transfers.");
    else {
      let plot = g.builds.get("cashier_hire");
      cashNote.textContent = plot?.state === "holo" ? words("Оплатите наём у стойки.", "Pay the hiring fee at the counter.") : words("Для найма нужен «", "Hiring requires the ") + St("bld.lodge") + words("».", ".");
    }
    if (!hired && !g.isBuilt("lodge") && (next = campJourney(g, "lodge"), !next?.spot && !next?.trees?.length && (next = null)), hired && !g.table && !g.customers.some((c) => c.state !== "leave")) {
      let plan = campJourney(g, "market");
      (plan?.trees?.length || plan?.spot && plan.spot.x !== ei.playerRing[0]) && (next = plan);
    }
    cashAction.hidden = !next || !hud.campCashWalk45, next && !cashAction.hidden ? (cashAction.textContent = next.label, cashAction.title = next.reason || "", cashAction.onclick = () => hud.campCashWalk45(next)) : cashAction.onclick = null;
  }
  cashMode.onclick = () => {
    if (selected?.kind !== "cashier" || !g.isBuilt("cashier_hire")) return;
    let book = campCashBook45(g);
    book.seen && (book.auto = !book.auto, book.elapsed = 0, save(), redraw());
  };
  let watch = q(".sh54-watch");
  watch.textContent = words("Найти лесоруба", "Find woodcutter"), watch.onclick = () => {
    selected?.kind === "lumberjack" && hud.watchLumberjack54(selected.id);
  };
  let rosterKey = "", faceKey = "", choiceKey = "", trainState = { key: null, buttons: [] };
  function button(value, label, icon, active, attr) {
    return '<button type="button" ' + attr + '="' + value + '" aria-pressed="' + active + '"><i aria-hidden="true">' + icon + "</i><span>" + label + "</span></button>";
  }
  function redraw() {
    if (!wrap.isConnected) return;
    let crew = g.workers.list;
    crew.includes(selected) || (selected = crew.find((person) => person.id === hud.campCrewId) || crew.find((person) => person.kind === "porter") || crew[0]);
    let hiring = g.builds.get("cashier_hire")?.state === "holo" && !!hud.campHireCashier;
    if (hire.hidden === hiring && (hire.hidden = !hiring), hiring) {
      let due = g.remaining("cashier_hire").coins, key = qa() + ":" + due;
      hirePriceKey !== key && (hirePriceKey = key, hire.textContent = words("К месту найма кассира", "Walk to the cashier hiring point") + " · " + due + words(" монет", " coins"));
    } else hirePriceKey = "";
    if (drawCash(), watch.hidden = selected?.kind !== "lumberjack", !selected) {
      roster.hidden = !0, q(".cw-person").hidden = !0, q(".cw-work").hidden = !0, training.hidden = !0, rosterKey = faceKey = choiceKey = "", trainState.key = null;
      return;
    }
    q(".cw-person").hidden = !1, training.hidden = !1;
    let w = selected, k = w.kind, names = campCrewNames67(crew), name = names.get(w), rosterSig = crew.map((person) => person.id + ":" + names.get(person)).join("|") + "|" + w.id;
    rosterKey !== rosterSig && (rosterKey = rosterSig, roster.hidden = crew.length < 2, roster.innerHTML = crew.map((person) => button(person.id, names.get(person), '<span class="p45-worker" data-portrait="' + person.kind + '">' + roleIcon(person.kind) + "</span>", person.id === w.id, "data-crew-worker")).join(""));
    let faceSig = [w.id, g.heroKind, k].join("|");
    if (faceKey !== faceSig) {
      faceKey = faceSig, q(".cw-photo").dataset.portrait = k;
      let face = typeof campCrewFace == "function" ? campCrewFace(g, k) : "";
      q(".cw-photo").innerHTML = face ? '<img class="camp-crew-face" src="' + face + '" alt="">' : roleIcon(k);
    }
    campTownText46(q(".cw-bio h3"), name), campTownText46(q(".cw-state"), campCrewActivity(g, w));
    let hasCount = ["lumberjack", "hunter", "porter"].includes(k), pack = k === "cashier" ? words("Монеты на столе", "Coins at the till") + " · " + g.table : words("Груз", "Load") + " " + (w.estateLoad ? 1 : w.bag.length) + " / " + (w.estateLoad ? 1 : estateWorkerCapacity(g.workers, w));
    hasCount && (pack += words("  ·  Доставлено ", "  ·  Delivered ") + w.carried), campTownText46(q(".cw-bag"), pack);
    let till = q(".cw-till");
    till.hidden = k !== "cashier" || !g.table || !hud.campWalkToTill, till.hidden || (till.textContent = words("К кассе за выручкой", "Walk to collect takings"), till.onclick = hud.campWalkToTill);
    let modes = k === "porter" ? Object.keys(campCrewModes) : k === "lumberjack" ? ["", ...Ma.options(g)] : [], mode = k === "porter" ? campCrewRoute(w) : Ma.ofWorker(g, w) || "", optSig = [qa(), w.id, mode, ...modes].join("|");
    if (choiceKey !== optSig) {
      choiceKey = optSig, q(".cw-work").hidden = !modes.length, q(".cw-work h4").textContent = k === "porter" ? words("Что возить в первую очередь", "Delivery priority") : words("Какие деревья рубить", "Tree preference");
      let icons = { auto: Mt.favAuto, mill: it.log || it.axe, trade: it.coin };
      k === "porter" ? (choices.innerHTML = modes.map((id2) => button(id2, words(...campCrewModes[id2].title), icons[id2], id2 === mode, "data-crew-route")).join(""), q(".cw-hint").textContent = words(...campCrewModes[mode].hint)) : k === "lumberjack" && (choices.innerHTML = modes.map((id2) => button(id2, St(id2 ? "tree." + id2 : "fav.auto"), id2 ? Zl[id2] : Mt.favAuto, id2 === mode, "data-crew-tree")).join(""), q(".cw-hint").textContent = mode ? words("Ищет выбранную породу. Если её поблизости нет, рубит другие деревья.", "Looks for this species first, then takes another tree if none is available.") : words("Выбирает дерево по потребностям лагеря и расстоянию.", "Chooses a tree based on camp needs and distance."));
    }
    let offers = g.workerUpOpen(k) ? Object.keys(B.workerUp[k] || {}).map((stat) => ({
      kind: k,
      stat,
      ...g.workerOffer(k, stat)
    })) : [];
    campCrewTraining67(trainState, lines, training, g, w, crew, offers);
  }
  function keepFocus(target, fn2) {
    let attr = Object.keys(target.dataset)[0];
    fn2(), Array.from(wrap.querySelectorAll("button")).find((b) => b.dataset[attr] === target.dataset[attr])?.focus({ preventScroll: !0 });
  }
  roster.addEventListener("click", (event) => {
    let el2 = event.target.closest("[data-crew-worker]");
    if (!el2) return;
    let person = g.workers.list.find((person2) => person2.id === Number(el2.dataset.crewWorker));
    person && (selected = person, hud.campCrewId = selected.id, keepFocus(el2, redraw));
  }), choices.addEventListener("click", (event) => {
    let el2 = event.target.closest("button");
    if (el2) {
      if (el2.hasAttribute("data-crew-route")) {
        let next = campValidRoute(el2.dataset.crewRoute);
        if (next === campCrewRoute(selected)) return;
        selected.campRoute = next, selected.estateCheck = 0;
      } else if (el2.hasAttribute("data-crew-tree")) {
        if (!Ma.set(g, g.workers.lumberSlot(selected), el2.dataset.crewTree || null)) return;
      } else return;
      save(), keepFocus(el2, redraw);
    }
  }), lines.addEventListener("click", (event) => {
    let el2 = event.target.closest("[data-crew-train]");
    el2 && Gt.hutBuy(g, selected.kind, el2.dataset.crewTrain) && (pt.play("upgrade_bought"), save(), keepFocus(el2, redraw));
  }), hud.refreshCrew = redraw, redraw();
}
var campCrewPortraits = { "forester-cashier": "assets/images/ui/img-0509c61f7a.webp", "forester-hunter": "assets/images/ui/img-02e7ee97e0.webp", "forester-lumberjack": "assets/images/ui/img-ca52489c48.webp", "forester-miner": "assets/images/ui/img-0c7a3d33d0.webp", "forester-picker": "assets/images/ui/img-5517e23da4.webp", "forester-porter": "assets/images/ui/img-74fb1b025a.webp", "goblin-cashier": "assets/images/ui/img-b9c8e1dcc7.webp", "goblin-hunter": "assets/images/ui/img-43cecf5160.webp", "goblin-lumberjack": "assets/images/ui/img-b401df29c2.webp", "goblin-miner": "assets/images/ui/img-8d01d21478.webp", "goblin-picker": "assets/images/ui/img-b7eb460ad1.webp", "goblin-porter": "assets/images/ui/img-54d9424680.webp" };
function campCrewFace(g, kind) {
  return campCrewPortraits[g.heroKind + "-" + kind] || "";
}
var mS = class {
  constructor(t) {
    this.hooks = t, this.top = Hi(`<div class="hud-top">
      <button class="ll-hero hk-portrait" data-k="portrait"><span class="ll-face"><i class="ll-ico">${it.forester}</i></span><span class="ll-lv lvl">1</span></button>
      <div class="ll-chip hk-coins" data-k="coins"><i class="ll-ico">${it.coin}</i><b class="cn">0</b></div>
      <button class="ll-round hk-set" data-k="settings"><i class="ll-ico">${it.gear}</i></button>
    </div>`), this.root.appendChild(this.top), this.heartsEl = Hi('<div class="hud-hearts" hidden></div>'), this.vitals = document.createElement("div"), this.vitals.className = "camp-vitals", this.root.appendChild(this.vitals), this.vitals.appendChild(this.heartsEl), this.gemsEl = Hi(`<div class="ll-chip hk-gems" data-k="gems" hidden><i class="ll-ico">${Mt.gem}</i><b class="cn">0</b></div>`), this.top.querySelector(".hk-set").before(this.gemsEl), this.declineEl = Hi(`<button class="ll-btn ll-btn--danger hk-decline" data-k="decline" hidden><i class="ll-ico">${Mt.merchant}</i><span></span></button>`), this.declineEl.addEventListener("click", () => this.onDecline()), this.side = Hi(`<div class="hud-side"><button class="ll-round hk-daily ll-off" data-k="daily"><i class="ll-ico">${Qt.daily}</i><span class="ll-badge" hidden>!</span></button></div>`), this.side.appendChild(this.declineEl), this.root.appendChild(this.side), this.dailyBtn = this.side.querySelector('[data-k="daily"]'), this.dailyBtn.addEventListener("click", () => this.onDaily()), this.coinsEl = this.top.querySelector(".hk-coins"), this.coinNum = this.coinsEl.querySelector(".cn"), this.lvlEl = this.top.querySelector(".lvl"), this.top.querySelector('[data-k="settings"]').addEventListener("click", () => this.openSettings()), this.top.querySelector('[data-k="portrait"]').addEventListener("click", () => this.hooks.onPortrait?.()), this.hand = Hi(`<div class="hand" aria-hidden="true"><span class="trail"></span>${it.hand}</div>`), this.root.appendChild(this.hand), this.applyLang(), x1(() => this.applyLang());
  }
  root = document.getElementById("ui");
  top;
  coinsEl;
  coinNum;
  lvlEl;
  hand;
  side;
  dailyBtn;
  heartsEl;
  gemsEl;
  heartsSig = "";
  gemsN = -1;
  declineEl;
  onDecline = () => {
  };
  onDaily = () => {
  };
  sheet = null;
  shown = -1;
  applyLang() {
    let t = (e, i) => {
      let n = this.top.querySelector(e);
      n && (n.setAttribute("aria-label", St(i)), n.title = St(i));
    };
    t('[data-k="settings"]', "hud.settings"), t('[data-k="coins"]', "hud.coins"), t('[data-k="portrait"]', "hud.level"), this.dailyBtn && (this.dailyBtn.setAttribute("aria-label", St("hud.daily")), this.dailyBtn.title = St("hud.daily")), this.sheet && this.openSettings();
  }
  setHearts(t) {
    let e = t ? `${t.n}/${t.max}` : "";
    if (e === this.heartsSig) return;
    let i = t && this.heartsSig && +this.heartsSig.split("/")[0] > t.n;
    this.heartsSig = e, this.heartsEl.hidden = !t, t && (this.heartsEl.innerHTML = Array.from({ length: t.max }, (n, s) => `<i class="ll-ico${s < t.n ? "" : " empty"}">${s < t.n ? Mt.heart : Mt.heartEmpty}</i>`).join(""), this.heartsEl.setAttribute("aria-label", `${St("m3.hearts")}: ${t.n}/${t.max}`), i && (this.heartsEl.classList.remove("is-shake"), this.heartsEl.offsetWidth, this.heartsEl.classList.add("is-shake")));
  }
  setDecline(t) {
    this.declineEl.hidden !== !t && (this.declineEl.hidden = !t, this.declineEl.querySelector("span").textContent = St("m3.merchant_decline"));
  }
  setGems(t) {
    t !== this.gemsN && (this.gemsN = t, this.gemsEl.hidden = t <= 0, this.gemsEl.querySelector(".cn").textContent = String(t), this.gemsEl.title = St("m3.gems"));
  }
  setCoins(t) {
    t !== this.shown && (this.shown >= 0 && t > this.shown && (this.coinsEl.classList.remove("is-pop"), this.coinsEl.offsetWidth, this.coinsEl.classList.add("is-pop")), this.shown = t, this.coinNum.textContent = this.formatCoins(t), this.coinsEl.setAttribute("aria-label", St("hud.coins") + " · " + t.toLocaleString(qa())), this.coinsEl.title = this.coinsEl.getAttribute("aria-label"));
  }
  formatCoins(value) {
    return value < 1e5 ? value.toLocaleString(qa()) : new Intl.NumberFormat(qa(), { notation: "compact", maximumFractionDigits: 1 }).format(value);
  }
  coinsOn = !0;
  revealCoins(t) {
    t !== this.coinsOn && (this.coinsOn = t, this.coinsEl.classList.toggle("ll-off", !t), t && (this.coinsEl.classList.remove("is-pop"), this.coinsEl.offsetWidth, this.coinsEl.classList.add("is-pop")));
  }
  setLevel(t) {
    this.lvlEl.textContent !== String(t) && (this.lvlEl.textContent = String(t), this.lvlEl.classList.remove("bump"), this.lvlEl.offsetWidth, this.lvlEl.classList.add("bump"));
  }
  setHero(t) {
    this.top.querySelector(".hk-portrait").dataset.face45 = t === "goblin" ? "goblin" : "forester", this.top.querySelector(".hk-portrait .ll-face .ll-ico").innerHTML = t === "goblin" ? it.goblin : it.forester;
  }
  setTopVisible(t) {
    this.top.style.visibility = t ? "" : "hidden";
  }
  sheetKind = "";
  handOn = !1;
  showHand(t) {
    t !== this.handOn && (this.handOn = t, this.hand.classList.toggle("on", t));
  }
  get sheetOpen() {
    return !!this.sheet;
  }
  closeSheet() {
    if (!this.sheet) return;
    this.sheetKind === "workbench" && (this.refreshGear = null), this.sheetKind === "hut" && (this.refreshCrew = null), this.sheetKind === "campTill51" && (this.refreshCampTill51 = null), this.sheetKind === "sort52" && (this.drawSort52 = null), this.huntSheetKeys?.abort(), this.huntSheetKeys = null;
    let returnTo = this.sheetInvoker;
    this.sheet.remove(), this.sheet = null, this.sheetKind = "", this.sheetInvoker = null, returnTo?.isConnected && returnTo.focus({ preventScroll: !0 });
  }
  mountSheet(t, e, i, n, s = "") {
    let branch = this.estate46?.pending || this.sheet?.dataset.ebranch;
    this.closeSheet();
    let o = Hi(`<div class="sheet-wrap" data-k="${t}-sheet"><div class="sheet ${s}" role="dialog" aria-modal="true">
      <button class="close" data-k="close" aria-label="${St("settings.close")}">${it.close}</button>
      <div class="sheet-h"><span class="ico">${e}</span><h2>${i}</h2></div>${n}</div></div>`);
    return o.addEventListener("pointerdown", (r) => {
      r.target === o && this.closeSheet();
    }), o.querySelector('[data-k="close"]').addEventListener("click", () => this.closeSheet()), this.root.appendChild(o), this.sheet = o, this.sheetKind = t, campFrame46(this, o, branch), campFocusSheet(this, o), o;
  }
  openWorkbench(game, buy) {
    campOpenGearBench(this, game, buy);
  }
  dailyState = "";
  setDaily(t, e) {
    let i = `${t}${e}`;
    if (i === this.dailyState) return;
    let n = this.dailyState === "" || this.dailyState.startsWith("false");
    this.dailyState = i, this.dailyBtn.classList.toggle("ll-off", !t), this.dailyBtn.querySelector(".ll-badge").hidden = !e, t && n && (this.dailyBtn.classList.remove("is-pop"), this.dailyBtn.offsetWidth, this.dailyBtn.classList.add("is-pop"));
  }
  openQuests(t, e, i, n) {
    let s = (h) => h.toLocaleString(qa() === "ru" ? "ru-RU" : "en-US"), o = t.length ? t.map((h) => {
      let d = Math.min(1, h.have / Math.max(1, h.need)), u = (St(h.textKey) ?? h.textKey).replace("{n}", s(h.need)), A = h.claimed ? `<span class="tag ok"><span class="ic">${it.check}</span></span>` : h.done && h.reward > 0 && !e ? `<button class="btn buy" data-claim="${h.id}" aria-label="${St("quest.claim")}"><span class="ic">${Qt.chest}</span><b class="num">${s(h.reward)}</b><span class="tap">${it.hand}</span></button>` : h.done ? `<span class="tag ok"><span class="ic">${it.check}</span></span>` : h.reward > 0 ? `<span class="tag rw"><span class="ic">${it.coin}</span><b class="num">${s(h.reward)}</b></span>` : "";
      return `<div class="up-row q-row${h.done ? " q-done" : ""}"><span class="up-ico q-ico">${Qt[h.icon] ?? ia(h.icon)}</span><div class="up-mid"><div class="up-name">${u}</div>
              <div class="ll-bar ll-bar--xp q-bar"><i style="width:${(d * 100).toFixed(0)}%"></i><b class="num">${s(h.have)}/${s(h.need)}</b></div></div>${A}</div>`;
    }).join("") : `<div class="off-t">${St("quest.empty")}</div>`, r = "";
    if (e && t.length) {
      let h = e.state;
      r = `<div class="q-chest is-${h}"><span class="q-chest-ico">${Qt.chest}</span>
        <span class="q-chest-r"><span class="ic">${it.coin}</span><b class="num">${s(e.coins)}</b><span class="ic">${Qt.crystal}</span><b class="num">5–10</b></span>
        ${h === "ready" ? `<button class="btn big" data-claim="chest">${St("quest.claim")}<span class="tap">${it.hand}</span></button>` : h === "claimed" ? `<span class="tag ok"><span class="ic">${it.check}</span></span>` : `<span class="tag lock"><span class="ic">${it.lock}</span></span>`}</div>`;
    }
    let l = i ? `<div class="q-reset"><span class="ic">${it.timer}</span>${St("quest.reset").replace("{t}", i)}</div>` : "", wrap = this.mountSheet("quests", Qt.daily, St("quest.title"), `<div class="ups quests">${o}</div>${r}${l}`);
    campDailyHeader45(wrap, t, e, i), wrap.querySelectorAll("[data-claim]").forEach((h) => h.addEventListener("click", () => {
      n(h.dataset.claim);
    }));
  }
  openNewBuilding(t, e = () => {
  }) {
    if (t === "sign3" || t === "sign4" || t === "sign5") return campSign345Reveal297(this, () => {
      e(), this.openCampTill51?.();
    }, t);
    if (t === "sign2") return campSign2Reveal296(this, () => {
      e(), this.openCampTill51?.();
    });
    if (t === "smelter2") return campSmelter2Reveal295(this, () => {
      e(), this.walkSmelter277?.();
    });
    if (t === "jam3") return campJam3Reveal294(this, () => {
      e(), this.walkJam268?.();
    });
    if (t === "tannery3") return campTannery3Reveal293(this, () => {
      e(), this.walkTannery267?.();
    });
    if (t === "charcoal2") return campCharcoal2Reveal292(this, () => {
      e(), this.walkCharcoal276?.();
    });
    if (t === "jam2") return campJam2Reveal291(this, () => {
      e(), this.walkJam268?.();
    });
    if (t === "tannery2") return campTannery2Reveal290(this, () => {
      e(), this.walkTannery267?.();
    });
    if (t === "lodge3") return campLodge3Reveal289(this, () => {
      e(), this.walkLodge260?.();
    });
    if (t === "sawmill4") return campSawmill4Reveal288(this, () => {
      e(), this.openMillControls45?.();
    });
    if (t === "hut4") return campHut4Reveal287(this, () => {
      e(), this.walkHut2270?.();
    });
    if (t === "lumberjack3_hire") return campLumberjack3Reveal286(this, () => {
      e(), this.openCampCrew?.("lumberjack", !0);
    });
    if (t === "sawmill3") return campSawmill3Reveal285(this, () => {
      e(), this.openMillControls45?.();
    });
    if (t === "warehouse3") return campWarehouse3Reveal284(this, () => {
      e(), this.walkWarehouse262?.();
    });
    if (t === "spinning2") return campSpin2Reveal283(this, () => {
      e(), this.walkSpin263?.();
    });
    if (t === "hut3") return campHut3Reveal282(this, () => {
      e(), this.walkHut2270?.();
    });
    if (t === "lodge2") return campLodge2Reveal281(this, () => {
      e(), this.walkLodge260?.();
    });
    if (t === "sawmill2") return campSawmill2Reveal280(this, () => {
      e(), this.openMillControls45?.();
    });
    if (t === "fwd_oak") return campOakDepotReveal279(this, () => {
      e(), this.walkOakDepot279?.();
    });
    if (t === "miner_hire") return campMinerReveal278(this, () => {
      e(), this.openCampCrew?.("miner");
    });
    if (t === "smelter") return campSmelterReveal277(this, () => {
      e(), this.walkSmelter277?.();
    });
    if (t === "charcoal") return campCharcoalReveal276(this, () => {
      e(), this.walkCharcoal276?.();
    });
    if (t === "fwd_spruce") return campSpruceDepotReveal275(this, () => {
      e(), this.walkSpruceDepot275?.();
    });
    if (t === "gate_spruce") return campSpruceReveal274(this, () => {
      e(), this.walkSpruce274?.();
    });
    if (t === "hunter_hire") return campHunterReveal273(this, () => {
      e(), this.openCampCrew?.("hunter");
    });
    if (t === "sign") return campSignReveal272(this, () => {
      e(), this.openCampTill51?.();
    });
    if (t === "lumberjack2_hire") return campLumberjack2Reveal271(this, () => {
      e(), this.openCampCrew?.("lumberjack", 1);
    });
    if (t === "hut2") return campHut2Reveal270(this, () => {
      e(), this.walkHut2270?.();
    });
    if (t === "porter_hire") return campPorterReveal269(this, () => {
      e(), this.openCampCrew?.("porter", !0);
    });
    if (t === "jam") return campJamReveal268(this, () => {
      e(), this.walkJam268?.();
    });
    if (t === "tannery") return campTanneryReveal267(this, () => {
      e(), this.walkTannery267?.();
    });
    if (t === "gate_oak") return campOakReveal266(this, () => {
      e(), this.walkOak266?.();
    });
    if (t === "first_yarn265") return campYarnReveal265(this, () => {
      e(), this.walkYarn265?.();
    });
    if (t === "pad_wool") return campWoolReveal264(this, e);
    if (t === "spinning") return campSpinReveal263(this, () => {
      e(), this.walkSpin263?.();
    });
    if (t === "warehouse2") return campWarehouseReveal262(this, () => {
      e(), this.walkWarehouse262?.();
    });
    if (t === "cashier_hire") return campCashierReveal261(this, () => {
      e(), this.openCampTill51?.();
    });
    if (t === "lodge") return campLodgeReveal260(this, () => {
      e(), this.walkLodge260?.();
    });
    if (t === "path_birch" || t === "trail_birch") return campBirchReveal259(this, () => {
      e(), this.walkBirch259?.();
    });
    if (t === "hut") return campHutReveal258(this, () => {
      e(), this.openCampCrew?.("lumberjack");
    });
    if (t === "sawmill") return campMillReveal257(this, () => {
      e(), this.openCampCrew?.("porter");
    });
    if (t === "pad_meat") return campMeatReveal256(this, e);
    if (t === "picker_hire" || t === "picker") return campPickerReveal255(this, e);
    let i = fS[t];
    if (!i) return !1;
    let n = (r) => r.map((l) => `<span class="nb-it">${pS(l)}</span>`).join(""), s = this.mountSheet("newbuild", it.star, St("nb.title"), `<div class="nb"><div class="nb-big">${i.icon}</div><div class="nb-name">${St("bld." + t)}</div>
      <div class="nb-chain">${n(i.chain[0])}<span class="nb-arr">${it.arrow}</span>${n(i.chain[1])}</div><button class="btn big" data-k="ok">${St("nb.ok")}</button></div>`, "nb-sheet"), o = () => {
      this.closeSheet(), e();
    };
    return s.querySelector('[data-k="ok"]').addEventListener("click", o), !0;
  }
  openOffline(t, e) {
    let i = t.toLocaleString(qa() === "ru" ? "ru-RU" : "en-US"), n = this.mountSheet("offline", it.star, St("offline.title"), `<div class="off"><div class="off-t">${St("offline.text")}</div><div class="off-n"><span class="ic">${it.coin}</span><b class="num">${i}</b></div><button class="btn big" data-k="take">${St("offline.take")}</button></div>`), s = () => {
      this.closeSheet(), e();
    };
    n.querySelector('[data-k="take"]').addEventListener("click", s), n.querySelector('[data-k="close"]').addEventListener("click", () => e());
  }
  selectEl = null;
  static showSelect(root, t) {
    let e = (n) => `<button class="hcard" data-hero="${n}" aria-label="${St("hero." + n)} · ${St("hero." + n + ".bonus")}">
      <span class="hc-space"></span>
      <span class="hc-info"><span class="hc-name num">${St("hero." + n)}</span>
      <span class="hc-bonus"><span class="ic">${n === "forester" ? it.axe : it.meat}</span>${St("hero." + n + ".bonus")}</span></span></button>`, i = Hi(`<div class="select" data-k="select"><div class="sel-header"><div class="sel-crest" aria-hidden="true"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><path d="M32 2 56 12v22c0 10-9 19-24 28C17 54 8 45 8 34V12Z" fill="#263f35" stroke="#edce8d" stroke-width="2"/><path d="m32 6 20 9v19c0 8-7 16-20 24C19 50 12 42 12 34V15Z" fill="#375746" stroke="#ab9b70" stroke-width="1"/><circle cx="39" cy="21" r="5" fill="#f3d58e"/><path d="m13 37 12-14 9 11 7-7 11 10v5H13Z" fill="#819574"/><path d="m13 38 12-13 5 6-5-3-4 5-1-1-6 7Z" fill="#e8d7aa"/><path d="m31 21-6 10h3l-5 7h4l-5 7h18l-5-7h4l-5-7h3Z" fill="#183b31" stroke="#365440" stroke-width=".6"/><path d="M30 45h3v5h-3Z" fill="#1c3b30"/><path d="M17 43q8 6 19 1t12-1q-7 4-14 6t-4 6l-6-5q11-2 14-4-12 3-21-3Z" fill="#dec28a"/></svg></div><h1>${St("select.title")}</h1><div class="sel-title">${St("game.title")}</div></div><div class="sel-cards">${e("forester")}${e("goblin")}</div></div>`);
    campStartResume(i);
    let cards = [...i.querySelectorAll(".hcard")], pick = document.createElement("button");
    pick.type = "button", pick.className = "front45-confirm", pick.dataset.heroConfirm = "", pick.textContent = estateWords("Выбрать", "Choose"), i.querySelector(".camp-resume-entry").before(pick);
    let selected = "forester", starting = !1;
    function preview(hero) {
      selected = hero;
      for (let card of cards) {
        let chosen = card.dataset.hero === hero;
        card.classList.toggle("picked", chosen), card.setAttribute("aria-pressed", String(chosen));
      }
      pick.setAttribute("aria-label", estateWords("Выбрать героя", "Choose hero") + " · " + St("hero." + selected));
    }
    for (let card of cards)
      card.addEventListener("click", () => preview(card.dataset.hero)), card.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        let other = cards.find((b) => b !== card);
        preview(other.dataset.hero), other.focus();
      });
    preview(selected), pick.addEventListener("click", () => {
      if (starting) return;
      starting = !0;
      i.remove();
      t(selected);
    }), root.appendChild(i);
  }
  openHero(t, e) {
    let i = (s) => `<button class="hpick${s === t ? " on" : ""}" data-hero="${s}"><span class="hp-por">${s === "goblin" ? it.goblin : it.forester}</span>
      <span class="hp-name">${St("hero." + s)}</span><span class="hp-bonus"><span class="ic">${s === "forester" ? it.axe : it.meat}</span>${St("hero." + s + ".bonus")}</span>
      <span class="tag">${St(s === t ? "hero.current" : "hero.pick")}</span></button>`;
    this.mountSheet("hero", t === "goblin" ? it.goblin : it.forester, St("hero.title"), `<div class="hpicks">${i("forester")}${i("goblin")}</div>`).querySelectorAll("[data-hero]").forEach((s) => s.addEventListener("click", () => {
      let o = s.dataset.hero;
      this.closeSheet(), o !== t && e(o);
    }));
  }
  openSettings() {
    let scrollBefore = this.sheetKind === "settings" && this.sheet?.querySelector(".sheet")?.scrollTop || 0, focused = this.sheet?.contains(document.activeElement) ? Object.entries(document.activeElement.dataset) : null;
    this.closeSheet();
    let t = this.hooks.getQuality(), e = ["auto", "high", "medium", "lite", "low"], i = ["ru", "en"], n = Hi(`<div class="sheet-wrap" data-k="settings-sheet"><div class="sheet" role="dialog" aria-modal="true">
      <button class="close" data-k="close" aria-label="${St("settings.close")}">${it.close}</button>
      <div class="sheet-h"><span class="ico">${it.gear}</span><h2>${St("settings.title")}</h2></div>
      <div class="row"><div class="row-h">${it.monitor}<span>${St("settings.quality")}</span></div>
        <div class="opts">${e.map((s) => `<button class="opt${s === t ? " on" : ""}" data-q="${s}">${St("q." + s)}</button>`).join("")}</div></div>
      <div class="row"><div class="row-h">${it.globe}<span>${St("settings.lang")}</span></div>
        <div class="opts">${i.map((s) => `<button class="opt${s === qa() ? " on" : ""}" data-l="${s}">${St("lang." + s)}</button>`).join("")}</div></div>
      ${["sound", "music"].map((s) => {
      let o = this.hooks.getAudio?.()[s] ?? !0;
      return `<div class="row"><div class="row-h">${s === "sound" ? it.sound : it.note}<span>${St("settings." + s)}</span></div>
        <div class="opts"><button class="opt${o ? " on" : ""}" data-a="${s}" data-v="1">${St("settings.on")}</button><button class="opt${o ? "" : " on"}" data-a="${s}" data-v="0">${St("settings.off")}</button></div>${campVolumeControl(s, this.hooks.getAudio?.()[s + "Level"], o)}</div>`;
    }).join("")}
      ${campPeacefulSetting35(this.hooks.getAudio?.().peaceful === !0)}${estateSettings(qa() === "ru")}${estateVisitLinks()}<div class="ver">${St("game.title")} · 1.0</div>
    </div></div>`);
    n.addEventListener("pointerdown", (s) => {
      s.target === n && this.closeSheet();
    }), n.querySelector('[data-k="close"]').addEventListener("click", () => this.closeSheet()), n.querySelectorAll("[data-q]").forEach((s) => s.addEventListener("click", () => {
      this.hooks.setQuality(s.dataset.q), this.openSettings();
    })), n.querySelectorAll("[data-a]").forEach((s) => s.addEventListener("click", () => {
      this.hooks.setAudio?.(s.dataset.a, s.dataset.v === "1"), this.openSettings();
    })), n.querySelectorAll("[data-l]").forEach((s) => s.addEventListener("click", () => {
      let o = s.dataset.l;
      this.hooks.onLangChange(o);
    })), n.querySelector("[data-peaceful]").onclick = () => {
      this.hooks.setCampPeaceful(!this.hooks.getAudio().peaceful), this.openSettings();
    }, n.querySelectorAll("[data-visit]").forEach((link) => link.addEventListener("click", () => (link.dataset.visit, void 0))), this.root.appendChild(n), this.sheet = n, this.sheetKind = "settings", bindCampSettings(this, n), campFrame46(this, n), campFocusSheet(this, n, focused), n.querySelector(".sheet").scrollTop = scrollBefore;
  }
}, riverVisiting = !1, Ra = "lesnoy-lager-save", Rc = Ra + ".bak", wa = 5;
function Bc(a = Date.now()) {
  return { schema: wa, created: a, updated: a, hero: null, camp: { level: 1, xp: 0, coins: 0, gems: 0 }, hero_pos: { x: 0, z: 1.6, rot: 0 }, zones: {}, inventory: { items: [] }, buildings: {}, workers: [], quests: {}, collections: {}, settings: { lang: null, quality: "auto", overview: !1, sound: !0, music: !0, soundLevel: 100, musicLevel: 100, vibration: !0, shake: !0, peaceful: !1 }, stats: { playSec: 0, sessions: 0, distance: 0 }, upgrades: { axe: 0, bag: 0, boots: 0, hunt: 0, pick: 0, armor: 0 }, cashier: { table: 0 }, progress: { playT: 0, firstHit: -1, firstSale: -1, firstBuild: -1, sold: 0, earned: 0, treesCut: 0, unloads: 0, itemSeen: {}, hunted: 0, firstHare: -1, sheared: 0, firstShear: -1, smoked: 0, spun: 0, heroTrees: 0, soldBy: {}, gemsEarned: 0, questChests: 0, boars: 0, deer: 0, wolves: 0, tusks: 0, wolfTeeth: 0, berries: 0, ore: 0, crafted: {}, heroHits: 0, ufs: 0, goldens: 0, merchantsDone: 0, trapCatches: 0 }, tutorial: { wbHand: !1 }, animals: { mouflons: [] }, workerUp: { lumberjack: { speed: 0, cap: 0, power: 0 }, porter: { speed: 0, cap: 0 }, cashier: { speed: 0 } }, hero_state: { hearts: 3 }, resources: { rocks: {}, bushes: {} }, drops: [], merchant: { state: "none", item: null, need: 0, got: 0, left: 0, reward: 0, gems: 0, nextAt: 900 }, golden: { id: null, left: 0, nextAt: 900 }, lumberFav: [] };
}
var gS = { 1: (a) => a, 2: (a) => (Array.isArray(a.workers) || (a.workers = []), a), 3: (a) => ((!a.quests || typeof a.quests != "object" || Array.isArray(a.quests)) && (a.quests = {}), a), 4: (a) => ((!a.zones || typeof a.zones != "object" || Array.isArray(a.zones)) && (a.zones = {}), a.drops !== void 0 && !Array.isArray(a.drops) && delete a.drops, a) };
function mA(a, t) {
  for (let e of Object.keys(t)) {
    let i = t[e];
    a[e] === void 0 || a[e] === null && i !== null && typeof i == "object" ? a[e] = structuredClone(i) : i && typeof i == "object" && !Array.isArray(i) && a[e] && typeof a[e] == "object" && !Array.isArray(a[e]) && mA(a[e], i);
  }
  return a;
}
function gA(a) {
  if (!a || typeof a != "object") throw new Error("save: not an object");
  let t = a, e = typeof t.schema == "number" ? t.schema : 1;
  if (e > wa) throw new Error(`save: schema ${e} is newer than ${wa}`);
  for (; e < wa; ) {
    let i = gS[e];
    if (!i) throw new Error(`save: no migration from ${e}`);
    t = i(t), e++, t.schema = e;
  }
  return mA(t, Bc(t.created || Date.now()));
}
var campObserved, campValidMain = !1, campFuture = !1, campReloadPending = !1, campIssue = "";
function xA() {
  try {
    return window.localStorage || null;
  } catch {
    return null;
  }
}
function readCampRecord(text) {
  let raw = JSON.parse(text);
  if (!raw || Array.isArray(raw) || typeof raw != "object" || !raw.camp || typeof raw.camp != "object" || Array.isArray(raw.camp)) throw Error("Invalid camp");
  if (raw.schema !== void 0 && (!Number.isInteger(raw.schema) || raw.schema < 1)) throw Error("Invalid schema");
  let save = gA(raw), record = (value) => value !== null && typeof value == "object" && !Array.isArray(value);
  for (let key of ["settings", "stats", "inventory", "buildings", "zones", "cashier", "progress", "upgrades", "hero_pos", "tutorial"])
    if (!record(save[key])) throw Error("Invalid " + key);
  if (!Array.isArray(save.inventory.items) || save.inventory.items.some((id2) => typeof id2 != "string") || !Number.isFinite(save.camp.coins) || !Number.isFinite(save.camp.level) || !Number.isFinite(save.camp.xp) || !Number.isFinite(save.hero_pos.x) || !Number.isFinite(save.hero_pos.z) || !Number.isFinite(save.hero_pos.rot)) throw Error("Invalid inventory or position");
  return save.settings.lang !== "ru" && save.settings.lang !== "en" && (save.settings.lang = null), save.settings.overview = save.settings.overview === !0, ["auto", "high", "medium", "lite", "low"].includes(save.settings.quality) || (save.settings.quality = "auto"), save;
}
function iu(restore) {
  let open = (save, from) => restore ? { save, from, game: restore(save) } : { save, from }, store = xA();
  if (!store)
    return campIssue = "storage", open(Bc(), "new");
  for (let [key, from] of [[Ra, "main"], [Rc, "bak"]]) {
    let raw;
    try {
      raw = store.getItem(key);
    } catch {
      campIssue = "storage";
      continue;
    }
    if (from === "main") {
      if (campObserved = raw, campValidMain = !1, campFuture = !1, raw) try {
        campFuture = JSON.parse(raw)?.schema > wa;
      } catch {
      }
      campFuture && (campIssue = "newer");
    }
    if (raw) try {
      let opened = open(readCampRecord(raw), from);
      return from === "main" && (campValidMain = !0), opened;
    } catch {
    }
  }
  return open(Bc(), "new");
}
function writeCampBytes(text) {
  let store = xA();
  if (!store)
    return campIssue = "storage", !1;
  if (campFuture)
    return campIssue = "newer", !1;
  try {
    let previous = store.getItem(Ra);
    if (previous !== campObserved && (campObserved !== void 0 || previous !== null))
      return campIssue = "conflict", !1;
    if (store.setItem(Ra, text), previous && campValidMain && previous !== text)
      try {
        store.setItem(Rc, previous);
      } catch {
      }
    return campObserved = text, campValidMain = !0, campIssue = "", !0;
  } catch {
    return campIssue = "storage", !1;
  }
}
function nu(save) {
  if (campReloadPending) return !0;
  let before = save.updated;
  try {
    if (save.updated = Date.now(), writeCampBytes(JSON.stringify(save))) return !0;
  } catch {
    campIssue = "storage";
  }
  return save.updated = before, !1;
}
function campStatusText(ru2) {
  return campIssue === "conflict" ? ru2 ? "В другой вкладке уже есть более новое сохранение. Здесь можно скачать копию или открыть актуальный лагерь." : "Another tab has a newer save. Download this session or reopen the latest camp." : campIssue === "newer" ? ru2 ? "Эта версия игры старше сохранения. Откройте лагерь в более новой версии." : "This save belongs to a newer version of the game." : campIssue === "storage" ? ru2 ? "Браузер не сохраняет прогресс. Скачайте копию перед выходом." : "The browser could not save your progress. Download a copy before leaving." : "";
}
function snapshotCamp(save, game, choosing) {
  return choosing || xS(game, save), { ...save, updated: Date.now() };
}
function downloadCamp(save) {
  let data = { game: "lesnoy-lager", format: 1, slot: Ra, save }, url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" })), a = document.createElement("a");
  a.href = url, a.download = "Lesnoy-Lager-" + (riverVisiting ? "visit-" : "") + new Date(save.updated).toISOString().slice(0, 10) + ".json", document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
function importCampBytes(text, altSlot = Ra) {
  let obj = JSON.parse(text, (key, value) => {
    if (["__proto__", "constructor", "prototype"].includes(key) || /[<>"'&]/.test(key) || typeof value == "string" && /[<>"'&]/.test(value)) throw Error("invalid");
    return value;
  });
  if (obj.game !== "lesnoy-lager" || obj.format !== 1 || !obj.save) throw Error("invalid");
  if (obj.slot !== Ra && obj.slot !== altSlot) throw Error("slot");
  if (obj.save.schema > wa) throw Error("newer");
  let save = readCampRecord(JSON.stringify(obj.save)), pause = meadowPause, offset = meadowOffset;
  try {
    campRestoreRuntime(save, 27);
  } finally {
    meadowPause = pause, meadowOffset = offset;
  }
  return save;
}
function estateSettings(ru2) {
  let w = (r, e) => ru2 ? r : e, kind = riverVisiting ? w("Гостевое сохранение", "Guest save") : w("Резервная копия лагеря", "Camp backup");
  return '<div class="camp-tools"><button type="button" class="river-visit-link camp-atlas-link" data-atlas>' + w("Атлас хозяйства", "Estate atlas") + '</button><button type="button" class="river-visit-link camp-pasture-link" data-pasture hidden>' + w("Пастбища", "Pastures") + "</button>" + estateLessonPage(ru2) + '<details class="camp-storage camp-files"><summary>' + kind + '</summary><div class="camp-storage-buttons"><button type="button" data-backup>' + w("Скачать копию", "Download backup") + '</button><button type="button" data-restore>' + w("Загрузить копию", "Restore backup") + '</button><input type="file" accept=".json,application/json" hidden><button type="button" data-refresh hidden>' + w("Открыть актуальный лагерь", "Reopen latest camp") + '</button></div><p class="camp-file-status" role="status"></p><div class="camp-restore-confirm" hidden><button type="button" data-apply>' + w("Восстановить лагерь", "Restore camp") + '</button> <button type="button" data-cancel>' + w("Отмена", "Cancel") + "</button></div></details></div>";
}
function campBackupReader(button, input, wrap, callbacks) {
  let pending = null, ticket = 0, reset = () => {
    pending = null, ticket++;
  }, choose = () => {
    reset(), callbacks.clear?.(), input.value = "", input.click();
  };
  return button.addEventListener("click", choose), input.addEventListener("change", async () => {
    let file = input.files?.[0];
    if (!file) return;
    reset();
    let serial = ticket;
    try {
      if (file.size > 5 * 1024 * 1024) throw Error("invalid");
      let save = importCampBytes(await file.text());
      if (serial !== ticket || !wrap.isConnected) return;
      pending = save, callbacks.preview(save);
    } catch (err) {
      if (serial !== ticket || !wrap.isConnected) return;
      reset(), callbacks.error(err);
    }
  }), { reset, apply() {
    return pending ? writeCampBytes(JSON.stringify(pending)) ? (campReloadPending = !0, location.reload(), !0) : (reset(), callbacks.storage(), !1) : !1;
  } };
}
function campBackupError(err, w) {
  return err.message === "slot" ? w("Эта копия относится к другому лагерю. Откройте соответствующее сохранение.", "This backup belongs to another camp. Open that save first.") : err.message === "newer" ? w("Для этой копии нужна более новая версия игры.", "This backup needs a newer version of the game.") : w("Файл не удалось прочитать как сохранение «Лесного лагеря».", "This file is not a readable Forest Camp backup.");
}
function campBackupHero(save, w) {
  return ["goblin", "forester"].includes(save.hero) ? St("hero." + save.hero) : w("Новый лагерь", "New camp");
}
function campStartResume(select) {
  let w = estateWords, bar = document.createElement("div");
  bar.className = "camp-resume-entry";
  let open = document.createElement("button");
  open.type = "button", open.dataset.resumeCamp = "", open.textContent = w("Открыть сохранённый лагерь", "Open a saved camp");
  let file = document.createElement("input");
  file.type = "file", file.accept = ".json,application/json", file.hidden = !0, bar.append(open, file), select.appendChild(bar);
  let d = document.createElement("dialog");
  d.className = "camp-resume-dialog", d.setAttribute("aria-labelledby", "camp-resume-title"), d.innerHTML = '<div class="cr-hero"><div></div><h2 id="camp-resume-title"></h2></div><p class="cr-summary" role="status"></p><div class="cr-choose"><button type="button" data-resume-close></button><button type="button" data-resume-play></button></div>', bar.appendChild(d);
  let heading = d.querySelector("h2"), summary = d.querySelector(".cr-summary"), photo = d.querySelector(".cr-hero div"), cancel = d.querySelector("[data-resume-close]"), play = d.querySelector("[data-resume-play]");
  cancel.textContent = w("Назад", "Back"), play.textContent = w("Продолжить игру", "Continue game");
  let show = () => {
    d.open || d.showModal();
  }, fail = (txt) => {
    d.classList.add("cr-error"), heading.textContent = w("Сохранение", "Saved camp"), summary.textContent = txt, play.hidden = !0, show(), cancel.focus();
  }, reader = campBackupReader(open, file, select, {
    preview(s) {
      let chapter = campJournalChapters[Math.min(campJournalRestore(s.estate?.journal).stamped, campJournalChapters.length - 1)], lang = qa() === "ru" ? 0 : 1;
      d.classList.remove("cr-error"), photo.style.backgroundImage = campJournalArtUrl(chapter.art), heading.textContent = chapter.name[lang];
      let coins = Math.floor(s.camp.coins).toLocaleString(lang ? "en-US" : "ru-RU");
      summary.textContent = campBackupHero(s, w) + " · " + w("Уровень ", "Level ") + s.camp.level + " · " + w("Монеты ", "Coins ") + coins, play.hidden = !1, show(), play.focus();
    },
    error: (err) => fail(campBackupError(err, w)),
    storage: () => fail(campStatusText(qa() === "ru"))
  });
  play.onclick = reader.apply, cancel.onclick = () => d.close(), d.addEventListener("close", () => {
    reader.reset(), open.focus({ preventScroll: !0 });
  });
}
function bindCampSettings(owner, wrap) {
  for (let range of wrap.querySelectorAll("[data-volume]")) {
    let sync = (commit) => {
      let pct = Number(range.value);
      range.nextElementSibling.value = pct + "%", owner.hooks.setVolume(range.dataset.volume, pct, commit);
    };
    range.addEventListener("input", () => sync(!1)), range.addEventListener("change", () => sync(!0));
  }
  let ru2 = qa() === "ru", w = (r, e) => ru2 ? r : e, el2 = (s) => wrap.querySelector(s), toggle = el2("[data-lesson-toggle]");
  if (owner.hooks.lessonState) {
    let sync = () => {
      let on2 = !owner.hooks.lessonState().off;
      toggle.setAttribute("aria-pressed", String(on2)), toggle.textContent = on2 ? w("Подсказки в игре включены", "In-game tips on") : w("Подсказки в игре выключены", "In-game tips off");
    };
    toggle.addEventListener("click", () => {
      let s = owner.hooks.lessonState();
      s.off = !s.off, sync(), owner.hooks.saveLessons?.();
    }), sync();
  } else toggle.hidden = !0;
  let box = el2(".camp-files"), file = el2("input[type=file]"), status = el2(".camp-file-status"), confirm = el2(".camp-restore-confirm"), refresh = el2("[data-refresh]"), clear = () => {
    confirm.hidden = !0;
  }, update = () => {
    status.textContent = campStatusText(ru2), refresh.hidden = campIssue !== "conflict", campIssue && (box.open = !0);
  };
  update();
  let pastureButton = el2("[data-pasture]");
  pastureButton.hidden = !owner.hooks.pastureAllowed?.(), pastureButton.addEventListener("click", () => owner.hooks.pasture?.(pastureButton)), el2("[data-atlas]").addEventListener("click", (e) => owner.hooks.atlas(e.currentTarget)), el2("[data-backup]").addEventListener("click", () => {
    owner.hooks.backup();
  }), refresh.addEventListener("click", () => location.reload());
  let reader = campBackupReader(el2("[data-restore]"), file, wrap, {
    clear,
    preview(s) {
      let date = new Date(s.updated).toLocaleDateString(ru2 ? "ru-RU" : "en-US");
      status.textContent = campBackupHero(s, w) + " · " + w("уровень ", "level ") + s.camp.level + " · " + date + ". " + w("Заменить прогресс в этом лагере?", "Replace the progress in this camp?"), confirm.hidden = !1, el2("[data-cancel]").focus({ preventScroll: !0 });
    },
    error(err) {
      clear(), status.textContent = campBackupError(err, w);
    },
    storage() {
      clear(), update();
    }
  });
  el2("[data-cancel]").addEventListener("click", () => {
    reader.reset(), clear(), update(), el2("[data-restore]").focus();
  }), el2("[data-apply]").addEventListener("click", reader.apply);
}
function campSaveFelling(game) {
  let falling = [];
  for (let tree of game.trees) {
    if (tree.state !== "falling" || tree.by < 0 || tree.zone === "concession40" || tree.zone === "nursery48") continue;
    let hand = -1;
    if (tree.by) {
      let workers = game.workers.list.filter((w) => w.kind === "lumberjack");
      if (hand = workers.findIndex((w) => w.id === tree.by), hand < 0 || campShiftWorker54(game, workers[hand])) continue;
    }
    falling.push({ id: tree.id, hand, time: tree.t, x: tree.fallX, z: tree.fallZ, golden: !!tree.golden });
  }
  return falling;
}
function campRestoreFelling(game, progress) {
  let cadence = game.bonus.bonusLogEvery;
  if (cadence > 0 && Number.isSafeInteger(progress.treesSinceBonus) && progress.treesSinceBonus >= 0 && (game.treesSinceBonus = progress.treesSinceBonus % cadence), !Array.isArray(progress.felling)) return;
  let hands = game.workers.list.filter((w) => w.kind === "lumberjack");
  for (let row of progress.felling.slice(0, game.trees.length)) {
    if (!row || !Number.isInteger(row.hand) || row.hand < -1 || row.hand >= hands.length || ![row.time, row.x, row.z].every(Number.isFinite)) continue;
    let tree = game.trees.find((t) => t.id === row.id);
    if (!tree || tree.state !== "stump" || tree.zone === "concession40" || tree.zone === "nursery48") continue;
    let angle = Math.atan2(row.x, row.z);
    Object.assign(tree, { state: "falling", by: row.hand < 0 ? 0 : hands[row.hand].id, hp: 0, t: Math.max(0, Math.min(B.trees[tree.kind].fallSec, row.time)), fallX: Math.sin(angle), fallZ: Math.cos(angle) }), row.golden === !0 && !game.golden.id && (tree.golden = !0, tree.maxHp = B.trees[tree.kind].hp * B.golden.hpK, game.golden.id = tree.id);
  }
}
function xS(a, t) {
  t.estate = { release: 24, reveals195: a.reveals195, lightClock190: CampDay190.restore(a.lightClock190), mine184: a.mine184 && (a.mine184.phase || a.mine184.boards || a.mine184.building) ? CampMine184.restore(a.mine184) : void 0, coast160: a.port160 && (a.port160.open || a.port160.works172?.left > 0 || a.port160.works172?.boards > 0) ? campPortRestore160(a.port160) : void 0, stayedAtShelf57: a.stayedAtShelf57 || "", millFeed56: campMillFeedRestore56(a.millFeed56), millOrder55: campMillOrderRestore55(a.millOrder55), sort52: campSortRestore52(a.sort52), firstShift41: campShiftState41(a.firstShift41), timber: estateTimberSave(a), transfer: estateTransferSave(a), mill: estateMillSave(a), yard38: campYardRestore38(a.yard38), timberDepot38: campDepotRestore38(a.timberDepot38), forestLine38: campNorthRestore38(a.forestLine38), empire70: campEmpireSave70(a), railLink151: campLinkRestore151(a.estateRailLink151), passenger39: campRideState39(a.passenger39), raft43: campRaftRestore43(a.raft43), sloboda42: campSlobodaRestore42(a.sloboda42), joinery41: campJoineryRestore41(a.joinery41), inn44: campInnRestore44(a.inn44), store44: campStoreRestore44(a.store44), wharf43: campWharfRestore43(a.wharf43), breadFair42: campFairRestore42(a.breadFair42), benchOrders41: campBenchRestore41(a.benchOrders41), market40: campMarketRestore40(a.market40), outings39: campOutingRestore39(a.outings39), township38: campTownRestore38(a.township38), travois: campTravoisRestore(a.travois), fieldbook37: campBookRestore37(a.fieldbook37, a), rangerTasks: campRangerRestore(a.rangerTasks), kitchen: campKitchenRestore(a.campKitchen), rifleHunt: campHuntSave(a), orders: campOrderRestore(a.campOrders), journal: campJournalRestore(a.campJournal), lessons: estateReadLessons(a.estateLessons), visited: { ...a.estateVisited }, follow: a.estateFollow || "", transport: { ...a.estateTransport, phaseTime: a.estateFreightTime || 0 }, team: estateSaveTeam(a), offlineAt: meadowNow() }, a.pastures && (t.pastures = Meadow.export(a), t.fieldPauseMs = meadowElapsedOffset());
  let river = RiverLogic.save(a), settlement = SettlementLogic.save(a), harbor = HarborLogic.save(a), wharf = WharfLogic.save(a), rail = RailLogic.save(a), lodge = LodgeLogic.save(a), works = FactoryLogic.save(a), forest = ForestLogic.save(a);
  river && (t.river = river), settlement && (t.settlement = settlement), harbor && (t.harbor = harbor), wharf && (t.wharf = wharf), rail && (t.rail = rail), lodge && (t.lodge = lodge), works && (t.works = works), forest && (t.forest = forest);
  let e = a.toSave();
  t.hero = e.hero, t.camp.coins = e.coins, t.camp.xp = e.xp, t.camp.level = e.level, t.camp.gems = e.gems ?? 0, t.inventory.items = e.bag, t.cashier.table = e.table, t.cashier.checkout = e.checkout, t.buildings = { ...e.builds, pads: e.pads };
  let i = { opushka: {}, dubrava: {}, elnik: {} };
  for (let [o, r] of Object.entries(e.trees)) i[/^o\d/.test(o) ? "dubrava" : /^s\d/.test(o) ? "elnik" : "opushka"][o] = r;
  t.zones = { ...t.zones, opushka: { trees: i.opushka }, dubrava: { trees: i.dubrava }, elnik: { trees: i.elnik } };
  let n = e.stats;
  t.upgrades = { ...e.up, hunt: e.up.hunt ?? 0, pick: e.up.pick ?? 0, armor: e.up.armor ?? 0 }, t.progress = { playT: e.playT, treesSinceBonus: a.treesSinceBonus, felling: campSaveFelling(a), ...n, hunted: n.hunted ?? 0, firstHare: n.firstHare ?? -1, itemSeen: e.itemSeen, sheared: n.sheared ?? 0, firstShear: n.firstShear ?? -1, smoked: n.smoked ?? 0, spun: n.spun ?? 0, heroTrees: n.heroTrees ?? 0, soldBy: { ...n.soldBy ?? {} }, gemsEarned: n.gemsEarned ?? 0, questChests: n.questChests ?? 0, boars: n.boars ?? 0, deer: n.deer ?? 0, wolves: n.wolves ?? 0, tusks: n.tusks ?? 0, wolfTeeth: n.wolfTeeth ?? 0, berries: n.berries ?? 0, ore: n.ore ?? 0, crafted: { ...n.crafted ?? {} }, heroHits: n.heroHits ?? 0, ufs: n.ufs ?? 0, goldens: n.goldens ?? 0, merchantsDone: n.merchantsDone ?? 0, trapCatches: n.trapCatches ?? 0 }, t.workers = e.workers ?? [], t.animals = { ...t.animals, mouflons: e.mouflons ?? [] }, e.quests && (t.quests = { ...t.quests, ...e.quests }), e.workerUp && (t.workerUp = { ...t.workerUp, ...e.workerUp }), t.hero_state = { ...t.hero_state, hearts: e.hearts ?? 3 }, t.resources = { rocks: e.rocks ?? {}, bushes: e.bushes ?? {} }, t.drops = e.drops ?? [], e.merchant && (t.merchant = { ...e.merchant }), e.golden && (t.golden = { ...e.golden }), t.lumberFav = Array.isArray(e.lumberFav) ? [...e.lumberFav] : [];
  let s = a.world.hero;
  t.hero_pos.x = +s.x.toFixed(2), t.hero_pos.z = +s.z.toFixed(2), t.hero_pos.rot = +s.rot.toFixed(3);
}
function bS(a) {
  let t = a.buildings ?? {}, e = a.zones ?? {}, i = a.progress;
  return { hero: a.hero === "goblin" ? "goblin" : "forester", coins: a.camp.coins, xp: a.camp.xp, level: a.camp.level, bag: a.inventory.items, up: a.upgrades, table: a.cashier.table, timberDepot38: a.estate?.timberDepot38, checkout: a.cashier.checkout, builds: t, pads: t.pads ?? {}, trees: { ...e.opushka?.trees ?? {}, ...e.dubrava?.trees ?? {}, ...e.elnik?.trees ?? {} }, playT: i.playT, stats: { firstHit: i.firstHit, firstSale: i.firstSale, firstBuild: i.firstBuild, sold: i.sold, earned: i.earned, treesCut: i.treesCut, unloads: i.unloads, hunted: i.hunted, firstHare: i.firstHare, sheared: i.sheared, firstShear: i.firstShear, smoked: i.smoked, spun: i.spun, heroTrees: i.heroTrees, soldBy: i.soldBy, gemsEarned: i.gemsEarned, questChests: i.questChests, boars: i.boars, deer: i.deer, wolves: i.wolves, tusks: i.tusks, wolfTeeth: i.wolfTeeth, berries: i.berries, ore: i.ore, crafted: i.crafted, heroHits: i.heroHits, ufs: i.ufs, goldens: i.goldens, merchantsDone: i.merchantsDone, trapCatches: i.trapCatches }, itemSeen: i.itemSeen, workers: Array.isArray(a.workers) ? a.workers.filter((n) => n && Array.isArray(n.bag)) : [], gems: a.camp.gems, mouflons: Array.isArray(a.animals?.mouflons) ? a.animals.mouflons : [], quests: a.quests && typeof a.quests.day == "string" && Array.isArray(a.quests.list) ? { day: a.quests.day, chest: a.quests.chest ?? "none", list: a.quests.list } : void 0, workerUp: a.workerUp, hearts: a.hero_state?.hearts, rocks: a.resources?.rocks ?? {}, bushes: a.resources?.bushes ?? {}, drops: Array.isArray(a.drops) ? a.drops : [], merchant: a.merchant, golden: a.golden, lumberFav: Array.isArray(a.lumberFav) ? a.lumberFav : [] };
}
var au = () => null;
function vo(a) {
  let t = document.getElementById("boot-bar");
  if (!t) return;
  let value = Math.round(8 + a * 92), display = document.getElementById("front45-load");
  t.style.width = value + "%", display && (display.textContent = value + "%"), t.parentElement.setAttribute("aria-valuenow", String(value));
}
function campShipBill(g, yard) {
  if (!SettlementLogic.chairsDelivered(g)) return null;
  let port = HarborLogic.visual(g);
  if (!port || port.stage >= 2) return null;
  let due = HarborLogic.costs[port.stage].brackets - port.brackets + (port.stage === 0 ? HarborLogic.costs[1].brackets : 0);
  return { port, due, table: !(port.table || yard.carry || yard.ready) };
}
function campFreightSite(g, forestry = !0) {
  let wharf = WharfLogic.known(g);
  if (!wharf) return null;
  if (!wharf.stage) return estateSite(g, "wharf", wharf);
  let rail = RailLogic.known(g);
  if (!rail) return null;
  if (rail.stage < 3) return estateSite(g, "rail", rail);
  let works = FactoryLogic.known(g);
  return works && !works.stage ? estateSite(g, "works", works) : forestry ? campGuestBuildSite(g) : null;
}
function campFreightJourney(g, key, choice, services) {
  let { point } = services, w = estateWords, rail = RailLogic.visual(g), port = HarborLogic.visual(g);
  if (!port?.shipments) return campMapleJourney(g, point);
  let wharf = WharfLogic.siteState(g), site = campFreightSite(g), h = g.world.hero, go2 = (p, label, reason, riverStop) => point(p, label, reason, { riverStop });
  if (port.travel || port.side === "maple" || port.cargo === 4) return campMapleJourney(g, point);
  if (!wharf.stage && wharf.finishAt) {
    let left = Math.max(0, wharf.finishAt - meadowNow()), near = Math.hypot(h.x - WharfLogic.spots.site.x, h.z - WharfLogic.spots.site.z) <= 1.42, hands = Math.ceil(left / (1e3 * campWharfHelpRate)), text = w("Укладывайте настил вместе с плотниками. При вашем участии осталось ", "Lay the deck with the carpenters. With your help, ") + hands + w(" с. Без вас склад достроят через ", " s remain. Away from the site, the crew needs ") + Math.ceil(left / 6e4) + w(" мин.", " min.");
    return near ? { reason: text, wharfWait215: !0 } : go2(WharfLogic.spots.site, w("Помочь плотникам", "Help lay the deck"), text, "wharf");
  }
  let cedar = (reason) => {
    let available = RailLogic.trees.map((p, i) => [p, rail.trees[i]]).filter((pair) => !pair[1]).sort(([a], [b]) => Math.hypot(a.x - h.x, a.z - h.z) - Math.hypot(b.x - h.x, b.z - h.z));
    return available.length ? go2(available[0][0], w("Срубить кедр", "Fell a cedar"), reason, "cedar") : { reason: w("Делянка отрастает. До следующей рубки ", "The cedars are regrowing. The next tree will be ready in ") + Math.ceil(Math.min(...rail.trees)) + w(" с.", " s.") };
  };
  if (site) {
    let cashDue = estateSiteDue(site, "coins"), available = RiverLogic.siteState(g), ironNeeded = estateSiteDue(site, "brackets") - available.reserve.brackets - 2 * (available.reserve.ingots + available.cargo.ingots);
    if ((cashDue > g.coins || ironNeeded > 0 && campIronOffer(g).reason === "funds") && g.coins < 35) {
      let order = campMapleJourney(g, point);
      if (order) return { ...order, reason: w("Пополните кассу кленовым заказом. ", "Fund this site with another maple cabinet. ") + order.reason };
    }
    return estateSiteDue(site, "cedar") > (rail?.stock || 0) ? cedar(w("Для депо нужны восемь кедровых брёвен. Каждое дерево даёт три.", "The depot needs eight cedar logs. Each tree yields three.")) : campRiverJourney(g, "freightSite", choice, services);
  }
  if (!rail || rail.stage < 2) return null;
  if (rail.bank > 0) return go2(RailLogic.spots.head, w("Забрать выручку", "Collect the takings"), w("Состав вернулся. В станционной кассе у моста ", "The train is back. The station till by the bridge holds ") + rail.bank + w(" монет.", " coins."), "railHead");
  if (rail.cargo) {
    let head = RailLogic.spots.head, seconds = Math.max(1, Math.ceil(RailLogic.tripSeconds - rail.elapsed)), reason = w("До прибытия: ", "Arrival in: ") + seconds + w(" с. После остановки заберите выручку у моста.", " s. Collect the takings at the bridge when the train stops.");
    return Math.hypot(h.x - head.x, h.z - head.z) < 1.25 ? { reason } : go2(head, w("Встретить поезд", "Meet the train"), reason, "railHead");
  }
  return cedar(w("Поезд загрузится сам, когда в штабеле будет четыре кедровых бревна. Сейчас ", "The train loads automatically once there are four cedar logs in the stack. Now ") + rail.stock + "/4.");
}
var campShipIronLimit = 6, campHomeIronLimit = 3, campIronUnit = 35, campIronLimit = 7, campIronYard = { x: -19.5, z: -24 };
function campIronOffer(g) {
  let d = RiverLogic.siteState(g), p = g.world.hero, spot = RiverLogic.spots.depot, atSpot = Math.hypot(p.x - spot.x, p.z - spot.z) < 1.7 && !g.heroLocked(), village = !!d?.delivered, ship = village ? campShipBill(g, d) : null, freight = !ship && village ? campFreightSite(g) : null, due = freight ? estateSiteDue(freight, "brackets") : ship ? ship.due + Number(ship.table) : village ? SettlementLogic.ironDue(g, d) : null, visible = !!(d?.roadBuilt && d.stage >= 3 && (!village || due !== null)), ordered = (freight ? d.railIronBought : ship ? d.shipIronBought : village ? d?.homeIronBought : d?.ironBought) || 0, limit = freight ? ordered + Math.ceil(due / 2) : ship ? campShipIronLimit : village ? campHomeIronLimit : campIronLimit, trade = d?.cartFrom === "iron_trader", inbound = !!d && d.cargo.ingots + d.cargo.oak + d.cargo.boards > 0, phase = inbound ? "inbound" : d?.cartBack > 0 ? "return" : "idle", seconds = d ? Math.ceil(inbound ? d.cartTime : d.cartBack / 1.18) : 0, need = 0;
  visible && (village ? need = due : !d.carry && !d.ready && !g.workers.list.some((w) => w.estateLoad === "table") && (need = d.stage === 5 ? 1 : Math.max(0, RiverLogic.stages[d.stage][3] - d.paidBrackets)));
  let demand = visible ? Math.max(0, Math.ceil((need - d.reserve.brackets) / 2) - d.reserve.ingots - d.cargo.ingots) : 0, qty = Math.max(0, Math.min(3, demand, limit - ordered, Math.max(1, Math.floor(g.coins / campIronUnit)))), price = qty * campIronUnit, reason = visible ? phase !== "idle" || estateTransferBusy(g) ? "busy" : qty ? atSpot ? g.coins < price ? "funds" : "ready" : "away" : "supplied" : d?.delivered ? "complete" : "locked";
  return { visible, can: reason === "ready", reason, price, qty, ordered, limit, village, freight: !!freight, ship: !!ship, unit: campIronUnit, atSpot, phase, seconds, trade };
}
function campBuyIron(g) {
  let offer = campIronOffer(g);
  if (!offer.can) return !1;
  let d = RiverLogic.siteState(g);
  return g.coins -= offer.price, offer.freight ? d.railIronBought += offer.qty : offer.ship ? d.shipIronBought += offer.qty : offer.village ? d.homeIronBought += offer.qty : d.ironBought += offer.qty, d.cargo.ingots = offer.qty, d.cartFrom = "iron_trader", d.cartLeg = 14, d.cartTime = 14, d.cartBack = 0, RiverLogic.ironSent(g), g.estateCommitted = !0, !0;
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
var RiverLogic = (() => {
  let spots = {
    road: { x: -13.35, z: -30 },
    depot: { x: -29, z: -20 },
    build: { x: -30, z: -27 },
    output: { x: -36, z: -29 },
    hall: { x: -43, z: -33 },
    grove: { x: -19, z: -32 }
  }, groveTrees = [{ x: -20, z: -29 }, { x: -18.5, z: -32 }, { x: -21, z: -34 }, { x: -22.5, z: -31 }], stages = [
    ["Эстакада", "Receiving deck", 8, 0],
    ["Пильный зал", "Saw hall", 16, 0],
    ["Второй этаж", "Timber loft", 24, 0],
    ["Сушильный навес", "Drying shed", 24, 6],
    ["Столярный цех", "Joinery", 24, 6]
  ], roadBoards = 12, roadCoins = 180, treeRegrow = 48, campPlanks = ["plank_pine", "plank_birch", "plank_spruce", "plank_oak"], stockKeys = ["boards", "oak", "ingots", "larch", "beams", "brackets", "dryOak"], live = /* @__PURE__ */ new WeakMap(), locked = { unlocked: !1, roadBuilt: !1, stage: 0, tablesDelivered: 0, carryingTable: !1, readyTables: 0, treeCooldowns: [0, 0, 0, 0], crewProgress: 0, working: !1, workPhase: "idle", progressText: "", notice: "", objective: "", detail: "", target: spots.road, targetKey: "road", updateId: 0, reserve: {} }, count = (n, limit = 1e6) => Number.isFinite(n) ? Math.min(limit, Math.max(0, Math.floor(n))) : 0, secs = (n, limit) => Number.isFinite(n) ? Math.max(0, Math.min(limit, n)) : 0, isOpen = (game) => game.isBuilt("gate_oak") || !!live.get(game)?.d?.roadBuilt, isBoard = (item) => campPlanks.includes(item), near = (p, q, r) => Math.hypot(p.x - q.x, p.z - q.z) < r, capacity = (d) => d.stage >= 3 ? 144 : 60;
  function read(raw = {}) {
    raw = raw && typeof raw == "object" ? raw : {};
    let stage = count(raw.stage, 5), need = stages[stage], cartFrom = ["saw_out", "smelt_out", "iron_trader"].includes(raw.cartFrom) ? raw.cartFrom : "", cartLeg = cartFrom ? Math.max(12, secs(raw.cartLeg, 60) || 14) : 14, hasCargo = ["boards", "oak", "ingots"].some((k) => raw.cargo?.[k] > 0), piece = (k) => ({ batch: count(raw.handwork?.[k]?.batch, 999999999), used: raw.handwork?.[k]?.used === !0 }), handwork = { beams: piece("beams"), table: piece("table") }, reserve = {};
    for (let key of stockKeys) reserve[key] = count(raw.reserve?.[key], 300);
    return {
      stage,
      ironBought: count(raw.ironBought, campIronLimit),
      homeIronBought: count(raw.homeIronBought, campHomeIronLimit),
      shipIronBought: count(raw.shipIronBought, campShipIronLimit),
      railIronBought: count(raw.railIronBought, 1e9),
      roadBuilt: raw.roadBuilt === !0 || stage > 0,
      visited: raw.visited === !0,
      roadBoards: count(raw.roadBoards, roadBoards),
      roadCoins: count(raw.roadCoins, roadCoins),
      paidBeams: count(raw.paidBeams, need?.[2] ?? 0),
      paidBrackets: count(raw.paidBrackets, need?.[3] ?? 0),
      reserve,
      handwork,
      carry: raw.carry === !0,
      packedBeams: raw.carry === !0 ? count(raw.packedBeams, 4) : 0,
      ready: count(raw.ready, 6),
      delivered: count(raw.delivered),
      trees: groveTrees.map((_, i) => secs(raw.trees?.[i], treeRegrow)),
      sawTime: secs(raw.sawTime, 4),
      dryTime: secs(raw.dryTime, 6),
      joinTime: secs(raw.joinTime, 8),
      forgeTime: secs(raw.forgeTime, 4),
      crewTime: secs(raw.crewTime, 35),
      cartTime: secs(raw.cartTime, cartLeg),
      cartLeg,
      cartFrom,
      cartBack: cartFrom && !hasCargo ? secs(raw.cartBack, cartLeg) : 0,
      cargo: { boards: count(raw.cargo?.boards, 12), oak: count(raw.cargo?.oak, 12), ingots: count(raw.cargo?.ingots, 3) },
      last: secs(raw.last, Number.MAX_SAFE_INTEGER) || meadowNow()
    };
  }
  function init(game, raw) {
    live.set(game, {
      d: raw ? read(raw) : null,
      active: !1,
      zone: "",
      stay: 0,
      act: 0,
      check: 0,
      cutIndex: -1,
      cutTime: 0,
      phase: "idle",
      noticeKey: "",
      noticeTime: 0,
      rev: 0,
      cache: null,
      cacheAt: -1 / 0
    });
  }
  function get(game) {
    live.has(game) || init(game);
    let r = live.get(game);
    return !r.active && isOpen(game) && (r.active = !0, r.d || (r.d = read())), r.active ? r : null;
  }
  function changed(r, key = "") {
    r.rev++, r.cache = null, key && (r.noticeKey = key, r.noticeTime = 3.5);
  }
  function pendingCargo(d) {
    return d.cargo.boards + d.cargo.oak + d.cargo.ingots;
  }
  function bagCategory(item, d) {
    return item === "ingot" ? "ingots" : item === "plank_oak" && d.stage >= 3 ? "oak" : isBoard(item) ? "boards" : null;
  }
  function unloadBag(g, d) {
    for (let i = g.bag.length - 1; i >= 0; i--) {
      let plan = estateRiverPlan(g, d), item = g.bag[i], key = campWoodCargo38(g, d, item, plan ? estateRiverCargoNeed(d, plan, "boards") : d.stage < 5 ? Math.max(0, 12 - d.reserve.boards) : 0, Math.max(0, 6 - d.reserve.oak - d.reserve.dryOak - d.cargo.oak));
      if (!(!key || !campRiverBagSpare(g, g.bag[i]) || d.reserve[key] + d.cargo[key] >= capacity(d)) && !(d.stage === 5 && key === "boards" && (!plan || !estateRiverCargoNeed(d, plan, key))))
        return g.bag.splice(i, 1), d.reserve[key]++, !0;
    }
    return !1;
  }
  function dispatch(g, d, automatic = !1) {
    if (pendingCargo(d) || d.cartBack > 0 || estateTransferBusy(g)) return !1;
    if (d.stage >= 3 && campIronOffer(g).can) {
      let smelter = g.pads.get("smelt_out");
      if (!smelter?.built || CampStock.free(g, smelter, "ingot") <= 0) return !1;
    }
    let plan = estateRiverPlan(g, d);
    if (plan) {
      let line = g.estateTransfer;
      return line?.prefer && estateTransferDispatch(g) ? !0 : estateRiverDispatch(g, d, plan, automatic) ? (line?.built && (line.prefer = !0), !0) : estateTransferDispatch(g);
    }
    let reserved = /* @__PURE__ */ new Map();
    for (let c of g.customers) {
      if (c.state !== "take" && !(c.state === "walk" && c.after === "take")) continue;
      let key = c.pad + "|" + c.want;
      reserved.set(key, (reserved.get(key) || 0) + Math.max(0, c.n - c.got.length));
    }
    if (automatic) {
      let assigned = g.workers.list.filter((w) => w.estateJob?.phase === "fetch" && w.estateJob.source === "saw_out");
      for (let w of g.workers.list) {
        let j = w.estateJob;
        if (j?.dest !== "@timber" || j.phase !== "fetch") continue;
        let k = j.source + "|" + j.item, n = Math.min(g.workers.stat(w.kind, "cap"), estateTimberRoom(g, j.item));
        reserved.set(k, (reserved.get(k) || 0) + Math.max(0, n - w.bag.length));
      }
      for (let w of assigned) {
        let j = w.estateJob;
        if (!campWoodKinds38.includes(j.item) || !["@factory", "@shop"].includes(j.dest)) continue;
        let receiver = j.dest === "@factory" ? FactoryLogic : SettlementLogic, key = "saw_out|" + j.item, qty = Math.max(0, Math.min(g.workers.stat(w.kind, "cap"), receiver.workerRoom(g, j.item)) - w.bag.length);
        reserved.set(key, (reserved.get(key) || 0) + qty);
      }
    }
    for (let id2 of ["smelt_out", "saw_out"]) {
      let pad = g.pads.get(id2);
      if (!pad?.built) continue;
      let remaining = {};
      for (let item of pad.stock) remaining[item] = (remaining[item] || 0) + 1;
      for (let [item, total] of Object.entries(remaining)) {
        let claim = id2 + "|" + item;
        reserved.set(claim, Math.max(reserved.get(claim) || 0, total - campRiverPile(g, pad, item)));
      }
      for (let i = pad.stock.length - 1; i >= 0; i--) {
        let item = pad.stock[i], key = campWoodCargo38(g, d, item, d.stage < 5 ? Math.max(0, 12 - d.reserve.boards - d.cargo.boards) : 0, Math.max(0, 6 - d.reserve.oak - d.reserve.dryOak - d.cargo.oak)), held = reserved.get(id2 + "|" + item) || 0, build = automatic ? CampStock.reserveForBuild(g, item) : 0;
        !key || remaining[item] <= (id2 === "saw_out" ? Math.max(held, build) : held + build) || automatic && key === "ingots" && d.reserve.brackets + 2 * (d.reserve.ingots + d.cargo.ingots) >= 12 || key === "ingots" && (d.cargo.ingots >= 3 || d.reserve.ingots + d.cargo.ingots >= 8) || key !== "ingots" && d.cargo.boards + d.cargo.oak >= 12 || key === "boards" && (d.stage === 5 || d.reserve.beams >= 48 || d.reserve.boards >= 24) || key === "oak" && d.reserve.oak + d.reserve.dryOak >= 12 || d.reserve[key] + d.cargo[key] >= capacity(d) || (pad.stock.splice(i, 1), remaining[item]--, d.cargo[key]++);
      }
    }
    return pendingCargo(d) ? (d.cartFrom = "", d.cartLeg = 14, d.cartTime = 14, !0) : !1;
  }
  function callCart(g) {
    let r = get(g);
    return !r || !r.d.roadBuilt || !dispatch(g, r.d, !0) ? !1 : (changed(r), !0);
  }
  function takeParts(g, key, max) {
    if (key !== "beams" && key !== "brackets" && key !== "dryOak") return 0;
    let r = get(g);
    if (!r || r.d.delivered < 1) return 0;
    let taken = Math.min(count(max), r.d.reserve[key]);
    return taken > 0 && (r.d.reserve[key] -= taken, changed(r)), taken;
  }
  function transferTable(g) {
    let r = get(g);
    if (!r || r.d.delivered < 1) return !1;
    if (!r.d.carry)
      return r.d.ready ? (r.d.ready--, changed(r), !0) : !1;
    let d = r.d;
    return d.carry = !1, d.reserve.beams += d.packedBeams, d.packedBeams = 0, changed(r), !0;
  }
  function riverSawLimit(d, plan) {
    return d.stage === 5 ? plan?.beams ?? 12 : capacity(d);
  }
  function riverSawReady(d, plan) {
    return (d.reserve.larch > 0 || d.reserve.boards >= 2) && d.reserve.beams < riverSawLimit(d, plan);
  }
  function riverTableReady(d, hold) {
    return d.stage >= 5 && d.reserve.dryOak >= 2 && d.reserve.brackets > hold && d.ready < 6;
  }
  function workpiece(g, kind) {
    let r = get(g);
    if (!r?.d.roadBuilt || kind !== "table" && kind !== "beams") return null;
    let d = r.d, table = kind === "table", plan = estateRiverPlan(g, d), hold = plan?.hold ?? TrailLogic.reserveFor(g, "brackets");
    return {
      batch: d.handwork[kind].batch,
      used: d.handwork[kind].used,
      working: table ? riverTableReady(d, hold) : riverSawReady(d, plan),
      t: table ? d.joinTime : d.sawTime,
      duration: table ? 8 : plan?.sawSeconds ?? (d.stage >= 2 ? 2 : 4),
      freeIron: Math.max(0, d.reserve.brackets - hold),
      full: table ? d.ready >= 6 : d.reserve.beams >= riverSawLimit(d, plan)
    };
  }
  function plane(g, kind, batch, clean) {
    let job = workpiece(g, kind);
    if (!job?.working || job.used || job.batch !== batch || campJoinStation(g) !== "bench") return 0;
    let r = get(g), d = r.d, key = kind === "table" ? "joinTime" : "sawTime", gained = Math.min(Math.max(0, job.duration - d[key]), job.duration * (clean === !0 ? 0.64 : 0.36));
    return gained <= 0.015 ? 0 : (d.handwork[kind].used = !0, d[key] += gained, g.campJoinStroke = { kind, time: g.time }, changed(r), gained);
  }
  function nextWorkpiece(d, kind) {
    let piece = d.handwork[kind];
    piece.batch = (piece.batch + 1) % 1e9, piece.used = !1;
  }
  function yard(d, dt, protectedTree = -1, holdBrackets = 0, plan = null) {
    let s = d.reserve, cap = capacity(d), phase = "idle";
    d.cartBack && (d.cartBack = Math.max(0, d.cartBack - dt * 1.18));
    for (let i = 0; i < d.trees.length; i++) d.trees[i] = Math.max(0, d.trees[i] - dt);
    if (pendingCargo(d) && (d.cartTime = Math.max(0, d.cartTime - dt), d.cartTime === 0)) {
      for (let k of ["boards", "oak", "ingots"])
        s[k] += d.cargo[k], d.cargo[k] = 0;
      d.cartFrom && (d.cartBack = d.cartLeg);
    }
    if (d.stage >= 1 && s.larch < 12 && s.beams < (d.stage === 5 ? plan?.beams ?? 8 : 48) && (d.crewTime = Math.min(35, d.crewTime + dt), d.crewTime >= 35)) {
      let i = d.trees.findIndex((v, idx) => v === 0 && idx !== protectedTree);
      i >= 0 && (d.trees[i] = treeRegrow, s.larch += 3, d.crewTime = 0);
    }
    if (riverSawReady(d, plan)) {
      phase = "saw", d.sawTime += dt;
      let interval = plan?.sawSeconds ?? (d.stage >= 2 ? 2 : 4);
      d.sawTime >= interval && (s.larch ? (s.larch--, s.beams += 1) : (s.boards -= 2, s.beams++), d.sawTime -= interval, nextWorkpiece(d, "beams"));
    }
    return s.ingots && s.brackets + 2 <= cap && (d.forgeTime += dt, d.forgeTime >= 4 && (s.ingots--, s.brackets += 2, d.forgeTime -= 4)), d.stage >= 4 && s.oak && s.dryOak < 24 && (phase = "dry", d.dryTime += dt, d.dryTime >= 6 && (s.oak--, s.dryOak++, d.dryTime -= 6)), plan?.houseBrackets && (holdBrackets = Math.max(plan.baseHold, campRiverHouseHold(d, plan.houseBrackets, plan.houseTableDue))), riverTableReady(d, holdBrackets) && (phase = "assemble", d.joinTime += dt, d.joinTime >= 8 && (s.dryOak -= 2, s.brackets--, d.ready++, d.joinTime -= 8, nextWorkpiece(d, "table"))), phase;
  }
  let notices = {
    road: ["Дорога в долину открыта", "Valley road opened"],
    phase: ["Новая часть пилорамы готова", "Mill section completed"],
    cart: ["Подвода выехала со склада лагеря", "A cart has left the camp warehouse"],
    iron: ["Обоз везёт купленное железо", "The carrier is bringing your iron"],
    tree: ["Лиственница доставлена во двор", "Larch logs sent to the yard"],
    table: ["Стол погружен. Везите в столовую", "Table loaded. Deliver it to the mess hall"],
    delivered: ["Заказ доставлен", "Order delivered"],
    ready: ["Мебель готова к отправке", "Furniture ready to ship"]
  };
  function location2(g, d) {
    let p = g.world.hero;
    if (!d.roadBuilt) return near(p, spots.road, 1.8) ? "road" : "";
    for (let k of ["depot", "build", "output", "hall"]) if (near(p, spots[k], 1.7)) return k;
    return "";
  }
  function workRoad(g, r) {
    let d = r.d, moved = estateFund(g, estateSite(g, "mill", d), 0.21);
    return g.estateRoadPaid = d.roadBoards, d.roadBoards === roadBoards && d.roadCoins === roadCoins ? (d.roadBuilt = !0, changed(r, "road"), CampRevealQueue195.add(g, "river.road"), !0) : (moved && changed(r), !1);
  }
  function workBuild(g, r) {
    let d = r.d, need = stages[d.stage];
    if (!need) return !1;
    let moved = estateFund(g, estateSite(g, "mill", d), 0.21), unloaded = unloadBag(g, d);
    return d.paidBeams >= need[2] && d.paidBrackets >= need[3] ? (d.stage++, d.paidBeams = 0, d.paidBrackets = 0, changed(r, "phase"), CampRevealQueue195.add(g, ["river.deck", "river.saw", "river.loft", "river.dryer", "river.joinery"][d.stage - 1]), !0) : ((moved || unloaded) && changed(r), !1);
  }
  function chop(g, r, dt) {
    let d = r.d;
    if (!d.roadBuilt || d.reserve.larch >= capacity(d) - 2) {
      r.cutIndex = -1, r.cutTime = 0;
      return;
    }
    let reach = Math.max(1.65, g.axeDef.radius + 0.2), nearest = -1, dist = reach;
    for (let i = 0; i < groveTrees.length; i++) {
      if (d.trees[i] > 0) continue;
      let p = groveTrees[i], h = g.world.hero, a = Math.hypot(h.x - p.x, h.z - p.z);
      a < dist && (dist = a, nearest = i);
    }
    nearest !== r.cutIndex && (r.cutIndex = nearest, r.cutTime = 0), !(nearest < 0) && (g.axe.active = !0, g.axe.show = Math.min(1, g.axe.show + dt / 0.12), r.cutTime += dt * Math.max(2, g.axeDef.dps * g.axeDef.n * g.bonus.treeDmg), r.cutTime >= 24 && (d.trees[nearest] = treeRegrow, d.reserve.larch += 3, r.cutIndex = -1, r.cutTime = 0, changed(r, "tree")));
  }
  function firstRiverTable198(d) {
    return !d.delivered && !d.carry && !d.ready && d.handwork.table.batch === 0;
  }
  function tick(g, dt) {
    let r = get(g);
    if (!r || !Number.isFinite(dt) || dt <= 0) return !1;
    let d = r.d;
    if (d.last = meadowNow(), r.noticeTime = Math.max(0, r.noticeTime - dt), d.roadBuilt) {
      g.heroLocked() || chop(g, r, dt);
      let before = d.ready, first = firstRiverTable198(d), plan = estateRiverPlan(g, d), cargo = !!pendingCargo(d);
      r.phase = yard(d, dt, r.cutIndex, plan?.hold ?? TrailLogic.reserveFor(g, "brackets"), plan), cargo && !pendingCargo(d) && d.cartFrom && (g.estateCommitted = !0, changed(r)), d.ready > before && (changed(r, "ready"), first && CampRevealQueue195.add(g, "river.table"));
    }
    let place = g.heroLocked() ? "" : location2(g, d);
    if (g.journeyWalk && g.journeyWalk.riverStop !== place && (place = ""), !place || place !== r.zone)
      return r.zone = place, r.stay = 0, r.act = 0, !1;
    if (r.stay += dt, r.act -= dt, r.stay < 0.45 || r.act > 0) return !1;
    if (r.act = 0.21, place === "road")
      return d.visited = !0, workRoad(g, r);
    if (place === "build") return workBuild(g, r);
    if (place === "depot") {
      let unloaded = unloadBag(g, d);
      dispatch(g, d) ? changed(r, "cart") : unloaded && changed(r);
    }
    if (place === "output" && d.ready > 0 && !d.carry && !(typeof SettlementLogic < "u" && SettlementLogic.carryingChair(g)))
      return d.ready--, d.carry = !0, d.packedBeams = d.delivered > 0 ? Math.min(4, Math.max(0, d.reserve.beams - (estateRiverPlan(g, d)?.holdBeams ?? TrailLogic.reserveFor(g, "beams")))) : 0, d.reserve.beams -= d.packedBeams, changed(r, "table"), !0;
    if (place === "hall" && d.carry) {
      d.carry = !1;
      let extra = d.packedBeams * 15;
      return d.packedBeams = 0, payTable(g, r, extra, !1);
    }
    return !1;
  }
  function offline(g, seconds) {
    let r = get(g);
    if (!r) return !1;
    let d = r.d, now = meadowNow(), elapsed = (now - d.last) / 1e3, left = Math.min(7200, elapsed, Number.isFinite(seconds) ? Math.max(0, seconds) : elapsed);
    if (left < 1 || (d.last = now, !d.roadBuilt)) return !1;
    let first = firstRiverTable198(d), plan = estateRiverPlan(g, d), holdBrackets = plan?.hold ?? TrailLogic.reserveFor(g, "brackets");
    for (; left > 0; ) {
      let dt = Math.min(1, left);
      r.phase = yard(d, dt, -1, holdBrackets, plan), left -= dt;
    }
    return first && d.ready > 0 && CampRevealQueue195.add(g, "river.table"), changed(r), !0;
  }
  function save(g) {
    let r = get(g);
    if (!r) return null;
    let d = r.d;
    return { ...d, handwork: { beams: { ...d.handwork.beams }, table: { ...d.handwork.table } }, trees: [...d.trees], reserve: { ...d.reserve }, cargo: { ...d.cargo } };
  }
  function info(g) {
    let r = get(g);
    if (!r) return locked;
    let en2 = typeof qa == "function" && qa() === "en", lang = en2 ? 1 : 0;
    if (r.cache && r.cacheLang === lang && g.time - r.cacheAt >= 0 && g.time - r.cacheAt < 0.3) return r.cache;
    let d = r.d, s = d.reserve, word = (ru2, eng) => en2 ? eng : ru2, targetKey = "road", objective = "", detail = "", progressText = "", target, padPoint = (id2) => {
      let p = g.pads.get(id2)?.spot;
      return p ? { x: p.x, z: p.z } : spots.depot;
    }, orePoint = () => {
      targetKey = "smelt_out", target = padPoint("smelt_out");
    }, boardsPoint = () => {
      targetKey = "saw_out", target = padPoint("saw_out");
    }, depot = () => {
      targetKey = "depot";
    };
    if (d.roadBuilt)
      if (d.carry)
        targetKey = "hall", objective = word("Доставить деревянный стол", "Deliver the wooden table"), detail = word("Подойдите с грузом к площадке у столовой.", "Bring the loaded table to the mess hall landing."), typeof SettlementLogic < "u" && SettlementLogic.needsTable(g) && (detail = word("Отвезите стол к жилому дому для заселения или продайте у столовой.", "Furnish the bunkhouse with this table or sell it at the mess hall.")), progressText = word("За доставку ", "Delivery pays ") + ((d.delivered ? 450 : 650) + d.packedBeams * 15) + word(" монет", " coins") + (d.packedBeams ? " · " + word("балки ", "beams ") + d.packedBeams : "");
      else if (d.ready)
        targetKey = "output", objective = word("Забрать готовую мебель", "Collect finished furniture"), detail = word("Подойдите к выходу столярного цеха.", "Stand at the joinery output to pick up a table."), progressText = word("Готовые столы: ", "Tables ready: ") + d.ready;
      else if (d.stage < 5) {
        let n = stages[d.stage], needWood = d.paidBeams < n[2], needMetal = d.paidBrackets < n[3];
        if (objective = word("Построить: ", "Build: ") + n[lang], progressText = word("Балки ", "Beams ") + d.paidBeams + "/" + n[2] + (n[3] ? " · " + word("Скобы ", "Brackets ") + d.paidBrackets + "/" + n[3] : ""), needWood && s.beams || needMetal && s.brackets)
          targetKey = "build", detail = word("Встаньте на площадку стройки для подачи готовых деталей.", "Stand on the construction pad to fit finished parts.");
        else if (needMetal && !s.ingots && !d.cargo.ingots && g.bag.includes("ingot"))
          depot(), detail = word("Сдайте слитки во двор. Один слиток даёт две скобы.", "Take your ingots to the yard. One ingot makes two brackets.");
        else if (needWood && !s.larch && s.boards < 2 && !d.cargo.boards && g.bag.some((item) => bagCategory(item, d) === "boards"))
          depot(), detail = word("Сдайте доски во двор. Две обычные доски дают балку.", "Drop planks at the yard. Two common planks make a beam.");
        else if (needWood && s.boards < 2 && !s.larch && !d.cargo.boards) {
          let idx = d.trees.findIndex((v) => v <= 0);
          idx >= 0 ? (targetKey = "grove", target = groveTrees[idx], detail = word("Подойдите к лиственнице. Срубленные брёвна поступят во двор.", "Approach a larch. The crew takes the cut logs to the yard.")) : (depot(), detail = word("Вызовите подводу с досками или принесите доски из лагеря.", "Call the camp cart or bring planks to the yard."));
        } else needMetal && !s.ingots && !d.cargo.ingots ? g.pads.get("smelt_out")?.stock.includes("ingot") ? (depot(), detail = word("Встаньте на складе, чтобы вызвать подводу со слитками.", "Stand at the depot to call a cart with ingots.")) : campIronOffer(g).visible && campIronOffer(g).qty ? (depot(), detail = word("У речного склада можно купить железо для скоб. Один слиток даёт две скобы.", "Buy iron at the river depot for this commission. One ingot yields two brackets.")) : g.isBuilt("smelter") ? (orePoint(), detail = word("Плавильне нужны руда и уголь. Привезите слитки во двор.", "Supply ore and coal to the smelter, then bring ingots to the yard.")) : (target = estateCampOrder(g)?.at || gt.heroStart, targetKey = "camp", detail = word("Для скоб нужна плавильня. Продолжите строительство в основном лагере.", "The brackets need a smelter. Continue building in the main camp.")) : (targetKey = "build", detail = word("Двор готовит детали. Оставайтесь на площадке для монтажа.", "The yard is making parts. Stand on the construction pad to fit them."));
      } else
        objective = d.delivered ? word("Мебельный заказ для посёлка", "Village furniture order") : word("Изготовить первый деревянный стол", "Make the first wooden table"), progressText = word("Сухие доски ", "Dry planks ") + s.dryOak + "/2 · " + word("Скобы ", "Brackets ") + s.brackets + "/1", s.dryOak + s.oak + d.cargo.oak < 2 ? g.bag.some((i) => campWoodAccept38(g, i)) || g.pads.get("saw_out")?.stock.some((i) => campWoodAccept38(g, i)) ? (depot(), detail = word("Доставьте доски во двор или вызовите там подводу.", "Deliver planks to the yard or call its cart.")) : (boardsPoint(), detail = word("Распилите брёвна и принесите во двор две доски.", "Saw logs and bring two planks to the yard.")) : !s.brackets && !s.ingots && !d.cargo.ingots ? (g.bag.includes("ingot") || g.pads.get("smelt_out")?.stock.includes("ingot") || campIronOffer(g).visible && campIronOffer(g).qty ? depot() : orePoint(), detail = word("Подвезите один слиток для крепежа.", "Supply one ingot for the brackets.")) : (targetKey = "output", detail = word("Сушильня и плотник готовят стол. Подойдите к выдаче.", "The kiln and joiner are making a table. Head to the output."));
    else if (objective = word("Открыть лесовозную дорогу", "Open the logging road"), detail = word("Встаньте на площадку у западного края Дубравы. Доски спишутся из рюкзака и со склада лагеря.", "Stand at the western edge of the oak grove. The site draws planks from your bag and camp stores."), progressText = word("Доски ", "Planks ") + d.roadBoards + "/" + roadBoards + " · " + word("Монеты ", "Coins ") + d.roadCoins + "/" + roadCoins, d.visited && d.roadBoards < roadBoards && !g.bag.some(isBoard) && !CampStock.find(g, "plank"))
      boardsPoint(), detail = word("Заберите доски с выхода лесопилки и вернитесь к дороге.", "Collect planks at the sawmill output, then return to the road.");
    else if (d.visited && d.roadCoins < roadCoins && g.coins <= 0) {
      let p = typeof gt < "u" ? gt.cashier : null;
      p && (target = { x: p.x, z: p.z }, targetKey = "cashier"), detail = word("Заберите выручку у кассы и вернитесь к дороге.", "Collect the till and return to the road.");
    }
    let notice = r.noticeTime > 0 && notices[r.noticeKey] ? notices[r.noticeKey][lang] : "", crewProgress = d.cartBack ? d.cartBack / d.cartLeg : pendingCargo(d) ? 1 - d.cartTime / d.cartLeg : 0;
    return r.cache = {
      unlocked: !0,
      roadBuilt: d.roadBuilt,
      stage: d.stage,
      tablesDelivered: d.delivered,
      carryingTable: d.carry,
      readyTables: d.ready,
      treeCooldowns: d.trees,
      crewProgress,
      cartActive: !!pendingCargo(d),
      cartCargo: d.cargo,
      cartSource: d.cartFrom || (d.cargo.boards || d.cargo.oak ? "saw_out" : "smelt_out"),
      cartReturning: d.cartBack > 0,
      cartAtCamp: !!d.cartFrom && !d.cartBack && !pendingCargo(d),
      workPhase: r.phase,
      working: r.phase !== "idle",
      reserve: s,
      updateId: r.rev,
      notice,
      objective,
      detail,
      progressText,
      target: target || spots[targetKey] || spots.depot,
      targetKey,
      noticeKey: r.noticeKey,
      cutIndex: r.cutIndex
    }, r.cacheLang = lang, r.cacheAt = g.time, r.cache;
  }
  function payTable(g, r, extra, till) {
    let d = r.d;
    d.delivered++;
    let reward = (d.delivered === 1 ? 650 : 450) + extra;
    return till ? g.table += reward : g.coins += reward, g.stats.earned += reward, d.delivered === 1 && (g.gems += 8, g.stats.gemsEarned += 8, CampRevealQueue195.add(g, "river.sale", { paid: reward, cargo: 1, till })), changed(r, "delivered"), !0;
  }
  function staffFreight(g, action) {
    let r = live.get(g);
    if (!r?.active || r.d.stage !== 5) return !1;
    let d = r.d;
    if (action === "return")
      return d.ready >= 6 ? !1 : (d.ready++, changed(r), !0);
    if (action === "deliver") return payTable(g, r, 0, !0);
    if (!d.ready || Math.hypot(g.world.hero.x - spots.output.x, g.world.hero.z - spots.output.z) < 2) return !1;
    let port = HarborLogic.visual(g), lodge = LodgeLogic.visual(g), reserve = d.delivered && (SettlementLogic.needsTable(g) || port && port.stage < 2 && !port.table || lodge?.stage === 2 && !lodge.table) ? 1 : 0;
    return d.ready <= reserve ? !1 : (action === "take" && (d.ready--, changed(r)), !0);
  }
  function stockNeed(g, item) {
    let r = live.get(g);
    if (!r?.active || !r.d.roadBuilt) return 0;
    let d = r.d, s = d.reserve, plan = estateRiverPlan(g, d);
    return plan && item === "plank_pine" ? estateRiverCargoNeed(d, plan, "boards") + (item === campWoodPlan38(g) ? estateRiverCargoNeed(d, plan, "oak") : 0) : plan && item === "ingot" ? estateRiverCargoNeed(d, plan, "ingots") : item === campWoodPlan38(g) && d.stage >= 4 ? Math.max(0, 6 - s.oak - s.dryOak - d.cargo.oak) : item === "plank_pine" && d.stage < 5 && s.beams < stages[d.stage][2] - d.paidBeams ? Math.max(0, 8 - s.boards - d.cargo.boards) : 0;
  }
  function ironSent(g) {
    let r = get(g);
    r && changed(r, "iron");
  }
  return { ironSent, stages, siteState: (g) => get(g)?.d, plane, workpiece, stockNeed, staffFreight, init, tick, offline, save, info, spots, groveTrees, transferTable, takeParts, callCart };
})(), campVillageTrip = 22;
function campVillageRestoreLoad(s) {
  let load = s.villageLoad;
  if (!load || !campWoodKinds38.includes(load.item)) return null;
  let birch = load.target === "home" || !load.target && load.item === "plank_birch", cap = birch ? 4 : 2, paid = Math.max(0, Math.min(cap, Math.floor(Number(birch ? s.homeBirch : s.oak) || 0))), units = Math.min(cap - paid, Math.max(0, Math.floor(Number(load.units) || 0)));
  return units ? { item: load.item, target: birch ? "home" : "shop", units, total: campVillageTrip, left: Math.max(0, Math.min(campVillageTrip, Number(load.left) || 0)) } : null;
}
function campVillageReserved(d, item) {
  return d?.villageLoad?.target === "home" && d.villageLoad.item === item ? d.villageLoad.units : 0;
}
function campVillageStation(g) {
  if (!SettlementLogic.siteState(g) || g.heroLocked()) return "";
  let p = g.world.hero, s = SettlementLogic.spots, best = 3.15, key = "";
  for (let [id2, at] of [["home", s.home], ["saw", g.pads.get("saw_out")?.spot], ["shop", s.shop]]) {
    if (!at) continue;
    let distance = Math.hypot(at.x - p.x, at.z - p.z);
    distance < best && (best = distance, key = id2);
  }
  return key;
}
function campPlankWorks59(g, owner) {
  let works = estateTimberWorks58(g);
  if (owner === "road") {
    let site = estateProjectSite(g, "mill");
    site?.cost.plank && Object.keys(site.cost).some((k) => site.paid[site.fields[k] || k] > 0) && (works.plank = Math.max(0, (works.plank || 0) - estateSiteDue(site, "plank")));
  }
  return works;
}
function campPlankShelf59(g, owner = null) {
  let pad = g.pads.get("saw_out"), rows = campWoodKinds38.map((item) => ({ item, stock: 0, customer: 0, contract: 0, build: 0, home: 0, worker: 0, workerDest: {}, free: 0 })), byItem = Object.fromEntries(rows.map((row) => [row.item, row]));
  if (pad?.built) for (let id2 of pad.stock) byItem[id2] && byItem[id2].stock++;
  if (!rows.some((row) => row.stock)) return byItem;
  let works = campPlankWorks59(g, owner), town = SettlementLogic.knownSite(g), homeDue = SettlementLogic.buildingNeed(g, "plank_birch"), homeStarted = town && (town.homeTables || town.homeBirch), elsewhere = 0;
  for (let row of rows) {
    let id2 = row.item, open = CampStock.free(g, pad, id2), pack = g.bagCount(id2), held = estateTimberHeld58(g, id2);
    row.customer = row.stock - open, row.contract = Math.min(open, Math.max(0, held - pack)), row.free = open - row.contract;
    let outside = CampStock.count(g, id2) - open + Math.max(0, pack - held), exact = works[id2] || 0;
    id2 === "plank_birch" && homeStarted && (exact = Math.max(0, exact - Math.max(0, SettlementLogic.cost.birch - town.homeBirch)));
    let used = Math.min(outside, exact);
    outside -= used;
    let hard = Math.min(row.free, exact - used);
    if (row.free -= hard, row.build = hard, id2 === "plank_birch") {
      let other = Math.min(outside, homeDue);
      outside -= other, row.home = Math.min(row.free, homeDue - other), row.free -= row.home, row.build += row.home;
    }
    elsewhere += outside;
  }
  let common = Math.max(0, (works.plank || 0) - elsewhere);
  for (let row of [...rows].sort((a, b) => b.free - a.free)) {
    let qty = Math.min(common, row.free);
    row.build += qty, row.free -= qty, common -= qty;
  }
  return byItem;
}
function campPlankShelfJob59(job) {
  return job?.source === "saw_out" && campWoodKinds38.includes(job.item);
}
function campPlankClaims59(g, claims) {
  let shelf = claims.planks59 || campPlankShelf59(g);
  return Object.values(shelf).map((raw) => {
    let row = { ...raw, workerDest: {} };
    for (let [worker, n] of claims.amounts) {
      let job = worker.estateJob;
      if (!(n > 0) || job?.source !== "saw_out" || job.item !== row.item) continue;
      let owned = Math.min(n, row.free);
      owned && (row.workerDest[job.dest] = (row.workerDest[job.dest] || 0) + owned, row.worker += owned, row.free -= owned);
    }
    return row;
  });
}
function campPlankDispatch59(g) {
  let claims = estateFetchClaims(g.workers), rows = campPlankClaims59(g, claims);
  return { rows, cart: campVillageDispatchInfo(g, rows, claims) };
}
function campPlankBagQty59(g, item, owner = null, works = campPlankWorks59(g, owner)) {
  let held = estateTimberHeld58(g, item), bag = g.bagCount(item), permitted = Math.min(campYardBagFree38(g, item), bag - held);
  if (permitted <= 0) return 0;
  let town = SettlementLogic.knownSite(g);
  owner === "home" && town && (town.homeTables || town.homeBirch) && (works = { ...works, plank_birch: Math.max(0, (works.plank_birch || 0) - (SettlementLogic.cost.birch - town.homeBirch)) });
  let spare = (id2) => Math.max(0, CampStock.count(g, id2) + g.bagCount(id2) - estateTimberHeld58(g, id2) - (works[id2] || 0)), common = works.plank ? Math.max(0, campWoodKinds38.reduce((sum, id2) => sum + spare(id2), 0) - works.plank) : 1 / 0;
  return Math.min(permitted, spare(item), common);
}
function campPlankSiteTake59(g, key) {
  let ids = key === "plank" ? campWoodKinds38 : [key];
  for (let item of ids) {
    if (g.bagCount(item) <= estateTimberHeld58(g, item) || !campYardBagFree38(g, item)) continue;
    let slot = g.bag.lastIndexOf(item);
    return g.bag.splice(slot, 1), { item, slot };
  }
  let claims = estateFetchClaims(g.workers);
  for (let id2 of CampStock.sources) {
    let pad = g.pads.get(id2);
    if (!(!pad?.built || !pad.stock.length))
      for (let item of ids) {
        let held = Math.max(0, estateTimberHeld58(g, item) - g.bagCount(item));
        if (CampStock.free(g, pad, item) <= held + (claims.stock.get(id2 + "|" + item) || 0)) continue;
        let slot = pad.stock.lastIndexOf(item);
        return pad.stock.splice(slot, 1), { item, pad: id2, slot };
      }
  }
  return null;
}
function campVillageDispatchInfo(g, rows = null, claims = null) {
  let d = SettlementLogic.siteState(g);
  if (!d) return { item: "", units: 0, need: 0, available: 0, load: null };
  let c = SettlementLogic.cost, shop = d.homeTables && d.homeBirch >= c.birch && d.beamPaid >= c.beams && d.bracketPaid >= c.brackets, home = d.homeBirch < c.birch, wants = shop && !d.ready && !d.carry && d.oak < c.oak, item = "", available = 0, need = 0;
  if (home || wants) {
    claims ??= estateFetchClaims(g.workers), rows ??= campPlankClaims59(g, claims);
    let pick = g.timberDepot38?.pick, row = home ? rows.find((r) => r.item === "plank_birch") : pick ? rows.find((r) => r.item === pick) : rows.reduce((best, r) => r.free > best.free ? r : best);
    if (item = row.item, available = row.free + (home ? row.home : 0), home) need = c.birch - d.homeBirch - campVillageReserved(d, item);
    else {
      let promised = claims.space.get("@shop|plank") || 0;
      need = c.oak - d.oak - campChairReserved38(d) - estateInbound(g, "@shop", item) - promised;
    }
  }
  return need = Math.max(0, need), { item, target: home ? "home" : "shop", units: d.villageLoad ? 0 : Math.min(available, need), need, available, load: d.villageLoad, request: d.villageRequest };
}
function campVillageSend(g, r, q) {
  if (!q.units || r.d.villageLoad) return !1;
  let pile = g.pads.get("saw_out").stock;
  for (let i = 0; i < q.units; i++) pile.splice(pile.lastIndexOf(q.item), 1);
  return r.d.villageLoad = { item: q.item, target: q.target, units: q.units, total: campVillageTrip, left: campVillageTrip }, r.d.villageRequest = "", r.cache = null, g.estateCommitted = !0, !0;
}
function campVillageAdvance(g, r, dt, online, notify) {
  let d = r.d, load = d.villageLoad;
  if (load) {
    let remainder = dt - load.left;
    if (load.left = Math.max(0, load.left - dt), remainder >= 0) {
      let home = load.target === "home";
      if (home ? d.homeBirch += load.units : (d.oak += load.units, campChairUnits38(g, load.item, load.units)), d.villageLoad = null, r.cache = null, g.estateCommitted = !0, home && d.homeBirch === SettlementLogic.cost.birch && d.homeTables === 1)
        return d.assignment = "supply", d.serviceTime = 0, notify(r, "home"), remainder;
    }
  } else if (online && d.villageRequest && (r.requestNext = (r.requestNext || 0) - dt, r.requestNext <= 0)) {
    r.requestNext = 0.35;
    let q = campVillageDispatchInfo(g);
    !q.item || !q.need ? (d.villageRequest = "", g.estateCommitted = !0) : q.units && campVillageSend(g, r, q);
  }
  return dt;
}
function campVillageQuote(q) {
  return [q.target, q.item, q.units, q.request || "", q.need].join("/");
}
var CampForemanBoard = class {
  constructor(g, hud, parent, save, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.blocked = blocked, this.next = 0;
    let b = document.createElement("button");
    b.type = "button", b.className = "cj-worksite fm-local", b.hidden = !0, b.dataset.foremanOpen = "", b.innerHTML = '<i aria-hidden="true">' + it.plank + "</i><b></b>", b.addEventListener("click", () => this.open()), parent.appendChild(b), this.local = b, hud.openCampForeman = () => this.open();
  }
  open() {
    if (!campVillageStation(this.g)) return !1;
    let W = estateWords;
    this.el = this.hud.mountSheet(
      "foreman",
      Qt.porter || it.plank,
      W("Обоз бригады", "Crew wagon"),
      '<div class="fm-scenery" aria-hidden="true"></div><section class="fm-shipment"><div class="fm-detail"><h3></h3><span class="fm-count"></span></div><p class="fm-description"></p><div class="fm-meter" hidden><i></i></div><button data-foreman-send type="button"></button></section><div class="fm-materials"></div><section class="fm-duty" hidden><h4></h4><div></div><p></p></section>',
      "fm-sheet"
    );
    let el2 = this.el;
    el2.querySelector(".fm-scenery").style.backgroundImage = campJournalArtUrl("foreman-dispatch-map");
    let send = el2.querySelector("[data-foreman-send]");
    send.addEventListener("click", () => {
      SettlementLogic.requestBoards(this.g, send.dataset.quote) && this.save(), this.paint();
    });
    let duty = el2.querySelector(".fm-duty");
    duty.querySelector("h4").textContent = W("Задание бригады", "Crew duty");
    for (let [id2, label] of [["supply", W("Снабжение", "Supplies")], ["hunting", W("Промысел", "Hunting")]]) {
      let b = document.createElement("button");
      b.type = "button", b.dataset.foremanDuty = id2, b.textContent = label, b.addEventListener("click", () => {
        SettlementLogic.setAssignment(this.g, id2) && this.save(), this.paint();
      }), duty.querySelector("div").appendChild(b);
    }
    return this.lastTiles = "", this.paint(), !0;
  }
  paint() {
    let g = this.g, el2 = this.el;
    if (!el2?.isConnected) return;
    if (!campVillageStation(g)) {
      this.hud.closeSheet();
      return;
    }
    let W = estateWords, sel = (k) => el2.querySelector(k), set = (node, s) => {
      node.textContent !== s && (node.textContent = s);
    }, d = SettlementLogic.siteState(g), house = d.homeBirch >= 4 && d.homeTables === 1, post = house && d.beamPaid >= 12 && d.bracketPaid >= 4, q = campVillageDispatchInfo(g), load = q.load, send = sel("[data-foreman-send]"), meter = sel(".fm-meter"), board = load?.item || q.item, birch = (load?.target || q.target) === "home", quantity = (n) => n + W(n === 1 ? " доска" : " доски", n === 1 ? " board" : " boards"), dest = birch ? W("Скамьи для дома", "Bunkhouse benches") : W("Доски для обивщика", "Upholstery planks") + " · " + campWoodName38(board);
    set(sel(".fm-detail h3"), board ? dest : house ? post ? W("Обивочный цех", "Upholstery shop") : W("Площадка кордона", "Outpost site") : W("Стол для дома", "Bunkhouse table"));
    let note = "", count = "", button = "";
    load ? (count = Math.ceil(load.left) + W(" с", " s"), note = W("В пути", "In transit") + " · " + quantity(load.units), meter.firstChild.style.width = Math.min(100, Math.max(0, (1 - load.left / load.total) * 100)) + "%") : q.item ? (count = W("На пиле ", "At mill ") + q.available, q.request ? (note = W("Заявка на лесопилке. Обоз отправится, как только освободятся доски.", "Request lodged at the sawmill. The wagon leaves as soon as boards are free."), button = W("Отозвать заявку", "Cancel request")) : q.units ? (note = W("Лесопилка", "Sawmill") + " → " + (birch ? W("Дом бригады", "Bunkhouse") : W("Обивочный цех", "Upholstery shop")) + " · 22 " + W("с", "s"), button = W("Отправить", "Dispatch") + " · " + quantity(q.units)) : q.need ? (note = birch ? W("Пустой обоз ждёт свободные берёзовые доски на выходе пилы.", "The wagon collects unclaimed birch boards from the sawmill output.") : W("Пустой обоз ждёт свободные доски на выходе пилы.", "The wagon collects unclaimed planks from the sawmill output."), button = W("Оставить заявку", "Request a pickup")) : note = W("Плотник ждёт уже назначенную доставку.", "The carpenter is waiting for an assigned delivery.")) : house ? post ? d.ready || d.carry ? note = d.ready ? W("Кресло готово. Заберите его у обивщика.", "The chair is ready for pickup at the shop.") : W("Кресло погружено. Отвезите его на кордон.", "The chair is loaded for the outpost.") : note = W("Обивщику нужны две доски и две кожи.", "The upholsterer needs two planks and two leathers.") : note = W("Отнесите балки и скобы к стройке у западного входа.", "Take beams and brackets to the construction site at the western entrance.") : note = W("Подойдите к дому с готовым столом или заберите его со склада столярки у входа.", "Bring a finished table to the house, or fit one from the joinery rack at the entrance."), set(sel(".fm-description"), note), set(sel(".fm-count"), count), sel(".fm-count").hidden = !count, meter.hidden = !load, send.hidden = !button, send.dataset.quote = campVillageQuote(q), send.classList.toggle("fm-cancel", !!q.request), set(send, button);
    let tiles = house ? post ? [[it.plank, W("Доски", "Planks"), d.oak + "/2"], [Mt.leather || it.bag, W("Кожа", "Leather"), d.leather + "/2"]] : [[it.plank, W("Балки", "Beams"), d.beamPaid + "/12"], [Mt.ingot, W("Скобы", "Brackets"), d.bracketPaid + "/4"]] : [[it.plank, W("Берёза", "Birch"), d.homeBirch + "/4"], [it.hammer || it.plank, W("Стол", "Table"), d.homeTables + "/1"]], sig = tiles.map((t) => t.slice(1).join(":")).join("|");
    sig !== this.lastTiles && (this.lastTiles = sig, sel(".fm-materials").innerHTML = tiles.map((t) => '<div><i aria-hidden="true">' + t[0] + "</i><span>" + t[1] + "</span><b>" + t[2] + "</b></div>").join(""));
    let duty = sel(".fm-duty");
    if (duty.hidden = !house, house) {
      for (let btn of duty.querySelectorAll("button"))
        btn.disabled = btn.dataset.foremanDuty === "hunting" && !post, btn.setAttribute("aria-pressed", String(d.assignment === btn.dataset.foremanDuty));
      set(duty.querySelector("p"), post ? d.assignment === "supply" ? W("Бригада подгоняет подводу к речному складу.", "The crew calls supply carts to the river depot.") : W("Бригада отвозит шкуры к дубильне и привозит кожу обивщику.", "The crew takes hides to the tannery and brings leather to the upholsterer.") : W("Промысел откроется со строительством кордона.", "Hunting opens once the outpost is built."));
    }
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 195, this.hud.sheetKind === "foreman" && this.paint();
    let station = !this.blocked() && campVillageStation(this.g);
    if (this.local.hidden = !station, station) {
      let name = estateWords("Обоз бригады", "Crew wagon");
      this.local.lastChild.textContent !== name && (this.local.lastChild.textContent = name), this.local.classList.toggle("fm-stacked", !!campJoinStation(this.g));
    }
  }
}, SettlementLogic = /* @__PURE__ */ (() => {
  let spots = {
    home: { x: -40, z: -22.8 },
    cordon: { x: -51, z: -30 },
    shop: { x: -36.5, z: -26 },
    clearing: { x: -54, z: -36 }
  }, C = { birch: 4, beams: 12, brackets: 4, oak: 2, leather: 2, craft: 8, trap: 45, trip: 12 }, states = /* @__PURE__ */ new WeakMap(), locked = {
    unlocked: !1,
    crewUnlocked: !1,
    huntingUnlocked: !1,
    houseBuilt: !1,
    cordonBuilt: !1,
    carryingChair: !1,
    readyChair: !1,
    chairsDelivered: 0,
    benches: 0,
    homeTables: 0,
    assignment: "supply",
    notice: ""
  }, num = (value, limit) => Number.isFinite(value) ? Math.max(0, Math.min(limit, value)) : 0, integer = (value, limit) => Math.floor(num(value, limit));
  function restore(raw) {
    let s = raw && typeof raw == "object" ? raw : {}, cargo = s.cargo ?? {}, type = ["hide", "leather"].includes(cargo.type) ? cargo.type : "idle";
    return {
      villageLoad: campVillageRestoreLoad(s),
      villageRequest: campWoodKinds38.includes(s.villageRequest) && !s.villageLoad ? s.villageRequest : "",
      rackOrder: s.rackOrder === !0,
      rackMade: integer(s.rackMade, 2),
      rackLeft: num(s.rackLeft, 14),
      homeBirch: integer(s.homeBirch, C.birch),
      homeTables: integer(s.homeTables, 1),
      beamPaid: integer(s.beamPaid, C.beams),
      bracketPaid: integer(s.bracketPaid, C.brackets),
      assignment: s.assignment === "hunting" ? "hunting" : "supply",
      trapTime: num(s.trapTime, C.trap),
      trapHides: integer(s.trapHides, 4),
      leatherRack: integer(s.leatherRack, 4),
      oak: integer(s.oak, C.oak),
      leather: integer(s.leather, C.leather),
      craftTime: num(s.craftTime, C.craft),
      ready: s.ready === !0,
      carry: s.carry === !0,
      delivered: integer(s.delivered, 1e9),
      serviceTime: num(s.serviceTime, 30),
      cargo: { type, hides: integer(cargo.hides, 4), logs: integer(cargo.logs, 4), leather: integer(cargo.leather, 4), left: num(cargo.left, C.trip) },
      last: num(s.last, Number.MAX_SAFE_INTEGER) || meadowNow()
    };
  }
  let homeReady = (d) => d.homeBirch >= C.birch && d.homeTables === 1, outpostReady = (d) => homeReady(d) && d.beamPaid >= C.beams && d.bracketPaid >= C.brackets;
  function init(g, raw) {
    states.set(g, { d: raw ? restore(raw) : null, active: !1, zone: "", stand: 0, cool: 0, noticeKey: "", noticeLeft: 0, cache: null, cacheAt: -1 });
  }
  function get(g) {
    states.has(g) || init(g);
    let r = states.get(g);
    return !r.active && RiverLogic.info(g).tablesDelivered > 0 && (r.active = !0, r.d || (r.d = restore()), outpostReady(r.d) || (r.d.assignment = "supply")), r.active ? r : null;
  }
  let notices = {
    bench: ["Скамья установлена у жилья", "Bench installed at the bunkhouse"],
    table: ["Стол установлен в жилом доме", "Table installed in the bunkhouse"],
    home: ["Дом заселён. Вторая бригада вышла на работу", "Bunkhouse occupied. Second crew on duty"],
    cordon: ["Охотничий кордон открыт", "Hunting outpost opened"],
    hideOrder: ["Егерь готовит кожу для первого кресла", "The ranger will dress hides for the first chair"],
    hideDry: ["Кожа выделана на кордоне", "A dressed hide is ready at the outpost"],
    ready: ["Обитое кресло готово", "Upholstered chair ready"],
    packed: ["Кресло погружено. Везите на кордон", "Chair loaded. Take it to the outpost"],
    chair: ["Кресло доставлено на кордон", "Chair delivered to the outpost"],
    supply: ["Бригада назначена на снабжение", "Crew assigned to supplies"],
    hunting: ["Бригада назначена на промысел", "Crew assigned to hunting"]
  };
  function notify(r, key) {
    r.noticeKey = key, r.eventKey = key, r.noticeLeft = 3.5, r.cache = null;
  }
  function save(g) {
    let r = get(g);
    return r ? { ...r.d, villageLoad: r.d.villageLoad ? { ...r.d.villageLoad } : null, cargo: { ...r.d.cargo } } : null;
  }
  function chairsDelivered(g) {
    return states.get(g)?.d?.delivered || 0;
  }
  function carryingChair(g) {
    return states.get(g)?.d?.carry === !0;
  }
  function transferChair(g) {
    let r = get(g);
    return r ? r.d.carry ? (r.d.carry = !1, r.noticeKey = "", r.noticeLeft = 0, r.cache = null, !0) : r.d.ready ? (r.d.ready = !1, r.cache = null, !0) : !1 : !1;
  }
  function needsTable(g) {
    let r = states.get(g);
    return !!(r?.active && r.d.homeTables === 0);
  }
  function takeLeather(g, max) {
    let r = get(g);
    if (!r || max <= 0) return 0;
    let d = r.d, held = !d.delivered && !d.carry && !d.ready ? Math.min(d.rackMade, Math.max(0, C.leather - d.leather)) : 0, taken = Math.min(integer(max, 4), Math.max(0, d.leatherRack - held));
    return taken && (r.d.leatherRack -= taken, r.cache = null), taken;
  }
  function setAssignment(g, value) {
    let r = get(g);
    return !r || !homeReady(r.d) || !["supply", "hunting"].includes(value) || r.d.assignment === value || value === "hunting" && !outpostReady(r.d) ? !1 : (r.d.assignment = value, r.d.serviceTime = 0, notify(r, value), !0);
  }
  function takeBag(g, item) {
    let index = g.bag.lastIndexOf(item);
    return index < 0 ? !1 : (g.bag.splice(index, 1), !0);
  }
  function takePad(g, id2, item, max) {
    let pad = g.pads.get(id2);
    if (!pad?.built || max <= 0) return 0;
    let promised = 0;
    for (let c of g.customers)
      c.pad === id2 && c.want === item && (c.state === "take" || c.state === "walk" && c.after === "take") && (promised += Math.max(0, c.n - c.got.length));
    let available = pad.stock.reduce((n, it2) => n + (it2 === item), 0) - promised, toTake = Math.min(available, max), moved = 0;
    for (let i = pad.stock.length - 1; i >= 0 && moved < toTake; i--)
      pad.stock[i] === item && (pad.stock.splice(i, 1), moved++);
    return moved;
  }
  function putPad(g, id2, item, n) {
    let p = g.pads.get(id2);
    if (!p?.built || n <= 0) return 0;
    let count = Math.min(n, Math.max(0, p.cap - p.stock.length));
    for (let i = 0; i < count; i++) p.stock.push(item);
    return count;
  }
  function moveCargo(g, d, seconds) {
    let c = d.cargo;
    if (c.type !== "idle" && (c.left = Math.max(0, c.left - seconds), !(c.left > 0))) {
      if (c.type === "leather") {
        let delivered = Math.min(c.leather, 4 - d.leatherRack);
        d.leatherRack += delivered, c.leather -= delivered;
      } else
        c.hides -= putPad(g, "tan_hide", "hide", c.hides), c.logs -= putPad(g, "tan_log", "log_oak", c.logs);
      c.hides + c.logs + c.leather === 0 && (c.type = "idle", d.serviceTime = 2);
    }
  }
  function sendHuntingWagon(g, d) {
    let c = d.cargo;
    if (c.type !== "idle") return;
    let leather = takePad(g, "tan_out", "leather", Math.min(3, 4 - d.leatherRack, campRiverPile(g, g.pads.get("tan_out"), "leather")));
    if (leather) {
      Object.assign(c, { type: "leather", leather, left: C.trip });
      return;
    }
    let hidePad = g.pads.get("tan_hide"), logPad = g.pads.get("tan_log");
    if (!hidePad?.built || !logPad?.built) return;
    let hides = Math.max(0, Math.min(d.trapHides, 3, hidePad.cap - hidePad.stock.length)), demand = Math.max(0, hides + hidePad.stock.length - logPad.stock.length), logs = takePad(g, "pad_wood", "log_oak", Math.min(3, demand, logPad.cap - logPad.stock.length, campRiverPile(g, g.pads.get("pad_wood"), "log_oak")));
    !hides && !logs || (d.trapHides -= hides, Object.assign(c, { type: "hide", hides, logs, left: C.trip }));
  }
  function campRackNeeds(g, d) {
    return !d.delivered && !d.ready && !d.carry && d.rackMade < 2 && d.leather + d.leatherRack + d.cargo.leather < 2 && !g.workers.list.some((w) => w.estateLoad === "chair");
  }
  function campRackWork(g, r, dt, online) {
    let d = r.d;
    if (d.rackLeft) {
      let left = Math.max(0, d.rackLeft - dt);
      if (left) {
        d.rackLeft = left;
        return;
      }
      if (d.leatherRack >= 4) {
        d.rackLeft = 1e-3;
        return;
      }
      d.rackLeft = 0, d.rackMade = Math.min(2, d.rackMade + 1), d.leatherRack++, notify(r, "hideDry"), g.estateCommitted = !0;
    }
    let trailDue = campGuestLeatherDue(g);
    if (online && d.delivered && trailDue > d.leatherRack && d.leatherRack < 4 && !g.heroLocked() && Math.hypot(g.world.hero.x - spots.cordon.x, g.world.hero.z - spots.cordon.z) < 1.48 && !d.rackOrder) {
      if (d.trapHides) d.trapHides--;
      else if (campRiverBagSpare(g, "hide")) takeBag(g, "hide");
      else return;
      d.rackLeft = 7, g.estateCommitted = !0;
      return;
    }
    if (d.rackOrder) {
      if (!campRackNeeds(g, d)) {
        d.rackOrder = !1;
        return;
      }
      if (online) {
        if (d.trapHides) d.trapHides--;
        else if (Math.hypot(g.world.hero.x - spots.cordon.x, g.world.hero.z - spots.cordon.z) < 1.48 && campRiverBagSpare(g, "hide")) takeBag(g, "hide");
        else return;
        d.rackLeft = 14, r.cache = null, g.estateCommitted = !0;
      }
    }
  }
  function work(g, r, dt, allowDispatch) {
    let d = r.d;
    if (dt = campVillageAdvance(g, r, dt, allowDispatch, notify), !!homeReady(d)) {
      if (moveCargo(g, d, dt), outpostReady(d)) {
        if (d.trapHides < 4) {
          d.trapTime += dt * (allowDispatch && campGuestLeatherDue(g) > 0 && !g.heroLocked() && Math.hypot(g.world.hero.x - spots.cordon.x, g.world.hero.z - spots.cordon.z) < 1.48 ? 4 : 1);
          let caught = Math.min(4 - d.trapHides, Math.floor(d.trapTime / C.trap));
          d.trapHides += caught, d.trapTime -= caught * C.trap, d.trapHides >= 4 && (d.trapTime = 0);
        }
        campRackWork(g, r, dt, allowDispatch), !d.ready && !d.carry && d.oak >= C.oak && d.leather >= C.leather && (d.craftTime += dt, d.craftTime >= C.craft && (campChairFinished38(g), d.oak -= C.oak, d.leather -= C.leather, d.craftTime = 0, d.ready = !0, notify(r, "ready")));
      }
      if (d.serviceTime = Math.max(0, d.serviceTime - dt), !(!allowDispatch || d.serviceTime > 0 || d.cargo.type !== "idle")) {
        if (d.serviceTime = 3, outpostReady(d) && !d.ready && !d.carry) {
          let leather = Math.min(Math.max(0, d.leatherRack - campGuestLeatherDue(g)), C.leather - d.leather);
          leather > 0 && (d.leatherRack -= leather, d.leather += leather), (d.leather < C.leather || d.assignment === "hunting") && sendHuntingWagon(g, d);
        }
        d.assignment === "supply" ? RiverLogic.callCart(g) && (d.serviceTime = 18) : outpostReady(d) && sendHuntingWagon(g, d);
      }
    }
  }
  function near(g) {
    let p = g.world.hero;
    for (let [id2, point] of Object.entries(spots)) {
      let site = id2 === "cordon" && !outpostReady(states.get(g).d) ? estateFront.cordon : point;
      if (Math.hypot(p.x - site.x, p.z - site.z) < 1.48) return id2;
    }
    return "";
  }
  function stepHome(g, r) {
    let d = r.d;
    if (homeReady(d)) return !1;
    let site = estateSite(g, "cordon", d);
    site && d.villageLoad?.target === "home" && (site.cost.plank_birch -= d.villageLoad.units);
    let changed = estateFund(g, site, 0.28);
    return homeReady(d) && (d.assignment = "supply", d.serviceTime = 0, notify(r, "home")), changed;
  }
  function stepCordon(g, r) {
    let d = r.d;
    if (!homeReady(d)) return !1;
    if (!outpostReady(d)) {
      let moved = estateFund(g, estateSite(g, "cordon", d), 0.28);
      return outpostReady(d) && notify(r, "cordon"), moved;
    }
    return d.carry ? (d.carry = !1, campDepotState38(g).mounted = campDepotState38(g).last || "plank_oak", payChair(g, r, !1)) : !d.rackOrder && campRackNeeds(g, d) ? (d.rackOrder = !0, notify(r, "hideOrder"), !0) : !1;
  }
  function stepShop(g, r) {
    let d = r.d;
    if (!outpostReady(d) || d.carry) return !1;
    if (d.ready)
      return RiverLogic.info(g).carryingTable ? !1 : (d.ready = !1, d.carry = !0, notify(r, "packed"), !0);
    let changed = !1, pick = g.timberDepot38?.pick, candidates = pick ? g.bag.filter((id2) => id2 === pick).slice(0, 1) : [...new Set(g.bag)].filter((id2) => campWoodKinds38.includes(id2)).sort((a, b) => g.bagCount(b) - g.bagCount(a)), works = candidates.length && d.oak + campChairReserved38(d) < C.oak ? estateTimberWorks58(g) : null, board = works && candidates.find((id2) => campPlankBagQty59(g, id2, null, works) > 0), room = C.oak - d.oak - campChairReserved38(d);
    return board && room > estateInbound(g, "@shop", board) + (estateFetchClaims(g.workers).space.get("@shop|plank") || 0) && takeBag(g, board) && (d.oak++, campChairUnits38(g, board), changed = !0), d.leather < C.leather && (d.leatherRack > 0 ? (d.leatherRack--, d.leather++, changed = !0) : campRiverBagSpare(g, "leather") && takeBag(g, "leather") && (d.leather++, changed = !0)), changed;
  }
  function tick(g, dt) {
    let r = get(g);
    if (!r || !Number.isFinite(dt) || dt <= 0) return !1;
    let d = r.d;
    d.last = meadowNow(), r.eventKey = "", r.noticeLeft = Math.max(0, r.noticeLeft - dt), work(g, r, dt, !0);
    let where = g.heroLocked() ? "" : near(g);
    if (g.journeyWalk && g.journeyWalk.riverStop !== where && (where = ""), !where || where !== r.zone)
      return r.zone = where, r.stand = 0, r.cool = 0, !!r.eventKey;
    if (r.stand += dt, r.cool -= dt, r.stand < 0.48 || r.cool > 0) return !!r.eventKey;
    r.cool = 0.28;
    let changed = !1;
    return where === "home" && (changed = stepHome(g, r)), where === "cordon" && (changed = stepCordon(g, r)), where === "shop" && (changed = stepShop(g, r)), where === "clearing" && outpostReady(d) && d.trapHides > 0 && g.bag.length + (g.pending?.length || 0) < g.cap && (d.trapHides--, g.bag.push("hide"), changed = !0), changed && (r.cache = null), changed || !!r.eventKey;
  }
  function offline(g, seconds) {
    let r = get(g);
    if (!r) return !1;
    let d = r.d, now = meadowNow(), span = Math.max(0, Math.min(7200, (now - d.last) / 1e3, Number.isFinite(seconds) ? seconds : 0));
    return span < 1 ? !1 : (d.last = now, work(g, r, span, !1), r.cache = null, !0);
  }
  function info(g) {
    let r = get(g);
    if (!r) return locked;
    let d = r.d, river = RiverLogic.info(g), en2 = typeof qa == "function" && qa() === "en";
    if (r.cache && r.cacheLang === en2 && g.time >= r.cacheAt && g.time - r.cacheAt < 0.2) return r.cache;
    let w = (ru2, eng) => en2 ? eng : ru2, house = homeReady(d), cordon = outpostReady(d), pad = (id2) => g.pads.get(id2)?.spot || spots.shop, objective = "", detail = "", progressText = "", target, targetKey = "", go2 = (id2, position) => {
      targetKey = id2, target = position || (id2 === "cordon" && !cordon ? estateFront.cordon : spots[id2]);
    };
    if (!house)
      objective = w("Обустроить жильё бригады", "Furnish the bunkhouse"), progressText = w("Скамьи ", "Benches ") + Math.floor(d.homeBirch / 2) + "/2 · " + w("Дубовый стол ", "Oak table ") + d.homeTables + "/1", !d.homeTables && river.carryingTable ? (go2("home"), detail = w("Доставьте этот деревянный стол к жилью бригады.", "Bring this wooden table to the bunkhouse.")) : d.homeBirch < C.birch && (g.bag.includes("plank_birch") || CampStock.find(g, "plank_birch")) ? (go2("home"), detail = w("Встаньте у дома. Две берёзовые доски дают скамью.", "Stand at the house. Two birch planks make a bench.")) : !d.homeTables && river.readyTables ? (go2("home"), detail = w("Встаньте у дома. Стол со склада столярки пойдёт на обстановку.", "Stand at the house to fit a finished table from the joinery.")) : d.homeBirch < C.birch ? (go2("saw_out", pad("saw_out")), detail = w("Принесите к дому берёзовые доски с лесопилки. Для обеих скамей нужны четыре.", "Bring birch planks from the sawmill to the house. Four make both benches.")) : (river.targetKey === "hall" ? go2("home") : go2(river.targetKey, river.target), detail = w("Для второго стола цеху нужны две доски и одна скоба. ", "The next table needs two planks and one bracket. ") + river.detail);
    else if (!cordon)
      objective = w("Построить охотничий кордон", "Build the hunting outpost"), progressText = w("Балки ", "Beams ") + d.beamPaid + "/" + C.beams + " · " + w("Скобы ", "Brackets ") + d.bracketPaid + "/" + C.brackets, d.beamPaid < C.beams && river.reserve.beams > 0 || d.bracketPaid < C.brackets && river.reserve.brackets > 0 ? (go2("cordon"), detail = w("Встаньте у площадки кордона. Готовые балки и скобы сразу идут в стройку.", "Stand at the outpost site to install the available beams and brackets.")) : d.bracketPaid < C.brackets && !river.reserve.brackets ? (g.bag.includes("ingot") || g.pads.get("smelt_out")?.stock.includes("ingot") ? go2("depot", RiverLogic.spots.depot) : go2("smelt_out", pad("smelt_out")), detail = w("Привезите слитки во двор у дороги. Один слиток даёт две скобы.", "Supply the river depot with ingots. One ingot makes two brackets.")) : (go2("grove", RiverLogic.spots.grove), detail = w("Рубите лиственницу в делянке. Пилорама подготовит из брёвен балки.", "Cut larch in the grove. The river mill will saw it into beams."));
    else if (d.carry)
      go2("cordon"), objective = w("Доставить обитое кресло", "Deliver the upholstered chair"), detail = w("Отвезите груз к входу в охотничий дом.", "Take the chair to the lodge entrance."), progressText = w("За доставку ", "Delivery pays ") + (d.delivered ? 550 : 850) + w(" монет", " coins");
    else if (d.ready)
      river.carryingTable ? (go2("hall", RiverLogic.spots.hall), detail = w("Сначала разгрузите стол в столовой.", "Drop off the table in the mess hall first.")) : (go2("shop"), detail = w("Подойдите к обивочному цеху за креслом.", "Collect the finished chair at the upholstery shop.")), objective = w("Кресло готово", "Chair ready");
    else {
      objective = d.delivered ? w("Кресла для кордона", "Outpost furniture") : w("Первое обитое кресло", "The first upholstered chair"), progressText = w("Доски ", "Planks ") + d.oak + "/" + C.oak + " · " + w("Кожа ", "Leather ") + d.leather + "/" + C.leather;
      let needOak = d.oak < C.oak, needLeather = d.leather < C.leather;
      needOak && g.bag.some((i) => campWoodAccept38(g, i)) || needLeather && (d.leatherRack || g.bag.includes("leather")) ? (go2("shop"), detail = w("Встаньте у обивщика. Он примет дуб из рюкзака и кожу из рюкзака или с полки обоза.", "Stand at the upholsterer to supply planks and leather from your pack or the hunting wagon.")) : needOak ? (go2("saw_out", pad("saw_out")), detail = w("Возьмите доски с выхода лесопилки и привезите к обивщику.", "Collect planks at the sawmill and bring them to the upholsterer.")) : needLeather ? d.cargo.type === "leather" ? (go2("shop"), detail = w("Обоз везёт готовую кожу. Дождитесь его у обивщика.", "The wagon is bringing leather. Meet it at the upholsterer.")) : g.pads.get("tan_out")?.stock.includes("leather") ? (go2("tan_out", pad("tan_out")), detail = w("Заберите готовую кожу у дубильни или назначьте бригаду на промысел.", "Collect leather at the tannery or assign the crew to hunting.")) : g.bag.includes("hide") ? (go2("tan_hide", pad("tan_hide")), detail = w("Отнесите шкуры в дубильню. На каждую шкуру нужно дубовое бревно.", "Drop hides at the tannery. Each hide needs an oak log.")) : g.pads.get("tan_hide")?.stock.length && !g.pads.get("tan_log")?.stock.length ? (go2("tan_log", pad("tan_log")), detail = w("Шкуры ждут дубовые брёвна у входа в дубильню.", "The hides are waiting for oak logs at the tannery.")) : g.pads.get("tan_hide")?.stock.length || d.cargo.type === "hide" ? (go2("tan_out", pad("tan_out")), detail = w("Дубильня получает шкуры и дуб. Заберите готовую кожу на выходе или доверьте рейс бригаде.", "The tannery is receiving hides and oak. Collect the leather at its output or let the crew take it.")) : (go2("clearing"), detail = w("На поляне капкан собирает шкуру за 45 с. Заберите её или назначьте бригаду на промысел.", "The clearing trap yields a hide every 45s. Collect it or assign the hunting crew.")) : (go2("shop"), detail = w("Обивщик собирает кресло. Подойдите к верстаку за готовым заказом.", "The upholsterer is assembling the chair. Meet them at the bench."));
    }
    return r.cache = {
      unlocked: !0,
      crewUnlocked: house,
      huntingUnlocked: cordon,
      houseBuilt: house,
      cordonBuilt: cordon,
      homeTables: d.homeTables,
      benches: Math.floor(d.homeBirch / 2),
      beamPaid: d.beamPaid,
      bracketPaid: d.bracketPaid,
      assignment: d.assignment,
      carryingChair: d.carry,
      readyChair: d.ready,
      chairsDelivered: d.delivered,
      hidesAtClearing: d.trapHides,
      leatherRack: d.leatherRack,
      tripPhase: d.cargo.type === "idle" ? 0 : 1 - d.cargo.left / C.trip,
      crewWorking: d.cargo.type !== "idle",
      crewTrip: d.cargo.type,
      chairProgress: d.craftTime / C.craft,
      craftingChair: !d.ready && !d.carry && d.oak === C.oak && d.leather === C.leather,
      objective,
      detail,
      progressText,
      target,
      targetKey,
      notice: r.noticeLeft > 0 && notices[r.noticeKey] ? notices[r.noticeKey][en2 ? 1 : 0] : "",
      noticeKey: r.noticeKey,
      eventKey: r.eventKey || ""
    }, r.cacheLang = en2, r.cacheAt = g.time, r.cache;
  }
  function workerNeed(g, item) {
    let d = states.get(g)?.d;
    return !d || !outpostReady(d) || d.ready || d.carry ? -1 : campWoodAccept38(g, item) && d.oak + campChairReserved38(d) < C.oak || item === "leather" && d.leather + d.leatherRack < C.leather ? d.delivered ? 80 : 112 : -1;
  }
  function workerRoom(g, item) {
    if (workerNeed(g, item) < 0) return 0;
    let d = states.get(g).d;
    return campWoodKinds38.includes(item) ? C.oak - d.oak - campChairReserved38(d) : C.leather - d.leather - d.leatherRack;
  }
  function workerReceive(g, item) {
    if (workerNeed(g, item) < 0) return !1;
    let r = states.get(g);
    return campWoodKinds38.includes(item) ? (r.d.oak++, campChairUnits38(g, item)) : r.d.leather++, r.cache = null, !0;
  }
  function payChair(g, r, till) {
    let d = r.d;
    d.delivered++;
    let reward = d.delivered === 1 ? 850 : 550;
    return till ? g.table += reward : g.coins += reward, g.stats.earned += reward, d.delivered === 1 && (g.gems += 6, g.stats.gemsEarned += 6), notify(r, "chair"), !0;
  }
  function staffFreight(g, action) {
    let r = states.get(g);
    if (!r?.active || !outpostReady(r.d)) return !1;
    if (action === "return")
      return r.d.ready ? !1 : (r.d.ready = !0, r.cache = null, !0);
    if (action === "deliver") return payChair(g, r, !0);
    if (!r.d.ready || Math.hypot(g.world.hero.x - spots.shop.x, g.world.hero.z - spots.shop.z) < 2) return !1;
    let lodge = LodgeLogic.visual(g);
    return lodge?.stage === 2 && !lodge.chair ? !1 : (action === "take" && (r.d.ready = !1, r.cache = null), !0);
  }
  function ironDue(g, river) {
    let town = states.get(g)?.d;
    if (town && outpostReady(town)) return null;
    let waitingForTable = !town?.homeTables && !river.ready && !river.carry;
    return Math.max(0, C.brackets - (town?.bracketPaid || 0)) + (waitingForTable ? 1 : 0);
  }
  function buildingNeed(g, item) {
    let r = states.get(g);
    return item === "plank_birch" && r?.active ? Math.max(0, C.birch - r.d.homeBirch - campVillageReserved(r.d, item)) : 0;
  }
  function requestBoards(g, quote) {
    let r = get(g);
    if (!r || !campVillageStation(g)) return !1;
    let q = campVillageDispatchInfo(g);
    return q.load || quote !== campVillageQuote(q) ? !1 : r.d.villageRequest ? (r.d.villageRequest = "", r.cache = null, g.estateCommitted = !0, !0) : !q.item || !q.need ? !1 : q.units ? campVillageSend(g, r, q) : (r.d.villageRequest = q.item, r.requestNext = 0, r.cache = null, g.estateCommitted = !0, !0);
  }
  return { cost: C, requestBoards, siteState: (g) => get(g)?.d, ironDue, buildingNeed, knownSite: (g) => states.get(g)?.d, staffFreight, workerRoom, workerNeed, workerReceive, init, save, tick, offline, info, setAssignment, carryingChair, transferChair, chairsDelivered, needsTable, takeLeather, spots };
})();
function campFerryStation(g) {
  let d = HarborLogic.visual(g);
  if (!d || d.stage < 1 || d.travel || g.heroLocked()) return "";
  let berth = d.side === "maple" ? HarborLogic.spots.landing : HarborLogic.spots.dock, h = g.world.hero;
  return Math.hypot(h.x - berth.x, h.z - berth.z) < 3.55 ? d.side : "";
}
function campLashingSound() {
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running") return;
  let key = "barge_rope_cleat";
  if (!pt.buf.has(key)) {
    let data = pt.ctx.createBuffer(1, 8e3, 2e4), out = data.getChannelData(0), noise = campNoise(81370), low = 0, grain = 0;
    for (let i = 0; i < out.length; i++) {
      let t = i / 2e4, n = noise();
      low += 0.27 * (n - low), grain += 0.027 + 0.012 * Math.sin(11 * t);
      let rub = low * (0.48 + 0.3 * Math.sin(grain * 4) ** 2) * Math.max(0, 1 - t / 0.26) * Math.min(1, t / 0.018), hit = Math.max(0, t - 0.245), click = (Math.sin(hit * 2 * Math.PI * 317) + 0.35 * Math.sin(hit * 2 * Math.PI * 720)) * Math.exp(-30 * hit) * Math.min(1, hit / 2e-3);
      out[i] = (rub + 0.38 * click) * Math.min(1, (out.length - i) / (2e4 * 0.014));
    }
    pt.buf.set(key, data);
  }
  pt.play(key, { vol: 0.64 });
}
var CampFerryDeck = class {
  constructor(g, hud, parent, save, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.blocked = blocked, this.next = 0;
    let b = document.createElement("button");
    b.type = "button", b.className = "cj-worksite fr-local", b.hidden = !0, b.dataset.ferryOpen = "", b.innerHTML = '<i class="fr-icon" aria-hidden="true"></i><b></b>', b.addEventListener("click", () => this.open()), parent.appendChild(b), this.local = b, hud.openCampFerry = () => this.open(), g.campFerryReading = () => hud.sheetOpen && hud.sheetKind === "ferry";
  }
  open() {
    let side = campFerryStation(this.g);
    if (!side) return !1;
    this.side = side, this.drag = null;
    let W = estateWords;
    this.el = this.hud.mountSheet(
      "ferry",
      '<i class="fr-icon" aria-hidden="true"></i>',
      W("Речной баркас", "River barge"),
      '<div class="fr-banks"><span></span><i aria-hidden="true"></i><b></b></div><div class="fr-board"><div class="fr-art" aria-hidden="true"><canvas width="640" height="230"></canvas></div><button type="button" class="fr-lash" data-ferry-lash hidden></button></div><div class="fr-card"><div class="fr-row"><h3></h3><b></b></div><p class="fr-note"></p></div><button type="button" class="fr-board-btn" data-ferry-board></button><p class="fr-receipt" hidden></p><p class="fr-sr" role="status" aria-live="polite"></p>',
      "fr-sheet"
    );
    let q = (s) => this.el.querySelector(s), hit = q("[data-ferry-lash]");
    this.img = q(".fr-art"), this.canvas = q("canvas"), this.img.style.backgroundImage = campJournalArtUrl("ferry-deck-sprite");
    let progress = (e) => {
      !this.drag || e.pointerId !== this.drag.id || (this.drag.progress = Math.max(0, Math.min(1, (e.clientX - this.drag.x) / (hit.clientWidth * 0.42))), this.draw(this.drag.progress));
    };
    return hit.onpointerdown = (e) => {
      e.button !== 0 || this.drag || (this.drag = { id: e.pointerId, x: e.clientX, progress: 0 }, hit.setPointerCapture(e.pointerId));
    }, hit.onpointermove = progress, hit.onpointercancel = () => {
      this.drag = null, this.draw(0);
    }, hit.onpointerup = (e) => {
      if (this.drag?.id !== e.pointerId) return;
      progress(e);
      let pull = this.drag.progress, tap = Math.abs(e.clientX - this.drag.x) < 8;
      this.drag = null, pull > 0.7 || tap ? this.lash() : this.draw(0);
    }, hit.onclick = (e) => {
      e.detail === 0 && this.lash();
    }, q("[data-ferry-board]").onclick = () => {
      HarborLogic.castOff(this.g, this.side) ? (this.save(), this.hud.closeSheet()) : this.paint();
    }, this.lastInk = "", this.paint(), !0;
  }
  lash() {
    HarborLogic.secureCargo(this.g, this.side) && (this.save(), campLashingSound(), this.paint(), this.el.querySelector(".fr-sr").textContent = estateWords("Клён закреплён. Надбавка за груз 60 монет.", "Maple secured. The cargo premium is 60 coins."), this.el.querySelector("[data-ferry-board]").focus({ preventScroll: !0 }));
  }
  draw(pull = 0) {
    let cvs = this.canvas, d = HarborLogic.visual(this.g);
    if (!cvs || !d) return;
    let x = cvs.getContext("2d");
    if (!x || (x.clearRect(0, 0, 640, 230), d.cargo < 4 || d.side !== "maple" && !d.lashed)) return;
    let tight = d.lashed, k = tight ? 1 : pull, left = [132, 84], right = [508, 102], tip = [267 + (right[0] - 267) * k, 151 + (right[1] - 151) * k], line = () => {
      x.beginPath(), x.moveTo(left[0] - 4, left[1] + 8), x.bezierCurveTo(133, 75, 146, 83, 150, 88), x.bezierCurveTo(183, 106 - k * 13, 219, 91 - k * 16, 248, 96 - k * 16), x.quadraticCurveTo(257 + k * 70, 139 - k * 60, tip[0], tip[1]), tight && (x.bezierCurveTo(520, 99, 507, 83, 504, 91), x.bezierCurveTo(492, 107, 512, 123, 518, 116));
    };
    x.lineCap = "round", x.lineJoin = "round", line(), x.strokeStyle = "#513b2d", x.lineWidth = 7, x.stroke(), x.strokeStyle = "#d0a96e", x.lineWidth = 4.8, x.stroke(), x.setLineDash([2.4, 5]), x.lineWidth = 3, x.strokeStyle = "#eec998", x.stroke(), x.setLineDash([]), tight || (x.beginPath(), x.arc(right[0], right[1], 17, 0, 2 * Math.PI), x.setLineDash([7, 5]), x.lineWidth = 2.4, x.strokeStyle = "#fff1c1", x.stroke(), x.setLineDash([]), x.beginPath(), x.arc(tip[0], tip[1], 8, 0, 2 * Math.PI), x.fillStyle = "#f9dfa0", x.fill(), x.lineWidth = 2.5, x.strokeStyle = "#835d32", x.stroke());
  }
  paint() {
    let g = this.g, d = HarborLogic.visual(g), el2 = this.el;
    if (!el2?.isConnected) return;
    if (!d || campFerryStation(g) !== this.side) {
      this.hud.closeSheet();
      return;
    }
    let W = estateWords, q = (s) => el2.querySelector(s), write = (n, v) => {
      n.textContent !== v && (n.textContent = v);
    }, village = W("Посёлок", "Village"), bank = W("Кленовый берег", "Maple Bank"), toward = d.side === "valley";
    write(q(".fr-banks span"), toward ? village : bank), write(q(".fr-banks b"), toward ? bank : village);
    let lash = q("[data-ferry-lash]"), ship = q("[data-ferry-board]"), reading = d.stage === 2;
    this.img.style.backgroundPosition = "center " + (d.cargo <= 0 ? 0 : d.cargo <= 2 ? 50 : 100) + "%", lash.hidden = !(reading && !toward && d.cargo === 4 && !d.lashed), lash.setAttribute("aria-label", W("Закрепить груз канатом", "Secure the logs with the lashing line"));
    let ink = [d.cargo, d.lashed, d.side].join("/");
    ink !== this.lastInk && (this.draw(), this.lastInk = ink);
    let name = "", detail = "", count = "";
    if (reading)
      name = d.lashed ? W("Груз закреплён", "Cargo secured") : W("Клён на палубе", "Maple on deck"), count = d.cargo + " / 4", d.lashed ? detail = toward ? W("Везите клён к обивочному цеху. Надбавка за крепление +60 монет.", "Take the maple to the upholstery shop. Securing earns +60 coins.") : W("После сдачи клёна столяры добавят 60 монет за крепление.", "The joiners will add 60 coins for the secured logs.") : lash.hidden ? !toward && d.cargo < 4 ? detail = W("Два срубленных клёна заполнят палубу.", "Two felled maples fill the deck.") : toward && d.cargo === 4 ? detail = W("Отвезите четыре бревна к столярам.", "Deliver all four logs to the joiners.") : detail = W("Переход к другому берегу занимает 4 секунды.", "The crossing takes 4 seconds.") : detail = W("Потяните канат к метке или коснитесь его. Надбавка +60 монет.", "Pull the rope to the mark or tap it. Cargo premium +60 coins.");
    else {
      let needs = HarborLogic.costs[d.stage];
      name = W("Баркас на стапеле", "Barge on the slipway"), count = d.beams + "/" + needs.beams + W(" балок", " beams"), detail = W("Скобы ", "Brackets ") + d.brackets + "/" + needs.brackets + W(" · Стол в каюту ", " · Cabin table ") + (d.table ? 1 : 0) + "/1";
    }
    write(q(".fr-row h3"), name), write(q(".fr-row b"), count), write(q(".fr-note"), detail), ship.hidden = !reading, write(ship, toward ? W("Отчалить к клёнам", "Sail to Maple Bank") : W("Отчалить в посёлок", "Sail to the village"));
    let receipt = q(".fr-receipt");
    receipt.hidden = !toward || !d.lastCabinetBase, receipt.hidden || write(receipt, W("Последний шкаф · ", "Last cabinet · ") + (d.lastCabinetBase + (d.lastCabinetLash ? 60 : 0) + d.lastWharfCoins) + W(" монет", " coins") + (d.lastCabinetLash ? W(" · крепление +60", " · lashing +60") : ""));
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 135, this.hud.sheetKind === "ferry" && this.paint();
    let side = !this.blocked() && campFerryStation(this.g);
    if (this.local.hidden = !side, side) {
      let label = estateWords("Баркас", "Barge");
      this.local.lastChild.textContent !== label && (this.local.lastChild.textContent = label);
    }
  }
}, HarborLogic = (() => {
  let spots = {
    dock: { x: -32, z: -39 },
    landing: { x: -32, z: -49.8 },
    grove: { x: -29.7, z: -54 },
    workshop: { x: -36.5, z: -26 }
  }, trees = [spots.grove, { x: -36.8, z: -54.2 }, { x: -24.5, z: -55.7 }], shore = { id: "maple_bank", x0: -42.3, x1: -20.8, z0: -59, z1: -49 }, costs = [{ beams: 12, brackets: 4 }, { beams: 18, brackets: 6 }], tripTime = 4, regrow = 65, capacity = 4, craftTime = 8, live = /* @__PURE__ */ new WeakMap(), locked = { unlocked: !1, sailing: !1, stage: 0, shipments: 0, mapleCargo: 0 }, limit = (n, max) => Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : 0, count = (n, max) => Math.floor(limit(n, max)), near = (p, q, r) => Math.hypot(p.x - q.x, p.z - q.z) < r;
  function read(raw) {
    let s = raw || {}, stage = count(s.stage, 2), need = costs[stage], side = stage === 2 && s.side === "maple" ? "maple" : "valley", p = s.islandPos;
    return {
      stage,
      beams: count(s.beams, need?.beams ?? 0),
      brackets: count(s.brackets, need?.brackets ?? 0),
      table: stage === 1 && s.table === !0,
      side,
      travel: stage === 2 && s.travel === !0,
      elapsed: limit(s.elapsed, tripTime),
      latch: s.latch === !0,
      cargo: count(s.cargo, capacity),
      work: limit(s.work, craftTime),
      shipments: count(s.shipments, 1e8),
      lashed: stage === 2 && count(s.cargo, capacity) === capacity && s.lashed === !0,
      qualityOrder: stage === 2 && s.work > 0 && s.qualityOrder === !0,
      lastCabinetBase: [560, 750].includes(s.lastCabinetBase) ? s.lastCabinetBase : 0,
      lastCabinetLash: s.lastCabinetLash === !0,
      lastWharfCoins: count(s.lastWharfCoins, 300),
      trees: trees.map((_, i) => limit(s.trees?.[i], regrow)),
      islandPos: p && p.x >= shore.x0 + 0.32 && p.x <= shore.x1 - 0.32 && p.z >= shore.z0 + 0.32 && p.z <= shore.z1 - 0.32 ? { x: p.x, z: p.z } : { ...spots.landing }
    };
  }
  function init(g, raw) {
    live.set(g, {
      d: read(raw),
      open: !1,
      zone: "",
      stay: 0,
      action: 0,
      cut: -1,
      cutTime: 0,
      noticeKey: "",
      noticeTime: 0,
      cache: null,
      at: -1 / 0
    });
  }
  function get(g) {
    live.has(g) || init(g);
    let r = live.get(g);
    return !r.open && SettlementLogic.chairsDelivered(g) > 0 && (r.open = !0, r.d.stage === 2 && !g.world.areas.some((a) => a.id === shore.id) && g.world.areas.push({ ...shore }), r.d.side === "maple" && !r.d.travel && locate(g, r.d.islandPos), r.d.travel && locate(g, pose(r.d))), r.open ? r : null;
  }
  function save(g) {
    let r = get(g);
    return r ? { ...r.d, trees: [...r.d.trees], islandPos: { ...r.d.islandPos } } : null;
  }
  function locate(g, p) {
    let h = g.world.hero;
    h.x = p.x, h.z = p.z, h.vx = 0, h.vz = 0, h.speed = 0;
  }
  function pose(d) {
    return ferryPose(d, tripTime);
  }
  function change(r, key = "") {
    r.cache = null, key && (r.noticeKey = key, r.noticeTime = 3.1);
  }
  let notices = {
    pier: ["Свайный причал построен", "Pile dock completed"],
    vessel: ["Баркас спущен на воду", "Barge launched"],
    depart: ["Отдали швартовы", "Mooring lines cast off"],
    land: ["Баркас у причала", "Barge moored"],
    maple: ["Два кленовых бревна погружены", "Two maple logs loaded"],
    order: ["Столяры приняли клён", "Maple delivered to the joiners"],
    trade: ["Кленовый шкаф готов. Заказ оплачен", "Maple cabinet finished. Order paid"]
  };
  function build(g, r) {
    let d = r.d, n = costs[d.stage], moved = estateFund(g, estateSite(g, "port", d), 0.24);
    return d.beams === n.beams && d.brackets === n.brackets && (d.stage === 0 || d.table) ? (d.stage++, d.beams = d.brackets = 0, d.table = !1, d.latch = d.stage === 2, change(r, d.stage === 1 ? "pier" : "vessel"), !0) : (moved && change(r), !1);
  }
  function cross(g, r, dt) {
    let d = r.d;
    if (d.elapsed = Math.min(tripTime, d.elapsed + dt), d.elapsed < tripTime) {
      let p = pose(d);
      return locate(g, p), g.world.hero.rot = p.yaw, !1;
    }
    d.side = d.side === "maple" ? "valley" : "maple", d.elapsed = 0, d.travel = !1, d.latch = !0, r.stay = 0, r.zone = "";
    let dst = d.side === "maple" ? spots.landing : spots.dock;
    return locate(g, dst), g.world.hero.rot = d.side === "maple" ? Math.PI : 0, d.side === "maple" && (d.islandPos = { ...dst }), change(r, "land"), !0;
  }
  function cutMaple(g, r, dt) {
    let d = r.d, h = g.world.hero;
    if (d.cargo >= capacity)
      return r.cut = -1, r.cutTime = 0, !1;
    let reach = Math.max(1.65, g.axeDef.radius + 0.18), ix2 = -1;
    for (let i = 0; i < trees.length; i++) {
      if (d.trees[i] > 0) continue;
      let dst = Math.hypot(h.x - trees[i].x, h.z - trees[i].z);
      dst < reach && (ix2 = i, reach = dst);
    }
    return ix2 !== r.cut && (r.cut = ix2, r.cutTime = 0), ix2 < 0 || (g.axe.active = !0, g.axe.show = Math.min(1, g.axe.show + dt / 0.12), r.cutTime += dt * Math.max(2, g.axeDef.dps * g.axeDef.n * g.bonus.treeDmg), r.cutTime < 30) ? !1 : (d.trees[ix2] = regrow, d.cargo = Math.min(capacity, d.cargo + 2), r.cut = -1, r.cutTime = 0, change(r, "maple"), !0);
  }
  function tick(g, dt) {
    let r = get(g);
    if (!r || !Number.isFinite(dt) || dt <= 0) return !1;
    let d = r.d, h = g.world.hero;
    r.noticeTime = Math.max(0, r.noticeTime - dt);
    let milestone = advancePort(g, r, dt) || r.manualDeparture === !0;
    if (r.manualDeparture = !1, d.travel) return cross(g, r, dt) || milestone;
    if (g.heroLocked()) return milestone;
    let berth = d.side === "maple" ? spots.landing : spots.dock;
    d.side === "maple" && (h.z > shore.z1 || h.z < shore.z0 || h.x < shore.x0 || h.x > shore.x1 ? locate(g, d.islandPos) : (d.islandPos.x = h.x, d.islandPos.z = h.z), milestone = cutMaple(g, r, dt) || milestone), g.journeyWalk?.riverStop === "manifest" && near(h, berth, 1.4) && (d.latch = !0), d.latch && !near(h, berth, 2.15) && (d.latch = !1, change(r));
    let stop = g.journeyWalk?.riverStop, zone = near(h, berth, 1.4) && (!g.journeyWalk || stop === "shipyard" || stop === "manifest") ? "dock" : d.side === "valley" && d.stage === 2 && near(h, spots.workshop, 1.64) ? "shop" : "";
    if (!zone || zone !== r.zone)
      return r.zone = zone, r.stay = 0, r.action = 0, milestone;
    if (r.stay += dt, r.action -= dt, r.stay < 0.55 || r.action > 0) return milestone;
    if (r.action = 0.24, zone === "shop") {
      if (d.work === 0 && d.cargo === capacity)
        return d.qualityOrder = d.lashed, d.lashed = !1, d.cargo = 0, d.work = craftTime, change(r, "order"), !0;
    } else {
      if (d.stage < 2) return build(g, r) || milestone;
      if (!d.latch && !g.campFerryReading?.())
        return startTrip(g, r);
    }
    return milestone;
  }
  function info(g) {
    let r = get(g);
    if (!r) return locked;
    let en2 = typeof qa == "function" && qa() === "en", w = (ru2, eng) => en2 ? eng : ru2, d = r.d;
    if (r.cache && en2 === r.en && g.time >= r.at && g.time - r.at < 0.2) return r.cache;
    let targetKey = "dock", target = spots.dock, objective = "", detail = "", progressText = "", go2 = (key, p = spots[key]) => {
      targetKey = key, target = p;
    };
    if (d.stage < 2) {
      let n = costs[d.stage], river = RiverLogic.info(g), stock = river.reserve;
      objective = d.stage ? w("Спустить на воду речной баркас", "Launch the river barge") : w("Построить свайный причал", "Build the pile dock"), progressText = w("Балки ", "Beams ") + d.beams + "/" + n.beams + " · " + w("Скобы ", "Brackets ") + d.brackets + "/" + n.brackets + (d.stage ? " · " + w("Стол ", "Table ") + (d.table ? 1 : 0) + "/1" : ""), detail = w("Подойдите к верфи на северном берегу. Плотники примут готовые детали со двора.", "Meet the shipwrights on the north bank to fit finished yard parts."), d.beams < n.beams && stock.beams || d.brackets < n.brackets && stock.brackets || d.stage && !d.table && river.carryingTable || (d.stage && !d.table && river.readyTables ? (go2("dock"), detail = w("Встаньте у причала. Стол со склада пойдёт в каюту.", "Stand at the dock to fit a table from the joinery.")) : d.brackets < n.brackets && !stock.ingots ? (go2("depot", RiverLogic.spots.depot), detail = w("Вызовите подводу на складе или сдайте слитки во двор для скоб.", "Call a supply cart at the depot or bring ingots for brackets.")) : d.beams < n.beams && !stock.larch && !stock.boards ? (go2("grove", RiverLogic.spots.grove), detail = w("Срубите лиственницу для балок или подождите, пока бригада наполнит лесной двор.", "Cut larch for beams, or let the crew replenish the yard.")) : d.stage && !d.table && d.beams === n.beams && d.brackets === n.brackets && (go2(river.targetKey, river.target), detail = w("Для каюты нужен деревянный стол. Столярка собирает его из двух сухих досок и скобы.", "The cabin needs an wooden table. The joinery uses two dry planks and a bracket.")));
    } else if (d.travel)
      go2(d.side === "valley" ? "landing" : "dock"), objective = d.side === "valley" ? w("Рейс на Кленовый берег", "Voyage to Maple Bank") : w("Обратный рейс в посёлок", "Return voyage to the village"), detail = w("Баркас причалит у настила.", "The barge will moor by the jetty."), progressText = w("Переход ", "Crossing ") + Math.min(100, Math.floor(d.elapsed / tripTime * 100)) + "%";
    else if (d.side === "maple") {
      if (d.cargo < capacity) {
        let h = g.world.hero, ix2 = -1, dist = 1 / 0;
        for (let i = 0; i < trees.length; i++) if (d.trees[i] === 0) {
          let a = Math.hypot(h.x - trees[i].x, h.z - trees[i].z);
          a < dist && (ix2 = i, dist = a);
        }
        go2("mapleTree", trees[ix2 < 0 ? d.trees.indexOf(Math.min(...d.trees)) : ix2]), objective = w("Заготовить клён для столярки", "Cut maple for the joinery"), detail = ix2 < 0 ? w("Дождитесь отрастания клёна.", "Wait for the maple to regrow.") : w("Подойдите к золотистому клёну. Бригада погрузит брёвна на баркас.", "Approach a golden maple. The crew will load its logs onto the barge.");
      } else
        go2("landing"), objective = w("Вернуть груз в посёлок", "Bring the cargo to the village"), detail = w("Вернитесь к настилу на южном краю рощи.", "Return to the jetty on the southern edge of the grove.");
      progressText = w("Клён в трюме ", "Maple aboard ") + d.cargo + "/" + capacity;
    } else d.cargo === capacity ? (go2("workshop"), objective = w("Доставить клён столярам", "Deliver maple to the joiners"), detail = w("Привезите груз к верстаку у жилого дома. Из клёна сделают двустворчатый шкаф.", "Take the cargo to the bench by the bunkhouse for a double-door maple cabinet."), progressText = w("Клён ", "Maple ") + d.cargo + "/" + capacity) : d.work > 0 ? (go2("workshop"), objective = w("Мастер собирает кленовый шкаф", "The joiner is fitting a maple cabinet"), detail = w("Плотник выплатит выручку, когда установит дверцы.", "The joiner pays when the cabinet doors are fitted."), progressText = w("Осталось ", "Remaining ") + Math.ceil(d.work) + w(" с", "s")) : (objective = d.shipments ? w("Новый груз кленовой древесины", "Next shipment of maple wood") : w("Первый рейс на Кленовый берег", "First voyage to Maple Bank"), d.latch && go2("dockApproach", { x: -35.9, z: -38.3 }), detail = d.latch ? w("Сойдите с настила и снова подойдите к нему, чтобы отправиться.", "Step away from the jetty and approach it again to board.") : w("Подойдите к швартовным тумбам на причале.", "Walk up to the mooring bollards to board."), progressText = d.shipments ? w("Готовые заказы ", "Completed orders ") + d.shipments + " · " + w("Оплата ", "Payout ") + (560 + (typeof WharfLogic > "u" ? 0 : WharfLogic.bonus(g))) + w(" монет", " coins") : w("За первый шкаф 750 монет", "First cabinet pays 750 coins"));
    return r.cache = {
      unlocked: !0,
      stage: d.stage,
      needsTable: d.stage === 1 && !d.table,
      side: d.side,
      sailing: d.travel,
      mapleCargo: d.cargo,
      shipments: d.shipments,
      objective,
      detail,
      progressText,
      targetKey,
      target,
      noticeKey: r.noticeKey,
      notice: r.noticeTime > 0 && notices[r.noticeKey] ? notices[r.noticeKey][en2 ? 1 : 0] + (r.noticeKey === "trade" && d.lastCabinetBase ? " · " + (d.lastCabinetBase + (d.lastCabinetLash ? 60 : 0) + d.lastWharfCoins) + w(" мон.", " coins") + (d.lastCabinetLash ? w(" · крепление +60", " · lashing +60") : "") : "") : ""
    }, r.at = g.time, r.en = en2, r.cache;
  }
  function advancePort(g, r, dt) {
    let d = r.d, milestone = !1;
    if (d.work > 0 && (d.work = Math.max(0, d.work - dt), d.work === 0)) {
      d.lastCabinetBase = d.shipments ? 560 : 750, d.lastCabinetLash = d.qualityOrder === !0, d.lastWharfCoins = 0;
      let reward = d.lastCabinetBase + (d.lastCabinetLash ? 60 : 0);
      d.qualityOrder = !1, d.shipments++, g.coins += reward, g.stats.earned += reward, change(r, "trade"), milestone = !0;
    }
    for (let i = 0; i < trees.length; i++) d.trees[i] = Math.max(0, d.trees[i] - dt);
    return milestone;
  }
  function offline(g, seconds) {
    if (!(seconds > 0)) return !1;
    let r = get(g);
    if (!r) return !1;
    let milestone = advancePort(g, r, seconds);
    return r.d.travel && cross(g, r, seconds) || milestone;
  }
  function sailing(g) {
    return live.get(g)?.open === !0 && live.get(g).d.travel;
  }
  function visual(g) {
    return get(g)?.d ?? null;
  }
  function crewRun(g, dt) {
    let r = get(g);
    if (!r || r.d.stage !== 2) return;
    let d = r.d, t = g.estateTransport;
    if (d.shipments) {
      if (t.maplePhase === "return") {
        if (t.mapleLeft = Math.max(0, t.mapleLeft - dt), t.mapleLeft || d.work) return;
        t.mapleCargo === 4 && (d.work = craftTime, d.qualityOrder = !1, t.mapleCargo = 0, change(r)), t.maplePhase = "idle";
        return;
      }
      if (t.maplePhase === "out") {
        if (t.mapleLeft = Math.max(0, t.mapleLeft - dt), t.mapleLeft) return;
        let ready = d.trees.map((v, i) => v === 0 && i !== r.cut ? i : -1).filter((i) => i >= 0);
        ready.length >= 2 && (d.trees[ready[0]] = d.trees[ready[1]] = regrow, t.mapleCargo = 4), t.maplePhase = "return", t.mapleLeft = 18;
        return;
      }
      t.mapleTime = Math.min(240, t.mapleTime + dt), !(t.mapleTime < 240 || d.trees.filter((v) => v === 0).length < 2) && (t.mapleTime = 0, t.mapleCargo = 0, t.maplePhase = "out", t.mapleLeft = 18);
    }
  }
  function startTrip(g, r) {
    let d = r.d;
    return d.travel = !0, d.elapsed = 0, r.cut = -1, r.cutTime = 0, locate(g, pose(d)), change(r, "depart"), !0;
  }
  function castOff(g, side) {
    let r = get(g);
    return !r || r.d.stage !== 2 || r.d.travel || r.d.side !== side || campFerryStation(g) !== side ? !1 : (r.manualDeparture = !0, startTrip(g, r));
  }
  function secureCargo(g, side) {
    let r = get(g);
    return !r || side !== "maple" || campFerryStation(g) !== side || r.d.cargo !== capacity || r.d.lashed ? !1 : (r.d.lashed = !0, change(r), !0);
  }
  function creditWharf(g, extra, number) {
    let r = live.get(g);
    r?.d.shipments === number && r.d.lastCabinetBase && (r.d.lastWharfCoins = Math.max(0, Math.min(300, extra)), change(r));
  }
  return { crewRun, init, save, tick, info, offline, sailing, visual, pose, spots, trees, regrow, costs, tripTime, castOff, secureCargo, creditWharf };
})(), campWharfHelpRate = 240, WharfLogic = /* @__PURE__ */ (() => {
  let spots = { site: { x: -27.8, z: -37.12 } }, costs = [
    { name: ["Грузовой склад", "Freight warehouse"], beams: 12, brackets: 4, coins: 600, shipments: 1, hours: 3 },
    { name: ["Грузовая стрела", "Cargo derrick"], beams: 24, brackets: 8, coins: 1400, shipments: 2, hours: 12 },
    { name: ["Крытый торговый двор", "Covered trading yard"], beams: 36, brackets: 12, coins: 2400, shipments: 3, hours: 24 }
  ], live = /* @__PURE__ */ new WeakMap(), locked = { unlocked: !1, stage: 0, working: !1, fundProgress: 0, workProgress: 0, bonusPerShipment: 0, remainingSec: 0, shipments: 0 }, count = (n, max) => Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0, funded = (d, n) => d.beams === n.beams && d.brackets === n.brackets && d.coins === n.coins;
  function init(g, raw) {
    let s = raw || {}, stage = count(s.stage, costs.length), n = costs[stage], d = {
      stage,
      beams: count(s.beams, n?.beams || 0),
      brackets: count(s.brackets, n?.brackets || 0),
      coins: count(s.coins, n?.coins || 0),
      finishAt: 0,
      settledShipments: count(s.settledShipments, 1e8)
    };
    n && funded(d, n) && (d.finishAt = count(s.finishAt, Number.MAX_SAFE_INTEGER)), live.set(g, { d, active: !1, entered: !1, requireExit: s.requireExit === !0, stand: 0, cool: 0, noticeKey: "", noticeUntil: 0, eventKey: "", cache: null });
  }
  function get(g) {
    live.has(g) || init(g);
    let r = live.get(g);
    if (!r.active && SettlementLogic.chairsDelivered(g) > 0) {
      let shipments = HarborLogic.info(g).shipments;
      shipments >= 1 && (r.active = !0, r.d.settledShipments || (r.d.settledShipments = shipments));
    }
    return r.active ? r : null;
  }
  function save(g) {
    let r = get(g);
    return r ? { ...r.d, requireExit: r.requireExit } : null;
  }
  function bonus(g) {
    return (live.get(g)?.d.stage || 0) * 100;
  }
  function announce(r, key, now) {
    r.noticeKey = r.eventKey = key, r.noticeUntil = now + 3300, r.cache = null;
  }
  function reconcile(g, r, shipments, now) {
    let d = r.d, changed = !1;
    if (d.finishAt && now >= d.finishAt) {
      d.stage++, d.beams = d.brackets = d.coins = d.finishAt = 0;
      let hero = g.world.hero;
      r.requireExit = Math.hypot(hero.x - spots.site.x, hero.z - spots.site.z) < 1.42, announce(r, "wharfBuilt", now), changed = !0;
    }
    if (shipments > d.settledShipments) {
      let extra = (shipments - d.settledShipments) * d.stage * 100;
      d.settledShipments = shipments, extra && (g.coins += extra, g.stats.earned += extra, HarborLogic.creditWharf(g, d.stage * 100, shipments), r.eventKey || announce(r, "wharfTrade", now)), r.cache = null, changed = !0;
    }
    return changed;
  }
  function contribute(g, r, n, now) {
    let d = r.d, moved = estateFund(g, estateSite(g, "wharf", d), 0.28);
    return funded(d, n) ? (d.finishAt = now + n.hours * 36e5, announce(r, "wharfStart", now), !0) : (moved && (r.cache = null), moved);
  }
  function tick(g, dt) {
    let r = get(g);
    if (!r || !Number.isFinite(dt) || dt <= 0) return !1;
    r.eventKey = "";
    let d = r.d, now = meadowNow(), harbor = HarborLogic.info(g), changed = reconcile(g, r, harbor.shipments, now), n = costs[d.stage], hero = g.world.hero;
    return !g.heroLocked() && !harbor.sailing && harbor.side === "valley" && (!g.journeyWalk || g.journeyWalk.riverStop === "wharf") && Math.hypot(hero.x - spots.site.x, hero.z - spots.site.z) < 1.42 ? r.entered ? !d.stage && d.finishAt && r.stand >= 0.48 ? (d.finishAt = Math.max(now, d.finishAt - dt * (campWharfHelpRate - 1) * 1e3), r.cache = null, d.finishAt <= now ? reconcile(g, r, harbor.shipments, now) || changed : (r.helpSave = (r.helpSave || 0) + dt, r.helpSave >= 4 ? (r.helpSave = 0, !0) : changed)) : (r.stand += dt, !n || d.finishAt || r.requireExit || harbor.shipments < n.shipments || (r.cool -= dt, r.stand < 0.48 || r.cool > 0) ? changed : (r.cool = 0.28, contribute(g, r, n, now) || changed)) : (r.entered = !0, r.stand = r.cool = 0, changed) : (r.entered = r.requireExit = !1, r.stand = r.cool = 0, changed);
  }
  function offline(g) {
    let r = get(g);
    return r ? (r.eventKey = "", reconcile(g, r, HarborLogic.info(g).shipments, meadowNow())) : !1;
  }
  function duration(seconds, en2) {
    let mins = Math.ceil(seconds / 60);
    if (!mins) return en2 ? "0 min" : "0 мин";
    let hours = Math.floor(mins / 60), rest = mins % 60;
    return hours ? hours + (en2 ? " h" : " ч") + (rest ? " " + rest + (en2 ? " min" : " мин") : "") : rest + (en2 ? " min" : " мин");
  }
  function info(g) {
    let r = get(g);
    if (!r) return locked;
    let d = r.d, now = meadowNow(), en2 = typeof qa == "function" && qa() === "en", lang = en2 ? 1 : 0, harbor = HarborLogic.info(g), second = Math.floor(now / 1e3);
    if (r.cache && r.cacheEn === en2 && r.cacheSec === second && r.cachePort === harbor && g.time >= r.cacheTime && g.time - r.cacheTime < 0.2) return r.cache;
    let w = (ru2, eng) => en2 ? eng : ru2, title = w("Торговая пристань", "Trading wharf"), n = costs[d.stage], working = !!d.finishAt, remainingSec = working ? Math.max(0, Math.ceil((d.finishAt - now) / 1e3)) : 0, targetKey = "wharf", target = spots.site, detail = "", objective, progressText, notice = "", to2 = (id2, p) => {
      targetKey = id2, target = p;
    }, toOrder = () => {
      to2(harbor.targetKey, harbor.target);
    }, needOrder = n && harbor.shipments < n.shipments;
    if (n) {
      let nextBonus = (d.stage + 1) * 100;
      if (objective = n.name[lang] + w(" · этап ", " · stage ") + (d.stage + 1) + "/3", working) {
        progressText = w("Осталось ", "Remaining ") + duration(remainingSec, en2) + w(" · надбавка после открытия +", " · premium after opening +") + nextBonus, toOrder();
        let next = costs[d.stage + 1];
        detail = w("Строители работают и в ваше отсутствие. ", "Work continues while you are away. ") + (next ? w("Затем откроется следующий проект — ", "The next project is the ") + next.name[lang].toLocaleLowerCase() + ". " : "") + harbor.detail;
      } else {
        progressText = w("Балки ", "Beams ") + d.beams + "/" + n.beams + " · " + w("Скобы ", "Brackets ") + d.brackets + "/" + n.brackets + " · " + w("Монеты ", "Coins ") + d.coins + "/" + n.coins + " · " + w("Заказы ", "Orders ") + Math.min(harbor.shipments, n.shipments) + "/" + n.shipments;
        let stock = RiverLogic.info(g).reserve;
        if (needOrder || harbor.sailing || harbor.side === "maple")
          !needOrder && harbor.side === "maple" && !harbor.sailing ? (to2("landing", HarborLogic.spots.landing), detail = w("Для начала стройки вернитесь к площадке на ближнем берегу.", "Return to the wharf site on the near bank to fund construction.")) : (toOrder(), detail = (needOrder ? w("Для стройки нужен следующий оплаченный заказ. ", "Complete the next maple order to fund this stage. ") : "") + harbor.detail);
        else if (d.beams < n.beams && stock.beams > 0 || d.brackets < n.brackets && stock.brackets > 0 || d.coins < n.coins && g.coins >= 1 || funded(d, n))
          detail = (r.requireExit ? w("Сойдите с настила и вернитесь для нового взноса. Срок ", "Step away and return to fund the new stage. Build time ") : w("Внесите материалы и монеты у настила. Срок ", "Stand at the wharf site to contribute. Build time ")) + n.hours + w(" ч. Постоянная надбавка за заказ +", " h. Permanent premium per order +") + nextBonus + w(" монет.", " coins.");
        else if (d.coins < n.coins && g.coins < 1)
          toOrder(), detail = w("Пополните казну очередным кленовым заказом. ", "Earn the remaining coins with another maple order. ") + harbor.detail;
        else if (d.beams < n.beams && !stock.beams && stock.larch < 1 && stock.boards < 2) {
          let river = RiverLogic.info(g), i = river.treeCooldowns.findIndex((t) => t <= 0);
          to2("grove", RiverLogic.groveTrees[Math.max(0, i)]), detail = w("Заготовьте лиственницу для балок. Готовые детали можно вносить частями.", "Fell larch for beams. The wharf accepts materials in batches.");
        } else d.brackets < n.brackets && !stock.brackets && !stock.ingots ? (to2("depot", RiverLogic.spots.depot), detail = w("Привезите слитки на склад лесопилки или вызовите там подводу. Из слитка кузнец делает две скобы.", "Bring ingots to the river depot or call a supply cart there. The smith makes two brackets per ingot.")) : detail = w("Двор готовит детали. Подойдите к настилу, чтобы внести их в стройку.", "The yard is preparing parts. Stand at the wharf site to fit them.");
      }
    } else
      objective = w("Торговый двор работает", "Trading yard open"), progressText = w("Постоянная надбавка +300 монет · заказов ", "Permanent premium +300 coins · orders ") + harbor.shipments, toOrder(), detail = harbor.detail;
    return r.noticeUntil > now && (r.noticeKey === "wharfStart" ? notice = w("Стройка началась. ", "Construction started. ") + (n ? n.name[lang] : "") : r.noticeKey === "wharfBuilt" ? notice = costs[d.stage - 1].name[lang] + w(" · работы завершены", " · construction complete") : r.noticeKey === "wharfTrade" && (notice = w("Пристань принесла ещё ", "The wharf earned an extra ") + bonus(g) + w(" монет", " coins"))), r.cache = {
      unlocked: !0,
      title,
      objective,
      detail,
      progressText,
      target,
      targetKey,
      stage: d.stage,
      working,
      remainingSec,
      workProgress: working ? Math.max(0, 1 - remainingSec / (n.hours * 3600)) : 0,
      fundProgress: n ? (d.beams / n.beams + d.brackets / n.brackets + d.coins / n.coins) / 3 : 1,
      shipments: harbor.shipments,
      bonusPerShipment: bonus(g),
      notice,
      noticeKey: r.noticeKey,
      eventKey: r.eventKey
    }, r.cacheSec = second, r.cacheEn = en2, r.cachePort = harbor, r.cacheTime = g.time, r.cache;
  }
  return { known: (g) => live.get(g)?.active ? live.get(g).d : null, siteState: (g) => get(g)?.d, init, save, tick, offline, info, bonus, spots, costs };
})(), campTrainCalls = [".-.", "-..", "..-", "-.-", ".--", "--."];
function campTrainCall(trip) {
  return campTrainCalls[(trip - 1) % campTrainCalls.length];
}
function campTelegraphNear(g) {
  let h = g.world.hero;
  return !g.heroLocked() && [RailLogic.spots.head, RailLogic.spots.depot].some((p) => Math.hypot(p.x - h.x, p.z - h.z) < 3.25);
}
function campTelegraphSound(long, success) {
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running") return;
  let key = success ? "telegraph_receipt" : long ? "telegraph_dash" : "telegraph_dot";
  if (!pt.buf.has(key)) {
    let release = success ? 0.31 : long ? 0.23 : 0.087, seconds = release + 0.11, buffer = pt.ctx.createBuffer(1, Math.ceil(22050 * seconds), 22050), out = buffer.getChannelData(0), noise = campNoise(31142), filtered = 0;
    for (let i = 0; i < out.length; i++) {
      let t = i / 22050, n = noise();
      filtered += 0.35 * (n - filtered);
      let strike = (u, f) => u < 0 ? 0 : (0.51 * Math.sin(2 * Math.PI * f * u) + 0.22 * Math.sin(2 * Math.PI * (f * 2.37) * u) + filtered * 0.72) * Math.exp(-81 * u);
      if (success) out[i] = 0.31 * Math.sin(t * 2 * Math.PI * 812) * Math.exp(-8 * t) + 0.22 * Math.sin(t * 2 * Math.PI * 1633) * Math.exp(-14 * t);
      else {
        let buzz = t < release ? 0.1 * Math.sin(2 * Math.PI * 486 * t) * Math.min(1, t / 8e-3, (release - t) / 0.011) : 0;
        out[i] = strike(t, 1142) + strike(t - release, 776) * 0.74 + buzz;
      }
      out[i] *= Math.min(1, (seconds - t) * 80);
    }
    pt.buf.set(key, buffer);
  }
  pt.play(key, { vol: success ? 0.4 : 0.61 });
}
function campVeneerSound(locked) {
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running") return;
  let key = locked ? "veneer_press" : "veneer_leaf";
  if (!pt.buf.has(key)) {
    let sec = locked ? 0.46 : 0.24, b = pt.ctx.createBuffer(1, Math.ceil(22050 * sec), 22050), a = b.getChannelData(0), noise = campNoise(locked ? 11252 : 7742), low = 0, mid = 0;
    for (let i = 0; i < a.length; i++) {
      let t = i / 22050, n = noise();
      low += 0.061 * (n - low), mid += 0.32 * (n - mid);
      let lift = Math.sin(Math.PI * t / sec) ** 1.8, seat = Math.max(0, t - (locked ? 0.19 : 0.139));
      a[i] = ((mid - low) * lift * (locked ? 0.57 : 0.39) + 0.33 * Math.min(1, seat / 25e-4) * Math.exp(-seat * 53) * (low + Math.sin(seat * 2 * Math.PI * 371) + 0.4 * Math.sin(seat * 2 * Math.PI * 517))) * Math.min(1, (sec - t) * 120);
    }
    pt.buf.set(key, b);
  }
  pt.play(key, { vol: locked ? 0.6 : 0.48 });
}
function campGuestExcursionJourney(g, d, w) {
  return !d?.stage || !d.guide || d.parties >= TrailLogic.capacity(d) || d.watchTicket ? null : TrailLogic.watchNear(g) ? { factoryAction: "guestScope218", watchQuote: d.total + 1, label: w("Открыть бинокль", "Open binoculars"), reason: w("Вы у навеса. Сверьте следы и покажите группе зверя.", "You are at the hide. Match the tracks and show the group a deer.") } : { spot: TrailLogic.watchSpot, label: w("К смотровому навесу", "To the observation hide"), reason: w("Проведите группу по следу. У навеса откройте бинокль.", "Guide the group along the tracks. Open the binoculars at the hide.") };
}
var campWatchSites = [["Камыши", "Reeds"], ["Березняк", "Birches"], ["Ельник", "Spruces"]], campWatchAnimals = { stag: ["Олень", "Stag"], hind: ["Олениха", "Hind"], fawn: ["Оленёнок", "Fawn"] };
function campWatchChime() {
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running") return;
  let k = "field-guide-wren";
  if (!pt.buf.has(k)) {
    let b = pt.ctx.createBuffer(1, 11466, 22050), a = b.getChannelData(0);
    for (let [start, len, hz, delta] of [[0.012, 0.105, 1780, 610], [0.164, 0.12, 2200, -680], [0.31, 0.087, 1950, 450]]) {
      let phase = 0;
      for (let i = 0; i < len * 22050; i++) {
        let t = i / 22050, p = t / len;
        phase += (hz + delta * p + 70 * Math.sin(p * Math.PI * 2)) * Math.PI * 2 / 22050, a[Math.floor(start * 22050) + i] = Math.sin(Math.PI * p) ** 1.8 * (0.29 * Math.sin(phase) + 0.045 * Math.sin(phase * 2));
      }
    }
    pt.buf.set(k, b);
  }
  pt.play(k, { vol: 0.46 });
}
var campPhotoKinds = ["stag", "hind", "fawn"], CampFieldCamera = class {
  constructor(g, stage, forest, hud, save) {
    Object.assign(this, { g, stage, forest, hud, save }), this.camera = new ai(48, 1.5, 0.075, 48), this.position = new T(), this.aim = new T(), this.offset = new T(), this.vertex = new T(), this.photoRay = { ray: new Jo(), near: 0.07, far: 14 }, this.sunOriginal = new T(), this.groundOriginal = new lt(), this.bufferSize = new te(), this.viewport = new Zt(), this.lastDraw = 0, stage.fieldCamera34 = this, hud.openCampPhoto = (kind) => this.open(kind);
  }
  open(kind) {
    let g = this.g, w = estateWords;
    if (g.campJournal?.stamped < 10 || !TrailLogic.watchNear(g)) return !1;
    typeof campPhotoLandscape == "function" && campPhotoLandscape(this.stage, this.camera), this.wrap = this.hud.mountSheet("camp-photo", '<i class="camp-photo-emblem" aria-hidden="true"></i>', w("Фотокамера", "Field camera"), `
      <div class="fc-finder" data-fc-finder tabindex="0" role="group" aria-label="${w("Видоискатель. Сдвигайте кадр пальцем или стрелками.", "Viewfinder. Drag or use the arrow keys to frame a shot.")}">
        <canvas width="648" height="432" aria-hidden="true"></canvas>
        <div class="fc-optics" aria-hidden="true"><i></i><b></b><span></span><em></em></div>
        <div class="fc-meter"><b></b><span></span></div><button type="button" data-fc-aperture class="fc-aperture"></button>
      </div>
      <div class="fc-species" role="group" aria-label="${w("Выбрать животное", "Choose an animal")}">${campPhotoKinds.map((k, i) => '<button type="button" data-fc-kind="' + k + '"><i aria-hidden="true"></i><span>' + w(...campWatchAnimals[k]) + "</span></button>").join("")}</div>
      <p class="fc-hint" role="status"></p>
      <div class="fc-tools"><div class="fc-zoom"><button type="button" data-fc-zoom="-1" aria-label="${w("Отдалить", "Zoom out")}">−</button><output></output><button type="button" data-fc-zoom="1" aria-label="${w("Приблизить", "Zoom in")}">+</button></div>
      <button type="button" class="fc-shutter" data-fc-shutter aria-label="${w("Сделать снимок", "Take photograph")}"><i aria-hidden="true"></i>${w("Снять", "Shoot")}</button>
      <button type="button" class="fc-album" data-fc-album>${w("Альбом", "Album")}</button></div>`, "fc-sheet"), this.el = this.wrap.querySelector(".fc-sheet"), this.el.style.setProperty("--fc-deer-art", campJournalArtUrl("trail-observation-deer")), this.finder = this.el.querySelector(".fc-finder"), this.canvas = this.el.querySelector("canvas"), this.ctx = this.canvas.getContext("2d", { alpha: !1 }), this.label = this.el.querySelector(".fc-hint"), this.meter = this.el.querySelector(".fc-meter"), this.zoom = 1, this.target = -1, this.composition = null, this.held = null, this.noteUntil = 0, this.lastHint = "", this.nextMeter = 0, this.lastDraw = 0;
    for (let b of this.el.querySelectorAll("[data-fc-kind]")) b.onclick = () => this.select(campPhotoKinds.indexOf(b.dataset.fcKind));
    for (let b of this.el.querySelectorAll("[data-fc-zoom]")) b.onclick = () => this.setZoom(this.zoom + Number(b.dataset.fcZoom) * 0.25);
    return this.apertureButton = this.el.querySelector("[data-fc-aperture]"), this.apertureButton.onclick = (e) => {
      e.stopPropagation(), this.aperture = (this.aperture + 1) % 3, this.offset.set(0, 0, 0), this.recenter = !0, this.nextMeter = 0, this.noteUntil = 0, this.apertureLabel();
    }, this.el.querySelector("[data-fc-shutter]").onclick = () => this.capture(), this.albumButton(), this.el.querySelector("[data-fc-album]").onclick = () => this.hud.openCampPhotoBook?.(), this.finder.onpointerdown = (e) => {
      e.target.closest("button") || this.held || e.button !== 0 || (e.preventDefault(), this.finder.focus({ preventScroll: !0 }), this.held = { id: e.pointerId, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY }, this.finder.setPointerCapture(e.pointerId));
    }, this.finder.onpointermove = (e) => {
      let d = this.held;
      if (!d || d.id !== e.pointerId) return;
      let bounds = this.finder.getBoundingClientRect();
      this.pan((d.x - e.clientX) / bounds.width, (d.y - e.clientY) / bounds.height), d.x = e.clientX, d.y = e.clientY;
    }, this.finder.onpointerup = (e) => {
      let d = this.held;
      if (!(!d || d.id !== e.pointerId)) {
        if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 5) {
          let b = this.finder.getBoundingClientRect();
          this.pan((e.clientX - b.left) / b.width - 0.5, (e.clientY - b.top) / b.height - 0.5);
        }
        this.held = null;
      }
    }, this.finder.onpointercancel = this.finder.onlostpointercapture = () => {
      this.held = null;
    }, this.finder.onkeydown = (e) => {
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key) ? (e.preventDefault(), e.stopPropagation(), this.pan(e.key === "ArrowLeft" ? -0.06 : e.key === "ArrowRight" ? 0.06 : 0, e.key === "ArrowUp" ? -0.06 : e.key === "ArrowDown" ? 0.06 : 0)) : e.key === " " || e.key === "Enter" ? (e.preventDefault(), this.capture()) : (e.key === "+" || e.key === "=" || e.key === "-") && (e.preventDefault(), this.setZoom(this.zoom + (e.key === "-" ? -0.25 : 0.25)));
    }, this.select(Math.max(0, campPhotoKinds.indexOf(kind))), this.setZoom(1), this.finder.focus({ preventScroll: !0 }), !0;
  }
  select(index) {
    this.aperture = [1, 2, 0][index], this.apertureLabel(), this.target = index, this.offset.set(0, 0, 0), this.recenter = !0, this.composition = null, this.nextMeter = 0, this.noteUntil = 0;
    for (let b of this.el.querySelectorAll("[data-fc-kind]")) b.setAttribute("aria-pressed", String(b.dataset.fcKind === campPhotoKinds[index]));
    this.meter.firstElementChild.textContent = estateWords(...campWatchAnimals[campPhotoKinds[index]]);
  }
  apertureLabel() {
    this.apertureButton.textContent = estateWords("Окно ", "Window ") + (this.aperture + 1) + "/3 ↔", this.apertureButton.setAttribute("aria-label", estateWords("Сменить окно наблюдения", "Switch viewing window"));
  }
  albumButton() {
    if (typeof campPhotoCount != "function") return;
    let count = campPhotoCount(this.g), w = estateWords;
    this.el.querySelector("[data-fc-album]").textContent = count === 3 && !this.g.campJournal.photoBook?.awarded ? w("Забрать знак", "Claim badge") : w("Альбом ", "Album ") + count + "/3";
  }
  setZoom(value) {
    this.zoom = Math.max(0.75, Math.min(2, Math.round(value * 4) / 4)), this.nextMeter = 0, this.el.querySelector("output").textContent = this.zoom.toLocaleString(qa() === "ru" ? "ru-RU" : "en-US") + "×", this.el.querySelector('[data-fc-zoom="-1"]').disabled = this.zoom <= 0.75, this.el.querySelector('[data-fc-zoom="1"]').disabled = this.zoom >= 2;
  }
  pan(x, y) {
    let fov = 2 * Math.tan(this.camera.fov * Math.PI / 360) * this.position.distanceTo(this.aim);
    this.offset.x = Math.max(-2.4, Math.min(2.4, this.offset.x + x * fov * 1.5)), this.offset.y = Math.max(-1.45, Math.min(1.45, this.offset.y - y * fov)), this.nextMeter = 0, this.noteUntil = 0;
  }
  bounds(a) {
    let node = a.node, cam = this.camera, v = this.vertex;
    a.photoSamples || (a.photoSamples = [], node.traverseVisible((m) => {
      if (!m.isMesh || !m.geometry.attributes.position) return;
      let n = m.geometry.attributes.position.count, step = Math.max(1, Math.floor(n / 47)), ids = [];
      for (let i = 0; i < n; i += step) ids.push(i);
      a.photoSamples.push([m, ids]);
    }));
    let x02 = 2, x12 = -2, y02 = 2, y12 = -2;
    for (let [m, ids] of a.photoSamples) {
      m.skeleton?.update();
      for (let i of ids)
        m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld).project(cam), x02 = Math.min(x02, v.x), x12 = Math.max(x12, v.x), y02 = Math.min(y02, v.y), y12 = Math.max(y12, v.y);
    }
    return { x: (x02 + x12) / 2, y: (y02 + y12) / 2, w: x12 - x02, h: y12 - y02, x0: x02, x1: x12, y0: y02, y1: y12 };
  }
  analyze(view) {
    let a = view.herd[this.target], p = a.node.position, b = this.bounds(a), dist = Math.hypot(b.x, b.y * 0.85), complete = b.x0 >= -0.96 && b.x1 <= 0.96 && b.y0 >= -0.96 && b.y1 <= 0.96, facing = a.node.rotation.y, dx2 = this.position.x - p.x, dz = this.position.z - p.z, face = (dx2 * Math.sin(facing) + dz * Math.cos(facing)) / (Math.hypot(dx2, dz) || 1), framed = b.w > 0.13 && b.h > 0.24 && Math.abs(b.x) < 0.8 && Math.abs(b.y) < 0.76 && b.h < 2.8, score = framed ? !complete || dist > 0.43 ? 1 : b.h >= 0.67 && dist < 0.3 && face > -0.64 ? 3 : 2 : 0, viewable = framed ? this.visibility(view, a, b) : 0;
    return { score: viewable < 0.36 ? 0 : viewable < 0.7 ? Math.min(score, 1) : score, framed, complete, face, b, viewable };
  }
  visibility(view, subject, box) {
    let sample = [[-0.24, 0.07], [0, 0.05], [0.23, 0.07], [-0.26, -0.12], [0, -0.1], [0.24, -0.12], [0.17, 0.25], [-0.17, 0.25]], targetMeshes = subject.photoSamples.map((row) => row[0]), others = [];
    for (let animal of view.herd)
      animal === subject || !animal.node.visible || animal.node.traverseVisible((m) => {
        m.isMesh && others.push(m);
      });
    let ray = this.photoRay, hits = [];
    ray.ray.origin.copy(this.position);
    let seen = 0, solid = 0;
    for (let [sx2, sy] of sample) {
      this.vertex.set(box.x + sx2 * box.w, box.y + sy * box.h, 0.2).unproject(this.camera), ray.ray.direction.copy(this.vertex).sub(this.position).normalize(), hits.length = 0, ray.far = 14;
      for (let m of targetMeshes) m.raycast(ray, hits);
      if (hits.length) {
        ray.far = Math.min(...hits.map((h) => h.distance)) - 0.015, solid++, hits.length = 0;
        for (let m of others)
          if (m.raycast(ray, hits), hits.length) break;
        hits.length || seen++;
      }
    }
    return solid ? seen / solid : 0;
  }
  prepare(view) {
    if (!view?.herd?.[this.target]?.node.visible) return !1;
    let a = view.herd[this.target], locations = [[-134.22, 1.73, -31.88], [-134.82, 1.73, -32.48], [-135.24, 1.7, -34.07]];
    this.position.fromArray(locations[this.aperture]), this.camera.position.copy(this.position), this.recenter && (this.aim.copy(a.node.position), this.aim.y += 0.91 * a.scale, this.recenter = !1);
    let dz = this.aim.z - this.position.z, dx2 = this.aim.x - this.position.x, len = Math.hypot(dx2, dz) || 1;
    return this.camera.fov = (this.target === 2 ? 35 : 48) / this.zoom, this.camera.updateProjectionMatrix(), this.camera.lookAt(this.aim.x - dz / len * this.offset.x, this.aim.y + this.offset.y, this.aim.z + dx2 / len * this.offset.x), this.camera.updateMatrixWorld(), view.root.updateWorldMatrix(!0, !0), !0;
  }
  render(force = !1) {
    if (this.hud.sheetKind !== "camp-photo" || !this.wrap?.isConnected)
      return this.wrap && (this.canvas.width = this.canvas.height = 1, this.wrap = this.el = this.finder = this.canvas = this.ctx = this.label = this.meter = this.apertureButton = null, this.held = null), !1;
    if (!TrailLogic.watchNear(this.g))
      return this.hud.closeSheet(), !1;
    let now = performance.now();
    if (!force && now - this.lastDraw < 48) return !0;
    let r = this.stage.renderer, world = this.stage.scene, view = this.forest.wildlife;
    if (!this.prepare(view))
      return this.label.textContent = estateWords("Настраиваем объектив…", "Setting up the lens…"), !1;
    this.lastDraw = now;
    let size = r.getDrawingBufferSize(this.bufferSize), ratio = r.getPixelRatio(), width = Math.max(3, Math.min(864, size.x, Math.floor(size.y * 1.5))), height = Math.floor(width / 1.5), oldForester = campForesterInView.value.w, hide = view.parts.watch_hide, hideWasVisible = hide.visible, sun = this.stage.sun, hemi = this.stage.hemi, originalPower = hemi.intensity;
    this.groundOriginal.copy(hemi.groundColor), this.sunOriginal.copy(sun.position), hemi.intensity = originalPower * 1.8, hemi.groundColor.set("#d7c6a3"), sun.position.copy(sun.target.position).addScaledVector(this.vertex.set(-0.62, 0.84, -0.28).normalize(), 30);
    let oldView = r.getViewport(this.viewport);
    campForesterInView.value.w = 0, hide.visible = !1;
    try {
      r.setViewport(0, 0, width / ratio, height / ratio), r.render(world, this.camera), this.ctx.drawImage(r.domElement, 0, size.y - height, width, height, 0, 0, this.canvas.width, this.canvas.height);
    } finally {
      r.setViewport(oldView), campForesterInView.value.w = oldForester, hide.visible = hideWasVisible, sun.position.copy(this.sunOriginal), hemi.groundColor.copy(this.groundOriginal), hemi.intensity = originalPower;
    }
    return (now >= this.nextMeter || force) && (this.nextMeter = now + 260, this.composition = this.analyze(view), this.showReading(now)), !0;
  }
  showReading(now) {
    let c = this.composition, w = estateWords;
    if (this.el.dataset.quality = c.score, this.meter.lastElementChild.textContent = "★".repeat(c.score) + "☆".repeat(3 - c.score), now < this.noteUntil) return;
    let tip = c.framed ? c.viewable < 0.7 ? w("Зверя заслонили. Смените окно или подождите.", "Another deer is in the way. Switch windows or wait.") : c.complete ? c.b.h < 0.67 ? w("Приблизьте, чтобы разглядеть животное.", "Zoom in to show more detail.") : Math.hypot(c.b.x, c.b.y * 0.85) > 0.3 ? w("Коснитесь животного, чтобы выровнять кадр.", "Tap the animal to centre the frame.") : c.face <= -0.64 ? w("Дождитесь, пока животное повернётся.", "Wait for the animal to turn.") : w("Весь силуэт в кадре. Можно снимать.", "The whole silhouette is in frame. Take the shot.") : w("Отдалите, чтобы животное целиком вошло в кадр.", "Zoom out to fit the whole animal.") : w("Наведите рамку на животное.", "Bring the animal into the frame.");
    this.label.textContent !== tip && (this.label.textContent = tip);
  }
  capture() {
    if (this.hud.sheetKind !== "camp-photo" || !this.render(!0)) return;
    let c = this.composition, w = estateWords;
    if (!c?.score) return;
    let small = document.createElement("canvas");
    small.width = 432, small.height = 288, small.getContext("2d").drawImage(this.canvas, 0, 0, 432, 288);
    let image = small.toDataURL("image/jpeg", 0.8);
    image.length > 58e3 && (image = small.toDataURL("image/jpeg", 0.63));
    let kind = campPhotoKinds[this.target], stored = typeof campPhotoRecord == "function" && campPhotoRecord(this.g, { kind, image, score: c.score });
    stored && (this.save(), this.albumButton()), this.noteUntil = performance.now() + 2600, this.label.textContent = stored ? w("Снимок добавлен в альбом", "Photograph added to your album") + " · " + "★".repeat(c.score) : w("В альбоме уже есть более удачный кадр.", "The album already holds a stronger shot."), this.finder.classList.remove("fc-taken"), this.finder.offsetWidth, this.finder.classList.add("fc-taken"), campPhotoClick();
  }
};
function campPhotoClick() {
  if (!pt.sound || !pt.ctx || pt.ctx.state !== "running") return;
  let key = "camp-diaphragm";
  if (!pt.buf.has(key)) {
    let buf = pt.ctx.createBuffer(1, Math.ceil(2866.5), 22050), out = buf.getChannelData(0), rand = 57;
    for (let i = 0; i < out.length; i++) {
      let t = i / 22050;
      rand = rand * 16807 % 2147483647;
      let click = Math.exp(-t * 240) + (t > 0.051 ? 0.55 * Math.exp(-(t - 0.051) * 155) : 0);
      out[i] = click * (0.34 * (rand / 1073741824 - 1) + 0.23 * Math.sin(t * 6100));
    }
    pt.buf.set(key, buf);
  }
  pt.play(key, { vol: 0.52 });
}
function campPhotoFawn(actor) {
  let origin = { value: new Zt() }, turn = { value: new te(1, 0) }, materials = /* @__PURE__ */ new Map();
  return actor.model.traverse((m) => {
    if (!m.isMesh || !m.isSkinnedMesh || !m.material) return;
    let previous = m.material;
    if (!materials.has(previous)) {
      let fur = previous.clone(), original = previous.onBeforeCompile;
      fur.onBeforeCompile = function(s, r) {
        original.call(this, s, r), s.uniforms.fcFawnOrigin = origin, s.uniforms.fcFawnTurn = turn, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 fcPelt;`).replace("#include <project_vertex>", `#include <project_vertex>
fcPelt=(modelMatrix*vec4(transformed,1.)).xyz;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 fcPelt;uniform vec4 fcFawnOrigin;uniform vec2 fcFawnTurn;`), s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
          vec3 q=(fcPelt-fcFawnOrigin.xyz)/max(.01,fcFawnOrigin.w);
          vec2 flank=vec2(q.x*fcFawnTurn.x-q.z*fcFawnTurn.y,q.x*fcFawnTurn.y+q.z*fcFawnTurn.x);
          float belt=smoothstep(.095,.16,abs(flank.x))*smoothstep(.73,.87,q.y)*(1.-smoothstep(1.17,1.32,q.y))*smoothstep(-.70,-.52,flank.y)*(1.-smoothstep(.21,.44,flank.y));
          vec2 cell=vec2(flank.y*6.8,(q.y+.045*sin(flank.y*5.))*10.3);
          cell.x+=mod(floor(cell.y),2.)*.45;
          float spot=1.-smoothstep(.17,.29,length((fract(cell)-.5)*vec2(.85,1.12)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.70,.43),spot*belt*.89);`);
      }, fur.customProgramCacheKey = () => previous.customProgramCacheKey() + "-trail-fawn-dapples", materials.set(previous, fur);
    }
    m.material = materials.get(previous);
  }), { origin, turn };
}
var CampTrailScope = class {
  constructor(g, hud, parent, save, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.blocked = blocked, this.next = 0;
    let b = document.createElement("button");
    b.type = "button", b.hidden = !0, b.dataset.watchOpen = "", b.className = "cj-worksite sc-local", b.innerHTML = '<i class="sc-icon" aria-hidden="true"></i><b></b>', parent.appendChild(b), this.local = b, b.onclick = () => this.open(), hud.openCampTrailScope218 = () => this.open();
  }
  open() {
    let g = this.g, d = TrailLogic.get(g);
    if (!d?.stage || !TrailLogic.watchNear(g)) return;
    let w = estateWords;
    this.place = -1, this.group = d.total + 1, this.failed = "", this.reveal = 0, this.last = "", this.el = this.hud.mountSheet(
      "trail-scope",
      '<i class="sc-icon" aria-hidden="true"></i>',
      w("Смотровой навес", "Observation hide"),
      '<div class="sc-head"><b></b><span></span></div><div class="sc-window"><canvas width="720" height="330" aria-hidden="true"></canvas><div class="sc-places">' + campWatchSites.map((s, i) => '<button data-watch-place="' + i + '" type="button"><span></span></button>').join("") + '</div></div><div class="sc-field"><span class="sc-track" aria-hidden="true"></span><div><b></b><p role="status" aria-live="polite"></p></div></div><div class="sc-ids">' + Object.keys(campWatchAnimals).map((s) => '<button type="button" data-watch-id="' + s + '"></button>').join("") + '</div><button type="button" data-watch-back></button>',
      "sc-sheet"
    );
    let q = (s) => this.el.querySelector(s);
    if (g.campJournal?.stamped >= 10) {
      let camera = document.createElement("button");
      camera.type = "button", camera.className = "fc-enter", camera.dataset.photoOpen = "", camera.innerHTML = '<i class="camp-photo-emblem" aria-hidden="true"></i><span></span>', camera.querySelector("span").textContent = w("Фотокамера", "Field camera"), q("[data-watch-back]").after(camera), camera.onclick = () => this.hud.openCampPhoto();
    }
    this.board = q("canvas");
    for (let b of this.el.querySelectorAll("[data-watch-place]"))
      b.querySelector("span").textContent = w(...campWatchSites[+b.dataset.watchPlace]), b.onclick = () => {
        if (!this.canPlay(d) || this.group !== d.total + 1) return;
        this.place = +b.dataset.watchPlace, this.failed = "", this.reveal = performance.now(), this.paint(this.reveal), (this.place === TrailLogic.watchPlace(d) ? q("[data-watch-id]") : q("[data-watch-back]")).focus({ preventScroll: !0 }), this.animateZoom();
      };
    for (let b of this.el.querySelectorAll("[data-watch-id]")) {
      let id2 = b.dataset.watchId;
      b.textContent = w(...campWatchAnimals[id2]), b.onclick = () => {
        this.group !== d.total + 1 || !this.canPlay(d) || (TrailLogic.sight(g, this.group, this.place, id2) ? (this.save(), this.failed = "", campWatchChime(), this.paint(performance.now()), q("[data-watch-back]").focus({ preventScroll: !0 })) : (this.failed = id2, this.paint(performance.now())));
      };
    }
    q("[data-watch-back]").onclick = () => {
      if (d.watchTicket || !this.canPlay(d) || d.total >= this.group) {
        this.hud.closeSheet();
        return;
      }
      let old = this.place;
      this.place = -1, this.failed = "", this.paint(performance.now()), q('[data-watch-place="' + Math.max(0, old) + '"]').focus({ preventScroll: !0 });
    }, this.el.onkeydown = (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      let b = e.target.closest("button"), parent = b?.parentElement;
      if (!parent?.matches(".sc-places,.sc-ids")) return;
      let items = [...parent.children];
      items[(items.indexOf(b) + (e.key === "ArrowLeft" ? 2 : 1)) % 3].focus({ preventScroll: !0 }), e.preventDefault(), e.stopPropagation();
    }, this.art || (this.art = ["trail-observation-land", "trail-observation-deer"].map((id2) => {
      let im2 = new Image();
      return im2.onload = () => {
        this.hud.sheetKind === "trail-scope" && this.paint(performance.now());
      }, im2.src = campSceneArt(id2), im2;
    })), d.watchTicket && (this.place = TrailLogic.watchPlace(d)), this.paint(performance.now());
  }
  canPlay(d) {
    return !!d.stage && d.guide && d.parties < TrailLogic.capacity(d) && !d.watchTicket;
  }
  animateZoom() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start = this.reveal, frame = (now) => {
      this.hud.sheetKind !== "trail-scope" || this.reveal !== start || this.place < 0 || (this.draw(now), now - start < 310 && requestAnimationFrame(frame));
    };
    requestAnimationFrame(frame);
  }
  draw(now) {
    let land = this.art?.[0], animal = this.art?.[1];
    if (!land?.naturalWidth || !animal?.naturalWidth || !this.board.isConnected) return;
    let c = this.board.getContext("2d"), W = 720, H = 330, d = TrailLogic.get(this.g), reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, t = reduced ? 1.3 : now / 1e3, closed = d.total >= this.group, logged = closed && d.watchLog?.group === this.group, kind = logged ? d.watchLog.kind : d.watchTicket ? d.watchKind : TrailLogic.watchSubject(d), which = logged ? this.place : TrailLogic.watchPlace(d), row = ["stag", "hind", "fawn"].indexOf(kind), current = this.place;
    d.watchTicket && current < 0 && (current = which), c.clearRect(0, 0, W, H);
    function scene(place, bx2, bw, detail, ratio) {
      c.save(), c.beginPath(), c.rect(bx2, 0, bw, H), c.clip();
      let sw = detail ? 600 - (1 - ratio) * 165 : Math.min(600, 310 * bw / H), sh2 = detail ? Math.min(310, sw * H / bw) : 310, sx2 = (600 - sw) / 2, sy = (310 - sh2) / 2 + place * 310;
      if (c.drawImage(land, sx2, sy, sw, sh2, bx2, 0, bw, H), detail && (place === which || logged)) {
        let sf2 = bw / sw, scale = kind === "fawn" ? 0.69 : 0.84, dw = 300 * scale * sf2, dh2 = 240 * scale * sf2, xx2 = bx2 + bw * 0.515 - dw * 0.48, foot = (226 - (sy - place * 310)) * H / sh2, yy = foot - dh2 * 0.92;
        c.save(), c.globalAlpha = 0.22, c.fillStyle = "#555e46", c.beginPath(), c.ellipse(xx2 + dw * 0.43, foot - 3, dw * 0.28, 5.1 * sf2, 0, 0, Math.PI * 2), c.fill(), c.restore();
        let frame = reduced ? 0 : [0, 0, 0, 1, 1, 2, 3, 0, 0, 0, 0, 0][Math.floor(t * 2.4) % 12];
        c.drawImage(animal, frame * 300, row * 240, 300, 240, xx2, yy, dw, dh2);
      }
      if (detail) {
        if (!reduced)
          for (let i = 0; i < 12; i++) {
            let x = bx2 + ((i * 0.173 * W + Math.sin(t * 0.51 + i) * 12) % bw + bw) % bw, y = H * (0.26 + 0.48 * (i * 0.31 % 1)) + Math.sin(t * 0.65 + i) * 6;
            c.fillStyle = "rgba(255,237,166," + (0.12 + 0.15 * (0.5 + 0.5 * Math.sin(t + i))) + ")", c.beginPath(), c.arc(x, y, 1.5 + i % 2, 0, Math.PI * 2), c.fill();
          }
        let vignette = c.createRadialGradient(W * 0.5, H * 0.49, H * 0.31, W * 0.5, H * 0.49, W * 0.59);
        vignette.addColorStop(0, "rgba(28,51,46,0)"), vignette.addColorStop(0.71, "rgba(28,51,46,.09)"), vignette.addColorStop(1, "rgba(21,38,33,.68)"), c.fillStyle = vignette, c.fillRect(0, 0, W, H), c.strokeStyle = "rgba(250,233,180,.74)", c.lineWidth = 2;
        for (let [x, s] of [[0.25, 1], [0.75, -1]])
          c.beginPath(), c.moveTo(W * x, H * 0.52), c.lineTo(W * x + s * 27, H * 0.52), c.moveTo(W * x, H * 0.52 - 5), c.lineTo(W * x, H * 0.52 + 5), c.stroke();
      }
      c.restore();
    }
    if (current < 0)
      for (let i = 0; i < 3; i++)
        scene(i, i * W / 3, W / 3, !1, 1), i && (c.fillStyle = "#66583e", c.fillRect(i * W / 3 - 2, 0, 4, H));
    else {
      let p = reduced ? 1 : Math.min(1, Math.max(0, (now - this.reveal) / 290)), ease = p * p * (3 - 2 * p);
      scene(current, 0, W, !0, ease);
    }
  }
  paint(now) {
    if (!this.el || this.hud.sheetKind !== "trail-scope") return;
    let d = TrailLogic.get(this.g), w = estateWords, q = (s) => this.el.querySelector(s);
    if (!d?.stage || !TrailLogic.watchNear(this.g)) {
      this.hud.closeSheet();
      return;
    }
    let logged = d.watchLog?.group === this.group, finished = d.total >= this.group, won = d.watchTicket === this.group, full = d.parties >= TrailLogic.capacity(d), playing = this.canPlay(d) && !finished, kind = logged ? d.watchLog.kind : won ? d.watchKind : TrailLogic.watchSubject(d), which = TrailLogic.watchPlace(d), seen = this.place >= 0 && this.place === which, wait = Math.ceil(TrailLogic.watchLeft(d) / 1e3), bonus = logged ? d.watchLog.bonus : TrailLogic.watchBonus(d), key = [qa(), this.group, this.place, this.failed, kind, won, logged, finished, full, playing, won ? wait : 0, bonus, which].join("/");
    if (this.last !== key) {
      this.last = key, q(".sc-head b").textContent = won || logged ? w(...campWatchAnimals[kind]) : w("Полевая книжка", "Field notebook"), q(".sc-head span").textContent = w("Группа ", "Party ") + this.group;
      let title, body, clues = [w("Влажные отпечатки копыт ведут к воде.", "Wet hoofprints lead down to the water."), w("На белой коре виден свежий след от зубов.", "Fresh tooth marks score a white trunk."), w("Копыта примяли ковёр из хвои возле валуна.", "Hooves have pressed pine needles beside a boulder.")], marks = { stag: w("Над головой ветвистые рога.", "Branching antlers rise above its head."), hind: w("Высокая стройная фигура. Шерсть ровная, без пятен, голова без рогов.", "Tall and slender, with a plain coat and no antlers."), fawn: w("Небольшое животное. На спине светлые пятнышки.", "A small animal with pale spots along its back.") };
      won ? (title = w("Гости увидели зверя", "Your guests spotted the deer"), body = w("Возвращение через ", "Back in ") + wait + w(" с. Доплата в кассу навеса за эту группу — ", "s. This group’s bonus at the ticket desk is ") + bonus + ".") : finished ? (title = logged ? w("Прогулка завершена", "Walk completed") : w("Группа вернулась", "The group is back"), body = logged ? w("В кассу поступила плата за прогулку и доплата ", "Fare received at the desk, plus a sighting bonus of ") + bonus + w(" монет.", " coins.") : w("Плату можно забрать за столом у навеса.", "Collect the fare at the desk by the hide.")) : full || !d.guide ? (title = full ? w("Касса заполнена", "Ticket desk full") : w("Нужен проводник", "Guide needed"), body = full ? w("Подойдите к кассе у навеса, чтобы принять следующую группу.", "Collect the fares at the desk to welcome the next group.") : w("Назначьте егеря проводником в книге земель.", "Assign the ranger as a guide in the estate ledger.")) : this.place < 0 ? (title = w("Куда направить бинокль?", "Where do the tracks lead?"), body = clues[which]) : seen ? (title = this.failed ? w("Присмотритесь ещё раз", "Take another look") : w("Кого видит группа?", "What can the group see?"), body = marks[kind]) : (title = w("Здесь тихо", "All quiet here"), body = clues[which]), q(".sc-field b").textContent = title, q(".sc-field p").textContent = body, q(".sc-places").hidden = !playing || this.place >= 0, q(".sc-ids").hidden = !playing || !seen;
      let back = q("[data-watch-back]");
      back.hidden = playing && this.place < 0, back.textContent = won || finished || !playing ? w("Вернуться на тропу", "Back to the trail") : w("Осмотреть другую поляну", "Scan another clearing"), this.el.dataset.located = won || logged ? "yes" : "no";
    }
    this.draw(now);
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 155, this.hud.sheetKind === "trail-scope" && this.paint(now);
    let h = this.g.world.hero, enabled = h.x < -131 && h.x > -138 && TrailLogic.watchNear(this.g) && TrailLogic.get(this.g)?.stage;
    if (this.local.hidden = !enabled || this.blocked(), !this.local.hidden) {
      let s = estateWords("Бинокль", "Binoculars");
      this.local.lastChild.textContent !== s && (this.local.lastChild.textContent = s);
      let root = this.local.closest("#ui"), compass = root?.querySelector(".estate-compass"), bottom = compass && !compass.hidden && root ? Math.ceil(root.getBoundingClientRect().bottom - compass.getBoundingClientRect().top + 8) : 22;
      this.aboveMap !== bottom && (this.aboveMap = bottom, this.local.style.setProperty("--sc-above-map", bottom + "px"));
    }
  }
}, CampMarquetry = class {
  constructor(g, hud, parent, save, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.blocked = blocked, this.next = 0;
    let b = document.createElement("button");
    b.className = "cj-worksite vr-local", b.type = "button", b.hidden = !0, b.dataset.veneerOpen = "", b.innerHTML = '<i aria-hidden="true"></i><b></b>', parent.appendChild(b), this.local = b, b.onclick = () => this.open();
  }
  open() {
    let g = this.g, d = FactoryLogic.visual(g);
    if (!d?.stage || !FactoryLogic.veneerNear(g)) return;
    let w = estateWords;
    this.el = this.hud.mountSheet(
      "marquetry",
      '<i class="vr-emblem" aria-hidden="true"></i>',
      w("Отделка шпоном", "Veneer bench"),
      '<div class="vr-note"><h3></h3><span></span></div><div class="vr-board"><canvas width="680" height="274"></canvas><button data-leaf="left" type="button"></button><button data-leaf="right" type="button"></button></div><div class="vr-under"><div class="vr-sample"><canvas width="92" height="60"></canvas></div><div><b></b><p></p></div></div><div class="vr-offers"><button type="button" data-veneer-market="local"><small></small><b></b><span></span></button><button type="button" data-veneer-market="export"><small></small><b></b><span></span></button></div><div class="vr-receipt" role="status" aria-live="polite"></div><button data-veneer-press type="button"></button><button data-veneer-release type="button"></button>',
      "vr-sheet"
    );
    let q = (s) => this.el.querySelector(s);
    this.lastDraw = "", this.layout = "", this.board = q(".vr-board canvas"), this.swatch = q(".vr-sample canvas");
    for (let b of this.el.querySelectorAll("[data-veneer-market]"))
      b.onclick = () => {
        FactoryLogic.veneerSelect(g, b.dataset.veneerMarket) ? (this.save(), this.paint(), q("[data-leaf=left]").focus({ preventScroll: !0 })) : this.paint();
      };
    let act = (action) => {
      let previous = d.veneerOrder?.market;
      if (!FactoryLogic.veneerMove(g, action)) {
        this.paint();
        return;
      }
      this.save(), action !== "release" && campVeneerSound(action === "press"), this.paint(), (action === "left" || action === "right") && this.turn(action), action === "press" ? q(".vr-receipt").focus?.({ preventScroll: !0 }) : action === "release" && q("[data-veneer-market=" + previous + "]")?.focus({ preventScroll: !0 });
    };
    for (let b of this.el.querySelectorAll("[data-leaf]")) b.onclick = () => act(b.dataset.leaf);
    if (q("[data-veneer-press]").onclick = () => act("press"), q("[data-veneer-release]").onclick = () => act("release"), this.paint(), !this.image) {
      let im2 = new Image();
      this.image = im2, im2.onload = () => {
        this.lastDraw = "", this.hud.sheetKind === "marquetry" && this.paint();
      }, im2.src = campSceneArt("bookmatch-press");
    }
  }
  draw(market, left, right) {
    let im2 = this.image;
    if (!im2?.complete || !im2.naturalWidth) return;
    let key = [market, left, right].join("/");
    if (this.lastDraw === key) return;
    this.lastDraw = key;
    let q = this.board.getContext("2d"), v = this.swatch.getContext("2d"), offset = market === "export" ? 548 : 0;
    q.drawImage(im2, 0, offset + (left ? 274 : 0), 340, 274, 0, 0, 340, 274), q.drawImage(im2, 340, offset + (right ? 274 : 0), 340, 274, 340, 0, 340, 274), v.drawImage(im2, 175, offset + 274 + 29, 328, 216, 0, 0, 92, 60);
  }
  turn(edge) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !this.image?.naturalWidth) return;
    let d = FactoryLogic.visual(this.g), t = d?.veneerOrder;
    if (!t || t.booked) return;
    let from = !t[edge], market = t.market, when = performance.now(), token = (this.flip || 0) + 1;
    this.flip = token;
    let paint = (now) => {
      if (this.flip !== token || !this.el?.isConnected || this.hud.sheetKind !== "marquetry") return;
      let order = d.veneerOrder;
      if (order !== t || order.booked || !this.board.isConnected) return;
      let x = edge === "left" ? 167 : 342, y = 27, width = 171, height = 220, q = this.board.getContext("2d"), p = Math.min(1, (now - when) / 260), scale = Math.max(0.018, Math.abs(Math.cos(Math.PI * p)));
      if (this.lastDraw = "", this.draw(market, t.left, t.right), p >= 1) return;
      let off = (market === "export" ? 548 : 0) + ((p < 0.5 ? from : t[edge]) ? 274 : 0);
      q.save(), q.fillStyle = "#795435", q.fillRect(x, y, width, height);
      let h = height * scale, dy = y + (height - h) * 0.5;
      q.fillStyle = "rgba(45,32,27,.38)", q.fillRect(x + 1, dy + 3, width, h), q.drawImage(this.image, x, off + y, width, height, x, dy, width, h), q.fillStyle = "rgba(59,40,18," + 0.32 * (1 - scale) + ")", q.fillRect(x, dy, width, h), q.restore(), requestAnimationFrame(paint);
    };
    requestAnimationFrame(paint);
  }
  paint() {
    if (!this.el?.isConnected) return;
    let g = this.g, d = FactoryLogic.visual(g);
    if (!d?.stage || !FactoryLogic.veneerNear(g)) {
      this.hud.closeSheet();
      return;
    }
    let t = d.veneerOrder, local = FactoryLogic.veneerSource(g, d, "local"), far = FactoryLogic.veneerSource(g, d, "export"), w = estateWords, q = (s) => this.el.querySelector(s), receipt = d.veneerLast, ru2 = qa() === "ru", market = t?.market || far && "export" || "local", id2 = t?.id || local?.id || far?.id || "buffet", left = t ? t.left : !0, right = t ? t.right : !0;
    this.draw(market, left, right);
    let key = [qa(), t?.market, t?.id, t?.phase, t?.booked, left, right, local?.id, far?.id, d.stage, d.sampleBuffet, receipt?.id, receipt?.market, receipt?.paid].join("/");
    if (this.layout === key) return;
    this.layout = key;
    let editing = !!t && !t.booked;
    this.el.dataset.edit = editing ? "on" : "off";
    for (let edge of ["left", "right"]) {
      let b = q("[data-leaf=" + edge + "]");
      b.hidden = !editing, b.setAttribute("aria-label", edge === "left" ? w("Перевернуть левый лист шпона", "Turn the left veneer leaf") : w("Перевернуть правый лист шпона", "Turn the right veneer leaf")), b.setAttribute("aria-pressed", String(!!t?.[edge])), b.textContent = "↻";
    }
    q(".vr-note h3").textContent = FactoryLogic.productName(id2, ru2), q(".vr-note span").textContent = t ? (market === "local" ? w("Трактир", "The inn") : w("Купеческий дом", "Merchant house")) + " · " + FactoryLogic.veneerPrice(t.id, t.market) : w("Заказная отделка", "Bespoke finish");
    let pattern = market === "export" ? w("Ореховый ромб", "Walnut diamond") : w("Медовая ёлочка", "Honey chevron");
    q(".vr-under b").textContent = editing ? pattern : w("Образец", "Pattern") + " · " + pattern, q(".vr-under p").textContent = editing ? left && right ? w("Рисунок сошёлся. Можно зажать створки.", "The grain matches. Clamp the pair.") : w("Коснитесь листов, чтобы повторить рисунок образца.", "Turn the leaves to match the sample.") : t?.booked ? w("Отделка принята.", "Finish approved.") : local || far ? w("Выберите покупателя для этого изделия.", "Choose a buyer for this piece.") : d.sampleBuffet ? w("Заказ появится, когда в цехе будет изделие для продажи.", "A commission opens when a saleable piece is on the bench or shelf.") : w("Первый буфет займёт место в коллекции. Заказ можно взять на следующий.", "Your first buffet joins the collection. Take a commission on the next one."), q(".vr-offers").hidden = !!t;
    for (let [m, src] of [["local", local], ["export", far]]) {
      let b = q("[data-veneer-market=" + m + "]");
      b.disabled = !src, b.querySelector("small").textContent = m === "local" ? w("Самовывоз", "Collection") : w("Поездом", "Rail freight"), b.querySelector("b").textContent = m === "local" ? w("Трактир", "The inn") : w("Купеческий дом", "Merchant house"), b.querySelector("span").textContent = src ? FactoryLogic.veneerPrice(src.id, m) + w(" монет", " coins") : m === "export" && d.stage < 3 && d.exports ? w("Нужен выставочный зал", "Showroom needed") : w("Ждёт изделия", "Awaiting stock");
    }
    let last = q(".vr-receipt");
    last.tabIndex = -1, last.hidden = t ? !t.booked : !receipt, last.textContent = t?.booked ? (t.phase === "craft" ? w("Столяр заканчивает изделие.", "The joiner is completing the piece.") : t.phase === "aboard" ? w("В вагоне", "On the train") : w("Готово к погрузке", "Packed for the train")) + " · " + FactoryLogic.veneerPrice(t.id, t.market) + w(" монет", " coins") : receipt ? w("Получено ", "Received ") + receipt.paid + w(" монет · ", " coins · ") + FactoryLogic.productName(receipt.id, ru2) : "";
    let press = q("[data-veneer-press]");
    press.hidden = !editing, press.disabled = !(t?.left && t?.right), press.textContent = w("Зажать в пресс", "Clamp the veneer");
    let release = q("[data-veneer-release]");
    release.hidden = !t || t.phase === "aboard", release.textContent = w("Вернуть в обычную партию", "Return to standard stock");
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 150, this.hud.sheetKind === "marquetry" && this.paint();
    let g = this.g, h = g.world.hero, show = h.x < -78 && h.x > -94 && Math.abs(h.z + 30) < 3.5 && FactoryLogic.veneerNear(g) && !this.blocked() && FactoryLogic.visual(g)?.stage >= 1;
    if (this.local.hidden = !show, show) {
      let name = estateWords("Шпон", "Veneer");
      this.local.lastChild.textContent !== name && (this.local.lastChild.textContent = name);
    }
  }
}, CampStationTelegraph = class {
  constructor(g, hud, parent, save, blocked) {
    this.g = g, this.hud = hud, this.save = save, this.blocked = blocked, this.next = 0;
    let button = document.createElement("button");
    button.type = "button", button.className = "cj-worksite tg-local", button.hidden = !0, button.dataset.telegraphOpen = "", button.innerHTML = '<i class="tg-icon" aria-hidden="true"></i><b></b>', parent.appendChild(button), this.local = button, button.onclick = () => this.open();
  }
  open() {
    let g = this.g, d = RailLogic.visual(g);
    if (!d || d.stage < 2 || !campTelegraphNear(g)) return !1;
    let W = estateWords;
    this.el = this.hud.mountSheet(
      "telegraph",
      '<i class="tg-icon" aria-hidden="true"></i>',
      W("Станционный телеграф", "Station telegraph"),
      '<div class="tg-docket"><div class="tg-ref"><b></b><span></span></div><div class="tg-strip"><span class="tg-code" role="img"></span><span class="tg-stamp"></span></div></div><div class="tg-machine"><button type="button" data-tg-pulse="." class="tg-key"><span></span></button><button type="button" data-tg-pulse="-" class="tg-key"><span></span></button></div><div class="tg-line" role="status" aria-live="polite"></div><p class="tg-note"></p><button type="button" class="tg-watch" data-rail-watch hidden></button>',
      "tg-sheet"
    ), this.issue = 0, this.lastInput = 0, this.message = "", this.layout = "", this.keys = Array.from(this.el.querySelectorAll("[data-tg-pulse]"));
    let machine = this.el.querySelector(".tg-machine");
    return machine.style.backgroundImage = campJournalArtUrl("railgame-keys"), this.keys.forEach((key) => key.onclick = () => this.enter(key.dataset.tgPulse)), this.el.onkeydown = (e) => {
      (e.key === "." || e.key === "-") && !e.altKey && !e.ctrlKey && !e.metaKey && !e.repeat && (e.preventDefault(), e.stopPropagation(), this.enter(e.key));
    }, this.el.querySelector("[data-rail-watch]").onclick = () => {
      !RailLogic.visual(g)?.cargo || typeof g.campWatchTrain != "function" || (this.hud.closeSheet(), g.campWatchTrain());
    }, this.paint(), !0;
  }
  enter(pulse) {
    let W = estateWords, trip = this.issue;
    if (!this.el?.isConnected || this.hud.sheetKind !== "telegraph") return;
    let res = RailLogic.signal(this.g, trip, pulse);
    if (res === "stale") {
      this.paint();
      return;
    }
    res !== "closed" && (this.message = res === "retry" ? W("Проверьте следующий знак на ленте.", "Check the next mark on the tape.") : "", this.lastInput = performance.now(), this.el.dataset.feedback = res, this.el.dataset.pressed = pulse === "." ? "short" : "long", campTelegraphSound(pulse === "-", !1), res === "accepted" && campTelegraphSound(!1, !0), res !== "retry" && this.save(), this.layout = "", this.paint());
  }
  paint() {
    if (!this.el?.isConnected) return;
    let g = this.g, d = RailLogic.visual(g);
    if (!d || d.stage < 2 || !campTelegraphNear(g)) {
      this.hud.closeSheet();
      return;
    }
    let W = estateWords, el2 = this.el, q = (s) => el2.querySelector(s), number = d.trips + 1, goal = campTrainCall(number), ready = d.signalTrip === number;
    this.issue !== number && (this.issue = number, this.message = ""), performance.now() - this.lastInput > 320 && (delete el2.dataset.feedback, delete el2.dataset.pressed);
    let lang = qa(), key = [number, lang, ready, d.signalDraft, d.signalLast, !!d.cargo, !!g.campCanWatchTrain?.(), this.message].join("/");
    if (key === this.layout) return;
    this.layout = key;
    let done = ready ? goal.length : d.signalDraft.length;
    q(".tg-ref b").textContent = W("Входящая депеша", "Incoming wire"), q(".tg-ref span").textContent = W("Рейс № ", "Run no. ") + number;
    let small = W("точка", "dot"), large = W("тире", "dash"), spelling = [...goal].map((s) => s === "." ? small : large).join(", "), strip = q(".tg-code");
    strip.setAttribute("aria-label", W("Код состава: ", "Train code: ") + spelling), strip.innerHTML = [...goal].map((s, i) => '<i aria-hidden="true" class="' + (s === "." ? "short" : "long") + (i < done ? " sent" : "") + (i === done ? " next" : "") + '"></i>').join(""), q(".tg-stamp").textContent = ready ? W("Принято", "Received") : done + " / 3", el2.classList.toggle("tg-ready", ready), this.keys.forEach((item, i) => {
      let label = i ? W("Тире", "Dash") : W("Точка", "Dot");
      item.querySelector("span").textContent = label, item.disabled = ready, item.setAttribute("aria-label", i ? W("Передать тире", "Send a dash") : W("Передать точку", "Send a dot"));
    }), q(".tg-line").textContent = this.message || (ready ? W("Диспетчер подтвердил рейс", "The dispatcher acknowledged this run") : W("Повторите три знака на ключах", "Repeat the three marks on the keys")), q(".tg-note").textContent = d.signalLast === d.trips && d.trips > 0 && !done ? W("За рейс № ", "Run no. ") + d.trips + W(" касса получила надбавку 40 монет.", " earned the station a 40-coin premium.") : ready ? W("Прибытие этого состава принесёт кассе ещё 40 монет.", "This train will earn the station 40 extra coins on arrival.") : W("Премия за подтверждённый рейс — 40 монет.", "A confirmed run earns a 40-coin premium.");
    let watch = q("[data-rail-watch]");
    watch.hidden = !(d.cargo && g.campCanWatchTrain?.()), watch.textContent = W("Проводить поезд", "Watch the train");
  }
  tick(now) {
    if (now < this.next) return;
    this.next = now + 135, this.hud.sheetKind === "telegraph" && this.paint();
    let show = (RailLogic.known ? RailLogic.known(this.g) : RailLogic.visual(this.g))?.stage >= 2 && !this.blocked() && campTelegraphNear(this.g);
    if (this.local.hidden = !show, show) {
      let text = estateWords("Телеграф", "Telegraph");
      this.local.lastChild.textContent !== text && (this.local.lastChild.textContent = text);
    }
  }
}, RailLogic = /* @__PURE__ */ (() => {
  let spots = { head: { x: -55.7, z: -28.5 }, depot: { x: -64, z: -27.7 } }, trees = [{ x: -66.5, z: -33 }, { x: -71.4, z: -35.4 }, { x: -75.5, z: -30.8 }, { x: -72.8, z: -25.1 }], costs = [
    { beams: 16, brackets: 6, cedar: 0, coins: 750 },
    { beams: 0, brackets: 8, cedar: 8, coins: 1200 },
    { beams: 0, brackets: 10, cedar: 24, coins: 1600 }
  ], stockLimit = 18, baseBank = 5200, regrow = 60, crewSeconds = 40, tripSeconds = 30, hasLodge = (g, at) => typeof LodgeLogic < "u" && LodgeLogic.isOpen(g, at), bankCapacity = (g) => baseBank * (hasLodge(g) ? 2 : 1), live = /* @__PURE__ */ new WeakMap(), locked = { unlocked: !1, stage: 0, shipments: 0, crew: !1, canReserve: !1, canAssign: !1 }, bounded = (n, limit) => Number.isFinite(n) ? Math.max(0, Math.min(n, limit)) : 0, integer = (n, limit) => Math.floor(bounded(n, limit)), near = (p, q, r) => Math.hypot(p.x - q.x, p.z - q.z) < r, payout = (cargo) => cargo === 8 ? 520 : 220, canReserve = (d) => d.stage === 2 && d.trips >= 4 && d.paid.cedar < costs[2].cedar;
  function restore(raw) {
    let s = raw || {}, stage = integer(s.stage, 3), need = costs[stage], paid = {};
    for (let key of ["beams", "brackets", "cedar", "coins"]) paid[key] = integer(s.paid?.[key], need?.[key] || 0);
    let cargo = stage === 3 && s.cargo === 8 ? 8 : stage >= 2 && s.cargo === 4 ? 4 : 0, trips = integer(s.trips, 1e9), last = bounded(s.last, Number.MAX_SAFE_INTEGER) || meadowNow(), pending = trips + 1, call = campTrainCall(pending), signalTrip = stage >= 2 && s.signalTrip === pending ? pending : 0, draft = typeof s.signalDraft == "string" ? s.signalDraft : "", signalDraft = stage >= 2 && !signalTrip && s.signalDraftFor === pending && draft.length < call.length && call.startsWith(draft) ? draft : "";
    return {
      signalTrip,
      signalDraft,
      signalDraftFor: signalDraft ? pending : 0,
      signalLast: integer(s.signalLast, trips),
      stage,
      paid,
      stock: stage ? integer(s.stock, stockLimit) : 0,
      bank: integer(s.bank, baseBank * 2 + 40),
      trips,
      eighthTripAt: trips >= 8 ? integer(s.eighthTripAt, Number.MAX_SAFE_INTEGER) || last : 0,
      collected: integer(s.collected, 1e13),
      cargo,
      elapsed: cargo ? bounded(s.elapsed, tripSeconds) : 0,
      factoryLogs: cargo === 8 && s.factoryLogs === 4 ? 4 : 0,
      unloadedAtWorks: cargo === 8 && s.factoryLogs === 4 && s.unloadedAtWorks === !0,
      furniture: cargo === 8 && Object.hasOwn(FactoryLogic.recipes, s.furniture) ? s.furniture : "",
      trees: trees.map((_, i) => bounded(s.trees?.[i], regrow)),
      reserve: s.reserve !== !1,
      crewContract: stage >= 2 && s.crewContract === !0,
      crew: (stage === 3 || stage >= 2 && s.crewContract === !0) && s.crew === !0,
      crewTree: Number.isInteger(s.crewTree) && s.crewTree >= 0 && s.crewTree < trees.length ? s.crewTree : -1,
      crewTime: bounded(s.crewTime, crewSeconds),
      last
    };
  }
  function init(g, raw) {
    live.set(g, {
      d: raw ? restore(raw) : null,
      open: !1,
      zone: "",
      stand: 0,
      wait: 0,
      cut: -1,
      cutWork: 0,
      cache: null,
      cacheAt: -1 / 0,
      noticeKey: "",
      eventKey: "",
      noticeTime: 0,
      dirty: !1
    });
  }
  function get(g) {
    let r = live.get(g);
    return r || (init(g), r = live.get(g)), !r.open && WharfLogic.siteState(g)?.stage >= 1 && (r.open = !0, r.d || (r.d = restore())), r.open ? r : null;
  }
  function save(g) {
    let r = get(g);
    return r ? { ...r.d, paid: { ...r.d.paid }, trees: [...r.d.trees] } : null;
  }
  let notices = {
    railBridge: ["Кедровая делянка открыта", "Cedar tract opened"],
    railDepot: ["Первый состав готов к погрузке", "The first timber train is ready"],
    railDouble: ["Второй вагон в строю. Лесорубы готовы", "Second wagon coupled. Loggers available"],
    railCash: ["Выручка из кассы получена", "Railway takings collected"],
    railCut: ["В штабель уложено три кедровых бревна", "Three cedar logs added to the stockpile"],
    railArrival: ["Состав прибыл. Выручка в кассе", "Train arrived. Takings at the station"]
  };
  function changed(r, key) {
    r.dirty = !0, r.cache = null, key && (r.eventKey = key, r.noticeKey = key, r.noticeTime = 3);
  }
  function hireCedarCrew(g) {
    let r = get(g);
    return !r || r.d.stage < 2 || r.d.collected <= 0 || r.d.crewContract || g.coins < 160 ? !1 : (g.coins -= 160, r.d.crewContract = !0, r.d.crew = !0, r.d.crewTime = 0, r.d.crewTree = -1, changed(r), !0);
  }
  function setCrew(g, on2) {
    let r = get(g);
    return !r || r.d.stage !== 3 && !r.d.crewContract || typeof on2 != "boolean" || r.d.crew === on2 ? !1 : (r.d.crew = on2, r.d.crewTree = -1, r.d.crewTime = 0, changed(r), !0);
  }
  function setReserve(g, on2) {
    let r = get(g);
    return !r || !canReserve(r.d) || typeof on2 != "boolean" || r.d.reserve === on2 ? !1 : (r.d.reserve = on2, changed(r), !0);
  }
  function dispatch(g, r, bankLimit, at) {
    let d = r.d;
    if (d.stage < 2 || d.cargo || canReserve(d) && d.reserve) return;
    let size = d.stage === 3 ? 8 : 4;
    if (d.stock < size) return;
    let factoryLogs = size === 8 ? FactoryLogic.planFreight(g, at) : 0;
    d.bank + payout(size - factoryLogs) > bankLimit || (d.factoryLogs = factoryLogs, d.unloadedAtWorks = !1, d.furniture = size === 8 ? FactoryLogic.loadExport(g, at, factoryLogs) : "", d.stock -= size, d.cargo = size, d.elapsed = 0, changed(r));
  }
  function readyCrewTree(r) {
    let d = r.d;
    if (!d.crew || d.stock > stockLimit - 3) return -1;
    let current = d.crewTree;
    if (current >= 0 && current !== r.cut && d.trees[current] <= 0) return current;
    for (let step = 1; step <= trees.length; step++) {
      let idx = (current + step) % trees.length;
      if (idx !== r.cut && d.trees[idx] <= 0)
        return d.crewTree = idx, current !== idx && (d.crewTime = 0), idx;
    }
    return -1;
  }
  function advance(g, r, seconds, bankLimit, crewRate = 1, offlineStart) {
    let d = r.d;
    if (d.stage === 0) return;
    let left = seconds;
    for (; left > 1e-6; ) {
      dispatch(g, r, bankLimit, offlineStart === void 0 ? meadowNow() : Math.round(offlineStart + (seconds - left) * 1e3));
      let crewTree = readyCrewTree(r), step = left;
      if (d.cargo && (step = Math.min(step, Math.max(0, tripSeconds - d.elapsed))), d.factoryLogs && !d.unloadedAtWorks && (step = Math.min(step, Math.max(0, tripSeconds * 0.5 - d.elapsed))), crewTree >= 0) step = Math.min(step, Math.max(0, crewSeconds - d.crewTime) / crewRate);
      else if (d.crew && d.stock <= stockLimit - 3)
        for (let cooldown of d.trees) cooldown > 0 && (step = Math.min(step, cooldown));
      for (let i = 0; i < d.trees.length; i++) d.trees[i] = Math.max(0, d.trees[i] - step);
      if (d.cargo && (d.elapsed += step), crewTree >= 0 && (d.crewTime += step * crewRate), left -= step, d.factoryLogs && !d.unloadedAtWorks && d.elapsed >= tripSeconds * 0.5 - 1e-6) {
        let unloaded = offlineStart === void 0 ? meadowNow() : Math.round(offlineStart + (seconds - left) * 1e3);
        FactoryLogic.receiveTrain(g, d.factoryLogs, "", unloaded), d.unloadedAtWorks = !0, changed(r);
      }
      if (d.cargo && d.elapsed >= tripSeconds - 1e-6) {
        let arrived = offlineStart === void 0 ? meadowNow() : Math.round(offlineStart + (seconds - left) * 1e3), confirmed = d.signalTrip === d.trips + 1;
        d.bank += payout(d.cargo - d.factoryLogs) + (confirmed ? 40 : 0), d.trips++, confirmed && (d.signalLast = d.trips), d.signalTrip = 0, d.signalDraft = "", d.signalDraftFor = 0, d.trips === 8 && (d.eighthTripAt = arrived), d.furniture && FactoryLogic.receiveTrain(g, 0, d.furniture, arrived), d.factoryLogs = 0, d.furniture = "", d.unloadedAtWorks = !1, d.cargo = 0, d.elapsed = 0, changed(r, "railArrival");
      }
      crewTree >= 0 && d.crewTime >= crewSeconds - 1e-6 && (d.stock += 3, d.trees[crewTree] = regrow, d.crewTime = 0, changed(r));
    }
    dispatch(g, r, bankLimit, offlineStart === void 0 ? meadowNow() : Math.round(offlineStart + seconds * 1e3));
  }
  function signal(g, trip, pulse) {
    let r = get(g);
    if (!r || r.d.stage < 2 || !campTelegraphNear(g)) return "closed";
    let d = r.d, number = d.trips + 1;
    if (trip !== number) return "stale";
    if (d.signalTrip === number || ![".", "-"].includes(pulse)) return "closed";
    let goal = campTrainCall(number), index = d.signalDraft.length;
    if (pulse !== goal[index]) return "retry";
    d.signalDraft += pulse, d.signalDraftFor = number;
    let complete = d.signalDraft === goal;
    return complete && (d.signalTrip = number, d.signalDraft = "", d.signalDraftFor = 0), changed(r), complete ? "accepted" : "next";
  }
  function nearestTree(g, d) {
    let h = g.world.hero, index = -1, best = 1 / 0;
    for (let i = 0; i < trees.length; i++) {
      if (d.trees[i] > 0) continue;
      let distance = Math.hypot(h.x - trees[i].x, h.z - trees[i].z);
      distance < best && (index = i, best = distance);
    }
    return index;
  }
  function fell(g, r, dt) {
    let d = r.d, h = g.world.hero;
    if (!d.stage || d.stock > stockLimit - 3 || h.x > -61 || g.heroLocked()) {
      r.cut = -1, r.cutWork = 0;
      return;
    }
    let i = nearestTree(g, d);
    if (i < 0 || !near(h, trees[i], Math.max(1.65, g.axeDef.radius + 0.18))) {
      r.cut = -1, r.cutWork = 0;
      return;
    }
    r.cut !== i && (r.cut = i, r.cutWork = 0), g.axe.active = !0, g.axe.show = Math.min(1, g.axe.show + dt / 0.12), r.cutWork += dt * Math.max(2, g.axeDef.dps * g.axeDef.n * g.bonus.treeDmg), !(r.cutWork < 38) && (d.stock += 3, d.trees[i] = regrow, r.cut = -1, r.cutWork = 0, d.crewTree === i && (d.crewTime = 0), changed(r, "railCut"));
  }
  function contribute(g, r) {
    let d = r.d, need = costs[d.stage];
    if (!need || d.stage === 2 && d.trips < 4 || canReserve(d) && !d.reserve) return;
    let paid = d.paid;
    estateFund(g, estateSite(g, "rail", d), 0.25) && (paid.beams === need.beams && paid.brackets === need.brackets && paid.cedar === need.cedar && paid.coins === need.coins ? (d.stage++, d.stage === 3 && (d.crew = !0), d.paid = { beams: 0, brackets: 0, cedar: 0, coins: 0 }, changed(r, ["", "railBridge", "railDepot", "railDouble"][d.stage])) : changed(r));
  }
  function interact(g, r, dt) {
    let d = r.d, h = g.world.hero, zone = !g.heroLocked() && (near(h, spots.head, 1.4) ? "head" : d.stage && near(h, spots.depot, 1.4) ? "depot" : "");
    if (!zone || zone !== r.zone) {
      r.zone = zone, r.stand = r.wait = 0;
      return;
    }
    r.stand += dt, r.wait -= dt, !(r.stand < 0.48 || r.wait > 0) && (r.wait = 0.25, zone === "head" && d.bank && (g.coins += d.bank, g.stats.earned += d.bank, d.collected += d.bank, d.bank = 0, changed(r, "railCash")), (zone === "head" && d.stage === 0 || zone === "depot" && d.stage >= 1) && contribute(g, r));
  }
  function tick(g, dt) {
    let r = get(g);
    return !r || !Number.isFinite(dt) || dt <= 0 ? !1 : (r.dirty = !1, r.eventKey = "", r.d.last = meadowNow(), r.noticeTime = Math.max(0, r.noticeTime - dt), fell(g, r, dt), interact(g, r, dt), advance(g, r, dt, bankCapacity(g), r.d.crewContract ? crewSeconds / 10 : 1), r.dirty);
  }
  function offline(g, seconds) {
    let r = get(g);
    if (!r || !Number.isFinite(seconds) || seconds <= 0) return !1;
    let now = meadowNow(), start = Math.max(r.d.last, now - seconds * 1e3), lodge = hasLodge(g, start), span = Math.max(0, Math.min(lodge ? 21600 : 7200, (now - start) / 1e3));
    return r.d.last = now, span ? (r.cut = -1, r.cutWork = 0, r.dirty = !1, r.eventKey = "", advance(g, r, span, baseBank * (lodge ? 2 : 1), crewSeconds / (r.d.crewContract ? 60 : 180), start), r.cache = null, !0) : !1;
  }
  function info(g) {
    let r = get(g);
    if (!r) return locked;
    let d = r.d, en2 = typeof qa == "function" && qa() === "en", lang = en2 ? 1 : 0;
    if (r.cache && r.cacheLang === en2 && g.time >= r.cacheAt && g.time - r.cacheAt < 0.15) return r.cache;
    let w = (ru2, eng) => en2 ? eng : ru2, targetDepot = d.stage > 0, target = targetDepot ? spots.depot : spots.head, targetKey = targetDepot ? "railDepot" : "railHead", objective = "", detail = "", progressText = "", need = costs[d.stage], p = d.paid, to2 = (key, pt2) => {
      targetKey = key, target = pt2;
    }, toCash = () => to2("railHead", spots.head), toCedar = () => {
      let i = nearestTree(g, d);
      return i < 0 && (i = d.trees.indexOf(Math.min(...d.trees))), to2("cedar", trees[i]), d.trees[i];
    }, freshCut = w("Подойдите к кедру. Три бревна попадут в штабель у депо.", "Walk up to a cedar. The loggers will stack three logs at the depot."), treeDetail = () => {
      let wait = toCedar();
      return wait ? w("Кедры подрастают. Ближайшая рубка через ", "The cedars are growing. Next cut in ") + Math.ceil(wait) + w(" с.", "s.") : freshCut;
    }, cashPrompt = w("Подойдите к станционной кассе у моста.", "Walk to the station till by the trestle."), bankLine = w("В кассе ", "Takings ") + d.bank + w(" монет", " coins"), stockLine = w("Штабель ", "Stockpile ") + d.stock + "/" + stockLimit, trainSize = d.stage === 3 ? 8 : 4, trackLine = d.cargo ? w("Рейс ", "Freight run ") + Math.min(100, Math.floor(d.elapsed / tripSeconds * 100)) + "%" : w("Поезд ждёт груз", "Train awaiting timber"), works = d.stage === 3 ? FactoryLogic.visual(g) : null, allocated = d.cargo ? d.factoryLogs : works?.useRail && works.cedar <= 20 ? 4 : 0, timberPrice = payout(trainSize - allocated), bankLimit = bankCapacity(g), limitReached = d.bank + timberPrice > bankLimit, initialCash = d.stage >= 2 && d.bank > 0 && d.collected === 0, selling = d.stage === 2 && (d.trips < 4 || !d.reserve) || d.stage === 3;
    if (initialCash || selling && limitReached)
      objective = w("Забрать выручку узкоколейки", "Collect the railway takings"), detail = cashPrompt, progressText = bankLine + " · " + w("Рейсы ", "Runs ") + d.trips, toCash();
    else if (need && (d.stage !== 2 || d.trips >= 4 && (d.reserve || d.paid.cedar >= need.cedar))) {
      objective = [["Восстановить лесную эстакаду", "Restore the timber trestle"], ["Открыть лесовозное депо", "Open the logging depot"], ["Пристроить разъезд для второго вагона", "Extend the depot for a second wagon"]][d.stage][lang];
      let counts = [];
      need.beams && counts.push(w("Балки ", "Beams ") + p.beams + "/" + need.beams), need.cedar && counts.push(w("Кедр ", "Cedar ") + p.cedar + "/" + need.cedar), counts.push(w("Скобы ", "Brackets ") + p.brackets + "/" + need.brackets, w("Монеты ", "Coins ") + p.coins + "/" + need.coins), progressText = counts.join(" · ");
      let stock = RiverLogic.info(g).reserve;
      if (p.beams < need.beams && stock.beams || p.cedar < need.cedar && d.stock || p.brackets < need.brackets && stock.brackets || p.coins < need.coins && g.coins >= 1)
        detail = d.stage === 0 ? w("Встаньте у начала моста за охотничьим кордоном. Плотники возьмут балки и скобы со склада пилорамы.", "Stand by the bridge beyond the outpost. The builders will use the river mill’s beams and brackets.") : d.stage === 1 ? w("Подойдите к площадке депо. Строители принимают кедр, скобы и монеты частями.", "Stand at the depot site to contribute cedar, brackets and coins in batches.") : w("Внесите материалы у депо. Разъезд позволит возить восемь брёвен и нанять лесорубов.", "Contribute at the depot to run two wagons with eight logs and hire a logging crew.");
      else if (p.cedar < need.cedar && d.stock === 0)
        detail = treeDetail();
      else if (p.beams < need.beams && !stock.beams) {
        let river = RiverLogic.info(g), i = river.treeCooldowns.findIndex((t) => t <= 0);
        to2("grove", RiverLogic.groveTrees[Math.max(0, i)]), detail = w("Рубите лиственницу у речной пилорамы. Цех распилит её на балки для моста.", "Fell larch near the river mill. The sawyers will turn it into trestle beams.");
      } else if (p.brackets < need.brackets && !stock.brackets)
        to2("depot", RiverLogic.spots.depot), detail = w("Привезите слитки на речной склад или вызовите там подводу. Кузнец выкует скобы.", "Deliver ingots at the river depot or call a supply cart there. The smith will forge the brackets.");
      else if (d.bank > 0)
        detail = cashPrompt, toCash();
      else {
        let port = HarborLogic.info(g);
        to2(port.targetKey, port.target), detail = w("Пополните кошелёк кленовым заказом. ", "Earn coins with a maple order. ") + port.detail;
      }
    } else
      objective = d.stage === 3 ? w("Кедровая узкоколейка", "Cedar logging railway") : d.trips < 4 ? w("Отправить четыре лесовозных состава", "Send four timber trains") : w("Продажа кедра по железной дороге", "Freight timber by rail"), progressText = (d.stage === 2 && d.trips < 4 ? w("Рейсы ", "Runs ") + d.trips + "/4 · " : "") + stockLine + " · " + bankLine, d.stock < trainSize && !d.crew ? (detail = treeDetail() + " " + w("Погрузка за рейс — ", "Load per run: ") + trainSize + w(" шт. Выручка — ", " logs. Pays ") + timberPrice + w(" монет.", " coins."), d.stage === 3 && (detail += w(" Можно назначить лесорубов.", " You can assign loggers."))) : d.bank > 0 ? (toCash(), detail = cashPrompt + " " + trackLine + ".") : (to2("railDepot", spots.depot), detail = trackLine + ". " + (d.crew ? w("Лесорубы наполняют штабель. Выручка хранится в кассе у моста.", "The crew stacks timber. Collect the takings at the bridge station.") : w("Выручка поступит в кассу у моста.", "The takings will arrive at the bridge station.")));
    d.crew && (detail += d.crewContract ? w(" Нанятая артель заготавливает три бревна за минуту в ваше отсутствие, пока есть зрелый кедр и место в штабеле.", "The hired crew stacks three logs per minute while you are away, with mature cedar and space in the pile.") : w(" На дежурстве лесорубы заготавливают три бревна за 3 мин.", " On the unattended shift the loggers stack three logs every 3 min."));
    let fundProgress = 0;
    if (need) {
      let keys = Object.keys(need).filter((key) => need[key] > 0);
      fundProgress = keys.reduce((n, key) => n + p[key] / need[key], 0) / keys.length;
    }
    return r.cache = {
      unlocked: !0,
      title: w("Узкоколейка", "Logging railway"),
      stage: d.stage,
      fundProgress,
      stock: d.stock,
      treasury: d.bank,
      shipments: d.trips,
      capacity: stockLimit,
      bankLimit,
      trainCargo: d.cargo,
      trainProgress: d.cargo ? d.elapsed / tripSeconds : 0,
      tripSeconds,
      treeCooldowns: d.trees,
      crew: d.crew,
      crewTree: d.crew ? d.crewTree : -1,
      cutTree: r.cut,
      reserve: canReserve(d) && d.reserve,
      canReserve: canReserve(d),
      canAssign: d.stage === 3 || d.crewContract,
      objective,
      detail,
      progressText,
      target,
      targetKey,
      notice: r.noticeTime > 0 && notices[r.noticeKey] ? notices[r.noticeKey][lang] + (r.noticeKey === "railArrival" && d.signalLast === d.trips ? w(" · телеграф +40", " · telegraph +40") : "") : "",
      noticeKey: r.noticeKey,
      eventKey: r.eventKey
    }, r.cacheAt = g.time, r.cacheLang = en2, r.cache;
  }
  function visual(g) {
    return get(g)?.d || null;
  }
  return { known: (g) => live.get(g)?.open ? live.get(g).d : null, init, save, tick, offline, info, visual, spots, trees, costs, setCrew, hireCedarCrew, setReserve, regrow, tripSeconds, signal };
})(), LodgeLogic = (() => {
  let spots = { site: { x: -74.8, z: -23.7 } }, beamCost = 12, coinCost = 2400, requiredTrips = 8, constructionMs = 8 * 36e5, guestMs = 6 * 36e5, guestLimit = 4, roomRate = 420, live = /* @__PURE__ */ new WeakMap(), locked = { unlocked: !1, stage: 0, needsTable: !1, needsChair: !1, guests: 0, takings: 0 }, count = (v, max) => Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0;
  function init(g, raw) {
    let s = raw || {}, stage = count(s.stage, 3), now = meadowNow(), time = (key) => count(s[key], Number.MAX_SAFE_INTEGER), openedAt = stage === 3 ? time("openedAt") || now : 0, guests = stage === 3 ? count(s.guests, guestLimit) : 0, d = {
      stage,
      beams: stage ? beamCost : count(s.beams, beamCost),
      coins: stage ? coinCost : count(s.coins, coinCost),
      fundedAt: time("fundedAt"),
      finishAt: stage === 1 ? time("finishAt") || now + constructionMs : 0,
      table: stage === 3 || stage === 2 && s.table === !0,
      chair: stage === 3 || stage === 2 && s.chair === !0,
      openedAt,
      guests,
      nextGuestAt: stage === 3 && guests < guestLimit ? time("nextGuestAt") || openedAt + guestMs : 0
    };
    !d.fundedAt && d.beams === beamCost && d.coins === coinCost && (d.fundedAt = RailLogic.visual(g)?.last || now), live.set(g, { d, open: !1, inside: !1, stand: 0, action: 0, noticeKey: "", eventKey: "", noticeUntil: 0, cache: null });
  }
  function get(g) {
    let r = live.get(g);
    return r || (init(g), r = live.get(g)), !r.open && RailLogic.visual(g)?.stage === 3 && (r.open = !0), r.open ? r : null;
  }
  function isOpen(g, at) {
    let d = live.get(g)?.d;
    return d?.stage === 3 && (at === void 0 || d.openedAt <= at);
  }
  function save(g) {
    let r = get(g);
    return r ? { ...r.d } : null;
  }
  function visual(g) {
    return get(g)?.d || null;
  }
  function mark(r, key, now) {
    return r.cache = null, key && (r.eventKey = r.noticeKey = key, r.noticeUntil = now + 3200), !0;
  }
  function reconcile(g, r, now) {
    let d = r.d;
    if (d.stage === 0 && d.beams === beamCost && d.coins === coinCost) {
      let rail = RailLogic.visual(g);
      if (rail.trips >= requiredTrips) {
        let start = Math.min(now, Math.max(d.fundedAt || now, rail.eighthTripAt || now));
        if (d.stage = 1, d.finishAt = start + constructionMs, now < d.finishAt) return mark(r, "lodgeStart", now);
      }
    }
    if (d.stage === 1 && now >= d.finishAt)
      return d.stage = 2, d.finishAt = 0, mark(r, "lodgeFrame", now);
    if (d.stage === 3 && d.nextGuestAt && now >= d.nextGuestAt) {
      let arrivals = Math.min(guestLimit - d.guests, 1 + Math.floor((now - d.nextGuestAt) / guestMs));
      return d.guests += arrivals, d.nextGuestAt = d.guests === guestLimit ? 0 : d.nextGuestAt + arrivals * guestMs, mark(r, "lodgeGuests", now);
    }
    return !1;
  }
  function visit(g, r, now) {
    let d = r.d;
    if (d.stage === 0)
      return estateFund(g, estateSite(g, "lodge", d), 0.27) ? (d.beams === beamCost && d.coins === coinCost && (d.fundedAt = now), reconcile(g, r, now) || mark(r, "", now)) : !1;
    if (d.stage === 2)
      return estateFund(g, estateSite(g, "lodge", d), 0.27) ? !d.table || !d.chair ? mark(r, "lodgeFurniture", now) : (d.stage = 3, d.openedAt = now, d.nextGuestAt = now + guestMs, mark(r, "lodgeOpen", now)) : !1;
    if (d.stage === 3 && d.guests) {
      let revenue = d.guests * roomRate;
      return d.guests = 0, d.nextGuestAt || (d.nextGuestAt = now + guestMs), g.coins += revenue, g.stats.earned += revenue, mark(r, "lodgeCash", now);
    }
    return !1;
  }
  function tick(g, dt) {
    let r = get(g);
    if (!r || !Number.isFinite(dt) || dt <= 0) return !1;
    let now = meadowNow();
    r.eventKey = "";
    let changed = reconcile(g, r, now), h = g.world.hero;
    return g.heroLocked() || Math.hypot(h.x - spots.site.x, h.z - spots.site.z) >= 1.4 ? (r.inside = !1, r.stand = r.action = 0, changed) : r.inside ? (r.stand += dt, r.action -= dt, r.stand < 0.48 || r.action > 0 ? changed : (r.action = 0.27, visit(g, r, now) || changed)) : (r.inside = !0, r.stand = r.action = 0, changed);
  }
  function offline(g) {
    let r = get(g);
    return r ? (r.eventKey = "", reconcile(g, r, meadowNow())) : !1;
  }
  let notices = {
    lodgeStart: ["Заложен сруб заимки", "Lodge construction started"],
    lodgeFrame: ["Дом готов к обстановке", "The lodge is ready for furnishing"],
    lodgeFurniture: ["Мебель установлена", "Furniture installed"],
    lodgeOpen: ["Лесная заимка открыта", "Woodland lodge opened"],
    lodgeGuests: ["Постояльцы оставили плату за ночлег", "Guest fees are ready to collect"],
    lodgeCash: ["Плата за ночлег получена", "Guest fees collected"]
  };
  function duration(seconds, en2) {
    let m = Math.ceil(seconds / 60), h = Math.floor(m / 60);
    return h ? h + (en2 ? " h" : " ч") + (m % 60 ? " " + m % 60 + (en2 ? " min" : " мин") : "") : m + (en2 ? " min" : " мин");
  }
  function info(g) {
    let r = get(g);
    if (!r) return locked;
    let d = r.d, now = meadowNow(), en2 = typeof qa == "function" && qa() === "en", clock = Math.floor(now / 1e3);
    if (r.cache && r.en === en2 && r.clock === clock && g.time >= r.cacheAt && g.time - r.cacheAt < 0.16) return r.cache;
    let w = (ru2, eng) => en2 ? eng : ru2, nextAt = d.stage === 1 ? d.finishAt : d.nextGuestAt, remainingSec = nextAt ? Math.max(0, Math.ceil((nextAt - now) / 1e3)) : 0, rail = RailLogic.info(g), needsTable = d.stage === 2 && !d.table, needsChair = d.stage === 2 && !d.chair, river = RiverLogic.info(g), town = SettlementLogic.info(g), objective = "", detail = "", progressText = "", target = spots.site, targetKey = "lodge", to2 = (key, p) => {
      targetKey = key, target = p;
    };
    if (d.stage === 0)
      if (objective = w("Построить заимку в кедровнике", "Build the woodland lodge"), progressText = w("Балки ", "Beams ") + d.beams + "/12 · " + w("Монеты ", "Coins ") + d.coins + "/2400 · " + w("Рейсы ", "Runs ") + Math.min(requiredTrips, rail.shipments) + "/8", d.beams < beamCost && river.reserve.beams > 0 || d.coins < coinCost && g.coins >= 1)
        detail = w("Подойдите к площадке за депо. После восьмого рейса и оплаты плотники соберут сруб за 8 ч.", "Stand at the site beyond the depot. After payment and the eighth railway run, the log cabin takes 8h to build.");
      else if (d.coins < coinCost && rail.treasury > 0)
        to2("railHead", RailLogic.spots.head), detail = w("Выручка поезда ждёт в кассе у моста. Привезите её на стройку.", "Collect the train takings at the bridge station and bring them to the building site.");
      else if (d.beams < beamCost) {
        let ix2 = river.treeCooldowns.findIndex((t) => t <= 0);
        to2("grove", RiverLogic.groveTrees[Math.max(0, ix2)]), detail = w("Рубите лиственницу у речной пилорамы. Готовые балки спишутся со двора у площадки заимки.", "Cut larch by the river mill. Its finished beams are accepted at the lodge site.");
      } else
        to2(rail.targetKey, rail.target), detail = w("Отправляйте составы с кедром. Выручку на стройку можно забрать у моста. ", "Dispatch cedar trains. Building funds can be collected at the station. ") + rail.detail;
    else if (d.stage === 1)
      objective = w("Плотники ставят сруб", "The carpenters are building the lodge"), detail = w("Сруб строится и в ваше отсутствие. Затем сюда понадобятся деревянный стол и обитое кресло.", "Work continues while you are away. The lodge will need an wooden table and an upholstered chair."), progressText = w("До окончания ", "Time left ") + duration(remainingSec, en2), to2(rail.targetKey, rail.target);
    else if (d.stage === 2)
      if (objective = w("Обставить лесную заимку", "Furnish the woodland lodge"), progressText = w("Дубовый стол ", "Oak table ") + (d.table ? 1 : 0) + "/1 · " + w("Обитое кресло ", "Upholstered chair ") + (d.chair ? 1 : 0) + "/1", needsTable && (river.carryingTable || river.readyTables) || needsChair && (town.carryingChair || town.readyChair))
        detail = w("Встаньте у крыльца заимки. Готовая мебель поступит со склада.", "Stand at the lodge porch to fit the finished furniture.");
      else if (river.carryingTable || town.carryingChair) {
        let item = river.carryingTable ? river : town;
        to2(item.targetKey, item.target), detail = item.detail;
      } else if (needsTable && river.readyTables)
        to2("output", RiverLogic.spots.output), detail = w("Заберите готовый деревянный стол на выходе столярного цеха.", "Collect a finished wooden table at the joinery output.");
      else if (needsChair && town.readyChair)
        to2("shop", SettlementLogic.spots.shop), detail = w("Заберите у обивщика кресло для заимки.", "Collect the upholstered chair from the upholstery shop.");
      else {
        let shop = needsChair ? town : river;
        to2(shop.targetKey, shop.target), detail = shop.detail;
      }
    else
      objective = d.guests ? w("Забрать плату за ночлег", "Collect the guest fees") : w("Заимка принимает гостей", "The lodge is taking guests"), progressText = w("Заезды ", "Stays ") + d.guests + "/4 · " + w("К получению ", "Guest fees ") + d.guests * roomRate + (d.guests < guestLimit ? " · " + w("Следующий через ", "Next in ") + duration(remainingSec, en2) : ""), detail = (d.guests ? w("Подойдите к крыльцу за платой. ", "Collect the fees at the porch. ") : w("Один заезд каждые 6 ч приносит 420 монет. ", "One stay every 6h earns 420 coins. ")) + w("Касса железной дороги вмещает 10 400 монет. Дежурная бригада работает до 6 ч между визитами.", "The station till holds 10,400 coins. The railway shift works up to 6h between visits.");
    return r.cache = {
      unlocked: !0,
      title: w("Лесная заимка", "Woodland lodge"),
      stage: d.stage,
      needsTable,
      needsChair,
      hasTable: d.table,
      hasChair: d.chair,
      guests: d.guests,
      takings: d.guests * roomRate,
      remainingSec,
      fundProgress: (d.beams / beamCost + d.coins / coinCost) / 2,
      workProgress: d.stage === 1 ? Math.max(0, Math.min(1, 1 - (d.finishAt - now) / constructionMs)) : d.stage >= 2 ? 1 : 0,
      objective,
      detail,
      progressText,
      target,
      targetKey,
      notice: r.noticeUntil > now && notices[r.noticeKey] ? notices[r.noticeKey][en2 ? 1 : 0] : "",
      noticeKey: r.noticeKey,
      eventKey: r.eventKey
    }, r.cacheAt = g.time, r.clock = clock, r.en = en2, r.cache;
  }
  return { buildCost: { beams: beamCost, coins: coinCost }, buildMs: constructionMs, init, save, tick, offline, info, visual, isOpen, spots };
})(), FactoryLogic = /* @__PURE__ */ (() => {
  let spots = { site: { x: -87.9, z: -30 }, supplies: { x: -82.9, z: -30 }, shipping: { x: -93, z: -29.95 } }, costs = [
    { beams: 18, brackets: 6, coins: 1800, hours: 0 },
    { beams: 22, brackets: 8, coins: 2800, hours: 18 },
    { beams: 30, brackets: 12, coins: 4600, hours: 24 }
  ], recipes = {
    buffet: { cedar: 4, oak: 2, leather: 0, minutes: 2, price: 780 },
    study: { cedar: 8, oak: 3, leather: 2, minutes: 5, price: 2040 },
    secretary: { cedar: 4, oak: 2, leather: 1, walnut: 3, minutes: 6, price: 3500 }
  }, cap = { cedar: 24, oak: 24, leather: 12, warehouse: 6 }, states = /* @__PURE__ */ new WeakMap(), locked = { unlocked: !1, stage: 0 }, item = (value) => Object.hasOwn(recipes, value), productName = (id2, ru2) => id2 === "study" ? ru2 ? "Кабинетный гарнитур" : "Study suite" : id2 === "secretary" ? ru2 ? "Ореховый секретер" : "Walnut secretary" : ru2 ? "Кедровый буфет" : "Cedar buffet", count = (v, max = Number.MAX_SAFE_INTEGER) => Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0;
  function veneerPrice(id2, market) {
    return Math.round(recipes[id2].price * (market === "local" ? 1.1 : 1.4));
  }
  function veneerRestore(raw, d) {
    return !raw || !item(raw.id) || !["local", "export"].includes(raw.market) || !["craft", "bench", "packed", "aboard"].includes(raw.phase) || !d.stage || raw.phase === "craft" && d.job !== raw.id || (raw.phase === "packed" || raw.phase === "aboard") && (raw.market !== "export" || raw.booked !== !0) ? null : { id: raw.id, market: raw.market, phase: raw.phase, left: raw.left === !0, right: raw.right === !0, booked: raw.booked === !0 };
  }
  function veneerSource(g, d, market) {
    if (!d?.stage || d.veneerOrder || !["local", "export"].includes(market) || market === "export" && d.stage < 3 && (d.exports || !d.sampleBuffet || RailLogic.visual(g)?.furniture)) return null;
    let fits = (id2) => item(id2) && (market === "local" || d.stage === 3 || id2 === "buffet"), index = d.ready.findIndex(fits);
    return index >= 0 ? { id: d.ready[index], index } : fits(d.job) && d[sampleKey(d.job)] && !(d.job === "study" && d.fieldOrder === "waiting") ? { id: d.job, index: -1 } : null;
  }
  function veneerNear(g) {
    let h = g.world.hero;
    return !g.heroLocked() && [spots.site, spots.supplies].some((p) => Math.hypot(h.x - p.x, h.z - p.z) < 3.45);
  }
  function veneerSelect(g, market) {
    let r = state(g);
    if (!r || !veneerNear(g)) return !1;
    let d = r.d;
    advance(r, meadowNow());
    let source = veneerSource(g, d, market);
    if (!source) return !1;
    source.index >= 0 && d.ready.splice(source.index, 1);
    let cut = (d.sold + d.exports + source.id.length + (market === "export" ? 1 : 0)) % 3;
    return d.veneerOrder = { id: source.id, market, phase: source.index >= 0 ? "bench" : "craft", left: cut === 1, right: cut === 2, booked: !1 }, !0;
  }
  function veneerReceipt(g, d, t) {
    let paid = veneerPrice(t.id, t.market);
    g.coins += paid, g.stats.earned += paid, d.sold++, t.market === "export" && (d.exports++, d.tradeIncome += paid), d.veneerLast = { id: t.id, market: t.market, paid }, d.veneerOrder = null;
  }
  function veneerComplete(r, at) {
    let d = r.d, t = d.veneerOrder;
    !t || t.phase !== "bench" || !t.booked || (t.market === "export" ? t.phase = "packed" : (veneerReceipt(r.game, d, t), mark(r, "worksSale", at)));
  }
  function veneerIssued(r, id2, at) {
    let t = r.d.veneerOrder;
    return t?.phase !== "craft" || t.id !== id2 ? !1 : (t.phase = "bench", veneerComplete(r, at), !0);
  }
  function veneerMove(g, action) {
    let r = state(g);
    if (!r || !veneerNear(g)) return !1;
    let now = meadowNow();
    advance(r, now);
    let d = r.d, t = d.veneerOrder;
    return !t || t.phase === "aboard" ? !1 : action === "release" ? (t.phase !== "craft" && d.ready.unshift(t.id), d.veneerOrder = null, !0) : t.booked ? !1 : action === "left" || action === "right" ? (t[action] = !t[action], !0) : action !== "press" || !t.left || !t.right ? !1 : (t.booked = !0, veneerComplete(r, now), startBatch(d, now), !0);
  }
  function veneerLoad(d, factoryLogs) {
    let t = d.veneerOrder;
    return t?.phase !== "packed" || d.stage !== 3 && (d.exports || t.id !== "buffet" || factoryLogs !== 4) ? "" : (t.phase = "aboard", t.id);
  }
  function init(g, raw) {
    let s = raw || {}, stage = count(s.stage, 3), need = costs[stage], paid = {};
    for (let key of ["beams", "brackets", "coins"]) paid[key] = count(s.paid?.[key], need?.[key] || 0);
    let knowsWalnut = stage === 3 && s.knowsWalnut === !0, available = (id2) => item(id2) && (id2 === "buffet" || id2 === "study" && stage >= 2 || id2 === "secretary" && knowsWalnut), job = stage && available(s.job) && s.craftAt > 0 ? s.job : "", d = {
      stage,
      paid,
      buildAt: need && stage > 0 ? count(s.buildAt) : 0,
      cedar: count(s.cedar, cap.cedar),
      oak: count(s.oak, cap.oak),
      leather: count(s.leather, cap.leather),
      useRail: stage > 0 && s.useRail === !0,
      recipe: available(s.recipe) ? s.recipe : "buffet",
      sampleBuffet: stage >= 2 || s.sampleBuffet === !0,
      sampleStudy: stage >= 3 || s.sampleStudy === !0,
      knowsWalnut,
      walnut: knowsWalnut ? count(s.walnut, 24) : 0,
      sampleSecretary: knowsWalnut && s.sampleSecretary === !0,
      fieldOrder: stage === 3 && ["waiting", "ready"].includes(s.fieldOrder) ? s.fieldOrder : "",
      job,
      craftAt: job ? count(s.craftAt) : 0,
      clock: count(s.clock) || meadowNow(),
      ready: Array.isArray(s.ready) ? s.ready.filter(item).slice(0, cap.warehouse) : [],
      sold: count(s.sold),
      exports: count(s.exports),
      tradeIncome: count(s.tradeIncome)
    };
    d.veneerOrder = veneerRestore(s.veneerOrder, d);
    let receipt = s.veneerLast;
    d.veneerLast = receipt && item(receipt.id) && ["local", "export"].includes(receipt.market) && receipt.paid === veneerPrice(receipt.id, receipt.market) ? { id: receipt.id, market: receipt.market, paid: receipt.paid } : null, states.set(g, { d, game: g, area: "", stay: 0, cool: 0, notice: "", until: 0, event: "" });
  }
  function state(g) {
    return RailLogic.known(g)?.stage !== 3 && !LodgeLogic.isOpen(g) ? null : (states.has(g) || init(g), states.get(g));
  }
  function visual(g) {
    return state(g)?.d || null;
  }
  function save(g) {
    let d = visual(g);
    return d ? { ...d, paid: { ...d.paid }, ready: [...d.ready], veneerOrder: d.veneerOrder ? { ...d.veneerOrder } : null } : null;
  }
  let sampleKey = (id2) => id2 === "secretary" ? "sampleSecretary" : id2 === "study" ? "sampleStudy" : "sampleBuffet", canBuild = (d) => d.stage === 0 || d.stage === 1 && d.sampleBuffet || d.stage === 2 && d.sampleStudy;
  function mark(r, key, at) {
    return key && (r.event = r.notice = key, r.until = at + 3400), !0;
  }
  function startBatch(d, at) {
    let ordered = d.fieldOrder === "waiting", product = ordered ? "study" : d.recipe;
    if (!d.stage || d.job || !ordered && d.ready.length + (["bench", "packed"].includes(d.veneerOrder?.phase) ? 1 : 0) >= cap.warehouse) return !1;
    let rec = recipes[product];
    return d.cedar < rec.cedar || d.oak < rec.oak || d.leather < rec.leather || d.walnut < (rec.walnut || 0) ? !1 : (d.cedar -= rec.cedar, d.oak -= rec.oak, d.leather -= rec.leather, d.walnut -= rec.walnut || 0, d.job = product, d.craftAt = at + rec.minutes * 6e4, !0);
  }
  function advance(r, to2) {
    let d = r.d, cursor = Math.min(d.clock, to2), changed = !1;
    for (startBatch(d, cursor) && (changed = !0); Math.min(d.buildAt || 1 / 0, d.craftAt || 1 / 0) <= to2; ) {
      if (cursor = Math.min(d.buildAt || 1 / 0, d.craftAt || 1 / 0), d.buildAt && d.buildAt === cursor && (d.stage++, d.buildAt = 0, d.paid = { beams: 0, brackets: 0, coins: 0 }, d.stage === 2 && (d.recipe = "study"), mark(r, d.stage === 2 ? "worksWing" : "worksGallery", cursor)), d.craftAt && d.craftAt === cursor) {
        let product = d.job;
        d[sampleKey(product)] ? veneerIssued(r, product, cursor) || (product === "study" && d.fieldOrder === "waiting" ? d.fieldOrder = "ready" : d.ready.push(product)) : (d[sampleKey(product)] = !0, mark(r, "worksSample", cursor)), d.job = "", d.craftAt = 0;
      }
      changed = !0, startBatch(d, cursor);
    }
    return d.clock = Math.max(d.clock, to2), changed;
  }
  function setRouting(g, on2) {
    let r = state(g);
    return !r?.d.stage || typeof on2 != "boolean" || r.d.useRail === on2 ? !1 : (advance(r, meadowNow()), r.d.useRail = on2, !0);
  }
  function setRecipe(g, id2) {
    let r = state(g);
    if (!r || r.d.stage < 2 || !item(id2) || id2 === "secretary" && !r.d.knowsWalnut || r.d.recipe === id2) return !1;
    let now = meadowNow();
    return advance(r, now), r.d.recipe = id2, startBatch(r.d, now), !0;
  }
  function planFreight(g, at) {
    let r = state(g);
    if (!r?.d.stage) return 0;
    advance(r, at);
    let trial = r.d.stage < 3 && !r.d.exports, freight = trial && (r.d.ready.includes("buffet") || r.d.veneerOrder?.phase === "packed"), maxStock = trial && !freight ? cap.cedar - 8 : cap.cedar - 4;
    return r.d.useRail && r.d.cedar <= maxStock ? 4 : 0;
  }
  function loadExport(g, at, factoryLogs) {
    let r = state(g);
    if (r) {
      let article = veneerLoad(r.d, factoryLogs);
      if (article) return article;
      if (r.d.stage < 3 && r.d.veneerOrder?.market === "export") return "";
    }
    if (!r || !r.d.stage || !r.d.ready.length || r.d.stage < 3 && (r.d.exports > 0 || !r.d.sampleBuffet || factoryLogs !== 4)) return "";
    let index = r.d.stage === 3 ? 0 : r.d.ready.indexOf("buffet");
    if (index < 0) return "";
    let [id2] = r.d.ready.splice(index, 1);
    return startBatch(r.d, at), id2;
  }
  function orderFieldSet(g, at) {
    let r = state(g);
    if (!r || r.d.stage !== 3 || r.d.fieldOrder) return !1;
    advance(r, at);
    let d = r.d, index = d.ready.indexOf("study");
    return index < 0 ? d.fieldOrder = "waiting" : (d.ready.splice(index, 1), d.fieldOrder = "ready"), startBatch(d, at), !0;
  }
  function takeFieldSet(g) {
    let d = visual(g);
    return d?.fieldOrder !== "ready" ? !1 : (d.fieldOrder = "", !0);
  }
  function acceptWalnut(g, count2, at) {
    let r = state(g);
    if (!r || r.d.stage !== 3 || count2 <= 0) return 0;
    advance(r, at);
    let d = r.d, amount = Math.min(count2, 24 - d.walnut);
    return amount > 0 && (d.walnut += amount, d.knowsWalnut = !0, startBatch(d, at)), amount;
  }
  function receiveTrain(g, logs, product, at) {
    let r = state(g);
    if (!r || !logs && !item(product)) return;
    advance(r, at);
    let d = r.d;
    if (d.cedar += logs, item(product)) {
      if (d.veneerOrder?.phase === "aboard" && d.veneerOrder.id === product) {
        veneerReceipt(g, d, d.veneerOrder), mark(r, "worksExport", at), startBatch(d, at);
        return;
      }
      let earned = Math.round(recipes[product].price * 1.2);
      g.coins += earned, g.stats.earned += earned, d.tradeIncome += earned, d.exports++, d.sold++, mark(r, "worksExport", at);
    }
    startBatch(d, at);
  }
  function contribute(g, r, at) {
    let d = r.d, c = costs[d.stage];
    return !c || d.buildAt || !canBuild(d) || !estateFund(g, estateSite(g, "works", d), 0.3) ? !1 : d.paid.beams === c.beams && d.paid.brackets === c.brackets && d.paid.coins === c.coins ? c.hours ? (d.buildAt = at + c.hours * 36e5, mark(r, "worksBuild", at)) : (d.stage = 1, d.useRail = !0, d.paid = { beams: 0, brackets: 0, coins: 0 }, mark(r, "worksOpen", at)) : !0;
  }
  function takeBag(g, id2, max) {
    let taken = 0;
    for (let i = g.bag.length - 1; i >= 0 && taken < max; i--)
      g.bag[i] === id2 && (g.bag.splice(i, 1), taken++);
    return taken;
  }
  function supply(g, r, at) {
    let d = r.d;
    if (!d.stage) return !1;
    let oakSpace = Math.min(4, cap.oak - d.oak), timber = g.timberDepot38?.pick || "plank_pine", promised = estateInbound(g, "@factory", timber) + (estateFetchClaims(g.workers).space.get("@factory|plank") || 0);
    promised && (oakSpace = Math.min(oakSpace, Math.max(0, workerRoom(g, timber) - promised)));
    let boards = campWoodBag38(g, oakSpace), oak = boards + (g.timberDepot38?.pick ? 0 : RiverLogic.takeParts(g, "dryOak", oakSpace - boards)), leather = 0;
    if (d.stage >= 2) {
      let space = Math.min(3, cap.leather - d.leather), carried = takeBag(g, "leather", Math.min(space, campRiverBagSpare(g, "leather")));
      leather = carried + SettlementLogic.takeLeather(g, space - carried);
    }
    return !oak && !leather ? !1 : (d.oak += oak, d.leather += leather, startBatch(d, at), !0);
  }
  function sell(g, r, at) {
    let d = r.d;
    if (!d.ready.length) return !1;
    let revenue = 0;
    for (let id2 of d.ready) revenue += recipes[id2].price;
    return d.sold += d.ready.length, d.ready.length = 0, g.coins += revenue, g.stats.earned += revenue, startBatch(d, at), mark(r, "worksSale", at);
  }
  function tick(g, dt) {
    let r = state(g);
    if (!r || dt <= 0) return !1;
    let d = r.d, now = meadowNow();
    r.event = "";
    let changed = advance(r, now), h = g.world.hero, area = "";
    if (!g.heroLocked() && h.x < -77)
      for (let key of ["site", "supplies", "shipping"]) {
        let p = key === "site" && !d.stage ? estateFront.works : spots[key];
        if (Math.hypot(h.x - p.x, h.z - p.z) < 1.4) {
          area = key;
          break;
        }
      }
    if (area === "supplies" && r.area === area && r.stay >= 0.47 && d.job && d.craftAt > now) {
      if (d.craftAt = Math.max(now, d.craftAt - dt * 3e3), d.craftAt === now) return advance(r, now) || changed;
      if (r.helpSave = (r.helpSave || 0) + dt, r.helpSave >= 4)
        return r.helpSave = 0, r.area = area, !0;
    }
    return !area || r.area !== area ? (r.area = area, r.stay = r.cool = 0, changed) : (r.stay += dt, r.cool -= dt, r.stay < 0.47 || r.cool > 0 ? changed : (r.cool = 0.3, area === "site" ? contribute(g, r, now) || changed : area === "supplies" ? supply(g, r, now) || changed : sell(g, r, now) || changed));
  }
  function offline(g) {
    let r = state(g);
    return !!r && advance(r, meadowNow());
  }
  function duration(ms2, ru2) {
    let n = Math.ceil(Math.max(0, ms2) / 6e4);
    if (n < 60) return n + (ru2 ? " мин" : " min");
    let h = Math.floor(n / 60), m = n % 60;
    return h + (ru2 ? " ч" : "h") + (m ? " " + m + (ru2 ? " мин" : "m") : "");
  }
  function info(g) {
    let r = state(g);
    if (!r) return locked;
    let d = r.d, now = meadowNow(), ru2 = qa() === "ru", w = (a, b) => ru2 ? a : b, names = [w("Столярная фабрика", "Furniture works"), w("Отделочный цех", "Finishing shop"), w("Выставочный зал", "Showroom")], recName = (id2) => productName(id2, ru2), planned = d.fieldOrder === "waiting" ? "study" : d.recipe, c = costs[d.stage], rec = recipes[planned], rail = RailLogic.visual(g), stock = RiverLogic.info(g).reserve, objective = "", detail = "", progressText = "", target = d.stage ? spots.site : estateFront.works, key = "worksSite", go2 = (id2, point) => {
      key = id2, target = point;
    }, routeForMaterials = () => {
      d.paid.beams < c.beams && stock.beams > 0 || d.paid.brackets < c.brackets && stock.brackets > 0 || d.paid.coins < c.coins && g.coins > 0 || (d.paid.coins < c.coins && rail.bank ? (go2("railHead", RailLogic.spots.head), detail = w("Заберите выручку поезда в кассе у моста.", "Collect the train takings at the bridge station.")) : d.paid.beams < c.beams && !stock.beams ? (go2("grove", RiverLogic.spots.grove), detail = w("Рубите лиственницу для балок на речной пилораме.", "Cut larch for beams at the river mill.")) : d.paid.brackets < c.brackets && !stock.brackets && (go2("depot", RiverLogic.spots.depot), detail = w("Сдайте слитки на складе у дороги, чтобы кузнец подготовил скобы.", "Bring ingots to the river depot for the smith to make brackets.")));
    };
    if (c && canBuild(d) && !d.buildAt)
      objective = names[d.stage], detail = d.stage ? w("Вносите готовые детали и монеты у чертёжного стола. Стройка займёт ", "Contribute parts and coins at the drawing table. Build time ") + c.hours + w(" ч. Цех продолжит работать.", "h. The joinery stays open.") : w("Подойдите к чертёжному столу за дальней погрузочной площадкой. Плотники примут балки, скобы и монеты.", "Meet the builders at the drawing table beyond the logging siding. Bring beams, brackets and coins."), progressText = w("Балки ", "Beams ") + d.paid.beams + "/" + c.beams + " · " + w("Скобы ", "Brackets ") + d.paid.brackets + "/" + c.brackets + " · " + w("Монеты ", "Coins ") + d.paid.coins + "/" + c.coins, routeForMaterials();
    else {
      let targetProduct = d.job || planned;
      if (objective = d[sampleKey(targetProduct)] ? recName(targetProduct) : w("Первый образец · ", "First piece · ") + recName(targetProduct), d.ready.length && (d.stage < 3 || d.ready.length >= cap.warehouse))
        go2("worksShipping", spots.shipping), detail = w("Подойдите к весам на отгрузочной площадке. Покупатель заберёт всю готовую партию.", "Stand by the shipping scales to sell the entire finished batch.");
      else if (d.job)
        go2("worksSupplies", spots.supplies), detail = w("Мастера собирают изделие. Осталось ", "The joiners are assembling the piece. Remaining ") + duration(d.craftAt - now, ru2) + ".";
      else if (d.cedar < rec.cedar)
        d.useRail ? !rail.cargo && rail.bank + 220 > RailLogic.info(g).bankLimit ? (go2("railHead", RailLogic.spots.head), detail = w("В кассе мало места для следующей выручки. Заберите монеты у моста, и поезд сможет отправиться.", "Collect the takings at the bridge to make room in the till for the next train.")) : !rail.crew && !rail.cargo && rail.stock < 8 ? (go2("cedar", RailLogic.trees.find((p, i) => rail.trees[i] <= 0) || RailLogic.trees[0]), detail = w("Заготовьте восемь кедровых брёвен или назначьте лесорубов в разделе «Перевозки».", "Fell eight cedar logs or assign the crew in Freight.")) : (go2("worksSupplies", spots.supplies), detail = w("Поезд привезёт кедр следующей назначенной партией. Пока можно подвезти доски.", "An assigned trainload will deliver cedar. You can stock planks in the meantime.")) : (go2("worksSupplies", spots.supplies), detail = w("Назначьте второй вагон фабрике в этой карточке. Из восьми брёвен четыре получат столяры, четыре уйдут на продажу.", "Assign the second wagon to the works below. Four of the eight logs go to the joiners, four are sold."));
      else if (rec.walnut && d.walnut < rec.walnut)
        go2("forestCart", ForestLogic.spots.cart), detail = w("Подойдите к телеге в лесничестве и передайте ореховые заготовки столярам.", "Visit the forestry cart to send walnut blanks to the joiners.");
      else if (d.oak < rec.oak || d.leather < rec.leather) {
        let oak = d.oak < rec.oak, incoming = { oak: 0, leather: 0 };
        for (let worker of g.workers.list)
          if (worker.estateJob?.dest === "@factory")
            for (let item2 of worker.bag)
              campWoodKinds38.includes(item2) && incoming.oak++, item2 === "leather" && incoming.leather++;
        d.oak + incoming.oak >= rec.oak && d.leather + incoming.leather >= rec.leather ? (go2("worksSupplies", spots.supplies), detail = w("Носильщики уже везут недостающее сырьё. После разгрузки цех начнёт работу.", "Porters have the remaining supplies. The workshop will start once they unload.")) : oak && !stock.dryOak && !g.bag.some((i) => campWoodAccept38(g, i)) ? (go2("saw_out", g.pads.get("saw_out")?.spot || RiverLogic.spots.depot), detail = w("Возьмите доски на лесопилке и привезите к приёмному стеллажу. Стеллаж также принимает дуб из речной сушильни.", "Bring planks from the sawmill to the supply rack. It also accepts oak from the river kiln.")) : !oak && !SettlementLogic.info(g).leatherRack && !g.bag.includes("leather") ? (go2("tan_out", g.pads.get("tan_out")?.spot || SettlementLogic.spots.shop), detail = w("Возьмите кожу у дубильни или назначьте вторую бригаду на промысел, затем подойдите к приёмному стеллажу.", "Collect leather at the tannery, or assign the hunting crew, then visit the supply rack.")) : (go2("worksSupplies", spots.supplies), detail = w("Встаньте у приёмного стеллажа. Рабочие примут доски и кожу из рюкзака и доступный запас мастерских.", "Stand at the supply rack to transfer planks and leather from your pack and workshop stores."));
      } else
        go2("worksSupplies", spots.supplies), detail = w("Цех ставит следующую партию на верстак.", "The joiners are setting up the next batch.");
      progressText = w("На изделие · кедр ", "Per piece · cedar ") + rec.cedar + " · " + w("доски ", "planks ") + rec.oak + (rec.leather ? " · " + w("кожа ", "leather ") + rec.leather : "") + (rec.walnut ? " · " + w("орех ", "walnut ") + rec.walnut : "") + " · " + w("Готово ", "Ready ") + d.ready.length + "/6";
    }
    let timeline;
    if (d.buildAt) timeline = names[d.stage] + " · " + duration(d.buildAt - now, ru2);
    else if (d.stage === 3) {
      let contract = w("Рейсов с мебелью · ", "Furniture deliveries · ") + d.exports;
      rail.furniture ? timeline = recName(rail.furniture) + w(" в пути. Оплата по прибытии · ", " in transit. Payment on arrival · ") + (d.veneerOrder?.phase === "aboard" && d.veneerOrder.id === rail.furniture ? veneerPrice(rail.furniture, "export") : Math.round(recipes[rail.furniture].price * 1.2)) : d.exports ? timeline = contract + w(". Поезд забирает одно готовое изделие за рейс с надбавкой 20%.", ". Each train collects one finished piece at a 20% premium.") : timeline = w("Первая оплата мебели с пристани откроет дальнее лесничество. Поезд забирает одно изделие за рейс.", "The first paid furniture delivery opens the walnut forestry. Each train takes one finished piece.");
    } else d.stage === 2 ? timeline = d.sampleStudy ? w("Гарнитур выставлен. Можно строить зал и заключить договор с пристанью.", "The suite is on display. Build the showroom to secure the wharf contract.") : w("Первый гарнитур останется в коллекции и откроет стройку выставочного зала · 24 ч.", "Your first suite joins the collection and unlocks the showroom project · 24h.") : d.stage === 1 ? timeline = d.sampleBuffet ? d.exports ? w("Буфет выставлен. Можно строить отделочный цех для кабинетной мебели.", "The buffet is on display. Build the finishing shop to make study furniture.") : w("Буфет выставлен. Второй буфет можно отправить на пристань со следующим вагоном для фабрики.", "Buffet on display. Send the second buffet to the wharf on the next factory wagon.") : w("Первый буфет останется в коллекции и откроет отделочный цех · 18 ч.", "Your first buffet joins the collection and unlocks the finishing shop · 18h.") : timeline = w("Впереди · отделочный цех и выставочный зал", "Up next · finishing shop and showroom");
    let notices = { worksOpen: w("Столярная фабрика открыта", "Furniture works open"), worksWing: w("Отделочный цех готов", "Finishing shop ready"), worksGallery: w("Выставочный зал открыт", "Showroom open"), worksBuild: w("Плотники начали стройку", "Construction underway"), worksSample: w("Первый образец выставлен", "First piece on display"), worksSale: w("Партия мебели продана", "Furniture batch sold"), worksExport: w("Пристань оплатила поставку", "Wharf delivery paid") };
    return {
      unlocked: !0,
      stage: d.stage,
      useRail: d.useRail,
      recipe: d.recipe,
      objective,
      detail,
      progressText,
      timeline,
      target,
      targetKey: key,
      notice: now < r.until && notices[r.notice] || "",
      eventKey: r.event,
      title: w("Мебельная фабрика", "Furniture works")
    };
  }
  function workerNeed(g, item2) {
    let d = states.get(g)?.d;
    if (!d?.stage || !campWoodAccept38(g, item2) && item2 !== "leather") return -1;
    let rec = recipes[d.fieldOrder === "waiting" ? "study" : d.recipe], key = campWoodKinds38.includes(item2) ? "oak" : "leather", low = rec[key] * 2;
    return !low || d[key] >= low ? -1 : 100 - 17 * d[key] / low;
  }
  function workerRoom(g, item2) {
    if (workerNeed(g, item2) < 0) return 0;
    let d = states.get(g).d, k = campWoodKinds38.includes(item2) ? "oak" : "leather";
    return Math.max(0, recipes[d.fieldOrder === "waiting" ? "study" : d.recipe][k] * 2 - d[k]);
  }
  function workerReceive(g, item2) {
    if (workerNeed(g, item2) < 0) return !1;
    let d = states.get(g).d;
    return d[campWoodKinds38.includes(item2) ? "oak" : "leather"]++, startBatch(d, meadowNow()), !0;
  }
  return {
    known: (g) => states.get(g)?.d || null,
    workerRoom,
    workerNeed,
    workerReceive,
    veneerNear,
    veneerSource,
    veneerSelect,
    veneerMove,
    veneerPrice,
    init,
    save,
    visual,
    info,
    tick,
    offline,
    setRouting,
    setRecipe,
    planFreight,
    loadExport,
    receiveTrain,
    orderFieldSet,
    takeFieldSet,
    acceptWalnut,
    productName,
    spots,
    costs,
    recipes
  };
})(), ForestLogic = (() => {
  let spots = { house: { x: -108, z: -30.15 }, cart: { x: -104.4, z: -29.25 }, tower: { x: -119.1, z: -29.1 } }, trees = [
    [-104.5, -22.9],
    [-110.8, -24.3],
    [-112, -38],
    [-102.6, -38.4],
    [-115.3, -23.7],
    [-121, -22.8],
    [-124.1, -27.6],
    [-123.9, -35.4],
    [-119.4, -38.2],
    [-115.7, -35.9]
  ].map(([x, z]) => ({ x, z })), costs = [{ beams: 16, brackets: 5, coins: 2400 }, { beams: 24, brackets: 9, coins: 4400 }], states = /* @__PURE__ */ new WeakMap(), bounded = (v, max = Number.MAX_SAFE_INTEGER) => Number.isFinite(v) ? Math.min(max, Math.max(0, Math.floor(v))) : 0;
  function init(g, raw) {
    if (!raw) {
      states.delete(g);
      return;
    }
    let s = raw, stage = bounded(s.stage, 2), buildAt = stage === 1 ? bounded(s.buildAt) : 0, need = costs[stage], paid = {};
    for (let key of ["beams", "brackets", "coins"]) paid[key] = bounded(s.paid?.[key], need?.[key] || 0);
    let n = stage === 2 || buildAt ? trees.length : stage ? 4 : 0, now = meadowNow(), due = trees.map((p, i) => i < n ? bounded(s.due?.[i]) || (i === 0 ? now : now + 648e5) : 0), d = {
      stage,
      buildAt,
      paid,
      due,
      fieldBuffet: s.fieldBuffet === !0 || s.fieldBuffet == null && !stage && FactoryLogic.known(g)?.stage < 3,
      fieldBlanks: bounded(s.fieldBlanks, 6),
      fieldCargo: !stage && !s.fieldSet && s.fieldCargo === !0,
      trail: stage === 2 ? TrailLogic.restore(s.trail) : null,
      fieldSet: stage > 0 || s.fieldSet === !0,
      founderCut: s.founderCut === !0,
      ownCut: s.ownCut === !0 || stage === 2,
      stock: bounded(s.stock, 24),
      cut: bounded(s.cut),
      sent: bounded(s.sent),
      nextCut: stage === 2 ? bounded(s.nextCut) : 0
    };
    states.set(g, { d, area: "", stay: 0, cool: 0, tree: -1, work: 0, event: "", until: 0, notice: "" });
  }
  function state(g) {
    let works = FactoryLogic.visual(g);
    return !works?.stage || !works.exports ? null : (states.has(g) || init(g, {}), states.get(g));
  }
  function visual(g) {
    return state(g)?.d || null;
  }
  function save(g) {
    let d = visual(g);
    return d ? { ...d, paid: { ...d.paid }, due: [...d.due] } : null;
  }
  function signal(r, key, at) {
    return r.event = r.notice = key, r.until = at + 3400, !0;
  }
  function oldest(d) {
    let i = -1;
    for (let j = 0; j < d.due.length; j++) d.due[j] && (i < 0 || d.due[j] < d.due[i]) && (i = j);
    return i;
  }
  function harvest(d, i, at) {
    (i !== 0 || d.founderCut) && (d.ownCut = !0), i === 0 && (d.founderCut = !0), d.due[i] = at + 648e5, d.stock += 3, d.cut++;
  }
  function advance(r, at) {
    let d = r.d, changed = !1;
    if (d.buildAt && d.buildAt <= at && (d.nextCut = d.buildAt + 18e5, d.buildAt = 0, d.stage = 2, d.paid = { beams: 0, brackets: 0, coins: 0 }, signal(r, "rangerOn", at), changed = !0), d.stage !== 2 || d.trail?.guide) return changed;
    if (d.stock > 21)
      return d.nextCut = 0, changed;
    for (d.nextCut || (d.nextCut = at + 18e5); d.stock <= 21; ) {
      let i = oldest(d);
      if (i < 0) break;
      let when = Math.max(d.nextCut, d.due[i]);
      if (when > at) break;
      harvest(d, i, when), d.nextCut = when + 18e5, changed = !0;
    }
    return d.stock > 21 && (d.nextCut = 0), changed;
  }
  function transfer(g, r, at) {
    let d = r.d;
    if (d.fieldBuffet && d.stage === 1 && d.fieldBlanks < 6 && d.stock) {
      let fitted = Math.min(d.stock, 6 - d.fieldBlanks);
      return d.stock -= fitted, d.fieldBlanks += fitted, signal(r, "lookoutRails", at);
    }
    let amount = FactoryLogic.acceptWalnut(g, d.stock, at);
    return amount ? (d.stock -= amount, d.sent += amount, d.stage === 2 && !d.nextCut && d.stock <= 21 && (d.nextCut = at + 18e5), signal(r, "walnutLoad", at)) : !1;
  }
  function contribute(g, r, at) {
    let d = r.d, works = FactoryLogic.visual(g), cost = costs[d.stage];
    if (!cost || d.buildAt || d.stage === 1 && (!d.ownCut || !(d.fieldBuffet ? d.fieldBlanks === 6 : works.sampleSecretary))) return !1;
    let change = !1;
    !d.stage && !d.fieldSet && (d.fieldBuffet ? d.fieldCargo && (d.fieldCargo = !1, d.fieldSet = !0, change = !0) : (change = FactoryLogic.orderFieldSet(g, at), FactoryLogic.takeFieldSet(g) && (d.fieldSet = !0, change = !0)));
    let moved = estateFund(g, estateSite(g, "forest", d), 0.28);
    if (d.paid.beams === cost.beams && d.paid.brackets === cost.brackets && d.paid.coins === cost.coins && d.fieldSet) {
      if (!d.stage) {
        d.stage = 1, d.paid = { beams: 0, brackets: 0, coins: 0 };
        for (let i = 0; i < 4; i++) d.due[i] = i === 0 ? at : at + 648e5;
        return signal(r, "nurseryOpen", at);
      }
      d.buildAt = at + 108e6;
      for (let i = 4; i < trees.length; i++) d.due[i] = at + 648e5;
      return signal(r, "lookoutBuild", at);
    }
    return change || moved;
  }
  function activeTree(g, r, at, dt) {
    let d = r.d, h = g.world.hero, reach = Math.max(1.65, g.axeDef.radius + 0.18), nearest = -1, best = reach;
    if (d.stage && d.stock <= 21) for (let i = 0; i < trees.length; i++) {
      if (!d.due[i] || d.due[i] > at) continue;
      let p = trees[i], dist = Math.hypot(h.x - p.x, h.z - p.z);
      dist <= best && (best = dist, nearest = i);
    }
    return r.tree !== nearest && (r.tree = nearest, r.work = 0), nearest < 0 || (g.axe.active = !0, g.axe.show = Math.min(1, g.axe.show + dt / 0.12), r.work += dt * Math.max(2, g.axeDef.dps * g.axeDef.n * g.bonus.treeDmg), r.work < 42) ? !1 : (harvest(d, nearest, at), r.tree = -1, r.work = 0, signal(r, "walnutCut", at));
  }
  function tick(g, dt) {
    let r = state(g);
    if (!r || dt <= 0) return !1;
    r.event = "";
    let at = meadowNow(), changed = advance(r, at), h = g.world.hero;
    if (h.x > -97.5 || g.heroLocked())
      return r.area = "", r.tree = -1, r.work = 0, changed;
    let f = r.d;
    if (f.stage === 1 && f.founderCut && !f.ownCut && f.due[1] > at && Math.hypot(h.x - trees[1].x, h.z - trees[1].z) < 1.75 && (f.due[1] = Math.max(at, f.due[1] - dt * 648e5 / 18), campGuestSavePulse(r, dt) && (g.estateCommitted = !0)), f.buildAt && Math.hypot(h.x - spots.tower.x, h.z - spots.tower.z) < 1.4)
      return f.buildAt = Math.max(at, f.buildAt - dt * 108e6 / 24), advance(r, at) || campGuestSavePulse(r, dt) || changed;
    if (activeTree(g, r, at, dt)) return !0;
    let d = r.d, p = d.stage ? spots.tower : estateFront.forest, area = d.stage && Math.hypot(h.x - spots.cart.x, h.z - spots.cart.z) < 1.4 ? "cart" : Math.hypot(h.x - p.x, h.z - p.z) < 1.4 ? "site" : "";
    return !area || r.area !== area ? (r.area = area, r.stay = r.cool = 0, changed) : (r.stay += dt, r.cool -= dt, r.stay < 0.48 || r.cool > 0 ? changed : (r.cool = 0.28, (area === "cart" ? transfer(g, r, at) : contribute(g, r, at)) || changed));
  }
  function offline(g) {
    let r = state(g);
    return !!r && advance(r, meadowNow());
  }
  function wait(ms2, ru2) {
    let m = Math.max(0, Math.ceil(ms2 / 6e4)), h = Math.floor(m / 60);
    return h ? h + (ru2 ? " ч" : "h") + (m % 60 ? " " + m % 60 + (ru2 ? " мин" : "m") : "") : m + (ru2 ? " мин" : " min");
  }
  function info(g) {
    let r = state(g);
    if (!r) return null;
    let d = r.d, now = meadowNow(), ru2 = qa() === "ru", w = (a, b) => ru2 ? a : b, works = FactoryLogic.visual(g), first = oldest(d), mature = d.due.filter((t) => t && t <= now).length, growing = d.due.filter((t) => t > now), planted = d.due.filter(Boolean).length, next = growing.length ? Math.min(...growing) : 0, objective = "", detail = "", progressText = "", target = spots.house;
    if (d.stage === 0 || d.stage === 1 && d.ownCut && works.sampleSecretary && !d.buildAt) {
      let c = costs[d.stage], p = d.paid, store = RiverLogic.info(g).reserve;
      target = d.stage ? spots.tower : estateFront.forest, objective = d.stage ? w("Пост лесничего", "Ranger lookout") : w("Дом лесничества", "Forestry nursery"), detail = d.stage ? w("Внесите материалы у основания вышки. Бригада посадит ещё шесть орехов и начнёт стройку на 30 ч.", "Fund the lookout at its footings. The crew plants six more walnuts and begins the 30-hour build.") : w("На площадке у дома оставьте детали и монеты. Столяры отложат для лесничего один кабинетный гарнитур.", "Bring parts and coins to the house site. The joiners will reserve one study suite for the ranger.");
      let canPay = p.beams < c.beams && store.beams || p.brackets < c.brackets && store.brackets || p.coins < c.coins && g.coins >= 1;
      if (!canPay && !d.stage && works.fieldOrder === "waiting" && !d.fieldSet) {
        let factory = FactoryLogic.info(g);
        target = factory.target, detail = w("Гарнитур заказан. ", "Suite reserved. ") + factory.detail;
      } else !canPay && (d.fieldSet || d.stage || works.fieldOrder === "waiting") && p.beams < c.beams && !store.beams ? (target = RiverLogic.spots.grove, detail = w("На речной пилораме нужны лиственничные балки. Подойдите к деревьям у пилорамы.", "Cut larch for construction beams at the river mill.")) : !canPay && p.brackets < c.brackets && !store.brackets ? (target = RiverLogic.spots.depot, detail = w("Отнесите слитки кузнецу у речного склада, чтобы пополнить запас скоб.", "Deliver ingots to the river depot for iron brackets.")) : !canPay && p.coins < c.coins && RailLogic.visual(g).bank > 0 && (target = RailLogic.spots.head, detail = w("Заберите выручку у станционной кассы.", "Collect the takings at the station till."));
      progressText = w("Балки ", "Beams ") + p.beams + "/" + c.beams + " · " + w("скобы ", "brackets ") + p.brackets + "/" + c.brackets + " · " + w("монеты ", "coins ") + p.coins + "/" + c.coins, d.stage || (progressText += " · " + w("гарнитур ", "suite ") + (d.fieldSet ? "1/1" : works.fieldOrder === "ready" ? w("готов", "ready") : "0/1"));
    } else {
      if (target = spots.cart, d.stock > 0 && works.walnut < 24)
        objective = w("Передать орех столярам", "Send walnut to the joiners"), detail = w("Подойдите к телеге у теплицы. Заготовки поступят на мебельную фабрику.", "Visit the cart beside the greenhouse to send the blanks to the furniture works.");
      else if (d.sent && !works.sampleSecretary && !d.buildAt) {
        let factory = FactoryLogic.info(g);
        target = factory.target, objective = w("Выставить первый секретер", "Exhibit the first secretary"), detail = works.job === "secretary" ? w("На верстаке ореховый секретер. До выставки ", "A walnut secretary is on the bench. Display opens in ") + wait(works.craftAt - now, ru2) + "." : works.recipe === "secretary" ? factory.detail : w("Выберите «Секретер» в этой карточке. Для одного нужны 3 ореха, 4 кедра, 2 дуба и 1 кожа.", "Choose Secretary here. Each needs 3 walnut, 4 cedar, 2 oak and 1 leather.");
      } else if (mature && d.stock <= 21) {
        let i = first, h = g.world.hero;
        for (let j = 0; j < trees.length; j++)
          d.due[j] && d.due[j] <= now && Math.hypot(h.x - trees[j].x, h.z - trees[j].z) < Math.hypot(h.x - trees[i].x, h.z - trees[i].z) && (i = j);
        target = trees[i], objective = w("Срубить взрослый орех", "Fell a mature walnut"), detail = w("Подойдите к стволу. В телегу попадут три заготовки, на делянке высадят новый орех.", "Walk to the trunk. Three blanks go to the field cart and a new walnut is planted.");
      } else d.stock > 21 ? (target = FactoryLogic.spots.supplies, objective = w("Освободить место под орех", "Make room for walnut"), detail = w("Склад лесничества заполнен. Выпустите секретеры на фабрике и подойдите к телеге за следующей партией.", "The forestry store is full. Make secretaries at the works, then collect another load from the cart.")) : (target = first < 0 ? spots.house : trees[first], objective = w("Растёт новая роща", "The new grove is growing"), detail = w("До ближайшей рубки ", "Next harvest in ") + wait(next - now, ru2) + w(". Столяры и поезд продолжают работу.", ". The furniture works and railway stay open."));
      progressText = w("Зрелые орехи ", "Mature walnuts ") + mature + "/" + planted + " · " + w("в телеге ", "cart ") + d.stock + "/24 · " + w("на фабрике ", "at works ") + works.walnut + "/24";
    }
    let timeline;
    d.stage ? d.stage === 2 ? timeline = w("Лесничий рубит и сажает деревья между заходами. Вместимость телеги — 24 заготовки.", "The ranger harvests and replants between visits. The field cart holds 24 blanks.") : d.buildAt ? timeline = w("Пост лесничего · осталось ", "Lookout construction · ") + wait(d.buildAt - now, ru2) : d.ownCut ? timeline = w("Верхняя делянка откроется с постом лесничего.", "The lookout opens the upper grove.") : timeline = w("Для верхней делянки нужны выставленный секретер и первая рубка своей посадки.", "Exhibit a secretary and harvest a walnut you planted to open the upper grove.") + (next ? w(" Ближайшая посадка вырастет через ", " Next planting matures in ") + wait(next - now, ru2) + "." : "") : timeline = w("Впереди · ореховая роща, секретер и пост лесничего", "Ahead · walnut grove, secretary and ranger lookout");
    let glance;
    d.stage ? d.buildAt ? glance = w("Вышка · ", "Lookout · ") + wait(d.buildAt - now, ru2) : d.stock >= 24 ? glance = w("Телега полна · 24/24", "Cart full · 24/24") : works.job === "secretary" && !works.sampleSecretary ? glance = w("Секретер · ", "Secretary · ") + wait(works.craftAt - now, ru2) : mature ? glance = w("Зрелые деревья · ", "Mature trees · ") + mature + "/" + planted : glance = w("До рубки · ", "Next cut · ") + wait(next - now, ru2) : glance = objective;
    let notices = { lookoutRails: w("Ореховые перила подогнаны", "Walnut rails fitted"), nurseryOpen: w("Ореховая роща посажена", "Walnut grove planted"), walnutCut: w("Три ореховые заготовки", "Three walnut blanks"), walnutLoad: w("Орех доставлен столярам", "Walnut delivered"), lookoutBuild: w("Верхняя делянка засажена", "Upper grove planted"), rangerOn: w("Лесничий вышел на смену", "Ranger on duty") };
    return {
      unlocked: !0,
      title: w("Дальнее лесничество", "Walnut forestry"),
      objective,
      detail,
      progressText,
      timeline,
      glance,
      target,
      canChoose: works.knowsWalnut && works.recipe !== "secretary" && !works.sampleSecretary,
      eventKey: r.event,
      notice: now < r.until && notices[r.notice] || ""
    };
  }
  function crewSend(g, dt) {
    let r = state(g);
    if (!r || !r.d.stage) return;
    let d = r.d, t = g.estateTransport, factory = FactoryLogic.visual(g), now = meadowNow();
    if (factory.stage < 3 || d.fieldBuffet && d.stage === 1 && d.fieldBlanks < 6) return;
    if ((d.stage === 1 || d.trail?.guide) && !d.stock && !t.walnut && factory.walnut < 6 && now >= (t.walnutShift || 0)) {
      let i = oldest(d);
      i >= 0 && d.due[i] <= now && i !== r.tree && (harvest(d, i, now), t.walnutShift = now + 18e5);
    }
    if (t.walnutReturn > 0 && (t.walnutReturn = Math.max(0, t.walnutReturn - dt)), t.walnut) {
      if (t.walnutLeft = Math.max(0, t.walnutLeft - dt), t.walnutLeft <= 0) {
        let n3 = FactoryLogic.acceptWalnut(g, t.walnut, meadowNow());
        t.walnut -= n3, d.sent += n3, t.walnut || (t.walnutReturn = 12);
      }
      return;
    }
    let n = Math.min(3, d.stock, 24 - (FactoryLogic.visual(g)?.walnut || 0));
    n > 0 && (d.stock -= n, t.walnut = n, t.walnutLeft = 18, t.walnutLeg = 18 - (t.walnutReturn || 0));
  }
  return { costs, known: (g) => states.get(g)?.d || null, crewSend, init, visual, info, save, offline, tick, trees, spots, growth: 648e5, buildTime: 108e6, limit: 24 };
})();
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
function riverEase(x) {
  let p = Math.max(0, Math.min(1, x));
  return p * p * (3 - 2 * p);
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
function riverArmPair(ch2) {
  let bones = ch2.skinMesh?.skeleton?.bones || [], find = (name) => bones.find((b) => b.name === name), right = { upper: find("UpperArmR"), lower: find("LowerArmR"), fist: find("FistR") }, left = { upper: find("UpperArmL"), lower: find("LowerArmL"), fist: find("FistL") };
  return !left.fist || !left.lower || !left.upper || !right.fist || !right.lower || !right.upper ? null : { left, right, at: new T(), wrist: new T(), goal: new T(), target: new T(), worldQ: ch2.root.quaternion.clone(), turn: ch2.root.quaternion.clone() };
}
function riverGrip(kit, arm, x, y, z) {
  let { at, wrist, goal, target, worldQ, turn } = kit;
  target.set(x, y, z);
  for (let i = 0; i < 3; i++)
    for (let link = 0; link < 2; link++) {
      let joint = link ? arm.upper : arm.lower;
      joint.getWorldPosition(at), arm.fist.getWorldPosition(wrist), wrist.sub(at), goal.copy(target).sub(at), !(wrist.lengthSq() < 1e-7 || goal.lengthSq() < 1e-7) && (joint.parent.getWorldQuaternion(worldQ).invert(), wrist.normalize().applyQuaternion(worldQ), goal.normalize().applyQuaternion(worldQ), turn.setFromUnitVectors(wrist, goal), joint.quaternion.premultiply(turn));
    }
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
var CAMP_WATER76_MAP = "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", campWaterTexture76 = null;
function campWaterMap76() {
  if (campWaterTexture76) return campWaterTexture76;
  let bytes = Uint8Array.from(atob(CAMP_WATER76_MAP), (c) => c.charCodeAt(0)), map = new Nu(bytes, 128, 128, vi, gn);
  return map.name = "camp-water76-periodic", map.wrapS = map.wrapT = Ps, map.magFilter = bi, map.minFilter = un, map.generateMipmaps = !0, map.needsUpdate = !0, campWaterTexture76 = map;
}
function campWaterBind76(view, shader) {
  view.waterQuality76 ??= { value: view.stage.level === "low" || view.stage.level === "lite" ? 0 : 1 }, shader.uniforms.llWaterQuality76 = view.waterQuality76, shader.uniforms.llWaterMap76 = { value: campWaterMap76() };
}
function campWaterTick76(view, seconds) {
  view.waterQuality76 && (view.waterQuality76.value = view.stage.level === "low" || view.stage.level === "lite" ? 0 : 1), view.waterReduced76 ??= matchMedia("(prefers-reduced-motion: reduce)");
  let shared = view.stage.gameRef?.time;
  view.waterClock.value = view.waterReduced76.matches ? 0 : (Number.isFinite(shared) ? shared : seconds) % 256;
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
var campWaterGLSL76 = `
  uniform sampler2D llWaterMap76;
  uniform float llWaterQuality76;
  vec3 llShoreStone222(vec2 p,float aa){
    vec2 q=vec2(p.x*.8-p.y*.6,p.x*.6+p.y*.8)*7.4;
    vec2 i=floor(q);
    vec3 f=fract(vec3(i.x,i.y,i.x+i.y)*vec3(.1031,.11369,.13787));
    f+=dot(f,f.yzx+19.19);
    vec3 seed=fract((f.xxy+f.yzz)*f.zyx);
    vec2 v=fract(q)-(.23+seed.xy*.54);
    v=vec2(v.x*.87+v.y*.36,v.y*1.22);
    float dist=max(abs(v.x),abs(v.y)*.56+abs(v.x)*.46);
    float size=mix(.13,.31,seed.y);
    float coverage=(1.-smoothstep(size-aa,size+aa,dist))*smoothstep(.19,.34,seed.z);
    float lit=clamp(.5-(v.x+v.y)*1.25,0.,1.);
    return vec3(coverage,lit,seed.x);
  }
  vec3 llWater76(vec2 p,vec2 q,vec2 axis,float t,float shore,float n,float detail,float planeY,float footprint){
    float depth=smoothstep(.03,1.70,max(0.,shore));
    float flow=mix(.48,1.,depth);
    vec2 uv=q*vec2(.148,.284)+vec2(0.,.073*n+q.x*.009);
    float lodA=clamp(log2(max(1.,128.*footprint*.284)),0.,7.);
    vec4 a=textureLod(llWaterMap76,uv+vec2(-t*.078125,t*.00390625),lodA);
    vec2 slope=(a.rg*2.-1.)*vec2(.28,.43);
    float glimmer=a.a;
    float caustic=a.b;
    float foamNoise=a.a;
    if(llWaterQuality76>.5){
      vec2 uv2=vec2(q.x*.39+q.y*.13,q.y*.43-q.x*.07);
      float lodB=clamp(log2(max(1.,128.*footprint*.48)),0.,7.);
      vec4 b=textureLod(llWaterMap76,uv2+vec2(-t*.1328125,-t*.01953125),lodB);
      slope+=vec2(b.r*2.-1.,b.g*2.-1.)*.19;
      caustic=max(a.b*.78,b.b*.60);
      glimmer=mix(a.a,b.a,.40);foamNoise=mix(a.a,b.a,.35);
    }
    slope*=mix(.68,1.,flow);
    vec2 crossAxis=vec2(-axis.y,axis.x);
    vec2 tilt=axis*slope.x+crossAxis*slope.y;
    vec3 N=normalize(vec3(tilt.x,1.,tilt.y));
    vec3 V=normalize(cameraPosition-vec3(p.x,planeY,p.y));
    float facing=clamp(dot(N,V),0.,1.);
    float f=1.-facing;float fresnel=.022+.978*f*f*f*f*f;
    vec3 refl=reflect(-V,N);
    vec3 sky=mix(vec3(.22,.37,.36),vec3(.59,.77,.89),smoothstep(-.15,.78,refl.y));
    sky=mix(sky,vec3(.80,.88,.91),smoothstep(.35,.90,glimmer)*.13);
    float shallows=1.-smoothstep(.07,.94,shore);
    float bedDetail=smoothstep(.16,.80,detail*.60+caustic*.40);
    vec3 bed=mix(vec3(.31,.35,.20),vec3(.57,.54,.32),bedDetail);
    float shelf=(1.-smoothstep(.46,1.24,shore))*smoothstep(-.11,.13,shore);
    if(shelf>.002){
      vec3 stone=llShoreStone222(p,clamp(footprint*3.7,.022,.20));
      float small=1.-smoothstep(.018,.085,footprint);
      vec3 silt=mix(vec3(.295,.273,.153),vec3(.46,.401,.235),detail);
      vec3 pebble=mix(vec3(.18,.22,.17),vec3(.67,.61,.44),stone.y*.63+stone.z*.37);
      bed=mix(bed,mix(silt,pebble,stone.x*small*.94),shelf*.89);
    }
    vec3 shallow=mix(bed,vec3(.10,.39,.37),mix(.79,.33,shallows));
    vec3 deep=mix(vec3(.027,.17,.20),vec3(.070,.29,.33),n);
    vec3 col=mix(shallow,deep,depth);
    float causticFade=(1.-smoothstep(.22,1.35,shore))*smoothstep(.02,.18,shore);
    col+=vec3(.21,.24,.13)*smoothstep(.17,.87,caustic)*causticFade;
    col=mix(col,sky,clamp(.12+fresnel*.79,0.,.91));
    vec3 L=normalize(vec3(15.,15.,6.));
    float ndh=max(0.,dot(N,normalize(L+V)));
    float spec=pow(ndh,llWaterQuality76>.5?72.:36.);
    col+=vec3(.62,.54,.38)*spec*.58;
    col+=vec3(.048,.075,.069)*(glimmer-.5);
    float edgeLine=smoothstep(.012,.055,shore)*(1.-smoothstep(.10,.24,shore));
    float broken=smoothstep(.50,.83,foamNoise+.20*(detail-.5));
    float foam=edgeLine*broken*(.47+.53*smoothstep(.37,.76,detail*.76+foamNoise*.24));
    col=mix(col,vec3(.69,.80,.73),foam*.72);
    return max(vec3(0.),col);
  }
  vec3 llWaterWet199(vec3 soil,float edge,float detail,vec2 p,float footprint){
    float wet=1.-smoothstep(.018,.73,max(0.,edge)+(detail-.5)*.27);
    vec3 dyed=soil*vec3(.64,.65,.55)+vec3(.031,.032,.019);
    if(wet>.03){
      vec3 stone=llShoreStone222(p,clamp(footprint*3.7,.022,.20));
      float small=1.-smoothstep(.018,.085,footprint);
      float bars=smoothstep(.26,.79,detail);
      dyed=mix(dyed,vec3(.30,.239,.133),bars*.56);
      vec3 rock=mix(vec3(.157,.144,.108),vec3(.61,.52,.32),stone.y*.54+stone.z*.46);
      dyed=mix(dyed,rock,stone.x*small*(.28+.46*bars));
    }
    return mix(soil,dyed,.91*wet);
  }
  float llWaterTrail199(vec2 p,vec4 a,vec4 b,float t){
    vec2 v=b.xy-a.xy,rel=p-a.xy;
    float f=clamp(dot(rel,v)/max(.0004,dot(v,v)),0.,1.);
    float r=length(rel-v*f);
    float width=mix(a.z,b.z,f);
    float wash=1.-smoothstep(width*.35,width,r);
    float flutter=.66+.34*sin(p.x*14.4+p.y*7.9-t*6.2831853);
    return wash*mix(a.w,b.w,f)*flutter;
  }
  vec3 llWaterBarge199(vec3 col,vec2 p,vec2 flow,vec4 pose,float strength,vec4 trail[3],float t,float shore){
    if(strength<.001)return col;
    vec2 off=p-pose.xy;
    if(dot(off,off)>54.)return col;
    float forward=dot(off,pose.zw),side=abs(off.x*pose.w-off.y*pose.z);
    if(forward>2.2||forward< -7.2||side>4.2)return col;
    float back=max(0.,-forward-1.1);
    vec2 carried=off-flow*(back*.11);
    float flank=abs(carried.x*pose.w-carried.y*pose.z);
    float bowArc=1.23-.32*side*side;
    float bow=(1.-smoothstep(.045,.20,abs(forward-bowArc)))*(1.-smoothstep(.50,1.01,side))*smoothstep(.34,.70,forward);
    float spread=.60+back*.31;
    float wakeArm=(1.-smoothstep(.045,.20+.025*back,abs(flank-spread)))
      *smoothstep(.02,.43,back)*(1.-smoothstep(2.,5.8,back));
    float trough=(1.-smoothstep(.105,.27,abs(flank-spread-.18)))*smoothstep(.14,.53,back)*(1.-smoothstep(2.8,5.9,back));
    float tail=max(llWaterTrail199(p,trail[0],trail[1],t),llWaterTrail199(p,trail[1],trail[2],t));
    float pulse=.54+.46*sin(back*7.6+p.x*1.40-t*6.2831853);
    float margin=smoothstep(.08,.36,shore);
    vec3 front=col*(1.-.13*trough*strength*margin);
    return mix(front,vec3(.74,.86,.80),clamp((bow*.64+wakeArm*(.28+.52*pulse)+tail*.80)*strength*margin,0.,.75));
  }
  float llWaterPost77(vec2 p,vec2 center,vec2 axis,float radius,float t){
    vec2 off=p-center;
    if(dot(off,off)>5.8)return 0.;
    float a=dot(off,axis),b=abs(dot(off,vec2(-axis.y,axis.x)));
    float r=length(off);
    float rim=(1.-smoothstep(.045,.15,abs(r-radius-.10)))*(.62+.38*smoothstep(.0,.42,-a));
    float tail=smoothstep(0.,.22,a)*(1.-smoothstep(.90,2.3,a));
    float split=(1.-smoothstep(.045,.19,abs(b-radius-.18*a)))*tail;
    float pulse=.72+.28*sin(a*9.2-b*6.1-t*6.2831853);
    return max(rim*.55,split*pulse*.66);
  }
  vec3 llWaterFoam77(vec3 col,float amount){
    return mix(col,vec3(.69,.83,.78),clamp(amount,0.,.85));
  }
  float llWaterWheel77(vec2 p,vec4 wheel,float t){
    if(wheel.z<.001)return 0.;
    vec2 off=p-wheel.xy;
    if(abs(off.x)>1.35||off.y< -1.25||off.y>3.65)return 0.;
    float spread=.34+.19*max(0.,off.y);
    float body=(1.-smoothstep(spread*.50,spread+.26,abs(off.x)))*smoothstep(-1.25,-.42,off.y)*(1.-smoothstep(1.1,3.65,off.y));
    float churn=.45+.55*smoothstep(.10,.88,sin(off.y*10.1+off.x*3.4-wheel.w*14.));
    float beads=.56+.44*sin(off.x*19.1+off.y*6.3-t*6.2831853);
    return body*(.28+.52*churn)*beads*wheel.z;
  }
  vec3 llWaterRaft77(vec3 col,vec2 p,vec4 pose,vec4 shape,float t){
    if(shape.x<.001)return col;
    vec2 off=p-pose.xy;
    float a=dot(off,pose.zw),b=abs(dot(off,vec2(-pose.w,pose.z)));
    if(a>shape.z+.7||a< -shape.z-6.||b>shape.y+2.6)return col;
    float back=-a-shape.z;
    float arms=(1.-smoothstep(.07,.25,abs(b-shape.y-.26*max(0.,back))))*smoothstep(-.4,.24,back)*(1.-smoothstep(2.7,6.,back));
    float bow=(1.-smoothstep(.08,.24,abs(a-shape.z-.10)))*(1.-smoothstep(shape.y*.76,shape.y+.25,b));
    float sides=(1.-smoothstep(.05,.20,abs(b-shape.y)))*(1.-smoothstep(shape.z*.70,shape.z+.25,abs(a)));
    float pulse=.65+.35*sin(a*7.2+b*5.4-t*6.2831853);
    return llWaterFoam77(col,(arms*pulse*.65+bow*.55+sides*.28)*shape.x);
  }
  vec3 llWaterWake76(vec3 col,vec2 p,vec4 pose,float strength,float t){
    if(strength<.001)return col;
    vec2 off=p-pose.xy;
    float back=-dot(off,pose.zw);
    if(back<.28||back>8.5)return col;
    float side=abs(off.x*pose.w-off.y*pose.z);
    if(side>3.7)return col;
    float fade=smoothstep(.28,.95,back)*(1.-smoothstep(4.2,8.5,back));
    float arm=1.-smoothstep(.08,.28+.025*back,abs(side-(.48+.32*back)));
    float churn=(1.-smoothstep(.09,.32+.10*back,side))*(1.-smoothstep(1.6,4.3,back));
    float streak=.54+.46*sin(back*5.2-side*3.1-t*6.2831853);
    float amount=clamp((arm*(.30+.70*streak)+churn*.52)*fade*strength,0.,1.);
    return mix(col,vec3(.67,.82,.78),amount*.68);
  }
`, campCordonTrees202 = /* @__PURE__ */ new Map(), campRiverLarchRatio202 = null, campNeedleMat202 = null;
function campNeedleMaterial202() {
  if (campNeedleMat202) return campNeedleMat202;
  let mat = fi({ vertexColors: !0, side: oi }, 0.039, "spruce"), before = mat.onBeforeCompile;
  return mat.customProgramCacheKey = () => "river-tree-needles202", mat.onBeforeCompile = (q) => {
    before(q), q.vertexShader = q.vertexShader.replace("#include <common>", `#include <common>
attribute float needles202;varying float vNeedles202;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vNeedles202=needles202;`), q.fragmentShader = q.fragmentShader.replace("#include <common>", `#include <common>
varying float vNeedles202;`).replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
if(vNeedles202>.1 && !gl_FrontFacing)normal *= -1.0;
#endif`);
  }, campNeedleMat202 = mat;
}
function campCordonTreeArt202(type) {
  let geo = campCordonTrees202.get(type);
  if (geo) return geo;
  let b = new CampTimberBatch(), seed = campFloorSeed175("native tree silhouette202/" + type), larch = type === "larch", pine = type === "pine", height = larch ? 4.75 : pine ? 4.63 : 4.48, tint = larch ? ["#56633d", "#697747", "#78864c", "#8a9654", "#98a35c", "#a7ad66"] : pine ? ["#314735", "#3e5840", "#4c6541", "#576f48", "#65794e", "#788854"] : ["#233f33", "#315140", "#395944", "#4a684d", "#5d7653", "#6e845b"], bark = larch ? "#705b45" : pine ? "#70543e" : "#635440", lean = [pine ? 0.11 : 0.065, pine ? -0.075 : 0.034], axis = (t) => [lean[0] * t * t, height * t, lean[1] * t * t];
  campCookRod35(b, axis(0), axis(0.45), larch ? 0.134 : 0.143, 0.081, bark, 8), campCookRod35(b, axis(0.45), axis(1), 0.081, 0.012, bark, 7);
  let tiers = larch ? 8 : 6, spread = (p) => larch ? Math.pow(1 - p, 0.75) : pine ? Math.pow(1 - p, 0.66) : Math.pow(1 - p, 1.11), branches = [];
  for (let layer = 0; layer < tiers; layer++) {
    let t = layer / (tiers - 1), y = 0.255 + 0.665 * t, radius = (0.24 + (pine ? 0.9 : larch ? 0.96 : 1.03) * spread(t)) * (pine ? 0.74 + 0.26 * Math.sin(0.8 + t * 2.45) : 1), count = larch ? layer < 4 ? 7 : 5 : layer < 4 ? 5 : 4;
    for (let j = 0; j < count; j++) {
      let a = j * 6.2831853 / count + layer * 1.158 + (seed() - 0.5) * 0.31, length = radius * (0.74 + seed() * 0.31), pitch = (larch ? -0.1 : pine ? 0.019 : -0.17) * length;
      branches.push({ p: axis(y), dx: Math.cos(a), dz: Math.sin(a), length, pitch, t, layer, j, curl: 0.09 + seed() * 0.125 });
    }
  }
  for (let { p, dx: dx2, dz, length, pitch, layer } of branches) if (layer < (larch ? 6 : 3)) {
    let q = [p[0] + dx2 * length * 0.81, p[1] + pitch + 0.1 * length, p[2] + dz * length * 0.81];
    campCookRod35(b, p, q, length * 0.041, length * 7e-3, bark, 4);
  }
  let wood = b.ps.length / 3;
  function spray(A, L, R, T3, Q, color, k) {
    let c = tint[color], lit = tint[Math.min(5, color + 1)];
    b.face(A, L, Q, c, k * 0.93), b.face(A, Q, R, c, k * 0.99), b.face(L, T3, Q, lit, k * 1.025), b.face(Q, T3, R, c, k * 1.065);
  }
  for (let { p, dx: dx2, dz, length, pitch, t, layer, j, curl } of branches) {
    let at = (f, w, y = 0) => [p[0] + length * (f * dx2 - w * dz), p[1] + pitch * f + length * (curl * Math.sin(f * 2.72) + y), p[2] + length * (f * dz + w * dx2)];
    spray(at(0.06, 0, -0.06), at(0.39, -0.19), at(0.44, 0.21), at(0.85, 0, -0.028), at(0.51, 0, 0.16), j % 2, 0.98);
    let branchM = larch ? 3 : 2;
    for (let f = 0; f < branchM; f++) {
      let v = 0.28 + f * (larch ? 0.211 : 0.31);
      for (let s of [-1, 1]) {
        let w = s * (0.24 - f * 0.037) * (0.8 + 0.26 * seed()), tip = at(v + 0.245, w, 5e-3), e = at(v + 0.08, w * 0.82, 0.023), c = 1 + (j + f + layer) % 4, k = 0.93 + seed() * 0.14;
        if (larch) spray(at(v - 0.095, 0), e, at(v + 0.2, w * 0.19, -0.033), tip, at(v + 0.123, w * 0.54, 0.081), c, k);
        else {
          let grip = at(v - 0.09, 0), ridge = at(v + 0.12, w * 0.48, 0.083);
          b.face(grip, e, ridge, tint[c], k * 0.97), b.face(ridge, e, tip, tint[Math.min(5, c + 1)], k);
        }
      }
    }
    spray(at(0.51, 0), at(0.79, -0.09), at(0.79, 0.11), at(1.08, 0, -0.012), at(0.84, 8e-3, 0.08), 2 + j % 2, 1.04);
  }
  let end = axis(1), upper = axis(0.901);
  for (let i = 0; i < 7; i++) {
    let a = i * 0.8976, u = 0.132 + seed() * 0.066;
    b.face(upper, [upper[0] + Math.cos(a) * u, upper[1] + 0.075, upper[2] + Math.sin(a) * u], end, tint[2 + i % 3]);
  }
  geo = new ke(), geo.setAttribute("position", new ce(b.ps, 3)), geo.setAttribute("color", new ce(b.cs, 3)), geo.computeVertexNormals();
  let normal = geo.attributes.normal, sway = new Float32Array(normal.count), mask = new Float32Array(normal.count);
  for (let i = 0; i < normal.count; i++) {
    let y = b.ps[i * 3 + 1] / height, f = Math.max(0, Math.min(1, (y - 0.18) / 0.82));
    if (i >= wood) {
      let x = normal.getX(i) * 0.62, Y = Math.abs(normal.getY(i)) + 0.4, z = normal.getZ(i) * 0.62, d = Math.hypot(x, Y, z) || 1;
      normal.setXYZ(i, x / d, Y / d, z / d), mask[i] = 1, sway[i] = f * f * (0.64 + 0.36 * Math.sin(f * 1.9));
    } else sway[i] = f * f * 0.31;
  }
  return geo.setAttribute("aSway", new ce(sway, 1)), geo.setAttribute("needles202", new ce(mask, 1)), geo.computeBoundingBox(), geo.computeBoundingSphere(), geo.boundingSphere.radius += 0.125, campCordonTrees202.set(type, geo), geo;
}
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
function campNeedleStand202(rows, name, type) {
  let mesh = new ze(campCordonTreeArt202(type), campNeedleMaterial202(), Math.max(1, rows.length)), m = new vt(), q = new pe(), s = new T(), p = new T();
  for (let i = 0; i < rows.length; i++) {
    let r = rows[i];
    p.set(r.x, 0, r.z), q.setFromAxisAngle(Xt.DEFAULT_UP, r.rot), s.set(r.s, r.s * (1 + i * 53 % 10 * 0.03), r.s), mesh.setMatrixAt(i, m.compose(p, q, s));
  }
  return mesh.count = rows.length, mesh.name = name, mesh.castShadow = mesh.receiveShadow = !0, mesh.computeBoundingSphere(), mesh;
}
function riverDryBay235(legacy) {
  if (!legacy) return null;
  let root = new rt(), b = new CampTimberBatch(), finish = [], face = b.face;
  root.position.set(-27.12, 0, -34.96), root.name = "Речной двор · сушильный навес", root.visible = !1;
  let seed = 7841, stamp = [0, 0, 0, 0], rnd = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, tag = (k = 0, a = 0) => stamp = [k, a, rnd() * 7, rnd() * 7];
  b.face = function(...q) {
    face.apply(this, q);
    for (let n = 0; n < 3; n++) finish.push(...stamp);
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
