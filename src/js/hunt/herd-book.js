import {completed} from "../trail-state.js";
import {driveGate,drives,firstDrive,extraDrive,driveMission,driveCount} from "./herd-state.js";
import {driveFee} from "./herd.js";
import {icon,panorama,plate,stars} from "./art.js";

const cards=[
  ["Два оленёнка","Two fawns",
    "Рубка остановилась. Дай семье пройти к лугу. Нажми «Влево» — Искра зайдёт справа. Веди оленей через розовый кипрей к жёлтым флажкам.",
    "The saws are silent. Help the deer reach the meadow. Tap Left and Iskra goes around on the right. Take them past the pink fireweed to the yellow flags."],
  ["Поросята на просеке","Piglets at the clearing",
    "Малыши застряли у порубочных остатков. Ищи тропу между камнями. Если впереди тупик, можно вернуться на шаг.",
    "The piglets are stuck in the slash. Find a path between the rocks. You can take a step back if the way ahead is blocked."],
  ["Осиная поляна","Wasp meadow",
    "Под корягой гудит осиное гнездо. Не дай оленям разбрестись. Место для прохода видно между стволами.",
    "Wasps are buzzing under the roots. Keep the family together. There’s a gap between the trunks."],
  ["Первый порыв","A sudden gust",
    "Ветер несёт запах лесорубов. Лосей снесёт на один проход по ветру. Дай команду «Собрать», и Искра удержит стадо один ход.",
    "The wind carries the loggers’ scent. The moose drift one lane downwind. Use Gather and Iskra holds them together for one move."],
  ["Песчаная коса","The sandbar",
    "За ночь река унесла часть косы. На каждом повороте смотри на ветер. Искра слушается и твоего свистка, и жеста.",
    "The river took half the sandbar last night. Watch the wind at each turn. Iskra knows your whistle and hand signals."],
  ["Камыши","Reed beds",
    "В камышах слышен визг. Семья кабанов спешит к воде. Веди их там, где берег пологий.",
    "A squeal from the reeds. A family of boars is rushing to the water. Lead them down the gentle bank."],
  ["По краю осыпи","Along the scree",
    "Под копытами сыплется мелкий камень. Выйди к тропе под защитой скал, прежде чем перевал закроет туман.",
    "Loose stone rattles under the hooves. Find the sheltered trail before fog covers the pass."],
  ["Старая штольня","Old adit",
    "Гул вагонеток гонит кабанов с перевала. За отвалом начинается тропа к дубраве.",
    "Ore carts rumble in the hills. The boars are fleeing the pass. Find the oak trail beyond the rubble."],
  ["След на седловине","Saddle tracks",
    "Лосята впервые идут через хребет. За седловиной подхватит встречный порыв. Приглядывай за отстающим.",
    "The calves have never crossed the ridge. The wind turns at the saddle. Keep an eye on the straggler."],
  ["Первая пороша","First snow",
    "Под снегом не видно старой колеи. На развилках ориентируйся по камням и сухим стеблям кипрея.",
    "Fresh snow hides the old wheel ruts. Look for stones and fireweed at the forks."],
  ["Ледяной овраг","The frozen ravine",
    "Кабаны спустились за желудями. Наледь сомкнулась у них за спиной. Ищи проход к опушке.",
    "The boars went down for acorns. Ice sealed the path behind them. Find a way out to the trees."],
  ["Возвращение в долину","Back to the valley",
    "Видишь оленят? Они подросли. За последними флажками семья выйдет в тихую долину у зимовья.",
    "See the fawns? They’ve grown. Past the last flags the family will find the quiet valley by the lodge."],
  ["Дальний перегон","The long drive",
    "Звери меняют угодья вслед за сезоном. Огляди тропу. На новом маршруте ветер может дуть с другой стороны.",
    "The seasons change and so do the grazing grounds. Scout the path. The wind may turn on this route."]
];
export function herdBook(g,ops,lex,button) {
  const {w}=ops;
  const title=w("Перегон с Искрой","Herding with Iskra");
  const label=i=>w(cards[i][0],cards[i][1]);
  const total=s=>s.herd.stars.reduce((a,n)=>a+n,0);
  const prize=n=>({
    3:w("Зоркий глаз. Искра замечает добычу для «Апорта» на метр дальше.","Sharp eye. Iskra can fetch hunting drops one metre farther away."),
    6:w("Помощник егеря. Ещё один жетон за каждое спасение из силков.","Warden’s helper. One more token for each snare rescue."),
    9:w("Дальний свисток. Ещё один метр к дальности «Апорта».","Long whistle. One more metre of range for Fetch."),
    12:w("Долина открыта. Новые перегоны теперь доступны круглый год.","The valley is open. New drives are available all year.")
  })[n];
  function launch() {
    const s=g.trailCareer;
    if(completed(s)<driveGate(0)) return "";
    const n=drives(s);
    const line=s.outing?.key>=firstDrive && s.outing.key<=extraDrive?w("Вернуться к стаду","Return to the herd"):
      n<driveCount?n+"/12 · "+label(n):label(n)+" · ★ "+total(s)+"/36";
    return button("herd-home",plate("deer")+"<span>"+title+"<small>"+line+"</small></span>›","nw-link hd-link");
  }
  function page(selection,drop) {
    const s=g.trailCareer,n=drives(s),a=s.outing,done=completed(s);
    const active=a?.key>=firstDrive && a.key<=extraDrive;
    const key=active?a.key:selection<0?n+firstDrive:selection;
    const d=driveMission(s,key,done);
    const i=key-firstDrive;
    const top=`<div class="tr-banner hd-cover">${panorama(d?.biome??Math.min(3,Math.floor(n/3)))}
      <div><section><small>${n}/12　★ ${total(s)}/36</small><strong>${title}</strong></section></div></div>`;
    let main;
    if(d && (!a || active)) {
      const best=s.herd.stars[i]||0,fee=driveFee(d,3,best);
      const next=active?w("Вернуться к стаду","Return to herd"):best?w("Пройти ещё раз","Replay"):w("Вывести стадо","Lead the herd");
      main=`<article class="sea-card nw-call"><div class="tr-row">${plate(d.kind)}
        <div><strong>${d.extra?"":(i+1)+". "}${label(i)}</strong>
        <small>${lex.zone(d.biome)} · ${lex.animal(d.kind)} · ${active?a.moves.length:0}/${d.path.length}</small></div></div>
        <p>${w(cards[i][2],cards[i][3])}</p>
        <div class="nw-prize">${w("За три звезды","For three stars")}
          <span>${icon("coin")}${fee.coins}</span><span>${icon("badge")}${fee.marks}</span><span>${icon("crate")}${fee.supplies}</span></div>
        ${button(active?"resume":"drive-"+key,next,"sea-big")}
        ${active?drop?`<div class="tr-two">${button("keep",w("Оставить","Keep"))}${button("cancel-"+a.id,w("Сбросить","Abandon"),"tr-warn")}</div>`:button("abandon",w("Сменить задание","Change trip"),"sea-link"):""}
      </article>`;
    } else if(a) main=button("tab-orders",w("К активной вылазке","Back to current trip"),"sea-big");
    else main=`<article class="sea-card"><p>${w("Следующий перегон откроется после вылазки № ","The next drive opens after trip ")}${driveGate(n)}.</p>
      ${button("tab-orders",w("На тропу","Take the trail"),"sea-big")}</article>`;
    let list="";
    for(let k=0;k<=n;k++) {
      const job=driveMission(s,firstDrive+k,done);
      if(!job) break;
      if(k%3===0 && k<12) list+=`<b class="tr-zone">${lex.zone(job.biome)}</b>`;
      list+=button("herd-"+job.key,`${plate(job.kind)}<span>${job.extra?"":(k+1)+". "}${label(k)}
        <small>${job.extra?lex.zone(job.biome):lex.animal(job.kind)}</small></span>${s.herd.stars[k]?stars(s.herd.stars[k]):"›"}`,
        "tr-leg",!!a,'aria-pressed="'+(key===job.key)+'"');
    }
    const tier=Math.min(12,3+Math.floor(n/3)*3);
    const note=`<article class="sea-card nw-bonus hd-prize">
      <b>${w("Награда за ","After ")}${tier} ${w(tier===3?"перегона":"перегонов","drives")}</b><p>${prize(tier)}</p></article>`;
    return top+main+note+`<details class="tr-rules"><summary>${w("Как вести стадо","Herding guide")}</summary>
      <p>${w("Выбирай направление для стада. Искра зайдёт с другой стороны. Можно нажать на метку на земле или на одну из трёх стрелок внизу.",
        "Choose a direction for the herd. Iskra will circle behind them. Tap a marker on the ground or use the three arrows below.")}</p>
      <p>${w("В ветер стадо сносит на один проход по стрелке. Команда «Собрать» отменяет снос на один ход. Два прохода сразу не перескочить.",
        "Wind pushes the herd one lane with the arrow. Gather cancels the drift for one move. You can only move across one lane at a time.")}</p>
      <p>${w("По звезде за выход к флажкам, за кипрей и за путь без подсказок. Шаги можно отменять. На клавиатуре жми ← ↑ →, пробел, R для отмены и H для подсказки.",
        "Earn a star for reaching the flags, one for fireweed and one for going without hints. Undo is free. Use ← ↑ →, Space, R for undo and H for a hint.")}</p>
      ${[3,6,9,12].map(k=>`<p>${k<=n?"✓":k+". "} ${prize(k)}</p>`).join("")}</details>`+list;
  }
  function result(d,photo) {
    const s=g.trailCareer;
    return `<div class="tr-results nw-result hd-result"><small>${label(d.key-firstDrive)}</small>
      <strong>${w("Вся семья в сборе","Safe and together")}</strong>${stars(d.stars)}
      <div><span class="tr-fee">${icon("coin")}+${d.coins} ${icon("badge")}+${d.marks} ${icon("crate")}+${d.supplies}</span></div></div>
      ${photo?'<div class="tr-print"></div>':""}
      <article class="sea-card"><div class="tr-row">${plate(d.kind)}<div><strong>${lex.animal(d.kind)} · ${lex.zone(d.biome)}</strong>
      <small>${drives(s)}/12 · ★ ${total(s)}/36</small></div></div>
      ${prize(d.milestone)?`<p><strong>${prize(d.milestone)}</strong></p>`:""}
      ${d.promotion?`<p>${w("Новое звание · ","Promoted · ")}${lex.role(d.rank)}</p>`:""}
      <p>${d.flower?"✓":"○"} ${w("Кипрей","Fireweed")}　${d.hints?"○":"✓"} ${w("Без подсказок","No hints")}</p>
      ${button("herd-home",title,"sea-big")}
      <div class="tr-two">${photo?button("print",w("Сохранить фото","Save photo")):""}${button("leave",w("В лагерь","To camp"))}</div></article>`;
  }
  return {launch,page,result};
}
