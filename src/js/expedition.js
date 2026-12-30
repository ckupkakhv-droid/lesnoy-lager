import {freightPanel} from "./freight-panel.js";
import {shopLink,foundryPanel} from "./foundry-panel.js";
import {installFurnace,orderCast} from "./ironworks.js";
import {openMail} from "./north-mail.js";
import {showCharter} from "./charter.js";
import {makeSignal} from "./signal.js";
import {freightOff,receivedTimber,timeLeft,crossingTime} from "./sea-route.js";
import {castAnchors,canSign,ironDue,kitPrice,improvements,expeditionStage,
  freight,tradeRoutes,tonnages,upgradeCount,castingTime,beaconPlan,repeatSizes} from "./voyage.js";

const legends=[
  ["Каменный перевал","Stone Pass","portal"],
  ["Соляная бухта","Saltwind Bay","port"],
  ["За океан","Across the ocean","voyage"],
  ["Большой флот","Deep-sea fleet","paid1000"],
  ["Морской путь открыт","The sea route is open","paid5000"]
];
export {legends as expeditionChapters};
const roman=["XI","XII","XIII","XIV","XV"];
const glyphs={
  train:'<path d="M5 23V7h11v7h10v9Z" fill="#47887a"/><path d="M3 6h15M20 14V8h3v6M3 28h26M8 10h5v5H8Z" fill="#a8dbce"/><path d="M4 20h23" stroke="#ffc673"/><g fill="#e3ac55"><circle cx="10" cy="24" r="3.5"/><circle cx="22" cy="24" r="3.5"/></g>',
  furnace:'<path fill="#ad6550" d="m5 25 3-12 4-2V3h7v8l5 3 3 12Z"/><path fill="#384440" d="M3 25h26v4H3zM10 5h11v3H10z"/><path fill="#ffb233" d="M11 24c-5-7 3-6 4-12 2 4 10 7 5 12Z"/><path fill="#fff5ba" d="m13 24 3-6 3 6Z" stroke="none"/>',
  tractor:'<path fill="#638e64" d="M5 22v-8h8V5h13l3 13v5H5Z"/><path fill="#a3d8d1" d="M16 8h7l1 7h-8Z"/><path d="M4 13h8m-5 0V7M13 5h14"/><circle fill="#384342" cx="9" cy="24" r="4"/><circle fill="#384342" cx="23" cy="23" r="7"/><path stroke="#eeb352" d="M23 22v2"/>',
  winch:'<path fill="#dfa14c" d="M4 28 7 4h3l4 24Zm5-24h19v3L9 12Z"/><path d="M23 8v9l-3 3m3-3 3 3"/><path d="M16 21h14v6H16z" fill="#a76741"/><circle cx="18" cy="24" r="3" fill="#ecc88a"/>',
  saw:'<path d="m6 11-2-5 6 1 4-5 3 5 6-2 1 5 6 2-3 5 3 5-6 1-3 6-5-3-5 3-2-6-6-2 3-5-3-5Z" fill="#90aaad"/><circle fill="#f3d9a1" cx="16" cy="16" r="7"/><circle fill="#8f5842" cx="16" cy="16" r="3"/>',
  drill:'<path d="m4 23 14-14 5 5L9 28 3 29Z" fill="#90aaad"/><path d="M7 20l5 4m0-9 5 4"/><path d="M15 5 26 3l4 10-7 5L12 9Z" fill="#d79746"/><path d="M20 6l6 6" stroke="#ffe096"/>',
  pilot:'<path fill="#edb546" d="M3 19h25l-5 7H8Z"/><path fill="#f3e7bb" d="M9 19V9h12l3 10Z"/><path fill="#527e80" d="M11 12h4v4h-4Zm6 0h3l1 4h-4Z"/><path d="M6 9h18M14 9V3m0 1h6"/><path d="m3 28 4 1 4-1 5 1 5-1 5 1 4-1" stroke="#6baeae"/>',
  beacon:'<path d="M10 28 13 12h6l4 16Z" fill="#f3dbac"/><path d="m11 24 10-5 .6 4-11 5ZM11 12V6l5-4 5 4v6Z" fill="#cf6451"/><path d="M10 12h12m-12-5h12"/><path stroke="#f8ac3b" d="M16 9v1M3 9h4m18 0h4"/>',
  ship:'<path fill="#ffeac0" d="M9 15V9h12v6M12 9V5h6v4"/><path d="M2 16h28l-6 9H8Z" fill="#bb5e43"/><path stroke="#ebbe79" d="M6 20h19"/><path stroke="#7ab5ac" d="m3 28 4 1 5-1 5 1 5-1 6 1"/>',
  anchor:'<path d="M16 11v17M9 14h14M4 20q10 16 24 0m-5 1 5-1v6M9 21l-5-1v6"/><circle cx="16" cy="7" r="4" fill="none"/>'
};
function icon(key) {
  return '<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" stroke="#383b32" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+glyphs[key]+'</svg>';
}
function action(id,name,kind="",disabled=false,token="") {
  return '<button type="button" class="'+kind+'" data-sea="'+id+'" data-token="'+token+'"'+(disabled?' disabled':'')+'>'+name+'</button>';
}
const fill=(a,b)=>'<progress max="'+b+'" value="'+Math.min(a,b)+'"></progress>';
const locale=w=>w("ru-RU","en-US");
const numerals={};
function format(w,n) {
  const key=locale(w);
  return (numerals[key]??=new Intl.NumberFormat(key,{maximumFractionDigits:2})).format(n);
}
function sec(w,t) {return Math.max(0,Math.ceil(t))+w(" с"," s");}
function at(g,target,d=2) {
  const h=g.world.hero;
  return Math.hypot(target.x-h.x,target.z-h.z)<d;
}
export function expeditionZone(g) {
  const h=g.world.hero;
  if(h.x<-32 && h.x>-61 && h.z>=-105.5 && h.z<=-81.5) return "mine";
  if(h.x>=38 && h.x<=124.1 && Math.abs(h.z+206)<=38.1) return "port";
  return "";
}

