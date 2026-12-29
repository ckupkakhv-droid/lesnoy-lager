import { prepareLetter } from "./narration.js";

export const chapters = [
  { name: ["Первая выручка", "First earnings"], art: "forest-panorama", tasks: ["chop", "unload", "sale"], reward: 12 },
  { name: ["Берёзовая тропа", "Birch trail"], art: "forest-panorama", tasks: ["bench", "market", "birch"], reward: 25 },
  { name: ["Своя бригада", "A crew of your own"], art: "estate-mill", tasks: ["saw", "plank", "hut"], reward: 60 },
  { name: ["За северными воротами", "Beyond the north gate"], art: "forest-panorama", tasks: ["lodge", "spin", "oak"], reward: 120 },
  { name: ["Речная столярка", "River joinery"], art: "river-first-table", tasks: ["road", "joinery", "table"], reward: 240 },
  { name: ["Новоселье у реки", "A home by the river"], art: "settlement-first-home", tasks: ["benches", "bunkhouse", "outpost"], reward: 280 },
  { name: ["Кленовый берег", "Maple Bank"], art: "maple-first-voyage", tasks: ["chair", "barge", "maple"], reward: 360 },
  { name: ["Кедровый экспресс", "Cedar express"], art: "cedar-express-trestle", tasks: ["wharfStore", "train", "trainCash"], reward: 260 },
  { name: ["Мебельная фабрика", "Furniture works"], art: "atelier-cedar", tasks: ["doubleRail", "factory", "export"], reward: 600 },
  { name: ["Гости лесничего", "Guests of the forest"], art: "ranger-guestbook", tasks: ["ranger", "tours", "hall"], reward: 1200 }
];

