import {firstSearch,graduated,dogGuides,training,nextSearch,repeatSearch,searchMission,searchLength,fetchRadius,rangeBonus} from "./search-state.js";
import {completed} from "../trail-state.js";
import {icon,stars,panorama} from "./art.js";
import {searchFee} from "./search.js";

const finds=[
  ["Варежка егеря","Warden’s mitten",
    "Искра учится брать след. Дай ей понюхать вторую варежку. Когда лайка замрёт, посмотри, куда направлен её нос.",
    "Let Iskra smell the other mitten. When she comes to a stop, see where her nose points."],
  ["Блокнот Семёна","Semyon’s notebook",
    "Семён обронил записи о гнёздах на опушке. На последней странице остался запах смолы.",
    "Semyon lost his notes on nesting birds at the forest edge. The last page still smells of pine resin."],
  ["Латунный компас","Brass compass",
    "За соснами пропала стрелка тропы. Без компаса егерь не попадёт к переправе до сумерек.",
    "The last trail marker is missing. The warden needs his compass to reach the ford by dusk."],
  ["Сумка лодочника","Boatman’s bag",
    "Ветер над водой уносит запах в сторону. Дай Искре зайти по дуге и дождись стойки.",
    "Wind over the river bends the scent. Let Iskra circle downwind and wait for her to point."],
  ["Термос у брода","Thermos at the ford",
    "Плотники промокли на переправе. В зарослях остался термос с горячим чаем.",
    "The bridge crew got soaked at the ford. Find their flask of hot tea among the reeds."],
  ["Письмо из поймы","Mail from the marsh",
    "С водой ушёл кожаный тубус. Внутри письмо Семёна для сторожа на перевале.",
    "A flood swept away a leather tube. It holds Semyon’s letter to the keeper at the pass."],
  ["Аптечка","First aid kit",
    "У каменной гряды старый запах мешает поиску. Не спеши за первым поворотом головы. Жди короткого лая.",
    "A stale scent leads away from the ridge. Wait for Iskra to stand still and bark before choosing a route."],
  ["Стекло фонаря","Lamp lens",
    "У смотрителя погас фонарь. Отыщи запасное стекло в чехле у старой осыпи.",
    "The keeper’s lantern went out. His spare glass is packed in a felt sleeve near the old scree."],
  ["Рукавица верхолаза","Climber’s glove",
    "Ремонтники чинят вышку на ветру. Одна рукавица улетела вниз по склону.",
    "The tower crew is out in the wind. A glove blew down the slope."],
  ["Карта зимника","Winter road map",
    "Свежий снег скрыл следы. Искра знает запах старой карты. За последней развилкой начинается зимник.",
    "Fresh snow has buried every footprint. Iskra knows the smell of the map. The ice road starts just beyond the last fork."],
  ["Свисток проводника","Guide’s whistle",
    "За ельником ждут сани. Проводник потерял сигнальный свисток у снежного заноса.",
    "The sled team is waiting behind the firs. Their guide lost a whistle in a snowdrift."],
  ["Посылка к зимовью","Parcel for the lodge",
    "В сумерках с саней соскочила посылка. Внутри новый ошейник для Искры. Осталось пройти четыре развилки.",
    "A parcel slipped off the sled at dusk. Inside is a new collar for Iskra. Four forks stand between you and the lodge."]
];

export const portrait=`<svg class="ik-face" viewBox="0 0 80 80" aria-hidden="true">
<circle cx="40" cy="40" r="38" fill="#e4ac5b" stroke="#ffe6a5" stroke-width="2"/>
<path fill="#f6e0b2" d="M11 65 25 46H55L69 65 55 75 40 78 25 75Z"/>
<path fill="#453737" d="M11 47 17 34 12 8 23 13 32 20 49 20 68 8 64 33 70 46 59 60 40 70 21 60Z"/>
<path fill="#ae6551" d="m16 15 4 16 8-6Zm48 0-5 16-7-6Z"/>
<path fill="#b87143" d="M14 47 19 32 32 25 41 44 48 25 63 34 67 47 54 59 25 59Z"/>
<path fill="#fdf2d4" d="m40 25-6 20-17-5 5 15 18 11 18-11 5-15-17 5Z"/>
<path fill="#fdd896" d="m22 33 9-2 3 4-9 2Zm36 0-9-2-3 4 9 2Z"/>
<g fill="#28242a"><path d="M22 39q9-4 12 4-9 5-12-4m36 0q-9-4-12 4 9 5 12-4"/>
<path d="M33 49q7-3 14 0-7 13-14 0Z"/><circle cx="40" cy="56" r="1"/></g>
<g fill="#fff"><circle cx="28" cy="41" r="1.25"/><circle cx="51" cy="41" r="1.25"/></g>
<path d="m22 60 18 8 18-8" fill="none" stroke="#b5442a" stroke-width="6"/>
<circle cx="40" cy="70" r="5" fill="#ffca56" stroke="#985121" stroke-width="2"/></svg>`;