export function goal(g,ops,w) {
  const s=g.expedition,m=g.mine184,p=g.port160;
  const place=expeditionZone(g);
  const target=(action,label,task,note,bar="")=>({action,label,task,note,bar});
  const goMine=()=>target("go-mine",w("Ехать на перевал","Ride to Stone Pass"),w("Снарядите экспедицию","Outfit the expedition"),
    w("Откройте штольню и добудьте шесть единиц железной руды. Из неё отольют две тумбы для швартовки лесовоза.","Reopen the adit and mine six units of iron ore. The foundry will cast two mooring bollards for the timber ship."));
  const goPort=()=>target("go-port",w("В Соляную бухту","Ride to the bay"),w("Примите причал","Take charge of the wharf"),
    w("Крепления готовы. Осмотрите чертёж у конторы с якорем и заложите причал.","The fittings are ready. Check the plans by the office with the anchor and build the wharf."));
  const store=m.haul.store.iron,all=store+m.haul.iron+m.iron;
  if(!s.started) return target("join",w("Принять заказ","Accept commission"),w("Письмо с верфи","Letter from the shipyard"),
    p.open?w("Ваш порт уже принимает лес. Подключите морской путь, чтобы тратить доллары на новые машины.","Your wharf already handles timber. Start the sea route to invest dollars in machinery."):
    w("«К причалу в бухте придёт лесовоз. Без креплений нам не принять судно. Поможете с рудой и лесом?»","“A timber ship is on its way to the bay. We need mooring bollards before it can dock. Can you supply iron and wood?”"));
  if(!s.anchored) {
    if(s.casting) return target(place==="mine"?"foundry":"go-mine",w("Смотреть отливку","Watch the pour"),w("Отливают кнехты","Casting the bollards"),
      w("Верфь выдаст аванс на причал через ","The shipyard will release the wharf grant in ")+sec(w,s.casting),fill(castingTime-s.casting,castingTime));
    if(place!=="mine") return goMine();
    if(m.building && !m.phase) return target("view",w("Смотреть стройку","View construction"),w("Укрепляют свод","Bracing the portal"),
      w("До открытия штольни ","Adit opens in ")+sec(w,m.building.left),fill(m.building.total-m.building.left,m.building.total));
    if(!m.phase) return target("build-mine",w("Открыть штольню","Reopen the adit"),w("Восстановите штольню","Restore the mine"),
      w("Поставьте крепи, проложите рельсы и пустите вагонетку.","Brace the entrance, lay the rails and put the cart to work."));
    if(store>=ironDue) return target("cast",w("Отдать 6 ед. руды","Deliver 6 iron ore"),w("Отлейте крепления","Cast the bollards"),
      w("Кузнец ждёт руду из приёмных ящиков. Лесовоз пришвартуют к паре чугунных тумб.","The smith needs ore from the receiving bins. The mooring lines will go around the two cast iron bollards."));
    if(all>=ironDue) return target("cart",w("Следить за вагонеткой","Watch the cart"),w("Дождитесь разгрузки","Wait for the cart"),
      w("У забоя и в пути ещё ","At the face and in transit · ")+(all-store)+w(". Принято на складе ",". Received ")+store+"/6",fill(store,ironDue));
    return target(at(g,ops.face,1.6)?"view":"face",at(g,ops.face,1.6)?w("Взяться за кирку","Pick up the tool"):w("К забою","Walk to the vein"),
      w("Добудьте руду","Mine iron ore"),w("У жилы нажимайте «Добыть руду». Вагонетка сама довезёт её до склада.","Use the mine button at the seam. The cart takes ore to the bins automatically.")+" · "+all+"/6",fill(all,ironDue));
  }
  if(!p.open) {
    if(place!=="port") return goPort();
    if(p.works172.left>0) return target("view",w("Смотреть стройку","View construction"),w("Возводят причал","Building the wharf"),
      w("До швартовки ","Vessel moors in ")+sec(w,p.works172.left),fill(12-p.works172.left,12));
    return target("build-port",w("Заложить причал","Build the wharf"),w("Постройте причал","Build the wharf"),
      w("Кнехты отлиты. Бригада из Смоляной делянки готова принять первый заказ.","The bollards are ready. The Resin Pines crew can start the first timber contract."));
  }
  const a=p.order;
  if(a?.state==="sailing") {
    const dock=freightOff(p.ship,a.qty);
    if(dock>0) return target("watch",w("Смотреть разгрузку","Watch unloading"),w("Каменная гавань","Stonehaven"),
      w("Покупатель принял ","Buyer received ")+format(w,receivedTimber(a.qty,dock))+" / "+format(w,a.qty)+
        w(" брёвен. Оплата через "," logs. Payment in ")+sec(w,timeLeft(p.ship,a.qty)),fill(dock,1));
    return target("watch",w("Следить за судном","Watch vessel"),w("Груз в пути","Cargo at sea"),
    format(w,a.qty)+w(" брёвен · до оплаты "," logs · payment in ")+sec(w,timeLeft(p.ship,a.qty)),fill(p.ship.progress,1));
  }
  if(!p.done && !a) {
    if(place!=="port") return goPort();
    if(!at(g,ops.pier,5)) return target("pier",w("Выйти на причал","Walk down the pier"),w("Встретьте лесовоз","Meet the timber ship"),
      w("Идите вдоль путей к жёлтому крану. Там капитан принимает груз.","Follow the siding to the yellow crane where the captain takes cargo."));
    return target("order-48",w("Заказ на 48 брёвен","Take the 48-log order"),w("Первая погрузка","First loading"),
      w("За древесину получите 90 игровых долларов, за перевозку — 1 000 монет. Оплата после доставки.","Earn 90 game dollars for the wood and 1,000 coins for shipping, paid on delivery."));
  }
  if(a?.state==="loading") {
    const plan=ops.plan();
    const label=w("На борту ","Aboard ")+format(w,a.loaded)+" / "+format(w,a.qty);
    if(plan.need && !plan.crews && place==="port") return target("redirect",w("Направить лес в порт","Route logs to port"),label,
      w("Сейчас все бригады возят лес в лагерь. Смените получателя.","All crews are sending logs inland. Switch their destination."),fill(a.loaded,a.qty));
    if(place==="port" && at(g,ops.pier,3.8)) {
      if(s.shift>0) return target("observe-crane",w("Смотреть погрузку","Watch loading"),label,
        w("Бригада и кран работают быстрее ещё ","Faster crew and crane for ")+sec(w,s.shift),fill(a.loaded,a.qty));
      return target("signal",w("Дать сигнал крану","Signal the crane"),label,
        w("Помогите крановщику уложить связку. Удачный сигнал ускорит бригаду и кран на 15 секунд.","Help the operator place the sling. A good signal speeds up both crew and crane for 15 seconds."),fill(a.loaded,a.qty));
    }
    return target(place==="port"?"pier":"go-port",place==="port"?w("К крану","Go to the crane"):w("В бухту","Ride to the bay"),label,
      w("Бригада и кран работают сами. У причала можно ускорить смену.","Crews and the crane work on their own. Help at the pier to speed up the shift."),fill(a.loaded,a.qty));
  }
  if(a?.state==="ready") return target(place==="port"?"launch":"go-port",place==="port"?w("Отдать швартовы","Cast off"):w("В бухту","Ride to the bay"),
    w("Груз закреплён","Cargo secured"),w("На борту ","Aboard ")+format(w,a.loaded)+w(" брёвен. Выручка придёт по прибытии."," logs. Payment is due at the far shore."));
  if(!upgradeCount(g)) return target("tab-workshop",w("Выбрать улучшение","Choose an upgrade"),w("Дайте делу размах","Expand production"),
    w("Первую выручку вложите в лесные тягачи или пилу. Сравните, сколько везут бригады и как быстро пилят в лагере.","Put the first dollars into tractors or the band saw. Compare how much crews carry and how fast the mill cuts."));
  if(p.largest<200) return target("tab-ships",w("К рейсам","Choose a contract"),w("Перевезите 200 брёвен","Ship 200 logs"),
    w("Тягач возит больше леса. За рейс на 200 брёвен капитан даст 4 200 монет — хватит на вторую бригаду.","A forwarder carries more logs. The 200-log contract pays 4,200 coins, enough for a second crew."));
  if(p.largest<500 && !p.crews[1].hired && g.coins>=ops.crewCost(1)) return target("tab-sites",w("Выбрать бригаду","View crews"),w("Светлая делянка","Birch Hollow"),
    w("Пригласите бригаду из Светлой делянки. Вместе с первой она будет заготавливать лес для рейса на 500 брёвен.","Hire the crew from Birch Hollow. Both crews will work on the 500-log order together."));
  if(p.largest<500) return target("tab-ships",w("Выбрать рейс","Select a contract"),w("Отправьте 500 брёвен","Ship 500 logs"),
    w("После этого рейса можно построить базу делянок. Для неё понадобится грузовая станция.","After this delivery you can build a logging base. You will need a freight terminal first."));
  if(p.works172.level<3) return target("tab-sites",w("К стройкам","Construction"),w("Расширьте порт","Expand the harbor"),
    w("Для крупных рейсов нужны грузовая станция и база делянок. База даст ещё две бригады.","Build the freight terminal and logging base for larger contracts and two more crews."));
  if(upgradeCount(g)<2) return target("tab-workshop",w("В мастерскую","Visit the workshop"),w("Установите два улучшения","Install two upgrades"),
    w("Увеличьте размер связки, которую кран переносит за один раз.","Increase the size of each bundle the crane can lift."));
  if(p.largest<10000) return target("tab-ships",w("К морским заказам","Sea contracts"),w("Доведите партию до 10 000","Work up to 10,000 logs"),
    w("Сначала перевезите 1 000 брёвен, затем 5 000. Маяк поможет повторять рейсы, пока вы в лагере.","Ship 1,000 logs, then 5,000. The beacon can repeat voyages while you tend camp."));
  if(s.charter && !s.charter.opened) return target("charter",w("Открыть грамоту","View charter"),w("Флаг над бухтой","The flag over the bay"),
    w("Капитан поднял золотой вымпел за рейс на 10 000 брёвен. В грамоте записаны ваши рейсы и выручка. Торговля продолжается.","The captain raised a gold pennant for your 10,000-log voyage. Your charter records the deliveries and revenue. Trade continues."));
  return target("tab-ships",w("Продолжить торговлю","Keep trading"),w("Флаг над бухтой","The flag over the bay"),
    w("«С первой сосны до десяти тысяч брёвен за рейс. Теперь и на другом берегу строят дома из нашего леса». Семён","“From a single pine to ten thousand logs in one voyage. Now they build homes with our timber across the sea.” Semyon"));
}

