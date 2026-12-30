import {cargoKinds,railPrice,railCapacity,quoteFreight,railPay,railTime} from "./freight.js";

export function freightPanel(game,ops,here,{button,icon,f}) {
  const {w}=ops;
  const m=game.mine184,y=m.yard,t=y.train,store=m.haul.store;
  const site=here==="mine";
  const pay=(c,p)=>f(railPay(c,p))+" $";
  const title=w("Грузовой поезд","Ore freight");
  const coal=w("Уголь ","Coal "),metal=w("Драг. руда ","Precious ore ");
  const cargo=t=>'<div class="forge-inventory"><span class="coal">'+coal+'<b>'+f(t.coal)+'</b></span>'+
    '<span class="metal">'+metal+'<b>'+f(t.metal)+'</b></span></div>';
  const underway=t.phase!=="home",back=t.phase==="return";
  const sum=underway && !back?t:y.bill;
  const under=underway&&!back && t.phase==="out" && t.time>=t.total;
  const leaf=t.phase==="load"?w("Погрузка","Loading"):back?w("Порожний состав","Returning empty"):
    t.phase==="out"?t.time>=t.total*.74?w("Разгрузка","Unloading"):w("В пути","In transit"):
    w("Вместимость состава","Train capacity");
  let html='<section class="sea-card rail-summary"><strong>'+icon("train")+title+'</strong>';
  if(!y.level) return html+'<p>'+w("Сначала постройте грузовой склад.","Build a freight depot first.")+
    '</p>'+button("tab-sites",w("К стройкам","View sites"),"sea-other")+'</section>';
  html+='<p>'+leaf+' · '+(underway?Math.ceil(t.total-t.time)+w(" с"," s"):railCapacity(m))+'</p>';
  if(underway) html+='<progress value="'+Math.max(0,t.time/t.total)+'" max="1"></progress>';
  if(sum) {
    html+=cargo(sum)+'<p class="rail-pay">'+(underway&&!back?w("К выплате · ","Due · "):
      w("Получено за рейс №","Paid for trip #")+f(y.runs)+" · +")+pay(sum.coal,sum.metal)+'</p>';
    if(under) html+='<p>'+w("Потратьте доллары, чтобы получить оплату.","Spend dollars to make room for payment.")+'</p>';
  }
  if(!site) html+=button("go-mine",w("Ехать на перевал","Ride to the pass"),"sea-big");
  else html+='<div class="forge-progress">'+button("train",underway?w("За поездом","Follow train"):w("К поезду","View train"),"sea-big")+
    button(ops.atSite("mine")?"mine-desk":"walk-mine",w("К конторе","Mine office"),"sea-other")+'</div>';
  html+='</section><section class="sea-card rail-order"><strong>'+w("На складе","In the depot")+'</strong>'+cargo(store)+
    '<p>'+w("Уголь по ","Coal sells for ")+railPrice.coal+w(" $, руда по "," $, concentrate for ")+railPrice.metal+
    w(" $. Оплата через "," $. Paid ")+f(railTime.load+railTime.out)+w(" с после отправки."," s after dispatch.")+'</p>';
  if(!site) html+='<p>'+w("Управлять отправкой можно на перевале.","Dispatch trains from Stone Pass.")+'</p>';
  if(!store.coal && !store.metal) html+='<p>'+w("Вагонетка привезёт сырьё от забоя.","The ore cart will bring more from the mine.")+'</p>';
  if(!underway && site) {
    const label=[w("Смешанный груз","Mixed cargo"),w("Только уголь","Coal only"),w("Только руда","Concentrate only")];
    for(const [i,key] of cargoKinds.entries()) {
      const lot=quoteFreight(m,key);
      if(!lot || !i && !(lot.coal && lot.metal)) continue;
      const parts=[lot.coal&&coal+lot.coal,lot.metal&&metal+lot.metal].filter(Boolean);
      html+='<div class="rail-lot"><b>'+label[i]+'</b><small>'+parts.join(" · ")+'</small>'+
        button("freight-"+key,w("Отправить · ","Dispatch · ")+f(lot.value)+" $","sea-other",false,lot.key)+'</div>';
    }
  }
  html+="</section>";
  if(!game.expedition.forge?.drum || !game.expedition.forge.axle) html+='<p class="sea-caption">'+w("Оставьте руду для барабана и ведущих мостов, если ещё не отлили их.",
    "Keep some precious ore for the winch drum and drive axles if you still need them.")+'</p>';
  if(game.port160.open) html+=button("tab-forge",w("Литейная перевала","Pass foundry"),"sea-other");
  return html;
}
