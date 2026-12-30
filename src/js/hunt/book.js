import {firstFlight} from "./flight-state.js";
import {flightBook} from "./flight-book.js";
import {herdBook} from "./herd-book.js";
import {firstDrive} from "./herd-state.js";
import {nightBook} from "./watch-book.js";
import {firstWatch} from "./watch-state.js";
import {dogPage} from "./search-ui.js";
import {firstSearch,graduated} from "./search-state.js";
import {acceptsTrail,completed,errands,fieldMission,gearPrices,readMission,rank,
  signCount,tracks,totalStars,trailFee,buyFieldKit,shelveTrail} from "../trail-state.js";
import {cabinPages,coatName} from "./hut.js";
import {firstPatrol,folderSize} from "./hut-state.js";
import {hasCabin} from "./refuge.js";
import {icon,imprint,plate,stars,panorama} from "./art.js";

const kitNames={
  boots:["Мягкие сапоги","Soft boots","Шаг тише на 9% и чуть быстрее за уровень.","Each level cuts noise by 9% and speeds up your step."],
  glass:["Бинокль","Field glasses","Шире окно точности. Легче держать фокус.","A wider target and more time to steady your hand."],
  raven:["Ручной ворон","Raven","Разведка с воздуха после третьей вылазки. До трёх подсказок на тропе. На третьем уровне помогает подбирать добычу.","Scout from the sky after trip three. Up to three hints. At level three, the raven helps gather loot."],
  pipe:["Манок","Decoy whistle","Один раз за вылазку снижает тревогу и подзывает зверя. Выше уровень — точнее прицел.","Calms and draws in an animal once per trip. Higher levels improve aim."],
  cloak:["Егерский плащ","Ranger cloak","Маскирует запах. Тревога растёт на 11% медленнее за уровень.","Hides your scent. Each level slows alert by 11%."]
};
const action=(id,label,style="",disabled=false,extra="")=>`<button type="button" class="${style}" data-trail="${id}" ${extra} ${disabled?"disabled":""}>${label}</button>`;
const coin=(c,m)=>`<span class="tr-fee">${icon("coin")}<b>+${c}</b> ${icon("badge")}<b>+${m}</b></span>`;
const payouts=(w,s,d)=>{
  const base=trailFee(d,s,1),best=trailFee(d,s,3);
  return `<span class="tr-fee">${icon("coin")}${base.coins}–${best.coins} ${icon("badge")}${base.marks}${base.marks===best.marks?"":"–"+best.marks}</span>`;
};

