import {icon,plate,stars} from "./art.js";
import {cabinArt} from "./hut-art.js";
import {barter,hasCabin,improve,inReach,stow,supplyAmount,withdraw} from "./refuge.js";
import {completed,readMission} from "../trail-state.js";
import {boxCount,coatSlot,folderSize,hides,hutCapacity,openZones,patrolOffer,
  siteCount,sitePrices,tracks,tradeCosts,zones} from "./hut-state.js";

const improvements={
  sled:["Грузовые сани","Cargo sled","Расширяют запасник и помогают собирать добычу чуть дальше от героя.",
    "Increase the pantry size and collect loose game a little farther away."],
  blind:["Вышка","Watchtower","Прощает по одному пробному снимку за уровень. На третьем каждый обход приносит ещё жетон.",
    "One free test shot per level. Earn an extra token per patrol at level three."],
  bridge:["Настил","Boardwalk","На обходе Гоблин идёт быстрее. На третьем уровне пройдёт тот же путь за три четверти времени.",
    "Move more quickly on patrol. At level three you can cover the trail in three-quarters of the time."],
  feeder:["Кормушка","Feeder","За обход +1 ящик. Со 2-го уровня за три звезды +2 ящика. С 3-го всегда +2.",
    "One extra crate per patrol. At level two, get two for three stars. At level three, always get two."]
};
const kinds=[["Мясо","Meat"],["Шкуры","Hides"],["Мех","Fur"],["Рога","Antlers"]];
const labels=[["Серебро","Silver"],["Янтарь","Amber"],["Сумрак","Dusk"]];
export const coatName=(variant,w)=>w(...labels[variant-1]);
const wallet=(n)=>`<span class="hut-box">${icon("crate")}${n}</span>`;
export function cabinPages(g,ops,lex,action) {
  const {w}=ops;
  const s=g.trailCareer;
  const total=()=>folderSize(s.hut);
  const title=w("Зимовье","Winter lodge");
  function launch() {
    if(!hasCabin(g)) return "";
    const near=inReach(g,ops).length;
    return action("hut-home",icon("hut")+`<span>${title}<small>${near?
        w("Добыча у ног · ","Loose game · ")+near:w("Обход угодий · ","Wildlife patrol · ")+total()+"/21"}</small></span>›`,"tr-hut-link");
  }
  function page(tab) {
    const hut=s.hut;
    const nav=[["home",w("Обход","Patrol")],["build",w("Постройки","Build")],
      ["stock",w("Запасы","Stock")],["album",w("Фото","Photos")]];
    const cost=boxCount(hut);
    const heading=`<div class="hut-top">
      ${tab==="home"?cabinArt(hut):""}
      <div class="tr-heading"><b>${title} · ${siteCount(hut)}/12</b>${wallet(hut.supplies)}</div>
      <div class="hut-tabs">${nav.map(([key,n])=>action("hut-"+key,n,"",false,`aria-pressed="${key===tab}"`)).join("")}</div></div>`;
    const back=action("tab-orders",w("Вернуться на тропу","Back to trail"),"sea-link");
    const content=tab==="build"?build(hut):tab==="stock"?pantry(hut,cost):tab==="album"?album(hut):routes(hut);
    return heading+content+back;
  }
  function routes(hut) {
    const max=openZones(completed(s));
    const a=s.outing;
    const resume=a?`<article class="sea-card"><strong>${lex.title(readMission(s,g.peaceful))}</strong>
      <p>${w("Закончи вылазку или смени задание на тропе.","Complete your active trip or change the assignment on the trail.")}</p>
      ${action("tab-orders",w("К заданию","View trip"),"sea-big")}</article>`:"";
    let offers="";
    for(let i=0;i<max;i++) {
      const offer=patrolOffer(hut,i);
      const current=hut.album[coatSlot(offer.kind,offer.variant)];
      const low=supplyAmount(hut,{biome:i},1,s),reward=supplyAmount(hut,{biome:i},3,s);
      offers+=action("patrol-"+i,plate(offer.kind)+`<span>${lex.zone(i)}
        <small>${lex.animal(offer.kind)} · ${coatName(offer.variant,w)}${current?" ✓":""}</small></span>
        ${wallet("+"+low+"–"+reward)} ›`,"tr-leg",!!a);
    }
    const deposit=inReach(g,ops).length;
    const tip=deposit?action("hut-stock",icon("sled")+w("Убрать добычу с земли","Store loose game")+" · "+deposit,"sea-other"):"";
    const hint=max<zones.length?`<small>${w("Дальше","Up next")} · ${lex.zone(max)} · ${w("после вылазки ","after trip ")}${zones[max].from}</small>`:"";
    return tip+resume+`<div class="tr-heading"><b>${w("Фотоловушки","Trail cameras")}</b>
      <span>${w("Снимки","Photos")} · ${total()}/21</span></div>
      <p class="sea-caption">${w("Выбери участок. Установи камеру на свежем следе и сними редкий окрас. Чем меньше ошибок, тем больше припасов для построек.",
        "Choose a site. Set up a camera on fresh tracks and photograph a rare coat. Fewer mistakes earn more building supplies.")}</p>
      ${offers}${hint}`;
  }
  function build(hut) {
    let list=`<p class="sea-caption">${w("Припасы приносят обходы и обмен добычи в запаснике.","Patrol the woods or trade game in the pantry for supplies.")}</p>`;
    for(const [name,levels] of Object.entries(sitePrices)) {
      const level=hut[name],cost=levels[level],label=w(...improvements[name]);
      const bonus=name==="sled"?w("Мест ","Space ")+hutCapacity(hut)+(cost?" → "+[40,80,128][level]:""):w("Уровень ","Level ")+level+"/3";
      list+=`<article class="sea-card tr-gear"><div class="tr-row">${icon(name)}<div>
          <strong>${label}</strong><small>${bonus}</small></div>
          ${action("work-"+name+"-"+level,cost?wallet(cost):"✓","sea-buy",!cost || cost>hut.supplies,
          `aria-label="${label} · ${cost||"✓"}"`)}</div>
        <p>${w(...improvements[name].slice(2))}</p></article>`;
    }
    return list;
  }
  function pantry(hut,count) {
    const deposit=inReach(g,ops).length;
    let list=`<article class="sea-card">
      <div class="tr-heading"><b>${w("Запасник","Pantry")} · ${count}/${hutCapacity(hut)}</b><span>
      ${w("Рюкзак","Pack")} · ${g.bag.length+g.pending.length}/${g.cap}</span></div>
      <p>${w("Сани заберут только добычу у ног героя. Для возврата в рюкзак нужны место и открытый приёмный пункт.",
        "The sled picks up loose game at your feet. Taking goods back requires a free pack slot and a place that accepts the item.")}</p>
      ${action("stow",icon("sled")+(deposit?w("В запасник · ","Store game · ")+deposit:count===hutCapacity(hut)?w("Запасник полон","Pantry full"):w("Нет свободной добычи","No loose game")),"sea-big",!deposit)}</article>`;
    for(let i=0;i<hides.length;i++) {
      const n=hut.stock[i],cost=tradeCosts[i];
      const canTake=n && g.bag.length+g.pending.length<g.cap && ops.mayCarry(hides[i]);
      list+=`<article class="sea-card">
        <div class="tr-heading"><b>${w(...kinds[i])} · ${n}</b></div>
        <div class="tr-two">${action("take-"+i,w("В рюкзак","Pack")+" · 1","",!canTake)}
          ${action("swap-"+i+"-"+n,cost+" → "+wallet(1),"",n<cost,
            `aria-label="${w("Обменять на припасы","Trade for supplies")} · ${w(...kinds[i])} × ${cost}"`)}</div></article>`;
    }
    return list;
  }
  function album(hut) {
    let list=`<article class="sea-card"><div class="tr-heading"><b>${w("Редкие окрасы","Rare coats")} · ${total()}/21</b></div>
      <p>${total()===21?w("Альбом собран. Хранители угодий прислали награду.","Collection complete. The rangers sent their reward."):
        w("Собери все 21 фото за 450 монет и 30 жетонов. В зимовье можно встретить все семь видов.",
          "Collect all 21 photos for 450 coins and 30 tokens. All seven species visit the lodge.")}</p></article>`;
    for(let i=0;i<tracks.length;i++) {
      const species=tracks[i];
      list+=`<article class="sea-card"><strong>${lex.animal(species)}</strong>
        <div class="hut-roll">${labels.map(([ru,en],coat)=>{
          const item=hut.album[i*3+coat];
          const picture=item?.photo?`<img src="${item.photo}" alt="${lex.animal(species)} · ${w(ru,en)}">`:
            item?plate(species):icon("look");
          return `<figure class="${item?"lit":""}"><div>${picture}</div><figcaption>${w(ru,en)}</figcaption>${stars(item?.stars||0)}</figure>`;
        }).join("")}</div></article>`;
    }
    return list;
  }
  function act(verb,k,val) {
    if(!hasCabin(g)) return "";
    if(verb==="work"&&improve(g,k,Number(val))) return w(...improvements[k])+" · "+s.hut[k]+" / 3";
    if(verb==="stow") {
      const taken=stow(g,ops);
      if(taken) return w("Доставлено в зимовье · ","Stored in lodge · ")+taken;
    }
    if(verb==="take" && withdraw(g,Number(k),ops)) return w("В рюкзаке +1 · ","In your pack +1 · ")+w(...kinds[k]);
    if(verb==="swap" && barter(g,Number(k),Number(val))) return w("Припасы +1","Supplies +1");
    return "";
  }
  return {page,launch,act};
}
