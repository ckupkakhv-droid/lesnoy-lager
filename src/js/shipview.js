import {followRaft,brook} from "./boom.js";
import {railMotion,emptyRun,followFreight,railPay} from "./freight.js";
import {forgePhase,hotShop,castings} from "./ironworks.js";
import {activePilot,followPilot} from "./pilot.js";
import {followLight} from "./beacon.js";
import {haulPose,liftTimes,haulCamera} from "./skidway.js";
import {castingTime,ironDue,rate,improvements} from "./voyage.js";
import {followOreCart,followCasting} from "./pass.js";
import {jibPose,liftPose} from "./winch.js";
import {receivedTimber,timeLeft,pilotLane} from "./sea-route.js";

const smooth = v => (v=Math.min(1,Math.max(0,v)),v*v*(3-2*v));
const mix = (a,b,t) => a+(b-a)*t;

// Face the office from the tracks, then pan along the pier. Near the end
// of the pier, fit both the handrails and the entire 20-metre vessel.
// Stay centered on the actor on the walk back, including at maximal zoom.
export function pierCamera(x,z,portrait,aspect,survey,scale) {
  if(x<=68 || x>125 || Math.abs(z+206)>=17) return null;
  const lane=smooth((17-Math.abs(z+206))/11);
  const approach=smooth((x-68)/13)*lane;
  const end=smooth((x-102)/19);
  const office=1-smooth((x-82)/13);
  const wide=portrait?Math.max(1,Math.min(1.38,.49/aspect)):1;
  const side=smooth((aspect-.63)/.94);
  const zoom=Math.min(1.35,Math.max(.82,scale));
  const crane=mix(-.087,-.9,side);
  const span=mix(30.7,27.7,side)*wide*Math.max(.95,zoom);
  const offset=mix(3.13,3.8,side)*Math.min(1,zoom);
  return {
    weight:approach, turn:0,
    yaw:mix(-1.22+office*.601,crane,end)*approach,
    pitch:mix(48+office*3.67,34,end),
    distance:mix((16.7+office*.84)*wide*zoom,span,end)*(1+.18*survey),
    lookY:mix(.72+office*.171,1.08,end),
    x:x+mix(.55,offset,end),
    z:mix(z-office*.604,-205.6+(z+204.35)*.28,end)
  };
}

export function followVessel(shot,target,pose,origin,aspect) {
  const side=smooth((aspect-.57)/.99);
  // Approach the receiver from the water side. Keep the gantry
  // behind the vessel, including in the narrow portrait camera.
  const coast=pose.arrival||0;
  shot.centered=true;
  const eye=mix(pose.pilot ? .028 : .16,1.1,side);
  const angle=mix(-eye,mix(.572,1.22,side),pose.pan||0);
  shot.yaw=pose.yaw+angle;
  // Leave the near end clear of the sales receipt while crossing the bow.
  const bow=Math.cos(angle);
  const close=bow*bow;
  shot.distP=33.6+12.05*coast;
  shot.distL=mix(30.85,26.9,side)+coast*5.49+close*4.74;
  shot.pitch=mix(31,26,side)+coast*1.52;
  shot.lookY=.93+2.185*coast;
  target.x=origin.x+pose.x;
  target.z=origin.z+pose.z+coast*mix(1.61,2.733,side);
  if(pose.pilot) frameConvoy(shot,target,pose,origin,aspect);
}

// Keep the detail camera on the seaward side during casting and under
// the receiving gantry. Aiming along the ship axes avoids looking through
// the 10,000-log stack. The camera never owns the progress of the voyage.
export function detailLens(shot,target,pose,origin,aspect,station) {
  if(!station) return followVessel(shot,target,pose,origin,aspect);
  const bow=station===1,offset=bow?6.94:-6.68;
  const a=Math.cos(pose.yaw),b=Math.sin(pose.yaw);
  shot.centered=true;
  shot.yaw=pose.yaw+(bow?.534:1.99);
  shot.distP=bow?15.16:14.78;
  shot.distL=(bow?11.41:10.76)+2.48*(1-smooth((aspect-1)/.72));
  shot.pitch=bow?28.7:23.5;
  shot.lookY=bow?(aspect>1?1.406:1.676):1.995;
  target.x=origin.x+pose.x+b*offset;
  target.z=origin.z+pose.z+a*offset;
}