export function trailBook(g,hud,ops,lex,depart) {
  const {w}=ops;
  const cabin=cabinPages(g,ops,lex,action);
  const dog=dogPage(g,ops,lex,action);
  const watch=nightBook(g,ops,lex,action);
  const flock=herdBook(g,ops,lex,action);
  const wings=flightBook(g,ops,lex,action);
  let nose=-1,night=-1,drive=-1,flight=-1;
  let hutTab="home";
  let page=null,pane="orders",selected=0,busy=null,relinquish=false,notice="",entry=null,picture=null;
  function playable(s,key) {
    const d=fieldMission(s,key);
    if(d && g.peaceful && d.task==="hunt") d.task="look";
    return d;
  }
  function headline(d) {
    return `<div class="tr-banner">${panorama(d.biome)}
      <div><small>${lex.zone(d.biome)} · ${d.patrol?lex.job(d.task):d.special?w("Заказ","Order"):w("Вылазка ","Trip ")+(d.key+1)+"/20"}</small><strong>${lex.title(d)}</strong></div></div>`;
  }
  function contract(s) {
    const a=s.outing;
    if(a?.key>=firstFlight) return wings.page(-1,relinquish);
    if(a?.key>=firstDrive) return flock.page(-1,relinquish);
    if(a?.key>=firstWatch) return watch.page(-1,relinquish);
    if(a?.key>=firstSearch) return dog.page(-1,relinquish);
    const d=a?readMission(s,g.peaceful):playable(s,selected);
    const loan=d.task==="hunt"&&!g.rifleHunt.level;
    const main=action(a?"resume":"start-"+d.key,a?w("Продолжить вылазку","Resume trip"):
      (d.task==="hunt"?w("Выйти на охоту","Go hunting"):w("Выйти на тропу","Take the trail")),"sea-big",busy===page);
    let more="";
    if(a) {
      more=`<p>${a.installed?w("Камера на месте","Camera in place"):a.atHide?w("Уже в укрытии","At the hide"):w("Следы ","Prints ")+a.signs+"/"+(d.patrol?3:signCount(d))} · ${w("Прогресс сохранён","Progress saved")}</p>`;
      more+=relinquish?
        `<div class="tr-two">${action("keep",w("Оставить","Keep"))}${action("cancel-"+a.id,w("Сбросить след","Abandon"),"tr-warn")}</div>`:
        action("abandon",w("Сменить задание","Change trip"),"sea-link");
    } else if(d.task==="hunt") more=action("care-"+d.key,icon("look")+w("Взять камеру вместо ружья","Take a camera instead"),"sea-other");
    const detail=`<div class="tr-row">${plate(d.kind)}<div><strong>${lex.animal(d.kind)}</strong>
      <span>${lex.job(d.task)}${d.special?w(" · редкий облик"," · rare coat"):""}</span></div>${d.patrol?coatName(d.variant,w):payouts(w,s,d)}</div>`;
    const rules=`<details class="tr-rules"><summary>${w("Как получить три звезды","How to earn three stars")}</summary><p>
      ${w("Первая звезда за вылазку, вторая за верные решения без ошибок, третья за тихий подход и точный кадр или выстрел. Подсказки не снижают награду.",
      "Finish the trip for a star, make no mistakes for a second, stay quiet and aim precisely for a third. Hints cost no stars.")}</p>
      <p>${w("Монеты идут в лагерь. Жетоны можно тратить на снаряжение. Оставив задание, ты вернёшься к последнему следу или укрытию.",
      "Coins go to camp. Spend tokens on trail gear. Returning to camp saves the last trail or hide.")}</p></details>`;
    const booking=`<article class="sea-card">${detail}<p>${lex.story(d)}</p>
      ${loan?`<p class="tr-loan">${w("Егерь одолжит ружьё на эту вылазку.","The warden will lend you a rifle for this trip.")}</p>`:""}${main}${more}</article>`;
    const next=completed(s);
    let extra="";
    if(!a && next>=4) {
      const offer=[20,21,22].map(key=>{
        const mission=playable(s,key);
        return action("order-"+key,plate(mission.kind)+`<span>${lex.animal(mission.kind)}<small>${lex.job(mission.task)}</small></span>`,"tr-order",false,
          `aria-pressed="${key===selected}"`);
      });
      extra=`<div class="tr-heading"><b>${w("Поручения егеря","Warden’s orders")}</b>
        <span>${w("Серия ","Set ")}${s.round+1}</span></div><div class="tr-orders">${offer.join("")}</div>
        <p class="sea-caption">${w("Выбери одно поручение. После выполнения егерь принесёт три новых.",
          "Choose an order. Complete it to refresh all three.")}</p>`;
    }
    const progress=next===20?
      `<p class="sea-caption">${w("Вся тропа пройдена. Собери 60 звёзд и найди семь редких окрасов.","Trail complete. Earn 60 stars and discover seven rare coats.")}</p>`:
      (next<4?`<p class="sea-caption">${w("После четвёртой вылазки откроются зимовье и сменные поручения.","Finish trip four to open the winter lodge and rotating orders.")}</p>`:"");
    const back=!a && selected!==next && next<20?action("order-"+next,w("К сюжету","Return to story")+" · "+lex.title(playable(s,next)),"sea-link"):"";
    return headline(d)+booking+back+cabin.launch()+dog.launch()+watch.launch()+flock.launch()+wings.launch()+extra+progress+(d.patrol?"":rules);
  }
  function tasks(s) {
    let list=`<div class="tr-heading"><b>${w("Сюжетные вылазки","Story trips")}</b><span>${completed(s)} / 20</span></div>`;
    if(s.outing) list+=action("tab-orders",w("К текущей вылазке","Back to current trip"),"sea-big");
    const next=completed(s);
    for(let i=0;i<errands.length;i++) {
      const [kind,,zone]=errands[i];
      if(i%4===0 && i!==16) list+=`<b class="tr-zone">${lex.zone(zone)}</b>`;
      const d=playable(s,i);
      if(!d) {
        const last=i<12?4*Math.ceil((i+1)/4):20;
        list+=`<div class="tr-locked">${w("Вылазки","Trips")} ${i+1}${last>i+1?"–"+last:""} · ${w("пока закрыто","locked")}</div>`;
        i=last-1;
        continue;
      }
      list+=action("order-"+i,`${plate(kind)}<span>${i+1}. ${lex.title(d)}<small>${lex.job(d.task)} · ${lex.animal(kind)}</small></span>${i===next?"›":stars(s.stars[i])}`,
        "tr-leg",!!s.outing && s.outing.key!==i,`aria-pressed="${selected===i}"`);
    }
    return list;
  }
  function shop(s) {
    return cabin.launch()+wings.launch()+`<p class="sea-caption">${w("Снаряжение остаётся у Гоблина. Оно действует уже со следующего выхода на тропу.",
      "Gear belongs to the Goblin and takes effect the next time you enter the trail.")}</p>`+Object.entries(gearPrices).map(([k,prices])=>{
      const level=s.gear[k],cost=prices[level];
      const name=w(...kitNames[k]);
      const about=w(...kitNames[k].slice(2));
      return `<article class="sea-card tr-gear"><div class="tr-row">${icon(k)}<div><strong>${name}</strong><small>${level} / 3</small></div>
        ${action("buy-"+k+"-"+level,cost?icon("badge")+cost:"✓","sea-buy",!cost||cost>s.marks,`aria-label="${cost?w("Купить ","Buy "):""}${name} · ${cost||level}"`)}</div>
        <p>${about}</p></article>`;
    }).join("");
  }
  function collection(s) {
    return cabin.launch()+`<article class="sea-card"><strong>${lex.role(rank(s))} · ${totalStars(s)} / 60 ★</strong>
      <p>${w("Наблюдения","Sightings")} · ${s.sightings}　${w("Спасения","Rescues")} · ${s.rescues}<br>
      ${w("Заработано монет","Coins earned")} · ${s.earned}　${w("Заказов","Orders")} · ${s.round}</p>
      <p>${w("Новые звёзды и первые восемь встреч с каждым зверем повышают звание.","New stars and your first eight encounters with each species raise your rank.")}</p></article>`+
      tracks.map((k,i)=>`<article class="sea-card"><div class="tr-row">${plate(k)}
        <div><strong>${lex.animal(k)} · ${s.records[i]}</strong><small>${w("Редкий окрас","Rare coat")} ${stars(s.rare[i])}</small></div>
        ${imprint(k)}</div><p>${lex.fact(k)}</p></article>`).join("");
  }
  function result(s) {
    const d=entry,loot=d.loot;
    if(d.flight) return wings.result(d,picture);
    if(d.herd) return flock.result(d,picture);
    if(d.watch) return watch.result(d,picture);
    if(d.search) return dog.result(d);
    const name=lex.title({...d,special:d.key>=20});
    const coins=d.coins+(loot?.coins||0);
    const next=completed(s);
    const ending=d.key===19 && next===20;
    const message=ending?w("Петли сняты. Звери снова проходят через перевал. В зимовье тебя всегда ждут.",
      "The snares are gone. Animals can cross the pass again. You are always welcome at the lodge."):"";
    let line=w("След прочитан","Trail complete");
    if(d.task==="rescue") line=w("Зверь на свободе","Back in the wild");
    if(d.task==="call") line=w("Зов услышан","Call answered");
    if(ending) line=w("Тропа снова открыта","Trail reopened");
    if(d.patrol) line=d.bonus?w("Все 21 фото в альбоме!","All 21 coats collected!"):
      d.fresh?w("Новый окрас в альбоме","New coat in the album"):w("Обход завершён","Patrol complete");
    const cabinLink=d.patrol?
      action("hut-home",w("Следующий обход","Next patrol"),"sea-big")+
      `<div class="tr-two">${action("hut-album",w("Фото","Photos")+" · "+folderSize(s.hut)+"/21")}${action("hut-build",w("Постройки","Build"))}</div>`:
      action("tab-orders",d.key>=20||next===20?w("К поручениям","View requests"):w("Следующая вылазка","Next trip"),"sea-big");
    return `<div class="tr-results">
      <small>${name}</small><strong>${line}</strong>${stars(d.stars)}
      <div>${coin(coins,d.marks)}${d.patrol?`<span class="hut-box">${icon("crate")}+${d.supplies}</span>`:""}</div></div>
      ${picture?'<div class="tr-print"></div>':""}
      <article class="sea-card"><div class="tr-row">${plate(d.kind)}<div><strong>${lex.animal(d.kind)}</strong>
      <small>${d.variant?coatName(d.variant,w)+" · ":""}${lex.job(d.task)}</small></div>${imprint(d.kind)}</div>
      ${message?"<p>"+message+"</p>":""}
      ${d.promotion?"<p>"+w("Новое звание · ","Promoted · ")+lex.role(d.rank)+"</p>":""}
      ${loot?"<p>"+w("В рюкзаке +","In your pack +")+loot.bag+(loot.ground?w(" · У ног героя в лагере "," · At your feet in camp ")+loot.ground:"")+"</p>":""}
      <p>${w("Ошибок","Mistakes")} · ${d.misses}${d.patrol?"":"　"+w("Зверь вспугнут","Scares")+" · "+d.scares}</p>
      ${cabinLink}${!d.patrol && [2,6,10,14].includes(d.key)?wings.launch():""}${!d.patrol && [5,9,13,17].includes(d.key)?flock.launch():""}${!d.patrol && [7,8,12,16].includes(d.key)?watch.launch():""}${!d.patrol && d.key===3?dog.launch():""}${!d.patrol && (d.loot?.ground || next===4 || ending)?cabin.launch():""}
      <div class="tr-two">${picture?action("print",w("Сохранить фото","Save photo")):""}${action("leave",w("В лагерь","To camp"))}</div></article>`;
  }
  function paint(reset=true) {
    if(!page?.isConnected) return;
    const s=g.trailCareer;
    page.querySelector(".tr-wallet").innerHTML=`<b>${lex.role(rank(s))}</b><span>★ ${totalStars(s)}/60</span>
      <span title="${w("Жетоны","Tokens")}">${icon("badge")}${s.marks}</span>`;
    for(const button of page.querySelectorAll("nav button")) button.setAttribute("aria-pressed",button.dataset.trail==="tab-"+pane?"true":"false");
    const body=page.querySelector(".sea-body");
    const y=reset?0:body.scrollTop;
    body.innerHTML=pane==="flight"?wings.page(flight,relinquish):pane==="herd"?flock.page(drive,relinquish):pane==="watch"?watch.page(night,relinquish):pane==="dog"?dog.page(nose,relinquish):pane==="hut"?cabin.page(hutTab):pane==="orders"?contract(s):pane==="list"?tasks(s):pane==="gear"?shop(s):pane==="record"?collection(s):result(s);
    if(pane==="result" && picture) body.querySelector(".tr-print").append(picture);
    body.scrollTop=y;
    const tip=page.querySelector(".tr-notice");
    tip.textContent=notice;tip.hidden=!notice;
  }
  async function invoke(node) {
    if(busy===page || !page?.isConnected || !acceptsTrail(g)) return;
    const id=node.dataset.trail;
    const [verb,k,val]=id.split("-");
    const s=g.trailCareer;
    notice="";
    let reset=true;
    if(["start","resume","care","patrol","search","watch","drive","fly"].includes(verb)) {
      const owner=page;
      busy=owner;
      node.disabled=true;node.textContent=w("В путь…","Packing…");
      try {
        if(await depart(verb==="resume"?null:verb==="patrol"?firstPatrol+Number(k):Number(k),verb==="care",owner)) return;
        if(owner!==page) return;
        notice=w("Тропа пока занята. Попробуй ещё раз.","The trail is busy. Please try again.");
      } catch(error) {
        if(owner!==page) return;
        console.warn("Trail assets unavailable",error);
        notice=w("Не удалось загрузить лес. Проверь связь и повтори.","Couldn’t load the forest. Check your connection and retry.");
      } finally {if(busy===owner) busy=null;}
      if(owner!==page) return;
    } else if(verb==="wing" && completed(s)>=3) {
      flight=k==="home"?-1:Number(k);pane="flight";relinquish=false;
    } else if(verb==="herd" && completed(s)>=6) {
      drive=k==="home"?-1:Number(k);pane="herd";relinquish=false;
    } else if(verb==="night" && completed(s)>=8) {
      night=k==="home"?-1:Number(k);pane="watch";relinquish=false;
    } else if(verb==="dog" && hasCabin(g)){
      pane="dog";nose=k==="home"?-1:Number(k);relinquish=false;
    } else if(verb==="fetch" && hasCabin(g) && graduated(s) && !s.search.rest) {
      reset=false;
      if(Number(k)===Number(s.search.fetch)) {
        s.search.fetch=!s.search.fetch;ops.save();
        notice=s.search.fetch?w("Апорт! Искра принесёт добычу.","Fetch! Iskra will retrieve game."):
          w("Рядом! Искра останется с тобой.","Heel! Iskra will stay with you.");
      }
    } else if(verb==="rest" && hasCabin(g) && graduated(s)) {
      reset=false;
      if(Number(k)===Number(s.search.rest)) {
        s.search.rest=!s.search.rest;ops.save();
        notice=s.search.rest?w("Искра осталась у печки","Iskra stayed by the stove"):w("Искра с тобой","Iskra is with you");
      }
    } else if(verb==="hut" && hasCabin(g)) {
      pane="hut";hutTab=k;relinquish=false;
    } else if(["work","swap","take","stow"].includes(verb)) {
      reset=false;
      notice=cabin.act(verb,k,val);
      if(notice) {
        ops.audio.play(verb==="work"?"upgrade_bought":"jar_clink",{vol:.44});
        ops.save();
      } else notice=w("Запасы изменились. Проверь остаток.","Stock changed. Check available goods.");
    } else if(verb==="tab") {
      pane=k;relinquish=false;
    } else if(verb==="order") {
      if(!s.outing && playable(s,Number(k))) selected=Number(k);
      pane="orders";
    } else if(verb==="abandon") {
      relinquish=true;reset=false;
    } else if(verb==="keep") {
      relinquish=false;reset=false;
    } else if(verb==="cancel") {
      if(shelveTrail(g,Number(k))) {
        ops.save();
        selected=Math.min(completed(s),20);relinquish=false;pane="orders";nose=night=drive=flight=-1;
      }
    } else if(verb==="buy") {
      reset=false;
      if(buyFieldKit(g,k,Number(val))) {
        ops.audio.play("upgrade_bought",{vol:.44});
        notice=w(...kitNames[k])+" · "+s.gear[k]+" / 3";
        ops.save();
      }
    } else if(verb==="leave") {
      hud.closeSheet();return;
    } else if(verb==="print" && picture && entry) {
      const a=document.createElement("a");
      a.download="lesnoy-"+entry.kind+"-"+s.trips+".png";
      a.href=picture.toDataURL("image/png");
      document.body.append(a);a.click();a.remove();
      return;
    }
    paint(reset);
    if(verb==="buy") page.querySelector('[data-trail^="buy-'+k+'-"]')?.focus({preventScroll:true});
  }
  function open(outcome=null,photo=null) {
    const s=g.trailCareer;
    if(!acceptsTrail(g)) return;
    pane=outcome?"result":"orders";entry=outcome;picture=photo;
    selected=s.outing && s.outing.key<firstPatrol?s.outing.key:Math.min(20,completed(s));notice="";relinquish=false;
    const tabs=[["orders",w("Тропа","Trail")],["list",w("Задания","Trips")],
      ["gear",w("Снаряжение","Gear")],["record",w("Атлас","Atlas")]];
    page=hud.mountSheet("trail-book",icon("track"),w("Тропа следопыта","Tracker’s trail"),
      '<div class="tr-wallet"></div><nav class="sea-tabs tr-tabs">'+tabs.map(([k,t])=>action("tab-"+k,t)).join("")+
      '</nav><div class="sea-body"></div><div class="tr-notice" role="status" hidden></div>',"sea-sheet tr-book");
    const owner=page;
    owner.addEventListener("click",event=>{
      const node=event.target.closest("[data-trail]");
      if(node && !node.disabled && owner===page && page.isConnected) void invoke(node);
    });
    paint();
  }
  return {open};
}