function kitText(key,d,level,w) {
  const values=d.rates;
  const num=n=>format(w,n);
  const next=level<d.prices.length;
  if(!values) return w("Повтор выбранного рейса","Repeat your chosen contract");
  const unit=n=>key==="drill" ? num(2.5/n)+w(" с"," s") :
    key==="crane" ? num(n) : "×"+num(n);
  const title=key==="crane"?w("Брёвен за подъём","Logs per lift"):
    key==="drill"?w("Между ударами","Time per strike"):
    key==="tractor"?w("Груз в порт","Cargo to port"):key==="pilot"?w("Ход до гавани","Outbound speed"):w("Скорость распила","Mill speed");
  const benefit=title+"<br>"+unit(values[level])+(next?" → "+unit(values[level+1]):"");
  if(key!=="pilot") return benefit;
  return benefit+"<br>"+w("10 000 бр. до оплаты · ","10,000 logs to payment · ")+sec(w,crossingTime(10000,level))+
    (next?" → "+sec(w,crossingTime(10000,level+1)):"");
}
function loc(w,key) {
  return ({camp:w("Лагерь","Camp"),mine:w("Перевал","Pass"),port:w("Бухта","Bay")})[key];
}
// Timers, mill stock and deliveries keep changing while a sheet is open.
// Keep buttons (and their focus, pointer targets and scroll anchors) alive
// when only figures change. Never turn a focused action into another action.
function refreshPanel(parent,next) {
  let old=parent.firstChild;
  for(let node=next.firstChild;node;) {
    const after=node.nextSibling;
    if(!old) parent.append(node);
    else {
      const following=old.nextSibling;
      if(old.nodeName!==node.nodeName || old.getAttribute?.("data-sea")!==node.getAttribute?.("data-sea")) old.replaceWith(node);
      else if(old.nodeType===3) {
        if(old.data!==node.data) old.data=node.data;
      } else if(!old.isEqualNode(node)) {
        for(let i=old.attributes.length-1;i>=0;i--) {
          const key=old.attributes[i].name;
          if(key==="open" && old.tagName==="DETAILS" || key==="style" && node.hasAttribute("data-art")) continue;
          if(!node.hasAttribute(key)) old.removeAttribute(key);
        }
        for(const item of node.attributes)
          if(old.getAttribute(item.name)!==item.value) old.setAttribute(item.name,item.value);
        refreshPanel(old,node);
      }
      old=following;
    }
    node=after;
  }
  while(old) {const after=old.nextSibling;old.remove();old=after;}
}
function siteCard(g,ops,key,w,revision) {
  const item=ops.site(key);
  if(!item) return "";
  const {name,reason,left,duration,quote}=item;
  let html='<article class="sea-card"><strong>'+name+'</strong>';
  if(left>0) return html+'<p>'+w("Строители закончат через ","Ready in ")+sec(w,left)+'</p>'+fill(duration-left,duration)+'</article>';
  if(reason) return html+'<p>'+reason+'</p></article>';
  const place=key==="yard"?"mine":key;
  const near=ops.atSite(place);
  const f=n=>format(w,n);
  const held=quote.need-quote.imported;
  const review=revision?.key===key;
  const cost=review ? w("Подтвердить · ","Confirm · ")+f(quote.coins||quote.credit)+
    (quote.coins?w(" мон."," coins"):w(" из аванса"," grant")) : quote.coins ? w("Строить за ","Build for ")+f(quote.coins)+w(" мон."," coins") : w("Строить на аванс","Build with grant");
  html+='<p>'+w("Свои доски ","Your boards ")+held+" / "+quote.need;
  if(quote.imported) html+=w(" · Купить "," · Buy ")+quote.imported+" × "+quote.plankPrice+w(" мон."," coins");
  if(quote.credit) html+="<br>"+w("Смета ","Total ")+f(quote.total)+w(" · Аванс −"," · Grant −")+f(quote.credit);
  html+='</p>';
  if(!near) html+=action(expeditionZone(g)===place?"walk-"+place:"go-"+place,
    w("К месту стройки","Visit the site")+" · "+loc(w,place),"sea-big");
  else html+=action("build-"+key,cost,review?"sea-big sea-confirm":"sea-big",g.coins<quote.coins,quote.token);
  return html+'</article>';
}
function headline(g,w) {
  const index=expeditionStage(g)-11;
  const [ru,en]=legends[index];
  return (g.expedition?.started ? roman[index]+" · " : "") + w(ru,en);
}
export function expeditionEntry(g,w) {
  return g.expedition?.started?headline(g,w):w("Глава XI · Каменный перевал","Chapter XI · Stone Pass");
}
export function makeExpedition(g,ops) {
  const {w,hud}=ops;
  const quick=document.createElement("button");
  const hint=document.createElement("button");
  quick.hidden=hint.hidden=true;
  quick.type=hint.type="button";
  quick.className="sea-log";
  hint.className="sea-guide";
  quick.innerHTML=icon("ship")+"<span></span><i></i>";
  hint.innerHTML="<span></span><b></b><progress max='1'></progress>";
  ops.root.append(quick,hint);
  const signal=makeSignal(g,ops,()=>at(g,ops.pier,3.8)&&!ops.busy()&&!hud.sheetOpen&&!g.walkingToPoint);
  const f=n=>format(w,n);
  const pub=()=>g.expedition;
  let page=null,pane="route",prev="",wait=0,shown=null,seen=0;
  let noted="",noteTime=0,held=false,revision=null,series=0;
  const changes=document.createElement("template");
  function notice(msg) {
    noted=msg;
    noteTime=g.time+3.4;
    if(page?.isConnected) page.querySelector(".sea-note").textContent=msg;
  }
  function budget() {
    return '<span class="sea-currency">$ '+f(g.mine184.cash)+'</span><span class="sea-coins">'+f(g.coins)+w(" мон."," coins")+'</span>';
  }
  function routePanel() {
    const s=pub(),m=g.mine184,p=g.port160;
    const step=goal(g,ops,w);
    const stage=expeditionStage(g);
    const image=stage===11 && m.phase?"iron":stage===12 && p.open?"voyage":legends[stage-11][2];
    let html='<section class="sea-map" data-art="'+image+'"><div><small>'+w("СЕВЕРНАЯ ЭКСПЕДИЦИЯ","NORTHERN EXPEDITION")+'</small>'+
      '<strong>'+headline(g,w)+'</strong></div></section><article class="sea-card sea-job"><strong>'+step.task+'</strong><p>'+step.note+'</p>'+step.bar;
    if(step.action.startsWith("build-")) {
      html+="</article>"+siteCard(g,ops,step.action.slice(6),w,revision);
    } else {
      const locked=step.action==="launch" && !ops.clear();
      html+=action(step.action,locked?w("Кран отводит стрелу…","Crane clearing…"):step.label,"sea-big",locked);
      if(p.order?.state==="loading" && step.action!=="observe-crane")
        html+=action("observe-crane",w("Смотреть погрузку","Watch loading"),"sea-other");
      if(stage===15 && s.charter && step.action!=="charter")
        html+=action("charter",w("Капитанская грамота","Captain’s charter"),"sea-other");
      html+="</article>";
    }
    const postcard=stage===15?w("Гостевая книга · Рисунок","Guest book · Drawing"):w("Письмо Семёна","Semyon’s letter");
    html+=action("mail",'<i aria-hidden="true"></i><span>'+postcard+'</span><small>'+roman[stage-11]+' ›</small>',"north-link");
    if(!s.started) {
      if(!p.open) html+='<p class="sea-caption">'+w("Верфь оплачивает штольню и причал. Излишек аванса можно вложить в следующую стройку. Накопленные деньги и постройки сохранятся.","The shipyard funds the adit and wharf. Unused grant money goes toward future construction. Keep your savings and buildings.")+'</p>';
      return html;
    }
    const marks=[
      [m.phase>0,w("Открыть штольню","Reopen the adit")],
      [s.anchored,w("Отлить кнехты","Cast the bollards")],
      [p.open,w("Построить причал","Build the wharf")],
      [p.done>0,w("Закончить первый рейс","Make the first delivery")],
      [upgradeCount(g)>0,w("Купить улучшение","Buy an upgrade")],
      [p.largest>=500,w("Перевезти 500 брёвен","Ship 500 logs")],
      [p.works172.level>=3,w("Построить базу делянок","Build a logging base")],
      [p.largest>=10000,w("Доставить 10 000 за рейс","Deliver 10,000 logs at once")]
    ];
    const done=marks.filter(([flag])=>flag).length;
    html+='<details class="sea-checklist"><summary>'+w("Маршрут","Itinerary")+' · '+done+' / '+marks.length+'</summary><ol>'+
      marks.map(([ok,text])=>'<li class="'+(ok?"is-done":"")+'">'+(ok?"✓":"○")+' '+text+'</li>').join("")+'</ol></details>';
    return html;
  }
  function beaconCard() {
    const p=g.port160,run=beaconPlan(g);
    const heading=run?(run.left?w("Осталось рейсов · ","Voyages left · ")+run.left:w("До отмены","Until stopped")):
      w("Сигнал маяка","Beacon signal");
    let html='<article class="sea-card sea-beacon"><strong>'+heading+'</strong>';
    if(run) {
      const each=run.left?w("За оставшиеся рейсы","Remaining sales"):w("За один рейс","Per voyage");
      const legacy=run.till?w(" · Первый платёж монетами поступит в кассу."," · First coin payment goes to the till."):"";
      const what=run.waiting?(p.ship.phase==="sailing"?
        w("Начнём с возвращения судна. Нынешний рейс не входит в серию.","Begins on return. The current voyage is excluded."):
        w("Сначала отправьте текущий груз вручную.","Cast off with the current cargo manually first.")):
        w("Если выключить маяк, текущий заказ сохранится.","Switching off keeps the current order.");
      html+='<p>'+w("За рейс ","Per trip ")+f(run.qty)+w(" бр."," logs")+' · '+what+'</p><p class="sea-forecast">'+each+
        ' · '+f(run.logs)+w(" бр."," logs")+'<br><b>'+f(run.dollars)+' $</b> + '+f(run.coins)+w(" мон."," coins")+legacy+'</p>'+
        action("auto-0",w("Выключить маяк","Turn off the beacon"),"sea-big");
    } else {
      html+='<p>'+w("Сколько рейсов выполнить автоматически?","How many voyages should run automatically?")+
        '</p><div class="sea-repeat sea-series">'+repeatSizes.map(n=>action("series-"+n,n?String(n):w("До отмены","Until stopped"),n===series?"selected":"")
          .replace('type="button"','type="button" aria-pressed="'+(series===n)+'"')).join("")+'</div><p>'+
        w("Выберите груз. Маяк даст сигнал, даже пока вы в лагере.","Choose a load. The beacon works while you tend camp.")+
        ' '+(series?w("Внизу — доход за всю серию.","Totals include all voyages."):w("Внизу — доход за рейс.","Sales shown per trip."))+'</p>'+
        '<div class="sea-repeat">'+tonnages.filter(n=>canSign(n,p)).map(size=>action("auto-"+size,
          '<b>'+f(size)+w(" бр."," logs")+'</b><small>'+f(tradeRoutes[size].dollars*(series||1))+' $</small>',"sea-cargo",false,String(series))).join("")+'</div>';
    }
    return html+action("observe-beacon",w("К маяку","Visit the beacon"),"sea-other")+"</article>";
  }
  function showBeacon() {
    const el=page?.querySelector(".sea-beacon");
    if(!el) return;
    const body=page.querySelector(".sea-body");
    body.scrollTop+=el.getBoundingClientRect().top-body.getBoundingClientRect().top-6;
  }
  function shipsPanel() {
    const s=pub(),p=g.port160,a=p.order;
    if(!p.open) return '<article class="sea-card"><strong>'+w("Сначала нужен причал","Build the wharf first")+'</strong>'+action("tab-route",w("К заданию","Next objective"),"sea-big")+'</article>';
    const plan=ops.plan(),near=expeditionZone(g)==="port";
    let html='<article class="sea-card sea-manifest"><strong>'+w("Лесовоз БЛ-04","Timber ship BL-04")+'</strong>';
    if(a) {
      const fee=freight(a.qty,a.terms);
      const text=a.state==="sailing"?w("До оплаты ","Payment in ")+sec(w,timeLeft(p.ship,a.qty)):
        a.state==="ready" ? ops.clear()?w("Готов к отплытию","Ready to sail"):w("Кран отводит стрелу","Crane clearing"):
        w("На борту ","On deck ")+f(a.loaded)+" / "+f(a.qty);
      html+='<p>'+text+' · <b>'+f(fee.dollars)+' $</b> + '+f(fee.coins)+(fee.till?w(" в кассу"," to till"):w(" мон."," coins"))+'</p>';
      html+=a.state==="sailing"?fill(p.ship.progress,1):fill(a.loaded,a.qty);
      if(a.state==="loading") {
        html+='<p>'+w("На складе и в кране ","Staged ")+f(plan.staging)+w(" · В пути "," · Incoming ")+f(plan.incoming)+w(" · Ещё нужно "," · Missing ")+f(plan.need)+'</p>';
      }
      const step=goal(g,ops,w);
      html+=action(step.action,step.label,"sea-big",step.action==="launch"&&!ops.clear());
      if(a.state!=="sailing" && step.action!=="observe-crane") html+=action("observe-crane",w("Смотреть погрузку","Watch loading"),"sea-other");
      if(a.state!=="sailing") html+=action("cancel",w("Вернуть груз на склад","Return cargo to storage"),"sea-link",false,String(a.qty));
    } else if(p.ship.phase==="return") {
      const q=p.last;
      if(q) html+='<p>'+w("Доставлено ","Delivered ")+f(q.qty)+w(" брёвен"," logs")+" · <b>+"+f(q.dollars)+" $</b> · +"+f(q.coins)+(q.till?w(" в кассу"," to till"):w(" мон."," coins"))+'</p>';
      html+=action("watch",w("До швартовки ","Mooring in ")+sec(w,14-p.ship.elapsed),"sea-big");
    } else {
      html+='<p>'+w("Плата за лес в долларах. За доставку — монеты. Обе суммы придут после рейса.","Earn game dollars for timber and coins for shipping. Both are paid on delivery.")+'</p>';
      if(!near) html+=action("go-port",w("Ехать в бухту","Ride to the bay"),"sea-big");
      html+='<div class="sea-orders">'+tonnages.map(n=>{
        const route=tradeRoutes[n],open=canSign(n,p);
        const need=p.works172.level<3?w("База делянок","Logging base"):w("Сначала ","First ship ")+f(route.previous);
        return action("order-"+n,'<b>'+f(n)+w(" бр."," logs")+'</b><span>'+f(route.dollars)+' $</span><small>'+
          (open?"+"+f(route.coins)+w(" мон."," coins"):need)+'</small>'+
          (open && s.kits.pilot ? '<small>'+w("С катером · ","Pilot · ")+sec(w,crossingTime(n,s.kits.pilot))+'</small>':""),"sea-order",!near||!open);
      }).join("")+'</div>';
    }
    if(s.kits.pilot && (p.ship.phase==="moored" || p.ship.pilot))
      html+=action("observe-pilot",w("К лоцману","View pilot"),"sea-other");
    if(!a && p.ship.phase==="moored") html+=action("observe-crane",w("Посмотреть кран","View crane"),"sea-other");
    html+="</article>";
    if(near) {
      const spare=ops.spare();
      if(spare>0) html+=action("stock",w("Доложить свои брёвна · ","Add spare logs · ")+spare,"sea-other",false,String(spare));
    }
    if(s.kits.beacon) html+=beaconCard();
    html+='<article class="sea-card"><strong>'+w("Рейсов ","Voyages ")+f(p.done)+w(" · Брёвен "," · Logs ")+f(p.shipped)+'</strong><p>'+
      w("Заработано на лесе ","Timber sales ")+f(p.dollars)+" $"+w(" · Вложено "," · Invested ")+f(s.spent)+" $</p>"+
      action("classic",w("Склады, поезд и бригады","Stores, train and crews"),"sea-other",!near)+'</article>';
    return html;
  }
  function workshopPanel() {
    const s=pub();
    let result='<p class="sea-caption">'+w("Игровые доллары платят за морские поставки, уголь и драгоценную руду.","Earn game dollars from sea trade, coal and precious ore.")+'</p>';
    for(const [key,d] of Object.entries(improvements)) {
      const quote=kitPrice(g,key),level=s.kits[key],done=d.prices.length===level;
      result+='<article class="sea-kit"><i>'+icon(d.icon)+'</i><div><strong>'+w(...d.name)+'</strong><small>'+
        kitText(key,d,level,w)+(key==="crane" && s.forge?.drum?w("<br>Барабан · скорость +25%","<br>Drum · speed +25%"):
          key==="tractor" && s.forge?.axle?w("<br>Мосты · скорость +25%","<br>Axles · speed +25%"):"")+'</small><span class="sea-level">'+d.prices.map((_,i)=>'<i'+(i<level?' class="on"':'')+'></i>').join('')+'</span></div>'+
        (done?'<b>✓</b>':quote?action("kit-"+key,f(quote.price)+" $","sea-buy",g.mine184.cash<quote.price,quote.token):
        '<small>'+w("Рейс на ","Ship ")+f(level && d.second || d.unlock)+'</small>')+
        (key==="tractor" && g.port160.open && g.port160.crews[0].hired ?
          action("observe-0",level?w("Смотреть работу тягача","Watch the forwarder"):w("Следить за бригадой","Follow the crew"),"sea-other sea-cab"):
          key==="crane" && g.port160.open && g.port160.ship.phase==="moored"?
          action("observe-crane",w("Смотреть работу крана","Watch the crane"),"sea-other sea-cab"):
          key==="mill" && g.isBuilt("sawmill") ? action("observe-mill",w("Смотреть распил","Watch the saw"),"sea-other sea-cab"):
          key==="pilot" && level && (g.port160.ship.phase==="moored" || g.port160.ship.pilot)?
          action("observe-pilot",w("Катер «Стриж»","Pilot launch Swift"),"sea-other sea-cab"):
          key==="beacon" && level ? action("observe-beacon",w("К маяку","Visit the beacon"),"sea-other sea-cab"):"")+'</article>';
    }
    if(g.port160.open) result+=shopLink(g,w,action,icon,f);
    if(s.kits.beacon) result+=action("configure",w("Настроить маяк","Configure beacon"),"sea-big");
    return result;
  }
  function sitesPanel() {
    const m=g.mine184,p=g.port160,s=pub(),place=expeditionZone(g);
    let html="";
    if(s.anchored && p.open) {
      const near=ops.inPort(),base=p.works172.level>=3;
      const names=[["Смоляная делянка","Resin Pines"],["Светлая делянка","Birch Hollow"],
        ["Каменный склон","Stone Ridge"],["Дальняя ель","Far Spruce"]];
      html+='<article class="sea-card"><strong>'+w("Лесные бригады","Logging crews")+'</strong><p>'+
        w("В порту ","Stock ")+f(p.stock)+w(" брёвен"," logs")+'</p>';
      for(const [i,crew] of p.crews.entries()) {
        const price=ops.crewCost(i),lock=i>=2 && !base;
        const line=crew.phase==="out"?w("Едет за лесом","Outbound"):
          crew.phase==="cut"?w("Заготовка","Logging"):
          crew.phase==="wait"?w("Склад заполнен","Store full"):
          crew.phase==="haul"?f(crew.cargo)+w(" брёвен"," logs"):
            w("Стоянка","Parked");
        const direction=(crew.phase==="idle"?crew.route||p.route:crew.destination)==="port"?
          w("Порт","Harbor"):w("Лагерь","Camp");
        const status=crew.hired?direction+" · "+line:lock?w("Нужна база делянок","Build a logging base"):
          w("Наём · ","Hire · ")+f(price)+w(" мон."," coins");
        html+='<section class="sea-crew"><div><b>'+w(...names[i])+'</b><small>'+status+'</small></div>'+
          (crew.hired?action("observe-"+i,(s.kits.tractor?w("Тягач №","Truck #"):w("Бригада №","Crew #"))+(i+1)):
            near && !lock?action("hire-"+i,w("Нанять","Hire"),"sea-buy",g.coins<price):"")+"</section>";
      }
      html+=near?action("classic-crews",w("Изменить маршруты","Change routes"),"sea-other"):
        action("go-port",w("Ехать в бухту","Ride to the bay"),"sea-big");
      html+='</article>';
    }
    if(s.anchored) html+=siteCard(g,ops,"port",w,revision);
    html+='<article class="sea-card"><strong>'+w("Каменный перевал","Stone Pass")+'</strong><p>'+
      w("Шахта ","Mine ")+m.phase+"/3"+w(" · Шахтёры "," · Miners ")+m.miners+" · "+w("Руда ","Iron ")+m.haul.store.iron+"</p>";
    if(m.phase>0) html+=action(place==="mine"?(ops.atSite("mine")?"mine-desk":"walk-mine"):"go-mine",
      w("Управление шахтой","Mine office"),"sea-other");
    if(m.yard?.level) html+=action("tab-rail",w("Грузовой поезд","Freight train"),"sea-other");
    if(p.open) html+=action("tab-forge",w("Литейная перевала","Pass foundry"),"sea-other");
    if(place==="mine"&&m.phase>0) html+=action("cart",w("Следить за вагонеткой","Watch the cart"),"sea-other");
    html+="</article>"+siteCard(g,ops,"mine",w,revision)+siteCard(g,ops,"yard",w,revision);
    if(!s.anchored) return html+action("tab-route",w("К заказу верфи","Shipyard commission"),"sea-big");
    return html;
  }

  function draw(force=false) {
    if(!page?.isConnected || hud.sheet!==page) return;
    const s=pub();
    const render={rail:()=>freightPanel(g,ops,expeditionZone(g),{button:action,f,icon}),forge:()=>foundryPanel(g,ops,expeditionZone(g),{button:action,f,icon}),route:routePanel,ships:shipsPanel,workshop:workshopPanel,sites:sitesPanel}[pane];
    const html=render();
    const cashier=page.querySelector(".sea-wallet");
    const balance=budget();
    if(cashier.dataset.value!==balance) {
      cashier.innerHTML=balance;
      cashier.dataset.value=balance;
    }
    const note=page.querySelector(".sea-note");
    const updated=revision && ops.site(revision.key)?.quote;
    const msg=updated ? w("Смета изменилась · ","New estimate · ")+f(revision.total)+" → "+f(updated.total)+
      w(" мон. Проверьте доски."," coins. Check your boards.") : noteTime>g.time?noted:"";
    if(note.textContent!==msg) note.textContent=msg;
    if(!force && (held || html===prev)) return;
    prev=html;
    const body=page.querySelector(".sea-body");
    const scroll=body.scrollTop;
    const tabs=page.querySelector(".sea-tabs");
    tabs.hidden=!s.started;
    for(const tab of tabs.children) {
      const current=tab.dataset.sea==="tab-"+(pane==="forge"?"workshop":pane==="rail"?"sites":pane);
      tab.setAttribute("aria-pressed",String(current));
    }
    const artKey=force?null:body.querySelector("[data-art]")?.dataset.art;
    if(force) body.innerHTML=html;
    else {
      changes.innerHTML=html;
      refreshPanel(body,changes.content);
    }
    const art=body.querySelector("[data-art]");
    if(art && artKey!==art.dataset.art) art.style.backgroundImage='url("'+ops.art(art.dataset.art)+'")';
    const nav=page.querySelector(".sea-transit");
    nav.hidden=!s.started;
    for(const item of nav.children) {
      const id=item.dataset.sea.slice(3);
      item.hidden=id==="port"&&!s.anchored;
      item.classList.toggle("here",id===(expeditionZone(g)||"camp"));
    }
    body.scrollTop=force?0:scroll;
  }
  function change(tab) {
    pane=tab;
    revision=null;
    noted="";
    draw(true);
  }
  function invoke(id,token="") {
    const s=pub();
    if(!canOperate() || !s || !canGo(id)) return;
    const here=expeditionZone(g);
    if(id.startsWith("tab-")) return change(id.slice(4));
    revision=null;
    let ok=false,close=false,sound="ui_click",message="";
    if(id==="mail") return open("mail");
    if(id==="view") {hud.closeSheet();return;}
    if(id==="charter") {
      if(!s.charter || expeditionStage(g)!==15) return;
      page=null;
      showCharter(ops,s.charter,icon("ship"),()=>open("ships"));
      return;
    }
    if(id==="cart" || id==="foundry" || id==="train") {
      if(here==="mine" && ops.watchMine(id)) return;
      draw(true);return;
    }
    if(id==="signal") {hud.closeSheet();signal.start();return;}
    if(id==="join") {
      ok=ops.join();
      if(ok) {
        ops.commit();
        if(g.port160.open) change("ships"); else change("route");
        return;
      }
    }
    if(id.startsWith("go-")) {
      ok=ops.ride(id.slice(3));
      if(ok) return;
      message=w("Завершите поездку и разгрузите мебель.","Finish travelling and unload any furniture.");
    } else if(id.startsWith("freight-")) {
      if(here==="mine" && ops.dispatch(id.slice(8),token)) {
        ops.commit();
        ops.sound("hologram_tick");
        if(!ops.watchMine("train",true)) {
          draw(true);
          notice(w("Кран начал погрузку.","Crane loading."));
        }
        return;
      }
      message=w("Груз изменился. Проверьте накладную.","The cargo changed. Review the waybill.");
    } else if(id==="build-furnace") {
      ok=installFurnace(g,token);
      if(ok) {
        sound="hologram_tick";
        message=w("Литейная готова. Заполните форму рудой и углём.","Foundry ready. Charge a mould with iron and coal.");
      }
    } else if(id.startsWith("pour-")) {
      ok=here==="mine" && orderCast(g,id.slice(5));
      if(ok) {
        ops.commit();
        ops.sound("anvil_hit");
        if(!ops.watchMine("forge",true)) {
          draw(true);
          notice(w("Плавка началась.","The pour has started."));
        }
        return;
      }
    } else if(id==="inspect-forge") {
      if(here==="mine" && ops.watchMine("forge")) return;
    } else if(id.startsWith("build-")) {
      const name=id.slice(6);
      ok=ops.build(name,token);
      if(ok) {sound="hologram_tick";close=true;}
      else {
        const updated=ops.site(name)?.quote,was=token.split("/");
        if(updated && updated.token!==token && was.length===6 && was[0]===name) {
          revision={key:name,total:Number(was[4])+Number(was[5])};
          draw();
          page?.querySelector(".sea-confirm")?.scrollIntoView({block:"nearest"});
          return;
        }
        message=w("Проверьте запас досок и монеты.","Check available boards and coins.");
      }
    } else if(id==="cast") {
      ok=here==="mine"&&castAnchors(g);
      if(ok) {sound="anvil_hit";close=true;}
    } else if(id==="face" || id==="pier" || id.startsWith("walk-")) {
      ok=ops.walk(id);
      if(ok) {hud.closeSheet();return;}
    } else if(id==="mine-desk") {
      if(ops.atSite("mine")) {hud.openMine184();return;}
    } else if(id.startsWith("classic") && here==="port") {
      hud.openSeaPort160(id==="classic"?"rails":"crews");
      return;
    } else if(id==="observe-mill") {
      if(ops.watchMill()) return;
    } else if(id==="observe-crane" || id==="observe-beacon" || id==="observe-pilot") {
      if(ops.watchSite(id.slice(8))) return;
    } else if(/^observe-[0-3]$/.test(id)) {
      if(ops.watch(false,Number(id.slice(8)))) return;
    } else if(/^hire-[0-3]$/.test(id) && here==="port") {
      ok=ops.hire(Number(id.slice(5)));
      if(ok) {sound="merchant_bell";message=w("Бригада приступила к работе","Crew hired");}
    } else if(id==="watch") {
      if(ops.watch()) return;
      message=w("Судно уже у причала.","The ship has already moored.");
    } else if(id.startsWith("kit-")) {
      ok=ops.buy(id.slice(4),token);
      if(ok) {
        sound="merchant_bell";
        message=id==="kit-pilot" && g.port160.ship.phase!=="moored" ?
          w("Катер выйдет со следующего рейса.","Your pilot joins the next voyage."):
          w("Установлено · ","Installed · ")+w(...improvements[id.slice(4)].name);
      }
    } else if(id==="configure") {
      change("ships");showBeacon();return;
    } else if(id.startsWith("series-") && s.kits.beacon && !s.repeat) {
      const count=Number(id.slice(7));
      if(repeatSizes.includes(count)) series=count;
      draw();return;
    } else if(id.startsWith("auto-")) {
      const qty=Number(id.slice(5));
      ok=ops.auto(qty,Number(token));
      if(ok) message=qty?w("Маяк включён","Beacon on"):w("Маяк выключен","Beacon off");
    } else if(id==="stock" && here==="port") {
      ok=ops.stock(token);
      if(ok) message=w("Принято брёвен · ","Logs received · ")+token;
    } else if(id==="redirect" && here==="port") {
      ok=ops.redirect();
    } else if(id.startsWith("order-") && here==="port") {
      ok=ops.contract(Number(id.slice(6)));
      if(ok) {
        sound="merchant_bell";
        close=true;
        ops.walk("pier");
      }
    } else if(id==="cancel" && here==="port") {
      ok=ops.cancel(token);
      message=ok?w("Груз возвращён на склад.","Cargo returned to stores."):
        w("Освободите место на складе.","Free up warehouse space.");
    } else if(id==="launch" && here==="port") {
      ok=ops.launch();
      if(ok) {
        ops.commit();
        if(!ops.watch(true)) hud.closeSheet();
        return;
      }
    }
    if(ok) {
      ops.commit();
      ops.sound(sound);
      if(close) {
        hud.closeSheet();
        if(id==="cast") ops.watchMine("foundry",true);
        return;
      }
    }
    if(!ok||message) notice(message||w("Проверьте текущее задание.","Check the current objective."));
    draw();
    if(ok && id.startsWith("auto-")) showBeacon();
  }
  function canGo(id) {return id==="join" || id==="mail" || pub()?.started;}
  function canOperate() {return ops.available() && !ops.busy();}
  function open(tab="route") {
    if(!canOperate()) return;
    const s=pub();
    if(tab==="mail") {
      openMail(g,ops,legends,icon("ship"),()=>open("route"));
      return;
    }
    pane=s?.started?(tab==="beacon"?"ships":tab):"route";
    prev="";noted="";revision=null;
    const tabs=[["route",w("Глава","Story")],["ships",w("Рейсы","Trade")],
      ["workshop",w("Улучшения","Upgrades")],["sites",w("Стройки","Sites")]];
    page=hud.mountSheet("expedition",icon("ship"),w("Северный путь","Northern route"),
      '<div class="sea-wallet"></div><nav class="sea-tabs">'+tabs.map(([k,t])=>action("tab-"+k,t)).join("")+
      '</nav><div class="sea-body"></div><div class="sea-note" role="status"></div><nav class="sea-transit" aria-label="'+
      w("Поездки","Travel")+'">'+["camp","mine","port"].map(k=>action("go-"+k,loc(w,k))).join("")+'</nav>',"sea-sheet");
    const root=page;
    held=false;
    let press=null;
    const capture=event=>{
      const button=event.target.closest("[data-sea]");
      press=button?{button,token:button.dataset.token}:null;
    };
    page.addEventListener("keydown",event=>{
      if(!event.repeat && (event.key===" " || event.key==="Enter")) capture(event);
    });
    page.addEventListener("pointerdown",event=>{
      if(!event.isPrimary || event.button!==0) return;
      capture(event);
      if(!event.target.closest("button,summary")) return;
      held=true;
      const end=e=>{
        if(e.pointerId!=null && e.pointerId!==event.pointerId) return;
        if(e.type!=="pointerup") press=null;
        window.removeEventListener("pointerup",end,true);
        window.removeEventListener("pointercancel",end,true);
        window.removeEventListener("blur",end);
        if(root===page) held=false;
      };
      window.addEventListener("pointerup",end,true);
      window.addEventListener("pointercancel",end,true);
      window.addEventListener("blur",end);
    });
    page.addEventListener("click",event=>{
      const button=event.target.closest("[data-sea]");
      const captured=press;
      press=null;
      if(!button || button.disabled || root!==page || !root.isConnected) return;
      if(captured && captured.button!==button) return;
      invoke(button.dataset.sea,captured?.token??button.dataset.token);
    });
    draw(true);
    if(tab==="beacon") showBeacon();
  }
  quick.onclick=()=>open();
  let pressed="";
  hint.onpointerdown=e=>{if(e.isPrimary && e.button===0) pressed=shown?.action;};
  hint.onkeydown=e=>{if(!e.repeat && (e.key===" " || e.key==="Enter")) pressed=shown?.action;};
  hint.onpointercancel=hint.onblur=()=>{pressed="";};
  hint.onclick=()=>{
    const requested=pressed||shown?.action;
    pressed="";
    if(!shown || ops.busy() || hud.sheetOpen) return;
    const now=goal(g,ops,w);
    if(requested!==now.action || shown.action!==now.action || now.action.startsWith("build-") ||
      ["cast","launch","order-48","redirect"].includes(now.action)) return open();
    if(now.action==="view") return open();
    if(now.action.startsWith("tab-")) return open(now.action.slice(4));
    invoke(now.action);
  };
  function tick(dt,blocked) {
    const s=pub(),p=g.port160;
    if(!ops.available()) {quick.hidden=hint.hidden=true;return;}
    if(signal.active) signal.tick(dt,blocked);
    if(hud.sheet!==page) {page=null;prev="";}
    const here=expeditionZone(g);
    if(!seen) seen=p.done+1;
    if(p.done+1>seen) {
      seen=p.done+1;
      if(p.last) ops.received(p.last);
    }
    const show=!blocked && !ops.watching() && !hud.sheetOpen && !!here && (s.started || p.open);
    quick.hidden=!show;
    const active=show && s.started && !g.walkingToPoint && !signal.active;
    if(!active) hint.hidden=true;
    if(!show&&!page) return;
    if((wait-=dt)>0 && (show===!quick.hidden && (!active || !hint.hidden))) return;
    wait=.23;
    if(page) draw();
    if(!show) return;
    const label=here==="port"?w("Соляная бухта","Saltwind Bay"):w("Каменный перевал","Stone Pass");
    ops.text(quick.firstElementChild.nextElementSibling,label);
    ops.text(quick.lastElementChild,f(g.mine184.cash)+" $");
    if(!active) return;
    const m=g.mine184,step=goal(g,ops,w);
    shown=step;
    hint.hidden=false;
    const ready=m.haul.store.iron>=ironDue,haul=m.haul;
    let title=step.task,line=step.label,progress=-1;
    if(!s.anchored && s.casting) {
      title=step.task;line=sec(w,s.casting);
      progress=1-s.casting/castingTime;
    } else if(!s.anchored && m.building && !m.phase) {
      line=sec(w,m.building.left);progress=1-m.building.left/m.building.total;
    } else if(!s.anchored && m.phase && !ready) {
      title=w("Руда на складе ","Iron in bins ")+haul.store.iron+"/6";
      const all=m.iron+haul.iron+haul.store.iron;
      progress=Math.min(all/ironDue,1);
      line=all>=ironDue?w("Следить за вагонеткой","Watch the cart"):at(g,ops.face,1.6)?w("Добудьте ещё ","Mine ")+(ironDue-all)+w(" ед."," more"):step.label;
    } else if(!p.open && p.works172.left>0) {
      line=sec(w,p.works172.left);progress=1-p.works172.left/12;
    } else if(p.order?.state==="loading") {
      progress=p.order.loaded/p.order.qty;
      if(s.shift>0) line=w("Смотреть погрузку · ","Watch loading · ")+sec(w,s.shift);
      else if(step.action==="signal") line=w("Ускорить кран","Boost loading");
    } else if(p.order?.state==="sailing") {
      progress=p.ship.progress;
      line=w("До оплаты ","Payment in ")+sec(w,timeLeft(p.ship,p.order.qty));
    }
    ops.text(hint.children[0],title);
    ops.text(hint.children[1],line);
    hint.children[1].hidden=title===line;
    hint.children[2].hidden=progress<0;
    if(progress>=0) hint.children[2].value=progress;
  }
  return {open,tick,invoke};
}
