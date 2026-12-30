// @camp-part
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
    this.receipt = document.createElement("strong");
    this.receipt.className = "cl-reward";
    this.receipt.hidden = true;
    note.append(this.receipt);
    let strip = this.openingStrip = document.createElement("ol");
    strip.className = "cl-trail205", strip.hidden = !0;
    for (let i = 0; i < campOpeningTitles205.length; i++) strip.appendChild(document.createElement("li"));
    note.prepend(strip), parent.appendChild(note), this.note = note, this.icon = note.querySelector(".cl-picture"), this.title = note.querySelector("b"), this.body = note.querySelector("span"), this.dismiss = note.querySelector(".cl-dismiss"), this.map = note.querySelector(".cl-map"), this.solo = note.querySelector(".cl-solo"), this.solo.addEventListener("click", () => {
      if (this.current === "guide" && !this.solo.hidden && this.canOfferCrew?.()) {
        this.hide();
        this.guidePage(false, true);
        return;
      }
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
        // The crew can finish a part between pointerdown and click. Always
        // honour the journal button, never substitute a different walk.
        const plan = sameGuideStep(this.shownGuide, live) && live.plan;
        this.hide();
        if (!plan || !this.walkFirstBench62?.(plan)) this.guidePage(!!plan);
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
        live.action === "reward" ? campJournalGrant(g, live.chapter) && (save(), pt.play("quest_complete")) : live.action === "iron" ? live.plan.quotedPrice === shown.plan.quotedPrice && live.plan.quotedCount === shown.plan.quotedCount && campBuyIron(g,shown.plan) && (save(), pt.play("merchant_bell", { vol: 0.65 })) : live.plan?.spot && !this.walkFirstBench62?.(live.plan) && (this.routeIssueUntil = performance.now() + 2400), this.timer = 0;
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
    showWorkBar(this.note, null);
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
    if (!seen.guests && h.x < -125 && g.campJournal.stamped < campJournalChapters.length && TrailLogic.get(g)?.stage) return aim("guests");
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
    if (g.campJournal.guide && (this.lastTool !== g.axe.target || this.lastFunds !== g.coins ||
        this.lastCargo !== g.bag.length || this.lastBuilt !== g.stats.builds.length || this.lastSold !== g.stats.sold)) {
      this.lastTool = g.axe.target;
      this.lastFunds = g.coins;
      this.lastBuilt = g.stats.builds.length;
      this.lastSold = g.stats.sold;
      this.timer = 0;
    }
    if (this.lastCargo !== g.bag.length) {
      this.lastCargo = g.bag.length;
      if (this.current === "stock" || this.current === "timber") this.timer = 0;
    }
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
        this.receipt.hidden = message.key !== "letter";
        if (!this.receipt.hidden) {
          const coins = campJournalChapters[index-1].reward;
          this.receipt.textContent = "+" + coins;
          this.receipt.setAttribute("aria-label", estateWords("За главу получено монет · ", "Chapter reward in coins · ") + coins);
        }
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
        this.map.hidden = !message.action;
        showWorkBar(this.note, message);
        const crew = this.canOfferCrew?.();
        this.note.classList.toggle("cl-offer", !!crew);
        this.solo.hidden = !crew;
        if (crew) campTownText46(this.solo, estateWords("Артель", "Crew"));
        g.estateLessonTarget = campGoalFromLesson228(g, {route:{action:"route",plan:message.plan}});
      }
      g.estateLessonKey = message.key;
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
    </div></article><div class="cc-footer"><button type="button" class="sea-next" data-cc-expedition>${expeditionEntry(g,w)} ›</button><button type="button" class="fb-chronicle" data-cc-book>${w("Фотоальбом лесничего", "Ranger’s photo album")} · ${campPhotoCount(g)}/3</button><button type="button" data-cc-back>${w("Вернуться в лагерь", "Back to camp")}</button>
    <a data-cc-card aria-disabled="true" download="Lesnoy-Lager-postcard.png">${w("Сохранить открытку", "Save postcard")}</a></div><p class="cc-status" role="status"></p>`, "cc-sheet");
  journal.overlay.sheetInvoker = journal.button, wrap.querySelector(".cc-cover").style.backgroundImage = campJournalArtUrl("ranger-guestbook"), wrap.querySelector("[data-cc-book]").addEventListener("click", () => journal.overlay.openCampPhotoBook()), wrap.querySelector("[data-cc-back]").addEventListener("click", () => journal.overlay.closeSheet());
  wrap.querySelector("[data-cc-expedition]").onclick=()=>journal.overlay.openExpedition();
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
  if (g.campJournal.stamped !== campJournalChapters.length || current?.awarded || campPhotoCount(g) !== 3) return !1;
  let awarded = { pictures: current.pictures, awarded: !0 };
  return campPhotoBookCache.set(awarded, awarded), g.campJournal.photoBook = awarded, g.coins += campPhotoBookAward, g.stats.earned += campPhotoBookAward, !0;
}
function campPhotoSeriesScore(book) {
  return campPhotoSubjects.reduce((total, kind) => total + (book?.pictures[kind]?.score || 0), 0);
}
function campPhotoStars(score) {
  return "★".repeat(score) + "☆".repeat(3 - score);
}
async function campPhotoMakePrint(book, ru2) {
  let slides = await Promise.all(campPhotoSubjects.map(async (kind) => {
    let image = new Image();
    return image.src = book.pictures[kind].image, await image.decode(), image;
  })), canvas = document.createElement("canvas");
  canvas.width = 1440, canvas.height = 640;
  let c = canvas.getContext("2d"), ink = "#2b4239", paper = "#f2ead6", brown = "#8a6845", lang = ru2 ? 0 : 1;
  if (c.fillStyle = paper, c.fillRect(0, 0, 1440, 640), c.strokeStyle = "#b6a17c", c.lineWidth = 2, c.strokeRect(21, 21, 1398, 598), c.fillStyle = ink, c.font = "bold 22px Georgia,serif", c.fillText(ru2 ? "ЛЕСНОЙ ЛАГЕРЬ" : "FOREST CAMP", 56, 75), c.textAlign = "right", c.font = "20px Georgia,serif", c.fillText(ru2 ? "Фотоальбом лесничего" : "The ranger’s photo album", 1384, 75), c.textAlign = "left", c.font = "bold 55px Georgia,serif", c.fillText(ru2 ? "Семья на опушке" : "Family at the forest edge", 54, 147), campPhotoSeriesScore(book) === 9) {
    c.save(), c.translate(1354, 130), c.strokeStyle = "#946c28", c.fillStyle = "#ead69d", c.beginPath();
    for (let i = 0; i < 24; i++) {
      let a = i * Math.PI / 12 - Math.PI / 2, r = i % 2 ? 24 : 29;
      i ? c.lineTo(r * Math.cos(a), r * Math.sin(a)) : c.moveTo(0, -r);
    }
    c.closePath(), c.fill(), c.stroke(), c.beginPath(), c.arc(0, 0, 19, 0, Math.PI * 2), c.stroke(), c.fillStyle = "#745325", c.textAlign = "center", c.font = "bold 15px Georgia,serif", c.fillText("9/9", 0, 5), c.restore(), c.fillStyle = brown, c.textAlign = "right", c.font = "bold 23px Georgia,serif", c.fillText(ru2 ? "Золотая серия" : "Gold series", 1309, 137), c.textAlign = "left";
  }
  return slides.forEach((im2, i) => {
    let x = 54 + i * 451, w = 432, h = 288;
    c.fillStyle = "#fff9e9", c.fillRect(x - 5, 181, w + 10, h + 52), c.strokeStyle = "#bdab8d", c.lineWidth = 1, c.strokeRect(x - 5, 181, w + 10, h + 52), c.fillStyle = "#334735", c.fillRect(x, 186, w, h);
    let fit = Math.min(w / im2.width, h / im2.height);
    c.drawImage(im2, x + (w - im2.width * fit) / 2, 186 + (h - im2.height * fit) / 2, im2.width * fit, im2.height * fit), c.fillStyle = ink, c.font = "bold 25px Georgia,serif", c.fillText(campPhotoNames[campPhotoSubjects[i]][lang], x + 9, 507, 290), c.fillStyle = brown, c.font = "21px sans-serif", c.textAlign = "right", c.fillText(campPhotoStars(book.pictures[campPhotoSubjects[i]].score), x + w - 8, 506), c.textAlign = "left";
  }), c.fillStyle = brown, c.font = "bold 23px Georgia,serif", c.fillText(ru2 ? "Знак натуралиста" : "Naturalist’s badge", 55, 577), c.textAlign = "right", c.fillStyle = ink, c.font = "20px Georgia,serif", c.fillText(ru2 ? "Егерская тропа · три полевых снимка" : "Wildlife trail · three field photographs", 1384, 577), new Promise((ok, fail) => canvas.toBlob((blob) => blob ? ok(blob) : fail(Error("PNG")), "image/png"));
}
function campPhotoBookOpen(journal, focusKind) {
  let g = journal.g;
  if (g.campJournal.stamped !== campJournalChapters.length) return !1;
  let hud = journal.overlay, w = estateWords, ru2 = qa() === "ru", lang = ru2 ? 0 : 1, count = campPhotoCount(g), book = g.campJournal.photoBook, pics = book?.pictures || {}, awarded = !!book?.awarded, selected = campPhotoSubjects.includes(focusKind) ? focusKind : campPhotoSubjects.find((kind) => !pics[kind]) || "stag", available = TrailLogic.get(g)?.stage === 2, near = available && TrailLogic.watchNear(g), wrap = hud.mountSheet("photo-book", '<i class="camp-photo-emblem" aria-hidden="true"></i>', w("Фотоальбом лесничего", "Ranger’s photo album"), `
    <section class="fb-page"><div class="fb-heading"><h3>${w("Семья на опушке", "Family at the forest edge")}</h3><b aria-label="${w("Снимков собрано", "Photographs collected")}">${count} / 3</b></div>
    <div class="fb-frame"><div class="fb-photo"><img hidden alt=""><i aria-hidden="true"></i></div>
    <div class="fb-caption"><strong></strong><span></span></div></div>
    <div class="fb-picks" role="group" aria-label="${w("Выбрать животное", "Choose an animal")}"></div>
    <p class="fb-note"></p>
    <div class="fb-reward"><span></span><button type="button" data-fb-claim hidden></button><a data-fb-print download="Lesnoy-Lager-photo-album.png" hidden></a></div>
    </section><button type="button" class="fb-go" data-fb-go></button><p class="fb-msg" role="status"></p>`, "fb-sheet");
  hud.sheetInvoker = journal.button;
  let q = (s) => wrap.querySelector(s), picks = q(".fb-picks"), reward = q(".fb-reward"), claim = q("[data-fb-claim]"), print = q("[data-fb-print]"), go2 = q("[data-fb-go]"), sprite = campJournalArtUrl("trail-observation-deer");
  function sample(kind) {
    let specimen = document.createElement("i");
    return specimen.setAttribute("aria-hidden", "true"), specimen.className = "fb-specimen", specimen.style.backgroundImage = sprite, specimen.style.backgroundPosition = "0 " + campPhotoSubjects.indexOf(kind) * 50 + "%", specimen;
  }
  for (let kind of campPhotoSubjects) {
    let choice = document.createElement("button");
    if (choice.type = "button", choice.dataset.fbKind = kind, pics[kind]) {
      let thumb = new Image();
      thumb.src = pics[kind].image, thumb.alt = "", choice.appendChild(thumb);
    } else choice.appendChild(sample(kind));
    let label = document.createElement("span");
    label.textContent = campPhotoNames[kind][lang], choice.appendChild(label), choice.setAttribute("aria-label", label.textContent + " · " + (pics[kind] ? pics[kind].score + w(" из 3", " out of 3") : w("ожидает снимка", "awaiting a photograph"))), picks.appendChild(choice);
  }
  function paint(kind) {
    selected = kind;
    let p = pics[kind], portrait = q(".fb-photo"), photo = portrait.querySelector("img");
    for (let choice of picks.children) choice.setAttribute("aria-pressed", String(choice.dataset.fbKind === kind));
    portrait.classList.toggle("fb-missing", !p), portrait.querySelector("i")?.remove(), p ? (photo.src = p.image, photo.alt = w("Снимок из вашего лагеря", "Photograph from your camp") + " · " + campPhotoNames[kind][lang]) : (photo.removeAttribute("src"), portrait.appendChild(sample(kind))), photo.hidden = !p, q(".fb-caption strong").textContent = campPhotoNames[kind][lang];
    let quality = q(".fb-caption span");
    quality.textContent = p ? campPhotoStars(p.score) : w("Место для снимка", "Awaiting photograph"), quality.setAttribute("aria-label", p ? p.score + w(" из 3 звёзд", " out of 3 stars") : quality.textContent), q(".fb-note").textContent = campPhotoNotes[kind][lang], go2.disabled = !available, go2.textContent = available ? near ? p ? w("Переснять у навеса", "Retake at the hide") : w("Открыть камеру", "Open camera") : w("К смотровому навесу", "Walk to the hide") : w("Смотровой навес закрыт", "Observation hide closed");
  }
  if (picks.addEventListener("click", (e) => {
    let choice = e.target.closest("[data-fb-kind]");
    choice && paint(choice.dataset.fbKind);
  }), paint(selected), reward.classList.toggle("fb-earned", awarded), q(".fb-reward span").textContent = awarded ? w("✓ Знак натуралиста", "✓ Naturalist’s badge") : w("Знак натуралиста", "Naturalist’s badge"), count === 3 && !awarded)
    claim.hidden = !1, claim.textContent = w("Получить ", "Claim ") + campPhotoBookAward + w(" монет", " coins"), claim.onclick = () => {
      campPhotoTakeAward(g) && (journal.save(), pt.play("quest_complete"), campPhotoBookOpen(journal, selected));
    };
  else if (awarded) {
    if (count === 3) {
      let points = campPhotoSeriesScore(book), series = document.createElement("small");
      series.className = "fb-series", series.textContent = (points === 9 ? w("Золотая серия", "Gold series") : w("Золотая серия за три кадра по ★★★", "Gold series for three ★★★ shots")) + " · " + points + "/9", reward.appendChild(series), reward.classList.toggle("fb-gold", points === 9), print.hidden = !1, print.textContent = w("Сохранить лист", "Save photo sheet"), print.setAttribute("aria-disabled", "true");
      let url = "", observer = new MutationObserver(() => {
        wrap.isConnected || (url && URL.revokeObjectURL(url), observer.disconnect());
      });
      observer.observe(wrap.parentNode, { childList: !0 }), campPhotoMakePrint(book, ru2).then((blob) => {
        wrap.isConnected && (url = URL.createObjectURL(blob), print.href = url, print.removeAttribute("aria-disabled"));
      }).catch(() => {
        wrap.isConnected && (q(".fb-msg").textContent = w("Не удалось открыть снимки. Откройте альбом ещё раз.", "Could not load the photographs. Reopen the album to retry."));
      });
    }
  } else {
    let pledge = document.createElement("small");
    pledge.textContent = w("За три портрета · ", "Three portraits · ") + campPhotoBookAward + w(" монет", " coins"), reward.appendChild(pledge);
  }
  return go2.onclick = () => {
    if (available) {
      if (TrailLogic.watchNear(g)) {
        hud.openCampPhoto && (hud.closeSheet(), hud.openCampPhoto(selected));
        return;
      }
      journal.navigateToTask?.({ spot: TrailLogic.watchSpot }) ? (g.journeyWalk.photoSubject = selected, hud.closeSheet()) : q(".fb-msg").textContent = w("Сейчас к навесу нет прохода. Завершите текущее действие и попробуйте ещё раз.", "There is no path to the hide right now. Finish your current activity and try again.");
    }
  }, !0;
}
function campJournalRestore(raw) {
  const stamped = restoredIndex(raw);
  const state = { stamped, trade: stamped >= 3 && Object.hasOwn(campJournalTrades, raw?.trade) ? raw.trade : "" };
  if (stamped >= 6) state.settlementPage = true;
  if (stamped >= 8) state.freightPage = true;
  if (stamped > 0 && stamped < campJournalChapters.length && raw?.guide === true) state.guide = true;
  if (chapterSupply(raw) && stamped === raw.stamped) state.supply = raw.supply;
  if (stamped === campJournalChapters.length) {
    const keepsake = campChronicleRecord(raw?.keepsake);
    const photoBook = campPhotoBookRestore(raw?.photoBook);
    if (keepsake) state.keepsake = keepsake;
    if (photoBook) state.photoBook = photoBook;
  }
  return state;
}
function campJournalValue(g, key) {
  let task = campJournalActions[key], total = task.total || 1, current = task.build ? g.isBuilt(task.build) : task.read(g);
  return Math.min(total, Math.max(0, Math.floor(Number(current) || 0)));
}
function campJournalGrant(g, index) {
  return grantChapter(g, index, campJournalActions, campJournalValue, campChronicleSnapshot);
}
var campJournalIcon = hi('<path d="M14 12 49 7 Q53 6 54 11 L56 49 21 56 Q12 57 11 49 L9 20 Q8 14 14 12Z" fill="#6c4b2a"/><path d="m17 48 35-6 1 7-35 6q-5 1-5-3t4-4Z" fill="#fae6b2"/><path d="m15 11 32-5q4 0 5 4l2 31-36 6q-4 0-6 3L9 18q0-5 6-7Z" fill="#53765a"/><path d="m17 13 2 30" stroke="#a7bd84" stroke-width="2"/><path d="m34 14 7 8-3 1 7 7-18 3 5-9-3 1Z" fill="#f0c771" stroke="#344c39" stroke-width="1.8"/><path d="m36 31 .5 4" stroke="#e2b778" stroke-width="2.5"/><path d="m22 54 1 6 3-3 3 1-1-5" fill="#d37149" stroke-width="2"/>'), campJournalShort = {
  wharfStore: ["Грузовой склад", "Freight warehouse"],
  trainCash: ["Первый поезд", "First train"],
  doubleRail: ["Второй вагон", "Second wagon"],
  benches: ["Скамьи", "Benches"],
  bunkhouse: ["Дом бригады", "Bunkhouse"],
  chair: ["Кресло на кордон", "Outpost chair"],
  chop: ["Срубить сосну", "Fell a pine"],
  unload: ["На склад", "Stock logs"],
  sale: ["К кассе", "To the till"],
  bench: ["К верстаку", "Workbench"],
  birch: ["В березняк", "Birch trail"],
  saw: ["Лесопилка", "Sawmill"],
  plank: ["Распилить бревно", "Saw a log"],
  hut: ["Дом лесоруба", "Crew hut"],
  lodge: ["Дом охотника", "Hunter lodge"],
  spin: ["Прялка", "Spinning hut"],
  oak: ["В дубраву", "Oak gate"],
  road: ["Дорога к реке", "River road"],
  joinery: ["Цех", "Mill"],
  table: ["Доставить стол", "Deliver table"],
  outpost: ["Кордон", "Outpost"],
  barge: ["Спустить баркас", "Launch barge"],
  maple: ["Доставить клён", "Deliver maple"],
  train: ["Узкоколейка", "Timber rail"],
  factory: ["Мебельный цех", "Build the works"],
  export: ["Экспорт", "Export furniture"],
  ranger: ["Пост", "Lookout"],
  tours: ["Экскурсии", "Tours"],
  hall: ["Гостевой дом", "Guest hall"]
};
function campJournalLabel(g, chapter, counts, k) {
  if(!chapter && g.expedition?.started && expeditionZone(g)) {
    const stage=expeditionStage(g);
    if(stage===11) return g.expedition.casting?(k?"Casting":"Отливка"):g.mine184.phase?(k?"Iron ":"Руда ")+Math.min(6,g.mine184.haul.store.iron)+"/6":k?"Mine":"Штольня";
    if(stage===12 && !g.port160.open) return k?"Wharf":"Причал";
    return (k?["First cargo","Overseas","Fleet","Route open"]:["Первый рейс","За океан","Флот","Путь открыт"])[stage-12];
  }
  if (!chapter && g.campJournal.stamped === campJournalChapters.length && !g.campJournal.photoBook?.awarded) {
    let n = campPhotoCount(g);
    return n === 3 ? k ? "Badge ready" : "Знак готов" : (k ? "Photos " : "Фото ") + n + "/3";
  }
  if (!chapter) return k ? "Journal" : "Дневник";
  let position = chapter.tasks.findIndex((key2, i) => counts[i] < (campJournalActions[key2].total || 1));
  if (position < 0) return (k ? "Claim +" : "Награда +") + chapter.reward;
  let key = chapter.tasks[position], task = campJournalActions[key];
  if (key === "unload" && collectOpeningLogs(g) && !g.onPad(g.pads.get("pad_wood")))
    return (k ? "Logs " : "Брёвна ") + g.bagCount("log") + "/" + firstDelivery(g);
  if (chapter === campJournalChapters[3] && task.build) {
    let actual = campJourneySite(g, task.build);
    if (actual === "warehouse2") return k ? "Warehouse II" : "Склад II";
    if (actual === "sawmill2") return k ? "Sawmill II" : "Пилорама II";
  }
  if (key === "doubleRail") {
    let d = RailLogic.visual(g);
    return d && d.trips < 4 ? (k ? "Timber runs " : "Лесовозы ") + d.trips + "/4" : k ? "Second wagon" : "Второй вагон";
  }
  if (key === "export") {
    let d = FactoryLogic.visual(g);
    return RailLogic.visual(g)?.furniture ? k ? "Order on train" : "Мебель в пути" : d && (d.ready.length || d.veneerOrder?.phase === "packed") ? k ? "To the train" : "Мебель в вагон" : d?.sampleBuffet ? k ? "Wharf order" : "Заказ пристани" : k ? "Buffet sample" : "Образец буфета";
  }
  if (key === "trainCash") {
    let d = RailLogic.visual(g);
    return d?.bank ? k ? "Station till" : "Касса на мосту" : d?.cargo ? k ? "Train en route" : "Поезд в пути" : d?.stage >= 2 ? (k ? "Cedar " : "Кедр ") + Math.min(4, d.stock) + "/4" : k ? "Build the depot" : "Построить депо";
  }
  if (key === "chair") {
    let d = SettlementLogic.siteState(g);
    if (d?.carry) return k ? "To the outpost" : "Кресло на кордон";
    if (d?.ready) return k ? "Collect chair" : "Забрать кресло";
    if (d)
      return d.oak < 2 ? (k ? "Oak " : "Дуб ") + d.oak + "/2" : d.leather < 2 ? (k ? "Leather " : "Кожа ") + d.leather + "/2" : k ? "Upholstering" : "Обивка кресла";
  }
  if (key === "barge" || key === "maple") {
    let d = HarborLogic.visual(g);
    if (d)
      return d.stage < 2 ? d.stage ? k ? "Barge hull" : "Корпус баркаса" : k ? "Build the jetty" : "Строим причал" : d.travel ? k ? "On the river" : "На переправе" : d.work > 0 ? k ? "Maple cabinet" : "Сборка шкафа" : d.side === "maple" ? (k ? "Maple " : "Клён ") + d.cargo + "/4" : d.cargo === 4 ? k ? "Deliver maple" : "Клён в мастерскую" : k ? "Board the barge" : "На баркас";
  }
  return key === "bench" && g.stats.sold < 4 ? (k ? "Sell " : "Продать ") + g.stats.sold + "/4" : key === "market" ? (k ? "Sell " : "Продать ") + counts[position] + "/10" : task.build && g.builds.get(task.build)?.state === "building" ? k ? "Building…" : "Строится…" : campJournalShort[key][k] + (task.total ? " " + counts[position] + "/" + task.total : "");
}
var campJournalArt = /* @__PURE__ */ new Map();
function campJournalArtUrl(id2) {
  return campJournalArt.has(id2) || campJournalArt.set(id2, 'url("' + new URL(campSceneArt(id2), document.baseURI).href + '")'), campJournalArt.get(id2);
}
function campJourneySite(g, target) {
  let id2 = target;
  for (let depth = 0; depth < 8; depth++) {
    let site = g.builds.get(id2), def = g.buildDef(id2);
    if (site?.state !== "locked" || !def) return id2;
    if (g.builds.has(def.unlock) && !g.isBuilt(def.unlock)) {
      id2 = def.unlock;
      continue;
    }
    if (def.minLevel && g.level < def.minLevel) {
      let next = B.builds.filter((b) => b.xp > 0 && g.builds.get(b.id)?.state === "holo").sort((a, b) => {
        let effort = (b3) => {
          let r = g.remaining(b3.id);
          return (Math.max(0, r.coins - g.coins) + Object.entries(r.items).reduce((n, [k, v]) => n + 10 * Math.max(0, v - g.bagCount(k) - CampStock.count(g, k)), 0)) / b3.xp;
        };
        return effort(a) - effort(b) || a.coins - b.coins;
      })[0];
      if (next) return next.id;
    }
    return id2;
  }
  return id2;
}
var campJourneySiteTitles = {
  warehouse2: ["Расширьте склад", "Expand the warehouse"],
  sawmill2: ["Улучшите лесопилку", "Upgrade the sawmill"],
  lodge: ["Охотничий дом", "Hunting lodge"],
  spinning: ["Прядильня", "Spinning hut"],
  gate_oak: ["Ворота в дубраву", "Oak grove gate"]
};
function campJourneyTitle(id2) {
  let pair = campJourneySiteTitles[id2];
  return pair ? estateWords(...pair) : estateBld(id2);
}
var campJourneyBenefits = {
  bunkhouse: ["Обжитый дом даёт вторую бригаду. Она возит сырьё к реке.", "The furnished house brings a second crew to haul river supplies."],
  outpost: ["На кордоне откроются промысел и обивочное дело.", "The outpost unlocks trapping and upholstery."],
  saw: ["Носильщик начнёт возить брёвна со склада к пиле.", "A porter will carry logs from storage to the saw."],
  hut: ["Лесоруб будет рубить деревья и складывать брёвна, пока вы торгуете.", "A woodcutter will fell trees and stock the log pile while you trade."],
  lodge: ["Здесь мясо коптят на дровах и продают дороже.", "Smoke meat here with firewood to sell it for more."],
  spin: ["Принеси шерсть к прялке. Готовая пряжа появится на соседнем настиле.", "Bring wool to the spinning wheel. Finished yarn goes to the output rack."],
  oak: ["За воротами растут дубы. Их древесина пригодится речной столярке.", "Oaks grow beyond the gate. The river joinery will need their timber."]
};
function campRiverHeld(g, item) {
  return campOrderActive(g)?.goods[item] || 0;
}
function campRiverBagSpare(g, item) {
  return Math.max(0, g.bagCount(item) - campRiverHeld(g, item));
}
function campRiverPile(g, pad, item, owner = null) {
  if (!pad?.built || !pad.stock.includes(item)) return 0;
  if (pad.spot.id === "saw_out" && campWoodKinds38.includes(item)) {
    let claims = estateFetchClaims(g.workers), row = (owner === "road" ? campPlankShelf59(g, owner) : claims.planks59 || campPlankShelf59(g))[item];
    return Math.max(0, row.free + (owner === "home" ? row.home : 0) - (claims.stock.get("saw_out|" + item) || 0));
  }
  let ticket = Math.max(0, campRiverHeld(g, item) - g.bagCount(item));
  return Math.max(0, CampStock.free(g, pad, item) - ticket - estatePlannedPickup(g, pad.spot.id, item));
}
function campRiverRoadBoards(g, take = !1) {
  let have = 0;
  for (let item of Object.values(Yc).sort((a, b) => (nt.prices[a] || 0) - (nt.prices[b] || 0))) {
    let bag = g.bagCount(item) ? campPlankBagQty59(g, item, "road") : 0, pad = g.pads.get("saw_out"), pile = campRiverPile(g, pad, item, "road");
    if (take && bag) {
      let slot = g.bag.lastIndexOf(item);
      return g.bag.splice(slot, 1), { item, slot };
    }
    if (take && pile) {
      let slot = pad.stock.lastIndexOf(item);
      return pad.stock.splice(slot, 1), { item, slot, pad: pad.spot.id };
    }
    have += bag + pile;
  }
  return take ? null : have;
}
function campHomeBirch(g, take = !1) {
  let item = "plank_birch", out = g.pads.get("saw_out"), bag = g.bagCount(item) ? campPlankBagQty59(g, item, "home") : 0, pile = campRiverPile(g, out, item, "home");
  if (!take) return bag + pile;
  if (bag) {
    let slot = g.bag.lastIndexOf(item);
    return g.bag.splice(slot, 1), { item, slot };
  }
  if (pile) {
    let slot = out.stock.lastIndexOf(item);
    return out.stock.splice(slot, 1), { item, pad: out.spot.id, slot };
  }
  return null;
}
function campBenchRoute(g, town, r, { point, sales }) {
  let w = estateWords, home = SettlementLogic.spots.home, out = g.pads.get("saw_out"), inlet = g.pads.get("saw_in"), have = campHomeBirch(g), due = 4 - town.homeBirch, transit = campVillageReserved(town, "plank_birch"), rows = [{ kind: "plank_birch", total: 4, paid: town.homeBirch, have, short: Math.max(0, due - have - transit) }], wrap = (plan) => ({ ...plan, resources: rows, title: w("Две скамьи для дома", "Two bunkhouse benches"), river: !0, village: !0 }), go2 = (spot, label, reason, extra = {}) => wrap(point(spot, label, reason, extra)), wait = (reason) => wrap({ reason }), atPorch = Math.hypot(g.world.hero.x - home.x, g.world.hero.z - home.z) < 1.35;
  if (atPorch && (transit >= due || have >= due) && !r.carry && !(r.ready && !town.homeTables))
    return { ...wait(transit >= due ? w("Доски уже едут. Обоз разгрузится сам.", "The boards are on the way. The wagon unloads on its own.") : w("Доски уже есть. У крыльца плотник соберёт скамьи.", "The boards are ready. The carpenter fits the benches by the porch.")), porchWait: transit < due };
  if (!town.homeTables && r.ready && !r.carry && (have || transit >= due || atPorch))
    return atPorch ? { ...wait(w("Готовый стол перенесут со склада к крыльцу.", "The finished table will be fitted from stock.")), porchWait: !0 } : go2(home, w("К дому бригады", "To the bunkhouse"), w("У крыльца примут готовый стол со склада и свободные доски для скамей.", "At the porch, fit the finished table from stock and use free birch boards for benches."), { riverStop: "home" });
  if (!town.homeTables && r.ready && !r.carry) return go2(
    RiverLogic.spots.output,
    w("Забрать стол для дома", "Pick up the house table"),
    w("Стол уже собран. Погрузите его в столярке, чтобы отвезти вместе с берёзовыми досками к новому дому.", "The table is ready. Load it at the joinery, then bring it to the bunkhouse porch."),
    { riverStop: "output" }
  );
  if (have || r.carry) return go2(home, w("К дому бригады", "To the bunkhouse"), r.carry ? w("Отвезите готовый стол к крыльцу. Свободные берёзовые доски тоже пойдут на скамьи.", "Bring the table to the porch. Spare birch boards also go into the benches.") : w("У крыльца плотник возьмёт свободные берёзовые доски. Из каждой пары он собирает скамью.", "At the porch the joiner uses spare birch boards. Each pair makes one bench."), { riverStop: "home" });
  if (transit >= due) return go2(
    home,
    w("Встретить обоз", "Meet the wagon"),
    w("Доски уже погружены. Обоз доставит их к крыльцу.", "The boards are loaded. The wagon is bringing them to the porch."),
    { riverStop: "home" }
  );
  let birch = "log_birch";
  if (campRiverBagSpare(g, birch) && g.padRoom(inlet, birch)) return go2(inlet.spot, w("Берёзу к пиле", "Birch to the saw"), w("Передайте брёвна на вход лесопилки. Одно бревно даст одну доску для скамьи.", "Unload birch logs at the sawmill inlet. Each log yields a board for the benches."));
  if (out.stock.length >= out.cap) {
    if (!g.bagFull()) return go2(out.spot, w("Разгрузить выход", "Clear the outlet"), w("Выход лесопилки заполнен. Возьмите готовые доски, чтобы освободить место для берёзы.", "The saw outlet is full. Collect finished boards so the mill can cut birch."));
  } else if (inlet.stock.includes(birch) && g.sawWorking())
    return go2(home, w("К дому бригады", "To the bunkhouse"), w("Берёза у пилы. У крыльца можно принять доски сразу после распила.", "Birch is at the saw. Wait by the porch to fit boards as they become available."), { riverStop: "home" });
  if (g.bagFull()) {
    if (campOrderReady(g)) return wrap(sales());
    let drop = [...g.pads.values()].find((p) => p.built && !p.spot.out && g.bag.some((k) => campRiverBagSpare(g, k) && p.spot.accepts.includes(k) && g.padRoom(p, k)));
    if (drop) return go2(drop.spot, w("Освободить рюкзак", "Unload the pack"), w("Разгрузите рюкзак перед походом за берёзой.", "Make room in the pack before felling birch."));
    if (g.bag.some((k) => campRiverBagSpare(g, k) && ["ingot", ...Object.values(Yc)].includes(k))) return go2(RiverLogic.spots.depot, w("К речному складу", "To river stores"), w("Сдайте груз у реки, чтобы освободить место под брёвна.", "Unload supplies at the depot to make room for logs."), { riverStop: "depot" });
    if (campOrderActive(g)) {
      let at = campOrderSource(g);
      if (at && Number.isFinite(at.x)) return go2(at, at.label, at.hint, at.tree ? { trees: [at.tree] } : {});
    }
    return wait(w("Рюкзак полон. Сдайте товар на подходящий склад или завершите местный заказ.", "Your pack is full. Unload your goods or complete the local order."));
  }
  let hero = g.world.hero, trees = g.trees.filter((t) => t.kind === "birch" && t.state === "grown" && g.treeOpen(t)).sort((a, b) => Math.hypot(a.x - hero.x, a.z - hero.z) - Math.hypot(b.x - hero.x, b.z - hero.z));
  return trees.length ? go2(trees[0], w("За берёзой", "Fell a birch"), w("Для двух скамей нужны четыре берёзовые доски. Срубите берёзу и отнесите брёвна к лагерной пиле.", "The two benches need four birch boards. Fell a birch and carry the logs to the camp saw."), { trees }) : wait(w("Берёзовая роща отрастает. Носильщик тоже подвозит брёвна на лесопилку.", "Birches are regrowing. The porter also brings stored logs to the sawmill."));
}
function campChairJourney(g, point, sales) {
  let w = estateWords, d = SettlementLogic.siteState(g), R = RiverLogic.siteState(g);
  if (!d) return null;
  let spots = SettlementLogic.spots, bag = (k) => campRiverBagSpare(g, k), q = campVillageDispatchInfo(g), at = (pos, dist = 1.4) => Math.hypot(g.world.hero.x - pos.x, g.world.hero.z - pos.z) < dist, mat = (kind, paid, have) => ({ kind, total: 2, paid, have, short: Math.max(0, 2 - paid - have) }), board = campWoodPlan38(g, "bag"), log = ns[q.item || board], res = [
    mat("plank", d.oak, bag(board) + campChairReserved38(d) + q.available),
    mat("leather", d.leather, d.leatherRack + bag("leather") + (d.cargo?.leather || 0))
  ], panel = (plan) => ({ ...plan, river: !0, village: !0, recipe: !0, title: w("Кресло обивщика", "Upholstered chair"), resources: d.ready || d.carry ? [] : res }), go2 = (p, txt, why, stop = "", e = {}) => panel(point(p, txt, why, { riverStop: stop, ...e })), wait = (reason) => panel({ reason }), shop = (txt, why) => go2(spots.shop, txt, why, "shop");
  if (d.carry) return go2(spots.cordon, w("Доставить кресло", "Deliver the chair"), w("У входа лесничий примет кресло. За первый заказ он заплатит 850 монет и даст 6 самоцветов.", "Bring the chair to the outpost entrance for 850 coins and 6 gems."), "cordon");
  if (d.ready && R.carry) return go2(RiverLogic.spots.hall, w("Разгрузить стол", "Deliver the table"), w("Освободите тележку в столовой, затем заберите кресло.", "Deliver the table to the mess hall to free the cart for the chair."), "hall");
  if (d.ready) return shop(w("Забрать кресло", "Collect the chair"), w("Обивка готова. Заберите кресло в мастерской и отвезите его лесничему.", "Collect the upholstered chair at the workshop, then take it to the ranger."));
  if (!d.delivered && g.workers.list.some((x) => x.estateLoad === "chair")) return wait(w("Носильщик уже везёт кресло. Оплата поступит в кассу после доставки на кордон.", "The porter is taking the chair to the outpost. Collect the payment at the till."));
  let needsLeather = d.leather + d.leatherRack + bag("leather") + (d.cargo?.leather || 0) < 2;
  if (needsLeather && !d.rackOrder && !(d.rackLeft > 0)) return go2(spots.cordon, w("К раме кожевника", "Visit the curing frame"), w("Закажите у кожевника две кожи для кресла. Пока он работает, подготовьте доски.", "Order two cured hides for the chair. Prepare the planks while the tanner works."), "cordon");
  if (d.oak < 2 && bag(board) && d.oak + campChairReserved38(d) < 2 || d.leather < 2 && bag("leather"))
    return shop(w("Сдать обивщику", "Supply the upholsterer"), w("Мастер примет свободные материалы из рюкзака. Для кресла ему нужны две доски и две кожи.", "Deliver spare materials from your pack. The chair needs two planks and two leathers."));
  if (d.oak < 2 && !q.load && !d.villageRequest && q.need)
    return campVillageStation(g) ? { ...panel({
      label: q.units ? w("Отправить доски ×", "Send planks ×") + q.units : w("Заказать доски", "Request planks from the sawmill"),
      reason: q.units ? w("Обоз заберёт доски с выхода пилы и довезёт их до обивщика.", "The wagon collects the boards at the sawmill and delivers them to the upholsterer.") : w("Обоз дождётся свободных досок. После заявки можно заняться распилом брёвен.", "The wagon waits for free boards. Queue this run, then feed logs to the mill.")
    }), mapleAction: "boards", mapleQuote: campVillageQuote(q) } : shop(w("Доски для кресла", "Order chair planks"), w("Закажите у обивщика обоз с досками. На лесопилке погрузят свободные доски.", "Visit the upholsterer to order a wagon. Only spare planks will be loaded."));
  if (d.oak < 2 && d.villageRequest && !q.load && !q.available) {
    let inlet = g.pads.get("saw_in"), out = g.pads.get("saw_out");
    if (bag(log) && g.padRoom(inlet, log)) return go2(inlet.spot, w("Брёвна к пиле", "Feed logs to the saw"), w("Готовые доски подберёт заказанный обоз.", "The waiting wagon will collect the finished planks."));
    if (out.stock.length >= out.cap && !g.bagFull()) return go2(out.spot, w("Освободить выход пилы", "Clear the saw outlet"), w("Заберите готовые доски. Лесопилке нужно место для досок.", "Collect finished boards to make room for planks."));
    if (inlet.stock.includes(log) && out.stock.length < out.cap && g.sawWorking())
      return wait(w("Лесопилка пилит брёвна для обоза.", "Timber is at the saw for the requested wagon."));
    if (g.bagFull()) {
      if (campOrderReady(g)) return panel(sales());
      let p = [...g.pads.values()].find((p3) => p3.built && !p3.spot.out && g.bag.some((k) => bag(k) && p3.spot.accepts.includes(k) && g.padRoom(p3, k)));
      return p ? go2(p.spot, w("Разгрузить рюкзак", "Unload the pack"), w("Оставьте груз на подходящем складе и вернитесь за брёвнами.", "Unload at the matching store before gathering logs.")) : g.bag.some((k) => bag(k) && [...Object.values(Yc), "ingot"].includes(k)) ? go2(RiverLogic.spots.depot, w("К речному складу", "To river stores"), w("Сдайте свободные доски и металл у реки.", "Unload free boards and metal at the river depot."), "depot") : wait(w("Освободите в рюкзаке место под брёвна.", "Make room in the pack for logs."));
    }
    let h = g.world.hero, trees = g.trees.filter((t) => (!g.timberDepot38?.pick || t.kind === log.slice(4)) && t.state === "grown" && g.treeOpen(t)).sort((a, b) => Math.hypot(a.x - h.x, a.z - h.z) - Math.hypot(b.x - h.x, b.z - h.z));
    if (trees.length) return go2(trees[0], w("Срубить дерево", "Fell a tree"), w("Отнесите брёвна к пиле. Обоз отвезёт свободные доски в мастерскую.", "Feed the logs to the saw. The wagon takes the free boards to the workshop."), "", { trees });
  }
  if (needsLeather) {
    if (bag("hide")) return go2(spots.cordon, w("Отнести шкуры", "Deliver hides"), w("Оставьте свободные шкуры у рамы. Кожевник продолжит работу.", "Bring spare hides to the frame for curing."), "cordon");
    let msg = d.rackLeft > 0 ? w("Кожа натянута на раму. До готовности ", "The hide is on the frame. Ready in ") + Math.ceil(d.rackLeft) + w(" с.", "s.") : w("Заказ принят. Кордон готовит шкуры, кожевник примет их с промысла.", "Commission placed. The worker will cure the next hides caught at the outpost.");
    return at(spots.shop) ? wait(msg) : shop(w("К мастерской", "To the workshop"), msg);
  }
  return shop(w("К обивщику", "To the upholsterer"), d.oak >= 2 && d.leather >= 2 ? w("Мастер натягивает кожу на деревянный каркас. Заберите кресло, когда оно будет готово.", "The upholsterer fits leather to the wooden frame. Collect the chair when it is ready.") : w("Материалы в пути. Подождите обоза у мастерской.", "The supplies are on their way. Meet the wagon at the workshop."));
}
function campMapleJourney(g, point) {
  let w = estateWords, d = HarborLogic.visual(g);
  if (!d || d.stage !== 2) return null;
  let p = HarborLogic.spots, far = d.side === "maple", panel = (plan) => ({ ...plan, harbor: !0 }), info = HarborLogic.info(g), go2 = (spot, label, reason, stop = "") => panel(point(spot, label, reason, { riverStop: stop }));
  if (d.travel) return panel({ reason: w("Баркас в пути. Дневник покажет следующий шаг после швартовки.", "The barge is under way. Check the journal again after mooring.") });
  if (!far && d.work > 0) return panel({ reason: w("Столяр навешивает дверцы. Оплата за этот шкаф ", "The joiner is hanging the doors. This cabinet pays ") + ((d.shipments ? 560 + WharfLogic.bonus(g) : 750) + (d.qualityOrder ? 60 : 0)) + w(" монет. Осталось ", " coins. Time left ") + Math.ceil(d.work) + w(" с.", "s.") });
  if (far && d.cargo < 4 && d.trees.every((seconds) => seconds > 0))
    return panel({ reason: w("Роща отрастает. Первый клён будет готов через ", "The grove is regrowing. The next maple is ready in ") + Math.ceil(Math.min(...d.trees)) + w(" с.", "s.") });
  if (far && d.cargo < 4) return go2(info.target, w("К золотистому клёну", "Fell a golden maple"), w("От каждого дерева бригада грузит в баркас два бревна. Сейчас на борту ", "Each tree yields two logs for the boat. Aboard now ") + d.cargo + "/4.", "mapleTree");
  if (!far && d.cargo === 4) return go2(p.workshop, w("Доставить клён", "Deliver the maple"), w("Везите четыре бревна к мастерской. Из них столяр соберёт двустворчатый шкаф.", "Take four logs to the workshop. The joiner will make a double-door cabinet."), "shop");
  let station = typeof campFerryStation == "function" && campFerryStation(g);
  if (station === "maple" && far && d.cargo === 4 && !d.lashed)
    return { ...panel({ label: w("Открыть ведомость груза", "Open cargo manifest"), reason: w("Закрепите брёвна и получите +60 монет за шкаф. В ведомости можно отчалить и без крепления.", "Secure the logs for +60 coins on the cabinet. The manifest also lets you sail without securing them.") }), mapleAction: "manifest", mapleQuote: "maple" };
  if (station === d.side && typeof HarborLogic.castOff == "function")
    return { ...panel({ label: far ? w("Отдать швартовы", "Cast off for home") : w("На Кленовый берег", "Sail to Maple Bank"), reason: far ? w("Четыре бревна на борту. В судовой ведомости можно закрепить груз перед обратным рейсом.", "Four logs are aboard. Open the boat manifest to lash the load before the return trip.") : w("Баркас у причала. На дальнем берегу срубите два золотистых клёна.", "The barge is moored. Fell two golden maples on the far bank.") }), mapleAction: "sail", mapleQuote: d.side };
  let berth = far ? p.landing : p.dock, canSail = typeof HarborLogic.castOff == "function";
  return go2(
    canSail ? { x: berth.x - 2.4, z: berth.z + (far ? -0.5 : 0.65) } : info.target,
    far ? w("К баркасу с грузом", "Meet the loaded barge") : w("К швартовым", "To the mooring"),
    far ? w("Груз собран. Вернитесь к баркасу, чтобы закрепить брёвна или сразу идти домой.", "The hold is full. Meet the boat to lash the logs or return home.") : info.detail,
    "manifest"
  );
}
function campRiverJourney(g, key, choice, { point, sales, produce }) {
  let r = RiverLogic.siteState(g), port = key === "barge" || key === "shipTable", freight = key === "freightSite", village = freight || port || key === "benches" || key === "bunkhouse" || key === "outpost";
  if (!r || village !== !!r.delivered) return null;
  let town = village && SettlementLogic.siteState(g);
  if (key === "benches") return campBenchRoute(g, town, r, { point, sales });
  let w = estateWords, spots = RiverLogic.spots, stock = r.reserve, harbor = port && HarborLogic.visual(g), site = freight ? campFreightSite(g) : key === "barge" ? estateSite(g, "port", harbor) : key === "outpost" ? estateSite(g, "cordon", town) : village ? null : estateSite(g, "mill", r), road = !r.roadBuilt, name = site ? estateBuildName(site) : port ? w("Стол для каюты", "Cabin table") : village ? w("Стол для нового дома", "Bunkhouse table") : w("Заказ столовой", "Mess hall commission"), rows = [], panel = (action) => ({ ...action, resources: rows, title: name, river: !0, village, harbor: port, recipe: !site }), go2 = (pos, label, reason, stop) => panel(point(pos, label, reason, { riverStop: freight && stop === "build" ? site.id : port && stop === "build" ? "shipyard" : key === "outpost" && stop === "build" ? "cordon" : stop })), wait = (reason) => panel({ reason }), toBuild = () => go2(
    site.at,
    freight ? site.id === "forest" || site.id === "trail" ? estateBuildName(site) : site.id === "works" ? w("К чертёжному столу", "Build the furniture works") : site.id === "rail" && site.stage === 2 ? w("К разъезду", "Fit the second siding") : site.id === "wharf" ? w("К грузовому складу", "Build the warehouse") : site.stage ? w("К стройке депо", "Build the depot") : w("К началу моста", "Build the trestle") : w("К стройке", "To the site"),
    road ? w("В круге дороги герой внесёт свободные доски и монеты.", "At the road marker, contribute spare planks and coins.") : w("На площадке плотники установят готовые детали.", "Stand at the site while the crew fits finished parts."),
    road ? "road" : "build"
  );
  if (site && (rows = Object.entries(site.cost).filter(([, v]) => v > 0).map(([kind, total]) => {
    let due = estateSiteDue(site, kind), have = road && kind === "plank" ? campRiverRoadBoards(g) : estateSiteStock(g, kind);
    return { kind, total, paid: total - due, have, short: Math.max(0, due - have) };
  })), road) {
    let boards = rows.find((a) => a.kind === "plank"), coins = rows.find((a) => a.kind === "coins");
    if (!boards.short && !coins.short) return toBuild();
    let choices = !!(boards.short && coins.short), method = choices && choice?.site === "riverRoad" ? choice.method : "coins", plan = coins.short && method === "coins" ? sales() : produce(!1);
    return { ...panel(plan), choices, method, site: "riverRoad" };
  }
  let depot = (reason) => go2(spots.depot, w("К речному складу", "To river stores"), reason, "depot");
  function iron() {
    if (campRiverBagSpare(g, "ingot") || campRiverPile(g, g.pads.get("smelt_out"), "ingot"))
      return depot(w("Сдайте слитки со спины или вызовите подводу с лагерного склада. Кузница делает две скобы из слитка.", "Bring carried ingots or call a cart from camp. One ingot makes two brackets."));
    let offer = typeof campIronOffer == "function" ? campIronOffer(g) : null;
    if (offer?.visible && offer.qty && g.coins < offer.unit) {
      let sale = sales();
      return { ...panel(sale), reason: w("Для двух скоб купите слиток за ", "For two brackets, buy one ingot for ") + offer.unit + w(" монет. ", " coins. ") + sale.reason };
    }
    if (offer?.visible && offer.post && offer.qty && !offer.atSpot)
      return go2(site.at,estateBuildName(site),w("С площадки можно отправить заказ кузнецу по телеграфу.", "You can wire the smith from the building site."),"build");
    if (offer?.wire && offer.reason==="busy") {
      const returning=offer.phase==="return";
      const text=returning ? w("Подвода возвращается","Cart returning") :
        offer.phase==="inbound" ? w("Подвода в пути","Cart on the road") : w("Грузчики заняты","Porters at work");
      const eta=offer.seconds>0 ? " · "+offer.seconds+w(" с"," s") : "";
      const part=offer.seconds>0 ? 1-(returning?r.cartBack:r.cartTime)/Math.max(1,r.cartLeg) : null;
      return panel({reason:text+eta,atWork:true,progress:part});
    }
    if (offer?.visible && offer.reason === "busy") return offer.atSpot ? wait(w("Подвода в пути. До следующего заказа примерно ", "The cart is on the road. Next order in about ") + Math.max(1, offer.seconds) + w(" с.", " s.")) : depot(w("Подвода в пути. Встретьте её у речного склада, чтобы заказать железо.", "Meet the returning cart at the river depot to order iron."));
    if (offer?.visible && offer.qty > 0 && !["supplied", "complete", "locked"].includes(offer.reason)) {
      let reason = w("Обоз привезёт слитки. Цена партии — ", "The carrier supplies iron. This shipment costs ") + offer.price + w(" монет. Один слиток даёт две скобы.", " coins. Each ingot makes two brackets.");
      if (!offer.atSpot) return depot(reason);
      if (offer.can && offer.wire) {
        const label=w("Заказать за ","Order for ")+offer.price+w(" мон."," coins");
        const goods=offer.qty+" "+quantityLabel("ingots",offer.qty,qa()!=="ru");
        const parts=2*offer.qty+" "+quantityLabel("brackets",2*offer.qty,qa()!=="ru");
        const reason=w("Заказ по телеграфу · "+goods+". Доставка за 14 с. Кузнец изготовит "+parts+".",
          "Wire the smith for "+goods+". The cart arrives in 14 s. The forge makes "+parts+".");
        return {...panel({label,reason}),riverAction:"iron",quotedPost:offer.wire,quotedPrice:offer.price,quotedCount:offer.qty};
      }
      if (offer.can) return { ...panel({ label: w("Заказать за ", "Order for ") + offer.price + w(" мон.", " coins"), reason }), riverAction: "iron", quotedPrice: offer.price, quotedCount: offer.qty };
    }
    if (!g.isBuilt("smelter")) {
      let needed = estateCampOrder(g);
      return needed ? go2(needed.at, w("К стройке лагеря", "To the camp site"), w("Для своих слитков нужна плавильня. ", "To smelt your own ingots, develop the camp. ") + needed.name, null) : wait(w("Плавильня лагеря делает слитки из руды и угля.", "The camp smelter makes ingots from ore and charcoal."));
    }
    let ore = g.pads.get("smelt_ore"), coal = g.pads.get("smelt_coal");
    for (let [pad, item, label] of [[ore, "ore", w("Руда", "Ore")], [coal, "coal", w("Уголь", "Charcoal")]])
      if (pad?.built && !pad.stock.length && g.bag.includes(item))
        return go2(pad.spot, w("К плавильне", "To the smelter"), w("Плавильне нужен этот груз. ", "The smelter needs this load. ") + label, null);
    return ore?.stock.length && coal?.stock.length ? wait(w("Руда и уголь в плавильне. После выплавки заберите слиток подводой у реки.", "The smelter has ore and fuel. Call the cart at the river once an ingot is ready.")) : depot(w("Плавильне нужны руда и уголь. Со склада у реки можно вызвать подводу за готовыми слитками.", "Supply ore and charcoal at the camp smelter. From the river depot, call a cart for the finished ingots."));
  }
  if (port && key === "barge" && harbor?.stage === 1 && !harbor.table) {
    if (r.carry) return go2(HarborLogic.spots.dock, w("Стол в каюту", "Fit the cabin table"), w("Доставьте деревянный стол на верфь.", "Bring the wooden table to the shipyard."), "shipyard");
    if (r.ready) return go2(spots.output, w("Забрать стол для баркаса", "Collect the cabin table"), w("Баркасу нужен деревянный стол. Заберите его у отгрузки.", "The barge needs a cabin table. Collect one at the joinery."), "output");
  }
  if (site) {
    let beams = rows.find((a) => a.kind === "beams"), brace = rows.find((a) => a.kind === "brackets");
    if (rows.every((a) => !a.short) || beams?.have >= 4 && beams.paid < beams.total || brace?.have && brace.paid < brace.total) return toBuild();
    if (brace?.short > 2 * (stock.ingots + r.cargo.ingots)) return iron();
    let onsite = !village && r.stage > 0 && Math.hypot(g.world.hero.x - site.at.x, g.world.hero.z - site.at.z) < 1.25;
    if (onsite && brace?.short && !beams?.short)
      return wait(r.cargo.ingots && !stock.ingots ? w("Плотники ждут обоз. Кузница сделает по две скобы из слитка.", "The crew is waiting for the wagon. The forge makes two brackets per ingot.") : w("Кузница делает скобы. Плотники установят их без повторного нажатия.", "The forge is making brackets. The crew will fit them automatically."));
    if (beams?.short) {
      let waiting = stock.larch + Math.floor((stock.boards + r.cargo.boards) / 2);
      if (!r.stage && key === "joinery" && waiting < beams.short) {
        let out = g.pads.get("saw_out"), carry = g.bag.filter((item) => Object.values(Yc).includes(item) && campRiverBagSpare(g, item)).length, supply = Object.values(Yc).reduce((n, item) => n + campRiverPile(g, out, item), 0);
        if (carry >= 2) return depot(w("Сдайте доски со спины у реки. Из двух получится балка.", "Unload your boards by the river. Two boards yield a beam."));
        if (supply >= 4 && !r.cargo.boards && !r.cargo.oak && !r.cargo.ingots && !r.cartBack && !estateTransferBusy(g))
          return depot(w("Встаньте у речного склада. Подвода заберёт свободные доски из лагеря.", "Stand at the river stores. The wagon will collect spare planks from camp."));
      }
      if (waiting >= beams.short && onsite) return wait(w("Оставайтесь на площадке. Балки установят по мере распила.", "Stay at the site. Beams will be fitted as the saw cuts them."));
      if (waiting >= beams.short) return go2(site.at, w("К стройке", "To the site"), w("Сырья хватит. Дождитесь распила на площадке, чтобы сразу устанавливать новые балки.", "Enough timber is queued. Wait at the site to fit beams as the saw cuts them."), "build");
      let hero = g.world.hero, trees = RiverLogic.groveTrees.filter((_, i) => !r.trees[i]).sort((a, b) => Math.hypot(a.x - hero.x, a.z - hero.z) - Math.hypot(b.x - hero.x, b.z - hero.z));
      return trees.length ? go2(trees[0], w("К лиственнице", "To the larch"), w("Встаньте рядом со стволом. Три бревна поступят во двор и дадут три балки.", "Stand beside a trunk. Its three logs go straight to the yard and yield three beams."), "grove") : Object.values(Yc).some((k) => campRiverBagSpare(g, k) && !(k === "plank_oak" && r.stage >= 3)) || campRiverPile(g, g.pads.get("saw_out"), "plank_pine") ? depot(w("Пока лиственницы отрастают, можно подвезти обычные доски. Две доски дают одну балку.", "While the larches regrow, bring common planks. Two planks yield a beam.")) : go2(site.at, w("К стройке", "To the site"), w("Балки поступают по мере распила. Здесь можно вносить их по одной, пока отрастает делянка.", "The saw releases beams one at a time. Fit them here while the grove regrows."), "build");
    }
    return port && harbor.stage === 1 && !harbor.table && !brace?.short ? campRiverJourney(g, "shipTable", choice, { point, sales, produce }) : go2(site.at, w("Установить скобы", "Fit the brackets"), w("Кузница готовит скобы. Оставайтесь у стройки, чтобы установить их.", "The forge is producing brackets. Staff the building site to fit them."), "build");
  }
  if (village && r.carry) return go2(SettlementLogic.spots.home, w("Доставить к дому", "Deliver to the house"), w("У крыльца бригада разгрузит стол. После установки стола и обеих скамей дом заселят.", "The crew unloads at the porch. The house opens once the table and both benches are installed."), "home");
  if (village && r.ready) return go2(spots.output, w("Забрать стол для дома", "Pick up the house table"), w("Заберите деревянный стол и отвезите его к дому бригады.", "Collect the wooden table and take it to the bunkhouse."), "output");
  if (r.carry) return go2(spots.hall, w("Доставить стол", "Deliver the table"), w("В столовой примут первый стол за 650 монет и 8 самоцветов.", "Bring the first table to the mess hall for 650 coins and 8 gems."), "hall");
  if (r.ready) return go2(spots.output, w("Забрать стол", "Collect the table"), w("Подойдите к месту отгрузки. Герой погрузит стол для столовой.", "Stand at the loading bay to pick up the table for delivery."), "output");
  if (g.workers.list.some((w3) => w3.estateLoad === "table"))
    return wait(w("Стол уже везёт носильщик. После доставки выручка будет у кассы.", "The porter is carrying the table. Collect the proceeds at the till after delivery."));
  if (rows = [["dryOak", 2, stock.dryOak], ["brackets", 1, stock.brackets]].map(([kind, total, have]) => ({ kind, total, paid: 0, have, short: Math.max(0, total - have) })), stock.dryOak + stock.oak + r.cargo.oak < 2) {
    let out = g.pads.get("saw_out"), input = g.pads.get("saw_in");
    if (campRiverBagSpare(g, campWoodPlan38(g, "bag")) || campRiverPile(g, out, campWoodCart38(g)))
      return depot(w("Сдайте доски или вызовите подводу. Навес досушит их для столешницы.", "Bring planks or call a supply cart. The drying shed seasons them for the tabletop."));
    if (g.bag.some((k) => Object.values(ns).includes(k) && campWoodAccept38(g, Yc[k]) && g.padRoom(input, k))) return go2(input.spot, w("Брёвна к пиле", "Feed the saw"), w("Подайте брёвна на вход лагерной лесопилки. Одно бревно даст одну доску.", "Take logs to the camp sawmill inlet. Each log yields one board."), null);
    if (input.stock.some((k) => campWoodAccept38(g, Yc[k])) && g.sawWorking()) return wait(w("Брёвна на входе лесопилки. Дождитесь распила, затем закажите подвоз досок у реки.", "Logs are queued at the camp mill. Once sawn, call the cart from the river."));
    if (g.bagFull()) {
      let drop = g.salePads().find((p) => !p.spot.out && g.bag.some((k) => p.spot.accepts.includes(k) && g.padRoom(p, k) && !campOrderKeeps(g, p, k)));
      if (drop) return go2(drop.spot, w("Освободить рюкзак", "Unload the pack"), w("Разгрузитесь, чтобы собрать доски для столешницы.", "Unload these goods to make space for planks."), null);
      if (g.bag.some((k) => campRiverBagSpare(g, k) && ["ingot", ...Object.values(Yc)].includes(k))) return depot(w("Освободите место под доски на речном складе.", "Unload supplies at the river depot to make room for planks."));
      let feed = [...g.pads.values()].find((p) => p.built && !p.spot.out && g.bag.some((k) => p.spot.accepts.includes(k) && g.padRoom(p, k) && !campOrderKeeps(g, p, k)));
      return feed ? go2(feed.spot, w("Разгрузить сырьё", "Unload supplies"), w("Передайте сырьё в цех и возвращайтесь в дубраву.", "Unload these supplies at the workshop, then return to the oak grove."), null) : wait(w("Освободите место в рюкзаке или вручите собранный местный заказ.", "Make room in the pack or deliver your local order."));
    }
    let hero = g.world.hero, trees = g.trees.filter((t) => (!g.timberDepot38?.pick || campWoodAccept38(g, "plank_" + t.kind)) && t.state === "grown" && g.treeOpen(t)).sort((a, b) => Math.hypot(a.x - hero.x, a.z - hero.z) - Math.hypot(b.x - hero.x, b.z - hero.z));
    return trees.length ? panel(point(trees[0], w("К дереву", "To the tree"), w("Для столешницы нужны две доски. Срубите дерево в открытой роще.", "The tabletop needs two planks. Fell a tree in the open grove."), { trees })) : wait(w("В роще отрастают деревья.", "The trees are regrowing."));
  }
  return port && !r.ready && !r.carry && stock.brackets > 0 && stock.brackets <= (estateRiverPlan(g, r)?.hold || 0) && supplyTarget(g) && supplyTarget(g) !== "bank" ? { ...panel({ label: w("Снабжать верфь", "Supply the shipyard"), reason: w("Скобы отложены для другой стройки. Направьте снабжение на верфь, чтобы сделать стол для каюты.", "Fittings are held for another project. Track the shipyard to make its cabin table.") }), mapleAction: "track", mapleQuote: "bank" } : !port && village && !r.ready && !r.carry && stock.brackets > 0 && stock.brackets <= (estateRiverPlan(g, r)?.hold || 0) && supplyTarget(g) && supplyTarget(g) !== "cordon" ? { ...panel({ label: w("Снабжать дом", "Supply the house"), reason: w("Скобы зарезервированы для другой стройки. Сделайте дом целью снабжения, чтобы пустить скобу на стол.", "Brackets are reserved for another project. Track the house to make a bracket available for its table.") }), villageTrack: !0 } : !stock.brackets && !stock.ingots && !r.cargo.ingots ? iron() : go2(spots.output, w("К отгрузке", "To the loading bay"), stock.dryOak < 2 ? w("Дуб уже на сушке или в пути. У отгрузки можно дождаться готового стола.", "Oak is drying or on its way. Wait at the loading bay for the finished table.") : w("Столяр собирает стол из двух сухих досок и скобы. Заберите его у отгрузки.", "The joiner uses two dry planks and a bracket. Collect the table at the loading bay."), "output");
}
function campGuestSavePulse(contact, dt) {
  return contact.guestSave = (contact.guestSave || 0) + dt, contact.guestSave < 2 ? !1 : (contact.guestSave = 0, !0);
}
function campGuestBuildSite(g) {
  if (g.campJournal?.stamped !== 9) return null;
  let f = ForestLogic.known(g);
  if (!f) return null;
  if (f.stage < 2) return estateSite(g, "forest", f);
  let d = f.trail;
  return d && d.stage < 2 ? estateSite(g, "trail", d) : null;
}
function campGuestLeatherDue(g) {
  if (g.campJournal?.stamped !== 9) return 0;
  let d = ForestLogic.known(g)?.trail;
  return !d || d.stage === 2 || d.stage === 1 && d.total < 3 || d.finish ? 0 : Math.max(0, TrailLogic.costFor(d).leather - d.paid.leather);
}
function campFurnitureProgress(works) {
  const minutes = FactoryLogic.recipes[works.job]?.minutes;
  return minutes ? 1 - (works.craftAt - meadowNow()) / (minutes * 6e4) : null;
}
function campGuestForestDetail(g, d) {
  let w = estateWords, works = FactoryLogic.visual(g), at = meadowNow(), go2 = (spot, label, reason) => ({ spot, label, reason }), nearWork = (spot, label, reason, progress) => Math.hypot(g.world.hero.x - spot.x, g.world.hero.z - spot.z) < 1.22 ? { reason, rangerWait218: !0, progress } : go2(spot, label, reason);
  if (d.fieldBuffet && !d.stage && !d.fieldSet) {
    if (d.fieldCargo) return go2(estateFront.forest, w("Доставить буфет в сторожку", "Furnish the ranger cabin"), w("У фундамента плотники установят один готовый буфет с фабрики. Выставочный образец останется у столяров.", "At the foundations the crew fits one finished buffet from factory stock. The original sample stays on display."));
    if (works.ready.includes("buffet")) {
      let spot = FactoryLogic.spots.supplies, near = Math.hypot(g.world.hero.x - spot.x, g.world.hero.z - spot.z) < 1.5, label = w("Погрузить буфет", "Load the buffet"), reason = w("Погрузите готовый буфет в тележку у верстака. Его можно отвезти прямо к фундаменту сторожки.", "Load a finished buffet onto the cart by the workbench and take it to the cabin foundations.");
      return near ? { factoryAction: "guestBuffetLoad", label, reason } : go2(spot, label, reason);
    }
    return works.job === "buffet" ? nearWork(FactoryLogic.spots.supplies, w("Собрать буфет для лесничего", "Make the ranger’s buffet"), w("На верстаке уже есть заказ. Подойдите к столярам, чтобы помочь со сборкой.", "The buffet is on the bench. Work alongside the joiners to finish it sooner."), campFurnitureProgress(works)) : null;
  }
  if (d.stage !== 1) return null;
  if (d.buildAt) return nearWork(ForestLogic.spots.tower, w("Поднять вышку", "Raise the lookout"), w("Закрепляйте перила у вышки вместе с плотником. Осталось около ", "Fit the lookout rails beside the carpenter. About ") + Math.max(1, Math.ceil((d.buildAt - at) / (1e3 + ForestLogic.buildTime / 24))) + w(" с работы.", " seconds of joint work remain."), 1 - (d.buildAt - at) / ForestLogic.buildTime);
  if (d.fieldBuffet && d.stock && d.fieldBlanks < 6) return go2(ForestLogic.spots.cart, w("Подогнать перила", "Fit the lookout rails"), w("У телеги плотник подгонит ореховые перила. Заготовок на посту ", "Bring the walnut blanks to the cart for the lookout rails. Blanks fitted ") + d.fieldBlanks + "/6.");
  if (!d.founderCut) return { riverStop: "walnut", ...go2(ForestLogic.trees[0], w("Срубить взрослый орех", "Fell the mature walnut"), w("Первый орех уже вырос. Подойдите к стволу и дождитесь рубки. Три заготовки поступят в телегу.", "The first walnut is mature. Stand at the trunk and fell it for three blanks in the cart.")) };
  if (!d.ownCut || d.fieldBuffet && d.fieldBlanks < 6) {
    let i = d.due.findIndex((due, i3) => i3 > 0 && due > 0 && due <= at);
    i < 0 && (i = 1);
    let growing = d.due[i] > at;
    return nearWork(
      ForestLogic.trees[i],
      growing ? w("Ухаживать за орехом", "Tend a young walnut") : w("Заготовить молодой орех", "Harvest the new walnut"),
      growing ? w("У второй посадки рыхлите землю. После роста герой срубит дерево. Осталось около ", "Tend the soil at the second planting. Once grown, the hero fells the walnut. About ") + Math.max(1, Math.ceil((d.due[i] - at) / (1e3 + ForestLogic.growth / 18))) + w(" с ухода.", " seconds of tending remain.") : w("Срубите орех своей посадки. Заготовки понадобятся для перил вышки.", "Fell a walnut from your planting. Its timber is ready for the lookout rails."),
      growing ? 1 - (d.due[i] - at) / ForestLogic.growth : ForestLogic.cut(g)
    );
  }
  return null;
}
function campHallAfter219(g) {
  let d = TrailLogic.get(g);
  if (!d || d.stage !== 2) return null;
  let w = estateWords, h = g.world.hero, desk = TrailLogic.spots.desk, near = Math.hypot(h.x - desk.x, h.z - desk.z) < 1.2;
  return d.bank ? near ? { reason: w("Закройте дневник у кассы, чтобы забрать выручку.", "Close the journal at the desk to collect the takings.") } : { spot: desk, label: w("Забрать плату у навеса", "Collect at the shelter"), reason: w("Деньги ещё в кассе навеса, не в кошельке.", "The takings are still at the shelter, not in your wallet.") } : d.guide ? d.watchTicket ? near ? { reason: w("Группа возвращается. Оставайтесь у кассы.", "The group is returning. Wait here at the desk.") } : {
    spot: desk,
    label: w("Встретить гостей у кассы", "Meet the guests at the desk"),
    reason: w("Гости увидели зверя. После возвращения доплата поступит в кассу.", "The guests spotted a deer. Their bonus arrives at the desk on return.")
  } : campGuestExcursionJourney(g, d, w) : {
    factoryAction: "guestGuide",
    label: w("Назначить проводника", "Assign the ranger"),
    reason: w("Проводник поведёт новую группу от гостевого дома.", "The ranger will take a group from the guest hall.")
  };
}
function campHallReceipt219(d) {
  let w = estateWords, route = d.underway === "ridge" && d.work || !d.work && d.route === "ridge";
  return [
    w("Гостевой дом открыт", "Guest hall open"),
    route ? w("Хребет", "Ridge") : w("Олений луг", "Deer meadow"),
    w("Групп в кассе: ", "Groups at the desk: ") + d.parties + "/" + TrailLogic.capacity(d),
    d.bank ? w("К получению: ", "To collect: ") + d.bank + w(" мон.", " coins") : ""
  ].filter(Boolean).join(" · ");
}
function campRangerReceipt218(g) {
  let f = ForestLogic.visual(g);
  if (!f) return null;
  let w = estateWords, t = f.trail, now = meadowNow(), costled = (c, p) => [["beams", "Балки", "Beams"], ["brackets", "скобы", "brackets"], ["leather", "кожа", "leather"], ["coins", "монеты", "coins"]].filter(([key]) => c?.[key] > 0).map(([key, ru2, en2]) => w(ru2, en2) + " " + (p?.[key] || 0) + "/" + c[key]).join(" · ");
  if (!f.stage)
    return { stage: 0, line: (f.fieldSet ? w("Буфет установлен", "Buffet installed") : f.fieldCargo ? w("Буфет в тележке", "Buffet on cart") : w("Нужно обставить пост", "Furnish the ranger post")) + " · " + costled(ForestLogic.costs[0], f.paid) };
  if (f.stage === 1) {
    let walnut = f.fieldBuffet ? w("Перила: ", "Rail blanks fitted: ") + f.fieldBlanks + "/6 · " + w("в телеге: ", "in cart: ") + f.stock : f.ownCut ? w("Орех своей посадки заготовлен", "Planted walnut harvested") : w("Нужен орех своей посадки", "Harvest your own walnut");
    return { stage: 1, line: f.buildAt ? w("Вышка строится · детали внесены", "Lookout under construction · materials paid") : walnut + " · " + costled(ForestLogic.costs[1], f.paid) };
  }
  if (!t || !t.stage) return { stage: 2, line: w("Егерская тропа: ", "Wildlife trail: ") + costled(TrailLogic.costFor(t || { stage: 0 }), t?.paid) };
  if (t.stage >= 2) return { stage: 5, line: campHallReceipt219(t) };
  let tours = w("Экскурсии: ", "Tours: ") + Math.min(3, t.total) + "/3";
  return t.bank ? { stage: 3, line: tours + " · " + w("У навеса к получению: ", "At the shelter, collect: ") + t.bank + w(" мон.", " coins") } : t.total < 3 ? { stage: 3, line: tours + " · " + (t.guide ? t.work ? w("Группа на тропе", "Group on the trail") : w("Проводник назначен", "Guide assigned") : w("Нужен проводник", "Assign a guide")) } : { stage: 4, line: t.finish ? w("Настил в работе", "Floor under construction") : costled(TrailLogic.costFor(t), t.paid) };
}
function campRangerTrail218(el2, d) {
  let w = estateWords, key = qa() + "/" + d.stage;
  el2.classList.remove("cedar-trail215", "maple-trail214", "works-trail217", "river-workshop212"), !(el2.rangerSig218 === key && el2.firstElementChild?.dataset.ranger218) && (el2.rangerSig218 = key, el2.worksSig217 = null, el2.cedarSig215 = null, el2.mapleSig214 = null, el2.riverSig211 = null, el2.homeSig213 = null, el2.northSig210 = null, el2.setAttribute("aria-label", w("От поста лесничего до гостевого дома", "From ranger post to guest hall")), el2.replaceChildren(...[w("Пост", "Post"), w("Вышка", "Tower"), w("Тропа", "Trail"), w("Гости", "Tours"), w("Дом", "Hall")].map((label, i) => {
    let li2 = document.createElement("li");
    return li2.dataset.ranger218 = "1", li2.textContent = label, i === d.stage && li2.setAttribute("aria-current", "step"), i < d.stage && (li2.className = "is-done"), li2;
  })));
}
function campGuestJourney(g, key, choice, services) {
  let { point, sales } = services, w = estateWords, f = ForestLogic.visual(g), works = FactoryLogic.visual(g), go2 = (spot, label, reason) => point(spot, label, reason);
  if (!f) return campWorksJourney(g, "export", choice, services);
  let estate = f.stage < 2 ? "forest" : "trail", d = f.stage === 2 ? TrailLogic.get(g) : null;
  if (f.stage < 2) {
    let detail = campGuestForestDetail(g, f);
    if (detail) return detail;
    if (!f.stage && !f.fieldSet) {
      if (f.fieldBuffet) return campWorksJourney(g, "guestBuffet", choice, services);
      if (works.fieldOrder === "waiting") {
        let a = FactoryLogic.info(g);
        if (a.target) return go2(a.target, a.objective, a.detail);
      }
      return go2(estateFront.forest, w("Заказать полевой гарнитур", "Order a field suite"), w("У фундамента столяры примут заказ на гарнитур для лесничего.", "Visit the nursery foundations to reserve a study suite from the joiners."));
    }
    if (f.stage === 1 && !f.fieldBuffet && !works.sampleSecretary && !f.buildAt) {
      if (f.stock) return go2(ForestLogic.spots.cart, w("Передать орех столярам", "Send walnut to the joiners"), w("Доставьте ореховые заготовки для первого секретера.", "Send the walnut blanks to the works to make a secretary."));
      if (works.knowsWalnut && works.recipe !== "secretary") return { factoryAction: "guestSecretary", label: w("Заказать секретер", "Order the secretary"), reason: w("Столяры выставят первый секретер в зале.", "The first walnut secretary goes on display.") };
      let a = FactoryLogic.info(g);
      return go2(a.target || FactoryLogic.spots.supplies, a.objective, a.detail);
    }
  }
  if (d?.bank && !d.finish) return go2(TrailLogic.spots.desk, w("Получить плату за экскурсии", "Collect tour fares"), w("Гости вернулись к навесу. Заберите из кассы ", "Your guests are back at the hide. Collect ") + d.bank + w(" монет.", " coins at the ticket desk."));
  if (d?.stage === 1 && d.finish) {
    let sec = Math.max(1, Math.ceil((d.finish - Math.max(d.clock, meadowNow())) / (1e3 + TrailLogic.buildMs / 32))), at = TrailLogic.spots.hall, reason = w("Помогите бригаде настелить пол. Осталось около ", "Help lay the floor. About ") + sec + w(" с работы у крыльца.", " seconds of joint work remain.");
    return Math.hypot(g.world.hero.x - at.x, g.world.hero.z - at.z) < 1.22 ? { reason, rangerWait218: !0, progress: 1 - (d.finish - Math.max(d.clock, meadowNow())) / TrailLogic.buildMs } : go2(at, w("Настелить пол в гостевом доме", "Lay the guest hall floor"), reason);
  }
  if (d?.stage === 1 && d.total < 3)
    return d.guide ? (typeof campGuestExcursionJourney == "function" ? campGuestExcursionJourney(g, d, w) : null) || { riverStop: "guests", ...go2(TrailLogic.spots.desk, w("Встретить гостей", "Meet returning guests"), w("Проводник сопровождает группу. Встречайте её у кассы.", "The ranger is guiding the group. Meet them at the desk on their return.")) } : { factoryAction: "guestGuide", label: w("Назначить проводника", "Assign the ranger"), reason: w("Лесничий оставит рубку и поведёт гостей на луг.", "Switch the ranger from logging to guiding the visiting groups.") };
  let site = campGuestBuildSite(g);
  if (!site) return null;
  if (supplyTarget(g) !== estate) return { factoryAction: estate === "forest" ? "guestForest" : "guestTrail", label: w("Снабжать стройку главы", "Supply the chapter project"), reason: w("Зарезервируйте детали речного склада для этой стройки.", "Reserve river-yard parts for this project.") };
  let due = (k) => estateSiteDue(site, k), r = RiverLogic.siteState(g), leather = due("leather"), leatherHave = estateSiteStock(g, "leather"), ore = Math.max(0, Math.ceil((due("brackets") - r.reserve.brackets) / 2) - r.reserve.ingots - r.cargo.ingots), cash = due("coins") + 35 * ore, rail = RailLogic.visual(g);
  if (g.coins < cash) {
    const value=works.ready.reduce((sum,id)=>sum+FactoryLogic.recipes[id].price,0);
    const income=projectIncome(g,cash,rail,works,value);
    if (income==="works") return go2(FactoryLogic.spots.shipping,w("Продать мебель","Sell furniture"),
      w("Готовые изделия со склада принесут ","The finished stock will bring in ")+value+w(" мон. Образцы останутся в зале."," coins. Display pieces stay in the gallery."));
    if (income==="craft") {
      const spot=FactoryLogic.spots.supplies,h=g.world.hero;
      const left=Math.max(1,Math.ceil((works.craftAt-meadowNow())/4000));
      if (Math.hypot(h.x-spot.x,h.z-spot.z)<1.22) return {worksWait217:true,progress:campFurnitureProgress(works),
        reason:w("Буфет на продажу · ","Buffet for sale · ")+left+w(" с"," s")};
      return go2(spot,w("Помочь столярам","Help the joiners"),
        w("Соберите буфет на продажу. У верстака дело идёт вчетверо быстрее.","Make a buffet for sale. Help at the bench to work four times faster."));
    }
    if (income==="rail") return point(RailLogic.spots.head,w("Забрать кассу поезда","Collect train fares"),
      w("Станционная касса выдаст ","The station holds ")+rail.bank+w(" мон."," coins."),{riverStop:"railHead"});
    const plan=income==="camp" ? point({x:ei.playerRing[0],z:ei.playerRing[1]},w("Забрать кассу лагеря","Collect camp takings"),
      w("На стройку и металл нужно ещё ","Coins still needed for the project and iron ")+(cash-g.coins)+".",{atTill:g.playerAtCashier()}) : sales();
    return {...plan,tillTarget:cash};
  }
  if (leather>leatherHave) {
    const town=SettlementLogic.siteState(g), rack=SettlementLogic.spots.cordon, hero=g.world.hero;
    if (town?.delivered && !town.trailOrder) {
      const reason=w("До открытия зала кожевник будет выделывать шкуры с кордона для тропы. Монеты не нужны.","Until the hall opens, the tanner can prepare hides from the outpost for the trail at no charge.");
      return Math.hypot(hero.x-rack.x,hero.z-rack.z)<1.48 && !g.heroLocked()
        ? {factoryAction:"trailTanner",label:w("Поручить кожевнику","Ask the tanner"),reason}
        : go2(rack,w("К кожевнику","Visit the tanner"),reason);
    }
    if (!due("beams") && !due("brackets") && !town?.trailOrder && leatherHave<Math.min(leather,4))
      return {riverStop:"rack",wanted:Math.min(leather,4),...go2(rack,w("Выделать кожу на кордоне","Cure hides at the outpost"),w("Оставайтесь у рамы, пока кожа сохнет.","Wait at the frame until the leather dries."))};
  }
  if (leather && !due("beams") && !due("brackets"))
    return point(site.at,w("Установить крепления","Fit leather straps"),w("Кожевник передаёт выделанную кожу на стройку.","The tanner sends cured leather to the crew."),{riverStop:"trail",tanner:leather,installed:site.cost.leather-leather});
  return campRiverJourney(g, "freightSite", choice, services);
}
function campWorksReceipt217(g) {
  let w = estateWords, r = RailLogic.visual(g), f = FactoryLogic.visual(g);
  if (!r || r.stage < 2) return null;
  let rail = RailLogic.costs[2], works = FactoryLogic.costs[0], fmt = (label, a, b) => label + " " + a + "/" + b, stage = 0, line = "";
  return r.stage === 2 ? line = r.trips < 4 ? fmt(w("Рейсы:", "Runs:"), r.trips, 4) : [
    fmt(w("Кедр в разъезде:", "Cedar fitted:"), r.paid.cedar, rail.cedar),
    w("в штабеле: ", "stacked: ") + r.stock,
    fmt(w("Скобы:", "Brackets:"), r.paid.brackets, rail.brackets),
    fmt(w("Монеты:", "Coins:"), r.paid.coins, rail.coins)
  ].join(" · ") : f?.stage ? f.exports ? (stage = 5, line = w("Оплата за мебель: ", "Furniture revenue: ") + f.tradeIncome + w(" мон.", " coins")) : r.furniture ? (stage = 4, line = w("Мебель в обратном вагоне · до прибытия: ", "Furniture on return train · arrival in: ") + Math.max(1, Math.ceil(RailLogic.tripSeconds - r.elapsed)) + w(" с", " s")) : f.veneerOrder?.phase === "packed" || f.ready.includes("buffet") ? (stage = 4, line = w("Буфет готов к погрузке", "Buffet ready for loading")) : (stage = f.sampleBuffet ? 3 : 2, line = f.veneerOrder?.phase === "bench" ? w("Изделие на верстаке наборщика", "Piece at the veneer bench") : f.job ? w("Буфет в сборке", "Buffet in assembly") : [
    fmt(w("Кедр:", "Cedar:"), f.cedar, FactoryLogic.recipes.buffet.cedar),
    fmt(w("Доски:", "Planks:"), f.oak, FactoryLogic.recipes.buffet.oak)
  ].join(" · "), r.factoryLogs && !r.unloadedAtWorks && (line += " · " + w("Кедр в пути: ", "Cedar en route: ") + r.factoryLogs)) : (stage = 1, line = [
    fmt(w("Балки:", "Beams:"), f?.paid.beams || 0, works.beams),
    fmt(w("Скобы:", "Brackets:"), f?.paid.brackets || 0, works.brackets),
    fmt(w("Монеты:", "Coins:"), f?.paid.coins || 0, works.coins)
  ].join(" · ")), { stage, line };
}
function campWorksTrail217(el2, view) {
  let w = estateWords, key = qa() + "/" + view.stage;
  el2.classList.remove("cedar-trail215", "maple-trail214", "cl-north210", "river-workshop212"), el2.classList.add("works-trail217"), !(el2.worksSig217 === key && el2.firstElementChild?.dataset.works217) && (el2.worksSig217 = key, el2.cedarSig215 = null, el2.mapleSig214 = null, el2.riverSig211 = null, el2.homeSig213 = null, el2.northSig210 = null, el2.setAttribute("aria-label", w("От второго вагона до первой отгрузки", "From the second wagon to the first shipment")), el2.replaceChildren(...[w("Вагон", "Wagon"), w("Фабрика", "Works"), w("Образец", "Sample"), w("Буфет", "Buffet"), w("Отправка", "Export")].map((name, i) => {
    let li2 = document.createElement("li");
    return li2.dataset.works217 = "1", li2.textContent = name, i === view.stage && li2.setAttribute("aria-current", "step"), i < view.stage && (li2.className = "is-done"), li2;
  })));
}
function campWorksJourney(g, key, choice, services) {
  let { point } = services, w = estateWords, rail = RailLogic.visual(g), works = FactoryLogic.visual(g);
  if (!rail || rail.stage < 2) return campFreightJourney(g, "trainCash", choice, services);
  let port = HarborLogic.visual(g);
  if (port && (port.travel || port.side === "maple" || port.cargo === 4 || port.work > 0)) return campMapleJourney(g, point);
  let hero = g.world.hero, head = RailLogic.spots.head, station = RailLogic.spots.depot, at = (p) => Math.hypot(hero.x - p.x, hero.z - p.z) < 1.35, go2 = (p, label, reason, riverStop, more = {}) => point(p, label, reason, { riverStop, ...more }), order = (key2, label, reason) => ({ factoryAction: key2, label, reason }), cedar = (reason) => {
    let grown = RailLogic.trees.map((p, i) => ({ p, t: rail.trees[i] })).filter((a) => a.t <= 0).sort((a, b) => Math.hypot(a.p.x - hero.x, a.p.z - hero.z) - Math.hypot(b.p.x - hero.x, b.p.z - hero.z));
    return grown.length ? go2(grown[0].p, w("Заготовить кедр", "Cut cedar"), reason, "cedar") : { reason: w("Кедр отрастёт через ", "The next cedar will be ready in ") + Math.ceil(Math.min(...rail.trees)) + w(" с.", " s.") };
  }, collect = () => go2(head, w("К станционной кассе", "Collect railway takings"), w("Касса на мосту. К получению ", "At the bridge station, collect ") + rail.bank + w(" монет.", " coins."), "railHead"), nextTrain = (reason) => {
    if (rail.bank > 0 && rail.bank + 520 > RailLogic.info(g).bankLimit) return collect();
    if (rail.cargo) {
      let time = w("До возвращения ", "Train returns in ") + Math.ceil(30 - rail.elapsed) + w(" с. ", " s. ");
      return at(head) ? { reason: time + reason, railWait: true } : go2(head, w("Встретить состав", "Meet the train"), time + reason, "railHead");
    }
    if (rail.crew && rail.crewContract) {
      let text = w("Артель рубит кедр. В штабеле ", "The crew is felling cedar. In the stack ") + rail.stock + "/" + (rail.stage === 3 ? 8 : 4) + ". " + reason;
      return at(head) ? { reason: text, railWait: true } : go2(head, w("Встретить артель у кассы", "Wait at the station"), text, "railHead");
    }
    return cedar(reason);
  }, factorySite = rail.stage === 3, site = campFreightSite(g, !1);
  if (rail.stage === 2 && rail.trips < 4)
    return nextTrain(w("Для второго вагона нужны четыре рейса. Завершено ", "The second wagon requires four deliveries. Completed ") + rail.trips + "/4.");
  const savings=amount=>point({x:ei.playerRing[0],z:ei.playerRing[1]},w("Забрать кассу лагеря","Collect camp takings"),
    w("В кассе лагеря уже хватает на стройку и металл. Заберите ещё ","The camp till covers this project and its iron. Collect another ")+
    (amount-g.coins)+w(" мон."," coins."),{atTill:g.playerAtCashier(),tillTarget:amount});
  if (rail.stage === 2 && rail.paid.cedar < RailLogic.costs[2].cedar) {
    let r3 = RiverLogic.siteState(g), c = RailLogic.costs[2], need = Math.max(0, c.coins - rail.paid.coins) + 35 * Math.max(0, Math.ceil((c.brackets - rail.paid.brackets - r3.reserve.brackets) / 2) - r3.reserve.ingots - r3.cargo.ingots);
    if (useCampTill(g,rail,need)) return savings(need);
    if (g.coins < need)
      return rail.bank ? collect() : rail.reserve && !rail.cargo ? order("sellCedar217", w("Отправить кедр на продажу", "Free cedar for sale"), w("Разъезду не хватает монет. Временно снимите резерв, чтобы поезд снова ходил. Уже внесённый кедр останется в разъезде.", "The siding needs more coins. Temporarily allow timber sales. Cedar already fitted to the siding stays there.")) : nextTrain(w("Выручка нужна для разъезда. Внесённый кедр сохранён.", "The siding needs the takings. Fitted cedar is safe."));
    if (!rail.reserve) return order("reserve", w("Оставлять кедр на разъезд", "Reserve cedar for the siding"), w("Средств хватает. Верните резерв, чтобы плотники достроили разъезд.", "Funds are ready. Restore the reserve so the crew can finish the siding."));
  }
  if (site) {
    let r3 = RiverLogic.siteState(g), cost = estateSiteDue(site, "coins"), ced = estateSiteDue(site, "cedar"), br2 = estateSiteDue(site, "brackets"), ore = Math.max(0, Math.ceil((br2 - r3.reserve.brackets) / 2) - r3.reserve.ingots - r3.cargo.ingots);
    if (useCampTill(g,rail,cost+ore*35)) return savings(cost+ore*35);
    return supplyTarget(g) && !(factorySite ? ["works", "mill", "cordon", "bank"] : ["rail", "mill", "cordon", "bank"]).includes(supplyTarget(g)) ? order("track", w("Снабжать стройку главы", "Supply this project"), w("Закрепите свободные балки и скобы за стройкой главы.", "Reserve available beams and brackets for the chapter project.")) : rail.bank && cost + ore * 35 > g.coins ? collect() : ced > 0 ? rail.stock >= Math.min(ced, 12) || rail.stock > 0 && rail.trees.every((v) => v > 0) || rail.crewContract && rail.crew && (rail.stock || at(station)) ? go2(station, w("Уложить кедр в разъезд", "Fit cedar to the siding"), w("Внесите запас в депо. На разъезд требуется ещё ", "Bring the stack to the depot. Cedar logs still needed ") + ced + ".", "rail") : ore > 0 && g.coins >= ore * 35 && r3.reserve.brackets === 0 ? campRiverJourney(g, "freightSite", choice, services) : cedar(w("Для второго вагона внесите кедр партиями. Осталось ", "Fit cedar to the siding in batches. Still needed ") + ced + w(" бр.", " logs.")) : cost + ore * 35 > g.coins && rail.crewContract && site.id === "works" && (estateSiteDue(site, "beams") > 0 && r3.reserve.beams > 0 || br2 > 0 && r3.reserve.brackets > 0 || ore > 0 && g.coins >= 35) ? campRiverJourney(g, "freightSite", choice, services) : cost + ore * 35 > g.coins ? nextTrain(w("Лесовоз принесёт деньги на стройку. Возьмите выручку у моста.", "Sell a load of timber to fund the project. Collect its fare at the bridge.")) : campRiverJourney(g, "freightSite", choice, services);
  }
  if (!works?.stage) return { reason: w("Откройте депо и пристройте разъезд.", "Open the depot and build its passing loop.") };
  let supply = FactoryLogic.spots.supplies, r = RiverLogic.siteState(g), batch = works.stage === 3 ? FactoryLogic.recipes[works.recipe] : FactoryLogic.recipes.buffet, packed = works.veneerOrder?.phase === "packed";
  if (rail.furniture) return nextTrain(w("Готовая мебель в составе. Оплата придёт, когда поезд вернётся.", "The furniture is on the train. Payment is due on arrival."));
  if (works.stage !== 3 && works.recipe !== "buffet" && !works.veneerOrder)
    return order("buffet", w("Заказать буфет", "Order a buffet"), w("Для пробной отправки пристань принимает кедровый буфет.", "The wharf accepts a cedar buffet on its trial run."));
  let ready = packed || (works.stage === 3 ? works.ready.length > 0 : works.ready.includes("buffet"));
  if (!works.useRail && !(works.stage === 3 && ready)) return order("siding", w("Назначить вагон фабрике", "Assign the factory wagon"), w("Из восьми брёвен четыре поступят в цех. На обратном пути этот вагон увезёт буфет.", "Of eight logs, four go to the works. The empty return wagon can carry a buffet."));
  if (ready && (works.stage === 3 || works.cedar <= 20))
    return nextTrain(w("Изделие ждёт погрузки. На следующий рейс нужно восемь кедровых брёвен. На складе ", "The piece awaits loading. The next train needs eight timber logs. In the stack ") + rail.stock + "/8.");
  if (works.veneerOrder?.phase === "bench")
    return go2(supply, w("К верстаку наборщика", "To the veneer bench"), w("Откройте верстак, совместите рисунок шпона и зажмите створки в прессе.", "Open the bench, match the veneer and press the doors."), "worksSupplies");
  if (ready && works.stage < 3 && works.cedar > 20 && works.ready.length >= 6)
    return go2(FactoryLogic.spots.shipping, w("Продать изделия со склада", "Sell the shelf stock"), w("Грузовому вагону нужны четыре места в стеллаже кедра. Продайте изделия со склада, чтобы освободить верстак для следующей партии.", "The inbound wagon needs four slots in the cedar rack. Sell the shelf stock so the bench can use more cedar."), "worksShipping");
  if (works.job) {
    let near = at(supply), left = Math.max(0, Math.ceil((works.craftAt - meadowNow()) / (near ? 4e3 : 1e3))), text = (works.sampleBuffet ? w("Мастера собирают мебель для покупателя. ", "The joiners are assembling the customer’s piece. ") : w("Первый буфет останется образцом. ", "The first buffet stays on display. ")) + w("При помощи у стеллажа работа идёт вчетверо быстрее. Осталось ", "Help at the rack to work four times faster. Remaining ") + left + w(" с.", " s.");
    return near ? { reason: text, worksWait217: !0, progress: campFurnitureProgress(works) } : go2(supply, w("Помочь столярам", "Help the joiners"), text, "worksSupplies");
  }
  if (works.oak < batch.oak) {
    if (!g.timberDepot38?.pick && r.reserve.dryOak > 0 || campRiverBagSpare(g, campWoodPlan38(g, "bag"))) return go2(supply, w("Подать доски", "Supply planks"), w("На буфет идут две доски. Стеллаж примет сухие доски со двора или свободные доски из рюкзака.", "The rack takes two planks for a buffet, from the river drying shed or your pack."), "worksSupplies");
    let out = g.pads.get("saw_out"), input = g.pads.get("saw_in");
    if (!g.timberDepot38?.pick && r.reserve.oak + r.cargo.oak >= batch.oak - works.oak) return go2(supply, w("К приёмному стеллажу", "To the factory rack"), w("Доски для фабрики сохнут у реки. Подойдите к стеллажу, чтобы их принять.", "Planks are seasoning at the mill. Meet the boards at the factory rack."), "worksSupplies");
    if (campRiverPile(g, out, campWoodCart38(g))) return go2(out.spot, w("Забрать доски", "Collect planks"), w("Отнесите свободные доски к стеллажу фабрики.", "Carry spare boards to the factory rack."), null);
    if (g.bag.some((k) => Object.values(ns).includes(k) && campWoodAccept38(g, Yc[k]) && g.padRoom(input, k))) return go2(input.spot, w("Брёвна к пиле", "Feed the saw"), w("Подайте брёвна на лесопилку.", "Bring logs to the sawmill inlet."), null);
    if (out.stock.length >= out.cap && !g.bagFull()) return go2(out.spot, w("Разгрузить пилу", "Clear the saw outlet"), w("Заберите готовые доски и освободите выход для новых досок.", "Collect the boards to clear space for new planks."), null);
    if (input.stock.some((k) => campWoodAccept38(g, Yc[k])) && out.stock.length < out.cap) return { reason: w("На лесопилке пилят брёвна.", "Logs are being sawn into boards.") };
    if (g.bagFull()) {
      if (campOrderReady(g)) return services.sales();
      let pad = [...g.pads.values()].find((p) => p.built && !p.spot.out && g.bag.some((k) => campRiverBagSpare(g, k) && p.spot.accepts.includes(k) && g.padRoom(p, k)));
      return pad ? go2(pad.spot, w("Разгрузить рюкзак", "Unload the pack"), w("Освободите место для досок.", "Make room for planks."), null) : { reason: w("Доставьте принятый заказ и освободите место под доски.", "Deliver the reserved order and make room for planks.") };
    }
    let trees = g.trees.filter((t) => (!g.timberDepot38?.pick || campWoodAccept38(g, "plank_" + t.kind)) && t.state === "grown" && g.treeOpen(t)).sort((a, b) => Math.hypot(a.x - hero.x, a.z - hero.z) - Math.hypot(b.x - hero.x, b.z - hero.z));
    return trees.length ? go2(trees[0], w("Срубить дерево", "Fell a tree"), w("Заготовьте брёвна для буфета и отвезите на лагерную пилу.", "Fell a tree for the buffet and feed the camp saw."), null, { trees }) : { reason: w("В роще отрастают деревья.", "The trees are regrowing.") };
  }
  if (batch.leather && works.leather < batch.leather) {
    let native = FactoryLogic.info(g);
    return go2(native.target, native.objective, native.detail, native.targetKey);
  }
  return works.cedar < batch.cedar || ready ? nextTrain(w("Отправьте восемь брёвен. Четыре кедровых бревна из второго вагона попадут на верстак.", "Send eight logs. Four cedar logs from the second wagon go to the workbench.")) : go2(supply, w("К приёмному стеллажу", "To the factory rack"), w("Ожидайте у станка.", "Meet the next batch at the workbench."), "worksSupplies");
}
function campJourney(g, key, choice) {
  const plan = millStep(g, valleyWork(g, campNextTrip(g, key, choice), qa()), qa());
  if (!plan || plan.atWork || g.campJournal?.stamped < 4 || g.heroLocked()) return plan;
  const hero = g.world.hero;
  const rail = RailLogic.known(g), head = RailLogic.spots.head;
  const guest = plan.riverStop === "guests" && TrailLogic.get(g);
  return workAtSite(g,plan,{
    rail, tripTime: RailLogic.tripSeconds,
    atHead: rail && Math.hypot(head.x - hero.x,head.z - hero.z) < 1.35,
    tourLeft: guest?.watchTicket ? TrailLogic.watchLeft(guest)/1000 : null,
    get town() { return SettlementLogic.knownSite(g); },
    get yard() { return RiverLogic.siteState(g); },
    get sawTime() {
      const d = this.yard;
      return d && (estateRiverPlan(g,d)?.sawSeconds ?? (d.stage>=2 ? 2 : 4));
    },
    trapTime: SettlementLogic.cost.trap,
    cut(stop,spot) {
      if (Math.hypot(spot.x - hero.x,spot.z - hero.z) > Math.max(1.65,g.axeDef.radius+.2)) return 0;
      return ({cedar:RailLogic,grove:RiverLogic,mapleTree:HarborLogic,walnut:ForestLogic})[stop].cut(g);
    }
  },qa());
}
function campNextTrip(g, key, choice) {
  let w = estateWords, hero = g.world.hero, pad = (id3) => g.pads.get(id3), point = (spot, label, reason, extra = {}) => ({ spot, label, reason, ...extra }), till = (reason) => point({ x: ei.playerRing[0], z: ei.playerRing[1] }, w("К кассе", "Walk to till"), reason, { atTill: g.playerAtCashier() }), inventoryDrop = () => g.salePads().find((p) => p.spot.accepts.some((item) => g.bag.includes(item) && g.padRoom(p, item) && (typeof campOrderKeeps != "function" || !campOrderKeeps(g, p, item))) && !p.spot.out), stock = (p, reason) => point(p.spot, p.spot.id === "pad_wood" ? w("На склад", "Walk to log pile") : w("К прилавку", "Walk to stall"), reason);
  function pine(reason, kind = "pine") {
    let trees = g.trees.filter((t) => t.kind === kind && t.state === "grown" && g.treeOpen(t));
    return trees.sort((a, b) => (a.x - hero.x) ** 2 + (a.z - hero.z) ** 2 - ((b.x - hero.x) ** 2 + (b.z - hero.z) ** 2)), trees.length ? point(trees[0], kind === "birch" ? w("К берёзе", "Walk to birch") : w("К сосне", "Walk to pine"), reason, { trees }) : { reason: w("На делянке отрастают сосны. Возвращайтесь, когда появится крона.", "The pines are regrowing. Return when a new crown appears.") };
  }
  let receiving = () => g.bagFull() && g.bag.some((id3) => campSortOffer52(g, id3)) ? point(campSortSpot52, w("К разгрузке", "Walk to receiving"), w("Остановитесь у вывески с ящиком. Груз перейдёт на полку.", "Stop by the crate sign to leave goods on the shelf.")) : null;
  function sales() {
    if (typeof campOrderReady == "function" && campOrderReady(g)) return till(w("Заказ собран. Отнесите его к кассе и получите оговорённую плату.", "Your order is ready. Bring it to the till to collect its payment."));
    if (g.table > 0) return till(w("На стойке лежат монеты. Подойдите и заберите выручку.", "Coins are on the counter. Walk over to collect them."));
    if (g.queue.length || g.customers.some((c) => c.state !== "leave" && (c.got.length || c.state === "take" || c.after === "take")))
      return till(w("Покупатель уже в лагере. Подождите его у кассы.", "A customer is already in camp. Meet them at the till."));
    if (key==="saw" || key==="market" || key==="birch" || key==="hut") {
      const kind=key==="saw" ? "birch" : "pine";
      const logs=g.bagCount("log_"+kind);
      const left = logs && valleyLoad(g,key,kind);
      if (left && g.trees.some(t=>t.kind===kind && t.state==="grown" && g.treeOpen(t))) {
        const label=kind==="birch" ? w("Берёза на продажу","Birch for sale") :
          key==="hut" ? w("Сосна для пилорамы","Pine for the mill") : w("Брёвна на продажу","Logs for sale");
        return pine(label+" · "+logs+"/"+(logs+left)+w(". Возьмите ещё брёвна для одной поставки.",". Collect more logs for this delivery."),kind);
      }
    }
    if (new Set(g.bag).size > 1) {
      let desk = receiving();
      if (desk) return desk;
    }
    let target2 = inventoryDrop();
    if (target2) return stock(target2, w("В рюкзаке есть товар. Отнесите его на площадку для покупателей.", "You have stock in your pack. Leave it on a sales platform for shoppers."));
    let heldForSites = g.isBuilt("sawmill") || g.builds.get("sawmill")?.state === "holo", claims = heldForSites ? estateFetchClaims(g.workers) : null;
    if (g.salePads().some((p) => Array.from(new Set(p.stock)).some((k) => !heldForSites || CampStock.forSale(g, p, k) > 0 && CampStock.free(g, p, k) > estatePlannedPickup(g, p.spot.id, k, null, claims)))) return till(w("Товар на складе. Следующего покупателя можно встретить у кассы.", "Stock is on sale. Meet the next customer at the till."));
    if (g.bagFull()) return receiving() || { reason: w("Рюкзак заполнен. Освободите место у подходящего цеха или на площадке стройки.", "Your pack is full. Deliver its contents to a workshop or a building site.") };
    if (typeof campOrderSource == "function" && g.campOrders?.active) {
      let at = campOrderSource(g);
      if (at && Number.isFinite(at.x)) return point(at, at.label, at.hint, at.tree ? { trees: [at.tree] } : {});
    }
    return heldForSites && CampStock.reserveForBuild(g, "log_pine") > 0 && g.trees.some((t) => t.kind === "birch" && t.state === "grown" && g.treeOpen(t)) ? pine(w("Сосна нужна для стройки. Продайте берёзовые брёвна, чтобы пополнить кассу.", "Pine is reserved for building. Sell birch logs to raise the missing coins."), "birch") : pine(w("На складе нет свободного товара. Срубите сосну и отнесите брёвна на продажу.", "There are no goods available to sell. Fell a pine and stock the platform."));
  }
  function produce(plank) {
    let inlet = pad("saw_in"), outlet = pad("saw_out");
    if (key === "plank" && outlet?.built && outlet.stock.some((k) => k.startsWith("plank_")) && !g.bagFull()) return point(outlet.spot, w("К готовым доскам", "To finished planks"), w("Доски готовы. Заберите их с выходного настила.", "The planks are ready. Collect them at the output platform."));
    if (outlet?.built && outlet.stock.length >= outlet.cap && !g.bagFull()) return point(outlet.spot, w("К готовым доскам", "To finished planks"), w("Выход лесопилки заполнен. Заберите доски для стройки.", "The output is full. Collect planks for construction."));
    if (inlet?.stock.some((k) => !plank || k === "log_pine")) {
      if (key==="plank" || ["hut","spin","oak","lodge"].includes(key))
        return point(inlet.spot,w("Помочь на пиле","Help at the mill"),
          w("У настила подачи пила работает втрое быстрее. Доски выйдут на соседний настил.", "Stand on the log inlet to triple the cutting speed. Boards arrive on the next deck."),{millHand:true});
      return { reason: w("Сырьё у пилы. Доски появятся на выходной площадке.", "Logs are at the saw. Finished planks will appear on the output platform.") };
    }
    if (inlet?.built && g.bag.some((k) => inlet.spot.accepts.includes(k) && (!plank || k === "log_pine") && g.padRoom(inlet, k)))
      return point(inlet.spot, w("К входу пилорамы", "To the saw inlet"), w("Отнесите брёвна ко входу лесопилки. Носильщик тоже подвозит их со склада.", "Carry logs to the saw inlet. The porter can also fetch them from storage."));
    if (g.bagFull()) {
      let p = inventoryDrop();
      return p ? stock(p, w("Сначала разгрузите рюкзак. Для пилы понадобятся сосновые брёвна.", "Unload your pack first, then bring pine logs to the saw.")) : receiving() || { reason: w("Освободите место в рюкзаке, чтобы подобрать сосновые брёвна.", "Make room in your pack to pick up pine logs.") };
    }
    if (!plank && g.isBuilt("sawmill")) {
      let nearest = g.trees.filter((t) => t.state === "grown" && g.treeOpen(t) && inlet.spot.accepts.includes("log_" + t.kind)).sort((a, b) => (a.x - hero.x) ** 2 + (a.z - hero.z) ** 2 - ((b.x - hero.x) ** 2 + (b.z - hero.z) ** 2));
      if (nearest.length) return point(nearest[0], w("За древесиной", "Gather timber"), w("Подойдёт любая порода. Срубите дерево и отнесите брёвна на вход лесопилки.", "Any timber will do. Fell the tree, then carry its logs to the saw inlet."), { trees: nearest });
    }
    return pine(w("Срубите сосну для пилорамы. Одно бревно даёт одну доску.", "Fell a pine for the sawmill. Each log yields one plank."));
  }
  if (!key) return null;
  if (key === "chop") return pine(w("Подойдите к стволу. Рубка начнётся автоматически.", "Walk up to the trunk. The hero starts chopping automatically."));
  if (key === "unload" && collectOpeningLogs(g) && !g.onPad(pad("pad_wood"))) {
    const need = firstDelivery(g) - g.bagCount("log");
    const more = pine(w("Для верстака соберите ещё брёвна · ", "Logs still needed for the workbench · ") + need);
    if (more.spot) return more;
  }
  if (key === "unload" || key === "sale" || key === "market") return sales();
  if (key === "plank") return produce(!1);
  if (key === "chair") return campChairJourney(g, point, sales);
  if (key === "maple") return campMapleJourney(g, point);
  if (["wharfStore", "train", "trainCash"].includes(key)) return campFreightJourney(g, key, choice, { point, sales, produce });
  if (["ranger", "tours", "hall"].includes(key)) return campGuestJourney(g, key, choice, { point, sales, produce });
  if (["doubleRail", "factory", "export"].includes(key)) return campWorksJourney(g, key, choice, { point, sales, produce });
  if (["road", "joinery", "table", "benches", "bunkhouse", "outpost", "barge"].includes(key)) return campRiverJourney(g, key, choice, { point, sales, produce });
  let target = campJournalActions[key].build;
  if (!target) return null;
  let id2 = campJourneySite(g, target), build = g.builds.get(id2), def = g.buildDef(id2);
  if (!build || !def || build.state === "done") return null;
  if (build.state === "building") {
    const site = Oe[id2], here = !g.passenger39?.aboard && Math.hypot(hero.x-site.x,hero.z-site.z) <= site.r;
    return buildCountdown(def,build,here,B.holo.helpK,qa());
  }
  let remaining = g.remaining(id2), resources = Object.entries({ coins: def.coins, ...def.items }).filter(([, amount]) => amount > 0).map(([kind, total]) => {
    let needed = kind === "coins" ? remaining.coins : remaining.items[kind], have = kind === "coins" ? g.coins : g.bagCount(kind) + CampStock.count(g, kind);
    return { kind, total, paid: total - needed, have, short: Math.max(0, needed - have) };
  }), money = resources.find((r) => r.kind === "coins")?.short || 0, missing = resources.find((r) => r.kind !== "coins" && r.short), canChoose = !!(g.isBuilt("sawmill") && money && missing && build.state === "holo"), method = canChoose && choice?.site === id2 ? choice.method : "coins", withCosts = (action) => ({
    ...action,
    resources,
    site: id2,
    title: id2 === target ? "" : campJourneyTitle(id2),
    choices: canChoose,
    method
  });
  if (build.state === "locked") {
    if (def.unlock.startsWith("sold:")) {
      let threshold = Number(def.unlock.slice(5)), sale = sales(), left = Math.max(0, threshold - g.stats.sold);
      return sale.reason = remainingSales(left, qa()) + sale.reason, withCosts(sale);
    }
    return withCosts({ reason: campJournalActions[key].hint[qa() === "ru" ? 0 : 1] });
  }
  if (money && (!canChoose || method === "coins"))
    return g.bagFull() && resources.some((r) => r.kind !== "coins" && r.paid < r.total && g.bagCount(r.kind) > 0) ? withCosts(point(Oe[id2], w("Внести часть", "Deliver a part"), w("В рюкзаке есть материалы для этой стройки. Внесите их, чтобы освободить место для товара.", "Contribute the building supplies in your pack to make space for goods."), { build: id2 })) : withCosts(sales());
  if (missing) {
    // Paid sites reserve their lumber even when there are more unlocked
    // projects than visible building circles. Otherwise a busy market can
    // sell each fresh plank before the journal ever suggests the site.
    if (!money && remaining.coins > 0 && missing.kind.startsWith("plank"))
      return withCosts(point(Oe[id2], w("Начать стройку", "Start construction"),
        w("Внесите монеты в круге стройки. Пилорама отложит для неё доски.",
          "Pay at the building circle so the sawmill sets aside boards for this project."), { build: id2 }));
    if (g.bagFull() && g.bagCount(missing.kind) > 0)
      return withCosts(point(Oe[id2], w("Внести часть", "Deliver a part"), w("Рюкзак полон. На площадке герой внесёт то, что уже есть, и освободит место.", "Your pack is full. Visit the site to contribute what you have and free some space."), { build: id2 }));
    if (missing.kind.startsWith("plank")) return withCosts(produce(missing.kind === "plank_pine"));
    if (g.bagFull()) {
      let p = inventoryDrop();
      return withCosts(p ? stock(p, w("Сначала освободите место в рюкзаке для строительного леса.", "First make room in your pack for building timber.")) : receiving() || { reason: w("Рюкзак заполнен. Доставьте груз в подходящий цех и вернитесь за сосной.", "Your pack is full. Drop the cargo at its workshop, then return for pine.") });
    }
    return withCosts(pine(w("Сосна даст недостающий лес. Оплата учитывает и рюкзак, и свободный запас склада.", "Fell a pine for the missing timber. The site accepts your pack and unreserved stores.")));
  }
  return withCosts(point(Oe[id2], w("К площадке", "Walk to site"), w("Всё собрано. Встаньте в круг, чтобы внести материалы и монеты.", "Supplies are ready. Stand in the circle to contribute materials and coins."), { build: id2 }));
}
function campJourneyDisplay(j) {
  let box = j.el?.querySelector(".cj-route");
  if (!box || box.closest(".camp-journal-content").hidden) return;
  let g = j.g, chapter = campJournalChapters[j.browse], current = j.browse === g.campJournal.stamped, next = current && chapter.tasks.find((k) => campJournalValue(g, k) < (campJournalActions[k].total || 1)), openHall = j.browse === 9 && g.campJournal.stamped === campJournalChapters.length && TrailLogic.get(g)?.stage === 2, plan = next ? campJourney(g, next, j.routeChoice) : openHall ? campHallAfter219(g) : null;
  j.routePlan = plan;
  let north = j.el.querySelector(".cj-north210"), first = j.browse === 4 && current ? campRiverFirst211(g, plan) : null, house = j.browse === 5 && current ? campHomeReceipt213(g) : null, maple = j.browse === 6 && current ? campMapleReceipt214(g) : null, cedar = j.browse === 7 && current ? campCedarReceipt215(g) : null, works = j.browse === 8 && current ? campWorksReceipt217(g) : null, ranger = j.browse === 9 && (current || openHall) ? campRangerReceipt218(g) : null, note = j.el.querySelector(".cj-river211-note");
  if (north.classList.toggle("ranger-trail218", !!ranger), north.classList.toggle("works-trail217", !!works), north.classList.toggle("maple-trail214", !!maple), north.classList.toggle("cedar-trail215", !!cedar), north.hidden = !current && !openHall || j.browse !== 3 && !first && !house && !maple && !cedar && !works && !ranger, note.hidden = !first?.open && !house && !maple && !cedar && !works && !ranger, north.classList.toggle("cj-river211", !!first || !!house || !!maple || !!cedar || !!works || !!ranger), ranger ? (campRangerTrail218(north, ranger), campTownText46(note, ranger.line)) : works ? (campWorksTrail217(north, works), campTownText46(note, works.line)) : cedar ? (campCedarTrail215(north, cedar), campTownText46(note, cedar.receipt)) : maple ? (campMapleTrail214(north, maple), campTownText46(note, maple.receipt)) : house ? (campHomeTrail213(north, house), campTownText46(note, house.receipt)) : first ? (north.northSig210 = null, campRiverTrail211(north, g, plan), first.open && campTownText46(note, first.workshop ? first.receipt : first.label + " · " + estateWords("Балки на складе: ", "Beams in store: ") + first.ready + " · " + first.recipe)) : north.hidden || (north.riverSig211 = null, campNorthTrail210(north, g, plan)), !plan) {
    box.hidden = !0;
    return;
  }
  let hint = j.el.querySelector(".cj-hint");
  hint.hidden = !0, box.hidden = !1;
  let w = estateWords, table = box.querySelector("table"), rows = plan.resources || [];
  table.hidden = !rows.length, table.classList.toggle("cr-recipe", !!plan.recipe);
  let contract = box.querySelector("[data-cj=hireCedar]"), rail = j.browse === 8 && RailLogic.visual(g);
  const offer = contract.parentElement;
  offer.hidden = contract.hidden = !crewOffer(g,rail);
  if (!offer.hidden) {
    campTownText46(offer.firstElementChild, w("Артель сама заготавливает кедр для поездов. Найм оплачивается один раз.", "The crew fells cedar for the trains. Pay once to hire them."));
    campTownText46(contract, w("Нанять артель · 160 монет", "Hire crew · 160 coins"));
    contract.disabled = g.coins < 160;
  }
  let local = box.querySelector("[data-cj=shop]"), foreman = plan.village && j.overlay.openCampForeman && typeof campVillageStation == "function" && campVillageStation(g), station = plan.harbor && j.overlay.openCampFerry && typeof campFerryStation == "function" && campFerryStation(g) ? "ferry" : foreman ? "foreman" : plan.river && j.overlay.openCampJoinery && typeof campJoinStation == "function" && campJoinStation(g);
  local.hidden = !station || station === "depot" && plan.riverAction === "iron" || plan.mapleAction === "manifest", station && (local.textContent = station === "ferry" ? w("Осмотреть груз баркаса", "Inspect the barge cargo") : station === "foreman" ? w("Открыть ведомость обоза", "Open the freight manifest") : station === "depot" ? w("Открыть речной склад", "Open the river depot") : w("Открыть верстак плотника", "Open the joiner’s bench")), local.dataset.station = station || "";
  let caption = table.caption;
  caption.hidden = !plan.title, caption.textContent !== (plan.title || "") && (caption.textContent = plan.title || "");
  let method = box.querySelector(".cj-method");
  if (method.hidden = !plan.choices, plan.choices) {
    method.setAttribute("aria-label", w("Что собрать для стройки", "Which supplies to gather"));
    for (let b of method.children) {
      let label = b.dataset.method === "coins" ? w("Выручка", "Earn coins") : w("Материалы", "Make supplies");
      b.textContent !== label && (b.textContent = label), b.setAttribute("aria-pressed", String(b.dataset.method === plan.method));
    }
  }
  let sig = qa() + !!plan.recipe + JSON.stringify(rows);
  if (rows.length && box.costSignature !== sig) {
    box.costSignature = sig;
    let th2 = (t, scope = "col") => '<th scope="' + scope + '">' + t + "</th>";
    table.querySelector("thead").innerHTML = "<tr>" + [plan.recipe ? w("Рецепт", "Recipe") : w("Смета", "Cost"), w("Внесено", "Paid in"), w("Есть", "Have"), w("Нужно ещё", "Short")].map((t) => th2(t)).join("") + "</tr>", table.querySelector("tbody").innerHTML = rows.map((r) => "<tr>" + th2('<i aria-hidden="true">' + (r.kind === "table" ? it.hammer : r.kind === "leather" ? Mt.leather || it.hide || it.log : r.kind === "brackets" ? Mt.ingot : r.kind === "beams" || r.kind === "dryOak" || r.kind.startsWith("plank") ? it.plank : r.kind === "coins" ? it.coin : it.log) + "</i>" + (r.kind === "dryOak" ? w("сухой дуб", "dry oak") : estateItem(r.kind)), "row") + "<td>" + r.paid + "/" + r.total + "</td><td>" + r.have + '</td><td class="' + (r.short ? "missing" : "ready") + '">' + (r.short || "✓") + "</td></tr>").join("");
  }
  let text = box.querySelector("p"), button = box.querySelector("[data-cj=walk]"), reason = j.routeIssueUntil > performance.now() ? w("Прямого маршрута пока нет. Подойдите к делянке или выберите другую дорогу.", "No open route from here yet. Move closer or try a different path.") : plan.atTill ? w("Вы у кассы. Выручка попадёт в кошелёк сама.", "You’re at the till. You’ll collect the coins automatically.") : plan.reason + (plan.atWork ? w(" Закройте дневник, чтобы продолжить работу.", " Close the journal to let the work continue.") : "");
  text.textContent !== reason && (text.textContent = reason), button.hidden = !!plan.atTill || !!plan.atWork || !plan.spot && !plan.riverAction && !plan.villageTrack && !plan.mapleAction && !plan.factoryAction, button.hasPrice !== !!plan.riverAction && (button.hasPrice = !!plan.riverAction, button.firstElementChild.innerHTML = button.hasPrice ? it.coin : it.boots), plan.label && button.lastChild.textContent !== plan.label && (button.lastChild.textContent = plan.label);
}
var campOrderBook = {
  hearth: { name: ["Дрова для сторожки", "Watch hut firewood"], goods: { log_pine: 2 }, coins: 9 },
  stove: { name: ["Растопка для пекарни", "Bakery kindling"], goods: { log_pine: 3 }, coins: 13 },
  cook: { name: ["Котелки у костра", "Camp cooks"], goods: { log_pine: 2 }, coins: 10 },
  fence: { name: ["Починка изгороди", "Fence repair"], goods: { log_pine: 5 }, coins: 23 },
  steps: { name: ["Ступени к роднику", "Spring steps"], goods: { log_pine: 4 }, coins: 18 },
  watch: { name: ["Навес для дозора", "Watch shelter"], goods: { log_pine: 6 }, coins: 27 },
  birch: { need: ["trail_birch"], name: ["Жаркая печь", "Birchwood stove"], goods: { log_birch: 3 }, coins: 22 },
  bath: { need: ["trail_birch"], name: ["Банька у ручья", "Creekside bathhouse"], goods: { log_pine: 2, log_birch: 2 }, coins: 24 },
  crates: { need: ["sawmill"], name: ["Ящики для рассады", "Seedling crates"], goods: { plank_pine: 2 }, coins: 29 },
  shelf: { need: ["sawmill"], name: ["Полки для лавки", "Shop shelves"], goods: { plank_pine: 3 }, coins: 43 },
  sled: { need: ["sawmill", "trail_birch"], name: ["Полозья для саней", "Sledge runners"], goods: { log_birch: 2, plank_pine: 2 }, coins: 44 },
  table: { need: ["sawmill", "trail_birch"], name: ["Стол для артели", "Crew table"], goods: { plank_birch: 2, plank_pine: 1 }, coins: 48 },
  beams: { need: ["gate_oak", "sawmill"], name: ["Мостки у брода", "Footbridge at the ford"], goods: { log_oak: 2, plank_pine: 3 }, coins: 84 },
  dresser: { need: ["gate_oak", "sawmill"], name: ["Шкаф для кордона", "Outpost cabinet"], goods: { plank_oak: 2, plank_pine: 2 }, coins: 127 }
}, campOrderGroups = [["hearth", "stove", "cook"], ["fence", "steps", "watch"], ["birch", "bath"], ["crates", "shelf"], ["sled", "table"], ["beams", "dresser"]];
function campOrderRestore(raw) {
  let valid = (id2) => typeof id2 == "string" && Object.hasOwn(campOrderBook, id2) ? id2 : "", count = Number.isSafeInteger(raw?.count) && raw.count >= 0 ? Math.min(raw.count, 1e9) : 0, active = valid(raw?.active), result = { count, active, last: count ? valid(raw?.last) : "" };
  return active && raw?.follow === !0 && (result.follow = !0), result;
}
function campOrderUnlocked(g) {
  return g.stats.firstSale >= 0 || g.stats.sold > 0;
}
function campCrewOrder206(g) {
  return g.campJournal?.stamped === 3 && g.isBuilt("hut") && g.isBuilt("sawmill") && campOrderUnlocked(g) && !g.campOrders?.count;
}
function campOrderOffers(g) {
  if (!campOrderUnlocked(g)) return [];
  let n = g.campOrders?.count || 0, groups = campOrderGroups.filter((pool) => (campOrderBook[pool[0]].need || []).every((id2) => g.isBuilt(id2))), rotated = (groups.length <= 3 ? groups : [groups[0], groups[1 + n % (groups.length - 2)], groups[groups.length - 1]]).map((pool) => pool[n % pool.length]);
  return campCrewOrder206(g) ? ["crates", ...rotated.filter((id2) => id2 !== "crates")] : rotated;
}
function campOrderActive(g) {
  return g.campOrders?.active ? campOrderBook[g.campOrders.active] : null;
}
function campOrderReady(g) {
  let order = campOrderActive(g);
  return !!order && Object.entries(order.goods).every(([id2, n]) => g.bagCount(id2) >= n);
}
function campOrderKeeps(g, pad, item) {
  if (campRangerReserve(g, item) || item === "hide" && g.bagCount(item) <= campHideProtected(g)) return !0;
  let recipe = campKitchenRecipes[g.journeyWalk?.kitchenRecipe];
  if (recipe && (item === "meat" || item === "berry") && g.bagCount(item) <= recipe[item]) return !0;
  let wanted = g.campOrders?.active && campOrderBook[g.campOrders.active].goods[item];
  return wanted && (pad.spot.sale || pad.spot.id === "saw_in") && g.bagCount(item) <= wanted;
}
function campOrderSpare(g, pad, item) {
  return Math.max(0, CampStock.forWork(g, pad, item) - estatePlannedPickup(g, pad.spot.id, item));
}
function campOrderBoards63(g, pad, item) {
  let due = (campOrderActive(g)?.goods[item] || 0) - g.bagCount(item);
  if (due <= 0 || !pad?.built || pad.spot.id !== "saw_out" || !pad.stock.includes(item)) return 0;
  let row = campPlankShelf59(g)[item];
  if (!row) return 0;
  let merchant = g.merchant, prior = merchant?.state === "wait" && merchant.item === item && merchant.got > 0 ? merchant.need - merchant.got : 0;
  return Math.max(0, Math.min(due, row.contract - prior));
}
function campOrderOutputRule(g, pad, id2) {
  let order = campOrderActive(g), ranger = g.rangerTasks;
  return ranger?.active && ranger.claimed === 2 && ranger.method === "plank" && pad.spot.id === "saw_out" && campRangerGoods(id2, "plank") && campRangerCarried(g, "plank") < 3 - ranger.progress ? campOrderSpare(g, pad, id2) > 0 : pad.spot.id !== "saw_out" || !order || !(order.goods[id2] > g.bagCount(id2)) ? null : campWoodKinds38.includes(id2) ? campOrderBoards63(g, pad, id2) > 0 : campOrderSpare(g, pad, id2) > 0;
}
function campOrderDeliver(g) {
  if (!g.campOrders?.active || !g.playerAtCashier() || !campOrderReady(g) || g.heroLocked()) return !1;
  let state = g.campOrders, key = state.active, order = campOrderBook[key], remaining = { ...order.goods }, slots = [];
  for (let i = g.bag.length - 1; i >= 0; i--) {
    let item = g.bag[i];
    remaining[item] > 0 && (remaining[item]--, slots.push({ item, slot: i }));
  }
  if (Object.values(remaining).some((n) => n !== 0)) return !1;
  for (let { item, slot } of slots)
    g.bag.splice(slot, 1), g.stats.soldBy[item] = (g.stats.soldBy[item] || 0) + 1;
  return g.stats.sold += slots.length, g.stats.earned += order.coins, g.stats.lastProgress = g.time, g.coins += order.coins, state.last = key, state.active = "", delete state.follow, state.count++, g.events.push({ type: "localOrderPaid", slots, coins: order.coins }), !0;
}
var campOrderItemNames = {
  log_pine: ["Сосновые брёвна", "Pine logs"],
  log_birch: ["Берёзовые брёвна", "Birch logs"],
  log_oak: ["Дубовые брёвна", "Oak logs"],
  plank_pine: ["Сосновые доски", "Pine boards"],
  plank_birch: ["Берёзовые доски", "Birch boards"],
  plank_oak: ["Дубовые доски", "Oak boards"]
};
function campOrderSource(g) {
  let order = campOrderActive(g);
  if (!order) return null;
  let k = qa() === "ru" ? 0 : 1, till = { x: ei.playerRing[0], z: ei.playerRing[1], label: ["К кассе", "Go to till"][k], hint: ["Отнесите груз в круг у кассы.", "Bring the load to the circle at the till."][k] };
  if (campOrderReady(g)) return till;
  let missing = Object.keys(order.goods).filter((id2) => g.bagCount(id2) < order.goods[id2]), out = g.pads.get("saw_out"), feed = g.pads.get("saw_in");
  if (!g.bagFull()) {
    let ready = missing.find((id2) => id2.startsWith("plank_") && campOrderOutputRule(g, out, id2));
    if (ready) {
      let goods = campOrderItemNames[ready][k];
      return { ...out.spot, label: ["Забрать доски", "Pick up boards"][k], hint: goods + [" ждут на выходе пилы. Заберите их для заказа.", " are waiting at the saw outlet. Pick them up for the order."][k] };
    }
  }
  let item = missing.find((id2) => id2.startsWith("plank_") && g.bagCount("log_" + id2.slice(6)) > 0) || missing[0], kind = item.split("_")[1], log = "log_" + kind, plank = item.startsWith("plank_"), h = g.world.hero;
  if (g.bagFull() && !(plank && g.bagCount(log) > 0)) {
    let unload = [...g.pads.values()].find((p) => p.built && p.spot.sale && g.bag.some((id2) => p.spot.accepts.includes(id2) && g.bagCount(id2) > (order.goods[id2] || 0) && g.padRoom(p, id2)));
    return unload ? { ...unload.spot, label: ["Освободить рюкзак", "Unload pack"][k], hint: ["Отнесите лишний товар на площадку. В рюкзаке останется груз для заказа.", "Unload surplus goods at the stand. The requested quantity stays in your pack."][k] } : { label: ["Рюкзак заполнен", "Pack is full"][k], hint: ["Сдайте лишние материалы в мастерскую или на стройку, затем возвращайтесь за грузом.", "Use spare supplies at a workshop or building site, then come back for the cargo."][k] };
  }
  if (plank) {
    if (g.bagCount(log) > 0 && feed?.built) return { ...feed.spot, label: ["Подать брёвна", "Feed the saw"][k], hint: ["Поднесите брёвна ко входу пилы.", "Bring the logs to the sawmill inlet."][k] };
    if (!g.bagFull() && feed?.stock.includes(log) && out?.built) return { ...out.spot, label: ["К выходу пилы", "Go to mill output"][k], hint: out.stock.includes(item) ? ["Готовые доски уже отложены. Дождитесь свободной партии у выхода пилы.", "These boards are already reserved. Wait for a spare batch at the outlet."][k] : ["Пила работает. Заберите свободные доски на выходе.", "The mill has timber. Collect spare boards at the output."][k] };
  }
  let tree = null, distance = 1 / 0;
  for (let t of g.trees) {
    if (t.kind !== kind || t.state !== "grown" || !g.treeOpen(t)) continue;
    let d = Math.hypot(t.x - h.x, t.z - h.z);
    d < distance && (tree = t, distance = d);
  }
  let names = { pine: ["К сосне", "Find pine"], birch: ["К берёзе", "Find birch"], oak: ["К дубу", "Find oak"] };
  return tree ? { x: tree.x, z: tree.z, tree, label: names[kind][k], hint: plank ? ["Срубите дерево этой породы и отнесите брёвна на лесопилку.", "Cut the matching timber, then bring it to the sawmill."][k] : ["Подойдите к отмеченному дереву с топором.", "Walk up to the marked tree to cut timber."][k] } : { label: ["Лес подрастает", "Trees regrowing"][k], hint: ["Подождите, пока подрастёт следующее дерево нужной породы.", "Wait for a tree of the required species to regrow."][k] };
}
var campOrderStamps = { hearth: 0, stove: 0, cook: 0, fence: 1, steps: 1, watch: 1, birch: 2, bath: 2, crates: 3, shelf: 3, sled: 4, table: 5, beams: 1, dresser: 5 };
function campOrderStamp(id2) {
  return '<i aria-hidden="true" class="co-medal" style="--co-tile:' + campOrderStamps[id2] * 20 + '%"></i>';
}
var CampOrderDesk = class {
  constructor(journal) {
    this.j = journal, this.g = journal.g, this.ordersTab = !1;
  }
  mount(wrap, preferOrders = !1) {
    this.host = wrap, this.routeFailed = !1, this.ordersTab = preferOrders || !!this.j.advertiseOrder, this.signature = "";
    let content = wrap.querySelector(".camp-journal-content"), nav = document.createElement("nav");
    nav.className = "co-tabs", nav.hidden = !0, nav.innerHTML = '<button type="button" data-order-tab="chapter"></button><button type="button" data-order-tab="orders"></button><button type="button" data-cj="crew" hidden></button>', content.before(nav), this.nav = nav, this.chapter = content;
    let panel = document.createElement("section");
    panel.className = "co-panel", panel.hidden = !0, panel.setAttribute("aria-live", "off"), content.after(panel), this.panel = panel, nav.addEventListener("click", (event) => {
      let button = event.target.closest("[data-order-tab]");
      if (button) {
        this.ordersTab = button.dataset.orderTab === "orders";
        if (this.ordersTab) stopLetter();
        this.signature = "";
        this.paint();
      }
    }), panel.addEventListener("click", (event) => {
      let button = event.target.closest("[data-order-do]");
      if (!button) return;
      let g = this.g, s = g.campOrders, action = button.dataset.orderDo;
      if (action === "joinery") {
        !s.active && s.last === "table" && !campJournalValue(g, "table") && this.j.followJoinery63?.();
        return;
      }
      if (action === "accept") {
        let id2 = button.dataset.offer;
        if (s.active || !campOrderOffers(g).includes(id2)) return;
        s.active = id2, delete s.follow, this.j.save();
      }
      if (action === "cancel" && s.active && (s.active = "", delete s.follow, this.j.save()), action === "route")
        if (this.routeFailed = !1, campOrderDeliver(g))
          this.j.save();
        else {
          let at = campOrderSource(g);
          if (!Number.isFinite(at?.x)) return;
          this.j.overlay.closeSheet(), this.j.orderWalk?.(at) ? g.estateLessons?.off || (s.follow = !0, this.j.save()) : (this.j.advertiseOrder = !0, this.j.open(), this.routeFailed = !0, this.signature = "", this.paint());
          return;
        }
      this.signature = "", this.j.tick(1, !0), (this.panel.querySelector("[data-order-do=route]:not(:disabled),[data-order-do=accept]") || this.nav.querySelector("[data-order-tab=orders]")).focus({ preventScroll: !0 });
    }), this.paint();
  }
  goods(order, active) {
    let locale = qa() === "ru" ? 0 : 1;
    return Object.entries(order.goods).map(([id2, qty]) => {
      let held = Math.min(qty, this.g.bagCount(id2)), complete = active && held === qty, art = id2.startsWith("plank_") ? '<i class="lot58-sample" aria-hidden="true"></i>' : '<i aria-hidden="true">' + ia(id2) + "</i>", count = (active ? held + " / " : "×") + qty;
      return '<li data-kind="' + id2 + '" class="' + (complete ? "co-packed" : "") + '">' + art + "<span>" + campOrderItemNames[id2][locale] + "</span><b>" + count + "</b></li>";
    }).join("");
  }
  paint() {
    if (!this.host?.isConnected) return;
    let g = this.g, w = estateWords, k = qa() === "ru" ? 0 : 1, unlocked = campOrderUnlocked(g);
    this.nav.hidden = !unlocked && !g.isBuilt("sawmill"), this.ordersTab = unlocked && this.ordersTab, this.nav.setAttribute("aria-label", w("Раздел дневника", "Journal section")), this.chapter.hidden = this.ordersTab, this.panel.hidden = !this.ordersTab;
    let [chap, board, crew] = this.nav.children;
    if (board.hidden = !unlocked, crew.hidden = !g.isBuilt("sawmill") || !this.j.overlay.openCampCrew, crew.textContent = w("Бригада", "Crew"), chap.textContent = w("Главы", "Chapters"), board.textContent = w("Заказы", "Orders") + (g.campOrders.active ? " •" : ""), chap.setAttribute("aria-pressed", String(!this.ordersTab)), board.setAttribute("aria-pressed", String(this.ordersTab)), !this.ordersTab) return;
    let s = g.campOrders, order = campOrderActive(g), at = order ? campOrderSource(g) : null, offers = order ? [] : campOrderOffers(g), sig = [k, s.count, s.active, offers.join("-"), order ? Object.keys(order.goods).map((id2) => g.bagCount(id2)).join("-") : "", at?.label || "", at?.hint || "", s.last, campJournalValue(g, "table"), this.routeFailed, g.playerAtCashier()].join("|");
    if (this.signature === sig) return;
    this.signature = sig;
    let lastFocused = this.panel.contains(document.activeElement) ? { ...document.activeElement.dataset } : null, payment = (coins) => '<span class="co-pay">' + it.coin + "<b>" + coins + "</b></span>";
    if (order) {
      let deliver = g.playerAtCashier() && campOrderReady(g);
      this.panel.innerHTML = '<div class="co-ticket co-current">' + campOrderStamp(s.active) + '<div class="co-head"><small>' + w("ВАШ ЗАКАЗ", "YOUR ORDER") + "</small>" + payment(order.coins) + "</div><h3>" + order.name[k] + "</h3><ul>" + this.goods(order, !0) + "</ul><p>" + (this.routeFailed ? w("Путь закрыт. Выберите направление ещё раз.", "Path blocked. Choose the route again.") : at.hint) + '</p><div class="co-footer"><button type="button" class="co-go" data-order-do="route" ' + (Number.isFinite(at.x) ? "" : "disabled") + ">" + (deliver ? w("Передать груз", "Hand over") : at.label) + '</button><button type="button" class="co-cancel" data-order-do="cancel">' + w("Отказаться", "Cancel order") + "</button></div></div>";
    } else {
      let joinery = s.last === "table" && !campJournalValue(g, "table") && this.j.followJoinery63 ? '<button class="co-go co-joinery" type="button" data-order-do="joinery">' + w("К речной столярке", "To the river joinery") + "</button>" : "", memo = s.last ? '<div class="co-receipt"><p>✓ ' + campOrderBook[s.last].name[k] + " · +" + campOrderBook[s.last].coins + w(" монет", " coins") + "</p>" + joinery + "</div>" : "";
      this.panel.innerHTML = memo + '<p class="co-intro">' + w("Выберите один заказ. Оплата при доставке из рюкзака к кассе.", "Take one order. Deliver the goods from your pack to the till for payment.") + "</p>" + offers.map((id2) => {
        let o = campOrderBook[id2], first = id2 === "crates" && campCrewOrder206(g);
        return '<article class="co-ticket' + (first ? " co-crew206" : "") + '">' + campOrderStamp(id2) + (first ? '<small class="co-field206">' + w("ПЕРВЫЙ ЗАКАЗ АРТЕЛИ", "CREW’S FIRST ORDER") + "</small>" : "") + '<div class="co-head"><h3>' + o.name[k] + "</h3>" + payment(o.coins) + "</div><ul>" + this.goods(o, !1) + '</ul><button type="button" class="co-take" data-order-do="accept" data-offer="' + id2 + '">' + w("Взять заказ", "Accept order") + "</button></article>";
      }).join("");
    }
    lastFocused && Array.from(this.panel.querySelectorAll("button")).find((b) => Object.entries(lastFocused).every(([key, val]) => b.dataset[key] === val))?.focus({ preventScroll: !0 });
  }
};
function campMountView40(stage, hud, settings, save) {
  let button = document.createElement("button");
  button.type = "button", button.className = "camp-view40";
  let icon = document.createElement("canvas");
  icon.width = icon.height = 84, icon.setAttribute("aria-hidden", "true"), button.appendChild(icon), hud.side.prepend(button), stage.overview40 = settings.overview === !0;
  function paint() {
    let wide = stage.overview40, label = wide ? estateWords("Приблизить камеру", "Zoom in") : estateWords("Отдалить камеру", "Zoom out");
    button.title = label + " (Z)", button.setAttribute("aria-label", estateWords("Обзор лесничества", "Forestry overview")), button.setAttribute("aria-pressed", String(wide));
    let c = icon.getContext("2d");
    c.setTransform(2, 0, 0, 2, 0, 0), c.clearRect(0, 0, 42, 42), c.lineCap = "round", c.lineJoin = "round";
    function line(x, y, xx2, yy, ink, weight) {
      c.beginPath(), c.moveTo(x, y), c.lineTo(xx2, yy), c.strokeStyle = ink, c.lineWidth = weight, c.stroke();
    }
    line(25, 25, 35, 35, "#27392e", 8), line(25, 24, 34.7, 33.7, "#e5c682", 5.5), line(29, 29, 34.7, 34.7, "#b99359", 3.1);
    let lens = c.createLinearGradient(0, 5, 0, 30);
    lens.addColorStop(0, "#96c7ad"), lens.addColorStop(1, "#4f7764"), c.beginPath(), c.arc(17.6, 17.6, 12.2, 0, Math.PI * 2), c.fillStyle = lens, c.fill(), c.strokeStyle = "#283a2d", c.lineWidth = 4.7, c.stroke(), c.strokeStyle = "#e3cc90", c.lineWidth = 2.7, c.stroke(), c.beginPath(), c.arc(17.6, 17.6, 9.3, 3.32, 4.44), c.strokeStyle = "#dbefcc", c.lineWidth = 1.15, c.stroke(), line(12.1, 18.3, 23.1, 18.3, "#344e3c", 3.7), wide && line(17.6, 12.8, 17.6, 23.8, "#344e3c", 3.7), line(12.1, 17.6, 23.1, 17.6, "#fff2c9", 2.7), wide && line(17.6, 12.1, 17.6, 23.1, "#fff2c9", 2.7);
  }
  button.addEventListener("click", () => {
    stage.overview40 = !stage.overview40, settings.overview = stage.overview40, paint(), save();
  }), paint(), x1(paint);
  return { button, wide: () => stage.overview40 };
}
var campShiftUnit41 = 6, campShiftReserve41 = 20;
function campShiftInfo54(g) {
  let s = g.firstShift41 || {}, orders = s.orders || 0, goal = campShiftUnit41, previous = Math.max(0, (orders - 1) * goal), permanent = g.isBuilt("hut"), worker = g.workers.list.find((w) => w.kind === "lumberjack") || null, phase = orders > 0 && (s.delivered || 0) < orders * goal && (!permanent || !!s.finishingHut54) ? "working" : permanent ? "resident" : g.stats.firstSale < 0 ? "locked" : orders ? "done" : "offer";
  return {
    phase,
    worker,
    permanent,
    orders,
    goal,
    cut: Math.max(0, (s.cut || 0) - previous),
    delivered: Math.max(0, (s.delivered || 0) - previous),
    totalCut: s.cut || 0,
    totalDelivered: s.delivered || 0,
    pile: g.pads.get("pad_wood"),
    repeat: !!s.repeat,
    canPay: (phase === "offer" || phase === "done") && g.coins + campShiftCredit41(g) >= 6
  };
}
function campShiftBoardVisible54(j) {
  let info = campShiftInfo54(j.g);
  return info.phase !== "resident" && info.phase !== "locked" && j.browse === Math.min(j.g.campJournal.stamped, campJournalChapters.length - 1);
}
function campShiftHomePlan54(g) {
  if (g.isBuilt("hut") || g.stats.firstSale < 0) return null;
  let key = g.builds.get("sawmill")?.state === "locked" && g.builds.get("pad_meat")?.state === "locked" ? "birch" : "hut", site = campJourneySite(g, campJournalActions[key].build), plan = campJourney(g, key);
  if (!plan) return null;
  if (!plan.spot && g.builds.get(site)?.state === "building") {
    let spot = Oe[site];
    if (spot) return { ...plan, site, spot, build: site, label: estateWords("К стройке", "To the building site") };
  }
  return plan;
}
function campShiftWorker54(g, worker) {
  return campShiftWorks41(g) && worker === g.workers.list.find((w) => w.kind === "lumberjack");
}
function campShiftDelivered54(g) {
  let s = g.firstShift41;
  s.delivered++, s.delivered === campShiftUnit41 && (s.receipt54 = !0), s.finishingHut54 && s.delivered >= s.orders * campShiftUnit41 && delete s.finishingHut54, g.estateCommitted = !0;
}
function campShiftWorkerSeconds54(g, seconds, prepaid) {
  if (campShiftWorks41(g) && !g.isBuilt("hut")) return 0;
  let reserved = campShiftWorks41(g) ? seconds : Math.min(seconds, prepaid || 0);
  return Math.max(0, seconds * g.workers.wanted("lumberjack") - reserved);
}
function campShiftState41(raw) {
  let num = (v, n) => Number.isSafeInteger(v) ? Math.min(n, Math.max(0, v)) : 0, orders = num(raw?.orders, 1e7), cut = num(raw?.cut, orders * campShiftUnit41), delivered = num(raw?.delivered, cut);
  return { orders, cut, delivered, repeat: !!raw?.repeat && delivered >= 6, ...raw?.receipt54 === !0 && delivered >= campShiftUnit41 ? { receipt54: !0 } : {}, ...raw?.finishingHut54 === !0 && delivered < orders * campShiftUnit41 ? { finishingHut54: !0 } : {} };
}
function campShiftWorks41(g) {
  let s = g.firstShift41;
  return !!s?.orders && (!g.isBuilt("hut") || s.finishingHut54 === !0 && s.delivered < s.orders * campShiftUnit41);
}
function campShiftCredit41(g) {
  if (g.coins >= 6 || g.firstShift41?.orders || g.campJournal?.stamped !== 0) return 0;
  let first = campJournalChapters[0];
  return first.tasks.every((k) => campJournalValue(g, k) === (campJournalActions[k].total || 1)) ? first.reward : 0;
}
function campShiftOrder41(g) {
  let s = g.firstShift41;
  if (!s || g.stats.firstSale < 0 || g.isBuilt("hut") || s.delivered !== s.orders * campShiftUnit41 || g.coins < 6 && (!campShiftCredit41(g) || !campJournalGrant(g, 0))) return !1;
  let first = !s.orders;
  if (g.coins -= 6, s.orders++, g.workers.sync(), first) {
    let w = g.workers.list.find((v) => v.kind === "lumberjack");
    if (w) {
      let nav = estateWorkerNav(g.workers), xy = nav.nearestFree(nav.ci(ei.playerRing[0] - 1.75), nav.cj(ei.playerRing[1] + 0.65));
      [w.x, w.z] = nav.center(...xy), w.lastX = w.x, w.lastZ = w.z, w.recheck = 0, w.path = [];
    }
  }
  return g.estateCommitted = !0, !0;
}
function campShiftRepeat41(g) {
  let s = g.firstShift41;
  if (!s?.repeat || s.delivered !== s.orders * campShiftUnit41 || g.coins < campShiftReserve41 + 6 || g.isBuilt("hut")) return;
  let pad = g.pads.get("pad_wood");
  pad && pad.cap - pad.stock.length >= campShiftUnit41 && campShiftOrder41(g);
}
function campShiftFall41(g, tree, id2) {
  id2 <= 0 || !campShiftWorks41(g) || g.workers.list.find((w) => w.kind === "lumberjack")?.id !== id2 || (g.firstShift41.cut += B.trees[tree.kind].logs, g.estateCommitted = !0);
}
function campShiftRest41(g) {
  let s = g.firstShift41;
  return s.cut >= s.orders * campShiftUnit41;
}
function campShiftSavedCuts41(g) {
  if (!campShiftWorks41(g)) return g.stats.treesCut;
  let id2 = g.workers.list.find((w) => w.kind === "lumberjack")?.id;
  return g.stats.treesCut + g.trees.filter((t) => t.state === "falling" && t.by === id2).length;
}
function campShiftFallCargo41(g, worker) {
  if (!campShiftWorker54(g, worker)) return [];
  let cargo = [];
  for (let tree of g.trees) if (tree.state === "falling" && tree.by === worker.id) for (let i = 0; i < B.trees[tree.kind].logs; i++) cargo.push("log_" + tree.kind);
  return cargo;
}
function campShiftAway41(g, seconds) {
  let s = g.firstShift41;
  if (!campShiftWorks41(g) || s.delivered >= s.orders * campShiftUnit41 || seconds < 5) return;
  let hand = g.workers.list.find((w) => w.kind === "lumberjack");
  if (!hand) return;
  let clock = g.time, events = g.events.length, spent = 0;
  for (let left = Math.min(seconds, 150); left > 0 && s.delivered < s.orders * campShiftUnit41; left -= 0.2) {
    let dt = Math.min(0.2, left);
    g.time += dt, spent += dt;
    for (let t of g.trees) {
      if (t.state !== "falling" || t.by !== hand.id) continue;
      t.t += dt;
      let def = B.trees[t.kind];
      if (!(t.t < def.fallSec)) {
        t.state = "stump", t.t = 0, g.stats.treesCut++;
        for (let i = 0; i < def.logs; i++) hand.bag.push("log_" + t.kind);
      }
    }
    g.workers.stepOne(hand, dt);
  }
  for (let part of hand.pending) part.t = clock + Math.max(0, part.t - g.time);
  return g.time = clock, g.events.length = events, spent;
}
function campShiftViewSpot41(g) {
  let hand = g.workers.list.find((w) => w.kind === "lumberjack");
  if (!hand) return null;
  let subject = hand.tree?.state === "grown" ? hand.tree : hand, h = g.world.hero, dx2 = h.x - subject.x, dz = h.z - subject.z, len = Math.hypot(dx2, dz);
  return { x: subject.x + (len ? dx2 / len : 1) * 2.75, z: subject.z + (len ? dz / len : 0) * 2.75 };
}
function campShiftBoard41(j, panel) {
  let w = estateWords, board = document.createElement("section");
  board.className = "fs41-board shift54", board.hidden = !0, board.innerHTML = '<header><i class="sh54-worker" aria-hidden="true"></i><div><h3></h3><small></small></div></header><div class="sh54-rack"><div><strong></strong><output></output></div><ol aria-hidden="true"></ol></div><div class="sh54-actions"><button type="button" data-shift41="pay"></button><button type="button" data-shift41="home"></button></div><button class="sh54-repeat" type="button" data-shift41="repeat" role="switch"><i aria-hidden="true"></i><strong></strong><small></small></button>', board.setAttribute("aria-label", w("Смена лесоруба", "Woodcutter shift")), board.querySelector("h3").textContent = w("Смена лесоруба", "Woodcutter shift");
  let nativeFace = j.g.heroKind === "forester" ? "var(--p45-logger)" : null, face = campCrewFace(j.g, "lumberjack"), portrait = board.querySelector(".sh54-worker");
  nativeFace || face ? portrait.style.backgroundImage = nativeFace || 'url("' + face + '")' : portrait.innerHTML = Qt.lumberjack, board.querySelector(".sh54-rack strong").textContent = w("Доставлено на склад", "Delivered to the log pile");
  let marks = board.querySelector("ol");
  for (let i = 0; i < campShiftUnit41; i++) {
    let cell = document.createElement("li");
    cell.innerHTML = campEstateIcon46("log"), marks.append(cell);
  }
  let repeat = board.querySelector(".sh54-repeat");
  repeat.querySelector("strong").textContent = w("Повторять смены", "Repeat shifts"), repeat.querySelector("small").textContent = w("Оставлять 20 монет", "Keep 20 coins"), panel.querySelector(".cj-actions").after(board), board.addEventListener("click", (e) => {
    let button = e.target.closest("button");
    if (!button || button.disabled) return;
    let key = button.dataset.shift41, g = j.g, info = campShiftInfo54(g);
    if (!(info.phase === "locked" || info.phase === "resident")) {
      if (key === "home") {
        j.overlay.walkShiftHome54() || (board.shiftNote54 = campShiftHomePlan54(g)?.reason || estateWords("Путь пока закрыт", "Route unavailable"), board.shiftNoteUntil54 = performance.now() + 2800, campShiftPaint41(j));
        return;
      }
      if (key === "pay" && info.phase === "working") {
        info.worker && j.overlay.watchLumberjack54(info.worker.id);
        return;
      }
      if (key === "pay" && campShiftOrder41(g)) {
        g.estateLessons.seen.firstShift41 = !0, j.save(), pt.play("upgrade_bought", { vol: 0.48 }), j.overlay.closeSheet();
        return;
      }
      key === "repeat" && info.totalDelivered >= campShiftUnit41 && (g.firstShift41.repeat = !g.firstShift41.repeat, j.save()), campShiftPaint41(j);
    }
  });
}
function campShiftPaint41(j) {
  let g = j.g, board = j.el?.querySelector(".fs41-board");
  if (!board || (board.hidden = !campShiftBoardVisible54(j), board.hidden)) return;
  let w = estateWords, info = campShiftInfo54(g), word = campTownText46, busy = info.phase === "working", done = info.phase === "done", pay = board.querySelector("[data-shift41=pay]"), repeat = board.querySelector("[data-shift41=repeat]"), home = board.querySelector("[data-shift41=home]"), credit = campShiftCredit41(g), status = busy && info.worker ? campCrewActivity(g, info.worker) : done ? w("Смена завершена", "Shift complete") : credit ? w("Награда главы", "Chapter reward") + " +" + credit : w("Рубка и доставка сосны", "Pine felling and delivery");
  word(board.querySelector("header small"), performance.now() < (board.shiftNoteUntil54 || 0) ? board.shiftNote54 : status), word(board.querySelector("output"), info.delivered + " / " + info.goal), board.querySelector("output").setAttribute("aria-label", w("На складе ", "Delivered ") + info.delivered + w(" из ", " of ") + info.goal);
  let stamp = info.delivered + "." + info.cut;
  board.dataset.counts !== stamp && (board.dataset.counts = stamp, [...board.querySelectorAll("ol li")].forEach((mark, i) => mark.dataset.state = i < info.delivered ? "delivered" : i < info.cut ? "cut" : "planned")), pay.disabled = busy ? !info.worker : !info.canPay, word(pay, busy ? w("Найти лесоруба", "Find woodcutter") : done ? w("Ещё смена · 6 монет", "Another shift · 6 coins") : w("Нанять · 6 монет", "Hire · 6 coins")), home.hidden = info.permanent || info.totalDelivered < campShiftUnit41, word(home, w("К домику", "To the hut")), repeat.hidden = info.permanent || info.totalDelivered < campShiftUnit41, repeat.setAttribute("aria-checked", String(info.repeat));
}
function campShiftDesk54(estate) {
  let g = estate.g, h = estate.hud;
  if (campShiftInfo54(g).phase === "resident") {
    h.openCampCrew("lumberjack");
    return;
  }
  let journal = estate.journal;
  journal.open();
  let panel = journal.el, board = panel?.querySelector(".shift54");
  if (!board || board.hidden) return;
  let button = board.querySelector("[data-shift41=pay]");
  button.disabled ? (board.tabIndex = -1, board.focus({ preventScroll: !0 })) : button.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
    board.isConnected && board.scrollIntoView({ block: "center" });
  });
}
var campEstateGroups46 = [
  ["timber", "log", "Древесина", "Timber"],
  ["kitchen", "basket", "Питание", "Food"],
  ["furniture", "chair", "Мебель", "Furniture"],
  ["freight", "train", "Поезд", "Rail"],
  ["town", "home", "Посёлок", "Town"]
];
function campEstateIcon46(name) {
  return '<i aria-hidden="true" class="eh46-icon" data-eart="' + name + '"></i>';
}
var campEstateGoods46 = {
  nursery48: ["Саженцы", "Saplings"],
  log: ["Брёвна", "Logs"],
  wheel: ["Пилорама", "Mill"],
  saw: ["Пила", "Saw"],
  plank: ["Доски", "Planks"],
  store: ["Склад", "Depot"],
  home: ["Дом", "Home"],
  chair: ["Стул", "Chair"],
  kit: ["Мебель", "Furniture"],
  cart: ["Груз", "Freight"],
  coin: ["Монеты", "Coins"],
  kiosk: ["Торги", "Market"],
  basket: ["Припасы", "Supplies"],
  wheat: ["Поле", "Field"],
  oven: ["Печь", "Oven"],
  bread: ["Хлеб", "Bread"],
  meat: ["Мясо", "Meat"],
  meal: ["Обед", "Meal"],
  berries: ["Ягоды", "Berries"],
  hide: ["Шкуры", "Hides"],
  elk: ["Звери", "Wildlife"],
  train: ["Поезд", "Train"],
  barge: ["Баржа", "Barge"],
  bed: ["Ночлег", "Rooms"],
  sign: ["Таблички", "Signs"]
};
function campFurnitureLot58(g) {
  let d = g.timber, idx = 1, order = estateTimberOrders[idx], intake = estateTimberIntake(g), staged = d.buffer?.order === idx ? { order: idx, kind: "buffer", stock: d.buffer.stock } : null, open = intake?.order === idx ? intake : staged, lot = [...d.finish && d.order === idx ? [d] : [], ...d.drying.filter((l) => l.order === idx)].sort((a, b) => a.finish - b.finish)[0], stock = open?.stock || lot?.wood58 || null, phase = open ? estateTimberPacked(idx, open.stock) ? "packed" : "loading" : lot ? "drying" : d.next === idx ? "queued" : "available", carried = open && intake === open ? campWoodKinds38.reduce((n, id2) => n + estateInbound(g, "@timber", id2) + estateTransferReserved(g, id2, intake), 0) : 0, section = open?.kind === "buffer" ? "buffer" : "deck";
  return {
    phase,
    stock,
    count: open ? estateTimberCount58(stock, "plank") : lot ? order.items.plank : 0,
    total: order.items.plank,
    coins: order.coins,
    minutes: order.minutes,
    finish: lot?.finish || 0,
    carried,
    section
  };
}
function campFurniturePhase58(info) {
  let w = estateWords;
  return info.phase === "loading" ? info.section === "buffer" ? w("Приём под навесом", "Shelter intake") : w("Приём на эстакаде", "Deck intake") : w(...{ packed: ["Ждёт места на сушке", "Waiting for a drying bay"], drying: ["На сушке", "Drying"], queued: ["Следующая партия", "Next shipment"], available: ["Можно заказать", "Open for orders"] }[info.phase]);
}
function campOpenFurnitureLot58(h, g, save, fromMap) {
  if (g.timber?.level < 2 || !g.timber) return;
  let w = estateWords, art = campEstateIcon46, put = campTownText46, order = estateTimberOrders[1], p = h.mountSheet("furniture58", art("kit"), w(...order.name), `
  <section class="lot58-hero"><div class="lot58-ribbon"><small></small><b></b></div><div class="lot58-bundle" aria-hidden="true"></div>
  <div class="lot58-caption"><span></span><strong>${art("coin")} +${order.coins}</strong></div></section>
  <section class="lot58-wood"><div class="lot58-line"><h3>${w("Доски", "Planks")}</h3><output></output></div>
  <div class="lot58-track" role="progressbar" aria-label="${w("Сдано досок", "Boards delivered")}"><i></i></div>
  <div class="lot58-kinds">${campWoodKinds38.map((id2, i) => '<div data-kind="' + id2 + '"><i class="lot58-sample" aria-hidden="true"></i><b>' + campWoodName38(id2) + "</b><small></small></div>").join("")}</div>
  <div class="lot58-foot"><span></span><b></b><button type="button" class="slip59-entry slip59-lot"></button></div></section>
  <button type="button" class="lot58-main"></button><button type="button" class="lot58-bank"></button>`, "lot58-sheet");
  fromMap && campJoineryBack50(h, p, w("Назад к карте двора", "Back to the yard map"), () => {
    h.closeSheet(), fromMap();
  });
  let $ = (s) => p.querySelector(s), main = $(".lot58-main"), bank = $(".lot58-bank"), track = $(".lot58-track"), cells = [...p.querySelectorAll(".lot58-kinds>div")], failed = 0, walk = (spot) => {
    h.campCashWalk45({ spot }) || (failed = performance.now() + 1800, draw());
  };
  function draw() {
    if (!p.isConnected) return;
    let info = campFurnitureLot58(g), ready = info.phase === "available", queued = info.phase === "queued", cur = info.phase === "loading", dry = info.phase === "drying", stock = info.stock, known = !!stock, secs = Math.max(0, Math.ceil((info.finish - meadowNow()) / 1e3));
    put($(".lot58-ribbon small"), w("Лесопромышленный двор", "Timber yard")), put($(".lot58-ribbon b"), campFurniturePhase58(info)), put($(".lot58-caption span"), dry ? meadowWaitText(secs) : info.minutes + w(" мин сушки", " min drying")), put($(".lot58-line output"), info.count + " / " + info.total), track.setAttribute("aria-valuemin", "0"), track.setAttribute("aria-valuemax", info.total), track.setAttribute("aria-valuenow", info.count), track.firstElementChild.style.width = info.count / info.total * 100 + "%";
    for (let el2 of cells) {
      let qty = stock?.[el2.dataset.kind] || 0;
      el2.dataset.filled = String(qty > 0);
      let mark = el2.querySelector("small");
      mark.hidden = !known, known && put(mark, String(qty));
    }
    put($(".lot58-foot span"), w("Любое сочетание пород", "Any mix of timber"));
    let onRoad = $(".lot58-foot b");
    onRoad.hidden = !info.carried, info.carried && put(onRoad, w("В пути · ", "In transit · ") + info.carried);
    let here = info.section === "buffer" ? estateBufferStake : estateTimberDock;
    main.disabled = !!g.passenger39?.aboard || queued, main.dataset.mode = ready ? "order" : queued ? "queued" : "walk";
    let request = w("Заказать следующей", "Order next"), waiting = w("В очереди", "Queued"), hasBoards = cur && campWoodKinds38.some((id2) => g.bagCount(id2) > 0 && estateTimberBag58(g, id2)), at = info.section === "buffer" ? w("К навесу", "To the shelter") : w("К эстакаде", "To the deck");
    put(main, performance.now() < failed ? w("Путь закрыт", "Route unavailable") : ready ? request : queued ? waiting : hasBoards ? w("Отнести доски", "Deliver boards") : at), main.onclick = () => {
      if (main.disabled) return;
      let fresh = campFurnitureLot58(g);
      if (fresh.phase === "available" && ready) {
        g.timber.next = 1, g.estateCommitted = !0, save(), draw();
        return;
      }
      if (fresh.phase !== info.phase || fresh.section !== info.section) {
        draw();
        return;
      }
      queued || walk(here);
    }, bank.hidden = !g.timber.bank, bank.hidden || put(bank, w("К весам · ", "To the scales · ") + g.timber.bank + w(" мон.", " coins")), bank.disabled = !!g.passenger39?.aboard;
  }
  bank.onclick = () => {
    g.timber.bank && walk(estateTimberDock);
  }, campPlankSlipEntry59(h, g, save, p, () => campOpenFurnitureLot58(h, g, save, fromMap), w("Назад к партии", "Back to the shipment")), p.refreshLot58 = draw, draw();
}
var CampEstate46 = class {
  constructor(g, hud, guide, journal, atlas, stop) {
    Object.assign(this, { g, hud, guide, journal, atlas, stop }), this.group = "timber", this.more = !1;
    let entry = this.entry = document.createElement("button");
    entry.type = "button", entry.className = "eh46-access", entry.innerHTML = campEstateIcon46("home") + "<b></b>", entry.onclick = () => this.open(), atlas.button.after(entry), hud.estate46 = this, this.localize();
  }
  localize() {
    let w = estateWords;
    this.entry.lastChild.textContent = w("Хозяйство", "Estate");
    let map = this.atlas.button;
    map.setAttribute("aria-label", w("Карта хозяйства", "Estate map")), map.title = map.getAttribute("aria-label");
  }
  rows() {
    let w = estateWords, g = this.g, h = this.hud, t = g.township38, y = g.yard38, wood = g.pads.get("saw_out"), locked = w("После верстака", "Build the workbench"), woodGate = w("После пилорамы", "Build the sawmill"), railGate = w("За воротами дубравы", "Open the oak gate"), gate = g.isBuilt("gate_oak"), mill = g.isBuilt("sawmill"), bench = g.isBuilt("workbench"), line = g.forestLine38, raft = g.raft43, join = g.joinery41, gauge = (n, max) => ({ n, max }), row = (id2, title, art, goods, status, enabled, open) => ({ id: id2, title, art, goods, status, enabled, open }), manual = () => h.openHabitat38(this.group), panel = (id2) => () => h[id2]();
    if (this.group === "timber") {
      let river = campRaftReady43(g), rack = campStoreOpen44(g), sort = campSortInfo52(g), shift = campShiftInfo54(g), depot = row("depot", w("Лесной склад", "Timber depot"), "store", ["log", "store", "saw"], mill ? gauge(g.pads.get("pad_wood").stock.length, g.pads.get("pad_wood").cap) : woodGate, mill, panel("openTimberDepot38")), shopStock = row("stockroom", w("Склад у столярки", "Joiner’s stockroom"), "store", ["plank", "store", "kit"], rack ? gauge(g.store44.stock.length, campStoreSizes44[g.store44.tier]) : woodGate, rack, () => {
        h.openJoinery41();
        let section = h.sheet?.querySelector(".join41-store44");
        if (section && !section.hidden) {
          let det = section.querySelector("details");
          det && (det.open = !0), section.scrollIntoView({ block: "center" });
        }
      });
      return [
        ...shift.phase === "locked" ? [] : [row(
          "hand54",
          w("Лесоруб", "Woodcutter"),
          "log",
          [],
          shift.phase === "resident" ? w("В артели", "On staff") : shift.phase === "offer" ? w("Смена · 6 монет", "Shift · 6 coins") : shift.delivered + " / " + shift.goal + " · " + w("на складе", "at the pile"),
          !0,
          () => campShiftDesk54(this)
        )],
        river ? row("raft", w("Водяная пилорама", "Watermill"), "wheel", ["log", "saw", "plank"], raft.built ? gauge(campRaftCount43(raft.boards), campRaftRoom43(g)) : w("Есть площадка", "Site available"), !0, panel("openRaft43")) : row("sawmill", w("Лагерная пилорама", "Camp sawmill"), "wheel", ["log", "saw", "plank"], mill ? gauge(wood.stock.length, wood.cap) : w("Первая делянка", "First clearing"), !0, mill ? panel("openMillControls45") : manual),
        ...sort.open || sort.rescue || sort.stock.length ? [row("sort52", w("Сортировочная", "Sorting depot"), "store", ["basket", "store", "cart"], gauge(sort.stock.length + sort.carried.length, sort.capacity), !0, panel("openSort52"))] : [],
        rack ? shopStock : depot,
        ...line.concession40?.open ? [row("nursery", w("Лесной питомник", "Forest nursery"), "nursery48", ["nursery48", "log", "store"], w("Выращено и срублено · ", "Trees harvested · ") + (line.concession40.nursery48?.harvested || 0), !0, panel("openNursery48"))] : [],
        row("forest", w("Дальний бор", "Far Forest"), "log", ["log", "cart", "store"], line.rail ? line.concession40.open ? gauge(line.concession40.stock, campForestCapacity40(line.concession40)) : w("Лесные весы", "Timber scales") : w("Нужна железная дорога", "Build the railway"), line.rail, panel("openConcession40")),
        ...line.concession40?.open ? [row("empire70", w("Лесная империя", "Timber empire"), "home", ["log", "saw", "train"], campEmpireOpen70(g) ? w("Лесных районов · ", "Territories · ") + (g.estateEmpire70?.regions.length || 0) : w("Добыть 100 брёвен", "Harvest 100 logs"), campEmpireOpen70(g), panel("openEmpire70"))] : [],
        ...rack ? [depot] : [],
        ...river ? [row("sawmill", w("Лагерная пилорама", "Camp sawmill"), "saw", ["log", "saw", "plank"], wood ? gauge(wood.stock.length, wood.cap) : woodGate, mill, panel("openMillControls45"))] : []
      ];
    }
    if (this.group === "kitchen")
      return [
        row("yard", w("Лесной двор", "Forest yard"), "basket", ["meat", "berries", "meal"], bench ? gauge(y.stock.meals, campYardCapacity38(g)) : locked, bench, panel("openYard38")),
        row("bread", w("Хлебная слобода", "Bakers’ hamlet"), "bread", ["wheat", "oven", "bread"], campSlobodaReady42(g) ? w("В пекарне · ", "At the bakery · ") + g.sloboda42.bread : w("Посёлок II и поезд", "Town II and railway"), campSlobodaReady42(g), panel("openSloboda42")),
        row("hunt", w("Охотничий стол", "Hunting lodge"), "elk", ["elk", "meat", "hide"], bench ? w("Ружьё · ур. ", "Rifle · lv. ") + (g.rifleHunt?.level || 0) : locked, bench, panel("openHuntingDesk")),
        row("book", w("Полевой альбом", "Field guide"), "hide", ["elk", "hide", "coin"], bench ? gauge(Object.keys(g.fieldbook37.pages).length, campBookKinds37.length) : locked, bench, panel("openFieldbook37")),
        row("hearth", w("У костра", "Campfire"), "meal", ["meat", "berries", "meal"], bench ? g.campKitchen?.job ? w("Готовится", "Cooking") : w("Котелок", "Cookpot") : locked, bench, panel("openCampKitchen"))
      ];
    if (this.group === "furniture") {
      let ready = campJoineryOpen41(g);
      return [
        ...g.timber?.level >= 2 ? [row("furnitureLot58", w("Мебельные заготовки", "Furniture blanks"), "kit", ["plank", "cart", "coin"], campFurniturePhase58(campFurnitureLot58(g)), !0, () => campOpenFurnitureLot58(h, g, this.journal.save))] : [],
        row("join", w("Столярная", "Joinery"), "kit", ["plank", "saw", "kit"], ready ? join.built ? gauge(join.ready, campJoineryLimit41) : w("Место под верстак", "Bench site") : w("После цеха в бору", "Build the woodland works"), ready, panel("openJoinery41")),
        row("works", w("Цех в Ключевом бору", "Springwood works"), "wheel", ["log", "saw", "plank"], t.mill.built ? w("Выпущено · ", "Milled · ") + t.mill.produced : w("Общая стройка", "Town construction"), !0, () => h.openHabitat38("town"))
      ];
    }
    return this.group === "freight" ? [
      row("rail", w("Северная линия", "Northern line"), "train", ["store", "train", "cart"], gate ? line.rail ? w("Рейсов · ", "Trips · ") + line.trips : line.started ? w("Платформа лагеря", "Camp platform") : w("Первые брёвна · Сосновый разъезд", "First logs · Pine siding") : railGate, gate, () => h.openForestLine38(line.started ? "camp" : "woods")),
      ...campFreightInfo49(g).open ? [row("freightYard", w("Грузовой двор", "Freight yard"), "cart", ["log", "train", "saw"], campFreightDeliveryCaption49(g) || w("Рейсов · ", "Trips · ") + line.concession40.freight49.trips, !0, panel("openFreightYard49"))] : [],
      row("tour", w("Лесные экскурсии", "Woodland tours"), "basket", ["train", "meal", "coin"], gate ? w("Гостей · ", "Guests · ") + g.outings39.served : railGate, gate, panel("openOutings39")),
      row("seaPort160", w("Морской порт", "Sea port"), "barge", ["cart", "log", "barge"], campPortReady160(g) ? campPortLevel172(g.port160) < 3 ? campPortWorkLabel172(g.port160, w) : w("Контракты · 500 / 1 000 / 5 000", "Contracts · 500 / 1,000 / 5,000") : w("9 районов Лесной империи и поезд", "Nine Forest Empire districts and railway"), campPortReady160(g), panel("openSeaPort160")),
      row("wharf", w("Сплав и пристань", "Rafting & wharf"), "barge", ["log", "barge", "coin"], campRaftReady43(g) ? w("Сплавлено · ", "Floated · ") + raft.floated : w("Дальний бор · первая рубка", "Far Forest · first harvest"), campRaftReady43(g), panel("openRaft43"))
    ] : [
      row("town", w("Стройка на разъезде", "Junction construction"), "home", ["plank", "meal", "home"], gate ? gauge(t.level, 3) : railGate, !0, () => h.openHabitat38("town")),
      row("campTill", w("Касса лагеря", "Camp till"), "kiosk", ["log", "basket", "coin"], w("На стойке · ", "At the till · ") + g.table, !0, panel("openCampTill51")),
      row("yardShop", w("Лавка лесного двора", "Woodland shop"), "kiosk", ["kit", "kiosk", "coin"], campShopInfo47(g).open ? w("Покупок · ", "Purchases · ") + campShopInfo47(g).orders : w("Угостите первого гостя", "Serve the first café guest"), campShopInfo47(g).open, panel("openYardShop47")),
      row("trade", w("Торговые ряды", "Market square"), "kiosk", ["plank", "kiosk", "coin"], campMarketOpen40(g) ? w("Сделок · ", "Sales · ") + g.market40.trades : w("Посёлок III и поезд", "Town III and railway"), campMarketOpen40(g), panel("openMarket40")),
      row("inn", w("Лесная гостиница", "Woodland inn"), "bed", ["kit", "bed", "coin"], campInnOpen44(g) ? gauge(g.inn44.rooms, 3) : w("Первый комплект мебели", "Craft a furniture kit"), campInnOpen44(g), panel("openInn44")),
      row("crew", w("Артель лагеря", "Camp crew"), "cart", ["home", "meal", "log"], mill ? w("Работники", "Workers") : woodGate, mill, panel("openCampCrew"))
    ];
  }
  card(row) {
    if (row.id === "hand54") {
      let face = campCrewFace(this.g, "lumberjack");
      return '<button type="button" class="sh54-mini" data-eroute="hand54"><i class="sh54-face" aria-hidden="true" style="background-image:' + (this.g.heroKind === "forester" ? "var(--p45-logger)" : face ? "url(&quot;" + face + "&quot;)" : "none") + '"></i><span>' + row.title + '<small></small></span><i aria-hidden="true">›</i></button>';
    }
    let w = estateWords, steps = row.goods.map((key) => "<span>" + campEstateIcon46(key) + "<small>" + w(...campEstateGoods46[key]) + "</small></span>").join('<i class="eh46-arrow" aria-hidden="true">➜</i>');
    return '<article class="eh46-card" data-eid="' + row.id + '"><h3>' + campEstateIcon46(row.art) + row.title + '</h3><div class="eh46-recipe">' + steps + '</div><footer><div class="eh46-state"></div><button class="eh46-cta" type="button" data-eroute="' + row.id + '" aria-label="' + w("Открыть · ", "Open · ") + row.title + '">' + w("Открыть", "Open") + "</button></footer></article>";
  }
  select(group) {
    let q = (s) => this.wrap.querySelector(s);
    this.group = group, this.more = !1;
    for (let tab of this.wrap.querySelectorAll("[data-egroup]")) tab.setAttribute("aria-pressed", String(tab.dataset.egroup === group));
    let list = this.rows(), shown = (list.some((r) => r.id === "nursery" || r.id === "freightYard") ? 3 : 2) + Number(list.some((r) => r.id === "hand54"));
    this.rowIds = list.map((row) => row.id).join("|"), q(".eh46-main").innerHTML = list.slice(0, shown).map((row) => this.card(row)).join(""), q(".eh46-extra").innerHTML = list.slice(shown).map((row) => '<button type="button" class="eh46-link" data-eroute="' + row.id + '">' + campEstateIcon46(row.art) + "<span>" + row.title + '<small></small></span><b aria-hidden="true">›</b></button>').join(""), q(".eh46-extra").hidden = !0, q("[data-emore]").hidden = list.length <= shown, q("[data-emore]").setAttribute("aria-expanded", "false"), this.refresh();
  }
  refresh() {
    if (!this.wrap?.isConnected) return;
    let w = estateWords;
    this.wrap.querySelector("[data-esigns]").setAttribute("aria-checked", String(this.g.township38.signs));
    let rows = this.rows();
    if (rows.map((row) => row.id).join("|") !== this.rowIds) {
      let expanded = this.more, focus = document.activeElement?.dataset.eroute;
      this.select(this.group), expanded && this.wrap.querySelector("[data-emore]:not([hidden])")?.click(), focus && this.wrap.querySelector('[data-eroute="' + focus + '"]')?.focus({ preventScroll: !0 });
      return;
    }
    for (let row of rows) {
      let action = this.wrap.querySelector('[data-eroute="' + row.id + '"]');
      if (!action) continue;
      action.disabled = !row.enabled;
      let st = row.status, isGauge = typeof st == "object", note = isGauge ? st.n.toLocaleString(qa()) + " / " + st.max.toLocaleString(qa()) : st, card = action.closest("article");
      if (card) {
        let stat = card.querySelector(".eh46-state");
        if (stat.classList.toggle("meter", isGauge), stat.classList.toggle("locked", !row.enabled), isGauge && stat.style.setProperty("--stock", Math.min(100, 100 * st.n / Math.max(1, st.max)) + "%"), stat.textContent !== note) {
          stat.replaceChildren();
          let label2 = document.createElement("span");
          label2.textContent = note, stat.append(label2);
        }
        let label = row.enabled ? w("Открыть", "Open") : w("Закрыто", "Locked");
        label !== action.textContent && (action.textContent = label), action.setAttribute("aria-label", row.title + " · " + (row.enabled ? label : note));
      } else {
        let small = action.querySelector("small");
        small.textContent !== note && (small.textContent = note);
      }
    }
  }
  open(group = this.group, focusId = "", returnToJournal = null) {
    this.returnToJournal = returnToJournal;
    let w = estateWords;
    this.stop(), this.localize();
    let tabs = campEstateGroups46.map(([id2, icon, ru2, en2]) => {
      let label = w(ru2, en2), short = id2 === "timber" ? w("Лес", "Timber") : id2 === "furniture" ? w("Мебель", "Crafts") : label;
      return '<button type="button" data-egroup="' + id2 + '" aria-label="' + label + '">' + campEstateIcon46(icon) + '<span class="eh46-tab-full">' + label + '</span><span class="eh46-tab-short" aria-hidden="true">' + short + "</span></button>";
    }).join(""), body = '<nav class="eh46-tabs" aria-label="' + w("Отрасли хозяйства", "Estate departments") + '">' + tabs + '</nav><div class="eh46-main"></div><button type="button" class="eh46-more" data-emore aria-controls="estate-more-46">' + w("Другие участки", "More locations") + ' <b aria-hidden="true">⌄</b></button><div id="estate-more-46" class="eh46-extra" hidden></div><button type="button" class="eh46-signs" data-esigns role="switch">' + campEstateIcon46("sign") + "<span>" + w("Таблички у зданий", "Building signs") + '</span><i aria-hidden="true"></i></button>', root = this.hud.mountSheet("estate46", campEstateIcon46("home"), w("Хозяйство", "Estate"), body, "eh46-sheet");
    this.wrap = root, this.select(group);
    let btn = root.querySelector(".sheet-h .ico");
    btn.replaceChildren();
    let guide = document.createElement("button");
    if (guide.type = "button", guide.className = "eh46-help", guide.innerHTML = campJournalIcon, guide.setAttribute("aria-label", w("Как работает хозяйство", "How the estate works")), guide.title = guide.getAttribute("aria-label"), btn.append(guide), guide.onclick = () => this.into("guide", () => this.hud.openHabitat38(this.group)), returnToJournal) {
      let header = root.querySelector(".sheet-h"), back = this.backButton("", returnToJournal);
      back.title = w("Назад в дневник", "Back to the journal"), back.setAttribute("aria-label", back.title), header.classList.add("journal-linked"), header.prepend(back);
    }
    if (root.addEventListener("click", (e) => {
      let b = e.target.closest("button");
      if (!(!b || b.disabled)) {
        if (b.dataset.egroup) {
          this.select(b.dataset.egroup);
          return;
        }
        if (b.hasAttribute("data-esigns")) {
          this.guide.perform("signs"), this.refresh();
          return;
        }
        if (b.hasAttribute("data-emore")) {
          this.more = !this.more, b.setAttribute("aria-expanded", String(this.more)), root.querySelector(".eh46-extra").hidden = !this.more;
          return;
        }
        if (b.dataset.eroute) {
          let row = this.rows().find((r) => r.id === b.dataset.eroute);
          row?.enabled && this.into(row.id, row.open);
        }
      }
    }), focusId) {
      let button = root.querySelector('[data-eroute="' + focusId + '"]');
      button?.closest(".eh46-extra") && root.querySelector("[data-emore]").click(), (button || guide).focus({ preventScroll: !0 }), button?.scrollIntoView({ block: "nearest" });
    }
  }
  into(id2, go2) {
    this.pending = id2;
    try {
      go2();
    } finally {
      this.pending = "";
    }
  }
  back(id2) {
    this.open(this.group, id2, this.returnToJournal);
  }
  decorateDialog(d, id2) {
    let head = d.querySelector("header");
    if (!head) return;
    let previous = head.querySelector(".eh46-back");
    if (previous && d.dataset.ebranch === id2) return;
    previous?.remove(), d.dataset.ebranch = id2;
    let back = this.backButton(id2, () => {
      d.close(), this.back(id2);
    });
    head.prepend(back), d.addEventListener("close", () => {
      back.remove(), d.open || delete d.dataset.ebranch;
    }, { once: !0 });
  }
  backButton(id2, fn2) {
    let el2 = document.createElement("button");
    return el2.type = "button", el2.className = "eh46-back", el2.innerHTML = '<i aria-hidden="true"></i>', el2.title = estateWords("Назад в хозяйство", "Back to the estate"), el2.setAttribute("aria-label", el2.title), el2.onclick = fn2, el2;
  }
};
function campFrame46(owner, wrap, branch) {
  let sheet = wrap.querySelector(".sheet"), head = sheet?.querySelector(".sheet-h"), close = sheet?.querySelector('[data-k="close"]');
  if (!(!head || !close) && (sheet.classList.add("camp-frame46"), head.append(close), branch && owner.estate46 && wrap.dataset.k !== "estate46-sheet")) {
    wrap.dataset.ebranch = branch;
    let left = head.querySelector(".ico");
    left && (left.hidden = !0), head.prepend(owner.estate46.backButton(branch, () => owner.estate46.back(branch)));
  }
}
var CampJournal = class {
  constructor(g, overlay, atlas, save) {
    this.g = g, this.overlay = overlay, this.atlas = atlas, this.save = save, this.timer = 0, this.orderDesk = new CampOrderDesk(this);
    let button = document.createElement("button");
    button.type = "button", button.className = "camp-journal-button", button.innerHTML = '<i aria-hidden="true">' + campJournalIcon + '</i><span></span><small aria-hidden="true"></small><em class="front45-meter" aria-hidden="true"><u></u></em>', overlay.top.querySelector(".hk-set").before(button), button.addEventListener("click", () => this.open()), this.button = button, overlay.openJournal45 = () => this.open(), overlay.openCampPhotoBook = (kind) => campPhotoBookOpen(this, kind), this.tick(1, !0);
  }
  tick(dt, force = !1) {
    let photoSubject = this.g.journeyWalk?.photoSubject;
    if (photoSubject && this.photoArrive && !this.overlay.sheetOpen && TrailLogic.watchNear(this.g) && this.photoArrive(photoSubject), this.timer -= dt, this.timer > 0 && !force) return;
    this.timer = 0.45, this.overlay.sheetKind === "estate46" && this.overlay.estate46.refresh(), this.estateLang46 !== qa() && (this.estateLang46 = qa(), this.overlay.estate46?.localize()), this.overlay.sheetKind === "camp-journal" && (this.orderDesk.paint(), campShiftPaint41(this), campPortJournal174(this), campMineJournal184(this));
    let index = this.g.campJournal.stamped, chapter = campJournalChapters[index], k = qa() === "ru" ? 0 : 1, counts = chapter ? chapter.tasks.map((key) => campJournalValue(this.g, key)) : [], ready = !!chapter && chapter.tasks.every((key, i) => counts[i] === (campJournalActions[key].total || 1)), order = campOrderActive(this.g), packed = order ? Object.entries(order.goods).reduce((sum, [id2, qty]) => sum + Math.min(qty, this.g.bagCount(id2)), 0) : 0, requested = order ? Object.values(order.goods).reduce((sum, qty) => sum + qty, 0) : 0;
    const atSea=!chapter && !!this.g.expedition?.started && !!expeditionZone(this.g);
    const number=atSea?expeditionStage(this.g):Math.min(index+1,campJournalChapters.length);
    this.advertiseOrder = !ready && !!order && !atSea;
    let label = !ready && !atSea && !this.advertiseOrder && campRangerStatus(this.g) === "ready" ? k ? "Ranger reward" : "Награда егеря" : this.advertiseOrder ? packed === requested ? k ? "Order ready" : "Заказ готов" : order.name[k] : campJournalLabel(this.g, chapter, counts, k), signature = [campRangerStatus(this.g), this.g.rangerTasks?.claimed, this.g.rangerTasks?.progress, index, number, k, label, packed, requested, counts.join(","), this.g.campJournal.trade].join("|");
    if (!force && signature === this.signature) {
      this.overlay.sheetKind === "camp-journal" && campJourneyDisplay(this);
      return;
    }
    this.signature = signature, this.button.dataset.earned = ready ? "yes" : "no", this.button.classList.toggle("has-order", this.advertiseOrder), this.button.querySelector("span").textContent = label, this.button.querySelector("small").textContent = ready ? "!" : this.advertiseOrder ? packed + "/" + requested : String(number), this.button.classList.toggle("is-ready", ready), this.button.title = (k ? "Forester’s journal (J)" : "Дневник лесника (J)") + (chapter ? " · " + chapter.name[k] + " · " + label : atSea?" · "+expeditionEntry(this.g,estateWords):"");
    let totalTasks = chapter?.tasks.length || 0, doneTasks = chapter ? chapter.tasks.filter((key, i) => counts[i] >= (campJournalActions[key].total || 1)).length : 0, meter = this.button.querySelector(".front45-meter"), total = this.advertiseOrder ? requested : totalTasks, completed = this.advertiseOrder ? packed : doneTasks;
    meter.hidden = !total, meter.style.setProperty("--fraction", total ? completed / total * 100 + "%" : "0%"), this.advertiseOrder ? this.button.title += " · " + (k ? "In pack " : "В рюкзаке ") + packed + "/" + requested : totalTasks && (this.button.title += " · " + (k ? "Chapter tasks" : "Задачи главы") + " " + doneTasks + "/" + totalTasks), this.button.setAttribute("aria-label", this.button.title), this.overlay.sheetKind === "camp-journal" && this.paint();
  }
  followJoinery63() {
    let g = this.g, plan = campJoineryJourney63(g);
    return !plan || g.campOrders?.active ? !1 : g.estateLessons.off ? (plan.plan?.spot && this.navigateToTask?.(plan.plan) ? this.overlay.closeSheet() : this.open(Math.min(4, g.campJournal.stamped)), !0) : (g.estateLessons.toJoinery63 = !0, delete g.estateLessons.seen.joineryRoute63, this.save(), this.overlay.closeSheet(), !0);
  }
  open(chapter = this.g.campJournal.stamped, preferOrders = !1) {
    let w = estateWords;
    this.browse = Math.min(chapter, campJournalChapters.length - 1);
    let wrap = this.overlay.mountSheet("camp-journal", campJournalIcon, w("Дневник лесника", "Forester’s journal"), `
      <div class="camp-journal-content"><button type="button" class="sea-next tracker-next" data-cj="tracker" hidden></button><button type="button" class="sea-next" data-cj="expedition" hidden></button><button type="button" data-cj="photoBook" hidden><i class="camp-photo-emblem" aria-hidden="true"></i><span></span><b></b></button>
        <div class="folio62-plate"><div class="cj-art"><small></small><strong></strong><span class="cj-stamp"></span></div>
        <nav class="cj-pager"><button type="button" data-cj="prev">‹</button><span></span><button type="button" data-cj="next">›</button></nav></div>
        <section class="camp-letter"><nav></nav><aside>
          <div class="ranger-voice"><i aria-hidden="true"></i><button type="button" hidden><span></span></button></div>
          <div><b></b><p></p><span class="voice-status" role="status"></span><button type="button" class="earlier-letter" hidden></button><button type="button" class="north-seal" data-cj="mail" hidden></button></div>
        </aside></section>
        <ul class="cj-list"></ul><p class="cj-hint"></p><button type="button" class="hg38-jump port174-guide" data-cj="port172" hidden>${campEstateIcon46("barge")}<span class="port174-guide-text"><strong data-q174="title"></strong><b data-q174="step"></b><small data-q174="count"></small></span><i aria-hidden="true">›</i></button><ol class="cj-north210" hidden></ol><p class="cj-river211-note" hidden></p><section class="cj-route" hidden><table hidden><caption hidden></caption><thead></thead><tbody></tbody></table><div class="cj-method" role="group" hidden><button type="button" data-cj="method" data-method="coins"></button><button type="button" data-cj="method" data-method="materials"></button></div><p></p><button type="button" data-cj="walk" hidden><i aria-hidden="true">${it.boots}</i><span></span></button><div class="cedar-offer" hidden><span></span><button type="button" data-cj="hireCedar" hidden></button></div><button type="button" class="cr-workshop" data-cj="shop" hidden></button></section>
        <button type="button" class="hg38-jump" data-cj="joineryGuide" hidden>${campEstateIcon46("kit")} <span>${w("Путь к речной столярке", "Route to the river joinery")}</span></button>
        <div class="cj-outdoors"><button type="button" class="hr-entry" data-cj="depot38" hidden></button><button type="button" class="hr-entry" data-cj="huntingDesk" hidden></button><button type="button" class="hr-entry" data-cj="yard38" hidden></button><button type="button" class="hr-entry" data-cj="kitchen" hidden></button><button type="button" class="hr-entry" data-cj="ranger" hidden></button></div><p class="cj-works-receipt" hidden></p><div class="cj-actions"><button type="button" data-cj="claim"></button><button type="button" data-cj="map"></button></div>
        <button type="button" data-cj="chronicle" hidden></button><section class="cj-skills" hidden><h3></h3><div></div></section>
      </div><footer class="folio62-foot">
        <button type="button" class="cj-guide" data-cj="guide" hidden aria-pressed="false">
          <svg viewBox="0 0 32 32" width="25" height="25" aria-hidden="true">
            <circle cx="16" cy="16" r="13" fill="#fae8b3" stroke="#674a29" stroke-width="2"/>
            <path d="M16 4v3M16 25v3M4 16h3M25 16h3" stroke="#86683c" stroke-width="1.5"/>
            <path d="M9 23l4-10 10-4-4 10z" fill="#2c645a"/><path d="M13 13l10-4-4 10z" fill="#c75330"/>
            <circle cx="16" cy="16" r="1.7" fill="#fff3cd"/>
          </svg><span></span>
        </button>
        <button type="button" class="hg38-jump" data-cj="habitat38">${campEstateIcon46("home")}<span>${w("Хозяйство", "Estate")}</span><i aria-hidden="true">›</i></button></footer>`, "camp-journal-sheet");
    this.el = wrap, wrap.style.setProperty("--folio62-cargo", 'url("' + new URL(campFormaArt62("logs"), document.baseURI).href + '")'), campBookSwitch45(this.overlay, wrap, "journal", Gt.quests(this.g).length > 0), campShiftBoard41(this, wrap), this.orderDesk.mount(wrap, preferOrders), wrap.addEventListener("click", (e) => {
      const page = e.target.closest(".camp-letter button[data-page]");
      if (page) {
        this.browse = Number(page.dataset.page);
        this.paint();
        wrap.querySelector(".camp-letter [aria-current=page]").focus({ preventScroll: true });
        return;
      }
      let btn = e.target.closest("button[data-cj]");
      if (!btn) return;
      let action = btn.dataset.cj;
      if (action === "guide") {
        const g = this.g, journal = g.campJournal;
        if (btn.hidden || g.estateLessons.off || this.browse !== journal.stamped) return;
        if (btn.getAttribute("aria-pressed") === "true") {
          delete journal.guide;
          this.paint();
        } else {
          journal.guide = true;
          if (g.estateFollow) reserveProject(g, g.estateFollow);
          g.estateFollow = "";
          g.estateWaypoint = null;
          if (g.campOrders) delete g.campOrders.follow;
          this.atlas.hud.tracking = false;
          this.atlas.lessons.lastStamp = journal.stamped;
          this.atlas.lessons.openLetter = null;
          this.atlas.lessons.timer = 0;
          this.overlay.closeSheet();
        }
        this.save();
        return;
      }
      if (action === "habitat38") {
        let chapter2 = this.browse, scroll = wrap.querySelector(".sheet").scrollTop;
        this.overlay.estate46.open(void 0, "", () => {
          this.open(chapter2), this.el.querySelector(".sheet").scrollTop = scroll, this.el.querySelector('[data-cj="habitat38"]').focus({ preventScroll: !0 });
        });
        return;
      }
      if (action === "port172") {
        this.overlay.openSeaPort160?.(btn.dataset.target174);
        return;
      }
      if (action === "photoBook") {
        this.overlay.openCampPhotoBook();
        return;
      }
      if (action === "kitchen") {
        this.overlay.openCampKitchen?.();
        return;
      }
      if (action === "ranger") {
        this.overlay.openRangerTasks?.();
        return;
      }
      if (action === "yard38") {
        this.overlay.openYard38?.();
        return;
      }
      if (action === "depot38") {
        this.overlay.openTimberDepot38?.();
        return;
      }
      if (action === "huntingDesk") {
        this.overlay.openHuntingDesk?.();
        return;
      }
      if (action==="tracker") {
        this.overlay.openTrail?.();
        return;
      }
      if (action==="mail") {
        this.overlay.openExpedition("mail");
        return;
      }
      if (action==="expedition") {
        this.overlay.openExpedition();
        return;
      }
      if (action === "chronicle") {
        campChronicleOpen(this);
        return;
      }
      if ((action === "prev" || action === "next") && (this.browse = Math.max(0, Math.min(campJournalChapters.length - 1, this.browse + (action === "next" ? 1 : -1)))), action === "joineryGuide") {
        this.followJoinery63();
        return;
      }
      if (action === "claim") {
        if (!campJournalGrant(this.g, this.browse)) return;
        if (pt.play("quest_complete"), this.save(), this.g.campJournal.stamped === campJournalChapters.length) {
          this.tick(1, !0), campChronicleOpen(this);
          return;
        }
        this.browse = Math.min(this.g.campJournal.stamped, campJournalChapters.length - 1);
        wrap.querySelector(".camp-journal-sheet").dataset.received = this.browse;
      }
      if (action === "method") {
        let plan = this.routePlan;
        if (!plan?.choices) return;
        this.routeChoice = { site: plan.site, method: btn.dataset.method === "materials" ? "materials" : "coins" }, this.routeIssueUntil = 0, campJourneyDisplay(this);
        return;
      }
      if (action === "hireCedar") {
        this.browse === 8 && this.g.campJournal.stamped === 8 && RailLogic.hireCedarCrew(this.g) && (this.save(), pt.play("merchant_bell", { vol: 0.65 }), campJourneyDisplay(this));
        return;
      }
      if (action === "shop") {
        let where = btn.dataset.station;
        where === "ferry" ? this.overlay.openCampFerry?.() : where === "foreman" ? this.overlay.openCampForeman?.() : where && this.overlay.openCampJoinery?.(where);
        return;
      }
      if (action === "crew") {
        this.g.isBuilt("sawmill") && this.overlay.openCampCrew?.();
        return;
      }
      if (action === "walk") {
        let displayed = this.routePlan;
        campJourneyDisplay(this);
        let plan = this.routePlan;
        if (plan?.factoryAction || displayed?.factoryAction) {
          if (plan?.factoryAction === displayed?.factoryAction) {
            let g = this.g, key = plan.factoryAction, done = !1;
            if ((key === "guestForest" || key === "guestTrail") && (reserveProject(g, key === "guestForest" ? "forest" : "trail"), estateUpdateTrack(g, 1), done = !0), key === "guestBuffetLoad") {
              let f = ForestLogic.visual(g), works = FactoryLogic.visual(g), rack = FactoryLogic.spots.supplies;
              if (f?.fieldBuffet && !f.fieldCargo && !f.fieldSet && !f.stage && !g.heroLocked() && Math.hypot(g.world.hero.x - rack.x, g.world.hero.z - rack.z) < 1.5) {
                let i = works.ready.indexOf("buffet");
                i >= 0 && (works.ready.splice(i, 1), f.fieldCargo = !0, done = !0);
              }
            }
            if (key === "trailTanner") done = SettlementLogic.orderLeathers(g);
            if (key === "guestScope218") {
              let d = TrailLogic.get(g);
              if (d?.stage && d.guide && !d.bank && !d.watchTicket && d.total + 1 === plan.watchQuote && plan.watchQuote === displayed.watchQuote && TrailLogic.watchNear(g) && this.overlay.openCampTrailScope218) {
                this.overlay.closeSheet(), this.overlay.openCampTrailScope218();
                return;
              }
            }
            key === "guestGuide" && (done = TrailLogic.assign(g, !0)), key === "guestSecretary" && (done = FactoryLogic.setRecipe(g, "secretary")), key === "reserve" && (done = RailLogic.setReserve(g, !0)), key === "sellCedar217" && (done = RailLogic.setReserve(g, !1)), key === "siding" && (done = FactoryLogic.setRouting(g, !0)), key === "buffet" && (done = FactoryLogic.setRecipe(g, "buffet")), key === "track" && (reserveProject(g, RailLogic.visual(g).stage === 3 ? "works" : "rail"), estateUpdateTrack(g, 1), done = !0), done && this.save();
          }
          campJourneyDisplay(this);
          return;
        }
        if (plan?.mapleAction || displayed?.mapleAction) {
          if (plan?.mapleAction === displayed?.mapleAction && plan.mapleQuote === displayed.mapleQuote) {
            let done = !1;
            if (plan.mapleAction === "boards" && (done = SettlementLogic.requestBoards(this.g, plan.mapleQuote)), plan.mapleAction === "manifest" && campFerryStation(this.g) === plan.mapleQuote && this.overlay.openCampFerry) {
              this.overlay.closeSheet(), this.overlay.openCampFerry();
              return;
            }
            if (plan.mapleAction === "sail" && (done = HarborLogic.castOff(this.g, plan.mapleQuote)), plan.mapleAction === "track" && (reserveProject(this.g, "bank"), estateUpdateTrack(this.g, 1), done = !0), done && (this.save(), plan.mapleAction === "sail")) {
              this.overlay.closeSheet();
              return;
            }
          }
          campJourneyDisplay(this);
          return;
        }
        if (plan?.villageTrack || displayed?.villageTrack) {
          plan?.villageTrack && displayed?.villageTrack && (reserveProject(this.g, "cordon"), estateUpdateTrack(this.g, 1), this.save()), campJourneyDisplay(this);
          return;
        }
        if (displayed?.riverAction === "iron" || plan?.riverAction === "iron") {
          displayed?.riverAction === plan?.riverAction && displayed?.quotedPrice === plan?.quotedPrice && displayed?.quotedCount === plan?.quotedCount && typeof campBuyIron == "function" && campBuyIron(this.g,displayed) && (this.save(), pt.play("merchant_bell", { vol: 0.65 })), campJourneyDisplay(this);
          return;
        }
        if (!plan?.spot || plan.atWork || plan.atTill) return;
        this.navigateToTask?.(plan) ? (this.g.campOrders?.follow && (delete this.g.campOrders.follow, this.save()), !this.g.estateLessons.off && campEarlyJourney62(this.g) && (this.g.estateLessons.toMill62 = !0, delete this.g.estateLessons.seen.earlyRoute62, this.save()), this.overlay.closeSheet()) : (this.routeIssueUntil = performance.now() + 2400, campJourneyDisplay(this));
        return;
      }
      if (action === "map") {
        let id2 = this.destination;
        if (!id2) return;
        this.overlay.closeSheet(), this.atlas.show(this.button, id2);
        return;
      }
      action === "trade" && this.g.campJournal.stamped >= 3 && Object.hasOwn(campJournalTrades, btn.dataset.trade) && (this.g.campJournal.trade = btn.dataset.trade, this.save()), this.tick(1, !0), (action === "claim" || btn.disabled || btn.hidden) && (action === "claim" && this.g.campJournal.stamped === 3 ? wrap.querySelector("[data-cj=trade]") : wrap.querySelector('[data-k="close"]')).focus({ preventScroll: !0 });
    }), this.paint();
  }
  paint() {
    let wrap = this.el;
    if (!wrap?.isConnected) return;
    campShiftPaint41(this);
    let w = estateWords, k = qa() === "ru" ? 0 : 1, g = this.g, i = this.browse, chapter = campJournalChapters[i], active = g.campJournal.stamped, q = (s) => wrap.querySelector(s), past = i < active, current = i === active, rows = chapter.tasks.map((key) => {
      let task = campJournalActions[key], total = task.total || 1, n = past ? total : campJournalValue(g, key);
      return { key, task, total, n, done: n >= total };
    }), next = rows.find((row) => !row.done), ready = current && !next, sheet = wrap.querySelector(".camp-journal-sheet");
    paintLetter(sheet, campJournalChapters, i, active, qa(), pt);
    const seal=q("[data-cj=mail]");
    seal.hidden=!canJoin(g) || i!==9;
    if(!seal.hidden) {
      const label=expeditionStage(g)===15?w("Рисунок из гавани","A drawing from the harbor"):w("Письма с севера","Northern letters");
      if(seal.textContent!==label) seal.textContent=label;
    }
    const guide = q("[data-cj=guide]");
    guide.hidden = !current || active === 0 || !next || !!g.estateLessons.off;
    if (!guide.hidden) {
      const pinned = !!g.campJournal.guide && !g.estateFollow && !g.campOrders?.follow;
      guide.setAttribute("aria-pressed", String(pinned));
      guide.querySelector("span").textContent = pinned ? w("Снять маршрут", "Unpin route") : w("Вести по главе", "Guide me");
      guide.title = pinned ? w("Убрать подсказки главы с экрана", "Hide chapter directions") : w("Показывать следующий шаг во время игры", "Show the next step while playing");
    }
    if (sheet.dataset.chapter !== String(i + 1)) {
      q(".camp-journal-content").scrollTop = 0;
      let plate = q(".folio62-plate");
      plate.classList.remove("folio62-turn"), sheet.dataset.chapter && window.matchMedia("(prefers-reduced-motion:no-preference)").matches && (plate.offsetWidth, plate.classList.add("folio62-turn")), sheet.dataset.chapter = String(i + 1);
    }
    q(".cj-art").style.backgroundImage = i === 0 ? "" : campJournalArtUrl(chapter.art), q(".cj-art small").textContent = w("ГЛАВА ", "CHAPTER ") + String(i + 1).padStart(2, "0"), q(".cj-art strong").textContent = chapter.name[k], q(".cj-pager span").textContent = (past ? w("Завершена", "Completed") : current ? w("Сейчас в игре", "Current chapter") : w("Впереди", "Coming up")) + " · " + (i + 1) + " / " + campJournalChapters.length, q("[data-cj=prev]").disabled = i === 0, q("[data-cj=next]").disabled = i === campJournalChapters.length - 1, q("[data-cj=prev]").setAttribute("aria-label", w("Предыдущая глава", "Previous chapter")), q("[data-cj=next]").setAttribute("aria-label", w("Следующая глава", "Next chapter"));
    const pager = q(".cj-pager span");
    if (sheet.dataset.received && Number(sheet.dataset.received) === i) {
      pager.classList.add("chapter-receipt");
      pager.setAttribute("role", "status");
      pager.textContent = w("Печать ", "Stamp ") + i + " · +" + campJournalChapters[i-1].reward;
    } else {
      delete sheet.dataset.received;
      pager.classList.remove("chapter-receipt");
      pager.removeAttribute("role");
    }
    let plateArt = [
      ["log", "store", "kiosk"],
      ["kit", "coin", "log"],
      ["saw", "plank", "home"],
      ["home", "wheel", "log"],
      ["cart", "saw", "kit"],
      ["plank", "bed", "home"],
      ["chair", "barge", "log"],
      ["store", "train", "coin"],
      ["train", "wheel", "cart"],
      ["elk", "basket", "home"]
    ][i];
    if (q(".cj-list").innerHTML = rows.map((r, j) => `<li class="${r.done ? "done" : r === next && current ? "next" : ""}" ${r === next && current ? 'aria-current="step"' : ""}><i aria-hidden="true" class="folio62-seal"><span aria-hidden="true" class="eh46-icon" data-eart="${plateArt[j]}"></span><em>${r.done ? "✓" : j + 1}</em></i><span>${r.task.label[k]}</span>${r.total > 1 ? "<b>" + r.n + " / " + r.total + "</b>" : ""}</li>`).join(""), current && next && campJourneyBenefits[next.key]) {
      let note = document.createElement("small");
      note.className = "cj-benefit", note.textContent = campJourneyBenefits[next.key][k], q(".cj-list li.next > span").append(note);
    }
    let hint = next && current ? next.task.hint[k] : ready ? w("Печать готова. Получите деньги на развитие лагеря.", "The stamp is ready. Collect the funds for your camp.") : i === campJournalChapters.length - 1 && active === campJournalChapters.length ? w("Гостевой дом открыт. Принимайте группы, расширяйте угодья и выбирайте следующие заказы на карте.", "The guest hall is open. Welcome visitors, expand your grounds and choose new orders on the map.") : "";
    q(".cj-hint").textContent = hint, q(".cj-hint").hidden = !hint, campJourneyDisplay(this);
    let receipt = q(".cj-works-receipt"), factory = chapter.tasks.includes("export") ? FactoryLogic.visual(g) : null;
    receipt.hidden = !factory?.exports, receipt.hidden || (receipt.textContent = w("Рейсы с мебелью · ", "Furniture shipments · ") + factory.exports + w("　 Выручка · ", "　 Revenue · ") + Number(factory.tradeIncome).toLocaleString(k ? "en-US" : "ru-RU") + w(" монет", " coins"));
    let finale = q("[data-cj=chronicle]");
    finale.hidden = active !== campJournalChapters.length || i !== active - 1, finale.textContent = w("Открыть летопись лагеря", "Open camp chronicle");
    const tracker=q("[data-cj=tracker]");
    tracker.hidden=!acceptsTrail(g) || i!==Math.min(campJournalChapters.length-1,active);
    if(!tracker.hidden && !tracker.disabled) tracker.textContent=trailEntry(g);
    const expedition=q("[data-cj=expedition]");
    expedition.hidden=!canJoin(g) || i!==Math.min(campJournalChapters.length-1,active);
    if(!expedition.hidden) expedition.textContent=expeditionEntry(g,w)+" ›";
    let album = q("[data-cj=photoBook]");
    album.hidden = finale.hidden, album.hidden || (album.querySelector("span").textContent = w("Фотоальбом лесничего", "Ranger’s photo album"), album.querySelector("b").textContent = campPhotoCount(g) + " / 3");
    let ranger = q("[data-cj=ranger]");
    ranger.hidden = campRangerStatus(g) === "closed", ranger.textContent = campRangerButton(g);
    let yard38 = q("[data-cj=yard38]");
    yard38.hidden = !g.isBuilt("workbench"), yard38.textContent = w("Лесной двор · жители", "Forest yard · residents");
    let cook = q("[data-cj=kitchen]");
    cook.hidden = !g.isBuilt("workbench") || !this.overlay.openCampKitchen, cook.textContent = w("Кухня у костра", "Campfire kitchen");
    let depot = q("[data-cj=depot38]");
    depot.hidden = !g.isBuilt("sawmill"), depot.textContent = w("Лесной склад", "Timber depot");
    let hunts = q("[data-cj=huntingDesk]");
    hunts.hidden = !g.isBuilt("workbench"), hunts.textContent = g.rifleHunt?.level ? w("Охотничий стол", "Hunting lodge") : w("Охотничий стол · первое ружьё", "Hunting lodge · first rifle"), campPortJournal174(this), campMineJournal184(this);
    let joineryGuide = q("[data-cj=joineryGuide]");
    joineryGuide.hidden = i !== 4 || g.estateLessons.off || !!g.campOrders?.active || !g.isBuilt("sawmill") || !campJournalValue(g, "plank") || !!campJournalValue(g, "table");
    let claim = q("[data-cj=claim]");
    claim.hidden = !ready, claim.innerHTML = w("Получить ", "Collect ") + chapter.reward + " " + it.coin;
    let stamp = q(".cj-stamp");
    if (stamp.hidden = ready, stamp.textContent = past ? w("✓ Печать получена", "✓ Stamped") : w("Награда · ", "Reward · ") + chapter.reward + w(" монет", " coins"), this.destination = next?.task.district || "camp", this.destination !== "camp" && current) {
      let places = estatePlaces(g), place = places.find((p) => p.id === this.destination), prerequisite = { bank: "cordon", rail: "bank", works: "rail", forest: "works", trail: "forest" };
      place && !place.can && !place.open && (this.destination = prerequisite[this.destination] || this.destination);
    }
    let map = q("[data-cj=map]");
    map.hidden = !next || !current || !g.isBuilt("sawmill"), map.textContent = w("На карте", "Show on map");
    let skills = q(".cj-skills");
    if (skills.hidden = active < 3, skills.hidden)
      i === 2 && !past && !ready && (stamp.textContent += " · " + w("рабочие приёмы", "field techniques"));
    else {
      q(".cj-skills h3").textContent = w("Рабочий приём", "Field technique");
      let host = q(".cj-skills div");
      if (!host.childElementCount) for (let [id2, trade] of Object.entries(campJournalTrades)) {
        let btn = document.createElement("button");
        btn.type = "button", btn.dataset.cj = "trade", btn.dataset.trade = id2, btn.innerHTML = '<i aria-hidden="true">' + it[trade.icon] + "</i><b></b><small></small>", host.append(btn);
      }
      for (let btn of host.children) {
        let id2 = btn.dataset.trade, trade = campJournalTrades[id2];
        btn.setAttribute("aria-pressed", String(g.campJournal.trade === id2)), btn.querySelector("b").textContent = trade.name[k], btn.querySelector("small").textContent = trade.detail[k];
      }
    }
  }
}, fieldMapSymbols = {
  inn: "M-1.75-1.22h.42v1.03h.46v-.62H.91q.57 0 .57.61v.51h.22v1.06h-.4V.91h-2.63v.46h-.42Zm.48 1.18a.33.33 0 1 0 .66 0 .33.33 0 1 0-.66 0Z",
  raft: "M-1.62 .19 .65-1.28 1-1.06-1.28 .43ZM-1.16 .53 1.12-.94 1.47-.71-.81 .76ZM-.72 .87 1.56-.6 1.86-.37-.41 1.11ZM-.9-.48-.65-.65 .68.28 .43.46ZM.12-1.02.34-1.17 1.65-.29 1.43-.12Z",
  grove: "M0 -1.8 1 -.5H.55L1.38 .65H.28V1.62H-.28V.65H-1.38L-.55 -.5H-1Z",
  meadow: "M-1.5 1.3Q-1.18 .2 -1.42 -.65Q-.4 -.22 -.28 1Q-.3 -.8 .34 -1.48Q.62 -.6 .45 .8Q.95 -.38 1.6 -.55Q1.14 .18 .98 1.3Z",
  house: "M-1.62 -.34 0 -1.56 1.62 -.34 1.31 -.08 1.13 -.2V1.25H.28V.3H-.28V1.25H-1.13V-.2L-1.3 -.06Z",
  mill: "M-1.5 1.15V-.34L-.5 .08V-.49L.39 -.05 .61 -1.45H1.15L1.42 1.15ZM-.91 .55H-.46V.27H-.91ZM.05 .55H.52V.27H.05Z",
  boat: "M-1.7 .4H1.7L1.13 1.18H-.92ZM-.95 .07 .15 -1.34V.07ZM.45 -1.02 1.36 .07H.45Z",
  rail: "M-1.55 -.08H-.32V-.78H.39V-.3H.77V-1.07H.56V-1.35H1.42V-1.07H1.21V.16L1.63 .59H-1.55ZM-1.35 .74A.36 .36 0 1 0 -.63 .74ZM.59 .74A.36 .36 0 1 0 1.31 .74Z",
  hill: "M-1.7 1.08 -.59 -.61 -.23 -.16 .54 -1.4 1.8 1.08ZM.53 -.6 .03 .19 .47 .03 .72 .21 .9 .07Z"
}, fieldMapTypes = { inn44: "inn", raft43: "raft", raftMill43: "mill", sloboda42: "house", concession40: "grove", north38: "rail", ridge38: "grove", camp: "house", kiln: "mill", birch: "grove", oak: "grove", spruce: "grove", meadow: "meadow", mill: "mill", timber: "mill", outfield: "meadow", nutfield: "meadow", cordon: "house", bank: "boat", rail: "rail", works: "mill", forest: "grove", trail: "hill", buffer: "house", transfer: "rail" };
function fieldMapTerrain(district, bounds, selected) {
  let [x, z, w, h] = bounds, field = fieldMapTypes[district.id] === "meadow", mask = "M.06 .14 Q.18 .04 .35 .08 L.53 .035 Q.67 .015 .78 .08 L.95 .065 Q1 .16 .966 .32 L.99 .61 Q.967 .73 .976 .88 Q.91 .98 .77 .947 L.6 .976 Q.45 1 .29 .949 L.096 .958 Q.013 .92 .045 .72 L.018 .55 Q-.006 .35 .06 .14Z", classes = ["em-land", district.open ? "is-open" : "", selected ? "selected" : "", field ? "is-field" : ""].join(" "), svg = '<g class="' + (district.open ? "em-open" : "em-closed") + '"><path class="' + classes + '" d="' + mask + '" transform="translate(' + x + " " + z + ") scale(" + w + " " + h + ')" vector-effect="non-scaling-stroke"/>';
  svg += campMapGrove45(district, bounds);
  let anchors = Math.min(w, h) >= 12 ? [] : [[0.16, 0.29], [0.23, 0.23], [0.18, 0.19], [0.74, 0.78], [0.82, 0.74], [0.85, 0.8]];
  for (let [a, b] of anchors) {
    let px2 = (x + w * a).toFixed(2), pz = (z + h * b).toFixed(2), unit = (Math.min(w, h) * 0.051).toFixed(2);
    svg += field ? '<path class="em-grass" transform="translate(' + px2 + " " + pz + ')" d="m-.8 .24-.4-.65m.7 .6.05-.9m.28 .9.55-.62"/>' : '<path class="em-firs" transform="translate(' + px2 + " " + pz + ") scale(" + unit + ')" d="' + fieldMapSymbols.grove + '"/>';
  }
  return svg + "</g>";
}
function fieldMapPin(place, x, z, selected) {
  let art = fieldMapSymbols[fieldMapTypes[place.id] || "house"];
  return '<g role="button" aria-pressed="' + selected + '" aria-label="' + place.name + '" data-place="' + place.id + '" class="em-pin ' + (place.open ? "is-open" : place.can ? "can-build" : "") + '" transform="translate(' + x + " " + z + ')">' + (selected ? '<circle class="pin-halo" r="3.65"/>' : "") + '<circle class="pin-face" r="' + (selected ? 3 : 2.51) + '"/><path class="pin-art" d="' + art + '" fill-rule="evenodd"/><circle r="' + (selected ? 4.6 : 3.3) + '" fill="transparent" stroke="none"/><title>' + place.name + "</title></g>";
}
var CampWorldMap = class {
  constructor(game, hud, overlay, stage, parent, save, joy) {
    this.game = game, this.hud = hud, this.overlay = overlay, this.stage = stage, this.save = save, this.timer = 0, this.button = document.createElement("button"), this.button.type = "button", this.button.className = "estate-compass", this.button.hidden = !0, this.button.innerHTML = "<b></b><span></span>", this.button.addEventListener("click", () => this.show(this.button)), parent.appendChild(this.button), this.timberView = new EstateTimberView(stage, game), this.stockView = new EstateRiverStockView(stage, game), this.transferView = new EstateTransferView(stage, game), this.bufferView = new EstateBufferView(stage, game), this.kilnView = new EstateKilnView(stage, game), this.mill = new EstateMillPanel(game, parent, joy, save, (district) => this.show(this.button, district || "kiln")), overlay.openMillControls45 = () => this.showMill(this.button), this.mill.openRack56 = (origin) => {
      let dialog = this.mill.dialog, branch = origin ?? dialog.dataset.ebranch ?? "";
      dialog.open && dialog.close(), overlay.openTimberDepot38();
      let page = overlay.sheet, rack = page?.querySelector("[data-wing=boards]");
      rack && (page.reopenMillRack56 = () => this.mill.openRack56(branch), campJoineryBack50(overlay, page, estateWords("Назад на пилораму", "Back to the sawmill"), () => {
        overlay.closeSheet(), branch ? overlay.estate46.into(branch, () => this.showMill()) : this.showMill(), campFeedFocus56(this.mill);
      }), requestAnimationFrame(() => {
        if (rack.isConnected) {
          rack.scrollIntoView({ block: "center" });
          let btn = rack.querySelector("button");
          btn && !btn.disabled ? btn.focus({ preventScroll: !0 }) : (rack.tabIndex = -1, rack.focus({ preventScroll: !0 }));
        }
      }));
    }, this.mill.openCrew45 = () => {
      let branch = this.mill.dialog.dataset.ebranch;
      this.mill.dialog.close(), branch && overlay.estate46 ? overlay.estate46.into(branch, () => overlay.openCampCrew()) : overlay.openCampCrew?.();
    }, this.lessons = new CampLessons(game, parent, (button, district) => {
      district === "mill-controls" ? this.showMill(button) : this.show(button, district);
    }, save), this.signs = new rt(), this.signs.name = "construction-stakes", stage.scene.add(this.signs), this.signList = {};
  }
  get open() {
    return !!this.dialog?.open;
  }
  updateSites() {
    let g = this.game, h = g.world.hero, rows = estateLocalSites(g).map((site) => estateSiteDisplay(g, site));
    if (!g.pastures?.project) for (let [id2, field] of Object.entries(estateFields))
      Math.hypot(h.x - field.post.x, h.z - field.post.z) < 18 && estateFieldEnabled(g, id2) && rows.push({ id: "plan-" + id2, at: field.post, model: "gate_oak", progress: 0, price: "", building: !1 });
    g.estateSiteLabels = rows;
    for (let marker of Object.values(this.signList)) marker.group.visible = !1;
    for (let row of rows) {
      let key = row.id + "-" + row.model, marker = this.signList[key];
      marker || (marker = new pq(row.model, 1.2), marker.group.name = "estate-site-" + row.id, (row.id === "cordon" || row.id === "port") && (marker.ghost.visible = !1, marker.floor.material.opacity = 0.3, marker.prog.material.opacity = 0.77), this.signList[key] = marker, this.signs.add(marker.group)), marker.group.position.set(row.at.x, 0.015, row.at.z), marker.group.visible = !0, marker.setProgress(row.progress), marker.prog.material.color.set(row.id === "cordon" ? "#e6bb76" : row.building ? "#ffc85a" : "#7cff8a"), marker.estateRow = row;
    }
  }
  tick(dt, hide) {
    this.timberView.update(dt), this.stockView.update(dt), this.transferView.update(dt), this.bufferView.update(dt), this.kilnView.update(dt);
    let g = this.game, h = g.world.hero, canMap = g.isBuilt("sawmill") || g.builds.get("sawmill")?.state === "holo", blocked = hide || this.mill.open, teaching = this.lessons.tick(dt, blocked, canMap), hidden = !!(blocked || !canMap || teaching);
    this.button.hidden !== hidden && (this.button.hidden = hidden, hidden || (this.timer = 0)), this.mill.tick(dt, blocked || teaching), this.timer -= dt, this.timer <= 0 && this.updateSites();
    for (let marker of Object.values(this.signList)) {
      if (!marker.group.visible) continue;
      let row = marker.estateRow;
      if (marker.update(g.time, row.building, Math.hypot(h.x - row.at.x, h.z - row.at.z) < 1.45), row.id === "trail") {
        let inFrontOfHall = row.at === TrailLogic.spots.hall;
        marker.ghost.visible = !inFrontOfHall, marker.scaffold.visible = row.building && !inFrontOfHall, marker.floor.position.y = 0.094, marker.prog.position.y = 0.104;
      }
    }
    if (this.timer > 0) return;
    this.timer = 0.25;
    let w = estateWords;
    if (this.open) {
      let signature = (this.places = estatePlaces(g)).map((p) => [p.open, p.complete, p.can].join("/")).join("|") + qa();
      signature !== this.signature ? (this.signature = signature, this.paint()) : this.details();
    }
    if (hidden) return;
    let name = this.button.firstChild, hint = this.button.lastChild, project = g.pastures?.project, closest = null, range = 3.8;
    for (let row of g.estateSiteLabels || []) {
      let d = Math.hypot(h.x - row.at.x, h.z - row.at.z);
      d < range && (closest = row, range = d);
    }
    let text = "";
    if (closest?.hint) text = closest.hint;
    else if (closest?.id.startsWith("plan-")) text = w(...estateFields[closest.id.slice(5)].name) + " · " + w("разметьте загон", "mark a pen");
    else if (project && Math.hypot(h.x - estateField(project).post.x, h.z - estateField(project).post.z) < 8) text = w("Загон · доски ", "Pen · planks ") + project.paidWood + "/" + project.wood + " · " + project.paidCoins + "/" + project.price + w(" мон.", " coins");
    else if (g.timber?.level && Math.hypot(h.x - estateTimberDock.x, h.z - estateTimberDock.z) < 4.5) text = estateTimberStatus(g);
    else if (g.estateFollow) {
      let target = (this.open ? this.places : estatePlaces(g)).find((p) => p.id === g.estateFollow);
      if (target) {
        let goal = target.id === "camp" ? estateCampOrder(g) : estateObjective(g, target.id);
        text = (goal?.name || goal?.objective || target.name) + (goal?.progressText ? " · " + goal.progressText : "");
      }
    }
    if (!text && estateFieldNear(h.x, h.z, 1) && g.pastures?.pens.length) {
      let animal = estateNearAnimal(g, h, 3.7), pen = g.pastures.pens.find((p) => estateInside(p, h.x, h.z));
      if (!animal && pen) {
        let remaining = Math.min(...pen.until.slice(0, Meadow.herd(pen))) - meadowNow();
        if (remaining > 0) {
          let sec = Math.ceil(remaining / 1e3);
          text = w("До следующего сбора · ", "Next harvest · ") + Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
        }
      }
      animal && (text = animal.pen.kind === "sheep" ? w("Подойдите к муфлону за шерстью", "Approach a mouflon to shear it") : w("Подойдите к животному за добычей", "Approach livestock to harvest"));
    }
    !text && !project && !g.pastures?.pens.length && g.estateNewMeadow > g.time && (text = w("Открылась разметка загонов · южный вход", "Pen planning available · south entrance"));
    let river;
    if (!text && (h.z < -18 && h.x > -16 || g.estateNewRoad > g.time) && (river = RiverLogic.info(g), river.unlocked && !river.roadBuilt && (text = w("Новая стройка · дорога на западе Дубравы", "New site · road west of the oak grove"))), !text && campInnAtDoor44(g, h) && (text = w("Лесная гостиница · ночлег", "Woodland inn · guest rooms")), !text) {
      let bank = campRaftDistrict43(g, h);
      bank && (text = bank === "raft43" ? w("Верхняя запань · сплав древесины", "Upper log boom · timber rafting") : w("Водяная пилорама · склад досок", "Watermill · plank store"));
    }
    if (!text && campForestRegion40(g) === "sloboda42" && (text = w("Хлебная слобода · рожь и пекарня", "Bakers’ hamlet · rye and bread")), !text && g.forestLine38?.concession40?.open && campForestInside40(h.x, h.z) && (text = w("Дальний бор · промышленная рубка", "Far Forest · timber concession")), !text) {
      let north = campNorthAreas38.find((a) => h.x >= a.x0 && h.x <= a.x1 && h.z >= a.z0 && h.z <= a.z1);
      north && (text = north.id === "north38" ? w("Сосновый разъезд · лесопогрузка", "Pine siding · timber loading") : w("Ключевой бор · дальняя делянка", "Springwood · distant stand"));
    }
    if (!text && Math.abs(h.x) < 30 && Math.abs(h.z) < 45) {
      let order = estateCampOrder(g);
      order && (text = order.name + " · " + order.detail);
    }
    text || (river ??= RiverLogic.info(g), text = river.unlocked && !river.roadBuilt ? w("Лесовозная дорога · запад Дубравы", "Logging road · west oak grove") : w("Участки и стройки", "Districts and building sites"));
    let label = w("Карта хозяйства", "Estate map");
    name.textContent !== label && (name.textContent = label), hint.textContent !== text && (hint.textContent = text);
  }
  build() {
    let d = document.createElement("dialog");
    d.className = "estate-map", d.setAttribute("aria-labelledby", "estate-map-title"), d.innerHTML = '<header><h2 id="estate-map-title"></h2><button type="button" class="em-close">×</button></header><div class="em-view"><div class="em-drawing"></div><button type="button" class="em-zoom"></button></div><div class="em-info"><label><span class="em-label"></span><select></select></label><strong class="em-state"></strong><p class="em-copy"></p><p class="em-needs"></p><p class="em-supply"></p><div class="em-dispatch" hidden><label><span class="em-dispatch-label"></span><select class="em-dispatch-kind"></select></label></div><div class="em-trail" hidden><button type="button" class="em-guide"></button><label><span class="em-fare-label"></span><select class="em-tour"><option value="meadow"></option><option value="ridge"></option></select></label></div><div class="em-actions"><button type="button" class="em-route"></button><button type="button" class="em-travel"></button></div></div>', document.body.appendChild(d), this.dialog = d, this.detailNodes = /* @__PURE__ */ Object.create(null);
    let el2 = (q) => d.querySelector(q);
    this.drawing = el2(".em-drawing"), this.select = el2("select"), this.materials = document.createElement("section"), this.materials.className = "em-materials", this.materials.hidden = !0, this.materials.innerHTML = "<b></b><ul></ul>", el2(".em-needs").after(this.materials), this.millButton = document.createElement("button"), this.millButton.type = "button", this.millButton.className = "em-mill", this.millButton.hidden = !0, this.millButton.addEventListener("click", () => this.showMill(this.invoker)), el2(".em-supply").after(this.millButton), this.transferButton = document.createElement("button"), this.transferButton.type = "button", this.transferButton.className = "em-mill", this.transferButton.hidden = !0, this.transferButton.addEventListener("click", () => {
      if (this.id === "timber") {
        this.id = "transfer", this.paint();
        return;
      }
      let transfer = this.game.estateTransfer;
      transfer?.built && (transfer.enabled = !transfer.enabled, this.details(), this.save());
    }), this.millButton.after(this.transferButton), this.bufferButton = document.createElement("button"), this.bufferButton.type = "button", this.bufferButton.className = "em-mill", this.bufferButton.hidden = !0, this.bufferButton.addEventListener("click", () => {
      this.places.some((place) => place.id === "buffer") && (this.id = "buffer", this.paint(), this.select.focus({ preventScroll: !0 }));
    }), this.transferButton.after(this.bufferButton), this.northButton = document.createElement("button"), this.northButton.type = "button", this.northButton.className = "em-mill", this.northButton.addEventListener("click", () => {
      let id2 = this.id, k = id2 === "ridge38" ? "ridge" : "woods";
      this.dialog.close(), id2 === "inn44" ? this.overlay.openInn44?.() : id2 === "raft43" || id2 === "raftMill43" ? this.overlay.openRaft43?.() : id2 === "sloboda42" ? this.overlay.openSloboda42?.() : id2 === "concession40" ? this.overlay.openConcession40?.() : this.overlay.openForestLine38?.(k);
    }), this.bufferButton.after(this.northButton), this.timberQueue = document.createElement("section"), this.timberQueue.className = "em-yard", this.timberQueue.hidden = !0, this.timberQueue.innerHTML = '<h3></h3><ol></ol><p class="em-yard-bank" hidden></p>', el2(".em-dispatch").before(this.timberQueue);
    let ticket = this.furnitureButton58 = document.createElement("button");
    ticket.type = "button", ticket.className = "em-mill", ticket.hidden = !0, ticket.onclick = () => {
      let trigger = this.invoker, branch = d.dataset.ebranch;
      d.close(), campOpenFurnitureLot58(this.overlay, this.game, this.save, () => {
        branch ? this.overlay.estate46.into(branch, () => this.show(trigger, "timber")) : this.show(trigger, "timber"), this.furnitureButton58.focus({ preventScroll: !0 });
      });
    }, this.timberQueue.before(ticket), this.select.addEventListener("change", () => {
      this.id = this.select.value, this.paint();
    }), el2(".em-dispatch-kind").addEventListener("change", () => {
      let d3 = this.game.timber, n = Number(el2(".em-dispatch-kind").value);
      !d3 || !Number.isInteger(n) || n < -1 || n >= d3.level || (d3.next = n, this.details(), this.save());
    }), el2(".em-guide").addEventListener("click", () => {
      let trail = TrailLogic.get(this.game);
      trail && TrailLogic.assign(this.game, !trail.guide) && (this.details(), this.save());
    }), el2(".em-tour").addEventListener("change", () => {
      TrailLogic.chooseRoute(this.game, el2(".em-tour").value) && (this.details(), this.save());
    }), el2(".em-close").addEventListener("click", () => d.close()), el2(".em-zoom").addEventListener("click", () => {
      this.wide = !this.wide, this.paint();
    }), el2(".em-route").addEventListener("click", () => this.go(!1)), el2(".em-travel").addEventListener("click", () => this.go(!0)), d.addEventListener("close", () => {
      this.invoker?.isConnected && this.invoker.focus({ preventScroll: !0 });
    });
  }
  showMill(invoker) {
    let branch = this.overlay.estate46?.pending || this.overlay.sheet?.dataset.ebranch || this.open && this.dialog.dataset.ebranch;
    this.open && this.dialog.close(), this.overlay.sheetOpen && this.overlay.closeSheet(), this.mill.show(invoker), branch && this.mill.open && this.overlay.estate46.decorateDialog(this.mill.dialog, branch);
  }
  show(invoker, focus) {
    let branch = this.overlay.estate46?.pending || this.overlay.sheet?.dataset.ebranch;
    this.overlay.sheetOpen && (this.overlay.closeSheet(), invoker?.isConnected || (invoker = this.button)), this.dialog || this.build(), this.invoker = invoker || document.activeElement, this.places = estatePlaces(this.game);
    let homeOrder = estateCampOrder(this.game), candidate = this.places.find((p) => p.can && !p.open), ownSpot = this.game.world.hero, here = [...campSlobodaReady42(this.game) ? [campSlobodaArea42] : [], campForestArea40, ...campNorthAreas38].find((a) => ownSpot.x >= a.x0 && ownSpot.x <= a.x1 && ownSpot.z >= a.z0 && ownSpot.z <= a.z1);
    this.id = focus || this.game.estateFollow || (campInnAtDoor44(this.game, ownSpot) ? "inn44" : "") || campRaftDistrict43(this.game, ownSpot) || here?.id || (homeOrder ? "camp" : candidate?.id) || "camp", this.wide = this.game.world.hero.x < -48, this.dialog.showModal(), this.paint(), branch && this.overlay.estate46.decorateDialog(this.dialog, branch), this.dialog.querySelector(".em-close").focus({ preventScroll: !0 });
  }
  travelAllowed(p) {
    let g = this.game, h = g.world.hero;
    return p.open && p.complete && g.estateVisited?.[p.id] && !["bank", "kiln", "transfer", "buffer"].includes(p.id) && h.z > -46 && !HarborLogic.sailing(g) && !RiverLogic.info(g).carryingTable && !SettlementLogic.carryingChair(g) && !g.heroLocked();
  }
  go(travel) {
    let g = this.game, d = estatePlaces(g).find((p) => p.id === this.id);
    if (d) {
      if (travel) {
        if (!this.travelAllowed(d)) return;
        let nav = estateWorkerNav(g.workers), h = g.world.hero, x = d.xy[0], z = d.xy[1], at = nav.nearestFree(nav.ci(x), nav.cj(z)), pos = nav.center(...at);
        if (!g.world.inAreas(...pos)) return;
        h.x = pos[0], h.z = pos[1], h.vx = h.vz = h.speed = 0, this.stage.snapCamera(), g.estateFollow = "";
      } else {
        if (!d.can && !d.open) return;
        g.estateFollow = g.estateFollow === d.id ? "" : d.id, g.estateRouteTimer = 0, estateUpdateTrack(g, 1);
      }
      this.hud.tracking = !1, this.hud.open && this.hud.setOpen(!1), this.dialog.close(), this.overlay.closeSheet(), this.save();
    }
  }
  paint() {
    let g = this.game, w = estateWords, p = this.places.find((p3) => p3.id === this.id) || this.places[0], d = this.dialog, el2 = (q) => d.querySelector(q), h = g.world.hero, optionKey = qa() + this.places.map((place) => place.id).join("|");
    if (this.select.dataset.options !== optionKey) {
      this.select.dataset.options = optionKey, this.select.innerHTML = "";
      for (let place of this.places) {
        let option = document.createElement("option");
        option.value = place.id, option.textContent = place.name, this.select.appendChild(option);
      }
    }
    this.select.value = p.id, el2("h2").textContent = w("Карта хозяйства", "Estate map"), el2(".em-close").setAttribute("aria-label", w("Закрыть карту", "Close map")), el2(".em-label").textContent = w("Участок", "District"), el2(".em-zoom").textContent = this.wide ? w("Ближе", "Zoom in") : w("Весь мир", "Whole estate");
    let coords = { sloboda42: [-45, -75, 31, 24], concession40: [-55, -163, 87, 56.6], north38: [-17, -76.6, 47, 33.4], ridge38: [-34, -108, 63, 32.8], outfield: [-75, -19.3, 24.2, 20.7], nutfield: [-124, -17.4, 24.2, 20.9], timber: [-46.1, -44.05, 10.2, 5.45], camp: [-15, -15, 30, 30], birch: [16, -15, 11, 13], oak: [-15, -45, 30, 28.4], spruce: [-46, -15, 29.4, 30], meadow: [-12, 19.2, 26, 21.6], mill: [-46.7, -40.2, 30.25, 21.4], cordon: [-58.4, -39.6, 14, 14.4], bank: [-42.3, -59, 21.5, 10], rail: [-80.4, -39.5, 19.05, 17.3], works: [-99.4, -41.5, 20.9, 19.7], forest: [-126.6, -41.2, 28.6, 21.1], trail: [-149.5, -41.1, 19.2, 20.8] }, links = [["north38", "inn44", "4.1,-57.5 -1,-62.7 -12,-62.9 -19.65,-63.2 -25.8,-66.8 -26.5,-69.25"], ["ridge38", "raft43", "-17,-88 -24,-89 -30.8,-89.6 -36.1,-91"], ["raftMill43", "sloboda42", "-44.1,-71.3 -42.1,-69.8 -41.4,-68.1 -39,-64.7 -33.5,-62.35 -28,-62.8"], ["north38", "sloboda42", "4.1,-57.5 -1,-62.7 -12,-62.9 -19.65,-63.2 -28,-62.8"], ["ridge38", "concession40", "-17,-88 -15.6,-94.5 -16.4,-100 -15,-105.8 -14,-112.3"], ["oak", "north38", "0,-27 3.5,-38 6,-46 4.1,-57.5"], ["north38", "ridge38", "4.1,-57.5 5.5,-62.6 3.25,-69.4 -5,-80 -17,-88"], ["mill", "timber", "-31,-30 -41.9,-38.55 -39,-41.3"], ["cordon", "outfield", "-52,-31 -55.5,-26 -55.5,-17 -63,-9"], ["forest", "nutfield", "-111,-30 -111.5,-21 -112,-7"], ["camp", "birch", "0,1 12,-8 21,-8"], ["camp", "oak", "0,1 0,-27"], ["camp", "spruce", "0,1 -31,0"], ["camp", "meadow", "0,1 6,13.5 6,20 1,30"], ["oak", "mill", "0,-27 -13.35,-30 -31,-30"], ["mill", "cordon", "-31,-30 -52,-31"], ["mill", "bank", "-31,-30 -32,-39 -32,-54"], ["cordon", "rail", "-52,-31 -58,-29 -69,-30"], ["rail", "works", "-69,-30 -88,-30"], ["works", "forest", "-88,-30 -111,-30"], ["forest", "trail", "-111,-30 -140,-30"]], svg = '<path class="em-river" d="M-157 -47 Q-106 -57 -69 -45 T-23 -45 Q-11 -47 -9 -58"/>';
    for (let district of this.places)
      coords[district.id] && (svg += fieldMapTerrain(district, coords[district.id], p.id === district.id));
    campRaftReady43(g) && (svg += '<polyline class="em-raft-stream43" points="' + campRaftCourse43.points.map((a) => a.map((n) => n.toFixed(2)).join(",")).join(" ") + '"/>');
    for (let [from, to2, points] of links) {
      let a = this.places.find((v) => v.id === from), b = this.places.find((v) => v.id === to2);
      !a || !b || (svg += '<polyline points="' + points + '" class="em-road ' + (a.open && b.open ? "is-open" : "") + '"/>');
    }
    for (let v of this.places) {
      if (["transfer", "buffer"].includes(v.id) && p.id !== v.id) continue;
      let position = v.id === "transfer" ? estateTransferStake : v.id === "buffer" ? estateBufferStake : null, [x, z] = position ? [position.x, position.z] : v.xy;
      svg += fieldMapPin(v, x, z, v.id === p.id);
    }
    let here = w("Вы здесь", "You are here");
    svg += '<g pointer-events="none"><circle cx="' + h.x.toFixed(2) + '" cy="' + h.z.toFixed(2) + '" r="1.3" fill="#fff9df" stroke="#324b6b" stroke-width=".8"/><title>' + here + "</title></g>";
    let vx2 = Math.max(-156, Math.min(-35, p.xy[0] - 41)), vz = Math.max(-169, Math.min(-11, p.xy[1] - 28));
    this.drawing.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (this.wide ? g.forestLine38?.rail ? "-156 -171 200 217" : "-154 -111 188 157" : vx2 + " " + vz + " 83 59") + '" role="img" aria-label="' + w("Карта лагеря, дорог и угодий", "Map of camp, roads and districts") + '">' + campMapDefs45 + svg + "</svg>", campMapLabel45(this.drawing, p), this.drawing.querySelectorAll("[data-place]").forEach((pin) => pin.addEventListener("click", () => {
      this.id = pin.dataset.place, this.paint();
    })), this.details();
  }
  details() {
    let g = this.game, w = estateWords, p = this.places.find((p3) => p3.id === this.id) || this.places[0], el2 = (q) => this.detailNodes[q] ??= this.dialog.querySelector(q), site = p.can && estateTimberEligible(g) ? estateProjectSite(g, p.id) : null, shown = site && !site.deadline, timberStage = (g.timber?.level || 0) + (g.timber?.racks || 0);
    campTownText46(el2(".em-state"), p.id === "timber" && p.open ? w("Очередей строительства готово · ", "Construction stages complete · ") + timberStage + "/" + estateTimberStages.length : p.complete ? w("Построено · проход открыт", "Built · passage open") : p.open ? w("Район открыт · следующий этап впереди", "District open · further stages ahead") : p.can ? w("Можно строить с ближней стороны", "Build from the near side") : w("Ещё предстоит открыть", "Upcoming district"));
    let copy = p.description, needs = "";
    p.id === "timber" && p.open && (copy = "");
    let order = p.id === "camp" ? estateCampOrder(g) : null;
    if (order && (copy = order.name + " · " + order.detail, needs = order.hint), g.pastures?.project && p.id === estateFieldId(g.pastures.project)) {
      let q = g.pastures.project;
      needs = w("Внесено · доски ", "Contributed · planks ") + q.paidWood + "/" + q.wood + " · " + q.paidCoins + "/" + q.price + w(" монет", " coins");
    }
    if (p.id === "mill" && p.can) {
      let m = RiverLogic.info(g);
      needs = m.objective + " · " + m.progressText + " " + m.detail;
    }
    if (["birch", "oak", "spruce"].includes(p.id) && p.can && !p.open) {
      let b = estateCampOrder(g, { birch: "trail_birch", oak: "gate_oak", spruce: "gate_spruce" }[p.id]);
      b && (needs = b.detail + " · " + b.hint);
    }
    if (!needs && p.can && ["cordon", "bank", "rail", "works", "forest", "trail", "timber", "kiln", "transfer", "buffer"].includes(p.id)) {
      let i = estateObjective(g, p.id);
      i && (needs = [i.objective, shown && p.id === "timber" ? "" : i.progressText, i.detail].filter(Boolean).join(" · "));
    }
    campTownText46(el2(".em-copy"), copy), el2(".em-copy").toggleAttribute("hidden", !copy), campTownText46(el2(".em-needs"), needs), el2(".em-needs").toggleAttribute("hidden", !needs), this.updateMaterials(shown ? site : null);
    let supplies = p.id === "timber" ? estateTransferStatus(g) : estateSupplyStatus(g, p.id);
    campTownText46(el2(".em-supply"), supplies), el2(".em-supply").toggleAttribute("hidden", !supplies), this.millButton.toggleAttribute("hidden", p.id !== "camp" || !g.isBuilt("sawmill")), campTownText46(this.millButton, w("Открыть пилораму", "Open sawmill"));
    let transfer = g.estateTransfer, openTransfer = p.id === "timber" && g.timber?.level === 3, toggleTransfer = p.id === "transfer" && transfer?.built;
    if (this.transferButton.toggleAttribute("hidden", !openTransfer && !toggleTransfer), campTownText46(this.transferButton, openTransfer ? w("Перегрузочная линия", "Loading line") : transfer?.enabled ? w("Автоподвоз включён", "Automatic deliveries on") : w("Автоподвоз выключен", "Automatic deliveries off")), toggleTransfer) {
      let pressed = String(transfer.enabled);
      this.transferButton.getAttribute("aria-pressed") !== pressed && this.transferButton.setAttribute("aria-pressed", pressed);
    } else this.transferButton.removeAttribute("aria-pressed");
    this.northButton.toggleAttribute("hidden", !["north38", "ridge38", "concession40", "sloboda42", "raft43", "raftMill43", "inn44"].includes(p.id) || !g.isBuilt("gate_oak")), campTownText46(this.northButton, p.id === "inn44" ? w("Открыть гостиницу", "Open the inn") : p.id === "raft43" || p.id === "raftMill43" ? w("Открыть лесосплав", "Open timber rafting") : p.id === "sloboda42" ? w("В хлебную слободу", "Visit the hamlet") : p.id === "concession40" ? w("Управлять делянкой", "Manage the woodlot") : w("Открыть лесную линию", "Open forest line")), this.bufferButton.toggleAttribute("hidden", p.id !== "timber" || !this.places.some((place) => place.id === "buffer")), campTownText46(this.bufferButton, w("Сборочный навес", "Assembly shelter")), this.furnitureButton58.toggleAttribute("hidden", p.id !== "timber" || !(g.timber?.level >= 2)), campTownText46(this.furnitureButton58, w("Мебельные заготовки", "Furniture blanks")), this.updateTimberQueue(p.id === "timber" ? g.timber : null);
    let select = el2(".em-dispatch-kind"), dispatch = el2(".em-dispatch"), timber = g.timber;
    if (dispatch.toggleAttribute("hidden", p.id !== "timber" || !(timber?.level >= 2)), !dispatch.hidden) {
      let pinned = timber.buffer?.order >= 0;
      campTownText46(el2(".em-dispatch-label"), pinned ? w("После заготовленной партии", "After the staged lot") : w("Следующая партия", "Next lot"));
      let key = timber.level + qa();
      if (select.dataset.options !== key) {
        select.innerHTML = "";
        for (let i = -1; i < timber.level; i++) {
          let opt = document.createElement("option");
          opt.value = String(i), campTownText46(opt, i < 0 ? w("Чередовать партии", "Rotate shipments") : w(...estateTimberOrders[i].name)), select.appendChild(opt);
        }
        select.dataset.options = key;
      }
      select.value !== String(timber.next) && (select.value = String(timber.next));
    }
    let trail = p.id === "trail" && TrailLogic.get(g), controls = el2(".em-trail");
    if (controls.toggleAttribute("hidden", !trail?.stage), !controls.hidden) {
      let guide = el2(".em-guide");
      campTownText46(guide, trail.guide ? w("Вернуть лесничего на рубку", "Return the ranger to logging") : w("Назначить проводника", "Assign a guide")), guide.getAttribute("aria-pressed") !== String(trail.guide) && guide.setAttribute("aria-pressed", String(trail.guide));
      let routes = el2(".em-tour");
      routes.parentNode.toggleAttribute("hidden", trail.stage < 2), trail.stage === 2 && (campTownText46(el2(".em-fare-label"), w("Следующая прогулка", "Next walk")), campTownText46(routes.querySelector('[value="meadow"]'), w("У навеса · 4 ч · ", "By the hide · 4h · ") + TrailLogic.fareFor(trail, "meadow") + w(" монет", " coins")), campTownText46(routes.querySelector('[value="ridge"]'), w("Дальний луг · 8 ч · ", "Far meadow · 8h · ") + TrailLogic.fareFor(trail, "ridge") + w(" монет", " coins")), routes.value !== trail.route && (routes.value = trail.route));
    }
    let route = el2(".em-route");
    route.toggleAttribute("hidden", !p.can && !p.open), campTownText46(route, g.estateFollow === p.id ? w("Снять цель", "Clear goal") : Object.hasOwn(estateFields, p.id) ? w("К разметке загонов", "To pen planning") : p.id === "timber" && g.timber?.bank ? w("Путь к весам", "To the scales") : shown || !p.open ? w("Путь к стройке", "Route to site") : w("Показать путь", "Show route"));
    let tr2 = el2(".em-travel");
    tr2.toggleAttribute("hidden", !this.travelAllowed(p)), campTownText46(tr2, w("Перейти в освоенный район", "Travel to district"));
  }
  updateTimberQueue(timber) {
    let panel = this.timberQueue, w = estateWords, g = this.game;
    if (panel.toggleAttribute("hidden", !timber?.level), panel.hidden) return;
    let now = meadowNow(), slots = timber.drying.length + +!!timber.finish, rows = [], drying = (label, lot) => [
      label,
      w(...estateTimberOrders[lot.order].name),
      meadowWaitText(Math.max(0, (lot.finish - now) / 1e3))
    ];
    for (let lot of [...timber.drying].sort((a, b) => a.bay - b.bay))
      rows.push(drying(w("Сушка · секция ", "Drying · bay ") + (lot.bay + 1), lot));
    timber.finish && rows.push(drying(w("Сушка · эстакада", "Drying · deck"), timber));
    let buffer = timber.buffer, intake = estateTimberIntake(g) || (buffer?.order >= 0 ? { order: buffer.order, stock: buffer.stock, kind: "buffer" } : null);
    if (intake) {
      let order = estateTimberOrders[intake.order], ready = estateTimberPacked(intake.order, intake.stock), storage = intake.kind === "buffer" ? w("Навес", "Shelter") : w("Эстакада", "Deck"), materials = estateTimberMaterials58(intake.order, intake.stock), inTransit = estateTimberKeys58(intake.order).reduce((n, item) => n + estateInbound(g, "@timber", item) + estateTransferReserved(g, item, intake), 0), status = ready ? w("Собрана, ждёт места для сушки", "Packed, waiting for drying space") : materials + (inTransit ? w(" · в пути ", " · in transit ") + inTransit : "");
      rows.unshift([storage + " · " + (ready ? w("готова", "packed") : w("сбор партии", "gathering")), w(...order.name), status]);
    }
    let title = w("Партии двора · сушка ", "Yard lots · drying ") + slots + "/" + (timber.racks + 1), bank = timber.bank ? w("Выручка у весов · ", "Earnings at the scales · ") + timber.bank + w(" монет", " coins") : "", signature = JSON.stringify([title, rows, bank]);
    if (panel.dataset.queue === signature) return;
    panel.dataset.queue = signature, panel.querySelector("h3").textContent = title;
    let list = panel.querySelector("ol");
    list.innerHTML = "";
    for (let [label, name, status] of rows) {
      let row = document.createElement("li"), position = document.createElement("small"), recipe = document.createElement("b"), detail = document.createElement("span");
      position.textContent = label, recipe.textContent = name, detail.textContent = status, row.append(position, recipe, detail), list.appendChild(row);
    }
    let payment = panel.querySelector(".em-yard-bank");
    payment.hidden = !bank, payment.textContent = bank;
  }
  updateMaterials(site) {
    let block = this.materials, g = this.game, w = estateWords;
    if (block.toggleAttribute("hidden", !site), !site) return;
    let rows = [];
    for (let [item, total] of Object.entries(site.cost)) {
      if (!total) continue;
      let due = estateSiteDue(site, item), have = Math.min(due, estateSiteStock(g, item)), missing = due - have, note = "";
      due && (note = missing ? w("Не хватает ", "Still needed ") + missing : w("Готово к оплате", "Ready to contribute")), missing && estateMaterialSources[item] && (note += " · " + w(...estateMaterialSources[item])), rows.push([item, total - due, total, have, note, missing]);
    }
    let title = w("Материалы для стройки", "Construction supplies"), key = qa() + JSON.stringify(rows);
    if (block.dataset.stock === key) return;
    block.dataset.stock = key, block.querySelector("b").textContent = title;
    let list = block.querySelector("ul");
    list.innerHTML = "";
    for (let [item, paid, total, have, note, missing] of rows) {
      let row = document.createElement("li"), name = document.createElement("span"), counts = document.createElement("span");
      if (name.textContent = estateItem(item), counts.textContent = paid + "/" + total + w(" внесено", " contributed"), row.append(name, counts), note) {
        let hint = document.createElement("small");
        hint.className = missing ? "is-missing" : "is-ready", hint.textContent = (have ? w("В наличии ", "Available ") + have + " · " : "") + note, row.appendChild(hint);
      }
      list.appendChild(row);
    }
  }
}, campEmpireBiomes70 = [
  { ru: "Сосновая долина", en: "Pine Valley", kind: "pine", rate: 1.04, plank: 10, color: "#6e9a6f" },
  { ru: "Берёзовые холмы", en: "Birch Hills", kind: "birch", rate: 0.91, plank: 12, color: "#adbc8b" },
  { ru: "Еловый кряж", en: "Spruce Ridge", kind: "spruce", rate: 1.12, plank: 90, color: "#497e67" },
  { ru: "Дубовая терраса", en: "Oak Terrace", kind: "oak", rate: 0.73, plank: 35, color: "#a58f5e" },
  { ru: "Речной бор", en: "River Woods", kind: "pine", rate: 1.19, plank: 10, color: "#75a9a0" },
  { ru: "Туманная тайга", en: "Misty Taiga", kind: "spruce", rate: 1.01, plank: 90, color: "#5a8b7b" }
], campEmpireMax70 = 1024, campEmpireBound70 = 1e12, campEmpireClamp70 = (n, max = campEmpireBound70) => Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : 0, campEmpireInt70 = (n, max = campEmpireBound70) => Math.floor(campEmpireClamp70(n, max));
function campEmpireContract70(id2) {
  let index = campEmpireInt70(id2, campEmpireBound70), phase = index % 8, base = Math.min(Number.MAX_SAFE_INTEGER, Math.ceil(12 * Math.pow(1.19, Math.min(index, 49)) + Math.max(0, index - 49) * 150)), profile = [[1, 0], [0, 2], [2, 0], [1, 0.8], [0.75, 1.4], [1.5, 0.4], [2.3, 0.15], [0.15, 2.1]][phase];
  return { id: index, needBoards: profile[0] ? Math.ceil(base * profile[0]) : 0, needLogs: profile[1] ? Math.ceil(base * profile[1]) : 0, boards: 0, logs: 0 };
}
function campEmpireLegacyContract70(id2) {
  let index = campEmpireInt70(id2, campEmpireBound70), type = index % 4, base = Math.min(1e5, Math.ceil(12 * Math.pow(1.19, Math.min(index, 49))));
  return { id: index, needBoards: type === 1 ? 0 : type === 2 ? base * 2 : base, needLogs: type === 0 ? 0 : type === 1 ? base * 2 : type === 2 ? 0 : Math.ceil(base * 0.8), boards: 0, logs: 0 };
}
var campEmpireMilestones72 = [4, 8, 16, 32, 64, 128, 256, 512, 1024];
function campEmpireTier72(s) {
  let count = s?.regions?.length || 0;
  return campEmpireMilestones72.filter((n) => count >= n).length;
}
function campEmpireBoost72(s) {
  return 1 + campEmpireTier72(s) * 0.05;
}
function campEmpireMilestoneText72(s) {
  let count = s.regions.length, tier = campEmpireTier72(s), next = campEmpireMilestones72[tier];
  return next ? estateWords("Следующая сеть: ", "Next federation: ") + count + "/" + next + estateWords(" районов · +5% к рубке и распилу", " territories · +5% harvesting and milling") : estateWords("Материковая империя · +45% к рубке и распилу", "Continental empire · +45% harvesting and milling");
}
var campEmpireRailRoutes75 = ["railcamp", "railmarket"];
function campEmpireRailRestore75(raw, occupied = 0) {
  let d = { platform: [], wagon: [], delivered: campEmpireInt70(raw?.delivered), sold: campEmpireInt70(raw?.sold), level: Math.max(1, campEmpireInt70(raw?.level)) }, take = (a, limit) => Array.isArray(a) ? a.filter((t) => t && Number.isInteger(t.from) && t.from >= 0 && t.from < campEmpireMax70 && campEmpireKinds73.includes(t.kind) && ["logs", "boards", "furniture"].includes(t.type) && campEmpireRailRoutes75.includes(t.to) && !(t.type === "furniture" && t.to === "railcamp")).slice(0, limit).map((t) => ({ from: t.from, kind: t.kind, type: t.type, to: t.to })) : [], wagon = take(raw?.wagon, 60), room = Math.max(0, 12 - occupied), slots = [room, ...Array(campEmpireRailExtra75(d)).fill(12)];
  d.platform = take(raw?.platform, 1200);
  for (let i = 0; i < wagon.length; i++) {
    let t = wagon[i], old = raw.wagon[i]?.car75, weight = campEmpireRailUnit75(t), accept = (car2) => car2 >= 0 && car2 < slots.length && slots[car2] >= weight && campEmpireRailFits75(d, car2, t), car = Number.isInteger(old) && accept(old) ? old : slots.findIndex((v, j) => accept(j));
    car < 0 ? d.platform.unshift(t) : (slots[car] -= weight, d.wagon.push({ ...t, car75: car }));
  }
  return d;
}
function campEmpireRail75(g) {
  let line = g.forestLine38;
  return line.empireRail75 || (line.empireRail75 = campEmpireRailRestore75(null));
}
function campEmpireRailExtra75(d) {
  return Math.min(4, Math.floor((d?.level || 1) / 2));
}
function campEmpireRailUnit75(t) {
  return t.type === "furniture" ? 3 : 1;
}
function campEmpireRailFits75(d, car, t) {
  return !car && t.type === "furniture" ? !1 : !d.wagon.some((q) => q.car75 === car && q.type === "furniture" != (t.type === "furniture"));
}
function campEmpireRailUsed75(d, car) {
  return d.wagon.reduce((n, t) => n + (car == null || t.car75 === car ? campEmpireRailUnit75(t) : 0), 0);
}
function campEmpireRailWeight75(line) {
  return line.empireRail75 ? campEmpireRailUsed75(line.empireRail75, 0) : 0;
}
function campEmpireRailCapacity75(d) {
  return 60 * d.level;
}
function campEmpireRailQuote75(g) {
  let d = campEmpireRail75(g);
  return d.level >= campEmpireBound70 ? null : { coins: campEmpirePrice70(480, d.level - 1, 1.56), boards: 12 * d.level };
}
function campEmpireRailUpgrade75(g) {
  let s = g.estateEmpire70, q = campEmpireRailQuote75(g);
  return !campEmpireOpen70(g) || !q || !s || g.coins < q.coins || !campEmpireSpendBoards70(s, q.boards) ? !1 : (g.coins -= q.coins, campEmpireRail75(g).level++, g.estateCommitted = !0, !0);
}
function campEmpireRailStage75(g, r, t, index) {
  let d = campEmpireRail75(g), room = Math.max(0, campEmpireRailCapacity75(d) - d.platform.length), moved = 0;
  for (let type of ["logs", "boards", "furniture"]) {
    let count = Math.min(room, t[type] || 0);
    if (count) {
      for (let i = 0; i < count; i++) d.platform.push({ from: index, kind: t.kind, type, to: t.to });
      t[type] -= count, room -= count, moved += count;
    }
  }
  return moved && (g.estateCommitted = !0, g.forestLine38.started || (g.forestLine38.started = !0, g.forestLine38.distance = campNorthTrack38.end, g.forestLine38.next = "ridge", g.forestLine38.wait = 0)), moved;
}
function campEmpireRailStop75(g, stop) {
  let line = g.forestLine38, d = line?.empireRail75, s = g.estateEmpire70;
  if (!line?.rail || !d || !s) return 0;
  if (stop === "ridge") {
    let free = campFreightTrainRoom49(line, !0), n = 0;
    for (let car = 0; car <= campEmpireRailExtra75(d); car++) {
      let room = car === 0 ? free : Math.max(0, 12 - campEmpireRailUsed75(d, car));
      for (let i = 0; i < d.platform.length && room > 0; ) {
        let t = d.platform[i], weight = campEmpireRailUnit75(t);
        if (weight > room || !campEmpireRailFits75(d, car, t)) {
          i++;
          continue;
        }
        d.wagon.push({ ...t, car75: car }), d.platform.splice(i, 1), room -= weight, n++;
      }
    }
    return n && (g.estateCommitted = !0), n;
  }
  if (stop !== "camp") return 0;
  let delivered = 0;
  for (let i = 0; i < d.wagon.length; ) {
    let t = d.wagon[i], r = s.regions[t.from];
    if (!r) {
      i++;
      continue;
    }
    if (t.to === "railcamp") {
      if (!campDepotReceive38(g, (t.type === "logs" ? "log_" : "plank_") + t.kind, 1)) {
        i++;
        continue;
      }
    } else {
      let price = campEmpireBiomes70.find((e) => e.kind === t.kind)?.plank || 10, pay = t.type === "furniture" ? Math.ceil(price * 5.2) : t.type === "boards" ? price : { pine: 3, birch: 5, spruce: 30, oak: 14 }[t.kind] || 3;
      g.coins += pay, g.stats.earned += pay, s.earned += pay, r.earned += pay, d.sold++;
    }
    if (t.type === "furniture")
      r.works75.sold++, s.furnitureSold75++;
    else {
      let b = t.type === "boards" ? 1 : 0, l = 1 - b;
      s.deliveredBoards += b, s.deliveredLogs += l, campEmpireCountContract70(s, b, l);
    }
    r.shipped++, d.delivered++, delivered++, d.wagon.splice(i, 1), g.estateCommitted = !0;
  }
  return delivered;
}
function campEmpireWorksRestore75(raw) {
  let w = { level: campEmpireInt70(raw?.level), remaining: campEmpireClamp70(raw?.remaining, 60), job: campEmpireKinds73.includes(raw?.job) ? raw.job : "", stock: {}, made: campEmpireInt70(raw?.made), sold: campEmpireInt70(raw?.sold) };
  for (let k of campEmpireKinds73) w.stock[k] = campEmpireInt70(raw?.stock?.[k], 1e4);
  return w.level || (w.job = ""), w;
}
function campEmpireWorksCount75(r) {
  return campEmpireKinds73.reduce((n, k) => n + (r.works75?.stock[k] || 0), 0);
}
function campEmpireWorksStep75(r, index) {
  let w = r.works75;
  if (w?.level && (w.job && (w.remaining = Math.max(0, w.remaining - 1), w.remaining === 0 && (w.stock[w.job]++, w.job = "", w.made++)), !w.job && r.cargo === "furniture" && r.route === "railmarket" && campEmpireWorksCount75(r) < 12 * w.level)) {
    let own = campEmpireBiomes70[index % campEmpireBiomes70.length].kind;
    for (let kind of [own, ...campEmpireKinds73.filter((k) => k !== own)])
      if (!((index === 0 && r.imports73?.boards[kind] || 0) + (kind === own ? r.boards : 0) < 12)) {
        index === 0 ? campEmpireHubTake73(r, "boards", kind, 4) : r.boards -= 4, w.job = kind, w.remaining = campEmpireWorksSeconds75(w.level);
        break;
      }
  }
}
function campEmpireWorksSeconds75(level) {
  return Math.max(1, 22 - Math.min(18, level - 1) - 0.05 * Math.sqrt(Math.max(0, level - 20)));
}
function campEmpireWorksShipment75(r, index) {
  if (!r.works75?.level || r.transit || r.wait > 0 || r.route !== "railmarket" || r.cargo !== "furniture") return !1;
  let kind = campEmpireKinds73.find((k) => r.works75.stock[k] > 0);
  if (!kind) return !1;
  let count = Math.min(campEmpireFreightCapacity70(r.freight), r.works75.stock[kind]);
  r.works75.stock[kind] -= count;
  let duration74 = campEmpireTravel74(index, r.freight, index === 0);
  return r.transit = { logs: 0, boards: 0, furniture: count, kind, to: "railmarket", remaining: duration74, duration74, unload74: 2 }, !0;
}
function campEmpireRouteTo75(route, index) {
  return campEmpireRailRoutes75.includes(route) ? route : route === "camp" ? "camp" : route === "hub" && index > 0 ? "hub" : "market";
}
function campEmpireNew70() {
  return { regions: [], furnitureSold75: 0, completed: 0, reputation: 0, cut: 0, sawn: 0, deliveredLogs: 0, deliveredBoards: 0, relayed: 0, earned: 0, contract: campEmpireContract70(0), remainder: 0, notice: "" };
}
function campEmpireRegion70(index) {
  return { id: index, crew: 1, mill: 1, freight: 1, depot: 1, nursery: 0, logs: 0, boards: 0, cut: 0, sawn: 0, shipped: 0, earned: 0, health: 1, logFrac: 0, sawFrac: 0, transit: null, imports73: null, route: "market", cargo: "boards", focus: "balanced", wait: 0, works75: campEmpireWorksRestore75(null) };
}
var campEmpireKinds73 = ["pine", "birch", "spruce", "oak"];
function campEmpireImports73() {
  return { logs: { pine: 0, birch: 0, spruce: 0, oak: 0 }, boards: { pine: 0, birch: 0, spruce: 0, oak: 0 } };
}
function campEmpireImported73(r, type) {
  let stock = r.imports73?.[type];
  return stock ? campEmpireKinds73.reduce((sum, k) => sum + (stock[k] || 0), 0) : 0;
}
function campEmpireStock73(r, type, index) {
  return r[type] + (index === 0 ? campEmpireImported73(r, type) : 0);
}
function campEmpireHubTake73(hub, type, kind, amount) {
  let left = amount;
  if (hub.imports73) {
    let n = Math.min(left, hub.imports73[type][kind] || 0);
    hub.imports73[type][kind] -= n, left -= n;
  }
  if (left && kind === "pine") {
    let n = Math.min(left, hub[type]);
    hub[type] -= n, left -= n;
  }
  return amount - left;
}
function campEmpireTravel74(index, freight, fromHub = !1) {
  return Math.max(7, (fromHub ? 22 : 22 + index * 0.8) - freight * 1.6);
}
function campEmpireHubShipment73(hub) {
  if (hub.route === "reserve" || hub.wait > 0 || hub.transit) return;
  let capacity = campEmpireFreightCapacity70(hub.freight), spare = 8 + hub.depot * 2, bTotal = campEmpireStock73(hub, "boards", 0), lTotal = campEmpireStock73(hub, "logs", 0), freeBoards = Math.max(0, bTotal - spare), freeLogs = Math.max(0, lTotal - spare), kinds = ["oak", "spruce", "birch", "pine"];
  for (let kind of kinds) {
    let boardStock = (hub.imports73?.boards[kind] || 0) + (kind === "pine" ? hub.boards : 0), logStock = (hub.imports73?.logs[kind] || 0) + (kind === "pine" ? hub.logs : 0), b = hub.cargo === "logs" ? 0 : Math.min(capacity, freeBoards, boardStock), l = hub.cargo === "boards" ? 0 : Math.min(capacity - b, freeLogs, logStock);
    if (!(b + l)) continue;
    if (campEmpireHubTake73(hub, "boards", kind, b) !== b || campEmpireHubTake73(hub, "logs", kind, l) !== l) throw Error("hub stock mismatch");
    let duration74 = campEmpireTravel74(0, hub.freight, !0);
    hub.transit = { boards: b, logs: l, kind, to: campEmpireRouteTo75(hub.route, 0), remaining: duration74, duration74, unload74: 2 };
    break;
  }
}
function campEmpireRestore70(raw) {
  let s = campEmpireNew70(), r = raw && typeof raw == "object" ? raw : {};
  s.furnitureSold75 = campEmpireInt70(r.furnitureSold75), s.completed = campEmpireInt70(r.completed, campEmpireBound70), s.reputation = campEmpireInt70(r.reputation, 9007199254740991);
  for (let field of ["cut", "sawn", "deliveredLogs", "deliveredBoards", "relayed", "earned"]) s[field] = campEmpireInt70(r[field]);
  let existing = r.contract && typeof r.contract == "object" ? r.contract : null;
  if (s.contract = campEmpireContract70(s.completed), existing?.id === s.completed)
    if (Number.isSafeInteger(existing.needBoards) && Number.isSafeInteger(existing.needLogs) && existing.needBoards >= 0 && existing.needBoards <= campEmpireBound70 && existing.needLogs >= 0 && existing.needLogs <= campEmpireBound70 && (existing.needBoards > 0 || existing.needLogs > 0))
      s.contract = {
        id: s.completed,
        needBoards: existing.needBoards,
        needLogs: existing.needLogs,
        boards: Math.min(existing.needBoards, campEmpireInt70(existing.boards)),
        logs: Math.min(existing.needLogs, campEmpireInt70(existing.logs))
      };
    else {
      let legacy = campEmpireLegacyContract70(s.completed);
      existing.needBoards === legacy.needBoards && existing.needLogs === legacy.needLogs && (s.contract = legacy), s.contract.boards = Math.min(s.contract.needBoards, campEmpireInt70(existing.boards)), s.contract.logs = Math.min(s.contract.needLogs, campEmpireInt70(existing.logs));
    }
  if (Array.isArray(r.regions)) for (let item of r.regions.slice(0, campEmpireMax70)) {
    let i = s.regions.length, base = campEmpireRegion70(i), src = item && typeof item == "object" ? item : {};
    for (let field of ["crew", "mill", "freight", "depot"]) base[field] = Math.max(1, campEmpireInt70(src[field]) || 1);
    base.nursery = campEmpireInt70(src.nursery);
    for (let field of ["logs", "boards", "cut", "sawn", "shipped", "earned"]) base[field] = campEmpireInt70(src[field]);
    base.health = Math.max(0.56, Math.min(1, Number.isFinite(src.health) ? src.health : 1));
    for (let field of ["logFrac", "sawFrac"]) base[field] = campEmpireClamp70(src[field], 0.999999);
    if (base.works75 = campEmpireWorksRestore75(src.works75), base.route = ["market", "camp", "reserve", "hub", ...campEmpireRailRoutes75].includes(src.route) && !(i === 0 && src.route === "hub") ? src.route : "market", base.cargo = ["boards", "logs", "mixed"].includes(src.cargo) || src.cargo === "furniture" && base.works75.level && base.route === "railmarket" ? src.cargo : "boards", base.focus = ["balanced", "logging", "milling"].includes(src.focus) ? src.focus : "balanced", base.wait = campEmpireClamp70(src.wait, 100), i === 0 && src.imports73 && typeof src.imports73 == "object") {
      base.imports73 = campEmpireImports73();
      for (let type of ["logs", "boards"]) for (let kind of campEmpireKinds73) base.imports73[type][kind] = campEmpireInt70(src.imports73[type]?.[kind]);
    }
    let t = src.transit;
    if (t && typeof t == "object" && ["camp", "market", "hub", ...campEmpireRailRoutes75].includes(t.to) && !(i === 0 && t.to === "hub")) {
      let boards = campEmpireInt70(t.boards, 1e5), logs = campEmpireInt70(t.logs, 1e5), furniture = t.to === "railmarket" ? campEmpireInt70(t.furniture, 1e5) : 0;
      if (boards + logs + furniture) {
        let remaining = campEmpireClamp70(t.remaining, 120), nominal = campEmpireTravel74(i, base.freight, i === 0), duration74 = Math.max(1, remaining, Number.isFinite(t.duration74) ? campEmpireClamp70(t.duration74, 120) : nominal);
        base.transit = {
          boards,
          logs,
          ...furniture ? { furniture } : {},
          to: t.to,
          kind: campEmpireKinds73.includes(t.kind) ? t.kind : campEmpireBiomes70[i % campEmpireBiomes70.length].kind,
          remaining,
          duration74,
          unload74: campEmpireInt70(t.unload74, 3)
        };
      }
    }
    s.regions.push(base);
  }
  return s.remainder = campEmpireClamp70(r.remainder, 0.999999), s;
}
function campEmpireSave70(g) {
  let s = g.estateEmpire70 || campEmpireNew70();
  return { furnitureSold75: s.furnitureSold75, completed: s.completed, reputation: s.reputation, cut: s.cut, sawn: s.sawn, deliveredLogs: s.deliveredLogs, deliveredBoards: s.deliveredBoards, relayed: s.relayed, earned: s.earned, contract: { ...s.contract }, remainder: s.remainder, regions: s.regions.map((r) => ({ ...r, transit: r.transit ? { ...r.transit } : null })) };
}
function campEmpireOpen70(g) {
  return !!(g.forestLine38?.rail && g.forestLine38?.concession40?.open && g.forestLine38.concession40.harvested >= 100);
}
function campEmpireName70(i) {
  let v = campEmpireBiomes70[i % campEmpireBiomes70.length], turn = Math.floor(i / campEmpireBiomes70.length);
  return estateWords(v.ru, v.en) + (turn ? " · " + (turn + 1) : "");
}
var campEmpireCapacityTable70 = Array.from({ length: 251 }, (_, level) => level <= 25 ? Math.min(25e4, 80 + Math.floor(70 * Math.pow(1.48, Math.max(0, level - 1)))) : 25e4 + Math.floor(5e3 * Math.sqrt(level - 25)));
function campEmpireCapacity70(r) {
  let level = Math.max(1, campEmpireInt70(r.depot));
  return level <= 250 ? campEmpireCapacityTable70[level] : 25e4 + Math.floor(5e3 * Math.sqrt(level - 25));
}
function campEmpireScaledCost70(base, count, pow, cap, tail = 0.01) {
  let level = campEmpireInt70(count, campEmpireBound70), capAt = Math.max(0, Math.ceil(Math.log(cap / base) / Math.log(pow)));
  return level <= capAt ? Math.min(cap, Math.ceil(base * Math.pow(pow, level))) : Math.min(Number.MAX_SAFE_INTEGER, Math.ceil(cap * (1 + tail * (level - capAt))));
}
var campEmpireFreightCapacityTable70 = Array.from({ length: 251 }, (_, n) => 12 + 6 * Math.min(50, Math.max(1, n)) + Math.floor(6 * Math.sqrt(Math.max(0, n - 50))));
function campEmpireFreightCapacity70(level) {
  let n = Math.max(1, campEmpireInt70(level));
  return n <= 250 ? campEmpireFreightCapacityTable70[n] : 12 + 6 * Math.min(50, n) + Math.floor(6 * Math.sqrt(Math.max(0, n - 50)));
}
function campEmpirePrice70(base, count, pow = 1.36) {
  return campEmpireScaledCost70(base, count, pow, 25e7, 0.01);
}
function campEmpireSiteBoards70(index) {
  return index ? campEmpireScaledCost70(8, index - 1, 1.34, 12e3, 0.02) : 0;
}
function campEmpireSiteQuote70(s) {
  let index = s.regions.length;
  return { coins: campEmpirePrice70(220, index, 1.58), boards: campEmpireSiteBoards70(index), contracts: index };
}
var campEmpireCrewRateTable70 = Array.from({ length: 251 }, (_, n) => {
  let level = Math.max(1, n);
  return 0.3 + 0.055 * (Math.min(90, level - 1) + 0.08 * Math.sqrt(Math.max(0, level - 91)));
}), campEmpireMillRateTable70 = Array.from({ length: 251 }, (_, n) => {
  let level = Math.max(1, n);
  return 0.24 + 0.13 * (Math.min(60, level - 1) + Math.sqrt(Math.max(0, level - 61)));
}), campEmpireNurseryBoostTable70 = Array.from({ length: 251 }, (_, n) => 1 + 0.12 * Math.min(30, n) + 0.06 * Math.sqrt(Math.max(0, n - 30)));
function campEmpireCrewRate70(level) {
  let n = Math.max(1, campEmpireInt70(level));
  return n <= 250 ? campEmpireCrewRateTable70[n] : 0.3 + 0.055 * (90 + 0.08 * Math.sqrt(Math.max(0, n - 91)));
}
function campEmpireMillRate70(level) {
  let n = Math.max(1, campEmpireInt70(level));
  return n <= 250 ? campEmpireMillRateTable70[n] : 0.24 + 0.13 * (60 + Math.sqrt(Math.max(0, n - 61)));
}
function campEmpireNurseryBoost70(level) {
  let n = campEmpireInt70(level);
  return n <= 250 ? campEmpireNurseryBoostTable70[n] : 1 + 0.12 * 30 + 0.06 * Math.sqrt(Math.max(0, n - 30));
}
function campEmpireUpgradeBoardCost70(level) {
  let n = campEmpireInt70(level), raw = (i) => Math.ceil((i + 1) * 2.5 * Math.pow(1.15, Math.min(i, 44))), capAt = 0;
  for (; capAt < 250 && raw(capAt) < 15e4; ) capAt++;
  return n < capAt ? raw(n) : Math.min(Number.MAX_SAFE_INTEGER, Math.ceil(15e4 * (1 + 0.01 * (n - capAt))));
}
var campEmpireUpNames70 = { crew: ["Лесная бригада", "Logging crew"], mill: ["Пильный цех", "Sawmill"], freight: ["Лесовозы и тележки", "Haulage fleet"], depot: ["Складские эстакады", "Log yards"], nursery: ["Лесной питомник", "Forest nursery"] };
function campEmpireUpgradeQuote70(r, kind) {
  if (kind === "works75") {
    let level2 = r.works75.level;
    return level2 >= campEmpireBound70 || r.mill < 3 || r.id < 8 ? null : { coins: campEmpirePrice70(850, level2, 1.62), boards: 18 + level2 * 8 };
  }
  let level = r[kind], base = { crew: 110, mill: 170, freight: 145, depot: 125, nursery: 100 }[kind];
  if (base == null || level >= campEmpireBound70) return null;
  let boards = level === 0 ? 3 : campEmpireUpgradeBoardCost70(level);
  return { coins: campEmpirePrice70(base, level, 1.48), boards };
}
function campEmpireFreeBoards70(s) {
  return s.regions.reduce((n, r, i) => n + campEmpireStock73(r, "boards", i), 0);
}
function campEmpireSpendBoards70(s, amount) {
  if (campEmpireFreeBoards70(s) < amount) return !1;
  let left = amount;
  for (let r of s.regions) {
    let n = Math.min(left, r.boards);
    if (r.boards -= n, left -= n, !left) break;
  }
  if (left && s.regions[0]?.imports73) for (let kind of campEmpireKinds73) {
    let stock = s.regions[0].imports73.boards, n = Math.min(left, stock[kind]);
    if (stock[kind] -= n, left -= n, !left) break;
  }
  if (left) throw Error("insufficient cached boards");
  return !0;
}
function campEmpireBuild70(g) {
  if (!campEmpireOpen70(g)) return !1;
  let s = g.estateEmpire70 || (g.estateEmpire70 = campEmpireNew70()), q = campEmpireSiteQuote70(s);
  return s.regions.length >= campEmpireMax70 || s.completed < q.contracts || g.coins < q.coins || campEmpireFreeBoards70(s) < q.boards || !campEmpireSpendBoards70(s, q.boards) ? !1 : (g.coins -= q.coins, s.regions.push(campEmpireRegion70(s.regions.length)), campEmpireGround72(g), s.notice = estateWords("Открыт новый лесной участок", "New timber territory opened"), g.estateCommitted = !0, !0);
}
function campEmpireUpgrade70(g, index, kind) {
  let s = g.estateEmpire70, r = s?.regions[index], q = r && campEmpireUpgradeQuote70(r, kind);
  return !campEmpireOpen70(g) || !q || g.coins < q.coins || campEmpireFreeBoards70(s) < q.boards || !campEmpireSpendBoards70(s, q.boards) ? !1 : (g.coins -= q.coins, kind === "works75" ? r.works75.level++ : r[kind]++, s.notice = estateWords("Мастерская расширена", "Production upgraded"), g.estateCommitted = !0, !0);
}
function campEmpireConfigure70(g, index, key, value) {
  let r = g.estateEmpire70?.regions[index];
  return !r || key === "route" && (!["market", "camp", "reserve", "hub", ...campEmpireRailRoutes75].includes(value) || value === "hub" && index === 0) || key === "cargo" && !(["boards", "logs", "mixed"].includes(value) || value === "furniture" && r.works75.level > 0 && r.route === "railmarket") || key === "focus" && !["balanced", "logging", "milling"].includes(value) || !["route", "cargo", "focus"].includes(key) ? !1 : (r[key] = value, key === "route" && value !== "railmarket" && r.cargo === "furniture" && (r.cargo = "boards"), g.estateCommitted = !0, !0);
}
function campEmpireCountContract70(s, boards, logs) {
  let c = s.contract;
  c.boards = Math.min(c.needBoards, c.boards + boards), c.logs = Math.min(c.needLogs, c.logs + logs);
}
function campEmpireContractReady70(s) {
  return s?.contract && s.contract.boards >= s.contract.needBoards && s.contract.logs >= s.contract.needLogs;
}
function campEmpireClaim70(g) {
  let s = g.estateEmpire70;
  if (!campEmpireOpen70(g) || !campEmpireContractReady70(s)) return !1;
  let reward = campEmpirePrice70(180, s.completed, 1.27), bonus = Math.min(1e4, 1 + Math.floor(s.completed / 4));
  return g.coins += reward, s.earned += reward, g.stats.earned += reward, s.completed++, s.reputation = Math.min(Number.MAX_SAFE_INTEGER, s.reputation + bonus), s.contract = campEmpireContract70(s.completed), s.notice = estateWords("Договор закрыт · ", "Contract fulfilled · ") + reward + estateWords(" монет", " coins"), g.estateCommitted = !0, !0;
}
function campEmpireReceive70(g, kind, boards, logs) {
  let b = 0, l = 0;
  return boards > 0 && (b = campDepotReceive38(g, "plank_" + kind, boards)), logs > 0 && (l = campDepotReceive38(g, "log_" + kind, logs)), { boards: b, logs: l };
}
function campEmpireFinish70(g, s, r, index) {
  let t = r.transit;
  if (!t || t.remaining > 0) return;
  let biome = campEmpireBiomes70[index % campEmpireBiomes70.length], kind = campEmpireKinds73.includes(t.kind) ? t.kind : biome.kind, b = 0, l = 0;
  if (campEmpireRailRoutes75.includes(t.to)) {
    campEmpireRailStage75(g, r, t, index), t.boards + t.logs + (t.furniture || 0) || (r.transit = null, r.wait = 3);
    return;
  }
  if (t.to === "hub") {
    let hub = s.regions[0];
    if (!hub || hub === r) return;
    let capacity = campEmpireCapacity70(hub);
    if (b = Math.min(t.boards, Math.max(0, capacity - campEmpireStock73(hub, "boards", 0))), l = Math.min(t.logs, Math.max(0, capacity - campEmpireStock73(hub, "logs", 0))), b || l) {
      let stock = hub.imports73 || (hub.imports73 = campEmpireImports73());
      stock.boards[kind] += b, stock.logs[kind] += l, s.relayed += b + l;
    }
  } else if (t.to === "market") {
    b = t.boards, l = t.logs;
    let price = campEmpireBiomes70.find((entry) => entry.kind === kind)?.plank || 10, income = b * price + l * ({ pine: 3, birch: 5, spruce: 30, oak: 14 }[kind] || 3);
    g.coins += income, g.stats.earned += income, s.earned += income, r.earned += income;
  } else {
    let got = campEmpireReceive70(g, kind, t.boards, t.logs);
    b = got.boards, l = got.logs;
  }
  t.boards -= b, t.logs -= l, r.shipped += b + l, (b || l) && (t.to !== "hub" && (s.deliveredBoards += b, s.deliveredLogs += l, campEmpireCountContract70(s, b, l)), g.estateCommitted = !0), !t.boards && !t.logs && (r.transit = null, r.wait = 3);
}
function campEmpireShipment70(r, index) {
  if (r.cargo === "furniture") {
    campEmpireWorksShipment75(r, index);
    return;
  }
  if (index === 0) {
    campEmpireHubShipment73(r);
    return;
  }
  if (r.route === "reserve" || r.transit || r.wait > 0) return;
  let capacity = campEmpireFreightCapacity70(r.freight), spare = 8 + r.depot * 2, b = 0, l = 0;
  if (r.cargo !== "logs" && (b = Math.min(capacity, Math.max(0, r.boards - spare))), (r.cargo === "logs" || r.cargo === "mixed") && (l = Math.min(capacity - b, Math.max(0, r.logs - spare))), !(b + l)) return;
  r.boards -= b, r.logs -= l;
  let duration74 = campEmpireTravel74(index, r.freight);
  r.transit = {
    boards: b,
    logs: l,
    kind: campEmpireBiomes70[index % campEmpireBiomes70.length].kind,
    to: campEmpireRouteTo75(r.route, index),
    remaining: duration74,
    duration74,
    unload74: 2
  };
}
function campEmpireStep70(g) {
  let s = g.estateEmpire70;
  if (!s?.regions.length || !campEmpireOpen70(g)) return;
  let federation = campEmpireBoost72(s);
  for (let i = 0; i < s.regions.length; i++) {
    let r = s.regions[i], b = campEmpireBiomes70[i % campEmpireBiomes70.length], cap = campEmpireCapacity70(r), cutFocus = r.focus === "logging" ? 1.55 : r.focus === "milling" ? 0.8 : 1, sawFocus = r.focus === "milling" ? 1.65 : r.focus === "logging" ? 0.75 : 1;
    if (r.health = Math.min(1, r.health + (31e-5 + r.nursery * 31e-5)), campEmpireStock73(r, "logs", i) < cap) {
      let rate = campEmpireCrewRate70(r.crew) * b.rate * (0.55 + 0.45 * r.health) * campEmpireNurseryBoost70(r.nursery) * federation * cutFocus;
      r.logFrac += rate;
      let n = Math.min(cap - campEmpireStock73(r, "logs", i), Math.floor(r.logFrac));
      r.logFrac -= n, r.logs += n, r.cut += n, s.cut += n, r.health = Math.max(0.56, r.health - n * 27e-5);
    } else r.logFrac = 0;
    if (r.mill > 0 && campEmpireStock73(r, "boards", i) < cap && campEmpireStock73(r, "logs", i) >= 2) {
      r.sawFrac += campEmpireMillRate70(r.mill) * federation * sawFocus;
      let budget = Math.min(cap - campEmpireStock73(r, "boards", i), Math.floor(campEmpireStock73(r, "logs", i) / 2), Math.floor(r.sawFrac));
      if (i === 0 && r.imports73) {
        let stock = r.imports73;
        for (let kind of campEmpireKinds73) {
          let n3 = Math.min(budget, Math.floor(stock.logs[kind] / 2));
          stock.logs[kind] -= n3 * 2, stock.boards[kind] += n3, budget -= n3, r.sawFrac -= n3, r.sawn += n3, s.sawn += n3;
        }
      }
      let n = Math.min(budget, Math.floor(r.logs / 2));
      r.sawFrac -= n, r.logs -= n * 2, r.boards += n, r.sawn += n, s.sawn += n;
    } else r.sawFrac = 0;
    campEmpireWorksStep75(r, i), r.wait > 0 && (r.wait = Math.max(0, r.wait - 1)), r.transit ? (r.transit.remaining = Math.max(0, r.transit.remaining - 1), r.transit.remaining === 0 && (r.transit.unload74 > 0 ? r.transit.unload74 = Math.max(0, r.transit.unload74 - 1) : campEmpireFinish70(g, s, r, i))) : campEmpireShipment70(r, i);
  }
}
function campEmpireTick70(g, dt, offline = !1) {
  if (!(dt > 0) || !campEmpireOpen70(g)) return;
  let s = g.estateEmpire70 || (g.estateEmpire70 = campEmpireNew70());
  campEmpireGround72(g), s.remainder += Math.min(5, dt);
  let steps = 0;
  for (; s.remainder >= 1 && steps++ < 5; )
    s.remainder -= 1, campEmpireStep70(g);
}
var campEmpireSites70 = [
  { x: -29, z: -133 },
  { x: -42, z: -144 },
  { x: 20, z: -137 },
  { x: 23, z: -157 },
  { x: -69, z: -118 },
  { x: -66, z: -171 },
  { x: 42, z: -119 },
  { x: 42, z: -172 },
  { x: 38, z: -206 },
  { x: 8, z: -218 },
  { x: -26, z: -218 },
  { x: -61, z: -207 },
  { x: -61, z: -259 },
  { x: -26, z: -272 },
  { x: 8, z: -259 },
  { x: 42, z: -272 },
  { x: 8, z: -302 },
  { x: -26, z: -302 },
  { x: -61, z: -334 },
  { x: -26, z: -359 },
  { x: 20, z: -352 },
  { x: 42, z: -359 },
  { x: 20, z: -390 },
  { x: -26, z: -420 },
  { x: -61, z: -446 },
  { x: -26, z: -467 },
  { x: 20, z: -458 },
  { x: 42, z: -475 },
  { x: 20, z: -497 },
  { x: -26, z: -520 }
], campEmpireVisitLimit72 = 30, campEmpireModelCache72 = 6, campEmpireFrontierAreas72 = [
  { id: "empire-west72", x0: -78, x1: -48, z0: -180, z1: -108, openAt: 5 },
  { id: "empire-east72", x0: 25, x1: 49, z0: -180, z1: -108, openAt: 7 },
  { id: "empire-industrial-east75", x0: 22, x1: 49, z0: -230, z1: -177, openAt: 9 },
  { id: "empire-industrial-centre75", x0: -10, x1: 26, z0: -234, z1: -201, openAt: 10 },
  { id: "empire-industrial-west75", x0: -44, x1: -7, z0: -234, z1: -201, openAt: 11 },
  { id: "empire-industrial-ridge75", x0: -78, x1: -40, z0: -231, z1: -177, openAt: 12 },
  { id: "empire-highland-west76", x0: -78, x1: -40, z0: -281, z1: -224, openAt: 13 },
  { id: "empire-highland-centre-west76", x0: -43, x1: -7, z0: -294, z1: -245, openAt: 14 },
  { id: "empire-highland-centre-east76", x0: -10, x1: 26, z0: -282, z1: -234, openAt: 15 },
  { id: "empire-highland-east76", x0: 22, x1: 49, z0: -294, z1: -245, openAt: 16 },
  { id: "empire-deep-east76", x0: -10, x1: 26, z0: -326, z1: -277, openAt: 17 },
  { id: "empire-deep-west76", x0: -44, x1: -7, z0: -326, z1: -277, openAt: 18 },
  { id: "empire-far-west77", x0: -78, x1: -32, z0: -382, z1: -310, openAt: 19 },
  { id: "empire-far-centre-west77", x0: -47, x1: 4, z0: -405, z1: -345, openAt: 20 },
  { id: "empire-far-centre-east77", x0: -10, x1: 38, z0: -386, z1: -324, openAt: 21 },
  { id: "empire-far-east77", x0: 22, x1: 60, z0: -405, z1: -345, openAt: 22 },
  { id: "empire-far-north-east77", x0: -10, x1: 38, z0: -437, z1: -378, openAt: 23 },
  { id: "empire-far-north-west77", x0: -47, x1: 4, z0: -437, z1: -378, openAt: 24 },
  { id: "empire-boreal-west78", x0: -78, x1: -40, z0: -465, z1: -425, openAt: 25 },
  { id: "empire-boreal-centre-west78", x0: -47, x1: 4, z0: -487, z1: -448, openAt: 26 },
  { id: "empire-boreal-centre-east78", x0: -10, x1: 38, z0: -486, z1: -448, openAt: 27 },
  { id: "empire-boreal-east78", x0: 22, x1: 60, z0: -496, z1: -451, openAt: 28 },
  { id: "empire-boreal-deep-east78", x0: -10, x1: 38, z0: -520, z1: -477, openAt: 29 },
  { id: "empire-boreal-deep-west78", x0: -47, x1: 4, z0: -545, z1: -493, openAt: 30 }
], campEmpirePaths72 = [
  { openAt: 5, points: [[-48, -150], [-55, -150], [-60, -137], [-69, -118]] },
  { openAt: 6, points: [[-55, -150], [-60, -160], [-66, -171]] },
  { openAt: 7, points: [[23.3, -138], [32, -134], [42, -119]] },
  { openAt: 8, points: [[32, -134], [36, -153], [42, -172]] },
  { openAt: 9, points: [[42, -172], [38, -184], [38, -201], [41.15, -203.2]] },
  { openAt: 10, points: [[38, -201], [28, -206], [18, -207], [11.15, -215.2]] },
  { openAt: 11, points: [[18, -207], [-5, -207], [-16, -207], [-22.85, -215.2]] },
  { openAt: 12, points: [[-16, -207], [-41, -207], [-57.85, -204.2], [-61, -189], [-66, -171]] },
  { openAt: 13, points: [[-61, -207], [-61, -230], [-61, -247], [-61, -259]] },
  { openAt: 14, points: [[-61, -259], [-49, -259], [-43, -263], [-35, -269], [-26, -272]] },
  { openAt: 15, points: [[-26, -272], [-15, -271], [-9, -264], [0, -259], [8, -259]] },
  { openAt: 16, points: [[8, -259], [20, -260], [26, -268], [34, -271], [42, -272]] },
  { openAt: 17, points: [[42, -272], [29, -278], [24, -290], [17, -298], [8, -302]] },
  { openAt: 18, points: [[8, -302], [-10, -302], [-18, -302], [-26, -302]] },
  { openAt: 19, points: [[-26, -302], [-37, -306], [-50, -315], [-57, -325], [-61, -334]] },
  { openAt: 20, points: [[-61, -334], [-54, -344], [-42, -352], [-26, -359]] },
  { openAt: 21, points: [[-26, -359], [-10, -356], [5, -352], [20, -352]] },
  { openAt: 22, points: [[20, -352], [29, -350], [36, -353], [42, -359]] },
  { openAt: 23, points: [[42, -359], [38, -369], [31, -378], [24, -383], [20, -390]] },
  { openAt: 24, points: [[20, -390], [5, -396], [-9, -405], [-20, -414], [-26, -420]] },
  { openAt: 25, points: [[-26, -420], [-39, -425], [-51, -434], [-61, -446]] },
  { openAt: 26, points: [[-61, -446], [-51, -455], [-39, -462], [-26, -467]] },
  { openAt: 27, points: [[-26, -467], [-10, -465], [4, -461], [20, -458]] },
  { openAt: 28, points: [[20, -458], [28, -463], [35, -469], [42, -475]] },
  { openAt: 29, points: [[42, -475], [37, -484], [29, -492], [20, -497]] },
  { openAt: 30, points: [[20, -497], [8, -503], [-5, -512], [-16, -517], [-26, -520]] }
];
function campEmpireGround72(g) {
  let count = Math.min(campEmpireVisitLimit72, g.estateEmpire70?.regions.length || 0), world = g.world, areas = world?.areas;
  if (!Array.isArray(areas) || g.empireGround72World === world && g.empireGround72Count === count) return;
  let changed = !1;
  for (let a of campEmpireFrontierAreas72) {
    let existing = areas.findIndex((p) => p.id === a.id);
    count >= a.openAt && existing < 0 ? (areas.push({ id: a.id, x0: a.x0, x1: a.x1, z0: a.z0, z1: a.z1 }), changed = !0) : count < a.openAt && existing >= 0 && (areas.splice(existing, 1), changed = !0);
  }
  if (Array.isArray(world.obstacles))
    for (let i = 4; i < campEmpireVisitLimit72; i++) {
      let site = campEmpireSites70[i];
      for (let [part, dx2, dz, r] of i >= 8 ? [["office", -4, -3, 2], ["saw", 2, -4, 3], ["works", -4, -9, 4]] : [["office", -1.9, -1, 1.5], ["saw", 1.9, -1.2, 1.8]]) {
        let index = world.obstacles.findIndex((o) => o.empireYard72 === i && o.empirePart72 === part);
        i < count && index < 0 && typeof world.addObstacle == "function" ? (world.addObstacle({ x: site.x + dx2, z: site.z + dz, r, empireYard72: i, empirePart72: part }), changed = !0) : i >= count && index >= 0 && (world.obstacles.splice(index, 1), changed = !0);
      }
    }
  changed && g.workers && (g.workers.estateNavKey = null), g.empireGround72World = world, g.empireGround72Count = count;
}
function campEmpireFrontierPaths72(g) {
  let count = g.estateEmpire70?.regions.length || 0;
  return campEmpirePaths72.filter((p) => count >= p.openAt).map((p) => p.points);
}
function campEmpireClearing72(g, x, z) {
  let count = g.estateEmpire70?.regions.length || 0;
  for (let i = 4; i < Math.min(campEmpireVisitLimit72, count); i++) {
    let point = campEmpireSites70[i];
    if (Math.abs(x - point.x) < (i >= 8 ? 10 : 5.8) && Math.abs(z - point.z) < (i >= 8 ? 14 : 5.8)) return !0;
  }
  return campForestTrailGap40(x, z, campEmpireFrontierPaths72(g)) < 1.38;
}
var campEmpireSharedGeo75 = /* @__PURE__ */ new WeakSet(), campEmpireSharedMat75 = /* @__PURE__ */ new WeakSet();
function campEmpireProtect75(node) {
  return node?.traverse?.((m) => {
    m.geometry && campEmpireSharedGeo75.add(m.geometry);
    for (let mat of Array.isArray(m.material) ? m.material : [m.material]) mat && campEmpireSharedMat75.add(mat);
  }), node;
}
function campEmpireNative75(asset, name) {
  let node = campEmpireProtect75(asset.scene).clone(!0);
  return node.name = name, node.traverse((m) => {
    m.isMesh && (m.castShadow = m.receiveShadow = !0);
  }), node;
}
function campEmpireActor75(asset, kind, parent) {
  let look = a1[kind] || a1.forester;
  campEmpireProtect75(asset.scene);
  let actor = new _n(asset, look.palette, look.height, !1, { hide: look.hide });
  return campEmpireProtect75(actor.root), parent.add(actor.root), actor.play("Idle"), parent.userData.empireActors75 ??= [], parent.userData.empireActors75.push(actor), actor;
}
function campEmpireLogPile75(parent, kind, x, z, limit = 12) {
  let root = new rt(), logs = [], material = campWoodMaterial();
  parent.add(root), root.position.set(x, 0.16, z);
  for (let n = 0; n < limit; n++) {
    let obj = new Ft(campBillet("log_" + kind), material);
    campEmpireSharedGeo75.add(obj.geometry), obj.rotation.y = Math.PI / 2, obj.scale.set(1.48, 1, 1), obj.position.set((n % 4 - 1.5) * 0.29, 0.15 + Math.floor(n / 4) * 0.26, 0), obj.castShadow = obj.receiveShadow = !0, root.add(obj), logs.push(obj);
  }
  return { root, logs };
}
function campEmpireScene70(index, r, assets, kind = "forester") {
  let site = campEmpireSites70[index], root = new EstateSceneGroup(), biome = campEmpireBiomes70[index % campEmpireBiomes70.length], industrial = index >= 8;
  root.name = "empire-native-yard-75-" + index, root.position.set(site.x, 0.06, site.z), root.userData.empireRise70 = 0;
  let place = (node, x, z, scale = 1) => (node.position.set(x, 0, z), node.scale.setScalar(scale), root.add(node), node);
  place(campEmpireProtect75(Yi("q:T_Izba", industrial ? 4.3 : 2.8, {}, null)), industrial ? -4 : -1.9, industrial ? -3 : -1), campEmpireProtect75(Js("q:T_Sawmill")?.scene);
  let machine, large = null, rotor = null;
  industrial ? (large = place(campEmpireNative75(assets.river, "RiverMill · original saw hall"), 2, -4, 0.95), large.traverse((n) => {
    let m = /^s([1-5])_/.exec(n.name);
    m && (n.visible = +m[1] != 1 && +m[1] <= Math.min(5, 2 + Math.floor(r.mill / 3))), n.name === "s2_blade" && (rotor = n);
  }), machine = place(campMillMachine(), 3, 1, 0.9)) : machine = place(campMillMachine(), 1.9, -1.2, 0.83), machine.traverse((n) => {
    n.material && [...Sd.values(), ...Ed.values()].includes(n.material) && campEmpireSharedMat75.add(n.material), n.geometry && [...campFeedGeometries.values()].includes(n.geometry) && campEmpireSharedGeo75.add(n.geometry);
  });
  let store = place(campEmpireProtect75(Yi("q:T_Warehouse2", industrial ? 4 : 2.35, {}, null)), industrial ? -5 : -2.7, industrial ? 2 : -3.6), logs = campEmpireLogPile75(root, biome.kind, industrial ? -2 : -2.8, industrial ? 3 : 1.75, 12), boards = campWharfStack43(16, industrial ? 2.3 : 1.4, 1.4, 4, 0.083);
  boards.m.position.set(industrial ? 0 : 1.1, 0.1, industrial ? 3 : 2), root.add(boards.m);
  let workers = [campEmpireActor75(assets.actor, kind, root), campEmpireActor75(assets.actor, kind, root)];
  if (r.nursery > 0) for (let i = 0; i < 6; i++) place(campEmpireProtect75(campNurseryTreeModel48(biome.kind)), -3 + i % 3 * 0.65, 3 + Math.floor(i / 3) * 0.7, 1.4);
  let factory = null, flywheel = null, bench = null;
  if (industrial && r.works75.level > 0) {
    factory = place(campEmpireNative75(assets.factory, "FurnitureWorks · original workshops"), -4, -9, 1), factory.traverse((n) => {
      let m = /^s([1-3])_/.exec(n.name);
      m && (n.visible = +m[1] <= Math.min(3, Math.ceil(r.works75.level / 2))), n.name === "s1_flywheel" && (flywheel = n);
    });
    let buff = campEmpireNative75(assets.buffet, "CedarBuffet · actual assembly product");
    buff.visible = !1;
    let desk = campEmpireNative75(assets.desk, "WritingDesk");
    desk.visible = !1;
    let chair = campEmpireNative75(assets.chair, "PaddedChair");
    chair.visible = !1;
    let worker = campEmpireActor75(assets.actor, kind, root), view = { root, workers: [worker], buffet: buff, desk, chair, time: 0, empireBench75: !0, place(parent, node, x, y, z, yaw = 0) {
      return node.position.set(x, y, z), node.rotation.y = yaw, parent.add(node), node;
    } };
    bench = new WorksAssemblyBench(view, { x: -4, z: -6 });
  }
  return root.userData.empire71 = { workers, machine, large, rotor, logs, boards, store, factory, flywheel, bench, kind: biome.kind }, root;
}
function campEmpireDispose71(node) {
  for (let actor of node?.userData?.empireActors75 || [])
    actor.mixer.stopAllAction(), actor.mixer.uncacheRoot?.(actor.model), Hl.delete(actor);
  node?.traverse?.((part) => {
    part.geometry && !campEmpireSharedGeo75.has(part.geometry) && part.geometry.dispose?.();
    for (let mat of Array.isArray(part.material) ? part.material : [part.material]) mat && !campEmpireSharedMat75.has(mat) && mat.dispose?.();
    part.customDepthMaterial?.dispose?.();
  }), node?.parent?.remove(node);
}
var campEmpireExchange74 = { x: -48, z: -150 };
function campEmpireClearRoad74(nav, a, b) {
  let c = nav.cell, dx2 = b[0] - a[0], dz = b[1] - a[1], sx2 = Math.sign(dx2), sz = Math.sign(dz), x = nav.ci(a[0]), z = nav.cj(a[1]), X = nav.ci(b[0]), Z = nav.cj(b[1]), clear = (i, j) => i >= 0 && j >= 0 && i < nav.nx && j < nav.nz && !nav.blocked[j * nav.nx + i];
  if (!clear(x, z) || !clear(X, Z)) return !1;
  let tx2 = sx2 ? (nav.x0 + (x + (sx2 > 0 ? 1 : 0)) * c - a[0]) / dx2 : 1 / 0, tz = sz ? (nav.z0 + (z + (sz > 0 ? 1 : 0)) * c - a[1]) / dz : 1 / 0, stepX = sx2 ? c / Math.abs(dx2) : 1 / 0, stepZ = sz ? c / Math.abs(dz) : 1 / 0;
  for (let k = 0; k < nav.nx + nav.nz + 3 && (x !== X || z !== Z); k++) {
    if (Math.abs(tx2 - tz) < 1e-11) {
      if (!clear(x + sx2, z) || !clear(x, z + sz)) return !1;
      x += sx2, z += sz, tx2 += stepX, tz += stepZ;
    } else tx2 < tz ? (x += sx2, tx2 += stepX) : (z += sz, tz += stepZ);
    if (!clear(x, z)) return !1;
  }
  return x === X && z === Z;
}
function campEmpireRoute74(g, cache, index, to2) {
  if (index >= campEmpireVisitLimit72 || !g.workers?.g || typeof estateWorkerNav != "function") return null;
  let origin = campEmpireSites70[index], target = to2 === "hub" ? campEmpireSites70[0] : campEmpireRailRoutes75.includes(to2) ? { x: -18.4, z: -89.95 } : campEmpireExchange74;
  if (!origin || !target) return null;
  let key = index + ":" + to2, team = g.workers, nav = estateWorkerNav(team), old = cache.get(key);
  if (old?.nav === nav && old.world === g.world) return old.route;
  let dock = (point) => {
    if (nav.free(point[0], point[1])) return point;
    let [col, row] = nav.nearestFree(nav.ci(point[0]), nav.cj(point[1])), safe = nav.center(col, row);
    return nav.free(safe[0], safe[1]) ? safe : null;
  }, start = dock([origin.x + 3.15, origin.z + 2.8]), finish = dock(to2 === "hub" ? [target.x + 3.15, target.z + 2.8] : [target.x, target.z]);
  if (!start || !finish)
    return cache.set(key, { nav, world: g.world, route: null }), null;
  let steps = nav.path(start[0], start[1], finish[0], finish[1]), clear = (points2) => points2.every((p, i) => !i || campEmpireClearRoad74(nav, points2[i - 1], p));
  if (steps?.length && !clear([start, ...steps])) {
    let previous = nav.sight;
    try {
      nav.sight = (x, z, X, Z) => campEmpireClearRoad74(nav, [x, z], [X, Z]), steps = nav.path(start[0], start[1], finish[0], finish[1]);
    } finally {
      nav.sight = previous;
    }
  }
  if (!steps?.length || !clear([start, ...steps]))
    return cache.set(key, { nav, world: g.world, route: null }), null;
  let points = [start, ...steps], lengths = [0], total = 0;
  for (let j = 1; j < points.length; j++)
    total += Math.hypot(points[j][0] - points[j - 1][0], points[j][1] - points[j - 1][1]), lengths.push(total);
  let route = { points, lengths, total };
  return cache.set(key, { nav, world: g.world, route }), route;
}
function campEmpireFreightProgress74(t, remainder = 0) {
  let duration = Math.max(1, Number.isFinite(t.duration74) ? t.duration74 : t.remaining || 1);
  return Math.max(0, Math.min(1, (duration - t.remaining + Math.min(0.999, Math.max(0, remainder))) / duration));
}
function campEmpireFreightPoint74(route, t, remainder = 0) {
  if (!route || route.points.length < 2) return null;
  let traveled = route.total * campEmpireFreightProgress74(t, remainder), segment = 1;
  for (; segment < route.lengths.length - 1 && route.lengths[segment] < traveled; ) segment++;
  let a = route.points[segment - 1], b = route.points[segment], begin = route.lengths[segment - 1], distance = route.lengths[segment] - begin, f = distance > 0 ? Math.max(0, Math.min(1, (traveled - begin) / distance)) : 0;
  return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, rot: Math.atan2(b[0] - a[0], b[1] - a[1]), traveled };
}
function campEmpireConvoy74(index, kind, assets, heroKind) {
  let original = campForestCart40(!1, !0), cart = original.root;
  cart.name = "empire-forma-haulage-75-" + index;
  for (let part of cart.children) part.name.startsWith("Forma · ") && campEmpireProtect75(part);
  for (let row of original.rows)
    row.visible = !1;
  let logs = campEmpireLogPile75(cart, kind, 0, 0, 12);
  logs.root.position.y = 0.57, logs.root.scale.set(0.73, 0.73, 0.77);
  let boards = campWharfStack43(12, 0.81, 1.25, 4, 0.072);
  boards.m.position.y = 0.45, cart.add(boards.m);
  let furniture = campEmpireNative75(assets.buffet, "Original furniture cargo");
  furniture.scale.setScalar(0.42), furniture.position.set(0, 0.45, 0), cart.add(furniture);
  let actor = campEmpireActor75(assets.actor, heroKind, cart);
  return actor.root.position.set(0, 0, 1.05), actor.body.rotation.y = 0, cart.userData.empireFreight74 = { wheels: original.wheels, logs: logs.logs, boards, porter: actor, furniture }, cart;
}
var CampEmpireView70 = class {
  constructor(stage, g) {
    this.stage = stage, this.g = g, this.models = [], this.signatures = [], this.clock = 0, this.carts74 = /* @__PURE__ */ new Map(), this.paths74 = /* @__PURE__ */ new Map(), this.assets75 = null, this.loading75 = !1, this.retry75 = 0;
  }
  load75() {
    if (this.loading75 || this.assets75 || this.clock < this.retry75) return;
    this.loading75 = !0;
    let look = a1[this.g.heroKind] || a1.forester;
    Promise.all([Xe("q:RiverMill"), Xe("q:FurnitureWorks"), Xe("q:CedarBuffet"), Xe("q:WritingDesk"), Xe("q:PaddedChair"), Xe(look.key), qd(["q:T_Izba", "q:T_Sawmill", "q:T_Warehouse2"])]).then(([river, factory, buffet, desk, chair, actor]) => {
      this.assets75 = { river, factory, buffet, desk, chair, actor };
    }).catch((err) => {
      this.retry75 = this.clock + 8, console.warn("Empire original models", err);
    }).finally(() => this.loading75 = !1);
  }
  update(dt = 1 / 60, play = null) {
    let s = this.g.estateEmpire70, h = this.g.world.hero;
    if (!s?.regions.length) {
      this.models.forEach(campEmpireDispose71), this.models = [], this.signatures = [];
      for (let c of this.carts74.values()) campEmpireDispose71(c.mesh);
      this.carts74.clear(), this.paths74.clear();
      return;
    }
    for (let i = s.regions.length; i < this.models.length; i++)
      this.models[i] && (campEmpireDispose71(this.models[i]), this.models[i] = null, this.signatures[i] = null);
    let elapsed = Math.max(0, Math.min(0.1, Number.isFinite(dt) ? dt : 0));
    this.clock += elapsed;
    let inForest = h.z < -81 && h.z > -535;
    if (inForest && !this.assets75 && this.load75(), !this.assets75) return;
    let candidates = inForest ? campEmpireSites70.slice(0, Math.min(campEmpireVisitLimit72, s.regions.length)).map((site, i) => ({ i, d: Math.hypot(site.x - h.x, site.z - h.z) })).filter((v) => v.d < (v.i < 4 ? 59 : 35.5)).sort((a, b) => a.d - b.d).slice(0, 4) : [], visibleSites72 = new Set(candidates.map((v) => v.i));
    for (let i = 0; i < Math.min(campEmpireVisitLimit72, s.regions.length); i++) {
      let r = s.regions[i], site = campEmpireSites70[i], show = visibleSites72.has(i), prior = this.models[i];
      if (!show) {
        if (prior) {
          prior.visible = !1;
          let distance = Math.hypot(site.x - h.x, site.z - h.z), linger = i < 4 ? 72 : 48;
          (!inForest || distance > linger) && (campEmpireDispose71(prior), this.models[i] = null, this.signatures[i] = null);
        }
        continue;
      }
      let sig = [i >= 8 ? Math.min(5, 2 + Math.floor(r.mill / 3)) : 0, Math.min(3, Math.ceil(r.works75.level / 2)), r.nursery > 0].join("/");
      if (!prior || this.signatures[i] !== sig) {
        let model2 = campEmpireScene70(i, r, this.assets75, this.g.heroKind);
        prior && campEmpireDispose71(prior), model2.scale.y = 0.035, this.stage.scene.add(model2), this.models[i] = model2, this.signatures[i] = sig;
      }
      let model = this.models[i], v = model.userData.empire71;
      model.visible = !0;
      let t = Math.min(1, (model.userData.empireRise70 || 0) + elapsed * 0.72);
      model.userData.empireRise70 = t, model.scale.y = Math.max(0.035, t * t * (3 - 2 * t));
      let active = campEmpireStock73(r, "logs", i) > 0 || r.logFrac > 0 || campEmpireStock73(r, "boards", i) > 0, canSaw = campEmpireStock73(r, "logs", i) >= 2 && campEmpireStock73(r, "boards", i) < campEmpireCapacity70(r), quiet = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, phase = canSaw ? Math.max(1e-3, Math.min(0.999, r.sawFrac + s.remainder * campEmpireMillRate70(r.mill) * campEmpireBoost72(s) * (r.focus === "milling" ? 1.65 : r.focus === "logging" ? 0.75 : 1))) : 0, logKind = i === 0 && r.imports73 && campEmpireKinds73.find((k) => r.imports73.logs[k] >= 2) || v.kind, m = v.machine.userData.workshop;
      campMillPose75(m, quiet ? 0 : elapsed, phase, "log_" + logKind, canSaw, play), m.log.geometry && campEmpireSharedGeo75.add(m.log.geometry), m.plank.material && campEmpireSharedMat75.add(m.plank.material), v.rotor && !quiet && (v.rotor.rotation.z += elapsed * (canSaw ? 10.5 : 0));
      for (let j = 0; j < v.workers.length; j++) {
        let worker = v.workers[j];
        worker.root.visible = j < Math.min(2, r.crew) && active, worker.root.visible && (worker.root.position.set(j ? 1.3 : -2.1, 0, j ? 1.1 : 2.4), worker.body.rotation.y = j ? -0.6 : 1.4, j && canSaw && !quiet && this.clock >= (worker.empireGesture75 || 0) ? (worker.once("PickUp", "Idle"), worker.empireGesture75 = this.clock + 2.7) : !canSaw && worker.cur !== "Idle" && worker.play("Idle"), quiet || worker.mixer.update(elapsed));
      }
      v.logs.logs.forEach((m3, j) => m3.visible = j < campEmpireStock73(r, "logs", i));
      let stock = [];
      for (let k of campEmpireKinds73) {
        let n = Math.min(16 - stock.length, (i === 0 && r.imports73?.boards[k] || 0) + (k === v.kind ? r.boards : 0));
        for (let j = 0; j < n; j++) stock.push("plank_" + k);
      }
      v.boards.set(stock), v.flywheel && !quiet && (v.flywheel.rotation.z += elapsed * (r.works75.job ? 3.8 : 0)), v.bench && (v.bench.view.time = this.clock, v.bench.update({ stage: 1, job: r.works75.job ? "buffet" : "", empireProgress75: r.works75.job ? Math.max(0, 1 - (r.works75.remaining - s.remainder) / campEmpireWorksSeconds75(r.works75.level)) : 1, sampleBuffet: campEmpireWorksCount75(r) > 0 }, elapsed));
    }
    let cached = this.models.reduce((n, m) => n + (m ? 1 : 0), 0), excess = Math.max(0, cached - campEmpireModelCache72);
    if (excess) {
      let farthest = [];
      for (let i = 0; i < this.models.length; i++) if (this.models[i] && !visibleSites72.has(i)) {
        let site = campEmpireSites70[i];
        farthest.push({ i, d: Math.hypot(site.x - h.x, site.z - h.z) });
      }
      farthest.sort((a, b) => b.d - a.d);
      for (let { i } of farthest.slice(0, excess))
        campEmpireDispose71(this.models[i]), this.models[i] = null, this.signatures[i] = null;
    }
    inForest || this.models.forEach((m) => {
      m && (m.visible = !1);
    }), this.drawFreight74(inForest, s, h);
  }
  drawFreight74(inForest, s, h) {
    let candidates = [], newPaths = 0;
    if (inForest) for (let i = 0; i < Math.min(campEmpireVisitLimit72, s.regions.length); i++) {
      let t = s.regions[i].transit;
      if (!t || !(t.logs + t.boards + (t.furniture || 0))) continue;
      let prior = this.paths74.get(i + ":" + t.to), team = this.g.workers;
      if ((!prior || prior.world !== this.g.world || prior.nav !== team?.nav || !team?.estateNavKey) && newPaths++ >= 1) continue;
      let route = campEmpireRoute74(this.g, this.paths74, i, t.to);
      if (!route) continue;
      let pos = campEmpireFreightPoint74(route, t, s.remainder);
      if (!pos) continue;
      let dist = Math.hypot(h.x - pos.x, h.z - pos.z);
      dist > 39 || candidates.push({ i, t, pos, dist });
    }
    candidates.sort((a, b) => a.dist - b.dist);
    let wanted = new Set(candidates.slice(0, 3).map((c) => c.i));
    for (let [i, entry] of this.carts74) {
      let booked = s.regions[i]?.transit;
      !booked || !(booked.logs + booked.boards + (booked.furniture || 0)) || !inForest ? !booked || !(booked.logs + booked.boards + (booked.furniture || 0)) ? (campEmpireDispose71(entry.mesh), this.carts74.delete(i)) : entry.mesh.visible = !1 : wanted.has(i) || (entry.mesh.visible = !1);
    }
    for (let { i, t, pos } of candidates.slice(0, 3)) {
      let kind = campEmpireKinds73.includes(t.kind) ? t.kind : "pine", entry = this.carts74.get(i);
      if (!entry || entry.kind !== kind) {
        entry && campEmpireDispose71(entry.mesh);
        let mesh2 = campEmpireConvoy74(i, kind, this.assets75, this.g.heroKind);
        this.stage.scene.add(mesh2), entry = { mesh: mesh2, kind }, this.carts74.set(i, entry);
      }
      let mesh = entry.mesh, parts = mesh.userData.empireFreight74, unloading = t.remaining <= 0;
      mesh.visible = !0, mesh.position.set(pos.x, 0.02, pos.z), mesh.rotation.y = pos.rot;
      for (let wheel of parts.wheels) wheel.rotation.x = pos.traveled / (0.414 * 0.73);
      for (let j = 0; j < parts.logs.length; j++) parts.logs[j].visible = t.logs > j;
      parts.boards.set(Array(Math.min(12, t.boards)).fill("plank_" + kind)), parts.boards.m.position.y = t.logs ? 0.98 : 0.45, parts.furniture.visible = (t.furniture || 0) > 0, parts.porter.root.position.z = unloading ? 0.96 : 1.05, parts.porter.play(unloading ? "Idle" : "Walk"), parts.porter.mixer.update(Math.min(0.1, Math.max(0, this.clock - (entry.last75 ?? this.clock)))), entry.last75 = this.clock;
    }
  }
};
function campEmpireRailDraw75(view, g, move, dist) {
  let d = g.forestLine38.empireRail75;
  if (!d || !g.forestLine38.rail) return;
  let extra = campEmpireRailExtra75(d);
  if (!extra && !view.empireRailArt75) return;
  let a = view.empireRailArt75 ??= { cars: [], pending: !1, models: null, retry: 0 };
  if (!a.models && !a.pending && g.time >= a.retry && (a.pending = !0, Promise.all([Xe("q:LogWagon"), Xe("q:CedarBuffet")]).then(([wagon, buffet]) => {
    a.models = { wagon, buffet };
  }).catch((err) => {
    a.retry = g.time + 10, console.warn("Empire rail models", err);
  }).finally(() => a.pending = !1)), !a.models) return;
  let makeFurniture = (root) => {
    let items = [];
    for (let i = 0; i < 4; i++) {
      let m = campEmpireNative75(a.models.buffet, "Furniture freight · original cabinet");
      m.scale.setScalar(0.4), m.position.set((i % 2 - 0.5) * 0.51, 0.6, (Math.floor(i / 2) - 0.5) * 0.92), m.visible = !1, root.add(m), items.push(m);
    }
    return items;
  }, showFurniture = (items, cargo) => {
    let count = cargo.filter((t) => t.type === "furniture").length;
    items.forEach((m, i) => m.visible = i < count);
  }, tail = view.innCoach44 ? (view.wharfCar43 ? view.benchVan41 ? -10.49 : view.marketCar40 ? -8.13 : -5.8 : view.benchVan41 ? -8.14 : view.marketCar40 ? -5.8 : -3.6) - 2.32 : view.wharfCar43 ? view.benchVan41 ? -10.49 : view.marketCar40 ? -8.13 : -5.8 : view.benchVan41 ? -8.14 : view.marketCar40 ? -5.8 : -3.6;
  for (let i = 0; i < extra; i++) {
    let car = a.cars[i];
    if (!car) {
      let root = new rt(), model = campEmpireNative75(a.models.wagon, "Cedar railway · original LogWagon");
      model.scale.setScalar(0.73), root.add(model);
      let gear = cedarArticulate(model, "wagon"), logs2 = new CampCraneStock49(root, "Industrial timber manifest"), boards2 = new CampPlankStack50(root, "Industrial planks manifest", 4, 0.231);
      logs2.root.position.y = 0.55, car = a.cars[i] = { root, wheels: [], gear, logs: logs2, boards: boards2, furniture: makeFurniture(root) };
    }
    car.root.parent !== view.vehicle && view.vehicle.add(car.root), car.root.visible = !0, move(car, tail - 2.38 * (i + 1)), cedarTurn(car.gear, dist / 0.73);
    let cargo = d.wagon.filter((t) => t.car75 === i + 1), logs = cargo.filter((t) => t.type === "logs").map((t) => "log_" + t.kind), boards = cargo.filter((t) => t.type === "boards").map((t) => "plank_" + t.kind);
    car.logs.set(logs), car.boards.set(boards, logs.length, !0), showFurniture(car.furniture, cargo);
  }
  for (let i = extra; i < a.cars.length; i++) a.cars[i].root.visible = !1;
}
function campEmpireNum70(n) {
  return Math.floor(n).toLocaleString(qa() === "ru" ? "ru-RU" : "en-US");
}
function campEmpireCompactNum70(n) {
  let value = Math.floor(Math.max(0, Number(n) || 0)), ru2 = qa() === "ru";
  if (value < 1e4) return campEmpireNum70(value);
  let units = ru2 ? [[1e12, " трлн"], [1e9, " млрд"], [1e6, " млн"], [1e3, " тыс."]] : [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]], unit = units.find(([size]) => value >= size), scaled = value / unit[0];
  return scaled.toLocaleString(ru2 ? "ru-RU" : "en-US", { maximumFractionDigits: scaled < 10 ? 1 : 0 }) + unit[1];
}
function campEmpireBadge70(icon, label, value, spoken = value) {
  let text = String(value), full = String(spoken);
  return '<span class="ei70-badge" title="' + label + " " + full + '" aria-label="' + label + " " + full + '">' + campEstateIcon46(icon) + "<b>" + text + "</b></span>";
}
function campEmpireProgressCopy70(icon, label, done, total) {
  let full = campEmpireNum70(done) + " / " + campEmpireNum70(total), value = campEmpireCompactNum70(done) + " / " + campEmpireCompactNum70(total);
  return '<span class="ei70-progress-copy" title="' + label + " " + full + '" aria-label="' + label + " " + full + '">' + campEstateIcon46(icon) + "<b>" + value + "</b></span>";
}
function campEmpireLastPage70(count) {
  return Math.max(0, Math.ceil(Math.max(0, count) / 4) - 1);
}
function campEmpireVisibleSelection70(selected, count, page) {
  if (!count) return 0;
  let first = Math.max(0, Math.floor(page)) * 4, end = Math.min(count, first + 4);
  return selected >= first && selected < end ? selected : first;
}
var CampEmpireDesk70 = class {
  constructor(g, hud, save) {
    this.g = g, this.hud = hud, this.save = save, this.page = 0, this.selected = 0, this.pulse = 0, this.openFold = "";
  }
  open() {
    let w = estateWords, body = `<section class="ei70"><div class="ei70-hero"><div class="ei70-land ei75-preview" aria-hidden="true"></div><div class="ei70-head"><b data-ei="rank"></b><div class="ei70-summary" data-ei="totals" role="group" aria-label="${w("Показатели империи", "Empire totals")}"></div><div class="ei70-summary ei70-rail-summary" data-ei="rail75" role="group" aria-label="${w("Показатели железной дороги", "Railway totals")}"></div><button type="button" data-ei-act="rail-upgrade75" class="ei70-visit ei70-rail-action"></button></div></div><div class="ei70-contract"><div class="ei70-ctop"><b data-ei="contract"></b><button type="button" data-ei-act="claim"></button></div><div class="ei70-meters"><div class="ei70-meter"><span data-ei="log-label" class="ei70-progress-label"></span><progress data-ei="log-meter" max="100" value="0" aria-label="${w("Поставка брёвен", "Log delivery")}"></progress></div><div class="ei70-meter"><span data-ei="plank-label" class="ei70-progress-label"></span><progress data-ei="plank-meter" max="100" value="0" aria-label="${w("Поставка досок", "Plank delivery")}"></progress></div></div></div><div class="ei70-outposts"><div class="ei70-nav"><b data-ei="map-label"></b><div><button type="button" data-ei-act="prev" aria-label="Previous territories">‹</button><button type="button" data-ei-act="next" aria-label="Next territories">›</button></div></div><div class="ei70-map" data-ei="map"></div><small class="ei70-milestone" data-ei="milestone"></small><button class="ei70-new" type="button" data-ei-act="build"></button><small class="ei70-notice" data-ei="notice"></small></div><div class="ei70-detail" data-ei="detail"></div></section>`;
    this.wrap = this.hud.mountSheet("empire70", campEstateIcon46("log"), w("Лесная империя", "Timber Empire"), body, "ei70-sheet"), this.wrap.querySelector('[data-ei-act="prev"]').setAttribute("aria-label", w("Предыдущие районы", "Previous territories")), this.wrap.querySelector('[data-ei-act="next"]').setAttribute("aria-label", w("Следующие районы", "Next territories"));
    let preview = this.wrap.querySelector(".ei75-preview");
    preview && (preview.style.backgroundImage = campJournalArtUrl("estate-rail")), this.wrap.addEventListener("click", (event) => {
      let btn = event.target.closest("button");
      if (!btn || btn.disabled) return;
      let id2 = btn.dataset.eiAct;
      if (btn.dataset.eiRegion !== void 0) {
        this.selected = +btn.dataset.eiRegion, this.openFold = "", this.paint(!0);
        return;
      }
      ["route", "cargo", "focus"].includes(id2) ? this.openFold = id2 : id2 === "upgrade" && (this.openFold = "upgrades");
      let s = this.g.estateEmpire70;
      if (id2 === "visit") {
        if (this.selected < campEmpireVisitLimit72 && this.g.estateEmpire70?.regions[this.selected] && this.hud.empireWalk71?.(this.selected))
          return;
        this.notice = w("Маршрут пока закрыт. Приезжайте в Дальний бор северным поездом.", "Route unavailable. Take the northern train to Far Forest."), this.paint(!0);
        return;
      }
      if (id2 === "prev") {
        this.page = Math.max(0, this.page - 1), this.paint(!0);
        return;
      }
      if (id2 === "next") {
        this.page = Math.min(campEmpireLastPage70(s.regions.length), this.page + 1), this.paint(!0);
        return;
      }
      let changed = !1;
      id2 === "build" ? (changed = campEmpireBuild70(this.g), changed && (this.selected = s.regions.length - 1, this.page = Math.floor(this.selected / 4))) : id2 === "claim" ? changed = campEmpireClaim70(this.g) : id2 === "rail-upgrade75" ? changed = campEmpireRailUpgrade75(this.g) : id2 === "upgrade" ? changed = campEmpireUpgrade70(this.g, this.selected, btn.dataset.eiKind) : (id2 === "route" || id2 === "cargo" || id2 === "focus") && (changed = campEmpireConfigure70(this.g, this.selected, id2, btn.dataset.eiValue)), changed ? (this.notice = "", pt.play("upgrade_bought"), this.save(), this.paint(!0)) : (this.notice = w("Не хватает монет, досок или выполненных договоров.", "Not enough coins, boards or completed contracts."), this.paint(!0));
    }), this.paint(!0);
  }
  tick(now) {
    this.wrap?.isConnected && now >= this.pulse && (this.pulse = now + 350, this.paint(!1));
  }
  paint(force = !1) {
    if (!this.wrap?.isConnected) return;
    let s = this.g.estateEmpire70 || (this.g.estateEmpire70 = campEmpireNew70()), w = estateWords, $ = (key) => this.wrap.querySelector('[data-ei="' + key + '"]'), text = (key, value) => {
      let el2 = $(key);
      el2 && el2.textContent !== value && (el2.textContent = value);
    }, html = (key, value) => {
      let el2 = $(key);
      el2 && el2.innerHTML !== value && (el2.innerHTML = value);
    };
    text("rank", w("Лесная империя ·", "Timber empire ·") + " " + w("уровень ", "level ") + (1 + Math.floor(s.completed / 3))), html("totals", [
      campEmpireBadge70("home", w("Участки", "Territories"), campEmpireCompactNum70(s.regions.length), campEmpireNum70(s.regions.length)),
      campEmpireBadge70("log", w("Срублено брёвен", "Logs cut"), campEmpireCompactNum70(s.cut), campEmpireNum70(s.cut)),
      campEmpireBadge70("plank", w("Распилено досок", "Planks sawn"), campEmpireCompactNum70(s.sawn), campEmpireNum70(s.sawn)),
      campEmpireBadge70("train", w("Внутренние рейсы", "Internal freight"), campEmpireCompactNum70(s.relayed), campEmpireNum70(s.relayed))
    ].join("")), text("milestone", campEmpireMilestoneText72(s));
    let rail75 = campEmpireRail75(this.g), quote75 = campEmpireRailQuote75(this.g), railSlots = 12 + 12 * campEmpireRailExtra75(rail75), stationCapacity = campEmpireRailCapacity75(rail75);
    html("rail75", [
      campEmpireBadge70("store", w("На станции", "At station"), stationCapacity ? campEmpireCompactNum70(rail75.platform.length) + "/" + campEmpireCompactNum70(stationCapacity) : "0/0", campEmpireNum70(rail75.platform.length) + "/" + campEmpireNum70(stationCapacity)),
      campEmpireBadge70("train", w("В составе", "On train"), campEmpireCompactNum70(campEmpireRailUsed75(rail75)) + "/" + campEmpireCompactNum70(railSlots), campEmpireNum70(campEmpireRailUsed75(rail75)) + "/" + campEmpireNum70(railSlots)),
      campEmpireBadge70("kit", w("Мебели продано", "Furniture sold"), campEmpireCompactNum70(s.furnitureSold75), campEmpireNum70(s.furnitureSold75)),
      campEmpireRailExtra75(rail75) ? "" : '<small class="ei70-railnote">' + campEstateIcon46("kit") + w("Фабрика ждёт вагон 2-го уровня", "Furniture needs rail level 2") + "</small>"
    ].join(""));
    let railBtn = this.wrap.querySelector('[data-ei-act="rail-upgrade75"]');
    if (railBtn) {
      let label = quote75 ? w("Улучшить ж/д", "Upgrade railhead") : w("Ж/д максимум", "Railhead maxed");
      railBtn.innerHTML = campEstateIcon46("train") + "<span>" + label + (quote75 ? "<small>" + campEstateIcon46("coin") + campEmpireCompactNum70(quote75.coins) + campEstateIcon46("plank") + campEmpireCompactNum70(quote75.boards) + "</small>" : "") + "</span>", railBtn.setAttribute("aria-label", quote75 ? w("Улучшить склад и поезд · ", "Upgrade rail yard and train · ") + campEmpireNum70(quote75.coins) + w(" монет и ", " coins and ") + campEmpireNum70(quote75.boards) + w(" досок", " planks") : label), railBtn.disabled = !quote75 || this.g.coins < quote75.coins || campEmpireFreeBoards70(s) < quote75.boards;
    }
    let c = s.contract, ready = campEmpireContractReady70(s);
    text("contract", w("Договор №", "Contract #") + (c.id + 1) + " · " + w("репутация ", "reputation ") + campEmpireCompactNum70(s.reputation)), html("log-label", campEmpireProgressCopy70("log", w("Брёвна", "Logs"), c.logs, c.needLogs)), html("plank-label", campEmpireProgressCopy70("plank", w("Доски", "Planks"), c.boards, c.needBoards));
    for (let [key, value, max] of [["log-meter", c.logs, c.needLogs], ["plank-meter", c.boards, c.needBoards]])
      $(key).max = Math.max(1, max), $(key).value = max ? value : 1;
    let claim = this.wrap.querySelector('[data-ei-act="claim"]');
    claim.textContent = ready ? w("Получить награду", "Collect reward") : w("Выполните поставки", "Complete shipments"), claim.disabled = !ready;
    let count = s.regions.length, maxPage = campEmpireLastPage70(count), page = Math.max(0, Math.min(this.page, maxPage));
    this.page = page, this.selected = campEmpireVisibleSelection70(this.selected, count, page), this.wrap.querySelector('[data-ei-act="prev"]').disabled = page === 0, this.wrap.querySelector('[data-ei-act="next"]').disabled = page === maxPage, text("map-label", w("Лесные районы", "Woodland districts") + "  ·  " + (page + 1) + "/" + (maxPage + 1));
    let map = $("map"), sig = [qa(), page, this.selected, count, ...s.regions.slice(page * 4, page * 4 + 4).map((r3) => r3.id + "/" + r3.crew + "/" + r3.mill + "/" + r3.freight + "/" + r3.focus + "/" + r3.works75.level)].join("|");
    if (force || map.dataset.signature !== sig) {
      map.dataset.signature = sig, map.replaceChildren();
      for (let i = page * 4; i < Math.min(count, (page + 1) * 4); i++) {
        let r3 = s.regions[i], biome = campEmpireBiomes70[i % campEmpireBiomes70.length], btn = document.createElement("button");
        btn.type = "button", btn.className = "ei70-site", btn.dataset.eiRegion = String(i), btn.setAttribute("aria-pressed", String(i === this.selected)), btn.style.setProperty("--forest", biome.color);
        let name = campEmpireName70(i);
        btn.setAttribute("aria-label", name + " · " + w("Лесники ", "Crew ") + r3.crew + " · " + w("Пилорама ", "Sawmill ") + r3.mill), btn.innerHTML = '<i class="ei70-siteart ei75-preview" aria-hidden="true"></i><b>' + name + '</b><small class="ei70-site-stats"><span title="' + w("Лесники", "Crew") + '">' + campEstateIcon46("log") + "<b>" + r3.crew + '</b></span><span title="' + w("Пилорама", "Sawmill") + '">' + campEstateIcon46("saw") + "<b>" + r3.mill + "</b></span></small>", btn.querySelector(".ei75-preview").style.backgroundImage = campJournalArtUrl(r3.works75.level ? "estate-works" : i >= 8 ? "estate-mill" : i % 3 === 0 ? "forest-panorama" : "estate-mill"), map.appendChild(btn);
      }
    }
    let q = campEmpireSiteQuote70(s), add = this.wrap.querySelector('[data-ei-act="build"]'), afford = this.g.coins >= q.coins && campEmpireFreeBoards70(s) >= q.boards && s.completed >= q.contracts;
    if (add.disabled = count >= campEmpireMax70 || !campEmpireOpen70(this.g) || !afford, count >= campEmpireMax70)
      add.innerHTML = campEstateIcon46("home") + "<span>" + w("Лимит участков", "Territory limit") + "</span>", add.setAttribute("aria-label", w("Достигнут предел участков", "Territory limit reached"));
    else {
      let label = w("Новый лес", "New forest"), boards = q.boards ? campEstateIcon46("plank") + "<b>" + campEmpireCompactNum70(q.boards) + "</b>" : "";
      add.innerHTML = '<span class="ei70-newtitle">' + campEstateIcon46("home") + "<b>" + label + '</b></span><span class="ei70-newcost">' + campEstateIcon46("coin") + "<b>" + campEmpireCompactNum70(q.coins) + "</b>" + boards + "</span>", add.setAttribute("aria-label", label + " · " + campEmpireNum70(q.coins) + " " + w("монет", "coins") + (q.boards ? " · " + campEmpireNum70(q.boards) + " " + w("досок", "planks") : ""));
    }
    let defaultNotice = s.completed < q.contracts ? w("Ещё договоров до лицензии: ", "More contracts for permit: ") + campEmpireNum70(q.contracts - s.completed) : campEmpireOpen70(this.g) ? afford ? w("Новый участок готов", "New territory ready") : w("Накопите монеты и доски", "Save coins and planks") : w("Откройте северную линию и Дальний бор", "Open the northern railway and Far Forest");
    text("notice", this.notice || s.notice || defaultNotice);
    let detail = $("detail"), r = s.regions[this.selected];
    if (!r) {
      detail.innerHTML = '<p class="ei70-empty">' + w("Откройте первый участок. Он начнёт рубить и пилить древесину, а товар отправится по выбранному маршруту.", "Open the first territory. Crews will cut trees, saw logs and ship goods along your chosen route.") + "</p>";
      return;
    }
    let detailSig = qa() + "|" + this.selected + "|" + r.crew + "|" + r.mill + "|" + r.freight + "|" + r.depot + "|" + r.nursery + "|" + r.route + "|" + r.cargo + "|" + r.focus + "|" + r.works75.level;
    if (force || detail.dataset.signature !== detailSig) {
      detail.dataset.signature = detailSig;
      let modes = [
        { key: "route", value: "market", icon: "kiosk", short: w("Рынок", "Market"), label: w("Продать груз на рынке", "Sell cargo at market") },
        { key: "route", value: "camp", icon: "home", short: w("Лагерь", "Camp"), label: w("Отправить груз в лагерь", "Send cargo to camp") },
        { key: "route", value: "railcamp", icon: "train", short: w("Поезд → лагерь", "Train → camp"), label: w("Поездом в лагерь", "Send cargo to camp by train") },
        { key: "route", value: "railmarket", icon: "train", short: w("Поезд → рынок", "Train → market"), label: w("Поездом на рынок", "Send cargo to market by train") },
        { key: "route", value: "reserve", icon: "store", short: w("Склад", "Store"), label: w("Оставить товар на складе", "Store the goods") },
        { key: "route", value: "hub", icon: "home", short: w("База", "Hub"), label: w("Перевезти в центральную базу", "Send cargo to the central hub") },
        { key: "cargo", value: "boards", icon: "plank", short: w("Доски", "Boards"), label: w("Везти доски", "Ship planks") },
        { key: "cargo", value: "logs", icon: "log", short: w("Брёвна", "Logs"), label: w("Везти брёвна", "Ship logs") },
        { key: "cargo", value: "mixed", icon: ["log", "plank"], short: w("Вместе", "Mixed"), label: w("Везти брёвна и доски", "Ship logs and planks") },
        ...r.works75.level && r.route === "railmarket" ? [{ key: "cargo", value: "furniture", icon: "kit", short: w("Мебель", "Furniture"), label: w("Везти мебель", "Ship furniture") }] : [],
        { key: "focus", value: "balanced", icon: "cart", short: w("Баланс", "Balanced"), label: w("Равномерная работа лесорубов и пилорамы", "Balance logging and milling") },
        { key: "focus", value: "logging", icon: "log", short: w("Рубка", "Logging"), label: w("Усилить рубку", "Prioritize logging") },
        { key: "focus", value: "milling", icon: "saw", short: w("Пилорама", "Milling"), label: w("Усилить распил", "Prioritize milling") }
      ], icon = (art) => Array.isArray(art) ? art.map(campEstateIcon46).join("") : campEstateIcon46(art), folds = [["route", "train", w("Маршрут", "Route")], ["cargo", "cart", w("Груз", "Cargo")], ["focus", "saw", w("Работа", "Work")]].map(([key, art, title]) => {
        let selected = modes.find((m) => m.key === key && m.value === r[key]), open = this.openFold === key ? " open" : "", buttons = modes.filter((m) => m.key === key && (m.value !== "hub" || this.selected > 0)).map((m) => '<button type="button" data-ei-act="' + key + '" data-ei-value="' + m.value + '" title="' + m.label + '" aria-label="' + m.label + '">' + icon(m.icon) + "<span>" + m.short + "</span></button>").join("");
        return '<details class="ei70-fold" data-ei-fold="' + key + '"' + open + "><summary>" + campEstateIcon46(art) + "<span>" + title + "</span><small>" + selected.short + '</small><b aria-hidden="true">⌄</b></summary><div>' + buttons + "</div></details>";
      }).join(""), upIcons = { crew: "log", mill: "saw", freight: "cart", depot: "store", nursery: "nursery48", works75: "kit" }, actions = Object.entries({ ...campEmpireUpNames70, ...this.selected >= 8 ? { works75: ["Мебельная фабрика", "Furniture works"] } : {} }).map(([kind, titles]) => {
        let q3 = campEmpireUpgradeQuote70(r, kind);
        return '<button type="button" class="ei70-up" data-ei-act="upgrade" data-ei-kind="' + kind + '" aria-label="' + w(...titles) + '"><span class="ei70-up-icon">' + campEstateIcon46(upIcons[kind] || "home") + "</span><span>" + w(...titles) + '<small data-ei-cost="' + kind + '"></small></span><b aria-hidden="true">+</b></button>';
      }).join(""), upgrades = '<details class="ei70-fold ei70-up-fold" data-ei-fold="upgrades"' + (this.openFold === "upgrades" ? " open" : "") + "><summary>" + campEstateIcon46("saw") + "<span>" + w("Улучшения", "Upgrades") + "</span><small>" + w("Уровни и новые постройки", "Levels and buildings") + '</small><b aria-hidden="true">⌄</b></summary><div class="ei70-upgrades">' + actions + "</div></details>", stock = (art, title, key) => '<div title="' + title + '"><label>' + campEstateIcon46(art) + "<span>" + title + '</span></label><strong data-ei-region="' + key + '"></strong></div>';
      detail.innerHTML = "<header><b>" + campEmpireName70(this.selected) + "</b>" + (this.selected < campEmpireVisitLimit72 ? '<button class="ei70-visit" data-ei-act="visit" type="button">' + campEstateIcon46("home") + "<span>" + w("Путь к участку", "Walk to district") + "</span></button>" : "") + '</header><div class="ei70-stocks">' + stock("log", w("Брёвна", "Logs"), "logs") + stock("plank", w("Доски", "Boards"), "boards") + stock("train", w("В пути", "In transit"), "transit") + "</div>" + folds + upgrades + '<small class="ei70-health" data-ei-region="health"></small>';
    }
    for (let [name, value] of [["logs", campEmpireStock73(r, "logs", this.selected)], ["boards", campEmpireStock73(r, "boards", this.selected)], ["transit", r.transit ? r.transit.boards + r.transit.logs + (r.transit.furniture || 0) : 0]]) {
      let el2 = detail.querySelector('[data-ei-region="' + name + '"]');
      if (el2) {
        let status = name === "transit" && r.transit ? r.transit.remaining > 0 ? " · " + Math.ceil(r.transit.remaining) + w(" с", " s") : r.transit.unload74 > 0 ? w(" · разгрузка", " · unloading") : w(" · склад", " · yard") : "", next = campEmpireCompactNum70(value) + status;
        el2.textContent !== next && (el2.textContent = next);
      }
    }
    let transitProgress = detail.querySelector('[data-ei-region="freight-progress"]');
    transitProgress && (transitProgress.value = r.transit ? Math.round(campEmpireFreightProgress74(r.transit, s.remainder) * 100) : 0, transitProgress.hidden = !r.transit, transitProgress.setAttribute("aria-label", w("Путь груза", "Freight journey")));
    let health = detail.querySelector('[data-ei-region="health"]');
    health.textContent = w("Лесовосстановление", "Forest recovery") + " · " + Math.round(r.health * 100) + "%  ·  " + w("Вместимость", "Capacity") + " " + campEmpireNum70(campEmpireCapacity70(r)) + (r.works75.level ? " · " + w("Мебель", "Furniture") + " " + campEmpireWorksCount75(r) + "/" + 12 * r.works75.level + (r.works75.job ? " · " + Math.ceil(r.works75.remaining) + w(" с", " s") : "") : "") + (this.selected === 0 && r.imports73 ? " · " + w("Привезено: ", "Imported: ") + campEmpireNum70(campEmpireImported73(r, "logs")) + w(" бр. / ", " logs / ") + campEmpireNum70(campEmpireImported73(r, "boards")) + w(" дос.", " planks") : ""), detail.querySelectorAll('button[data-ei-act="route"],button[data-ei-act="cargo"],button[data-ei-act="focus"]').forEach((btn) => {
      btn.setAttribute("aria-pressed", String(r[btn.dataset.eiAct] === btn.dataset.eiValue));
    });
    for (let btn of detail.querySelectorAll('[data-ei-act="upgrade"]')) {
      let q3 = campEmpireUpgradeQuote70(r, btn.dataset.eiKind), el2 = btn.querySelector("[data-ei-cost]"), name = campEmpireUpNames70[btn.dataset.eiKind] || ["Мебельная фабрика", "Furniture works"], title = w(...name);
      q3 ? (el2.textContent = campEmpireCompactNum70(q3.coins) + " " + w("мон.", "coins") + " · " + campEmpireCompactNum70(q3.boards) + " " + w("досок", "boards"), btn.setAttribute("aria-label", title + " · " + campEmpireNum70(q3.coins) + " " + w("монет", "coins") + " · " + campEmpireNum70(q3.boards) + " " + w("досок", "boards")), btn.disabled = this.g.coins < q3.coins || campEmpireFreeBoards70(s) < q3.boards) : (el2.textContent = btn.dataset.eiKind === "works75" && r.mill < 3 ? w("Нужна пилорама 3 ур.", "Sawmill level 3 required") : w("Предел улучшения", "Upgrade cap"), btn.setAttribute("aria-label", title + " · " + el2.textContent), btn.disabled = !0);
    }
  }
};
function campDailyPulse69(game, hud, selecting, now, clock) {
  if (now < clock.next) return !1;
  clock.next = now + 180;
  let quests = Gt.quests(game), chest = Gt.questChest(game);
  return hud.setDaily(quests.length > 0 && !selecting, chest ? chest.state === "ready" : quests.some((q) => q.done && !q.claimed && q.reward > 0)), !0;
}
async function MS() {
  const sky = loadCampSky();
  const landscape = loadVisualData("assets/world/country-v1.bin", 330400);
  campModels.prepare("camp");
  let { save: t, game: n, from: saveSlot } = openRiverSave();
  campPrepareCrew(n);
  // Fetch districts alongside the character pack on later saves.
  // The river registers its road and collision shapes when it opens.
  const riverOpen=()=>n.isBuilt("gate_oak") || n.campJournal.stamped>=4 || !!RiverLogic.siteState(n)?.roadBuilt;
  const needRiver=riverOpen();
  const firstRiver=(needRiver || n.campJournal.stamped>=3) && riverScene.prepare();
  const nearPass=passInView(n.world.hero,n.mine184?.yard?.level);
  const nearPort=campPortReady160(n) && campPortInView160(n);
  const firstMine=(nearPass || n.campJournal.stamped>=9 || n.forestLine38?.rail) && mineScene.prepare();
  const firstPort=(nearPort || canJoin(n) || campPortReady160(n)) && portScene.prepare();
  if(n.port160?.open || n.expedition?.anchored) prepareSkidways();
  if(n.world.hero.z<-57 && n.world.hero.x<-11) prepareCliff();
  t.stats.sessions++, tc(t.settings.lang ?? g1()), pt.setVolumes(t.settings.soundLevel, t.settings.musicLevel), pt.setSound(t.settings.sound), pt.setMusic(t.settings.music), pt.loop("music", 1), pt.loop("birds", 1), pt.loop("wind", 1), document.addEventListener("click", (N) => {
    N.target.closest?.("button") && pt.play("ui_click");
  }, !0);
  let e = document.getElementById("boot-title"), i = document.getElementById("boot-sub");
  e && (e.textContent = St("game.title")), i && (i.textContent = St("boot.loading")), document.title = St("game.title"), vo(0.05), au = () => {
    let N = Ce.uf(n), tt = nt.hearts?.ufSitSec ?? 1.5;
    return N ? N.t < tt ? "sit" : "carry" : null;
  };
  let s = t.hero !== "forester" && t.hero !== "goblin", o = n.world.hero, r = (Date.now() - (t.updated || Date.now())) / 1e3, arrival = settleCampAbsence(n, s ? 0 : r), l = arrival.earned, firstRailReturn = arrival.rail;
  const recovered = saveSlot === "bak" && !campFuture && !s;
  // Restoring inside the interaction ring is not a new walk into it.
  // Leave the HUD available until the next approach or explicit interaction.
  if (!s && n.isBuilt("workbench") && De(o.x, o.z, Cn.x, Cn.z) <= Cn.r) n.wbOpened = true;
  const bootScreen = document.getElementById("boot");
  if (!s) window.campEntry?.dismiss();
  if (s) {
    try {
      n.heroKind = t.hero = await new Promise(resolve => mS.showSelect(!campIssue && saveSlot==="new", resolve));
      o.x = gt.heroStart.x;
      o.z = gt.heroStart.z;
      o.rot = 0;
    } finally {
      bootScreen.classList.remove("choosing");
    }
  }
  if (!morningMail(bootScreen,n,qa())) showCampLetter(bootScreen, n.campJournal.stamped, qa());
  await campNextPaint();
  let d = 0, u = Zr(t.settings.quality, d);
  let c = window.campEntry?.canvas?.(u) ?? document.getElementById("c"), h = new Vq(c, u);
  if (t.settings.quality === "auto" && h.software) u = "low";
  if (u === "low" || t.settings.quality === "auto" && u === "lite") h.soil = loadCampSoil();
  countryData = await landscape;
  if(needRiver) await firstRiver;
  if(nearPass) await firstMine;
  if(nearPort) await firstPort;
  await h.build(u, (N) => vo(N * 0.85), (N, tt, j) => n.world.addObstacle({ x: N, z: tt, r: j }), n);
  const touchControls = matchMedia("(pointer:coarse)");
  let motion = typeof matchMedia == "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  n.peaceful = t.settings.peaceful === !0;
  let applyMotion = () => {
    h.shakeOn = t.settings.shake !== !1 && !motion?.matches;
  };
  applyMotion(), motion?.addEventListener?.("change", applyMotion);
  let A = document.getElementById("ui"), p = new uS(h, n, A);
  await Promise.all([p.load(),p.buildings.restore()]), p.setLevel(u), vo(0.92);
  function drawRiver(dt) {
    if(!rv) {
      if(!riverScene.draw || !riverOpen()) return;
      ({rv,sv,hv,wv}=riverScene.draw(h,n));
      if(h.woodlandFX?.districts) h.woodlandFX.districts.river=rv;
    }
    rv.update(dt);sv.update(dt);hv.update(dt);wv.update(dt);
  }
  let rv=null,sv=null,hv=null,wv=null,railView = new RailView(h, n), worksView = new FurnitureWorksView(h, n), forestView = new ForestryView(h, n), rh2 = new RiverChapterHud(n, A);
  rh2.railReturn = firstRailReturn, drawRiver(0), railView.update(0), worksView.update(0), forestView.update(0);
  h.woodlandFX = new WoodlandFX(h, motion, { Geometry: ke, Attribute: re, Shader: xn, Points: Qu });
  h.woodlandFX.lastStamp = n.campJournal.stamped;
  h.woodlandFX.districts = {river:rv,rail:railView,forest:forestView};
  h.setCampSky(await sky);
  h.prepareCampCamera(0, o);
  h.updateCampStands(0, 0, o, true);
  await campNextPaint();
  if(s) {
    // One tree in the tutorial. Link the axe, exposed wood and the first
    // carried pine now, even though none of them has a visible instance yet.
    p.axe.update(0);
    h.firstTree=[h.trees.cuts.sources.get(h.trees.mesh)?.faces,h.trees.stumps,
      p.axe.group,p.items.meshes.log_pine,p.woodShavings.mesh,p.vfx.mesh,
      p.timber232.root,h.woodlandFX.cloud];
  }
  await warmCampView(h, Zo, vt, rt);
  h.firstTree=null;
  vo(0.98);
  await campNextPaint();
  let m = new CampStick(c, nt.joystick), f = !1, storageHint = null, x = new GA(n), M = () => {
    xS(n, t), t.stats.distance = Math.round(t.stats.distance);
    let ok = nu(t);
    if (!ok || storageHint) {
      let settings = b.top.querySelector("[data-k=settings]");
      if (!storageHint) {
        storageHint = document.createElement("span");
        storageHint.className = "camp-alert";
        storageHint.setAttribute("role", "status");
        settings.append(storageHint);
      }
      let warning = ok ? "" : campStatusText(qa() === "ru");
      if (storageHint.textContent !== warning) storageHint.textContent = warning;
      storageHint.hidden = ok;
      settings.title = settings.ariaLabel = St("hud.settings") + (ok ? "" : ". " + warning);
    }
    return ok;
  }, b = new mS({
    lessonState: () => n.estateLessons,
    saveLessons: M,
    pasture: (button) => estateAtlas.show(button, "meadow"),
    pastureAllowed: () => Meadow.enabled(n) && !HarborLogic.sailing(n),
    atlas: (button) => estateAtlas.show(button),
    backup: () => downloadCamp(snapshotCamp(t, n, !1)),
    getQuality: () => t.settings.quality,
    setQuality: (N) => {
      t.settings.quality = N, d = 0, u = N === "auto" && h.software ? "low" : Zr(N, 0), V(), G.reset(), M();
    },
    onLangChange: (N) => {
      t.settings.lang = N, tc(N), h.tour?.label(), document.title = St("game.title"), M();
    },
    getAudio: () => t.settings,
    setCampPeaceful: (v) => {
      n.peaceful = t.settings.peaceful = v === !0, M();
    },
    setVolume: (kind, pct, commit) => {
      kind !== "music" && kind !== "sound" || (t.settings[kind + "Level"] = campVolumePercent(pct), pt.setVolumes(t.settings.soundLevel, t.settings.musicLevel), commit && M());
    },
    setAudio: (N, tt) => {
      t.settings[N] = tt, N === "sound" ? pt.setSound(tt) : pt.setMusic(tt), M();
    },
    onPortrait: () => {
      b.openHero(n.heroKind, (N) => S(N));
    }
  }), V = () => {
    h.autoResolution.reset(), h.applyLevel(u), p.setLevel(u);
  }, estateAtlas = new CampWorldMap(n, rh2, b, h, A, M, m), meadowView = new MeadowView(h, n), meadowPlan = new MeadowPlanner(n, h, meadowView, b, m, M, A), campJournal = new CampJournal(n, b, estateAtlas, M), railLinkDesk151 = new CampLinkDesk151(n, b, M), cartDesk167 = new CampCartDesk167(n, b, M, () => z || f || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || HarborLogic.sailing(n) || campDialogOpen()), empireDesk70 = new CampEmpireDesk70(n, b, M);
  b.openEmpire70 = () => empireDesk70.open(), h.viewControl = campMountView40(h, b, t.settings, M), meadowView.update(0), rh2.showAtlas = (button) => estateAtlas.show(button), rh2.onAction = M, b.setCoins(n.coins), b.setLevel(n.level), b.setHero(n.heroKind);
  let S = async (N) => {
    n.heroKind = N, t.hero = N, b.setHero(N), await h.hero.load(N), h.hero.setOutline(u === "high" || u === "medium"), h.hero.cheer(), M();
  }, C = () => {
    f || b.openWorkbench(n, (kind) => n.buy(kind) ? (t.tutorial.wbHand = !0, M(), !0) : !1);
  };
  p.onOpenWorkbench = () => {
    !b.sheetOpen && !estateAtlas.open && !rh2.open && !meadowPlan.active && C();
  }, p.onBuilt = (N) => {
    N === "sawmill" && (meadowPlan.announce(), n.estateNewMeadow = n.time + 75), N === "gate_oak" && (n.estateNewRoad = n.time + 90), f || CampRevealQueue195.add(n, "native:" + N), M();
  };
  let unlockPump195 = campRevealPump195(
    n,
    b,
    M,
    () => !z && !f && !b.sheetOpen && !rh2.open && !estateAtlas.open && !estateAtlas.mill.open && !meadowPlan.active && !campDialogOpen() && !document.hidden && !gpuUnavailable && !HarborLogic.sailing(n) && !n.passenger39?.aboard && !campTrainCamera.active && !n.seaView?.active &&
      !n.journeyWalk && !tapWalk.path.length && !tapWalk.down && m.id === null && !m.keys.size,
    (N) => N === "workbench" ? campBenchReveal254(b, C) : b.openNewBuilding(N),
    (spot) => {
      if (n.expedition?.started && ["face","port","office","yarddesk","orders","portbuild"].includes(spot)) {
        const here=expeditionZone(n);
        if(spot==="face" && here==="mine" && campJournal.navigateToTask({spot:CAMP_MINE_DIG184})) return;
        if(spot==="port" && here==="port" && n.port160.open && campJournal.navigateToTask({spot:seaPier})) return;
        b.openExpedition();return;
      }
      if ((spot === "orders" || spot === "portbuild") && campPortAtPlan172(n)) {
        b.openSeaPort160(spot === "orders" ? "orders" : "build");
        return;
      }
      if (spot === "yarddesk" && campMineNear184(n, CAMP_MINE_OFFICE184)) {
        b.openMine184();
        return;
      }
      if (spot === "northwoods" || spot === "northcamp") {
        let k = spot === "northwoods" ? "woods" : "camp";
        northControl38.near(k) ? northControl38.open(k) : campJournal.navigateToTask({ spot: campNorthStops38[k] });
        return;
      }
      if (spot === "northmill") {
        campJournal.navigateToTask({ spot: campTownMillSite38 });
        return;
      }
      if (spot.startsWith("river")) {
        let s3 = RiverLogic.spots, info = RiverLogic.info(n);
        if (spot === "rivernext") {
          let plan = campJourney(n, info.stage < 5 ? "joinery" : "table");
          if (plan?.spot && campJournal.navigateToTask(plan)) return;
          info.target && campJournal.navigateToTask({ spot: info.target, riverStop: info.targetKey });
          return;
        }
        let to2 = { riverdepot: [s3.depot, "depot"], rivertable: [s3.output, "output"], riverhall: [s3.hall, "hall"], riverhome: [SettlementLogic.spots.home, "home"] }[spot];
        to2 && campJournal.navigateToTask({ spot: to2[0], riverStop: to2[1] });
        return;
      }
      let ps2 = {
        face: CAMP_MINE_DIG184,
        office: CAMP_MINE_OFFICE184,
        depot: CAMP_MINE_DEPOT193,
        smelt: campMineSmelter193(n),
        port: CAMP_PORT_OFFICE160,
        orders: CAMP_PORT_OFFICE160,
        portbuild: CAMP_PORT_OFFICE160,
        yarddesk: CAMP_MINE_OFFICE184
      };
      ps2[spot] && campJournal.navigateToTask({ spot: ps2[spot] });
    }
  ), E = (N) => {
    let tt = Math.floor(N / 3600), j = Math.floor(N % 3600 / 60);
    return tt > 0 ? `${tt}:${String(j).padStart(2, "0")}` : `${j}:${String(Math.floor(N % 60)).padStart(2, "0")}`;
  }, q = () => {
    let N = Gt.questsResetAt(n);
    b.openQuests(Gt.quests(n), Gt.questChest(n), N ? E(Math.max(0, (N - Date.now()) / 1e3)) : null, (tt) => {
      Gt.claimQuest(n, tt) && (pt.play("upgrade_bought"), M()), q();
    });
  };
  b.onDaily = q, b.onDecline = () => {
    Ce.merchantDecline(n);
  };
  let R = (role, preferLatest = !1) => {
    f || !n.isBuilt("sawmill") || (n.workers.sync(), campOpenCrew(b, n, M, role, preferLatest));
  };
  b.openCampCrew = R, b.openSort52 = () => campSortDesk52(b, n, M), b.openCampTill51 = (source) => campOpenTill51(b, n, M, source), p.onM2 = (N) => {
    N.type === "spin" && n.stats.spun === 1 && !f && CampRevealQueue195.add(n, "native:first_yarn265"), N.type === "openHut" && R(), (N.type === "newDay" || N.type === "chestReady") && b.setDaily(!0, N.type === "chestReady");
  }, Gt.setDay(n), setInterval(() => {
    meadowPlan.active || Gt.setDay(n);
  }, 6e4), p.onLevel = (N) => b.setLevel(N);
  let F = 0, gpuUnavailable = !1, recoveryCard = null, riverHiddenAt = document.hidden ? Date.now() : null, suspendRiver = () => {
    riverHiddenAt === null && (meadowPlan.active && meadowPlan.hide(), riverHiddenAt = Date.now(), m.keys.clear(), m.release(), n.trailActive && lodge.suspend(), M());
  }, resumeRiver = () => {
    if (document.hidden || gpuUnavailable || riverHiddenAt === null) return;
    let seconds = Math.max(0, (Date.now() - riverHiddenAt) / 1e3);
    if (riverHiddenAt = null, W = performance.now(), h.lastDrawAt = null, h.nextDrawAt = 0, viewTime = 0, h.autoResolution.reset(true), G.reset(), z) return;
    let { earned, rail, notes, report } = settleCampAbsence(n, seconds);
    rail && (rh2.railReturn = rail), M(), (earned > 0 || notes.length || seconds >= 60 && report && (report.northCappedSeconds || report.income || report.boards || report.guests || report.meals || report.pantry || report.nurseryLogs || report.avenueTrees || report.freightSaw || report.freightStored || report.stocked50 || report.kits50 || report.orders50)) && !b.sheetOpen && campAwayView46(b, earned, () => {
    }, notes, report);
  };
  c.addEventListener("webglcontextlost", (event) => {
    if (event.preventDefault(), gpuUnavailable = !0, suspendRiver(), !recoveryCard) {
      recoveryCard = document.createElement("div"), recoveryCard.className = "camp-recovery";
      let text = document.createElement("p");
      text.setAttribute("role", "status"), text.textContent = qa() === "ru" ? "Восстанавливаем изображение…" : "Restoring the picture…";
      let restart = document.createElement("button");
      restart.type = "button", restart.textContent = qa() === "ru" ? "Перезапустить игру" : "Restart game", restart.addEventListener("click", () => location.reload()), recoveryCard.append(text, restart), document.body.appendChild(recoveryCard);
    }
  }), c.addEventListener("webglcontextrestored", () => {
    gpuUnavailable = !1, recoveryCard?.remove(), recoveryCard = null, resumeRiver();
  }), document.addEventListener("visibilitychange", () => document.hidden ? suspendRiver() : resumeRiver()), window.addEventListener("pagehide", suspendRiver), window.addEventListener("pageshow", resumeRiver), addEventListener("resize", () => h.resize());
  // Hero selection is complete before the world is built.
  const z = !1;
  if (s && !motion?.matches && !h.portrait) h.zoom = 0.88;
  let H = h.zoom !== 1, G = new Sq(), W = performance.now(), J = 1, P = 0, ot = performance.now(), ct = 0, viewTime = 0, dailyClock69 = { next: 0 }, tapWalk = new CampTapWalk(h, n, m, () => !!n.passenger39?.aboard || !!n.campTrainCamera?.active || !!n.seaView?.active || !!n.trailActive || z || f || document.hidden || gpuUnavailable || meadowPlan.active || !!document.querySelector("dialog[open]") || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || HarborLogic.sailing(n)), crossGuide165 = new CampCrossGuide165(n, tapWalk), westWalk166 = new CampWestWalk166(n, tapWalk), floorArt175 = new CampForestFloor175(h, n), cordonDressing200 = new CampCordonDressing200(h, n), freightMap169 = new CampFreightMap169(n, b, tapWalk, westWalk166, h, M, () => z || f || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || HarborLogic.sailing(n) || campDialogOpen());
  tapWalk.stationView = railView;
  b.openFreight169 = (key) => freightMap169.open(key), b.empireWalk71 = (index) => {
    let point = campEmpireSites70[index], region = n.estateEmpire70?.regions[index];
    return !point || !region || !campEmpireOpen70(n) || z || f || document.hidden || gpuUnavailable ? !1 : n.world.hero.z > -94 ? (n.estateFollow = "concession40", n.estateRouteTimer = 0, estateUpdateTrack(n, 1), b.closeSheet(), M(), !0) : (campEmpireGround72(n), n.world.inAreas(point.x, point.z) ? (tapWalk.cancel(), tapWalk.destination(point.x + 3.15, point.z + 2.8, null) ? (b.closeSheet(), !0) : !1) : !1);
  }, campJournal.navigateToTask = (plan) => {
    if (n.passenger39?.aboard || z || f || document.hidden || gpuUnavailable || meadowPlan.active || estateAtlas.open || estateAtlas.mill.open || HarborLogic.sailing(n)) return !1;
    n.huntFocus = null, n.huntBenchOrder = !1, tapWalk.cancel();
    let ok = plan.trees ? plan.trees.some((tree) => tapWalk.destination(tree.x, tree.z, tree)) : tapWalk.destination(plan.spot.x, plan.spot.z, null);
    return ok && (n.journeyWalk = { site: plan.build || null, riverStop: plan.riverStop || null }, plan.build && (campIsSignSite158(plan.build) || !n.visibleHolos().some((b3) => b3.id === plan.build)) && (n.journeySite = plan.build)), !!ok;
  }, campJournal.photoArrive = (kind) => {
    z || f || document.hidden || gpuUnavailable || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || (tapWalk.cancel(), b.openCampPhoto?.(kind));
  }, b.campCashWalk45 = (plan) => {
    let ok = campJournal.navigateToTask(plan);
    return ok && b.closeSheet(), ok;
  }, b.walkHut2270 = () => n.isBuilt("hut2") && campJournal.navigateToTask({ spot: { x: 2.35, z: 8.42 } }), b.walkJam268 = () => n.isBuilt("jam") && campJournal.navigateToTask({ spot: { x: 7.46, z: 10.55 } }), b.walkTannery267 = () => n.isBuilt("tannery") && campJournal.navigateToTask({ spot: { x: -8.74, z: 11.95 } }), b.signUpgradeInfo296 = () => {
    let level = n.bLevel("sign");
    return { before: B.customers.signInterval[level - 1], after: n.custInterval, bonus: Math.round((n.priceK - 1) * 100) };
  }, b.walkSmelter277 = () => n.isBuilt("smelter") && campJournal.navigateToTask({ spot: { x: -8.4, z: -12.88 } }), b.walkCharcoal276 = () => {
    let pad = n.pads.get("coal_in");
    return pad?.built && campJournal.navigateToTask({ spot: { x: pad.spot.x, z: pad.spot.z } });
  }, b.walkOakDepot279 = () => {
    let pad = n.pads.get("fwd_oak");
    return pad?.built && campJournal.navigateToTask({ spot: { x: pad.spot.x, z: pad.spot.z } });
  }, b.walkSpruceDepot275 = () => {
    let pad = n.pads.get("fwd_spruce");
    return pad?.built && campJournal.navigateToTask({ spot: { x: pad.spot.x, z: pad.spot.z } });
  }, b.lumberCrewCount286 = () => n.workers.wanted("lumberjack"), b.millUpgradeInfo285 = () => {
    let level = n.bLevel("sawmill"), caps = B.sawmill.inCapByLvl;
    return level >= 2 ? { level, before: caps[Math.min(level - 2, caps.length - 1)], after: n.pads.get("saw_in").cap } : null;
  }, b.walkSpruce274 = () => n.isBuilt("gate_spruce") && campJournal.navigateToTask({ spot: { x: -19.4, z: 0 } }), b.walkOak266 = () => n.isBuilt("gate_oak") && campJournal.navigateToTask({ spot: { x: 0, z: -18.6 } }), b.walkYarn265 = () => {
    let pad = n.pads.get("spin_out");
    return pad?.built && campJournal.navigateToTask({ spot: { x: pad.spot.x, z: pad.spot.z } });
  }, b.walkSpin263 = () => n.isBuilt("spinning") && campJournal.navigateToTask({ spot: { x: 8.8, z: 1.9 } }), b.walkWarehouse262 = () => n.isBuilt("warehouse2") && campJournal.navigateToTask({ spot: { x: -1.2, z: -4 } }), b.walkLodge260 = () => n.isBuilt("lodge") && campJournal.navigateToTask({ spot: { x: -2.75, z: 9.12 } }), b.walkBirch259 = () => n.isBuilt("trail_birch") && campJournal.navigateToTask({ spot: { x: 17.45, z: -7.85 } }), b.campWalkToTill = () => {
    let ok = campJournal.navigateToTask({ spot: { x: ei.playerRing[0], z: ei.playerRing[1] } });
    return ok && b.closeSheet(), ok;
  }, b.campHireCashier = () => {
    if (n.builds.get("cashier_hire")?.state !== "holo") return !1;
    let ok = campJournal.navigateToTask({ spot: Oe.cashier_hire, build: "cashier_hire" });
    return ok && b.closeSheet(), ok;
  }, b.walkShiftHome54 = () => {
    let plan = campShiftHomePlan54(n), ok = !!plan?.spot && campJournal.navigateToTask(plan);
    return ok && b.closeSheet(), ok;
  }, b.walkSort52 = () => {
    let ok = campJournal.navigateToTask({ spot: campSortSpot52 });
    return ok && b.closeSheet(), ok;
  };
  let sortHit52 = new T(), feedHit56 = new T();
  tapWalk.pickFeed56 = (ray) => {
    let rack = p.millRack55, board = rack?.board56;
    return !rack?.root.visible || !board?.assembly.visible || Math.hypot(o.x - rack.root.position.x, o.z - rack.root.position.z) > 3.4 || (board.sign.localToWorld(feedHit56.set(0, board.sign.userData.signCenter40, board.sign.userData.signZ40)), ray.distanceToPoint(feedHit56) > 0.34) ? !1 : (tapWalk.cancel(), estateAtlas.showMill(), campFeedFocus56(estateAtlas.mill), !0);
  }, tapWalk.pickSort52 = (ray) => !p.sortDesk52?.visible || Math.hypot(o.x - campSortSpot52.x, o.z - campSortSpot52.z) > 15 || (sortHit52.set(campSortCabinet52.x, 1.245, campSortCabinet52.z + 0.51), ray.distanceToPoint(sortHit52) > 0.42) ? !1 : campSortNear52(n) ? (tapWalk.cancel(), b.openSort52(), !0) : b.walkSort52();
  let tillHit51 = new T();
  tapWalk.pickTill51 = (ray) => {
    if (n.stats.firstSale < 0 || Math.hypot(o.x - gt.cashier.x, o.z - gt.cashier.z) > 3.6) return !1;
    let root = h.camp.cashDesk51?.slide.parent;
    if (!root) return !1;
    let touches = (x3, y, z3, r3) => (tillHit51.set(x3, y, z3), root.localToWorld(tillHit51), ray.distanceToPoint(tillHit51) < r3);
    return !touches(-0.76, 1.25, -0.245, 0.43) && !touches(0.24, 0.74, 0.61, 0.39) ? !1 : (tapWalk.cancel(), b.openCampTill51(), !0);
  }, estateAtlas.lessons.openCrewOrder206 = () => campJournal.open(void 0, !0), campJournal.orderWalk = (at) => !tapWalk.isBlocked() && tapWalk.destination(at.x, at.z, at.tree || null), estateAtlas.lessons.walkOrder63 = campJournal.orderWalk, estateAtlas.lessons.openFerry95 = () => b.openCampFerry?.(), estateAtlas.lessons.walkFirstBench62 = (plan) => !tapWalk.isBlocked() && campJournal.navigateToTask(plan), estateAtlas.lessons.walkToLesson = (key) => {
    if (tapWalk.isBlocked()) return;
    if (key === "visitFirstHand41") {
      if (b.watchLumberjack54) return !!b.watchLumberjack54();
      let spot = campShiftViewSpot41(n);
      return !!spot && !!tapWalk.destination(spot.x, spot.z, null);
    }
    if (key === "firstLoad54") {
      campJournal.open();
      let board = campJournal.el?.querySelector(".fs41-board");
      return board && !board.hidden ? (board.scrollIntoView({ block: "nearest" }), board.querySelector("[data-shift41=pay]")?.focus({ preventScroll: !0 }), !0) : !1;
    }
    let h3 = n.world.hero, goal = n.estateLessonTarget;
    if (key === "upgradeStarter228" && goal && Math.hypot(h3.x - goal.x, h3.z - goal.z) < 3)
      return C(), !0;
    if (key === "move" || key === "timber") {
      let tree = n.trees.find((t3) => t3.id === goal?.id && t3.state === "grown") || n.nearestTree(h3.x, h3.z, 45);
      return !!tree && !!tapWalk.destination(tree.x, tree.z, tree);
    }
    return !!goal && !!tapWalk.destination(goal.x, goal.z, null);
  }, h.woodlandBirds = new CampWoodlandBirds(h, n);
  estateAtlas.lessons.openPage = () => campJournal.open();
  p.inTransit = () => tapWalk.path.length > 0;
  estateAtlas.lessons.inTransit = () => tapWalk.path.length > 0 || n.passenger39?.aboard || HarborLogic.sailing(n) || rh2.tracking;
  estateAtlas.lessons.guideStep = () => chapterGuide(n, campJournalActions, campJournalValue, campJourney, campJournal.routeChoice, qa());
  estateAtlas.lessons.canOfferCrew = () => crewOffer(n,RailLogic.known(n)) && campTelegraphNear(n);
  estateAtlas.lessons.guidePage = (failed, offer = false) => {
    campJournal.open();
    if (failed) {
      campJournal.routeIssueUntil = performance.now() + 2600;
      campJourneyDisplay(campJournal);
    }
    const route = campJournal.el.querySelector(offer ? ".cedar-offer" : ".cj-route");
    requestAnimationFrame(() => {
      if (!route?.isConnected || route.hidden) return;
      const button=route.querySelector(offer ? "[data-cj=hireCedar]" : "[data-cj=walk]");
      // Landscape phones can show only part of the journal page. Always
      // expose the action and the line above it in the first scroll.
      if (button && !button.hidden) {
        button.scrollIntoView({block:"end",behavior:"instant"});
      } else route.scrollIntoView({block:"nearest",behavior:"instant"});
    });
  };
  estateAtlas.lessons.finishBook = () => campChronicleOpen(campJournal);
  let fieldCamera = new CampFieldCamera(n, h, forestView, b, M);
  h.rangerBoard36 = new CampRangerBoard36(h, n, b, tapWalk), h.travoisView = new CampTravoisView(h, n);
  let quarryView = new CampQuarryView(h, n);
  p.quarryFeedback = new CampQuarryFeedback(p, h, A, quarryView), p.quarryTrail = new CampQuarryTrail35(h, n, A, b, tapWalk), b.openHuntPack = (kind) => campOpenHuntPack(b, n, kind), b.openHuntingDesk = () => campOpenHuntDesk(b, n), b.saveHunt = M, b.walkHunt = (at, kind) => campJournal.navigateToTask({ spot: at }) ? (n.huntBenchPack = !1, n.journeyWalk.quarry = kind, n.huntFocus = kind, p.quarryTrail.follow(at, kind), n.huntBenchOrder = kind === "bench", !0) : !1;
  let campDialogs = document.getElementsByTagName("dialog"), campDialogOpen = () => {
    for (let i3 = 0; i3 < campDialogs.length; i3++) if (campDialogs[i3].open) return !0;
    return !1;
  }, fieldbook = new CampFieldbook37(n, b, h, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || HarborLogic.sailing(n) || campDialogOpen(), () => tapWalk.cancel());
  b.openFieldbook37 = (kind) => fieldbook.open(kind);
  campCashBook45(n);
  const marketBell = new MarketBell(A, n, {
    blocked: () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open ||
      estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen() ||
      tapWalk.path.length || n.heroLocked() || HarborLogic.sailing(n),
    hasGoods: () => n.customers.some(c => c.state !== "leave") || campRetailOffers51(n).length > 0,
    onStamp: result=>{
      pt.play("puff",{vol:.5,rate:result>0?1.12:.84});
      if (result>0) h.woodlandFX.burst("sale",gt.cashier.x,1.3,gt.cashier.z);
      M();
    },
    words: estateWords,
    onRing: () => {
      pt.play("merchant_bell", { vol: 0.58 });
      h.woodlandFX.burst("sale", gt.cashier.x, 1.42, gt.cashier.z);
      M();
    }
  });
  let rangerTasks = new CampRangerDesk(n, b, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || HarborLogic.sailing(n) || campDialogOpen(), () => tapWalk.cancel(), campJournal), yardDesk38 = new CampYardDesk38(n, b, M, () => tapWalk.cancel(), () => rangerTasks.blocked());
  b.openYard38 = () => yardDesk38.open(), b.openYardShop47 = (source) => campShopSheet47(yardDesk38, source), b.walkGarden39 = () => {
    if (!campYardReady38(n)) return !1;
    let info = campGardenInfo39(n);
    return info.beds && (yardDesk38.gardenAt39 = info.bedSpot, yardDesk38.gardenStart39 = campGardenGet39(n).manual), yardDesk38.go(info.bedSpot, info.beds ? "gardenBed39" : "yardBerry38");
  }, h.yardView38 = new CampYardView38(h, n), b.openRangerTasks = () => rangerTasks.open();
  let timberDepot38 = new CampDepotControl38(h, n, b, A, M, () => rangerTasks.blocked(), (point) => tapWalk.destination(point.x, point.z, null)), travois = new CampTravoisControl(n, b, M, () => tapWalk.cancel(), () => rangerTasks.blocked());
  b.openTravois = () => travois.open();
  let habitat38 = new CampHabitat38(n, b, h, A, campJournal, M, () => rangerTasks.blocked(), () => tapWalk.cancel());
  b.openHabitat38 = (track, source) => habitat38.open(track, source);
  let estate46 = new CampEstate46(n, b, habitat38, campJournal, estateAtlas, () => tapWalk.cancel()), outingDesk39 = new CampOutingDesk39(n, b, campJournal, M, () => tapWalk.cancel());
  b.openOutings39 = () => outingDesk39.open(), b.openSeaPort160 = (pane) => campOpenSeaPort160(b, n, M, (plan) => campJournal.navigateToTask(plan), pane);
  let portOffice160 = campPortOfficeMarker160(b, n, A), mineButton184 = campMineMarker184(b,n,A,M,plan=>campJournal.navigateToTask(plan));
  b.openMine184 = () => campMineDesk184(b, n, M, (task) => campJournal.navigateToTask(task));
  const seaView=n.seaView=makeShipView(n,h,b,A,{
    w:estateWords,origin:CAMP_PORT_ORIGIN160,route:campPortRoute169,text:campTownText46,
    cartTravel:CampMineHaul185.progress,atPass:()=>expeditionZone(n)==="mine",
    millPanel:()=>estateAtlas.showMill(),
    brook:campRaftCourse43,raftSize:campRaftCount43,
    stop:()=>{tapWalk.cancel();m.stop();},
    chime:()=>pt.play("till",{vol:.56})
  });
  const shipRoute=makeExpedition(n,{
    w:estateWords,hud:b,root:A,art:campRevealArt195,text:campTownText46,
    audio:pt,journal:()=>campJournal.open(),
    pier:seaPier,face:CAMP_MINE_DIG184,available:()=>canJoin(n),
    busy:()=>!!(z || f || document.hidden || gpuUnavailable || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campTrainCamera.active || seaView.active || HarborLogic.sailing(n) || n.passenger39?.aboard),
    commit:()=>{estateGround(n);M();},
    sound:key=>pt.play(key,{vol:.65}),
    helped:()=>{h.woodlandFX.burst("sale",122.08,1.9,-206.4);},
    join:()=>joinExpedition(n),site:key=>seaSite(n,key),atSite:key=>seaAtSite(n,key),
    build:(key,token)=>seaStartWorks(n,key,token),
    dispatch:(which,token)=>CampMine184.can(n,n.mine184,"railSend")==="ok" && token &&
      reserveFreight(n.mine184,which,token),
    contract:qty=>campPortAction160(n,"contract",qty),
    cancel:qty=>String(n.port160.order?.qty)===qty && campPortAction160(n,"cancel"),
    clear:()=>campPortClear167(n.port160),plan:()=>campPortPlan170(n.port160),
    buy:(key,token)=>installKit(n,key,token),auto:(qty,limit)=>setRepeat(n,qty,limit),
    spare:()=>seaLogStock(n),stock:qty=>seaLogStock(n,qty),
    launch:()=>campPortAction160(n,"launch"),
    redirect:()=>{
      if(!campPortAction160(n,"route","port")) return false;
      for(const crew of n.port160.crews) if(crew.hired) crew.route=null;
      return true;
    },
    received:seaView.received,
    watching:()=>seaView.active,watch:seaView.watch,watchMine:seaView.watchMine,watchSite:seaView.watchSite,watchMill:seaView.watchMill,
    inPort:()=>campPortNear160(n),crewCost:i=>campPortCrewCost160[i],hire:i=>campPortNear160(n)&&campPortAction160(n,"hire",i),
    ride:key=>{
      if(!n.expedition.started || n.heroLocked() || !["camp","mine","port"].includes(key) ||
         (key==="port"&&!campPortReady160(n)) || RiverLogic.info(n).carryingTable || SettlementLogic.carryingChair(n)) return false;
      estateGround(n);
      const point=key==="mine"?CAMP_MINE_OFFICE184:key==="port"?n.port160.open?seaPier:CAMP_PORT_OFFICE160:gt.heroStart;
      if(!n.world.inAreas(point.x,point.z)) return false;
      tapWalk.cancel();m.stop();
      rh2.tracking=false;if(rh2.open)rh2.setOpen(false);
      n.estateFollow="";n.estateWaypoint=null;n.huntFocus=null;n.huntBenchOrder=false;
      n.mineSwing=null;n.journeyWalk=null;
      Object.assign(n.world.hero,{x:point.x,z:point.z,rot:key==="mine"?-1.55:key==="port"?1.5:0,vx:0,vz:0,speed:0});
      h.lead.set(0,0,0);h.snapCamera();
      b.closeSheet();M();
      return true;
    },
    walk:key=>{
      const point={face:CAMP_MINE_DIG184,pier:seaPier,"walk-mine":CAMP_MINE_OFFICE184,"walk-port":CAMP_PORT_OFFICE160}[key];
      if(!point || !n.world.inAreas(point.x,point.z)) return false;
      return Math.hypot(n.world.hero.x-point.x,n.world.hero.z-point.z)<.65 || campJournal.navigateToTask({spot:point});
    }
  });
  b.openExpedition=tab=>shipRoute.open(tab);
  let lodge=null,loadingLodge=false;
  let dogRequest=null,nextDogLoad=0;
  function inviteDog() {
    if(dogRequest || !acceptsTrail(n) || !dogGuides(n.trailCareer) || n.iskra ||
       performance.now()<nextDogLoad) return;
    dogRequest=import("./hunt/companion.js").then(module=>{
      if(n.iskra || !dogGuides(n.trailCareer)) return;
      const terrain=(x,z)=>timberWalkY(n.world,x,z) || campTerrainOffset187(n,x,z);
      let fenceMap,cellX,cellZ,rails;
      n.iskra=module.joinCamp(n,h,{
        y:terrain,
        away:()=>!!(h.selectCam || n.seaView?.active || n.hearthView36 || campTrainCamera.active ||
          HarborLogic.sailing(n) || campMineInAdit184(n)),
        blocked:(x,z)=>n.world.mineMask184 && (n.world.logChannel && streamBlocked(x,z,n.world.boomDock,.071)
          || z< -99 && z> -105 && freightOccupies(n.mine184?.yard,x,z)),
        fences(x,z) {
          const bins=meadowFenceCache(n.world).bins,i=Math.floor(x/8),j=Math.floor(z/8);
          if(bins!==fenceMap || i!==cellX || j!==cellZ) {
            fenceMap=bins;cellX=i;cellZ=j;rails=bins.get(i+":"+j);
          }
          return rails;
        },
        track:(x,z,X,Z)=>campTrainGap(n,h,railView,northView38,x,z,X,Z)>=1,
        pickRadius:()=>gamePickup(n,B.drops.pickR),
        needHide:()=>campRangerNeedsHide(n),
        canTake:d=>d!==n.huntHideClaim35 && !campHoldHuntSlot35(n,d) && campLootCanCarry52(n,d.item),
        deliver:d=>n.pickDrop(d,n.drops.indexOf(d),true)
      },{
        Bone:zu,Skeleton:qc,Skin:Mc,Joints:fc,Geometry:ke,Attribute:ce,Batch:CampTimberBatch,
        Group:rt,Color:lt,Vec:T,Quaternion:pe,up:Xt.DEFAULT_UP,shadow:ui,wildKit,quiet:campCanopyQuiet173
      });
    }).catch(error=>{
      nextDogLoad=performance.now()+45000;
      console.warn("Iskra could not join the camp",error);
    }).finally(()=>{dogRequest=null;});
  }
  const trailBlocked=()=>!acceptsTrail(n)||z||f||document.hidden||gpuUnavailable||estateAtlas.open||
    estateAtlas.mill.open||meadowPlan.active||campTrainCamera.active||seaView.active||rh2.open||
    HarborLogic.sailing(n)||n.heroLocked();
  b.openTrail=async()=>{
    if(loadingLodge || lodge?.active || trailBlocked()) return;
    if(lodge) return lodge.open();
    const sheet=b.sheet,button=sheet?.querySelector(".tracker-next");
    loadingLodge=true;
    if(button) {button.disabled=true;button.textContent=estateWords("Готовим тропу…","Opening the trail…");}
    try {
      const field=await import("./hunt/lodge.js");
      lodge=field.makeLodge(n,h,b,A,{
        w:estateWords,text:campTownText46,save:M,motion,audio:pt,rifle:campRifleSound,busy:trailBlocked,
        Scene:lb,Camera:ai,Fog:xc,Color:lt,Hemisphere:vb,Sun:Ku,Group:rt,Vec:T,Frustum:Zo,Matrix:vt,
        Geometry:ke,Attribute:ce,Shader:xn,Points:Qu,Mesh:Ft,Batch:CampTimberBatch,
        Bone:zu,Skeleton:qc,Skin:Mc,Joints:fc,wildKit,
        rod:campCookRod35,cone:campNorthCone38,stand:campNeedleStand202,trailAtlas:campScotsMap240,
        forestUV:count=>new re(new Uint8Array(count*3),3,true),
        shadeMap(data,width,height) {
          const map=new Nu(data,width,height,rc,gn);
          map.name="wilds · soft shadows";
          map.minFilter=un;map.magFilter=bi;
          map.generateMipmaps=true;map.needsUpdate=true;
          return map;
        },
        pair:riverArmPair,grip:riverGrip,rifleModel:campRifleProp,
        spot:Cb,flat:we,light:Rb,
        async hero(){
          const person=new iA(true);
          await person.load("goblin");person.setOutline(false);Hl.delete(person.char);
          return person;
        },
        async quarry(kind,young=false){
          if(kind==="hare") {
            const pose={id:1,rot:0,alive:true,speed:0,hitT:0,x:0,z:0};
            const hares=new s1({hares:{list:[pose]}});
            const hare=hares.view(pose);
            return {root:hares.group,skin:hare.body,coat:hare.rig.coat,height:.85,update(p,dt,quiet) {
              Object.assign(pose,p);hares.update(dt,quiet);hare.root.position.y=0;
            }};
          }
          if(kind==="moose") {
            const elk=new CampMoose37(young);
            return {root:elk.root,skin:elk.skin,coat:elk.coat,height:2.22,update(p,dt,quiet) {
              elk.root.position.set(p.x,0,p.z);elk.root.rotation.y=p.rot;
              p.mode=p.speed>2?"run":p.speed>.42?"walk":"graze";
              elk.update(p,dt,quiet);
            }};
          }
          const extra=kind==="fox"||kind==="bull";
          const pack=extra?await trailModel(kind==="fox"?"HuntingFox":"WildBull"):await Xe(u1[kind]);
          const height=extra?(kind==="fox"?.74:1.56):$r[kind],ch=$l(new _n(pack,{},height),height);
          Hl.delete(ch);
          if(young && kind==="deer") {
            const horns=ch.model.getObjectByName("Stag_Horns");
            if(horns) horns.visible=false;
          }
          const coat=furRig(ch,kind,height,wildKit,young);
          ch.root.add(ui(height*.42,.31));
          return {root:ch.root,skin:ch.model,coat,height,update(p,dt) {
            ch.root.position.set(p.x,.003,p.z);ch.root.rotation.y=p.rot;
            const pose=p.speed>2?(ch.has("Gallop")?"Gallop":"Run"):
              p.speed>.12?"Walk":p.browse?(extra?"Eating":kind==="deer"?"Graze":kind==="boar"?"Forage":"Listen"):"Idle";
            ch.play(ch.has(pose)?pose:"Idle",.18);
            ch.mixer.update(pose==="Walk"?dt*estateGaitRate(kind,p.speed):dt);
          }};
        },
        setActive(active) {
          n.trailActive=active;
          tapWalk.cancel();m.stop();m.enabled=!active;
          h.nextDrawAt=0;h.lastDrawAt=null;viewTime=0;
          h.autoResolution.reset(true);G.reset();h.snapCamera();
          if(!active) {b.setCoins(n.coins);campJournal.tick(0,true);}
        },
        mayStow(d) {
          if(d===n.huntHideClaim35 || campRangerReserve(n,d.item)) return false;
          return d.item!=="hide" || !campRangerNeedsHide(n) && campHideProtected(n)<=n.bagCount("hide")+campTravoisCount(n,"hide");
        },
        mayCarry(item) {return campLootCanCarry52(n,item) && !campHoldHuntSlot35(n,{item});},
        record(kind) {if(kind==="hare"||kind==="fox") campRangerRecord(n,0);},
        harvest(kind) {
          const bag=n.bag.length,ground=n.drops.length,coins=n.coins;
          campRifleCollect(n,kind,n.world.hero,true);
          return {bag:n.bag.length-bag,ground:n.drops.length-ground,coins:n.coins-coins};
        }
      });
      if(sheet===b.sheet && !trailBlocked()) lodge.open();
    } catch (error) {
      console.warn("Trail module unavailable",error);
      if(button) button.textContent=estateWords("Нет связи · повторить","Offline · try again");
    } finally {
      if(button) button.disabled=false;
      loadingLodge=false;
    }
  };
  let outingView39 = new CampOutingView39(h, n), joinView41 = new CampJoineryView41(h, n), innView44 = new CampInnView44(h, n), reachView43 = new CampReachView43(h, n), breadView42 = new CampBreadQuarterView42(h, n), wharfView43 = new CampWharfView43(h, n), breadMarketView42 = new CampBreadFairView42(h, n), civicView41 = new CampCivicView41(h, n), marketView40 = new CampMarketView40(h, n), marketDesk40 = new CampMarketDesk40(n, b, campJournal, M, () => tapWalk.cancel());
  b.openMarket40 = () => marketDesk40.open();
  let forestView40 = new CampForestView40(h, n), empireView70 = new CampEmpireView70(h, n), northView38 = new CampNorthView38(h, n), northControl38 = new CampNorthControl38(n, b, M, campJournal), forestDesk40 = new CampForestDesk40(n, b, northControl38, M);
  b.openConcession40 = () => forestDesk40.open(), b.openFreightYard49 = (source, station) => campFreightDesk49(forestDesk40, source, station), b.openNursery48 = (source) => campNurserySheet48(forestDesk40, source);
  let joinDesk41 = new CampJoineryDesk41(n, b, northControl38, M);
  b.openJoinery41 = () => joinDesk41.open(), b.openJoineryPlanks50 = () => campJoineryFromDepot50(joinDesk41);
  let breadDesk42 = new CampSlobodaDesk42(n, b, campJournal, M);
  b.openSloboda42 = () => breadDesk42.open();
  let raftDesk43 = new CampRaftDesk43(n, b, campJournal, M);
  b.openRaft43 = () => raftDesk43.open();
  let innDesk44 = new CampInnDesk44(n, b, campJournal, M);
  b.openInn44 = () => innDesk44.open(), n.openNorthern40 = (id2) =>
    id2==="bridge43" ? b.openRaft43() :
    id2==="mine184" ? campMineNear184(n,CAMP_MINE_OFFICE184)
      ? n.expedition?.started && !n.expedition.anchored ? b.openExpedition() : b.openMine184()
      : campJournal.navigateToTask({spot:CAMP_MINE_OFFICE184}) :
    id2 === "inn44" ? b.openInn44() : id2 === "raft43" || id2 === "raftMill43" ? b.openRaft43() : id2 === "sloboda42" ? b.openSloboda42() : id2 === "concession40" ? b.openConcession40() : b.openForestLine38(id2 === "north38" ? "woods" : "ridge"), b.openForestLine38 = (key) => northControl38.open(key), b.walkForestLine38 = (key) => northControl38.walk(key);
  let rideControl39 = new CampPassengerDesk39(n, b, A, M, () => rangerTasks.blocked(), () => tapWalk.cancel(), northControl38);
  campRouteDesks46({ raft: raftDesk43, join: joinDesk41, forest: forestDesk40, market: marketDesk40, north: northControl38, ride: rideControl39, tour: outingDesk39 });
  let cooksite = new CampCooksite(n, b, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen(), () => tapWalk.cancel());
  b.openCampKitchen = () => cooksite.open();
  let trailScope = new CampTrailScope(n, b, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen()), cabinetPress = new CampMarquetry(n, b, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen()), telegraph = new CampStationTelegraph(n, b, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen()), campTrainCamera = new CampTrainCamera(n, h, railView, A, (allowSheet = !1) => z || f || document.hidden || gpuUnavailable || !allowSheet && b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen());
  estateAtlas.mill.watchLine=()=>{
    if(!estateAtlas.mill.open || !n.isBuilt("sawmill")) return;
    estateAtlas.mill.dialog.close();
    if(!seaView.watchMill()) estateAtlas.showMill();
  };
  estateAtlas.mill.watchPorter56 = () => {
    let mill = estateAtlas.mill, worker = campMillOrderCarrier55(n);
    if (!worker || !mill.open) return !1;
    let branch = mill.dialog.dataset.ebranch;
    return mill.dialog.close(), campTrainCamera.watchWorker56("porter", worker.id, b, tapWalk, m) ? !0 : (branch ? b.estate46.into(branch, () => estateAtlas.showMill()) : estateAtlas.showMill(), !1);
  }, b.watchLumberjack54 = (workerId) => campTrainCamera.watchLumberjack54(workerId, b, tapWalk, m);
  let ferryDeck = new CampFerryDeck(n, b, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen()), foremanBoard = new CampForemanBoard(n, b, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || HarborLogic.sailing(n) || campDialogOpen()), riverBench = new CampJoineryPanel(n, b, A, M, () => z || f || document.hidden || gpuUnavailable || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || HarborLogic.sailing(n) || campDialogOpen()), precisionStrike = new CampPrecisionStrike(n, p, A, () => z || f || document.hidden || gpuUnavailable || !m.enabled || m.keys.size > 0 || Math.hypot(m.input.x, m.input.y) > 0.05 || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || HarborLogic.sailing(n) || campDialogOpen());
  campActionDock49(A);
  p.wayfinder.follow(estateAtlas.lessons.note, p.ui);
  h.tour=firstWalk({stage:h,camp:gt,till:ei.playerRing,ui:document.getElementById("ui"),lessons:estateAtlas.lessons,stick:m,walk:tapWalk,
    audio:pt,language:qa,blocked:()=>z || f || document.hidden || gpuUnavailable || b.sheetOpen ||
      rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active ||
      seaView.active || campTrainCamera.active || campDialogOpen()});
  bindFieldControls(c,m,tapWalk,h.viewControl,campJournal);
  tapWalk.markerAt = (x,y) => p.wayfinder.hit(x,y);
  tapWalk.followMarker = goal => {
    // Revalidate the exact goal under the finger. A change of task must
    // never turn a movement gesture into a purchase, reward or new order.
    const live = campLocalGuide44(n,n.guide(),h);
    if (!live || goal.x !== live.x || goal.z !== live.z || goal.kind !== live.kind) return;
    let ok;
    const tips = estateAtlas.lessons;
    if (tips.current === "guide" && n.estateLessonTarget === live) {
      const current = tips.guideStep();
      if (!current?.plan || !sameGuideStep(tips.shownGuide,current)) return;
      ok = campJournal.navigateToTask(current.plan);
    } else {
      const tree = live.kind === "tree" ? campPickTree68(n,live.x,live.z) : null;
      if (live.kind === "tree" && !tree) return;
      ok = tapWalk.destination(live.x,live.z,tree);
    }
    if (!ok) tapWalk.showBlocked68(live.x,live.z);
  };
  // Keep the order of simulation steps identical across frame rates. Each district
  // may request a save, but at most one sound is played per display frame.
  const notices = Array(8).fill(null), idle = { x: 0, y: 0 };
  function advanceCampWorld(dt, input) {
    const before = o.distance;
    campRailStockStep179(n, dt, HarborLogic.sailing(n) ? idle : input, h, railView, northView38);
    if(n.iskra) n.iskra.step(dt);
    campEmpireTick70(n, dt);
    campLinkTick151(n, dt);
    if (RiverLogic.tick(n, dt)) notices[7] = RiverLogic.info(n).noticeKey || "save";
    if (SettlementLogic.tick(n, dt)) notices[6] = SettlementLogic.info(n).eventKey || notices[6] || "save";
    if (HarborLogic.tick(n, dt)) notices[5] = HarborLogic.info(n).noticeKey || "save";
    if (WharfLogic.tick(n, dt)) notices[4] = WharfLogic.info(n).eventKey || notices[4] || "save";
    if (RailLogic.tick(n, dt)) notices[3] = RailLogic.info(n).eventKey || notices[3] || "save";
    if (LodgeLogic.tick(n, dt)) notices[2] = LodgeLogic.info(n).eventKey || notices[2] || "save";
    if (FactoryLogic.tick(n, dt)) notices[1] = FactoryLogic.info(n).eventKey || notices[1] || "save";
    if (ForestLogic.tick(n, dt)) notices[0] = ForestLogic.info(n).eventKey || notices[0] || "save";
    t.stats.distance += o.distance - before;
  }
  const districts=watchScene(estateWords,M,()=>{
    h.nextDrawAt=0;h.lastDrawAt=null;viewTime=0;
    h.autoResolution.reset(true);G.reset();W=performance.now();
  });
  // Starting the transfer before the pass is in view avoids a pause on
  // the walking path. On a fast trip without signal, keep the last good
  // frame until the requested district can be drawn.
  function preparingDistrict() {
    if(districts.waiting) return true;
    if(!riverScene.draw) {
      if(riverOpen()) {
        districts.show(riverScene,estateWords("Речная долина","River Valley"));
        return true;
      }
      if(!firstRiver && !riverRequested && n.campJournal.stamped>=3) {
        riverRequested=true;riverScene.prepare();
      }
    }
    if(seaView.site==="mill") return false;
    if(!mineScene.draw) {
      const observer=seaView.site==="boom" && h.lookAt || o;
      if(passInView(observer,n.mine184?.yard?.level)) {
        districts.show(mineScene,estateWords("Каменный перевал","Stone Pass"));
        return true;
      }
      if(!firstMine && !mineRequested && (n.campJournal.stamped>=9 || n.forestLine38?.rail ||
         observer.z< -36 && observer.x<4)) {
        mineRequested=true;mineScene.prepare();
      }
    }
    if(!portScene.draw) {
      if(seaView.offshore || campPortReady160(n) && campPortInView160(n)) {
        districts.show(portScene,estateWords("Соляная бухта","Saltwind Bay"));
        return true;
      }
      if(!firstPort && !portRequested && (canJoin(n) || campPortReady160(n))) {
        portRequested=true;portScene.prepare();
      }
    }
    return false;
  }
  let riverRequested=false,mineRequested=false,portRequested=false;
  let qt = (N, tt) => {
    let at = campTrainCamera.worker54 || o;
    return Math.abs(N - at.x) < 14 && Math.abs(tt - at.z) < 16;
  }, It = (N) => {
    requestAnimationFrame(It);
    if (campReachSawAudio43(h.reachView43, !document.hidden && riverHiddenAt === null && !gpuUnavailable && !meadowPlan.active && !n.trailActive && !z && J > 0 && !b.sheetOpen && !rh2.open && !estateAtlas.open && !estateAtlas.mill.open), document.hidden || riverHiddenAt !== null) return;
    if((!riverScene.draw || !mineScene.draw || !portScene.draw || districts.waiting) && preparingDistrict()) {
      if(W<N) W=N;
      return;
    }
    // The little tour borrows the camera, not a second scene. The fire
    // keeps burning, but workers, deadlines and the tutorial stay still.
    if (h.tour.active) {
      const dt=Math.min(.18,Math.max(0,(N-W)/1000));
      W=N;
      const painted=h.drawInterval(N,gpuUnavailable);
      if (painted>0 && !gpuUnavailable) {
        h.tour.step(Math.min(painted,.18));
        h.prepareCampCamera(dt,o);
        const ring=h.tour.ring;
        p.guide.update(painted,P,ring?.x||0,ring?.z||0,ring,!!ring);
        P+=dt;
        h.frame(Math.min(painted,.18),P,{x:o.x,z:o.z,vx:0,vz:0,rot:o.rot,
          speed:0,max:o.maxSpeed(),chop:false,axeAngle:0,tired:false,down:0},true);
      }
      return;
    }
    if (lodge?.active) {
      const elapsed=Math.min(.18,Math.max(0,(N-W)/1000));
      W=N;
      const paused=b.sheetOpen||gpuUnavailable||campDialogOpen();
      const painted=h.drawInterval(N,paused);
      if(painted>0 && !paused && t.settings.quality==="auto" && u==="low" && h.autoResolution.sample(painted)) h.resize();
      lodge.tick(elapsed,painted,paused);
      if(!paused) {
        t.stats.playSec+=elapsed;
        if((F+=elapsed)>=nt.save.autosaveSec) {F=0;M();}
      }
      return;
    }
    if (meadowPlan.active) {
      p.quarryTrail.hide(), p.quarryFeedback.clear(), W = N, meadowPlan.draw();
      return;
    }
    let tt = Math.min(0.25, (N - W) / 1e3);
    W = N;
    let j = Math.min(0.18, tt) * J;
    P += j, tapWalk.path.length && tapWalk.isBlocked() && tapWalk.cancel(), H && (h.zoom += (1 - h.zoom) * Math.min(1, tt * 3), Math.abs(1 - h.zoom) < 5e-3 && (h.zoom = 1, H = !1)), n.rifleBlocked = z || seaView.active || !!n.hearthView36 || document.hidden || gpuUnavailable || b.sheetOpen || estateAtlas.open || estateAtlas.mill.open || rh2.open || meadowPlan.active || !!tapWalk.tree || !!n.journeyWalk?.site || HarborLogic.sailing(n);
    let bt = Math.max(1, Math.ceil(j / (1 / 30)));
    for (let xt = 0; xt < bt; xt++) {
      let wt = j / bt, Ot = { x: 0, y: 0 };
      z || (f ? Ot = x.input(wt) : seaView.active || b.sheetOpen || rh2.plan?.open || estateAtlas.open || estateAtlas.mill.open || (Ot = crossGuide165.read(viewInput(m.read(N), h.controlYaw), wt)));
      if (!z) advanceCampWorld(wt, Ot);
    }
    if (notices.some(Boolean)) {
      M();
      const soundEvent = notices.find(key => key && key !== "save");
      if (notices[7] || notices[6] || notices[5] || notices[3] || notices[1] || notices[0]) n.estateGroundDelay = 0;
      notices.fill(null);
      playEstateEvent(soundEvent, h, p, o);
    }
    n.pastures.pens.length && Math.abs(meadowNow() - n.pastures.clock) >= 1e3 && Meadow.advance(n), !z && !b.sheetOpen && !rh2.open && !estateAtlas.open && meadowPlan.harvest(j) && (F = nt.save.autosaveSec), t.stats.playSec += tt, viewTime += j, n.campOrders?.active && !z && !b.sheetOpen && !rh2.open && !estateAtlas.open && !meadowPlan.active && !HarborLogic.sailing(n) && campOrderDeliver(n) && M(), precisionStrike.tick(), riverBench.tick(N), foremanBoard.tick(N), ferryDeck.tick(N), telegraph.tick(N), cabinetPress.tick(N), yardDesk38.tick(N), fieldbook.tick(N), rangerTasks.tick(N), travois.tick(N), northControl38.tick(), forestDesk40.tick(), empireDesk70.tick(N), railLinkDesk151.tick(N), crossGuide165.tick(N), westWalk166.tick(N), cartDesk167.tick(N), freightMap169.tick(N), floorArt175.tick(N), cordonDressing200.tick(), joinDesk41.tick(), breadDesk42.tick(), raftDesk43.tick(), innDesk44.tick(), rideControl39.tick(N), cooksite.tick(N), habitat38.tick(N), outingDesk39.tick(N), marketDesk40.tick(N), trailScope.tick(N), h.rangerBoard36.tick(N);
    marketBell.tick();
    const seaBlocked=!!(z || f || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campTrainCamera.active);
    shipRoute.tick(j,seaBlocked);
    seaView.tick(j,seaBlocked);
    const reading = b.sheetOpen && (b.sheetKind === "camp-journal" || b.sheetKind === "settings" || b.sheetKind === "photo-book" || b.sheetKind === "chronicle" || b.sheetKind==="expedition" || b.sheetKind==="trail-book");
    const auto = t.settings.quality === "auto" && !reading && b.sheetKind !== "camp-photo" && !document.hidden;
    if(!n.iskra && n.heroKind==="goblin" && n.trailCareer?.search?.badges[0] && !n.trailCareer.search.rest && !z) inviteDog();
    let painted = h.drawInterval(N, reading);
    if (painted > 0) {
      if (auto && u === "low" && h.autoResolution.sample(painted)) h.resize();
      if(seaView.site!=="mill") tapWalk.marks.paint(tapWalk.path, o), h.woodlandBirds.draw(viewTime, P, z || b.sheetOpen || meadowPlan.active || rh2.open || estateAtlas.open || estateAtlas.mill.open), h.yardView38.tick(viewTime), quarryView.tick(viewTime), h.travoisView.tick(viewTime), habitat38.updateWorld(viewTime), outingView39.tick(), marketView40.tick(), civicView41.tick(), breadMarketView42.tick(), wharfView43.tick(), campStoreView44(wharfView43), breadView42.update(), reachView43.update(p.vfx), innView44.tick(), joinView41.update(), timberDepot38.tick(viewTime), drawRiver(viewTime), railView.update(viewTime), campCedarNorthCrossover97(h, n, railView), campUpdateLinkArt151(h, n), northView38.update(viewTime), forestView40.update(), empireView70.update(j, p), campTrainCamera.tick(), worksView.update(viewTime), campAtelierAudio(worksView, viewTime), forestView.update(viewTime);
      z || (((n.estateGroundDelay = (n.estateGroundDelay || 0) - j) <= 0 || n.estateCommitted) && (estateGround(n), n.estateGroundDelay = 0.5), estateUpdateTrack(n, j), n.estateCommitted && (n.estateCommitted = !1, M())), meadowView.update(viewTime), campVillageLamps190(h, n, campDayFrame190(h, n));
      if(seaView.site!=="mill") campMinePaint184(h,n,viewTime);
      unlockPump195(N), campMineHUD184(b, n, mineButton184, !!(f || z || b.sheetOpen || rh2.open || estateAtlas.open), viewTime), seaView.site!=="mill" && campPortReady160(n) && (campPortInView160(n) || seaView.offshore || h.campPortView160) && portScene.draw?.(h,n,viewTime), portOffice160.hidden = !!(f || z || b.sheetOpen || rh2.open || estateAtlas.open || !campPortNear160(n) || n.expedition?.started && !n.port160.open), portOffice160.hidden || campTownText46(portOffice160.querySelector("span"), n.expedition?.started ? estateWords("Морские рейсы","Sea contracts") : campPortAtPlan172(n) && campPortLevel172(n.port160) < 3 ? estateWords("Чертёж порта", "Port blueprint") : estateWords("Морской порт", "Sea port")), b.sheetKind === "seaPort160" && (b.portDeskT160 = (b.portDeskT160 || 0) - viewTime) <= 0 && (b.portDeskT160 = 0.25, b.refreshSeaPort160?.()), z || campJournal.tick(viewTime), estateAtlas.tick(viewTime, campTrainCamera.active || z || b.sheetOpen || rh2.open || estateAtlas.open || rh2.plan?.open || HarborLogic.sailing(n)), meadowPlan.tick(z || b.sheetOpen || rh2.open || estateAtlas.open || rh2.plan?.open || HarborLogic.sailing(n)), rh2.suppressed = z || b.sheetOpen || seaView.active || !!((n.expedition?.started || n.port160?.open) && expeditionZone(n)), rh2.update(viewTime), rh2.tracking && n.estateFollow && (n.estateFollow = "", n.estateWaypoint = null), p.riverFollowing = rh2.tracking, b.sheetKind === "sort52" && (b.sortTime52 = (b.sortTime52 || 0) - viewTime) <= 0 && (b.sortTime52 = 0.24, b.drawSort52?.()), b.slipWalk59 && campPlankSlipArrival59(b, n, tapWalk, z || f || b.sheetOpen || rh2.open || estateAtlas.open || estateAtlas.mill.open || meadowPlan.active || campDialogOpen()), b.sheetKind === "plank-slip59" && (b.slipTime59 = (b.slipTime59 || 0) - viewTime) <= 0 && (b.slipTime59 = 0.35, b.sheet?.refreshSlip59?.()), b.sheetKind === "furniture58" && (b.lotTime58 = (b.lotTime58 || 0) - viewTime) <= 0 && (b.lotTime58 = 0.35, b.sheet?.refreshLot58?.()), (b.sheetKind === "hut" || b.sheetKind === "campTill51") && (b.crewRefreshTime = (b.crewRefreshTime || 0) - viewTime) <= 0 && (b.crewRefreshTime = 0.4, b.sheetKind === "campTill51" ? b.refreshCampTill51?.() : b.refreshCrew?.()), b.sheetKind === "workbench" && (b.campGearTime = (b.campGearTime || 0) - viewTime) <= 0 && (b.campGearTime = 0.4, b.refreshGear?.()), b.sheetKind === "workbench" && !n.isBuilt("workbench") && b.closeSheet(), p.hold = z, h.prepareCampCamera(viewTime, o), p.update(viewTime, P, qt), p.quarryFeedback.tick(n.rifleBlocked || rh2.plan?.open || campTrainCamera.active || document.hidden), p.quarryTrail.tick(n.rifleBlocked || rh2.plan?.open || campTrainCamera.active || document.hidden), b.setCoins(Math.max(0, n.coins - p.walletPending)), b.setHearts(Ce.has(n) ? Ce.hearts(n) : null), b.setGems(Ce.gems(n));
      {
        let xt = Ce.merchant(n);
        if (xt && xt.state === "wait") {
          let wt = h.m3.merchantSpot();
          b.setDecline(Math.hypot(o.x - wt.x, o.z - wt.z) < 4.5);
        } else b.setDecline(!1);
      }
      campDailyPulse69(n, b, z, N, dailyClock69), b.revealCoins(n.coins > 0 || n.stats.sold > 0 || n.stats.firstBuild >= 0), h.frame(viewTime, P, { x: o.x, z: o.z, vx: o.vx, vz: o.vz, rot: o.rot, speed: o.speed, max: o.maxSpeed(), chop: n.axe.active, axeAngle: n.axe.angle, tired: n.bagFull(), down: au() }, !0), b.showHand(!z && !n.estateLessons.off && touchControls.matches && !b.sheetOpen && !rh2.open && !estateAtlas.open && !m.movedOnce && !f && n.stats.sold === 0 && t.stats.distance < 2 && N - ot > nt.joystick.handDelay * 1e3), !reading && G.sample(painted);
      viewTime = 0;
    }
    F += tt, F >= nt.save.autosaveSec && (F = 0, z || M()), G.governor(tt, auto && u !== "low") && (d++, u = cA(u), V());
  };
  h.snapCamera(), requestAnimationFrame((N) => {
    W = N, requestAnimationFrame(It);
  }), vo(1);
  let ie = document.getElementById("boot");
  i && (i.textContent = St("boot.ready")), setTimeout(() => {
    ie?.classList.add("hide"), setTimeout(() => ie?.remove(), 600);
  }, 150), M(), (recovered || l > 0 || arrival.notes.length || r >= 60 && arrival.report && (arrival.report.northCappedSeconds || arrival.report.income || arrival.report.boards || arrival.report.guests || arrival.report.meals || arrival.report.pantry || arrival.report.nurseryLogs || arrival.report.avenueTrees || arrival.report.freightSaw || arrival.report.freightStored || arrival.report.stocked50 || arrival.report.kits50 || arrival.report.orders50)) && campAwayView46(b, l, () => {
  }, arrival.notes, arrival.report, recovered);
  let Z = l > 0;
}
var TrailLogic = (() => {
  let fares = { meadow: 2400, ridge: 4200 }, spots = { gate: { x: -129.6, z: -29.6 }, hall: { x: -140.1, z: -29.7 }, desk: { x: -133.6, z: -29.6 } }, sites = Object.entries(spots), costs = [{ beams: 14, brackets: 4, leather: 6, coins: 1600 }, { beams: 24, brackets: 8, leather: 10, coins: 4800 }], natural = (v, max = Number.MAX_SAFE_INTEGER) => Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0, active = /* @__PURE__ */ new WeakMap(), expansionMs = 12 * 36e5, emptyPaid = () => ({ beams: 0, brackets: 0, leather: 0, coins: 0 });
  function capacity(d) {
    return d.stage === 2 ? 6 + 2 * d.expansions : 2;
  }
  function fareFor(d, route) {
    return d.stage === 2 ? fares[route] + (route === "ridge" ? 210 : 120) * d.expansions : 1200;
  }
  function costFor(d) {
    if (d.stage < 2) return costs[d.stage];
    let n = d.expansions;
    return { beams: 12 + 2 * n, brackets: 4 + n, leather: 4 + n, coins: 3600 + 900 * n };
  }
  function reserveFor(g, key) {
    if (!g.isBuilt("gate_oak")) return 0;
    let d = ForestLogic.visual(g)?.trail;
    if (!d || d.finish || d.stage === 1 && d.total < 3) return 0;
    let p = d.paid;
    return supplyTarget(g) !== "trail" && !p.coins && !p.beams && !p.brackets && !p.leather ? 0 : Math.min(4, Math.max(0, costFor(d)[key] - p[key]));
  }
  function restore(raw = {}) {
    let s = raw || {}, stage = natural(s.stage, 2), expansions = stage === 2 ? natural(s.expansions) : 0, d = { stage, expansions }, cost = costFor(d), paid = emptyPaid();
    for (let k of Object.keys(paid)) paid[k] = natural(s.paid?.[k], cost[k]);
    let parties = stage ? natural(s.parties, capacity(d)) : 0, cutLeft = Number.isFinite(s.cutLeft) ? natural(s.cutLeft, 18e5) : 18e5, route = stage === 2 && s.route === "ridge" ? "ridge" : "meadow", underway = stage === 2 && s.underway === "ridge" ? "ridge" : "meadow", finish = stage === 1 || stage === 2 && Object.keys(cost).every((k) => paid[k] === cost[k]) ? natural(s.finish) : 0, fare = natural(s.fare, fareFor(d, underway)) || fareFor(d, underway);
    return {
      ...d,
      paid,
      guide: stage > 0 && s.guide === !0,
      finish,
      clock: natural(s.clock) || meadowNow(),
      hallExitRequired: stage === 2 && (s.hallExitRequired === !0 || s.hallExitRequired == null && !Object.values(paid).some(Boolean)),
      cutLeft,
      route,
      underway,
      work: natural(s.work, underway === "ridge" ? 2 * 144e5 : 144e5),
      fare,
      parties,
      bank: parties ? natural(s.bank, parties * Math.floor(fareFor(d, "ridge") * 1.5)) : 0,
      total: natural(s.total),
      collected: natural(s.collected),
      watchTicket: stage && s.work > 0 && s.watchTicket === natural(s.total) + 1 && ["stag", "hind", "fawn"].includes(s.watchKind) ? s.watchTicket : 0,
      watchKind: ["stag", "hind", "fawn"].includes(s.watchKind) ? s.watchKind : "",
      watchLog: s.watchLog && Number.isSafeInteger(s.watchLog.group) && s.watchLog.group > 0 && s.watchLog.group <= natural(s.total) && ["stag", "hind", "fawn"].includes(s.watchLog.kind) ? { group: s.watchLog.group, kind: s.watchLog.kind, bonus: natural(s.watchLog.bonus) } : null
    };
  }
  function get(g) {
    let f = ForestLogic.visual(g);
    return !f || f.stage !== 2 ? null : (f.trail || (f.trail = restore()), f.trail);
  }
  function currentRoute(d) {
    return d.work ? d.underway : d.route;
  }
  function tourTime(d) {
    return d.total === 0 ? 9e4 : currentRoute(d) === "ridge" ? 2 * 144e5 : 144e5;
  }
  let watchSpot = { x: -134.55, z: -31.4 };
  function watchNear(g) {
    let h = g.world.hero;
    return Math.hypot(h.x - watchSpot.x, h.z - watchSpot.z) < 2.15;
  }
  function watchSubject(d) {
    let kinds = d.stage === 2 ? ["stag", "hind", "fawn"] : ["stag", "hind"];
    return kinds[(d.total + (d.stage === 2 && currentRoute(d) === "ridge" ? 1 : 0)) % kinds.length];
  }
  function watchPlace(d) {
    return (d.total + (currentRoute(d) === "ridge" ? 2 : 0)) % 3;
  }
  function watchLeft(d) {
    return Math.max(0, tourTime(d) - d.work);
  }
  function watchBonus(d) {
    return Math.floor((d.work ? d.fare : fareFor(d, d.route)) * 0.5);
  }
  function sight(g, group, place, kind) {
    let d = get(g);
    return !d || !watchNear(g) || (advance(d, Math.max(d.clock, meadowNow())), !d.stage || !d.guide || d.parties >= capacity(d) || d.total + 1 !== group || d.watchTicket || watchPlace(d) !== place || watchSubject(d) !== kind) ? !1 : (d.work || (d.underway = d.route, d.fare = fareFor(d, d.route)), d.watchKind = kind, d.watchTicket = group, d.work = Math.max(d.work, tourTime(d) - 12e3), !0);
  }
  function tours(d, elapsed) {
    if (!d.stage || !d.guide || elapsed <= 0) return !1;
    let cap = capacity(d);
    if (d.parties >= cap) return !1;
    d.work || (d.underway = d.route, d.fare = fareFor(d, d.route));
    let left = Math.max(0, tourTime(d) - d.work);
    if (elapsed < left)
      return d.work += elapsed, !1;
    if (d.watchTicket === d.total + 1) {
      let bonus = Math.floor(d.fare * 0.5);
      d.bank += bonus, d.watchLog = { group: d.watchTicket, kind: d.watchKind, bonus };
    }
    if (d.watchTicket = 0, d.watchKind = "", elapsed -= left, d.bank += d.fare, d.parties++, d.total++, d.work = 0, d.parties < cap && elapsed > 0) {
      d.underway = d.route, d.fare = fareFor(d, d.route);
      let duration = tourTime(d), groups = Math.min(cap - d.parties, Math.floor(elapsed / duration));
      d.parties += groups, d.total += groups, d.bank += groups * d.fare, d.parties < cap && (d.work = elapsed - groups * duration);
    }
    return !0;
  }
  function advance(d, now) {
    if (now < d.clock) return !1;
    let changed = !1;
    if (d.finish && d.finish <= now) {
      tours(d, Math.max(0, d.finish - d.clock)), d.clock = Math.max(d.clock, d.finish), d.stage === 2 ? d.expansions++ : d.stage = 2, d.finish = 0, d.paid = emptyPaid(), d.hallExitRequired = !0, changed = !0;
      let contact = active.get(d);
      contact?.area === "hall" && (contact.leaveHall = !0);
    }
    let completed = tours(d, now - d.clock);
    return d.clock = now, completed || changed;
  }
  function assign(g, on2) {
    let d = get(g);
    if (!d || !d.stage || d.guide === on2) return !1;
    ForestLogic.offline(g);
    let at = meadowNow(), forest = ForestLogic.visual(g);
    return advance(d, at), on2 ? (d.cutLeft = forest.nextCut ? natural(forest.nextCut - at, 18e5) : 18e5, forest.nextCut = 0) : forest.nextCut = at + d.cutLeft, d.guide = on2, !0;
  }
  function chooseRoute(g, route) {
    let d = get(g);
    return !d || d.stage !== 2 || !["meadow", "ridge"].includes(route) || d.route === route ? !1 : (advance(d, meadowNow()), d.route = route, !0);
  }
  function contribute(g, d, now) {
    if (d.finish || d.stage === 1 && d.total < 3) return !1;
    let c = costFor(d), p = d.paid;
    return estateFund(g, estateSite(g, "trail", d), 0.42) ? (Object.keys(c).every((k) => p[k] === c[k]) && (d.stage ? d.finish = now + (d.stage === 2 ? expansionMs : 1296e5) : (d.stage = 1, d.guide = !0, d.paid = { beams: 0, brackets: 0, leather: 0, coins: 0 })), !0) : !1;
  }
  function tick(g, dt) {
    let d = get(g);
    if (!d) return !1;
    let wall = meadowNow(), now = wall < d.clock && Number.isFinite(dt) && dt > 0 ? d.clock + dt * 1e3 : wall, change = advance(d, now), h = g.world.hero, state = active.get(d);
    if (h.x > -125 && (d.hallExitRequired = !1), h.x > -125 || g.walkingToPoint || g.heroLocked())
      return state && (state.area = "", state.time = 0, h.x > -125 && (state.leaveHall = !1)), change;
    state || (state = { area: "", time: 0 }, active.set(d, state));
    let area = "";
    for (let [key, spot] of sites) {
      let p = key === "gate" && !d.stage ? estateFront.trail : spot, dx2 = h.x - p.x, dz = h.z - p.z;
      if (dx2 * dx2 + dz * dz < 1.35 * 1.35) {
        area = key;
        break;
      }
    }
    return area !== "hall" ? (state.leaveHall = !1, d.hallExitRequired = !1) : d.hallExitRequired && (state.leaveHall = !0), !area || state.area !== area ? (state.area = area, state.time = 0, change) : area === "hall" && d.stage === 1 && d.finish ? (d.finish = Math.max(now, d.finish - dt * 1296e5 / 32), advance(d, now) || campGuestSavePulse(state, dt) || change) : (state.time += dt, state.time < 0.42 ? change : (state.time = 0, area === "desk" && d.bank ? (g.coins += d.bank, g.stats.earned += d.bank, d.collected += d.bank, d.bank = 0, d.parties = 0, !0) : !state.leaveHall && area === (d.stage ? "hall" : "gate") && contribute(g, d, now) || change));
  }
  let wait = (ms2, ru2) => {
    if (ms2 <= 9e4) return Math.ceil(Math.max(0, ms2) / 1e3) + (ru2 ? " с" : "s");
    let m = Math.max(0, Math.ceil(ms2 / 6e4));
    return m < 60 ? m + (ru2 ? " мин" : " min") : Math.floor(m / 60) + (ru2 ? " ч" : "h") + (m % 60 ? " " + m % 60 + (ru2 ? " мин" : "m") : "");
  };
  function info(g) {
    let d = get(g);
    if (!d) return null;
    let ru2 = qa() === "ru", w = (a, b) => ru2 ? a : b, now = Math.max(d.clock, meadowNow()), cap = capacity(d), build = !d.finish && (!d.stage || d.stage === 1 && d.total >= 3 || d.stage === 2 && d.guide), target = spots.desk, objective, detail, progressText, level = w("Расширение ", "Expansion ") + (d.expansions + 1), timeline = d.finish ? (d.stage === 2 ? level : w("Гостевой дом", "Guest hall")) + " · " + wait(d.finish - now, ru2) : d.stage === 2 ? w("Касса на ", "Desk capacity · ") + cap + w(" групп. Следующее расширение добавит два места и повысит плату за прогулки.", " groups. The next expansion adds two places and raises tour fares.") : w("Три экскурсии откроют стройку гостевого дома. Помогите плотникам у крыльца, чтобы быстрее принять первых постояльцев.", "Three tours unlock the guest hall. Work with the carpenters at the porch to welcome overnight guests sooner.");
    if (d.parties >= cap)
      objective = w("Забрать плату за прогулки", "Collect ticket money"), detail = w("Подойдите к столу у навеса. После сбора выручки можно принять следующие группы.", "Visit the desk by the hide to collect the takings and welcome more groups.");
    else if (build) {
      let c = costFor(d), p = d.paid;
      target = d.stage ? spots.hall : estateFront.trail, objective = d.stage === 2 ? w("Гостевой дом · ", "Guest hall · ") + level : d.stage ? w("Построить гостевой дом", "Build the guest hall") : w("Открыть егерскую тропу", "Open the wildlife trail"), detail = w("Подойдите к площадке. Бригада примет балки и скобы с речного склада, кожу из рюкзака или с кордона и монеты.", "Visit the site with beams, brackets, coins and leather from your pack or the outpost."), d.stage === 2 && (detail = w("Внесите материалы у гостевого дома. Через 12 ч касса вместит ", "Contribute at the guest hall. In 12h the desk will hold ") + (cap + 2) + w(" групп. Плата за короткую прогулку вырастет до ", " groups. The short walk will pay ") + (fareFor(d, "meadow") + 120) + w(" монет.", " coins.")), progressText = w("Балки ", "Beams ") + p.beams + "/" + c.beams + w(" · скобы ", " · brackets ") + p.brackets + "/" + c.brackets + w(" · кожа ", " · leather ") + p.leather + "/" + c.leather + w(" · монеты ", " · coins ") + p.coins + "/" + c.coins, d.stage || (timeline = w("За воротами — олений луг. Встречайте группы у навеса и забирайте выручку в кассе.", "Beyond the gate is the deer meadow. Meet visiting groups at the hide and collect the takings at the desk."));
    } else d.finish ? (objective = d.stage === 2 ? w("Расширение гостевого дома", "Expanding the guest hall") : w("Строится гостевой дом", "Building the guest hall"), detail = timeline, target = d.bank ? spots.desk : null) : d.guide ? (objective = d.stage < 2 ? w("Группа на тропе", "Tour in progress") : currentRoute(d) === "ridge" ? w("Группа на дальнем лугу", "Group at the far meadow") : w("Группа у навеса", "Group at the hide"), d.bank || (target = null), detail = w("До возвращения группы ", "Group returns in ") + wait(tourTime(d) - d.work, ru2) + w(". Выручку можно забрать у навеса.", ". Collect the takings at the observation hide.")) : (objective = w("Назначить проводника", "Assign the guide"), target = null, detail = w("Выберите «На тропу». Лесничий отложит рубку и поведёт гостей к оленям. При смене работы пройденная часть экскурсии сохранится.", "Choose Guide to send the ranger from logging to the deer meadow. Tour progress is kept between shifts."));
    progressText || (progressText = w("Экскурсии · ", "Tours · ") + d.total + w(" · в кассе ", " · takings ") + d.bank + w(" монет", " coins"));
    let glance = d.finish ? wait(d.finish - now, ru2) : d.bank ? w("В кассе · ", "Ticket desk · ") + d.bank : d.guide ? w("Группа · ", "Tour · ") + wait(tourTime(d) - d.work, ru2) : objective;
    return { unlocked: !0, title: w("Егерская тропа", "Wildlife trail"), objective, detail, progressText, timeline, glance, target, canChoose: !1 };
  }
  return { watchSpot, watchNear, watchPlace, watchSubject, watchLeft, watchBonus, sight, costs, get, restore, tick, advance, info, assign, chooseRoute, currentRoute, spots, capacity, fareFor, costFor, reserveFor, expansionMs, buildMs: 1296e5 };
})(), trailModelCache = /* @__PURE__ */ new Map(), trailWorldStages = /* @__PURE__ */ new WeakMap(), trailDesks = [[-128.9, -28.1], [-134.7, -30.5], [-140.9, -30.6]], trailRails = [[-144.1, -36.1], [-141.7, -36.6], [-139.5, -37.5], [-137.4, -37.7]];
function trailModel(key) {
  return trailModelCache.has(key) || trailModelCache.set(key, loadRiverAsset("q:" + key).catch((e) => {
    throw trailModelCache.delete(key), e;
  })), trailModelCache.get(key);
}
function trailFieldGlasses() {
  let b = new CampTimberBatch();
  for (let x of [-0.08, 0.08])
    b.box(x, 0, 0, 0.106, 0.106, 0.17, "#334d46"), b.box(x, 0, 0.077, 0.12, 0.12, 0.059, "#b49a63"), b.box(x, 0, 0.112, 0.088, 0.084, 0.012, "#8dbfc1"), b.box(x, 0, -0.087, 0.076, 0.076, 0.043, "#2c3731");
  return b.box(0, 0, -6e-3, 0.09, 0.042, 0.044, "#b69a66"), b.mesh("field-glasses");
}
function trailGuestKit(ch2, i) {
  let b = new CampTimberBatch(), height = i === 2 ? 0.88 : 1;
  if (i !== 3) {
    let coat = i === 0 ? "#466557" : i === 1 ? "#b66d42" : "#558491";
    b.box(0, 0.63, -0.16, 0.28, 0.3, 0.16, coat), b.box(0, 0.765, -0.18, 0.302, 0.104, 0.17, "#b89a65"), b.box(0, 0.615, -0.246, 0.025, 0.19, 0.027, "#684c35"), b.box(0, 0.638, -0.265, 0.052, 0.05, 0.02, "#d7b474");
    for (let side of [-1, 1]) b.box(side * 0.108, 0.69, 0.124, 0.033, 0.26, 0.03, "#aa8658", side * 0.12);
    let mesh = b.mesh("daypack");
    mesh.scale.setScalar(height), ch2.body.add(mesh);
  }
  if (ch2.field33 = { arms: riverArmPair(ch2), glass: i === 1 || i === 2 ? trailFieldGlasses() : null, pos: new T(), placed: !1 }, i === 0) {
    let map = new CampTimberBatch();
    for (let side of [-1, 1])
      map.box(side * 0.107, 0, 0, 0.217, 0.023, 0.252, "#eddeae", side * 0.078), map.box(side * 0.137, 0.015, -0.035, 0.088, 0.01, 0.024, "#899469", side * 0.28), map.box(side * 0.064, 0.018, 0.033, 0.072, 9e-3, 0.019, "#9d8055", -side * 0.28);
    ch2.field33.map = map.mesh("rangers-folding-map"), ch2.field33.map.visible = !1, ch2.body.add(ch2.field33.map);
  } else if (i < 3) {
    let mug = new CampTimberBatch();
    mug.box(0, 0, 0, 0.105, 0.11, 0.1, "#d3c49c"), mug.box(0, 0.059, 0, 0.078, 8e-3, 0.074, "#8a6044"), mug.box(0.058, 0, 0, 0.036, 0.041, 0.03, "#dfcea8"), ch2.field33.cup = mug.mesh("enamel-cup"), ch2.field33.cup.visible = !1, ch2.body.add(ch2.field33.cup);
  }
  ch2.field33.glass && (ch2.field33.glass.visible = !1, ch2.body.add(ch2.field33.glass));
}
function trailHospitality(view) {
  let ledger = new CampTimberBatch();
  ledger.box(-0.09, 1.031, 0.045, 0.53, 0.048, 0.32, "#624c37");
  for (let side of [-1, 1]) {
    ledger.box(-0.09 + side * 0.121, 1.063, 0.045, 0.232, 0.024, 0.29, "#f3daa6", side * 0.045);
    for (let i = 0; i < 3; i++) ledger.box(-0.09 + side * 0.121, 1.08, -0.048 + i * 0.067, 0.15, 7e-3, 0.01, "#9c8b6a");
  }
  ledger.box(0.302, 1.08, 0.03, 0.044, 0.155, 0.055, "#526b5d"), ledger.box(0.302, 1.15, 0.03, 0.055, 0.034, 0.065, "#bd9766");
  let desk = ledger.mesh("guest-register");
  view.put(view.root, desk, -134.7, 0, -30.54);
  let pouch = new CampTimberBatch();
  for (let i = 0; i < 3; i++)
    pouch.box(0.23 + i * 0.075, 1.061, 0.14, 0.085, 0.045, 0.095, "#cd9c48"), pouch.box(0.23 + i * 0.075, 1.095, 0.14, 0.083, 0.018, 0.091, "#e6c77a");
  let coins = pouch.mesh("ticket-takings");
  view.put(view.root, coins, -134.7, 0, -30.54);
  let tea = new CampTimberBatch();
  tea.box(0, 1.024, 0, 0.74, 0.046, 0.32, "#a36a44"), tea.box(-0.18, 1.19, -0.015, 0.17, 0.28, 0.17, "#586e62"), tea.box(-0.18, 1.341, -0.015, 0.16, 0.042, 0.16, "#cdab72"), tea.box(-0.18, 1.379, -0.015, 0.068, 0.036, 0.07, "#65523c"), tea.box(-0.3, 1.222, -0.015, 0.09, 0.036, 0.047, "#b8945a"), tea.box(-0.333, 1.165, -0.015, 0.035, 0.124, 0.04, "#b8945a"), tea.box(-0.28, 1.1, -0.015, 0.1, 0.032, 0.04, "#b8945a");
  for (let x of [0.05, 0.225])
    tea.box(x, 1.103, 0.034, 0.119, 0.12, 0.119, "#d8c8a0"), tea.box(x, 1.166, 0.034, 0.092, 9e-3, 0.091, "#835532"), tea.box(x + 0.071, 1.11, 0.034, 0.044, 0.053, 0.035, "#e1d1a7");
  let tray = tea.mesh("lodge-tea-service");
  view.put(view.root, tray, -140.9, 0, -30.65);
  let panel = new CampTimberBatch();
  panel.box(0, 0.55, 0, 0.085, 1.08, 0.095, "#957248"), panel.box(0, 1, 0, 0.67, 0.47, 0.075, "#b99562"), panel.box(0, 1, 0.045, 0.596, 0.398, 0.035, "#35564d"), panel.box(-0.052, 0.981, 0.07, 0.26, 0.09, 0.018, "#e3bf83"), panel.box(0.082, 1.031, 0.073, 0.067, 0.17, 0.018, "#e3bf83", -0.4), panel.box(0.14, 1.083, 0.073, 0.108, 0.055, 0.022, "#e3bf83");
  for (let x of [-0.146, 0.01]) panel.box(x, 0.9, 0.071, 0.024, 0.13, 0.017, "#d9be91", -0.1);
  panel.box(0.088, 1.114, 0.075, 0.019, 0.12, 0.015, "#dabb8b", 0.52), panel.box(0.098, 1.135, 0.074, 0.017, 0.067, 0.012, "#dabb8b", -0.33), trailMeadowFlowers(view);
  let sign = panel.mesh("woodland-trailhead");
  return view.put(view.root, sign, -131.3, 0.07, -30.39, -0.16), { desk, coins, tray, sign };
}
function trailTurn(ch2, yaw, dt, instant) {
  let delta = Math.atan2(Math.sin(yaw - ch2.body.rotation.y), Math.cos(yaw - ch2.body.rotation.y));
  ch2.body.rotation.y += instant ? delta : delta * Math.min(1, dt * 8);
}
var trailPartyStops = [
  [[-128, -29.54], [-128.92, -29.08], [-128.56, -30.07]],
  [[-132.4, -29.58], [-131.72, -29.14], [-131.57, -29.98]],
  [[-133.73, -30.88], [-133.11, -30.59], [-132.98, -31.18]],
  [[-136.1, -29.52], [-135.6, -29.1], [-135.38, -29.85]],
  [[-140.26, -30.25], [-139.6, -30.12], [-139.88, -29.54]],
  [[-128.66, -29.56], [-129.44, -29.15], [-129.58, -29.92]],
  [[-139.67, -27.36], [-139.08, -27.12], [-138.81, -27.7]],
  [[-144.41, -26.72], [-143.93, -26.29], [-143.7, -26.91]]
];
// A cropped visitor still moves along the path and arrives on time. Only
// sample the skeleton less often while out of frame. Catch up on the next
// visible frame or immediately on opening the camera.
function trailPoseStep(stage, actor, dt, photoSubject=false) {
  const hidden = stage.holdBackdrop || (!photoSubject && !actor.body.visible);
  let span = (actor.poseDelay || 0) + dt;
  if (hidden && span < .12) {
    actor.poseDelay = span;
    return 0;
  }
  actor.poseDelay = 0;
  return span;
}
function trailFieldParty(view, d, dt) {
  let quiet = view.fieldQuiet.matches, visitors = view.people, stage = d.stage, active = !!d.guide && d.parties < TrailLogic.capacity(d), left = TrailLogic.watchLeft ? TrailLogic.watchLeft(d) / 1e3 : 1 / 0, subject = TrailLogic.watchSubject ? TrailLogic.watchSubject(d) : "stag", animal = view.herd[subject === "fawn" ? 2 : subject === "hind" ? 1 : 0].node.position, seconds = d.work / 1e3, depart = active && (d.watchTicket || left <= 12), newParty = view.partyId !== d.total;
  view.partyId = d.total;
  let nearHide = Math.hypot(view.game.world.hero.x + 134.55, view.game.world.hero.z + 31.4) < 4.15, lodge = stage === 2, waiting = d.parties >= TrailLogic.capacity(d);
  view.hospitality33.coins.visible = !!d.bank, view.hospitality33.tray.visible = lodge;
  let stop = 0, pose = "gather";
  if (depart)
    left > 9 ? (stop = 2, pose = "spot") : left > 5.2 && lodge ? (stop = 4, pose = "tea") : (stop = 5, pose = "leave");
  else if (active)
    if (seconds < 2.4)
      stop = 0, pose = "gather";
    else if (seconds < 5.5)
      stop = 1, pose = "walk";
    else if (nearHide || seconds < 26)
      stop = 2, pose = "watch";
    else {
      let long = TrailLogic.currentRoute(d) === "ridge", walk = seconds % (long ? 66 : 47);
      walk < (long ? 30 : 19) ? (stop = 2, pose = "watch") : long && walk < 40 ? (stop = 6, pose = "walk") : long && walk < 53 ? (stop = 7, pose = "map") : lodge && walk > (long ? 57 : 33) ? (stop = 4, pose = "tea") : (stop = 3, pose = "map");
    }
  view.phase33 = active ? pose : waiting ? "receipts" : "closed", visitors.forEach((ch2, i) => {
    let host = i === 3;
    if (ch2.root.visible = host ? lodge || d.bank > 0 : active && (i !== 2 || lodge), !ch2.root.visible) {
      ch2.field33.placed = !1;
      return;
    }
    let kit = ch2.field33, pt2 = ch2.root.position, was = kit.placed, tx2, tz;
    host ? (tx2 = lodge ? -141.48 : -135.24, tz = lodge ? -30.58 : -30.68) : [tx2, tz] = trailPartyStops[stop][i];
    let place = !was || newParty && !host && Math.hypot(pt2.x - tx2, pt2.z - tz) > 9, dx2 = tx2 - pt2.x, dz = tz - pt2.z, dist = Math.hypot(dx2, dz);
    place && (pt2.set(tx2, 0.076, tz), kit.placed = !0);
    let speed = depart ? stop === 5 ? 2.35 : 1.72 : 1.15 + i * 0.05, moving = !place && dist > 0.04, step = moving ? Math.min(dist, dt * speed) : 0;
    step && (pt2.x += dx2 * step / dist, pt2.z += dz * step / dist);
    let observing = !host && (pose === "watch" || pose === "spot") && !moving, reading = !host && (pose === "map" || pose === "gather") && !moving, tea = host || pose === "tea" && !moving, lookX = animal.x, lookZ = animal.z;
    if (host)
      lookX = lodge ? -140.9 : -134.7, lookZ = lodge ? -30.65 : -30.54;
    else if (tea)
      lookX = -140.9, lookZ = -30.65;
    else if (!observing) {
      let p = trailPartyStops[stop][i === 0 ? 1 : 0];
      lookX = p[0], lookZ = p[1];
    }
    let yaw = moving ? Math.atan2(dx2, dz) : Math.atan2(lookX - pt2.x, lookZ - pt2.z);
    trailTurn(ch2, yaw, dt, place);
    const poseDt = trailPoseStep(view.stage, ch2, dt);
    if (!poseDt) return;
    ch2.play(moving ? "Walk" : "Idle", 0.18), ch2.mixer.update(poseDt * (moving ? Math.min(1.7, speed / 1.19) : quiet ? 0.22 : 1));
    let glasses = kit.glass, h = i === 2 ? 0.86 : 1, target = observing ? 1 : 0;
    kit.lift = place || quiet ? target : (kit.lift || 0) + (target - (kit.lift || 0)) * Math.min(1, poseDt * 5);
    let lift = kit.lift;
    glasses && (glasses.visible = lift > 0.02, glasses.scale.setScalar(h), glasses.position.set(0, (0.68 + 0.345 * lift) * h, (0.19 + 0.067 * lift) * h)), kit.map && (kit.map.visible = reading, kit.map.position.set(0, 0.77, 0.28), kit.map.rotation.x = -0.24);
    let sip = quiet ? 0.82 : 0.82 + 0.1 * Math.sin(view.time * 1.14 + i);
    if (kit.cup && (kit.cup.visible = tea && !moving, kit.cup.position.set(-0.13 * h, sip * h, 0.245 * h)), !kit.arms || Math.hypot(view.game.world.hero.x - pt2.x, view.game.world.hero.z - pt2.z) > 9 || !observing && !reading && !tea && lift < 0.035) return;
    let worldHand = (arm, x, y, z) => {
      kit.pos.set(x * h, y * h, z * h), ch2.body.localToWorld(kit.pos), riverGrip(kit.arms, arm, kit.pos.x, kit.pos.y, kit.pos.z);
    };
    if (glasses && lift > 0.035)
      for (let side of [-1, 1]) worldHand(side === -1 ? kit.arms.right : kit.arms.left, side * 0.107, 0.68 + 0.345 * lift, 0.19 + 0.067 * lift);
    else if (observing) {
      let t = quiet ? 0.55 : 0.5 + 0.5 * Math.sin(view.time * 0.69);
      worldHand(kit.arms.right, -0.15, 0.86 + t * 0.14, 0.49);
    } else if (reading && kit.map)
      worldHand(kit.arms.right, -0.176, 0.765, 0.273), worldHand(kit.arms.left, 0.176, 0.765, 0.273);
    else if (tea && kit.cup)
      worldHand(kit.arms.right, -0.157, sip, 0.23);
    else if (host && !moving) {
      let t = quiet ? 0 : Math.sin(view.time * 1.32) * 0.041;
      worldHand(kit.arms.right, -0.09, 0.96 + t, 0.3);
    }
  });
}
function trailHallJoinery(view) {
  let root = view.parts.guest_hall, panels = [];
  return root.traverse((mesh) => {
    if (!mesh.isMesh) return;
    let geo = mesh.geometry.clone(), points = geo.getAttribute("position"), src = geo.index, order = [];
    for (let i = 0, n = src ? src.count : points.count; i < n; i += 3) {
      let a = src ? src.getX(i) : i, b = src ? src.getX(i + 1) : i + 1, c = src ? src.getX(i + 2) : i + 2;
      order.push([Math.max(points.getY(a), points.getY(b), points.getY(c)), a, b, c]);
    }
    order.sort((a, b) => a[0] - b[0]);
    let indices = [], cuts = new Array(13).fill(0);
    for (let [height, a, b, c] of order) {
      indices.push(a, b, c);
      for (let k = 0; k < 13; k++) height < 0.34 + k * 0.335 && (cuts[k] = indices.length);
    }
    cuts[12] = indices.length, geo.setIndex(indices), mesh.geometry = geo, panels.push({ geo, cuts });
  }), panels;
}
function trailMeadowFlowers(view) {
  view.root.add(meadowBorder(new CampTimberBatch()));
}
var WildlifeTrailView = class _WildlifeTrailView {
  constructor(stage, game) {
    this.stage = stage, this.game = game, this.time = 0, this.retry = 0, this.peopleRetry = 0, this.fieldQuiet = matchMedia("(prefers-reduced-motion: reduce)");
  }
  put(parent, mesh, x, y, z, angle = 0) {
    return mesh.position.set(x, y, z), mesh.rotation.y = angle, parent.add(mesh), mesh;
  }
  terrain() {
    let mat = new _s({ color: 16777215 });
    this.hooves = [new te(0,0), new te(0,0), new te(0,0)];
    this.trailStage = { value: 0 }, mat.onBeforeCompile = (shader) => {
      shader.uniforms.herdXZ = {value:this.hooves};
      districtTextures(shader,this.stage);
      shader.uniforms.trailStage = this.trailStage, shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 trailPoint;`).replace("#include <begin_vertex>", `#include <begin_vertex>
trailPoint=(modelMatrix*vec4(position,1.)).xz;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
        varying vec2 trailPoint;
        uniform float trailStage;
        uniform vec2 herdXZ[3];
        ${districtSoil}
        float lineD(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));}
        float walkD(vec2 p,vec2 centre,vec2 radius){
          vec2 k=(p-centre)/radius;float t=length(k);
          return abs(t-1.)*max(t,.05)/max(length(k/radius),.01);
        }
      `).replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        vec2 p=trailPoint;float n=groundNoise(p*.39),f=groundNoise(p*2.1);vec2 boxEdge=abs(p-vec2(-139.,-31.))-vec2(13.7,12.2);
        if(max(boxEdge.x,boxEdge.y)>n*.8)discard;
        float path=lineD(p,vec2(-125.,-29.7),vec2(-134.,-29.6));
        path=min(path,lineD(p,vec2(-134.,-29.6),vec2(-140.1,-29.7)));
        path=min(path,lineD(p,vec2(-140.1,-29.7),vec2(-146.2,-33.8))+.20);
        vec3 grass=mix(vec3(.18,.34,.075),vec3(.35,.58,.14),n*.68+f*.32);
        vec3 soil=mix(vec3(.45,.31,.16),vec3(.62,.47,.26),n*.62+f*.38);
        if(trailStage>.5){
          float m=clamp((-133.65-p.x)/11.2,0.,1.);
          vec2 q=vec2(p.x,p.y-m*(1.-m)*(4.-8.*m));
          float loopD=walkD(q,vec2(-136.65,-26.85),vec2(3.,1.32));
          if(trailStage>1.5)loopD=min(loopD,walkD(q,vec2(-139.25,-26.85),vec2(5.6,1.75)));
          loopD=min(loopD,lineD(p,vec2(-133.1,-29.5),vec2(-133.65,-26.85)));
          float foot=1.-smoothstep(.10,.38,loopD+.17*(f-.5));
          grass=mix(grass,soil,foot*(.37+.25*n));
        }
        vec3 grove=pathWatercolour(p,mix(soil,grass,smoothstep(.47,1.11,path+.14*f)),n,f);
        ${hallShadows}
        vec4 diffuseColor=vec4(grove,1.);
      `);
    }, mat.customProgramCacheKey = () => "trail-meadow-paths-v13";
    let g = new Ft(new Zi(30, 26).rotateX(-Math.PI / 2), mat);
    g.receiveShadow = !0, this.put(this.root, g, -139, 0.068, -31);
    let rim = [[-150, -39], [-150.7, -35.4], [-151, -29], [-151, -24], [-148, -20], [-144, -18.5], [-140, -18.8], [-136, -18.5], [-132, -19], [-128, -19], [-129, -42], [-134, -43], [-139, -43.4], [-144, -42.9], [-149, -42.1]];
    this.root.add(this.stage.batches.track(Zu(rim.map(([x, z], i) => ({ x, z, s: 0.78 + 0.14 * (i % 4), rot: i * 1.64 })), "wildlife-fringe")));
    this.root.add(trailDesksMesh(new CampTimberBatch(), trailDesks, trailRails));
    this.plantUnderstory();
  }
  plantUnderstory() {
    let seed = 34463, random = () => (seed = seed * 16807 % 2147483647, seed / 2147483647), ferns = [], shrubs = [], patches = [[-130.7, -38.1], [-135.8, -36.7], [-143, -38.9], [-147.1, -32.8], [-146.5, -22.5], [-140.2, -21.5], [-133.8, -23.2], [-131.4, -25.3]];
    for (let i = 0; i < 8; i++) for (let [cx2, cz] of patches) {
      let az = random() * Math.PI * 2, r = random() * 1.35, sprig = { x: cx2 + Math.cos(az) * r, z: cz + Math.sin(az) * r, rot: random() * Math.PI * 2, s: 0.46 + random() * 0.39 };
      i === 0 ? shrubs.push(sprig) : ferns.push(sprig);
    }
    this.ferns = this.stage.batches.track(Xu(ferns)), this.shrubs = this.stage.batches.track(vc(shrubs)), this.ferns.name = "meadow-ferns", this.shrubs.name = "meadow-shrubs", this.ferns.position.y = this.shrubs.position.y = 0.072, this.root.add(this.ferns, this.shrubs);
  }
  openGround(d) {
    let world = this.game.world, phase = trailWorldStages.get(world) || 0;
    if (d.stage && !phase && (estateArea(world, "wildlife_gate"), world.addObstacle({ x: trailDesks[0][0], z: trailDesks[0][1] - 0.05, r: 0.35 }), phase = 1, trailWorldStages.set(world, phase)), d.stage && phase < 2) {
      estateArea(world, "wildlife_meadow");
      let block = (x, z, r) => world.addObstacle({ x, z, r });
      for (let z of [-31.3, -28.1]) block(-130.3, z, 0.17);
      let a = 0.08, side = (x, z, r) => block(-134.7 + x * Math.cos(a) + z * Math.sin(a), -32.75 - x * Math.sin(a) + z * Math.cos(a), r);
      for (let x of [-1.41, 1.41]) for (let z of [-0.94, -0.47, 0, 0.47, 0.94]) side(x, z, 0.14);
      for (let x of [-1.03, -0.56, 0, 0.56, 1.03]) side(x, -0.84, 0.28);
      for (let [x, z] of trailDesks.slice(1)) block(x, z - 0.05, 0.35);
      for (let [x, z] of trailRails)
        for (let f of [0, 1 / 3, 2 / 3, 1]) block(x + 1.72 * f, z - 0.14 * f, 0.12);
      phase = 2, trailWorldStages.set(world, phase);
    }
    if ((d.finish || d.stage === 2) && phase < 3) {
      for (let x of [-141.86, -140.31, -138.76]) for (let z of [-34.3, -33.15])
        world.addObstacle({ x, z, r: 0.95 });
      trailWorldStages.set(world, 3);
    }
  }
  async load() {
    this.busy = !0;
    try {
      let [build, deer] = await Promise.all([trailModel("TrailBuildings"), Xe("q:A_Deer")]), group = new rt(), parts = {}, defs = { trail_gate: [-130.3, -29.7, Math.PI / 2], watch_hide: [-134.7, -32.75, 0.08], hall_frame: [-140.3, -33.72, 0], guest_hall: [-140.3, -33.72, 0] };
      for (let [id2, [x, z, yaw]] of Object.entries(defs)) {
        let m = build.scene.getObjectByName(id2).clone(!0);
        m.castShadow = m.receiveShadow = !0, parts[id2] = this.put(group, m, x, 0.08, z, yaw), m.visible = !1;
      }
      let herd = [1.04, 0.94, 0.61].map((scale, i) => {
        let actor = $l(new _n(deer, {}, $r.deer), $r.deer), node = actor.root, antlers = actor.model.getObjectByName("Stag_Horns");
        return antlers && (antlers.visible = i === 0), node.scale.setScalar(scale), node.visible = !1, group.add(node), { node, actor, scale, angle: i * 1.7, coat: i === 2 ? campPhotoFawn(actor) : null };
      });
      this.parts = parts, this.herd = herd, this.root.add(group), this.ready = !0;
    } catch (e) {
      console.warn("Wildlife trail scenery", e), this.retry = this.time + 10;
    } finally {
      this.busy = !1;
    }
  }
  async loadHallDetails() {
    this.detailBusy = !0;
    try {
      let pack = await trailModel("GuestHallDetails");
      this.hallDetails = ["hall_awning", "hall_flowers", "hall_lanterns"].map((key) => {
        let part = pack.scene.getObjectByName(key).clone(!0);
        if (key === "hall_lanterns") lightGuestLanterns(part, this.stage.campGround238.districts.districtLight);
        return part.castShadow = part.receiveShadow = !0, part.visible = !1, this.put(this.root, part, -140.3, 0.08, -33.72);
      });
    } catch (error) {
      this.detailRetry = this.time + 10, console.warn("Guest hall fittings", error);
    } finally {
      this.detailBusy = !1;
    }
  }
  async loadPeople() {
    this.peopleBusy = !0;
    try {
      let look = a1.forester, actor = await Xe(look.key), people = ["#486151", "#a56337", "#5e808e", "#704d41"].map((shirt, i) => {
        let person = new _n(actor, { ...look.palette, Shirt: shirt, Vest: ["#687f58", "#b98054", "#70989a", "#ad8c5e"][i], Pants: i === 1 ? "#514f43" : "#49514c", Hat: ["#677654", "#aa7954", "#cfb47a", "#716b51"][i] }, look.height * (i === 2 ? 0.86 : 1), !1, { hide: look.hide });
        return person.root.add(ui(0.29, 0.22)), person.root.visible = !1, trailGuestKit(person, i), person;
      });
      for (let person of people) this.root.add(person.root);
      this.people = people;
    } catch (e) {
      console.warn("Wildlife trail visitors", e), this.peopleRetry = this.time + 10;
    } finally {
      this.peopleBusy = !1;
    }
  }
  clearGate(d) {
    if (this.cleared || !d.stage) return;
    let fringe = this.stage.scene.getObjectByName("forestry-fringe");
    if (!fringe) return;
    let matrix = new vt(), keep = 0;
    for (let i = 0; i < fringe.count; i++) {
      fringe.getMatrixAt(i, matrix);
      let x = matrix.elements[12], z = matrix.elements[14];
      x < -127 && Math.abs(z + 29.7) < 4.5 || (keep !== i && fringe.setMatrixAt(keep, matrix), keep++);
    }
    fringe.count = keep, fringe.instanceMatrix.needsUpdate = !0, fringe.computeBoundingSphere(), this.cleared = !0;
  }
  animateHerd(dt, d) {
    const clearings = _WildlifeTrailView.clearings;
    const subject = TrailLogic.watchSubject(d);
    const inCamera = this.stage.fieldCamera34?.hud.sheetKind === "camp-photo";
    for (let i = 0; i < this.herd.length; i++) {
      let animal = this.herd[i], node = animal.node;
      if (node.visible = i < 2 || d.stage === 2, !node.visible) continue;
      let [x, z, rx2, rz] = clearings[i], watched = d.guide && d.parties < TrailLogic.capacity(d) && i === (subject === "fawn" ? 2 : subject === "hind" ? 1 : 0), alert = inCamera && this.stage.fieldCamera34.target === i ? (this.time + i * 1.3) % 11 < 6.4 : watched && (!!d.watchTicket || Math.hypot(this.game.world.hero.x + 134.55, this.game.world.hero.z + 31.4) < 3.65) && (this.time + i) % 11 < 6.4, cycle = alert ? 0 : (this.time + i * 6.1) % 19, walk = Math.min(1, Math.max(0, cycle - 4), 19 - cycle), old = animal.angle;
      animal.angle += dt * 0.3 * walk;
      let a = animal.angle, sa = Math.sin(a), ca2 = Math.cos(a), tangentX = -rx2 * sa, tangentZ = rz * ca2, distance = (a - old) * Math.hypot(tangentX, tangentZ);
      node.position.set(x + rx2 * ca2, 0.074, z + rz * sa);
      this.hooves[i].set(node.position.x,node.position.z);
      let yaw = alert ? Math.atan2(-133.73 - node.position.x, -30.88 - node.position.z) : Math.atan2(tangentX, tangentZ), turn = Math.atan2(Math.sin(yaw - node.rotation.y), Math.cos(yaw - node.rotation.y));
      node.rotation.y += turn * Math.min(1, dt * 2.4), animal.coat && (animal.coat.origin.value.set(node.position.x, node.position.y, node.position.z, animal.scale), animal.coat.turn.value.set(Math.cos(node.rotation.y), Math.sin(node.rotation.y)));
      const poseDt = trailPoseStep(this.stage,animal.actor,dt,inCamera);
      if (!poseDt) continue;
      let speed = dt > 0 ? distance / dt : 0;
      animal.actor.play(speed > 0.045 ? "Walk" : alert ? "Idle" : "Graze", 0.32), animal.actor.mixer.update(poseDt * (speed > 0.045 ? estateGaitRate("deer", speed / animal.scale) : 1));
    }
  }
  update(dt, d) {
    this.openGround(d);
    let h = this.game.world.hero, near = h.x < -116 && h.x > -165 && Math.abs(h.z + 31) < 22;
    if (this.stage.fieldFocus33 = d.stage ? cedarMove(1 - Math.max(0, Math.hypot(h.x + 134.55, h.z + 31.4) - 1) / 2.2) : 0, this.stage.hallFocus33 = d.stage === 2 ? cedarMove(1 - Math.max(0, Math.hypot(h.x + 140.1, h.z + 29.7) - 0.8) / 2.2) : 0, this.root && (this.root.visible = near), !near || (this.time += dt, this.root || (this.root = new EstateSceneGroup(), this.root.name = "wildlife-trail", this.stage.scene.add(this.root), this.terrain()), this.trailStage.value = d.stage, d.stage && !this.hospitality33 && (this.hospitality33 = trailHospitality(this)), this.plantLevel !== this.stage.level && (this.plantLevel = this.stage.level, this.ferns.count = this.plantLevel === "low" ? 16 : this.plantLevel === "lite" ? 32 : 56, this.shrubs.castShadow = this.plantLevel === "high" || this.plantLevel === "medium"), !d.stage)) return;
    if (this.clearGate(d), !this.ready) {
      !this.busy && this.time >= this.retry && this.load();
      return;
    }
    this.parts.trail_gate.visible = this.parts.watch_hide.visible = !0, this.parts.hall_frame.visible = !!d.finish || d.stage === 2;
    let building = d.stage === 1 && d.finish > 0, finished = d.stage === 2;
    if (finished && !this.porch) this.root.add(this.porch = lodgePorch(new CampTimberBatch(), this.stage.campGround238.districts.districtLight));
    if (this.porch) this.porch.visible = finished;
    if (this.parts.guest_hall.visible = finished || building, finished || building) {
      let erection = finished ? 12 : Math.max(0, Math.min(11, Math.floor(12 * (1 - Math.max(0, d.finish - d.clock) / TrailLogic.buildMs))));
      if (erection !== this.hallCourse33) {
        this.hallCourse33 = erection, this.hallPanels33 || (this.hallPanels33 = trailHallJoinery(this));
        for (let { geo, cuts } of this.hallPanels33) campDrawRange67(geo, cuts[erection]);
      }
    }
    if (d.expansions && !this.hallDetails && !this.detailBusy && this.time >= (this.detailRetry || 0) && this.loadHallDetails(), this.hallDetails) for (let i = 0; i < this.hallDetails.length; i++) this.hallDetails[i].visible = d.expansions > i;
    if (this.animateHerd(Math.min(dt, 0.12), d), !this.people) {
      (d.stage === 2 || d.guide || d.bank) && !this.peopleBusy && this.time >= this.peopleRetry && this.loadPeople();
      return;
    }
    trailFieldParty(this, d, Math.min(dt, 0.12));
  }
  static clearings = [[-131.43, -33.5, 0.42, 0.4], [-131.98, -34.82, 0.55, 0.35], [-131.18, -31.77, 0.43, 0.26]];
};
{
  let tickForest = ForestLogic.tick, offlineForest = ForestLogic.offline, forestInfo = ForestLogic.info;
  ForestLogic.tick = (g, dt) => {
    let changed = tickForest(g, dt), trailChanged = TrailLogic.tick(g, dt);
    return changed || trailChanged;
  }, ForestLogic.offline = (g, seconds) => {
    let changed = offlineForest(g, seconds), d = TrailLogic.get(g);
    return d && TrailLogic.advance(d, meadowNow()) || changed;
  }, ForestLogic.info = (g) => {
    let result = forestInfo(g);
    if (!result) return result;
    let nursery = ForestLogic.visual(g);
    if (nursery?.stage < 2 && nursery.fieldBuffet) {
      let plan = campGuestForestDetail(g, nursery);
      if (plan) return { ...result, objective: plan.label || result.objective, detail: plan.reason, timeline: plan.reason, glance: plan.label || result.glance, target: plan.spot ?? result.target };
      let w = estateWords, site = estateSite(g, "forest", nursery);
      if (site) {
        let title = estateBuildName(site), description = nursery.fieldSet ? w("Подвозите балки, скобы и монеты к стройке.", "Supply beams, brackets and coins at the site.") : w("Соберите на фабрике кедровый буфет и погрузите его у верстака.", "Make a cedar buffet at the works and load it by the bench.");
        return { ...result, objective: title, detail: description, timeline: description, glance: title, target: site.at, progressText: Object.entries(site.cost).map(([k, c]) => estateItem(k) + " " + (site.paid[k] || 0) + "/" + c).join(" · ") };
      }
    }
    let f = ForestLogic.visual(g), ru2 = qa() === "ru";
    return f.stage === 2 && !f.trail?.stage ? {
      ...result,
      glance: ru2 ? "Открыты охотничьи угодья" : "Wildlife grounds open",
      timeline: ru2 ? "За западной границей рощи можно проложить егерскую тропу. Стоимость и маршрут — в разделе «Угодья»." : "A wildlife trail can be built west of the grove. Open Wildlife for its cost and directions."
    } : f.trail?.guide ? { ...result, timeline: ru2 ? "Лесничий ведёт группы по егерской тропе. Вернуть его на рубку можно в разделе «Угодья»." : "The ranger is guiding tours. Choose Logging in Wildlife to bring the ranger back." } : f.buildAt ? { ...result, timeline: result.timeline + (ru2 ? " После открытия — егерская тропа." : " The lookout unlocks the wildlife trail.") } : result;
  };
  let updateForest = ForestryView.prototype.update;
  ForestryView.prototype.update = function(dt) {
    updateForest.call(this, dt);
    let d = TrailLogic.get(this.game);
    d && (this.wildlife || (this.wildlife = new WildlifeTrailView(this.stage, this.game)), this.wildlife.update(dt, d));
  };
  let mount = RiverChapterHud.prototype.mount;
  RiverChapterHud.prototype.mount = function() {
    mount.call(this), this.trailMode = this.game.world.hero.x < -125;
    let row = (className) => {
      let el2 = document.createElement("div");
      return el2.className = "river-choices " + className, el2.hidden = !0, el2;
    }, button = (parent, action) => {
      let b = document.createElement("button");
      return b.type = "button", b.addEventListener("click", () => {
        action(), this.route = null, this.elapsed = 1, this.update(0);
      }), parent.appendChild(b), b;
    };
    this.trailTabs = row("trail-tabs"), this.objective.before(this.trailTabs), this.groveTab = button(this.trailTabs, () => {
      this.trailMode = !1;
    }), this.wildTab = button(this.trailTabs, () => {
      this.trailMode = !0;
    }), this.trailJobs = row("trail-jobs"), this.follow.before(this.trailJobs);
    let assign = (on2) => {
      TrailLogic.assign(this.game, on2) && this.onAction?.();
    };
    this.guideBtn = button(this.trailJobs, () => assign(!0)), this.loggerBtn = button(this.trailJobs, () => assign(!1)), this.trailRoutes = document.createElement("fieldset"), this.trailRoutes.className = "trail-routes", this.trailRoutes.hidden = !0, this.trailRouteTitle = document.createElement("legend"), this.trailRoutes.appendChild(this.trailRouteTitle);
    let choices = row("");
    choices.hidden = !1, this.trailRoutes.appendChild(choices), this.trailJobs.after(this.trailRoutes);
    let choose = (key) => {
      TrailLogic.chooseRoute(this.game, key) && this.onAction?.();
    };
    this.meadowBtn = button(choices, () => choose("meadow")), this.ridgeBtn = button(choices, () => choose("ridge"));
  }, RiverChapterHud.prototype.updateTrailUi = function(active, ru2) {
    let d = active && TrailLogic.get(this.game);
    const display = d ? [d.stage, d.expansions, d.route, d.guide, this.trailMode, ru2].join("|") : "closed";
    if (display === this.trailDisplay) return;
    this.trailDisplay = display;
    this.trailTabs.hidden = !d;
    this.trailJobs.hidden = !(d && d.stage && this.trailMode);
    this.trailRoutes.hidden = !(d && d.stage === 2 && this.trailMode);
    if (!d) return;
    if (!this.trailRoutes.hidden) {
      const fare = route => TrailLogic.fareFor(d,route).toLocaleString(ru2 ? "ru-RU" : "en-US") + (ru2 ? " монет" : " coins");
      this.setText(this.trailRouteTitle, ru2 ? "Маршрут следующей группы" : "Next group’s route");
      this.setText(this.meadowBtn, (ru2 ? "У навеса · 4 ч · " : "By the hide · 4h · ") + fare("meadow"));
      this.setText(this.ridgeBtn, (ru2 ? "Дальний луг · 8 ч · " : "Far meadow · 8h · ") + fare("ridge"));
      this.meadowBtn.setAttribute("aria-pressed", String(d.route !== "ridge"));
      this.ridgeBtn.setAttribute("aria-pressed", String(d.route === "ridge"));
    }
    this.setText(this.groveTab, ru2 ? "Ореховая роща" : "Walnut grove");
    this.setText(this.wildTab, ru2 ? "Угодья" : "Wildlife");
    this.setText(this.guideBtn, ru2 ? "На тропу" : "Guide tours");
    this.setText(this.loggerBtn, ru2 ? "На рубку" : "Cut timber");
    this.groveTab.setAttribute("aria-pressed", String(!this.trailMode));
    this.wildTab.setAttribute("aria-pressed", String(!!this.trailMode));
    this.guideBtn.setAttribute("aria-pressed", String(d.guide));
    this.loggerBtn.setAttribute("aria-pressed", String(!d.guide));
  };
  let oldPlan = RiverChapterHud.prototype.updatePlan;
  RiverChapterHud.prototype.updatePlan = function(ru2) {
    let d = this.trailMode && this.chapter === "rail" && this.railGoal === "forest" && TrailLogic.get(this.game), id2 = d ? "trail-panorama" : "forest-panorama";
    if (this.planImage.dataset.scene !== id2 && (this.planImage.src = campSceneArt(id2), this.planImage.dataset.scene = id2), !d) {
      oldPlan.call(this, ru2);
      return;
    }
    let w = (a, b) => ru2 ? a : b;
    this.setText(this.planHeading, w("План угодий", "Wildlife trail plan")), this.planClose.setAttribute("aria-label", w("Закрыть план", "Close plan")), this.planImage.alt = w("Ворота тропы, гостевой дом и олени у навеса.", "The trail gate, guest hall and deer by the hide."), [
      [d.stage > 0, w("Ворота и навес", "Gate and hide"), w("14 балок, 4 скобы, 6 кожи и 1 600 монет. После открытия на луг придут олень и лань.", "14 beams, 4 brackets, 6 leather and 1,600 coins open the meadow to visitors.")],
      [d.total >= 3, w("Прогулки с лесничим", "Guided walks"), w("Первый выход — 90 секунд, следующие — по 4 часа. За группу платят 1 200 монет.", "First outing 90 seconds, then 4 hours per tour. Each party pays 1,200 coins.")],
      [d.stage === 2, w("Гостевой дом", "Guest hall"), w("После трёх прогулок внесите 24 балки, 8 скоб, 10 кожи и 4 800 монет. Через 36 ч касса вместит выручку шести групп. Прогулка у навеса принесёт 2 400 монет за 4 ч, дальний луг — 4 200 за 8 ч. Затем дом можно расширять: каждый этап прибавляет два места в кассе и повышает плату за прогулки.", "After three tours, contribute 24 beams, 8 brackets, 10 leather and 4,800 coins. After 36h the desk holds six parties. A 4h hide tour pays 2,400 coins. An 8h meadow tour pays 4,200. Each further expansion adds room for two parties and raises fares.")]
    ].forEach(([done, title, desc], i) => {
      let el2 = this.planSteps[i];
      el2.firstChild || el2.append(document.createElement("strong"), document.createElement("span")), el2.classList.toggle("done", done), this.setText(el2.firstChild, title), this.setText(el2.lastChild, desc);
    });
  };
}
MS().catch((a) => {
  window.campEntry?.dismiss();
  let t = document.querySelector("#boot .boot-card");
  if (t) {
    let p = document.createElement("p"), b = document.createElement("button"), ru2 = qa() === "ru";
    p.setAttribute("role", "alert"), p.textContent = /webgl/i.test(a?.message || "") ? ru2 ? "Для игры нужна поддержка WebGL 2. Проверьте, включено ли аппаратное ускорение браузера." : "The game needs WebGL 2. Check that browser graphics acceleration is enabled." : ru2 ? "Не удалось запустить лагерь. Попробуйте открыть игру ещё раз." : "The camp could not start. Try opening it again.", b.type = "button", b.textContent = ru2 ? "Повторить" : "Retry", b.onclick = () => location.reload(), t.append(p, b);
  }
  console.error(a);
});