// Project the moving sides of both hulls onto the horizontal frustum.
// For each point we need d >= eyeDepth + abs(x - centre)/slope.
// Solving for the two supporting planes avoids a constant wide shot
// when the tender is already inside the frame, e.g. on a tablet.
const vesselProfile=[[-10,.51,1.4],[-8.65,1.62,1.4],[-7.65,1.64,3.95],
  [-6,2.45,1.61],[-5,1.85,3.78],[6.43,1.85,3.78],[6.17,2.42,1.58],
  [7.43,2.06,1.51],[8.62,1.47,3.96],[10,.35,1.72]];
const cutterProfile=[[-2.76,.62,.87],[-1.93,1.19,1.06],[-.56,.42,3.26],
  [0,1.19,1.32],[1.18,.29,2.63],[1.87,1.037,1.059],[2.84,.23,1.21]];
function frameConvoy(shot,target,pose,origin,aspect) {
  const boat=pilotLane(pose,shot.launch??={});
  const tall=aspect<=1,scale=tall?Math.max(1,.49/aspect):1;
  // Lead each bend so a rapidly turning tender never forces a late zoom.
  const p=pose.moved;
  const narrow=1-smooth((aspect-.49)/.26);
  const bend=pose.back?
    4.93*smooth((p-.17)/.22)*smooth((.68-p)/.2)+6.26*smooth((p-.665)/.183)*smooth((1-p)/.079):
    8.38*smooth((p-.022)/.222)*smooth((.559-p)/.213);
  const baseline=tall?(shot.distP+narrow*bend)*scale:shot.distL;
  const pitch=shot.pitch*Math.PI/180,ca=Math.cos(pitch),sa=Math.sin(pitch);
  const a=Math.cos(shot.yaw),b=Math.sin(shot.yaw);
  const tangent=Math.tan((tall?20:17)*Math.PI/180);
  const slope=aspect*tangent*(tall?.892:.925);
  let left=0,right=0,vertical=0;
  for(let k=0;k<2;k++) {
    const here=k?boat:pose;
    const heading=k?boat.heading:pose.yaw;
    const profile=k?cutterProfile:vesselProfile;
    const dx=here.x+origin.x-target.x,dz=here.z+origin.z-target.z;
    const depth=dx*b+dz*a,offset=dx*a-dz*b;
    const angle=heading-shot.yaw,c=Math.cos(angle),s=Math.sin(angle);
    for(let i=0;i<profile.length;i++) {
      const ledge=profile[i],z=ledge[0],w=ledge[1],y=ledge[2];
      const across=offset+z*s,along=depth+z*c;
      const u=slope*(along*ca+(y-shot.lookY)*sa);
      left=Math.max(left,u-across+w*Math.abs(c+slope*ca*s));
      right=Math.max(right,u+across+w*Math.abs(c-slope*ca*s));
      const low=-.23-shot.lookY,close=along+w*Math.abs(s);
      vertical=Math.max(vertical,close*ca+low*sa+(close*sa-low*ca)/((tall?.656:.793)*tangent));
    }
  }
  const horizontal=(left+right)*.5/slope;
  const safe=.5*(vertical+horizontal+Math.hypot(vertical-horizontal,1.01));
  // Round the transition to and from the default camera.
  const margin=safe-baseline;
  const distance=baseline+.5*(margin+Math.sqrt(margin*margin+1.79));
  const limit=distance*slope;
  const middle=.5*(right-left);
  const slack=limit-.5*(right+left);
  // Leave the ship central in wide frames. The residual shift stays
  // below the available margin even where it passes through zero.
  const ratio=slack/(Math.abs(middle)+.0001);
  const move=middle/(1+ratio*ratio);
  target.x+=a*move;
  target.z-=b*move;
  if(tall) shot.distP=distance/scale;
  else shot.distL=distance;
}

