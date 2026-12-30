import {icon,plate,stars,panorama} from "./art.js";
import {completed,gearPrices} from "../trail-state.js";
import {flightMission,firstFlight,flightCount,flightGate,flights} from "./flight-state.js";
import {flightFee} from "./flight.js";

const cards=[
  ["Тень над поляной","Shadow over the glade",
   "Гоблин свистнул, и ворон слетел с его рукавицы. С высоты видно, где заяц пересёк тропинку. Найди длинные парные отпечатки.",
   "At a whistle the raven leaves your glove. From the air you can see where the hare crossed the path. Look for two long prints."],
  ["Рыжая у сосны","A flash of red",
   "Лиса пронеслась мимо старой сосны. На песке видны следы нескольких зверей. Ворон ждёт, куда ты его направишь.",
   "A fox has raced past the old pine. Several tracks cross the sand. The raven waits for your signal."],
  ["Ночной дождь","Overnight rain",
   "Ливень размыл старые отпечатки. Поищи чёткий след на дороге за вырубкой. Там лисица прошла уже после дождя.",
   "Rain has blurred the older prints. A sharp track past the clearing belongs to the fox that came after the storm."],
  ["Через протоку","Across the creek",
   "Вода сошла, и в мягком иле отпечатались кабаньи копыта. С воздуха легче заметить, где кабан выбрался на сушу.",
   "The water has receded, leaving boar tracks in the silt. Find the spot where the boar climbed ashore."],
  ["Сквозь ольшаник","Through the alders",
   "Слышишь треск веток? Здесь гулял лось. Сначала проверь, чей это след. Затем посмотри, куда обращены носки копыт.",
   "Hear the twigs snap? A moose came this way. Check the hoof marks first, then look where the toes point."],
  ["Отмель","The sandbar",
   "Олень дважды возвращался к ручью. Старые следы уже затянуло водой. Ищи свежие, ведущие от тебя.",
   "The stag doubled back twice. The stream washed over the old prints. Follow the fresh ones leading away."],
  ["Волчья седловина","The saddle",
   "Волк пересёк осыпь и скрылся за уступом. Проверь, где его след поворачивает к перевалу.",
   "A wolf crossed the scree and slipped behind a ridge. See where the trail bends towards the pass."],
  ["Ущелье быка","Bison ravine",
   "Ветер разметал сухую хвою. Свежие копыта оставили две широкие лунки. Не спеши, бык слышит каждый шаг.",
   "Wind scattered the needles. Fresh hooves left two wide dents. Take your time. The bull hears every step."],
  ["По ту сторону гряды","Beyond the ridge",
   "Поросята уже ушли в чащу. Найди след взрослого кабана, пока ворон кружит над камнями.",
   "The striped piglets vanished into the thicket. Pick out an adult boar’s prints as the raven circles above the rocks."],
  ["Первый наст","First frost",
   "На снегу видны крупные следы. Лось идёт к зимовью. Проведи ворона мимо старых отпечатков.",
   "Large prints cross the snow crust. A moose is heading towards the lodge. Steer past the older tracks."],
  ["Ключ в снегу","A spring in the snow",
   "У тёплого ключа смешались следы. Сверху легко ошибиться. Проверь каждый отпечаток, прежде чем спускаться к оленю.",
   "Several trails meet at the warm spring. Read each print before descending to find the stag."],
  ["Белая тропа","The white trail",
   "Метель утихла. Волк снова выходит к старой тропе. Сделай снимок для зимовья или вернись в лагерь с добычей.",
   "The storm has passed. The wolf is back on the old path. Bring home a photograph or return with game."],
  ["Свободный полёт","Free flight",
   "Смена ветра принесла новые следы. Веди ворона от поляны к поляне. После возвращения откроется другой маршрут.",
   "The wind has turned. Guide the raven between clearings. Your next flight takes you somewhere new."]
];