// The same silhouettes mark the three destinations in the world and
// on the touch targets. No dependency on the phone's symbol font.
const landmarks=[
  '<path fill="#885336" d="M7 8h18l1 13 4 4-8 1-5-2-6 3-9-2 4-5Z"/><path d="m9 12-1 9m5-7v11m6-11 1 9m3-10 1 8" fill="none" stroke="#542f1e" stroke-width="2"/><ellipse fill="#f5cd82" cx="16" cy="9" rx="10" ry="4.7" stroke="#633723" stroke-width="2"/><ellipse cx="16" cy="9" rx="6" ry="2.4" fill="none" stroke="#bc7946" stroke-width="1.6"/>',
  '<path d="M16 28V12M6 15l10 10 10-10" stroke="#613922" stroke-width="3"/><path d="M6 22Q-1 16 6 10L10 9Q16-2 23 9Q32 7 28 16Q33 23 20 22L15 25 11 21Z" fill="#53753c" stroke="#2d5334" stroke-width="1.6"/><path d="M6 14l4-4 4 2-3 4Z M19 8l-5 2 2-4Z M26 15l-6-2 4-2Z" fill="#a3c150"/><g fill="#de4224" stroke="#98311b"><circle cx="17" cy="14" r="3"/><circle cx="10" cy="19" r="2.6"/><circle cx="22" cy="18" r="2.6"/></g>',
  '<path d="M3 25l2-5 13-3 9 2 2 6-7 2H9ZM7 18l1-6 8-1 8 2 1 5-9 2ZM10 11l2-5 7-1 3 3-1 4Z" fill="#828277" stroke="#4d483d" stroke-linejoin="round" stroke-width="1.8"/><path d="m13 7 6-1 2 2-9 1Zm-3 6 9-1 3 2-13 2Zm-4 8 12-2 7 2-20 2Z" fill="#e0d8bd"/>'
];
export const landmark=side=>'<svg aria-hidden="true" class="ik-icon" viewBox="0 0 32 32">'+landmarks[side+1]+'</svg>';