export function followWinch(shot,target,port,origin,aspect,calm,trip={},pose={}) {
  const {forklift,order,ship}=port;
  const crane=jibPose(forklift,order,ship.phase==="moored",pose);
  const lane=liftPose(forklift,trip);
  const wide=smooth((aspect-.6)/.98);
  if(calm) {
    // A single, motionless sight line from the warehouse toward the
    // sea. A broadside camera would crop the truck in portrait mode.
    shot.centered=true;
    shot.yaw=aspect<=1?mix(-1.338,-1.035,wide):mix(-1.074,-.768,wide);
    shot.pitch=aspect<=1?26:23;
    shot.distP=43.36;
    shot.distL=mix(45.46,33.821,wide);
    shot.lookY=2.381;
    target.x=origin.x+68.3;
    target.z=origin.z+.13;
    return shot;
  }
  // A parked loader returns empty after the final placement. Keep
  // watching the jib and the full deck while waiting for the skipper.
  const final=order?.state!=="loading";
  const mill=final?0:1-smooth((lane.fraction-.311)/.689);
  const cross=crane.swing;
  const reach=74.08+crane.x;
  const bay=-2.36+crane.z;
  shot.centered=true;
  shot.yaw=mix(-.273,-.41,wide)-mill*.054;
  shot.pitch=23+mill*9.74+wide*1.35;
  shot.distP=mix(26.63,16.56,mill)+cross*.82;
  shot.distL=mix(22.84,18.85,wide)-mill*7.28;
  shot.lookY=mix(3.35,1.24,mill)-.36*cross;
  target.x=origin.x+mix(74.21+(reach-74.21)*cross*.56,lane.x+.822,mill);
  target.z=origin.z+mix(-.843+cross*(bay+.843)*.525,lane.z-.757,mill);
  return shot;
}