export function flightBook(g,ops,lex,button) {
  const {w}=ops;
  const title=w("На крыльях ворона","Raven’s flight");
  const label=i=>w(cards[i][0],cards[i][1]);
  function reward(n) {
    if(n===3||n===9) return w("Гоблин подбирает добычу на 25 см дальше.","Collect game from 25 cm further away.");
    if(n===6) return w("Ещё один жетон за фотонаблюдение на тропе.","One extra token on trail photography trips.");
    if(n===12) return w("Ещё один жетон за охоту на тропе.","One extra token on trail hunts.");
    return "";
  }
  function launch() {
    const s=g.trailCareer;
    if(completed(s)<3) return "";
    const n=flights(s);
    const line=s.outing?.key>=firstFlight?w("Продолжить разведку","Resume scouting"):
      !s.gear.raven?w("Нужен ручной ворон","Get a tame raven"):
      n<flightCount?n+"/12 · "+label(n):label(n)+" · ★ "+s.flight.stars.reduce((a,b)=>a+b,0)+"/36";
    return button("wing-home",icon("raven")+"<span>"+title+"<small>"+line+"</small></span>›","nw-link rf-link");
  }
  function page(selection,drop) {
    const s=g.trailCareer,n=flights(s),a=s.outing,done=completed(s);
    const active=a?.key>=firstFlight;
    const key=active?a.key:selection<0?firstFlight+n:selection;
    const i=key-firstFlight,d=flightMission(s,key,done);
    const total=s.flight.stars.reduce((a,b)=>a+b,0);
    const top=`<div class="tr-banner rf-cover">${panorama(d?.biome??Math.min(3,Math.floor(n/3)))}
      <div><section><small>${n}/12　★ ${total}/36</small><strong>${title}</strong></section>${icon("raven")}</div></div>`;
    let main;
    if(a&&!active) main=button("tab-orders",w("К активной вылазке","Back to current trip"),"sea-big");
    else if(!s.gear.raven) {
      const cost=gearPrices.raven[0];
      main=`<article class="sea-card"><p>${w("Для разведки нужен ручной ворон. С ним ты увидишь охотничьи угодья с высоты. Жетоны дают за вылазки.",
        "A tame raven lets you scout the hunting grounds from above. Earn tokens on the trail.")}</p>
        ${button("buy-raven-0",icon("badge")+cost+" · "+w("Приручить ворона","Tame a raven"),"sea-big",s.marks<cost)}
        ${button("tab-orders",w("На тропу","Back to trail"),"sea-link")}</article>`;
    } else if(d) {
      const best=s.flight.stars[i]||0,fee=flightFee(d,3,best);
      main=`<article class="sea-card nw-call"><div class="tr-row">${plate(d.kind)}
        <div><strong>${d.extra?"":i+1+". "}${label(i)}</strong><small>${lex.zone(d.biome)} · ${lex.animal(d.kind)} · ${active?a.signs:0}/${d.count}</small></div></div>
        <p>${g.peaceful&&i===11?w("Волк вышел на знакомую тропу. Сделай снимок для зимовья.","The wolf is back on the trail. Take a photo for the lodge."):w(...cards[i].slice(2))}</p>
        <div class="nw-prize">${w("За три звезды","For three stars")}
          <span>${icon("coin")}${fee.coins}</span><span>${icon("badge")}${fee.marks}</span></div>
        ${button(active?"resume":"fly-"+key,active?w("Продолжить","Resume"):w("Выпустить ворона","Release raven"),"sea-big")}
        ${active?drop?`<div class="tr-two">${button("keep",w("Оставить","Keep"))}${button("cancel-"+a.id,w("Сбросить","Abandon"),"tr-warn")}</div>`:
          button("abandon",w("Сменить задание","Change trip"),"sea-link"):""}</article>`;
    } else main=`<article class="sea-card"><p>${w("Новый полёт откроется после вылазки № ","Next flight unlocks after trip ")}${flightGate(n)}.</p>
      ${button("tab-orders",w("На тропу","Back to trail"),"sea-big")}</article>`;
    let list="";
    for(let k=0;k<=n;k++) {
      const job=flightMission(s,firstFlight+k,done);
      if(!job) break;
      if(k%3===0&&!job.extra) list+=`<b class="tr-zone">${lex.zone(job.biome)}</b>`;
      list+=button("wing-"+job.key,`${plate(job.kind)}<span>${job.extra?"":k+1+". "}${label(k)}
        <small>${job.extra?lex.zone(job.biome):lex.animal(job.kind)}</small></span>${s.flight.stars[k]?stars(s.flight.stars[k]):"›"}`,
        "tr-leg",!!a && a.key!==job.key,'aria-pressed="'+(key===job.key)+'"');
    }
    const guide=`<details class="tr-rules"><summary>${w("Полёт и три звезды","Flying and scoring")}</summary>
      <p>${w("Нажми на землю или на след, чтобы ворон полетел к нему. Стрелками можно вести птицу вручную. Клавиши 1–3 выбирают следы слева направо, F берёт золотое перо.",
        "Tap the ground or a print to fly to it. Use arrow keys for free flight, 1–3 to choose prints from left to right and F for the golden feather.")}</p>
      <p>${w("Одна звезда за возвращение, вторая за перо. Для третьей нужен точный финал без подсказок, ошибок и тревог.",
        "Finish the flight for one star. Collect the feather for another. A precise finish with no hints, mistakes or scares earns the third.")}</p></details>`;
    const note=`<article class="sea-card rf-awards">${[3,6,9,12].map(m=>`<p>${n>=m?"✓":m+"/12"} · ${reward(m)}</p>`).join("")}</article>`;
    return top+main+guide+note+list;
  }
  function result(d,photo) {
    const prize=reward(d.milestone),bag=d.loot;
    return `<div class="tr-results nw-result rf-result"><small>${label(d.key-firstFlight)}</small>
      <strong>${d.task==="hunt"?w("Охота с вороном","Hunt with the raven"):w("С высоты до укрытия","From the sky to the hide")}</strong>${stars(d.stars)}
      <div><span class="tr-fee">${icon("coin")}+${d.coins+(bag?.coins||0)} ${icon("badge")}+${d.marks}</span></div></div>
      ${photo?'<div class="tr-print"></div>':""}
      <article class="sea-card"><div class="tr-row">${plate(d.kind)}<div><strong>${lex.animal(d.kind)} · ${lex.zone(d.biome)}</strong>
        <small>${w("Золотое перо","Golden feather")} ${d.plume?"✓":"—"} · ${w("Ошибки","Mistakes")} ${d.mistakes} · ${w("Подсказки","Hints")} ${d.hints}</small></div></div>
      ${prize?`<p>${prize}</p>`:""}${d.promotion?"<p>"+lex.role(d.rank)+"</p>":""}
      ${bag?`<p>${w("В рюкзаке +","In your pack +")}${bag.bag}${bag.ground?w(" · У ног героя "," · At camp ")+bag.ground:""}</p>`:""}
      ${button("wing-home",title,"sea-big")}
      <div class="tr-two">${photo?button("print",w("Сохранить фото","Save photo")):""}${button("leave",w("В лагерь","To camp"))}</div></article>`;
  }
  return {launch,page,result};
}