export const searchRules=`
.tr-book .ik-face,.trail-hud .ik-face {height:43px;width:43px;flex-shrink:0}
#ui .tr-book .sea-body .ik-home {gap:9px;background:linear-gradient(110deg,#374955,#255467);
 color:#fff6de;width:100%;border-color:#203849;text-align:left;padding:7px 13px;min-height:62px}
#ui .tr-book .ik-home span {flex:1;min-width:0}
#ui .tr-book .ik-home small {color:#f0d197;margin-top:3px;font-size:13px}
.tr-book .ik-camp {display:grid;gap:9px;padding:12px 0 0;margin-top:12px;border-top:1px solid #89632c55}
#ui .tr-book .ik-camp .ik-mode {display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
#ui .tr-book .ik-camp .ik-mode span {padding:4px 9px;background:#28564d;color:#fff8e3;border-radius:8px;font-size:14px}
#ui .tr-book .ik-camp p {margin:0;font-size:14px}
.tr-book .ik-title {display:flex;align-items:center;gap:10px}
#ui .tr-book .ik-title .ik-face {width:62px;height:62px}
.tr-book .ik-title small {padding-top:3px;font-size:13px}
.tr-book .tr-banner.ik-cover>div {padding:13px;display:flex;gap:10px;align-items:center;justify-content:flex-start;background:linear-gradient(95deg,#183825eb,#27473490)}
.tr-book .ik-open,.tr-book .ik-head {display:grid;gap:8px}
.tr-book .tr-banner.ik-cover small {color:#ffe0a2}
.tr-book .ik-counters {display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;font-weight:800;font-size:14px}
#ui .tr-book .ik-counters>span {display:flex;gap:2px;align-items:center;white-space:nowrap}
#ui .tr-book .ik-counters .tr-icon {width:24px;height:24px}
#ui .tr-book .ik-counters .ik-stock {color:#026448}
.tr-book .ik-find {display:grid;gap:9px}
.tr-book .ik-find p {margin:0}
#ui .tr-book .tr-banner.ik-cover .ik-face {height:64px;width:64px}
#ui .trail-hud .tr-site .ik-face {width:36px;height:36px}
#ui .trail-hud .ik-wide {width:100%;padding-inline:11px}
#ui .trail-hud .ik-choice {display:grid;grid-template-columns:1fr auto;gap:8px;align-items:stretch}
#ui .trail-hud .ik-choice .ik-redo {width:46px;font-size:23px}
#ui .trail-hud .ik-choice button {font-size:14px;line-height:1.14;padding:4px 6px}
#ui .trail-hud .ik-choice .tr-choice {flex-direction:column;gap:1px}
#ui .trail-hud .ik-choice .ik-icon {width:20px;height:20px}
#ui .trail-hud .tr-pin .ik-icon {width:30px;height:30px}
#ui .trail-hud .ik-icon {display:block;pointer-events:none;flex:none}
.tr-book .ik-log {display:grid;gap:6px}
#ui .tr-book .ik-log .tr-leg .tr-stars {margin-left:auto;font-size:14px}
#ui .trail-hud[data-phase="mark"] .tr-pin {font-size:19px}
@media(max-width:370px) {
 #ui .trail-hud .ik-choice button {font-size:12px}
 #ui .trail-hud .ik-choice {gap:4px}
 #ui .trail-hud .ik-choice .tr-three {gap:4px}
}
@media(max-height:520px) and (orientation:landscape) {
 #ui .trail-hud .tr-site .ik-face {width:31px;height:31px}
 #ui .trail-hud .ik-choice button {min-height:42px}
 #ui .trail-hud .ik-choice .tr-choice {flex-direction:row;gap:3px}
 #ui .trail-hud .ik-choice .tr-three {gap:4px}
}
`;

