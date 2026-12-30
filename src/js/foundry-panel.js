import {castings,recipeKeys,forgeGate,furnacePrice,canPour,forgePhase} from "./ironworks.js";

const labels={
  iron:["Железо","Iron"],
  coal:["Уголь","Coal"],
  metal:["Драг. руда","Precious ore"]
};
const messages={
  voyage:["Сначала доставьте 1 000 брёвен за рейс.","First deliver 1,000 logs in one voyage."],
  hamlet:["Нужен шахтёрский посёлок. Поднимите шахту до II в разделе «Стройки».","Build the mining hamlet. Upgrade the mine to level II under Sites."],
  clear:["Выйдите с площадки у склада. Подойдите к конторе.","Leave the yard by the bins. Walk to the mine office."],
  cash:["Не хватает игровых долларов. Верфь платит за каждый рейс.","You need more game dollars. Each sale earns dollars."]
};
export function shopLink(g,w,button,icon,f) {
  const state=g.expedition.forge;
  const gate=forgeGate(g);
  const task=state?.job;
  const title=w("Литейная перевала","Pass foundry");
  const caption=task?w(...castings[task].name)+" · "+Math.ceil(state.left)+w(" с"," s"):
    state?w("Отливки для шахты, порта и верфи","Cast parts for the mine, harbor and shipyard"):
    gate==="voyage"?w("Рейс на 1 000 брёвен","Ship 1,000 logs"):
    gate==="hamlet"?w("Требуется шахта II","Mine II required"):f(furnacePrice)+" $";
  return '<article class="sea-kit forge-link"><i>'+icon('furnace')+'</i><div><strong>'+title+
    '</strong><small>'+caption+'</small></div>'+button("tab-forge",w("В цех","Enter"),"sea-buy")+'</article>';
}

export function foundryPanel(g,ops,here,ui) {
  const {w}=ops,{button,f,icon}=ui;
  const s=g.expedition.forge,m=g.mine184,store=m.haul.store;
  const near=here==="mine";
  const heading=w("Литейная перевала","Pass foundry");
  const count=(kind,need=0)=>{
    const label=w(...labels[kind]);
    return '<span class="'+kind+(store[kind]<need?' lacking':'')+'">'+label+
      ' <b>'+f(store[kind])+(need?" / "+need:"")+'</b></span>';
  };
  let html='<section class="sea-card forge-header"><strong>'+icon("furnace")+heading+'</strong>';
  if(!s) {
    const gate=forgeGate(g);
    html+='<p>'+w("Используйте железо и уголь со склада, чтобы отлить крепи для шахты. В глубокой жиле есть руда для деталей крана и тягачей. Швартовные кольца можно продать верфи.",
      "Cast supports for the deep seam from stored iron and coal, then parts for the crane and trucks. The shipyard also buys mooring rings.")+'</p>'+
      '<div class="forge-progress">'+button("tab-ships",w("Рейс 1 000","Ship 1,000"),"sea-other")+
      button("tab-sites",w("Шахта II","Mine II"),"sea-other")+'</div>';
    if(gate!=="buy") html+='<p class="forge-lock">'+w(...messages[gate])+'</p>';
    if(gate==="clear") html+=button("walk-mine",w("К конторе","Mine office"),"sea-other");
    html+=button("build-furnace",w("Открыть за ","Build for ")+f(furnacePrice)+" $","sea-big",gate!=="buy","foundry/"+furnacePrice);
    return html+"</section>";
  }
  html+='<div class="forge-inventory">'+Object.keys(labels).map(k=>count(k)).join("")+'</div>';
  const live=s.job,product=castings[s.last];
  if(live) {
    html+='<p>'+w("В работе · ","Casting · ")+w(...castings[live].name)+' · '+Math.ceil(s.left)+w(" с"," s")+
      '</p><progress max="1" value="'+forgePhase(s)+'"></progress>';
    if(s.left<=1e-7) html+='<p>'+w("Недостаточно места для выплаты. Потратьте доллары в мастерской.","Wallet full. Spend dollars in Upgrades to collect payment.")+'</p>';
  } else if(product) {
    html+='<p class="forge-ready">✓ '+(product.price?w(...product.name)+" · +"+product.price+" $":w("Установлено · ","Fitted · ")+w(...product.name))+'</p>';
  }
  if(!near) {
    html+='<p>'+w("Загрузить форму можно на перевале. Готовую отливку установят, даже если вы уедете.","Load the mould at Stone Pass. Finished parts are installed even if you leave.")+'</p>'+
      button("go-mine",w("Ехать на перевал","Ride to the pass"),"sea-big");
  } else {
    html+='<div class="forge-progress">'+button("inspect-forge",live?w("Смотреть плавку","Watch pour"):w("Осмотреть цех","View foundry"),"sea-big")+
      button(ops.atSite("mine")?"mine-desk":"walk-mine",w("К конторе","Mine office"),"sea-other")+'</div>';
  }
  html+="</section>";
  const deep=m.phase===3 && m.yard.level>=2 && m.yard.shaft>=2;
  if(!deep || !m.miners) {
    const next=!m.miners?w("Наймите шахтёров в конторе, чтобы вагонетка пополняла склад.","Hire miners in the office to keep the bins full."):
      m.phase<3?w("Наймите двух шахтёров и поставьте бур. С ним можно строить грузовой склад.","Hire two miners and install the drill to build the freight depot."):
      m.yard.level<2?w("Поднимите склад до II в разделе «Стройки».","Upgrade the freight depot to II in Sites."):
      !s.brace && !g.isBuilt?.("smelter2")?w("Отлейте крепи или постройте плавильню II. Затем углубите штольню в конторе.",
        "Cast supports or build smelter II, then upgrade the adit at the office."):
      w("В конторе откройте раздел склада и улучшите штольню до II.","At the mine office, expand the depot section and upgrade the adit to II.");
    html+='<div class="sea-caption forge-milestone"><b>'+w("Глубокая жила","Deep seam")+'</b><p>'+next+
      '</p>'+button("tab-sites",w("К стройкам","View sites"),"sea-other")+'</div>';
  }
  for(const key of recipeKeys) {
    const d=castings[key],done=s[key]===true;
    const action=key==="rings"?w("Отлить партию","Cast a batch"):w("Отлить","Cast part");
    const inProgress=live===key;
    const price=Object.keys(labels).filter(k=>d[k]).map(k=>count(k,d[k])).join("");
    html+='<article class="sea-card forge-order'+(done?" fitted":"")+'"><strong>'+w(...d.name)+(done?' ✓':'')+'</strong>'+
      '<p>'+w(...d.effect)+'</p>';
    if(key==="rings" && s.sold) html+='<small>'+w("Партий для верфи · ","Batches delivered · ")+f(s.sold)+'</small>';
    if(!done && !inProgress) {
      html+='<div class="forge-inventory">'+price+'</div>';
      if(near) html+=button("pour-"+key,action+" · "+d.time+w(" с"," s"),"sea-other",!canPour(g,key));
    }
    if(inProgress) html+='<p class="forge-ready">'+w("Идёт отливка","Casting")+' · '+Math.ceil(s.left)+w(" с"," s")+'</p>';
    html+="</article>";
  }
  return html;
}