// A voyage is simulation state. This camera can be entered or exited
// freely and never changes the balance, actor position or voyage clock.
export function makeShipView(game,stage,hud,root,ops) {
  const {w,route,origin,stop,text}=ops;
  const quiet=window.matchMedia("(prefers-reduced-motion: reduce)");
  const shot={},target={},pose={};
  const fog=stage.scene.fog,near=fog.near,far=fog.far;
  function horizon(lead) {
    fog.near=near+lead;
    fog.far=far+lead;
  }
  const frame=document.createElement("section");
  frame.className="sea-view";
  frame.hidden=true;
  frame.innerHTML='<header><strong></strong><span></span><progress max="1"></progress></header><aside role="status"></aside><button type="button"></button>';
  const [header,gain,exit]=frame.children;
  const [title,status,bar]=header.children;
  const manifest=document.createElement("button");
  manifest.type="button";
  manifest.className="sea-manifest-open";
  manifest.textContent=w("К накладной","View manifest");
  manifest.hidden=true;
  const lens=document.createElement("div");
  lens.className="sea-lens";
  lens.hidden=true;
  lens.innerHTML='<button type="button"><svg viewBox="0 0 24 21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h4l2-3h6l2 3h4q1.5 0 1.5 1.5v11Q22.5 19 21 19H3q-1.5 0-1.5-1.5v-11Q1.5 5 3 5Z"/><circle cx="12" cy="11.5" r="4.3"/><path d="M18 8h2"/></svg><span></span></button>';
  const change=lens.firstElementChild,lensText=change.lastElementChild;
  const names=[w("Общий","Wide"),w("Нос","Bow"),w("Рубка","Bridge")];
  let station=0;
  function markLens() {
    lensText.textContent=names[station];
    change.title=w("Сменить ракурс","Change angle");
    change.setAttribute("aria-label",w("Ракурс","Camera")+" · "+names[station]+w(". Переключить на ",". Switch to ")+names[(station+1)%3]);
  }
  markLens();
  change.onclick=()=>{
    if(!active || site || pass || vehicle>=0 || lens.hidden) return;
    station=(station+1)%names.length;
    markLens();
    paint();
  };
  frame.append(manifest,lens);
  manifest.onclick=()=>{
    if(!active) return;
    if(pass==="forge" || pass==="train") {
      const tab=pass==="train"?"rail":"forge";
      leave();hud.openExpedition(tab);return;
    }
    if(site==="pilot") {
      if(game.port160.ship.phase==="moored") {
        leave();hud.openExpedition("ships");return;
      }
      site="";
      paint();return;
    }
    if(!site && !pass && vehicle<0 && game.port160.ship.pilot && game.port160.ship.phase==="sailing") {
      site="pilot";
      lens.hidden=true;
      paint();return;
    }
    if(site==="boom") {
      leave();hud.openRaft43();return;
    }
    if(site==="mill") {
      leave();ops.millPanel();return;
    }
    if(site==="beacon") {
      leave();hud.openExpedition("beacon");return;
    }
    if(site!=="crane" || game.port160.order?.state!=="ready") return;
    leave();
    hud.openExpedition("ships");
  };
  exit.textContent=w("Вернуться к герою","Back to hero");
  const receipt=document.createElement("aside");
  receipt.hidden=true;
  receipt.className="sea-receipt";
  receipt.setAttribute("role","status");
  root.append(frame,receipt);
  const numbers=new Intl.NumberFormat(w("ru-RU","en-US"));
  const f=n=>numbers.format(n);
  let hold=0,active=false,vehicle=-1,pass="",site="",complete=0;
  const winchPose={},loadPose={};
  function paintLight() {
    const {order:a,ship,done}=game.port160;
    const {repeat,repeatLeft:left}=game.expedition;
    followLight(shot,target,origin,stage.camera.aspect);
    stage.snapCamera();
    const label=repeat?f(repeat)+w(" бр."," logs")+(left?w(" · Осталось рейсов "," · Voyages left ")+left:
      w(" · До отмены"," · Until stopped")):w("Автоотправка выключена","Auto-dispatch off");
    text(title,w("Маяк · ","Beacon · ")+label);
    text(status,ship.phase==="sailing"?w("Судно в пути · ","Under way · ")+f(a.qty)+w(" бр."," logs"):
      ship.phase==="return"?w("До швартовки ","Mooring in ")+Math.ceil(14-ship.elapsed)+w(" с"," s"):
      a?w("На борту ","Aboard ")+f(a.loaded)+" / "+f(a.qty):w("Рейсов выполнено · ","Voyages made · ")+f(done));
    manifest.hidden=false;
    bar.hidden=!a&&ship.phase==="moored";
    if(!bar.hidden) bar.value=ship.phase==="moored"?a.loaded/a.qty:ship.progress;
    gain.hidden=true;
  }
  function paintMill() {
    const input=game.pads.get("saw_in"),output=game.pads.get("saw_out");
    const level=game.expedition?.kits.mill||0;
    const active=game.sawWorking();
    const label=active?(level?w("Ленточная пила","Band saw")+" "+["","I","II","III"][level]:
      w("Дисковая пила","Circular saw")):input.stock.length?w("Заберите доски","Plank rack full"):
      w("Ждём брёвна","Waiting for logs");
    text(title,label+(active&&level?" · ×"+f(rate(game,"mill")):""));
    text(status,w("На подаче ","Inlet ")+input.stock.length+w(" · Досок "," · Planks ")+output.stock.length+" / "+Math.max(output.stock.length,output.cap));
    manifest.hidden=false;
    bar.hidden=!active;
    if(active) bar.value=clamp01(game.sawProgress);
    gain.hidden=true;
  }
  const pilotAt={};
  function paintLaunch() {
    const {order,ship,last}=game.port160;
    const level=activePilot(game.port160,game.expedition);
    const docked=ship.phase==="moored",back=ship.phase==="return";
    const count=back?last?.qty:order?.qty;
    route(ship,count,pose);
    followPilot(shot,target,pose,origin,stage.camera.aspect,quiet.matches?0:game.time,pilotAt);
    horizon(0);
    stage.snapCamera();
    const rate=improvements.pilot.rates[level];
    text(title,w("Стриж · ","Swift · ")+(level>1?w("Радар","Radar"):w("Лоцман","Pilot"))+" ×"+f(rate));
    text(status,docked?(order?w("Погружено ","Aboard ")+f(order.loaded)+" / "+f(order.qty):
      w("В ожидании рейса","Waiting for cargo")):
      back?w("До швартовки ","Mooring in ")+Math.ceil(timeLeft(ship,count))+w(" с"," s"):
      (pose.transfer>0?w("Разгрузка · ","Unloading · "):w("До оплаты ","Payment in "))+Math.ceil(timeLeft(ship,count))+w(" с"," s"));
    bar.hidden=docked&&!order;
    if(!bar.hidden) bar.value=docked?order.loaded/order.qty:ship.progress;
    gain.hidden=!back||!last;
    if(!gain.hidden) text(gain,paid(last));
    manifest.hidden=back;
    text(manifest,docked?w("К рейсам","Contracts"):w("К лесовозу","View timber ship"));
  }
  let cargo=0,run=0;
  function paintRaft() {
    const r=game.raft43;
    const arrived=r.runs>run;
    const progress=arrived ? 1 : clamp01(r.raft?.p ?? 0);
    followRaft(shot,target,ops.brook,progress,cargo,stage.camera.aspect,quiet.matches,complete);
    stage.snapCamera();
    const bridge=game.world.mineMask184 && Math.abs(shot.raft.z-brook.z)<1.46;
    text(title,arrived?w("Водяная пилорама","Watermill"):bridge?w("Проход под мостом","Under the bridge"):
      progress>.824?w("Подход к пилораме","Approaching the mill"):w("Лесосплав","Timber rafting"));
    text(status,arrived ? w("Принято брёвен · ","Logs delivered · ")+f(cargo):
      w("Брёвен ","Logs ")+f(cargo)+w(" · До пилорамы "," · Mill in ")+Math.ceil((1-progress)*18)+w(" с"," s"));
    bar.hidden=false;
    bar.value=progress;
    gain.hidden=true;
    manifest.hidden=false;
  }
  function paintSite() {
    if(site==="boom") return paintRaft();
    if(site==="pilot") return paintLaunch();
    if(site==="mill") return paintMill();
    if(site==="beacon") return paintLight();
    const {forklift:t,order:a}=game.port160;
    const loading=a?.state==="loading";
    const ready=a?.state==="ready";
    manifest.hidden=!ready;
    followWinch(shot,target,game.port160,origin,stage.camera.aspect,quiet.matches,loadPose,winchPose);
    const distance=stage.portrait?shot.distP*Math.max(1,.49/stage.camera.aspect):shot.distL;
    horizon(Math.max(0,distance-24));
    const label=ready?w("Груз закреплён","Cargo secured"):!loading?w("Лебёдка крана","Cargo winch"):
      t.phase==="pick"?w("Захват связки","Picking up logs"):
      t.phase==="haul"?w("К крану","Rolling to the crane"):
      t.phase==="drop"?(t.progress<.17?w("Строповка","Attaching sling"):
        t.progress<.36?w("Подъём груза","Hoisting logs"):t.progress<.69?w("Поворот стрелы","Swinging jib"):w("Укладка на палубу","Lowering to deck")):
      t.phase==="return"?w("К складу","Returning to storage"):w("Ждём лес","Waiting for timber");
    const cap=f(rate(game,"crane"));
    text(title,w("БЛ-04 · ","BL-04 · ")+label);
    text(status,a?w("На борту ","Aboard ")+f(a.loaded)+" / "+f(a.qty)+(t.cargo?w(" · В связке "," · Lifting ")+f(t.cargo):""):
      w("До ","Up to ")+cap+w(" брёвен за подъём"," logs per lift"));
    bar.hidden=!a;
    if(a) bar.value=a.loaded/a.qty;
    gain.hidden=true;
    stage.snapCamera();
  }
  function paintCab() {
    const crew=game.port160.crews[vehicle],manual=!game.expedition?.kits.tractor;
    const foot=manual && stage.campPortView160?.cartPose(crew,vehicle);
    const stance=foot || haulPose(crew,vehicle);
    const {x,z,leg}=stance,aspect=stage.camera.aspect;
    if(foot) {
      const walk=clamp01(foot.step/1.39);
      const u=.563+.437*walk*walk*(3-2*walk);
      const narrow=clamp01((.921-aspect)/.455);
      const side=vehicle===1 || vehicle===3?1:-1;
      const yaw=vehicle===1?Math.PI-.76:side*.76;
      // Project the stem to one side of the cutter. Choose the nearer
      // profile so the camera never swings around the whole tree.
      const facing=foot.trip?.angle??yaw;
      const profile=facing+(Math.sin(yaw-facing)>0?1:-1)*Math.PI*.5;
      const turn=Math.atan2(Math.sin(profile-yaw),Math.cos(profile-yaw));
      const orbit=clamp01(foot.step/Math.max(2.65,(foot.trip?.length||0)*.94));
      shot.yaw=yaw+(quiet.matches?0:turn*orbit*orbit*(3-2*orbit));
      shot.pitch=quiet.matches?36:aspect<=1?31:24;
      shot.centered=true;
      shot.distP=6.83+3.24*narrow;
      shot.distL=5.46+.95*clamp01((1.24-aspect)/.24);
      shot.lookY=.672+.176*walk;
      target.x=origin.x+mix(foot.cart.x,x,u);
      target.z=origin.z+mix(foot.cart.z,z,u);
      const offset=.309*orbit*orbit;
      target.x+=Math.sin(facing)*offset;
      target.z+=Math.cos(facing)*offset;
    } else {
      haulCamera(shot,stance,vehicle,aspect,quiet.matches);
      target.x=origin.x+x+shot.shiftX;
      target.z=origin.z+z+shot.shiftZ;
    }
    stage.snapCamera();
    const phase=crew.phase;
    const label=phase==="out"?w("На делянку","To the grove"):
      phase==="cut"?manual?w("Валка дерева","Felling"):w("Укладка леса","Loading logs"):
      foot?.falling?w("Дерево падает","Timber falling"):
      foot?.onFoot && foot.step>.15?w("К телеге","To the cart"):
      foot?.onFoot?w("Укладка леса","Loading logs"):
      phase==="haul" && stance.unload && crew.canUnload!==false?w("Разгрузка","Unloading"):
      phase==="haul" && stance.unload?w("Ожидание места","Waiting for space"):
      phase==="haul"?w("С грузом","Hauling"):
      phase==="wait"?w("Нет места на складе","Storage full"):w("Стоянка","Parked");
    const route=(phase==="idle"?crew.route||game.port160.route:crew.destination)==="port"?w("Порт","Harbor"):w("Лагерь","Camp");
    text(title,(manual?w("Бригада №","Crew #"):w("Тягач №","Forwarder #"))+(vehicle+1)+" · "+label);
    text(status,(crew.cargo?f(crew.cargo)+w(" бр. · "," logs · "):"")+w("Получатель · ","Destination · ")+route);
    bar.hidden=phase==="idle" || phase==="wait";
    bar.value=phase==="cut"?crew.progress:phase==="haul"?clamp01(crew.elapsed/liftTimes[vehicle]):
      manual?clamp01(crew.elapsed/(liftTimes[vehicle]*.52)):leg;
    gain.hidden=true;
  }
  function clamp01(n) {return Math.max(0,Math.min(1,n));}
  const railway=emptyRun();
  function trainView() {
    const mine=game.mine184,y=mine.yard,t=y.train;
    const m=railMotion(y,railway);
    followFreight(shot,target,m,stage.camera.aspect,quiet.matches);
    const back=m.mode==="return",home=m.mode==="home",onWay=!home&&!back;
    const label=home?w("На станции","At depot"):back?w("Обратно на перевал","Returning to the pass"):
      m.mode==="load"?w("Погрузка","Loading"):m.dump>0?w("Разгрузка","Unloading"):w("Грузовой поезд","Ore freight");
    const cargo=onWay?t:y.bill;
    const value=cargo?railPay(cargo.coal,cargo.metal):0;
    text(title,label+(home?"":" · "+Math.ceil(t.total-t.time)+w(" с"," s")));
    const sold=w("Выручка · +","Paid · +")+f(value)+" $";
    text(status,onWay?m.q>=1&&m.mode==="out"?w("Кошелёк полон","Wallet full"):
      w("Груз ","Cargo ")+(t.coal+t.metal)+" · "+f(value)+" $":
      value?sold:w("Рейсов · ","Trips · ")+f(y.runs));
    bar.hidden=home;
    bar.value=m.q;
    gain.hidden=true;
    manifest.hidden=false;
    text(manifest,w("К накладной","Waybill"));
    stage.snapCamera();
  }
  function paintPass() {
    if(pass==="train") return trainView();
    const h=game.mine184.haul;
    const cast=pass==="foundry";
    const arrived=complete>0;
    bar.hidden=false;
    const ready=game.expedition.anchored || h.store.iron>=ironDue;
    if(pass==="forge") {
      const state=game.expedition.forge,work=castings[state.job || state.last];
      const t=forgePhase(state);
      followCasting(shot,target,t,quiet.matches,hotShop);
      text(title,work?w(...work.name):w("Литейная перевала","Pass foundry"));
      const action=t<.22?w("Нагрев","Heating"):t<.68?w("Заливка","Pouring"):w("Остывание","Cooling");
      text(status,state.job?action+" · "+Math.ceil(state.left)+w(" с"," s"):state.last?
        state.last==="rings"?w("Верфь · +154 $","Shipyard · +$154"):w("Деталь установлена","Part fitted"):
        w("Печь готова к работе","Furnace ready"));
      bar.value=t;
      bar.hidden=!state.job;
      gain.hidden=true;
      manifest.hidden=false;
      text(manifest,w("К отливкам","Cast parts"));
      stage.snapCamera();
      return;
    }
    if(cast) {
      const t=1-game.expedition.casting/castingTime;
      followCasting(shot,target,t,quiet.matches);
      text(title,arrived?w("Отливка готова","Bollards ready"):t<.22?w("Разогрев металла","Heating iron"):
        t<.69?w("Заливка форм","Pouring the iron"):w("Остывают кнехты","Cooling the metal"));
      text(status,arrived?w("Открыта Соляная бухта","Saltwind Bay unlocked"):
        w("Верфь · ","Shipyard · ")+Math.ceil(game.expedition.casting)+w(" с"," s"));
      bar.value=t;
    } else {
      const position=ops.cartTravel(h);
      followOreCart(shot,target,position,stage.camera.aspect);
      const rocks=h.iron+h.coal+h.metal;
      text(title,h.at==="dock"?w("Разгрузка","Unloading"):h.at==="out"?w("Руда в пути","Hauling ore"):
        h.at==="face"?w("У забоя","At the face"):w("К забою","Returning"));
      const goods=game.expedition.anchored?h.store.iron+h.store.metal+h.store.coal:h.store.iron+"/6";
      text(status,w("В кузове ","On cart ")+rocks+w(" · На складе "," · In bins ")+goods);
      bar.value=position;
    }
    gain.hidden=!arrived;
    if(arrived) text(gain,cast?w("Получен аванс на причал","Wharf grant received"):
      ready?w("Руда для верфи на складе","Iron ready for the shipyard"):w("Доставка завершена","Delivered"));
    stage.snapCamera();
  }
  function paint() {
    if(site) return paintSite();
    if(pass) return paintPass();
    if(vehicle>=0) return paintCab();
    bar.hidden=false;
    const {ship,order,last}=game.port160;
    const back=ship.phase==="return";
    const count=back?last?.qty:order?.qty;
    const remain=Math.ceil(timeLeft(ship,count));
    manifest.hidden=back||!ship.pilot;
    if(!manifest.hidden) text(manifest,w("К лоцману","View pilot"));
    route(ship,count,pose);
    lens.hidden=false;
    detailLens(shot,target,pose,origin,stage.camera.aspect,station);
    // Keep the focus plane clear when portrait mode needs more distance.
    const distance=stage.portrait?shot.distP*Math.max(1,.49/stage.camera.aspect):shot.distL;
    horizon(Math.max(0,distance-32));
    stage.snapCamera();
    const moving=pose.transfer>0;
    const label=back?w("К причалу","Homeward"):moving?w("Разгрузка","Unloading"):pose.arrival>.06?w("Каменная гавань","Stonehaven"):ship.elapsed<1.2?w("Отдаём швартовы","Casting off"):w("Груз в пути","Under way");
    text(title,w("БЛ-04 · ","BL-04 · ")+label);
    const atPort=w("Принято ","Received ")+f(receivedTimber(count,pose.transfer))+" / "+f(count)+" · ";
    text(status,(back?w("Бухта через ","Mooring in "):moving?atPort:f(count)+w(" брёвен · до оплаты "," logs · payment in "))+remain+w(" с"," s"));
    bar.value=ship.progress;
    gain.hidden=!back || !last;
    if(!gain.hidden) text(gain,paid(last));
  }
  function paid(q) {
    return w("Доставлено ","Delivered ")+f(q.qty)+w(" бр. · +"," logs · +")+f(q.dollars)+" $ · +"+f(q.coins)+(q.till?w(" в кассу"," to till"):w(" мон."," coins"));
  }
  function leave() {
    if(!active) return;
    if(stage.selectCam===shot) stage.selectCam=null;
    if(stage.lookAt===target) stage.lookAt=null;
    active=false;
    manifest.hidden=true;
    lens.hidden=true;
    if(station) {station=0;markLens();}
    change.blur();
    horizon(0);
    vehicle=-1;pass="";site="";complete=0;
    stage.snapCamera();
    frame.hidden=true;
    root.classList.remove("sea-watching");
    exit.blur();
    stop();
  }
  function watch(auto=false,index=-1) {
    if(active) return true;
    if((auto && quiet.matches) || stage.lookAt || stage.selectCam || !game.port160?.open) return false;
    if(index>=0) {
      if(!Number.isInteger(index) || !game.port160.crews[index]?.hired) return false;
    } else if(game.port160.ship.phase==="moored") return false;
    vehicle=index;
    return begin();
  }
  function watchBoom() {
    const r=game.raft43;
    if(active || !r?.built || !r.raft || game.passenger39?.aboard ||
        stage.lookAt || stage.selectCam || !ops.raftSize(r.raft.cargo)) return false;
    cargo=ops.raftSize(r.raft.cargo);
    run=r.runs;
    site="boom";
    manifest.textContent=w("К лесосплаву","Rafting");
    return begin();
  }
  function watchMill() {
    if(active || !game.isBuilt("sawmill") || stage.lookAt || stage.selectCam) return false;
    site="mill";
    manifest.textContent=w("К пилораме","Mill controls");
    return begin();
  }
  function watchSite(mode) {
    if(active || !game.expedition?.started || stage.lookAt || stage.selectCam || !game.port160?.open) return false;
    if(mode==="pilot") {
      if(!activePilot(game.port160,game.expedition)) return false;
    } else if(mode==="crane" ? game.port160.ship.phase!=="moored" : mode!=="beacon" || !game.expedition.kits.beacon) return false;
    manifest.textContent=mode==="beacon"?w("Настроить маяк","Configure beacon"):w("К накладной","View manifest");
    site=mode;
    return begin();
  }
  function watchMine(mode,auto=false) {
    if(active || auto&&quiet.matches || !game.expedition?.started || stage.lookAt || stage.selectCam ||
        !ops.atPass() || !game.mine184.phase) return false;
    if(mode==="train") {
      if(!game.mine184.yard.level) return false;
    } else if(mode==="foundry") {
      if(!game.expedition.casting) return false;
    } else if(mode==="forge") {
      if(!game.expedition.forge) return false;
    } else if(mode!=="cart") return false;
    pass=mode;
    return begin();
  }
  function begin() {
    hud.closeSheet();
    stop();
    game.mineSwing=null;
    if(site!=="mill") {
      stage.selectCam=shot;
      stage.lookAt=target;
    }
    active=true;
    frame.classList.toggle("boom-watch",site==="boom");
    frame.hidden=false;
    receipt.hidden=true;
    root.classList.add("sea-watching");
    paint();
    exit.focus({preventScroll:true});
    return true;
  }
  exit.addEventListener("click",leave);
  window.addEventListener("keydown",event=>{
    if(!active || event.altKey || event.ctrlKey || event.metaKey) return;
    if(!["Escape","KeyJ","KeyZ","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","KeyW","KeyA","KeyS","KeyD"].includes(event.code)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    leave();
  },true);
  function received(q) {
    ops.chime();
    if(active && !pass && (!site || site==="pilot") && vehicle<0) {
      const first=q.qty===10000 && game.expedition?.charter?.trips===game.port160.done;
      stage.woodlandFX.burst(first?"stamp":"sale",target.x,3.45,target.z);
    } else {
      text(receipt,paid(q));
      hold=5;
    }
  }
  function tick(dt,blocked) {
    if(active) {
      if(pass) {
        const h=game.mine184.haul;
        if(pass==="forge" && !game.expedition.forge) return leave();
        if(pass==="train" && !game.mine184.yard.level) return leave();
        const done=pass==="train"?false:pass==="foundry"?game.expedition.anchored:
          !game.expedition.anchored && h.store.iron>=ironDue;
        if(!ops.atPass() || !game.mine184.phase || (done && (complete+=dt)>1.45)) return leave();
      }
      if(site==="boom") {
        const r=game.raft43;
        if(!r?.built || !r.raft && r.runs===run) return leave();
        if(r.runs>run && (complete+=dt)>4) return leave();
      }
      if(site==="crane" && game.port160.ship.phase!=="moored") {
        manifest.hidden=true;
        if(quiet.matches) return leave();
        site="";
      }
      if(blocked || hud.sheetOpen || (!pass && !site && vehicle<0 && game.port160.ship.phase==="moored") ||
          (site!=="mill" && (stage.selectCam!==shot || stage.lookAt!==target))) leave();
      else paint();
    }
    receipt.hidden=active || hold<=0 || blocked || hud.sheetOpen;
    if(!receipt.hidden) hold=Math.max(0,hold-dt);
  }
  function frameCab() {
    if(!active || vehicle<0) return;
    const view=stage.campPortView160;
    if(game.expedition?.kits.tractor) return view?.fleet?.[vehicle]?.frame(stage.camera);
    const actor=view?.actors.get(vehicle);
    return actor?.cart?.frame(stage.camera,actor.root);
  }
  function occludesCab(point) {
    const eye=stage.camera.position;
    const dx=eye.x-target.x,dz=eye.z-target.z;
    const px=point.x-target.x,pz=point.z-target.z;
    const t=(dx*px+dz*pz)/Math.max(.01,dx*dx+dz*dz);
    if(t<.04 || t>1.17) return false;
    const x=px-dx*t,z=pz-dz*t;
    const radius=pass==="train"?5.49-2.28*t:3.12-t*1.17;
    return x*x+z*z<radius*radius;
  }
  return {watch,watchMine,watchBoom,watchMill,watchSite,leave,received,tick,occludesCab,frameCab,get site(){return site;},
    get maskTrees(){return active&&(pass==="train"||vehicle>=0);},
    get freightCamera(){return active&&pass==="train";},
    get sailing(){return active&&!pass&&(!site || (site==="pilot" && game.port160.ship.phase!=="moored"))&&vehicle<0;},get offshore(){return active&&!pass&&site!=="mill"&&site!=="boom";},get vehicle(){return vehicle;},get active(){return active;}};
}