export function dogPage(g,ops,lex,action) {
  const {w}=ops,s=g.trailCareer;
  const title=d=>w(...finds[d.item]);
  const role=()=>[w("Знакомство","Meet Iskra"),w("Напарница","Companion"),w("Следопыт","Tracker"),w("Вожак","Lead dog")][training(s)];
  const route=d=>w(...finds[d.item].slice(2));
  const totals=n=>`<div class="ik-counters"><span>${icon("coin")}+${n.coins}</span><span>${icon("badge")}+${n.marks}</span>
    <span class="ik-stock">${icon("crate")}+${n.supplies}</span></div>`;
  function launch() {
    if(completed(s)<4) return "";
    const line=!graduated(s)?w("Познакомиться с лайкой","Meet the tracking dog"):
      role()+" · "+graduated(s)+"/12"+(s.search.rest?w(" · Отдыхает"," · Resting"):"");
    return action("dog-home",portrait+"<span>"+w("Поиск с Искрой","Search with Iskra")+"<small>"+line+"</small></span>›","ik-home");
  }
  function ribbon(d) {
    return `<div class="tr-banner ik-cover">${panorama(d.biome)}<div>${portrait}<section>
      <small>${lex.zone(d.biome)} · ${d.extra?w("Заказ ","Request ")+(d.round+1):w("Поиск ","Search ")+(d.item+1)+"/12"}</small>
      <strong>${title(d)}</strong></section></div></div>`;
  }
  function profile() {
    if(!graduated(s)) return "";
    const present=dogGuides(s);
    const range=fetchRadius(s);
    const distance=w(String(range).replace(".",",")+" м",range+" m");
    const desc=present?w("Идёт рядом в лагере и помогает читать следы на тропе.","By your side in camp and on the trail."):
      w("Искра отдыхает в зимовье. На поиск вещей пойдёт с тобой.","Iskra is resting at the lodge. She still joins you on searches.");
    const active=s.search.fetch;
    const mode=active?w("Апорт","Fetch"):w("Рядом","Heel");
    const rule=w("По команде «Апорт» Искра приносит по одной вещи с охоты, пока в рюкзаке есть место.",
      "With Fetch on, Iskra brings back one hunting drop at a time while your pack has room.");
    const level=graduated(s)<7?7:graduated(s)<12?12:0;
    const next=(level===7?5.5:7)+rangeBonus(s);
    const more=level?w(`После ${level} находок радиус вырастет до ${String(next).replace(".",",")} м.`,`After ${level} finds, her range grows to ${next} m.`):"";
    const control=present?`<section class="ik-camp">
      <div class="ik-mode"><b>${w("В лагере","In camp")}</b><span>${mode} · ${distance}</span></div>
      <p>${rule} ${more}</p>
      <small>${w("Принесено вещей","Items retrieved")} · ${s.search.fetched}</small>
      ${action("fetch-"+Number(active),active?w("Команда «Рядом»","Call to heel"):w("Команда «Апорт»","Ask to fetch"),active?"sea-other":"sea-big")}
    </section>`:"";
    return `<article class="sea-card ik-find"><div class="ik-title">${portrait}<div><strong>${w("Искра","Iskra")} · ${role()}</strong><small>${desc}</small></div></div>
      ${control}
      ${action("rest-"+Number(!!s.search.rest),present?w("Оставить отдыхать","Rest at lodge"):w("Позвать Искру","Call Iskra"),"sea-other")}</article>`;
  }
  function page(chosen=-1,relinquish=false) {
    const a=s.outing;
    const n=graduated(s),done=completed(s);
    const key=a?a.key:chosen<firstSearch?firstSearch+n:chosen;
    const d=searchMission(s,key,done);
    let html="";
    if(a && !d) html=`<article class="sea-card"><strong>${w("Идёт вылазка","Trip in progress")}</strong>
      <p>${w("Заверши её или смени задание.","Finish it or change trips to go on a search.")}</p>
      ${action("tab-orders",w("К заданию","View trip"),"sea-big")}</article>`;
    else if(!d) html=`<article class="sea-card"><strong>${w("Продолжение в новых угодьях","Another territory awaits")}</strong>
      <p>${w("Чтобы продолжить поиск, закончи вылазку №","To continue your search, finish trail trip #")+nextSearch(n)+"."}</p>
      ${action("tab-orders",w("К вылазкам","View trips"),"sea-big")}</article>`;
    else {
      const fee=searchFee(d,3,s.search.badges[d.item]||0);
      const progress=a?`<p>${w("Участков пройдено ","Sections cleared ")+a.found+"/"+d.steps} · ${w("Сохранено","Saved")}</p>`:"";
      const tip=d.extra?w("На знакомой тропе новые следы. Пройди четыре участка и принеси находку.","Fresh scents on the trail. Clear four sections and return the item."):route(d);
      html=ribbon(d)+`<article class="sea-card ik-find"><p>${tip}</p>${progress}
        <small>${w("За три звезды","For three stars")}</small>${totals(fee)}
        ${action(a?"resume":"search-"+key,a?w("Продолжить поиск","Resume search"):w("Взять Искру на поиск","Start with Iskra"),"sea-big")}
        ${a?relinquish?'<div class="tr-two">'+action("keep",w("Оставить","Keep"))+action("cancel-"+a.id,w("Отменить","Abandon"),"tr-warn")+'</div>':
          action("abandon",w("Сменить задание","Change trip"),"sea-link"):""}</article>`;
    }
    const guide=`<details class="tr-rules"><summary>${w("Как работать с Искрой","How to work with Iskra")}</summary>
      <p>${w("Дай лайке обнюхать вещь. Она замрёт, вытянув нос к нужному месту. Выбери его, а в конце позови Искру и забери находку.",
        "Give her the scent. When she stops, follow her nose and choose a spot. Call her back and collect the item.")}</p>
      <p>${w("За находку получишь звезду. Ещё одну за поиск без ошибок и одну за поиск без подсказки с одной ошибкой или меньше. Повторить команду можно бесплатно.",
        "Earn one star for the find, one for a perfect search and one for using no hints with at most one mistake. You can always repeat a command.")}</p></details>`;
    let history="";
    if(n && !a) {
      if(d && d.key!==firstSearch+n) history+=action("dog-home",w("К следующему поиску","Next search"),"sea-link");
      history+=`<div class="tr-heading"><b>${w("Книга находок","Finds")}</b>
        <span>★ ${s.search.badges.reduce((a,b)=>a+b,0)}/${searchLength*3}</span></div><div class="ik-log">`;
      for(let i=n-1;i>=0;i--)
        history+=action("dog-"+(firstSearch+i),"<b>"+w(...finds[i])+"</b>"+stars(s.search.badges[i]),"tr-leg");
      history+="</div>";
    }
    return html+profile()+guide+history+action("tab-orders",w("На тропу","Back to trail"),"sea-link");
  }
  function result(d) {
    const note=d.bond===1?w("Искра теперь рядом в лагере. В «Поиске с Искрой» доступна команда «Апорт». На тропе она покажет направление, если попросишь подсказку.","Iskra joins you in camp. Choose Fetch under Search with Iskra to have her bring back game. On the trail, ask her for a hint."):
      d.bond===2?w("Искра выучила команду «Тише». Теперь с ней звери позже замечают шаги.","Iskra learned to move quietly. Animals take longer to notice your steps."):
      d.bond===3?w("Все находки вернулись домой. Искра заслужила новый ошейник и ещё одну подсказку на вылазках.","All items are home. Iskra earned a new collar and an extra trail hint."):"";
    return ribbon(d)+`<article class="sea-card ik-find">
      <div class="tr-heading"><b>${w("Искра нашла!","Iskra found it!")}</b>${stars(d.stars)}</div>
      ${totals(d)}<p>${w("Ошибки ","Mistakes ")+d.misses+w(" · Подсказки "," · Hints ")+d.help}</p>
      <p>${w("Монеты поступили в лагерь, припасы в зимовье.","Coins went to camp and supplies to the lodge.")}</p>
      ${note?"<p>"+note+"</p>":""}${action("dog-home",w("К поискам","More searches"),"sea-big")}
      <div class="tr-two">${action("tab-orders",w("На тропу","To trail"))}${action("leave",w("В лагерь","To camp"))}</div>
    </article>`;
  }
  return {launch,page,result};
}

