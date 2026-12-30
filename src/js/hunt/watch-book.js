import {completed} from "../trail-state.js";
import {firstWatch,extraWatch,watchCount,watchMission,gateWatch,nights} from "./watch-state.js";
import {watchFee} from "./watch.js";
import {icon,plate,stars} from "./art.js";

const log=[
  ["Чей голос в бору?","A voice in the pines",
    "У ручья звенит проволока. Олень стоит на дальнем берегу. Выслушай его, освети землю и выбери отпечаток как на картинке.",
    "A fence wire rattles. A deer waits on the far bank. Listen, shine the lamp on the ground and match the hoofprint."],
  ["Опрокинутая кадка","The fallen tub",
    "Кабан искал жёлуди у бани и задел кадку. Теперь брод совсем тёмный. Проложи дорожку в обход обрыва.",
    "A boar knocked over the tub by the bathhouse. The ford is dark. Light a path around the ledge."],
  ["Волк у просеки","At the firebreak",
    "С опушки ответили на вой. Зверь отстал от стаи, когда зашумела пилорама. Верни его на тропу между соснами.",
    "A distant pack answers a howl. A wolf fell behind at the sound of the sawmill. Guide it back to the pines."],
  ["Вода по колено","High water",
    "Река поднялась до настила. Лось ходит вдоль старой переправы. Проверь следы, прежде чем зажигать фонари.",
    "The water has reached the planks. A moose paces the old crossing. Check its tracks before lighting the lamps."],
  ["Под берегом","Under the bank",
    "Под мостом хрустнул камыш. С берега видны две цепочки копыт. Старую уже засыпало листьями.",
    "Reeds crackle under the bridge. Two sets of prints run along the bank. Leaves have filled the old tracks."],
  ["Глубокий плёс","The deep pool",
    "На излучине олень обошёл глубокую воду. За поворотом ещё остались сухие отмели. Проведи его по ним.",
    "A deer skirts the deepest pool. Guide it round the bend along the last dry sandbars."],
  ["Голос за гребнем","Beyond the ridge",
    "Над перевалом гулкое эхо. Вслушайся в вой и проверь, где на камнях осталась свежая россыпь песка.",
    "The pass echoes with howls. Listen, then look for fresh grit on the rocks."],
  ["Развилка в тумане","Fork in the mist",
    "За первым камнем расходятся три следа. Один из них ведёт назад. Ищи свежую дорожку от себя.",
    "The tracks fork beyond the first rock. One doubles back. Look for fresh prints leading away."],
  ["Три уступа","Three ledges",
    "Одни копыта печатаются поверх других. Лось идёт к воде. По свежим следам узнай, где он повернул.",
    "Hoofprints overlap one another. A moose is heading for water. Find the turn by the newest tracks."],
  ["Синий снег","Blue snow",
    "Тихо у зимовья. На снегу остался след волка, который уже дважды возвращался к броду.",
    "All is quiet at the lodge. A wolf has already come back to the ford twice, leaving tracks in the snow."],
  ["Тонкий лёд","Thin ice",
    "Под сугробами шуршит вода. Лось боится ступить на лёд. Поверни огни, чтобы показать ему крепкий настил.",
    "Water murmurs under a snowdrift. A moose hesitates on the ice. Turn the lights to mark the solid planks."],
  ["До первой звезды","The first star",
    "К зимовью вернулся олень из соснового бора. Зажги последний переход. Теперь за рекой будет виден весь дозор.",
    "The deer from the pines is back by the lodge. Light the final crossing so the whole route shines across the river."],
  ["Новый зов","A new call",
    "Егерь услышал новый зов у воды. Определи место по следам и освети безопасный переход.",
    "The warden heard a new call by the water. Follow the tracks and light a safe crossing."]
];