// Give the browser a paint between CPU-heavy stages of world generation.
export function campNextPaint() {
  return new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

// Compile the opening view against the real scene lights. A temporary group
// references drawables without reparenting them or changing scene traversal.
export async function warmCampView(stage, Frustum, Matrix4, Group) {
  const {scene, camera, renderer} = stage;
  scene.updateMatrixWorld();
  const view = new Frustum().setFromProjectionMatrix(
    new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
  );
  const batch = new Group();
  scene.traverseVisible(node => {
    if (!node.material || !node.layers.test(camera.layers) || node.count === 0) return;
    if (node.isSprite ? view.intersectsSprite(node) :
        (node.isMesh || node.isLine || node.isPoints) && (!node.frustumCulled || view.intersectsObject(node))) {
      batch.children.push(node);
    }
  });
  if (renderer.extensions.has("KHR_parallel_shader_compile")) await renderer.compileAsync(batch, camera, scene);
  else renderer.compile(batch, camera, scene);
}

// One letter per chapter, followed by the note that closes the guest book.
// The existing stamp count is the only persistent campaign cursor.
export const letters = [
  ["Я оставил топор у костра. Здесь когда-то встречали путников. Давай вернём им дорогу в долину. Начнём с дров для первого покупателя.",
   "I left an axe by the fire. Travellers used to gather here. Let’s find a way back into the valley, starting with firewood for our first customer."],
  ["На первую выручку купим инструмент. За берёзами я нашёл зарубку на старой тропе. Поставь верстак, а я покажу дорогу.",
   "Our first coins will buy tools. I found an old trail mark beyond the birches. Set up a workbench and I’ll show you the way."],
  ["У тропы ждёт лесоруб Егор. Он останется, если найдётся крыша над головой. Запусти пилу, и первые доски пойдут на его дом.",
   "Yegor the woodcutter is waiting by the trail. He’ll stay if he has a roof over his head. Start the saw and put those first boards towards his hut."],
  ["Егор принёс с севера обрывок верёвки от старых ворот. В дубраве холодает. Обустроим охотничий дом и напрядём тёплой пряжи перед дорогой.",
   "Yegor brought back a scrap of rope from the old north gate. It’s turning cold in the oak grove. We’ll need a hunting lodge and warm yarn for the journey."],
  ["За воротами слышно реку. На том берегу плотники едят на пнях. Проложи дорогу к столярке и отвези им первый общий стол.",
   "I can hear the river beyond the gate. The carpenters across the water eat on stumps. Clear the road to the joinery and bring them a proper table."],
  ["За ужином плотники решили остаться на берегу. Им нужны скамьи и дом. С крыльца уже видно, где поставить наш кордон.",
   "Over supper the carpenters decided to stay on the riverbank. They need benches and a home. From the porch you can see just where to build our outpost."],
  ["В кресле у окна кордона я разглядел красные клёны за водой. Спустим баркас. Из первого клёна столяр обещал сделать шкаф.",
   "From the chair by the outpost window I spotted red maples across the water. Let’s launch a barge. The joiner promised a cabinet from our first load."],
  ["Шкаф едва уместился на пристани. За кедром придётся идти в горы. Собери груз на складе и встреть первый поезд у моста.",
   "That cabinet barely fit on the wharf. The cedar we need grows in the hills. Stock the warehouse and meet the first train at the bridge."],
  ["Машинист привёз заказ из города. Одного вагона на всю мебель не хватит. Откроем фабрику и отправим первую партию к пристани.",
   "The driver brought an order from town. One wagon won’t hold all that furniture. Let’s open the works and send our first shipment to the wharf."],
  ["Из города пишут, что хотят увидеть лес. Помоги открыть тропу и проведи три прогулки. Для тех, кто задержится до темноты, построим гостевой дом.",
   "People in town want to see the forest. Help me open the trail and lead three walks. We’ll build a guest hall for those who linger after dark."],
  ["В гостевой книге появилась первая запись. «Мы нашли дорогу по огоньку». Я снова оставил топор у костра. Заходи, когда захочешь.",
   "The first line in our guest book reads “We found our way by the firelight.” I left the axe by the fire again. Come back any time."]
];

const guideName = ["Семён · Лесничий", "Semyon · Ranger"];

export function showCampLetter(boot, index, language) {
  const k = language === "ru" ? 0 : 1;
  const note = document.createElement("aside");
  note.className = "letter-intro";
  note.innerHTML = '<i aria-hidden="true"></i><b></b><span></span>';
  note.querySelector("b").textContent = guideName[k];
  note.querySelector("span").textContent = letters[index][k];
  boot.querySelector("#boot-sub").before(note);
}

export function paintLetter(sheet, chapters, index, active, lang, audio) {
  const k = lang === "ru" ? 0 : 1, total = chapters.length;
  const host = sheet.querySelector(".camp-letter");
  const sig = [index, active, k].join("/");
  if (host.dataset.page === sig) return;
  host.dataset.page = sig;
  const closing = index === total - 1 && active === total;
  host.querySelector("b").textContent = index > active ? ["Впереди", "Up ahead"][k] : guideName[k];
  const swap = host.querySelector(".earlier-letter");
  swap.hidden = !closing;
  const display = (number) => {
    host.querySelector("p").textContent = index > active ?
      (k ? "Finish “" + chapters[index - 1].name[k] + "” to open this letter." :
           "Заверши главу «" + chapters[index - 1].name[k] + "», чтобы прочитать письмо.") :
      letters[number][k];
    prepareLetter(host, k || index > active ? null : number, audio);
    if (closing) {
      const ending = number === total;
      swap.textContent = ending ? ["Письмо из города", "Letter from town"][k] : ["Последняя запись", "Final entry"][k];
      swap.onclick = () => display(ending ? index : total);
    } else swap.onclick = null;
  };
  display(closing ? total : index);
  const route = host.querySelector("nav");
  route.setAttribute("aria-label", k ? "Campaign chapters" : "Главы кампании");
  route.replaceChildren(...chapters.map((chapter, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.page = i;
    button.className = i < active ? "sealed" : i === active ? "current" : "";
    if (i === index) button.setAttribute("aria-current","page");
    button.title = (i + 1) + " · " + chapter.name[k];
    const state = i < active ? ["пройдена", "completed"] : i === active ? ["в игре", "in progress"] : ["впереди", "upcoming"];
    button.setAttribute("aria-label", button.title + ", " + state[k]);
    button.textContent = i < active ? "✓" : i + 1;
    return button;
  }));
}

// Finish a small, useful delivery instead of asking the player to fill
// every slot. Respect larger/smaller packs and changes to workbench balance.
export function firstDelivery(game) {
  const rule = game.buildDef("workbench")?.unlock;
  const need = /^sold:\d+$/.test(rule) ? Number(rule.slice(5)) : 4;
  return Math.min(game.cap, Math.max(1, need - game.stats.sold));
}

// Use the same rule for the trail card and the journal. Manual deliveries
// are always allowed, even before the recommended number of logs.
export function collectOpeningLogs(game) {
  const seen = game.estateLessons?.seen;
  if (game.stats.firstSale >= 0 || game.stats.unloads > 0 || game.stats.firstBuild >= 0 ||
      game.isBuilt("workbench") || game.bagFull() || seen?.skipFill228 || seen?.stock || seen?.till) return false;
  const count = game.bagCount("log");
  return count < firstDelivery(game) && (!seen?.timber || count > 0);
}

export function remainingSales(left, language) {
  if (left <= 0) return "";
  return language === "ru" ? "До открытия площадки продайте ещё " + left + ". " :
    "Sell " + left + " more to unlock the site. ";
}

export function openingCopy(game, key, coarse, lang, fallback) {
  const ru = lang === "ru";
  const logs = game.bagCount("log"), need = firstDelivery(game);
  if (key === "move") return [
    ru ? "Сосна у костра" : "The pine by the fire",
    coarse ? (ru ? "Коснись сосны или веди пальцем, чтобы идти." : "Tap a pine or drag to walk.") :
      (ru ? "Нажми на сосну или подойди к ней с помощью WASD или стрелок." : "Click a pine or walk up with WASD or the arrow keys.")
  ];
  if (key === "timber") return [
    game.axe.active ? (ru ? "Рубим сосну" : "Chopping pine") : logs ? (ru ? "Ещё немного дров" : "A little more firewood") : (ru ? "Первый взмах" : "Your first swing"),
    (ru ? "Топор работает сам. Брёвна " : "Chopping is automatic. Logs ") + logs + "/" + need
  ];
  if (key === "stock" && !game.onPad(game.pads.get("pad_wood"))) return [
    ru ? "На склад" : "Stock the pile",
    ru ? "Встань на настил со стрелками. Я позову покупателя." : "Stand on the marked platform. I’ll call the customer."
  ];
  if (key === "till" && game.playerAtCashier() && !game.table) return [
    ru ? "Покупатель в пути" : "A customer is coming",
    ru ? "Останься в круге. Покупатель сам возьмёт дрова." : "Stay in the circle. The customer will pick up the logs."
  ];
  return fallback;
}

export function chapterState(game, chapters, actions, read) {
  const index = game.campJournal.stamped;
  const chapter = chapters[index];
  if (!chapter) return null;
  const next = chapter.tasks.find(key => read(game,key) < (actions[key].total || 1));
  return {index, chapter, next};
}

// Keep just one cue on screen. An explicit order or map route takes priority.
export function campaignCue(game, card, chapters, actions, read, lang) {
  if (game.estateFollow || game.campOrders?.follow || game.journeyWalk) return null;
  const state = chapterState(game, chapters, actions, read);
  if (!state || state.next || card.dismissedStamp === state.index) return null;
  if (state.index === 0 && game.table > 0 && !game.coins && !game.isBuilt("workbench")) return null;
  const k = lang === "ru" ? 0 : 1;
  const next = chapters[state.index + 1];
  return {
    key: "stamp", index: state.index, title: state.chapter.name[k],
    body: next ? (k ? "Next · " : "Дальше · ") + next.name[k] : (k ? "The guest book is open." : "Гостевая книга открыта."),
    action: (k ? "Claim +" : "Забрать +") + state.chapter.reward
  };
}

// Older saves predate the settlement and freight chapters. Preserve earned
// stamps, and never let a missing flag advance the same chapter twice.
export function restoredIndex(raw) {
  if (!Number.isInteger(raw?.stamped)) return 0;
  let n = Math.max(0, raw.stamped);
  if (n >= 6 && raw.settlementPage !== true) n++;
  if (n >= 8 && raw.freightPage !== true) n++;
  return Math.min(chapters.length, n);
}

export function grantChapter(game, index, actions, read, snapshot) {
  const state = chapterState(game, chapters, actions, read);
  if (!state || state.index !== index || state.next) return false;
  const journal = game.campJournal;
  journal.stamped++;
  delete journal.supply;
  if (index === 5) journal.settlementPage = true;
  if (index === 7) journal.freightPage = true;
  if (journal.stamped === chapters.length) {
    delete journal.guide;
    journal.keepsake = snapshot(game);
  }
  game.coins += state.chapter.reward;
  return true;
}

// A pinned chapter can suggest a walk. Quotes, purchases, departures and
// minigames always go through their full journal view and its live checks.
export function chapterGuide(game, actions, read, journey, choice, lang) {
  if (!game.campJournal.guide || game.estateLessons?.off || game.journeyWalk ||
      game.campOrders?.follow || game.estateFollow) return null;
  const state = chapterState(game, chapters, actions, read);
  if (!state?.next) return null;
  const {index, chapter, next} = state;
  const k = lang === "ru" ? 0 : 1;
  const plan = journey(game, next, choice);
  const spot = plan?.spot;
  const walk = !plan?.atWork && !plan?.atTill && Number.isFinite(spot?.x) && Number.isFinite(spot?.z) &&
    !plan.riverAction && !plan.mapleAction && !plan.factoryAction && !plan.villageTrack;
  const task = actions[next];
  const count = task.total > 1 ? " · " + read(game, next) + "/" + task.total : "";
  const position = chapter.tasks.indexOf(next)+1;
  const budget = plan?.atTill && plan.resources?.find(r => r.kind === "coins" && r.short);
  const target = plan?.atTill && plan.tillTarget || budget && budget.total-budget.paid;
  const reason = target > 0
    ? k ? "Save " + target + " coins for the project. Stay in the circle to collect each payment." :
      "Скопите на стройку " + target + " мон. Оставайтесь у кассы, чтобы сразу получать выручку."
    : plan?.atTill
    ? k ? "Stay in the circle until the customer pays. You’ll collect the coins automatically." :
      "Останьтесь в круге и дождитесь оплаты. Монеты попадут в кошелёк сами."
    : plan?.reason || task.hint[k];
  return {
    key: "guide", index, next,
    caption: (k ? "Chapter " : "Глава ") + (index+1) + (k ? " · Step " : " · Шаг ") + position + "/" + chapter.tasks.length,
    title: task.label[k] + count,
    body: reason.length > 126 ? (reason.match(/^.{25,124}?[.!?](?=\s)/)?.[0] || task.hint[k]) : reason,
    progress: plan?.progress,
    action: plan?.atWork ? "" : walk ? plan.label || (k ? "Walk" : "Идти") : k ? "Open journal" : "В дневник",
    plan: walk ? plan : null
  };
}

export function sameGuideStep(shown, live) {
  if (!shown || !live || shown.index !== live.index || shown.next !== live.next ||
      shown.action !== live.action || Boolean(shown.plan) !== Boolean(live.plan)) return false;
  if (!live.plan) return true;
  return shown.plan.build === live.plan.build && shown.plan.site === live.plan.site &&
    shown.plan.spot.x === live.plan.spot.x && shown.plan.spot.z === live.plan.spot.z;
}
