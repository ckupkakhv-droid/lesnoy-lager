import {haulPose,liftTimes,haulCamera} from "./skidway.js";
import {tradeRoutes,castingTime,ironDue} from "./voyage.js";
import {followOreCart,followCasting} from "./pass.js";
import {receivedTimber} from "./sea-route.js";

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
  const eye=mix(.16,1.1,side);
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
  exit.textContent=w("Вернуться к герою","Back to hero");
  const receipt=document.createElement("aside");
  receipt.hidden=true;
  receipt.className="sea-receipt";
  receipt.setAttribute("role","status");
  root.append(frame,receipt);
  const numbers=new Intl.NumberFormat(w("ru-RU","en-US"));
  const f=n=>numbers.format(n);
  let hold=0,active=false,vehicle=-1,pass="",complete=0;
  function paintCab() {
    const crew=game.port160.crews[vehicle],stance=haulPose(crew,vehicle);
    const {x,z,leg}=stance;
    haulCamera(shot,stance,vehicle,stage.camera.aspect,quiet.matches);
    shot.lookY=1.135;
    target.x=origin.x+x;
    target.z=origin.z+z;
    stage.snapCamera();
    const phase=crew.phase;
    const label=phase==="out"?w("На делянку","To the grove"):
      phase==="cut"?w("Укладка леса","Loading logs"):
      phase==="haul"?w("С грузом","Hauling"):
      phase==="wait"?w("Нет места на складе","Storage full"):w("Стоянка","Parked");
    const route=(phase==="idle"?crew.route||game.port160.route:crew.destination)==="port"?w("Порт","Harbor"):w("Лагерь","Camp");
    text(title,w("Тягач №","Forwarder #")+(vehicle+1)+" · "+label);
    text(status,(crew.cargo?f(crew.cargo)+w(" бр. · "," logs · "):"")+w("Получатель · ","Destination · ")+route);
    bar.hidden=phase==="idle" || phase==="wait";
    bar.value=phase==="cut"?crew.progress:phase==="haul"?clamp01(crew.elapsed/liftTimes[vehicle]):leg;
    gain.hidden=true;
  }
  function clamp01(n) {return Math.max(0,Math.min(1,n));}
  function paintPass() {
    const h=game.mine184.haul;
    const cast=pass==="foundry";
    const arrived=complete>0;
    bar.hidden=false;
    const ready=game.expedition.anchored || h.store.iron>=ironDue;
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
    if(pass) return paintPass();
    if(vehicle>=0) return paintCab();
    bar.hidden=false;
    const {ship,order,last}=game.port160;
    const back=ship.phase==="return";
    const count=back?last?.qty:order?.qty;
    const remain=Math.max(0,Math.ceil((back?14:tradeRoutes[count]?.seconds)-ship.elapsed));
    route(ship,count,pose);
    followVessel(shot,target,pose,origin,stage.camera.aspect);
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
    horizon(0);
    vehicle=-1;pass="";complete=0;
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
      if(!Number.isInteger(index) || !game.port160.crews[index]?.hired || !game.expedition?.kits.tractor) return false;
    } else if(game.port160.ship.phase==="moored") return false;
    vehicle=index;
    return begin();
  }
  function watchMine(mode,auto=false) {
    if(active || auto&&quiet.matches || !game.expedition?.started || stage.lookAt || stage.selectCam ||
        !ops.atPass() || !game.mine184.phase) return false;
    if(mode==="foundry") {
      if(!game.expedition.casting) return false;
    } else if(mode!=="cart") return false;
    pass=mode;
    return begin();
  }
  function begin() {
    hud.closeSheet();
    stop();
    game.mineSwing=null;
    stage.selectCam=shot;
    stage.lookAt=target;
    active=true;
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
    if(active && !pass && vehicle<0) {
      stage.woodlandFX.burst("sale",target.x,3.45,target.z);
    } else {
      text(receipt,paid(q));
      hold=5;
    }
  }
  function tick(dt,blocked) {
    if(active) {
      if(pass) {
        const h=game.mine184.haul;
        const done=pass==="foundry"?game.expedition.anchored:
          !game.expedition.anchored && h.store.iron>=ironDue;
        if(!ops.atPass() || !game.mine184.phase || (done && (complete+=dt)>1.45)) return leave();
      }
      if(blocked || hud.sheetOpen || (!pass && vehicle<0 && game.port160.ship.phase==="moored") ||
          stage.selectCam!==shot || stage.lookAt!==target) leave();
      else paint();
    }
    receipt.hidden=active || hold<=0 || blocked || hud.sheetOpen;
    if(!receipt.hidden) hold=Math.max(0,hold-dt);
  }
  function occludesCab(point) {
    const eye=stage.camera.position;
    const dx=eye.x-target.x,dz=eye.z-target.z;
    const px=point.x-target.x,pz=point.z-target.z;
    const t=(dx*px+dz*pz)/Math.max(.01,dx*dx+dz*dz);
    if(t<.04 || t>1.17) return false;
    const x=px-dx*t,z=pz-dz*t;
    const radius=3.12-t*1.17;
    return x*x+z*z<radius*radius;
  }
  return {watch,watchMine,leave,received,tick,occludesCab,get offshore(){return active&&!pass;},get vehicle(){return vehicle;},get active(){return active;}};
}