export const beaconIcon=`<svg viewBox="0 0 50 56" aria-hidden="true" class="nw-beacon">
  <path fill="none" stroke="#dfb872" stroke-width="3" d="M15 17V9a10 7 0 1 1 20 0v8"/>
  <path fill="#9b512d" stroke="#261e22" stroke-width="2" d="m8 21 10-9h14l10 9-2 3H10Z"/>
  <path fill="#e7a955" d="M14 18h22l5 4H9Z"/>
  <path fill="#633627" d="M10 24h30l-3 21 5 4-1 4H9l-1-4 5-4z"/>
  <path fill="#ffe3a1" d="M14 25h22l-2 18H16z"/>
  <path fill="#ed912e" d="M25 27q-1 7-4 7l-1-2q-5 11 5 11 10-1 0-16"/>
  <path stroke="#d9974a" stroke-width="3" d="M11 49h28"/>
  <path fill="#fff9c2" d="M24 35q-5 7 1 7 4 0-1-7"/>
</svg>`;
function nightArt(stages) {
  const tree=(x,y,n,c)=>`<path fill="${c}" transform="translate(${x} ${y}) scale(${n})"
    d="M0 0h-1v-5h-8l6-7h-4l5-8h-3l5-12 5 12H2l5 8H3l6 7H1v5Z"/>`;
  const row=(x,y,num,size,col)=>Array.from({length:num},(_,i)=>
    tree(x+13*i,y+3*Math.cos(i*2.96),size*(1+.33*Math.sin(i*4.5)),col)).join("");
  const lights=Array.from({length:4},(_,i)=>{
    const x=76+i*55,y=73+(i%2)*6;
    return `<g transform="translate(${x} ${y})"><path stroke="#6a4d32" stroke-width="2" d="M0 0v-19h9"/>
      <path fill="${i<stages?"#ffd880":"#6b8090"}" d="M4-17h5v6H4z"/>
      ${i<stages?'<circle fill="#ffa854" opacity=".29" cx="6.5" cy="-14" r="10"/><path stroke="#f4b259" opacity=".7" d="M2 8h10m-12 3h9m-5 3h10m-9 4h4"/>':""}</g>`;
  }).join("");
  return `<svg class="nw-scene" aria-hidden="true" viewBox="0 0 320 100">
    <defs>
      <linearGradient id="nwDusk" x2="0" y2="1">
        <stop stop-color="#112441"/><stop offset=".62" stop-color="#408187"/><stop offset="1" stop-color="#173448"/>
      </linearGradient>
      <linearGradient id="nwRibbon" x2=".2" y2="1">
        <stop stop-color="#57e2bd" stop-opacity="0"/><stop offset="1" stop-color="#7be0ba" stop-opacity=".61"/>
      </linearGradient>
    </defs>
    <rect width="320" height="100" fill="url(#nwDusk)"/>
    <path d="M0 0h290Q245 12 209 43 136 0 0 49Z" fill="url(#nwRibbon)"/>
    <circle cx="227" cy="27" r="24" fill="#bde8e1" opacity=".12"/>
    <circle cx="227" cy="27" r="14" fill="#f4e9bb"/>
    ${Array.from({length:27},(_,i)=>`<circle fill="#fff0b9" cx="${i*73%314}" cy="${i*31%43}" r="${i%5?.56:1}"/>`).join("")}
    <path d="m0 51 32-9 21 5 38-16 27 16 49-20 25 19 16-5 42 10 70-21v40H0" fill="#355471"/>
    <path d="m143 37 24-10 17 13-17-7-5 4-2-3Z" fill="#92b9c2"/>
    ${row(4,70,25,.726,"#12374a")}
    <path fill="#1a445a" d="M0 64h320v36H0Z"/>
    <path stroke="#518391" d="M33 88h90m34 1h27m43-10h68m-107 17h99M32 77h60m5-4h124m-72 10h60"/>
    <path d="m19 69 90 6 51-5 74 5 62-6" stroke-width="5" stroke="#49332e" fill="none"/>
    <path d="m19 66 90 6 51-5 74 5 62-6" stroke-width="1.6" stroke="#b08b54" fill="none"/>
    ${lights}${row(0,86,5,1.7,"#0b2233")}${row(273,86,5,1.54,"#0b2233")}
    <path fill="#0b2233" d="M0 74q61 8 108 26H0m320-25-88 25h88"/>
  </svg>`;
}
export function nightBook(g,ops,lex,button) {
  const {w}=ops;
  const title=()=>w("Ночной дозор","Night watch");
  const label=i=>w(log[i][0],log[i][1]);
  const sum=s=>s.watch.stars.reduce((a,n)=>a+n,0);
  const bonus=k=>({
    3:w("Фонарь следопыта. Ещё одна подсказка на дневной тропе.","Tracker’s lantern. One extra hint on daytime trips."),
    6:w("Склад у брода. Ещё один припас за каждый обход с фотоловушкой.","Ford store. Earn one extra supply on every camera patrol."),
    9:w("Тихий шаг. На подходе к зверю ты шумишь на 12% меньше.","Quiet tread. Make 12% less noise when approaching an animal."),
    12:w("Все четыре перехода горят. Теперь можно выходить на новые вызовы.","All four crossings are lit. New calls are now available.")
  })[k];
  function launch() {
    const s=g.trailCareer;
    if(completed(s)<8) return "";
    const count=nights(s);
    const present=s.outing?.key>=firstWatch && s.outing.key<=extraWatch;
    const small=present?w("Продолжить дозор","Resume watch"):count<watchCount?
      w("Ночей ","Nights ")+count+"/12 · "+label(count):label(12)+" · ★ "+sum(s)+"/36";
    return button("night-home",beaconIcon+"<span>"+title()+"<small>"+small+"</small></span>›","nw-link");
  }
  function page(selection,drop) {
    const s=g.trailCareer,a=s.outing;
    const count=nights(s),done=completed(s),active=a?.key>=firstWatch && a.key<=extraWatch;
    const code=active?a.key:selection<0?firstWatch+count:selection;
    const d=watchMission(s,code,done);
    const i=code-firstWatch;
    const top=`<div class="nw-banner">${nightArt(Math.floor(count/3))}
      <div>${beaconIcon}<b>${title()}</b><span>${count}/12　★ ${sum(s)}/36</span></div></div>`;
    let main="";
    if(active || (!a && d)) {
      const best=s.watch.stars[i]||0,fee=watchFee(d,3,best);
      const next=active?w("Продолжить дозор","Resume watch"):best?w("Повторить","Replay"):w("Выйти в дозор","Start watch");
      main=`<article class="sea-card nw-call">
        <div class="tr-row">${plate(d.kind)}<div><strong>${d.extra?"":(i+1)+". "}${label(i)}</strong>
        <small>${lex.zone(d.biome)} · ${lex.animal(d.kind)} · ${w("Следы ","Tracks ")}${active?a.found:0}/${d.stops}</small></div></div>
        <p>${w(log[i][2],log[i][3])}</p>
        <div class="nw-prize">${w("За три звезды","For three stars")}
          <span>${icon("coin")}${fee.coins}</span><span>${icon("badge")}${fee.marks}</span><span>${icon("crate")}${fee.supplies}</span></div>
        ${button(active?"resume":"watch-"+code,next,"sea-big")}
        ${active?drop?`<div class="tr-two">${button("keep",w("Оставить","Keep"))}${button("cancel-"+a.id,w("Сбросить","Abandon"),"tr-warn")}</div>`:button("abandon",w("Сменить задание","Change trip"),"sea-link"):""}
      </article>`;
    } else if(a) main=button("tab-orders",w("К текущей вылазке","Back to your trip"),"sea-big");
    else main=`<article class="sea-card"><p>${w("Чтобы продолжить дозор, заверши вылазку № ","To continue the watch, finish trip ")}${gateWatch(count)}.</p>
      ${button("tab-orders",w("На тропу","Take the trail"),"sea-big")}</article>`;
    let list="";
    const unlocked=count+Number(!!watchMission(s,count+firstWatch,done));
    for(let k=0;k<unlocked;k++) {
      const job=watchMission(s,firstWatch+k,done);
      if(k%3===0 && k<12) list+=`<b class="tr-zone">${lex.zone(job.biome)}</b>`;
      list+=button("night-"+job.key,`${plate(job.kind)}<span>${job.extra?"":(k+1)+". "}${label(k)}
        <small>${job.extra?lex.zone(job.biome):lex.animal(job.kind)}</small></span>${s.watch.stars[k]?stars(s.watch.stars[k]):"›"}`,
        "tr-leg",!!a,'aria-pressed="'+(code===job.key)+'"');
    }
    const prize=Math.min(12,3+Math.floor(count/3)*3);
    const note=`<article class="sea-card nw-bonus">
      <b>${w("Награда за ","After ")}${prize} ${w(prize===3?"ночи":"ночей","nights")}</b><p>${bonus(prize)}</p></article>`;
    return top+main+note+`<details class="tr-rules"><summary>${w("Памятка дозорного","Watch guide")}</summary>
      <p>${w("Слушай зов и освети след. На переправе поворачивай огни, пока свет не дойдёт от зверя до берега. Зелёный свет означает, что можно идти.",
        "Listen for a call, then light up the tracks. Turn the lights to make a path from the animal to the bank. Green means go.")}</p>
      <p>${w("Одна звезда за спасение, вторая за верные следы, третья за самостоятельный путь. Огни можно поворачивать сколько угодно.",
        "One star for the rescue, one for correct tracks, one for solving it unaided. Turn the lamps as often as you like.")}</p>
      ${[3,6,9,12].map(k=>`<p>${k<=count?"✓":k+". "} ${bonus(k)}</p>`).join("")}
      </details>`+list;
  }
  function result(d,photo) {
    const i=d.key-firstWatch;
    return `<div class="tr-results nw-result"><small>${label(i)}</small>
        <strong>${w("Путь открыт","Safe passage")}</strong>${stars(d.stars)}
        <div><span class="tr-fee">${icon("coin")}+${d.coins} ${icon("badge")}+${d.marks} ${icon("crate")}+${d.supplies}</span></div></div>
      ${photo?'<div class="tr-print"></div>':""}
      <article class="sea-card">
        <div class="tr-row">${plate(d.kind)}<div><strong>${lex.animal(d.kind)} · ${lex.zone(d.biome)}</strong>
        <small>${w("Ночей ","Nights ")}${nights(g.trailCareer)}/12 · ★ ${sum(g.trailCareer)}/36</small></div></div>
        ${bonus(d.milestone)?`<p><strong>${bonus(d.milestone)}</strong></p>`:""}
        ${d.promotion?`<p>${w("Новое звание · ","Promoted · ")}${lex.role(d.rank)}</p>`:""}
        <p>${w("Ошибок ","Mistakes ")}${d.misses} · ${w("Подсказок ","Hints ")}${d.hints}</p>
        ${button("night-home",title(),"sea-big")}
        <div class="tr-two">${photo?button("print",w("Сохранить фото","Save photo")):""}${button("leave",w("В лагерь","To camp"))}</div>
      </article>`;
  }
  return {launch,page,result,title};
}