export function dogHint(r,w) {
  if(r.phase==="nose") return r.a.found?w("Дай Искре проверить запах","Have Iskra check the scent"):w("Покажи Искре образец запаха","Give Iskra the scent");
  if(r.phase==="range") return r.fork.wind?w("Боковой ветер. Дождись стойки.","Crosswind. Wait until she points."):w("Она ищет. Дождись стойки.","Searching. Wait for the point.");
  if(r.phase==="mark") {
    if(r.assist || r.def.item===0 && !r.def.extra) return r.fork.right<0?w("Искра смотрит на пень","Iskra points at the stump"):
      r.fork.right>0?w("Искра смотрит на камни","Iskra points at the cairn"):w("Искра смотрит на куст","Iskra points at the bush");
    return w("Куда смотрит Искра?","Where is Iskra pointing?");
  }
  if(r.phase==="cold") return w("Запах пропал. Дай ей вернуться.","Scent lost. Let her return.");
  if(r.phase==="pursuit") return w("Искра взяла след","Iskra is on the scent");
  if(r.phase==="fetch") return w("Нашла! Позови её к себе.","Found it! Call her back.");
  if(r.phase==="returnDog") return w("Искра несёт находку","Iskra is bringing it back");
  if(r.phase==="give") return w(...finds[r.def.item]);
  return w("Находка у тебя","Item recovered");
}

export function dogActions(r,w,btn) {
  if(r.phase==="nose") return btn("sniff",w("Искра, ищи!","Iskra, search!"),"tr-action ik-wide");
  if(r.phase==="mark") return `<div class="ik-choice"><div class="${r.fork.xs.length===2?"tr-pair":"tr-three"}">`+
    r.fork.xs.map(p=>btn("spot"+p.side,landmark(p.side)+
      (p.side<0?w("Пень","Stump"):p.side>0?w("Камни","Cairn"):w("Куст","Bush")),"tr-choice")).join("")+
      "</div>"+btn("restart",'<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 1 1 3 7M4 4v7h7"/></svg>',"ik-redo",`aria-label="${w("Повторить поиск","Repeat search")}"`)+"</div>";
  if(r.phase==="fetch") return btn("recall",w("Ко мне!","Come!"),"tr-action ik-wide");
  if(r.phase==="give") return btn("accept",w("Взять находку","Collect item"),"tr-action ik-wide");
  return "";
}
