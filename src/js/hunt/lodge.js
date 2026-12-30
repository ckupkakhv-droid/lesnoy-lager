import {flightHUD,flightKey,flightRules} from "./flight-ui.js";
import {firstFlight} from "./flight-state.js";
import {airborne,commandBird,launchFlight,landFlight} from "./flight.js";
import {assignDrive,endDrive,driveInput} from "./herd.js";
import {firstDrive} from "./herd-state.js";
import {herdHUD,herdCSS,driveKey} from "./herd-ui.js";
import {assignWatch,endWatch,callOf,watchInput} from "./watch.js";
import {firstWatch} from "./watch-state.js";
import {nightHUD,watchKey,nightCSS} from "./watch-ui.js";
import {firstSearch} from "./search-state.js";
import {beginSearch,finishSearch} from "./search.js";
import {dispatchDog} from "./nose.js";
import {landmark,portrait,dogHint,dogActions,searchRules} from "./search-ui.js";
import {acceptsTrail,finishTrail,startTrail,signCount} from "../trail-state.js";
import {
  aids,aimFrame,aimHit,aimReset,answer,choose,clamp,currentEcho,frameCell,help,knotOrder,
  markPoint,playEcho,startRun,takeCover,tickField,walkTo,whistle
} from "./field.js";
import {words} from "./lexicon.js";
import {makeReserve} from "./wilds.js";
import {trailBook} from "./book.js";
import {imprint,icon,knotArt,plate} from "./art.js";
import {rules} from "./style.js";
import {cameraActions,cameraPrompt,siteName} from "./patrol-ui.js";
import {firstPatrol} from "./hut-state.js";
import {assignPatrol,smallFrame,patrolEnd} from "./refuge.js";
import {inspectSite,adjust,cameraHint} from "./patrol.js";

const btn=(id,label,style="",attr="")=>`<button type="button" class="${style}" data-field="${id}" ${attr}>${label}</button>`;
const walkKeys=new Set(["KeyW","ArrowUp","KeyS","ArrowDown","KeyD","ArrowRight","KeyA","ArrowLeft"]);
function input(keys,out) {
  const x=Number(keys.has("KeyD")||keys.has("ArrowRight"))-Number(keys.has("KeyA")||keys.has("ArrowLeft"));
  const y=Number(keys.has("KeyW")||keys.has("ArrowUp"))-Number(keys.has("KeyS")||keys.has("ArrowDown"));
  const scale=x&&y?Math.SQRT1_2:1;
  out.x=x*scale;out.y=y*scale;
  return out;
}
// Short rising and falling animal whistles. Every reply also has a
// separate shape, label, and highlighted key, including with audio muted.
function playNote(audio,n) {
  const context=audio.ctx;
  if(!audio.sound || !context || context.state!=="running") return;
  const key="tracker-reply-"+n;
  if(!audio.buf.has(key)) {
    const rate=22050;
    const buffer=context.createBuffer(1,Math.floor(rate*.42),rate);
    const data=buffer.getChannelData(0);
    const pitch=[367,568,867][n];
    let angle=0;
    for(let i=0;i<data.length;i++) {
      const t=i/rate,x=i/data.length;
      angle+=Math.PI*2*pitch*(.89+.31*Math.sin(Math.PI*x-.44)+.011*Math.sin(160*t))/rate;
      const voice=Math.sin(angle)+.14*Math.sin(angle*2.013);
      const volume=Math.min(1,t*48)*(1-Math.pow(x,1.35));
      data[i]=volume*voice*.43;
    }
    audio.buf.set(key,buffer);
  }
  audio.play(key,{vol:.65});
}
function noise(run,{audio,rifle}) {
  const cue=run.signal;
  if(!cue) return;
  run.signal="";
  if(cue==="caw" || cue==="raven" && run.def.flight) return audio.play("raven_call",
    {vol:cue==="caw"?.32:.23,rate:cue==="caw"?.93:1.05,pan:Math.max(-.64,Math.min(.64,(run.bird?.x||0)*.2)),gap:1.37});
  if(cue==="wild") return audio.play(callOf(run.def.kind),{vol:.69,pan:run.phase==="listen"?run.bank.right*.86:0,gap:.43});
  if(cue==="open") return audio.play("gold_tree_chime",{vol:.44,rate:.91,gap:.3});
  if(cue==="lamp") return audio.play("hologram_tick",{vol:.37,rate:1.14});
  if(cue==="fire") return rifle(1,false);
  if(cue==="bark") return audio.play("iskra",{vol:.73,rate:run.phase==="give"?1.065:1,
    pan:Math.max(-.68,Math.min(.68,(run.dog?.x||0)*.17)),gap:.62});
  if(cue.startsWith("note")) return playNote(audio,Number(cue.slice(-1)));
  const name={print:"berry_pick",raven:"gold_tree_chime",miss:"warning_alert",
    wind:"puff",hide:"hologram_tick",knot:"scissors_shear",steady:"puff",photo:"jar_clink",
    pipe:"hunting_horn",alert:run.def.kind==="wolf"?"wolf_scare":run.def.kind==="boar"?"boar_grunt":"rabbit_flee"}[cue];
  if(name) audio.play(name,{vol:cue==="miss"?.21:.35});
}
function installStyle() {
  if(document.querySelector("#tracker-rules")) return;
  const sheet=document.createElement("style");
  sheet.id="tracker-rules";sheet.textContent=rules+searchRules+nightCSS+herdCSS+flightRules;
  document.head.append(sheet);
}
const expose=(node,flag)=>{if(node.hidden===flag) node.hidden=!flag;};
export function makeLodge(g,h,hud,root,ops) {
  installStyle();
  const {w,text}=ops,lex=words(w);
  const keys=new Set(),movement={x:0,y:0};
  const book=trailBook(g,hud,ops,lex,depart);
  const scene=makeReserve(h,ops);
  const shownAim={},screen={};
  let choiceButtons,clueButtons,cueText;
  let run=null,night=null,cleanup=null,previous="",known="",focus=null,paused=false;
  const panel=document.createElement("div");
  panel.className="trail-hud";
  panel.tabIndex=-1;
  panel.hidden=true;
  panel.setAttribute("role","region");
  panel.setAttribute("aria-label",w("Тропа следопыта","Tracker’s trail"));
  root.appendChild(panel);
  const $=selector=>panel.querySelector(selector);
  let dock,header,caption,tips,guides,dust,wind,level,breathe,whistleBtn,steady,needle,crosshair,hit,echo,shapes,echoBtns;
  const pins=[];
  const phaseProgress=r=>{
    // Pack the checkpoint into an exact, small integer. No per-frame
    // JSON serialization, arrays or DOM recreation during free walking.
    const a=r.a;
    if(r.def.flight) return a.signs+8*Number(a.plume)+16*a.mistakes+1600*a.tips+9600*Number(a.revealed)+
      19200*Number(a.mode==="hunt")+38400*Number(a.mode==="look")+
      76800*(a.assist+6*a.misses+600*a.scares+60000*Number(a.lured)+120000*Number(a.unsteady)+240000*Number(a.atHide));
    if(r.def.herd) return a.moves.length+8*Number(a.gathered)+a.hints*16;
    if(r.def.watch) return a.bits+262144*(a.found+4*a.misses+400*a.hints);
    if(r.def.search) return a.found+5*a.misses+500*a.help+5000*Number(a.carrying)+10000*Number(a.delivered);
    if(r.def.patrol) return a.mask+(a.post+1)*8+a.misses*32+Number(a.installed)*3200;
    return a.signs+4*a.misses+400*a.assist+1600*Number(a.atHide)+3200*a.calls+6400*a.snags+
      19200*Number(a.lured)+38400*a.scares+3840000*Number(a.unsteady);
  };
  async function depart(key,care,sheet) {
    if(run || !sheet.isConnected || ops.busy() || !acceptsTrail(g)) return false;
    const s=g.trailCareer;
    if(key!==null) {
      const started=key>=firstFlight?launchFlight(g,key):key>=firstDrive?assignDrive(g,key):key>=firstWatch?assignWatch(g,key):
        key>=firstSearch?beginSearch(g,key):key>=firstPatrol?assignPatrol(g,key-firstPatrol):startTrail(g,key,care);
      if(!started) return false;
      ops.save();
    }
    const next=startRun(s,g.peaceful,!!ops.motion?.matches);
    if(!next) return false;
    // A muted or offline game still has the visual cue.
    if(next.def.watch) ops.audio.library?.want(callOf(next.def.kind),true);
    if(next.def.flight) ops.audio.library?.want("raven_call",true);
    if(next.dog) ops.audio.library?.want("iskra",true);
    next.borrowed=!g.rifleHunt.level;
    next.rifle=Math.max(1,g.rifleHunt.level);
    next.optics=next.def.task==="hunt"?next.rifle:0;
    if(!await scene.prepare(next)) return false;
    if(run || !sheet.isConnected || ops.busy() || next.a!==s.outing) return false;
    run=next;cleanup=new AbortController();
    paused=false;previous="";known=phaseProgress(run);
    hud.closeSheet();ops.setActive(true);root.classList.add("on-trail");
    setup();
    panel.hidden=false;
    panel.focus({preventScroll:true});
    paint();
    h.nextDrawAt=0;
    return true;
  }
  function setup() {
    const r=run,d=r.def;
    const label=w("Вернуться к заданиям","Back to trips");
    panel.innerHTML=`<div class="tr-top">
      ${btn("exit",icon("exit"),"tr-back",`aria-label="${label}" title="${label}"`)}
      <div class="tr-site">${d.search?portrait:plate(d.kind)}<div><small>${lex.zone(d.biome)} · ${d.flight?w("Ворон","Raven"):d.herd?w("Перегон","Herding"):d.watch?w("Дозор","Watch"):d.search?w("Поиск","Search"):lex.job(d.task)}</small><b></b></div></div>
      ${btn("help",icon(r.gear.raven?"raven":"clue")+"<b></b>","tr-help",`aria-label="${w("Подсказка","Hint")}"`)}
      </div>
      <div class="tr-wind" hidden>${icon("wind")}<b></b><small></small>
        <span class="tr-sound"><i></i></span></div>
      <div class="tr-guides"></div>
      <div class="tr-tips" role="status" hidden></div>
      <div class="tr-focus" hidden><div class="tr-cross"></div></div>
      <div class="tr-dock"><div class="tr-advice" aria-live="polite"></div><div class="tr-controls"></div></div>
      <div class="tr-flash"></div>`;
    header=$(".tr-site b");caption=$(".tr-advice");dock=$(".tr-controls");
    tips=$(".tr-tips");guides=$(".tr-guides");dust=$(".tr-flash");wind=$(".tr-wind");
    level=$(".tr-sound i");breathe=$(".tr-help");crosshair=$(".tr-cross");
    focus=$(".tr-focus");
    panel.classList.toggle("nw-field",!!d.watch);
    panel.classList.toggle("herd-field",!!d.herd);
    panel.classList.toggle("bird-field",airborne(r));
    night=airborne(r)?flightHUD(panel,scene,w,lex,btn,text):d.herd?herdHUD(panel,scene,w,btn,text):d.watch?nightHUD(panel,scene,w,lex,btn,text):null;
    const {signal}=cleanup;
    // Mobile browsers need not synthesize a click after two fast taps on
    // adjacent choices. Resolve one deliberate contact at touchend, before
    // another frame can replace the controls. Keep the native keyboard and
    // mouse paths. A drag, pinch, cancellation or changed phase does nothing.
    let finger=null,clicked=null,mouse=null,suppress=false;
    const capture=node=>node?.dataset.field==="fire" && node===hit && !node.disabled && run?.phase==="sight"?
      {...shownAim}:null;
    panel.addEventListener("pointerdown",event=>{
      mouse=event.pointerType!=="touch" && event.isPrimary && event.button===0 && enabled()?
        capture(event.target.closest("[data-field]")):null;
    },{signal});
    const cancel=()=>{mouse=clicked=finger=null;suppress=false;};
    panel.addEventListener("pointercancel",cancel,{signal});
    window.addEventListener("blur",cancel,{signal});
    document.addEventListener("visibilitychange",cancel,{signal});
    panel.addEventListener("touchstart",event=>{
      const point=event.touches[0],node=event.target.closest("[data-field]");
      suppress=!!node || !!finger;
      finger=event.touches.length===1 && node && !node.disabled && enabled()?
        {node,x:point.clientX,y:point.clientY,id:point.identifier,aim:capture(node)}:null;
    },{signal,passive:true});
    panel.addEventListener("touchmove",event=>{
      if(!finger) return;
      const p=event.touches[0];
      if(!p||event.touches.length!==1||Math.hypot(p.clientX-finger.x,p.clientY-finger.y)>16) finger=null;
    },{signal,passive:true});
    panel.addEventListener("touchcancel",cancel,{signal});
    panel.addEventListener("touchend",event=>{
      const press=finger;
      finger=null;
      if(!event.cancelable) return;
      if(suppress) event.preventDefault();
      if(!event.touches.length) suppress=false;
      if(!press) return;
      const p=event.changedTouches[0];
      if(!p || p.identifier!==press.id || event.touches.length ||
        !enabled() || !press.node.isConnected || press.node.disabled ||
        Math.hypot(p.clientX-press.x,p.clientY-press.y)>16) return;
      clicked=press.aim;
      try {press.node.click();} finally {clicked=null;}
    },{signal,passive:false});
    panel.addEventListener("click",event=>{
      if(!enabled()) return;
      const node=event.target.closest("[data-field]");
      const aim=clicked||(event.detail>0?mouse:null);
      mouse=null;
      if(node && !node.disabled) invoke(node.dataset.field,aim);
      else if(event.target===panel) {
        const at=scene.ground(event.clientX,event.clientY);
        if(at) walkTo(run,at.x,at.z);
      }
    },{signal});
    window.addEventListener("keydown",keyDown,{capture:true,signal});
    window.addEventListener("keyup",event=>keys.delete(event.code),{capture:true,signal});
    window.addEventListener("blur",suspend,{signal});
    panel.oncontextmenu=e=>e.preventDefault();
  }
  function enabled() {
    return !!run && !paused && !hud.sheetOpen && !document.hidden;
  }
  function keyDown(event) {
    if(!enabled() || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    const key=event.code;
    const lens=run.phase==="framing";
    const act=airborne(run)?flightKey(key):run.def.herd?driveKey(run,key):run.def.watch?watchKey(run,key):(run.def.search?{KeyR:"restart",Space:({nose:"sniff",fetch:"recall",give:"accept"})[run.phase]}[key]:"")||(lens?{
      ArrowLeft:"left",ArrowRight:"right",ArrowUp:"closer",ArrowDown:"farther",Space:"photo"
    }[key]:"")||{
      Escape:"exit",KeyH:"help",KeyQ:"quiet",KeyE:"pipe",KeyR:"repeat",KeyB:"steady",
      Space:run.phase==="post"?"lens":run.phase==="hide"?"take":"fire",Digit1:"index0",Digit2:"index1",Digit3:"index2"
    }[key];
    if(!act && (run.def.herd || run.def.watch || !walkKeys.has(key))) return;
    if(key==="Space" && event.target.closest?.("button")) return;
    event.preventDefault();event.stopImmediatePropagation();
    if(walkKeys.has(key) && !act) keys.add(key);
    else if(!event.repeat) {
      if(act.startsWith("index")) {
        const i=Number(act.at(-1));
        const group=dock.querySelectorAll(".tr-choice,.tr-answer,.tr-cell,.tr-clue");
        if(group[i]) invoke(group[i].dataset.field);
      } else invoke(act);
    }
  }
  function invoke(id,aim=null) {
    const r=run;
    if(!r || r.phase==="finish") return;
    if(id==="exit") return leave();
    if(airborne(r)) {
      commandBird(r,id);
      if(!airborne(r)) {
        // Back on foot. Reuse the ordinary wind, hide and optics controls.
        night=null;previous="";
        panel.classList.remove("bird-field");
        guides.replaceChildren();
        tips.hidden=true;breathe.disabled=false;
      }
    } else if(r.def.herd) {
      driveInput(r,id);
    } else if(r.def.watch) {
      watchInput(r,id);
    } else if(r.def.search) {
      dispatchDog(r,id.startsWith("spot")?Number(id.slice(4)):id);
    } else if(r.def.patrol) {
      if(id.startsWith("check")) inspectSite(r,Number(id.slice(5)));
      else adjust(r,id);
    } else if(id==="help") help(r,g.trailCareer);
    else if(id==="quiet" && r.phase==="approach") r.quiet=!r.quiet;
    else if(id==="pipe") whistle(r);
    else if(id==="take") takeCover(r);
    else if(id==="repeat") playEcho(r);
    else if(id==="steady") aimReset(r);
    else if(id==="fire" && !r.calm && hit?.dataset.field==="fire" && !hit.disabled) aimHit(r,-1,aim||shownAim);
    else if(id.startsWith("move")) choose(r,Number(id.slice(4)));
    else if(id.startsWith("answer")) answer(r,Number(id.slice(6)));
    else if(id.startsWith("cell") && r.calm) aimHit(r,Number(id.slice(4)));
    sync();
    paint();
  }
  function sync() {
    if(!run) return;
    noise(run,ops);
    const progress=phaseProgress(run);
    if(progress!==known) {
      known=progress;
      ops.save();
    }
  }
  function suspend() {
    keys.clear();
    // If visibility changes in the first few frames of the shutter,
    // resume at that frame. Do not mark an unseen photograph as collected.
    if(run && run.phase==="finish" && (run.def.search || run.def.task==="hunt" || scene.frame)) leave(true);
  }
  function leave(finished=false) {
    if(!run) return;
    const r=run;
    const photo=finished&&!r.def.search&&r.def.task!=="hunt"?scene.frame:null;
    const outcome=!finished?null:r.def.flight?landFlight(g,r.a.id,r.proof,ops.harvest):r.def.herd?endDrive(g,r.a.id,r.proof):r.def.watch?endWatch(g,r.a.id,r.proof):r.def.search?finishSearch(g,r.a.id,r.proof):r.def.patrol?patrolEnd(g,r.a.id,r.proof,smallFrame(photo)):
      finishTrail(g,r.a.id,r.proof,ops.harvest);
    if(outcome && !outcome.search && !outcome.patrol && outcome.task!=="hunt") ops.record(outcome.kind);
    run=night=null;keys.clear();cleanup.abort();
    panel.hidden=true;panel.replaceChildren();
    pins.length=0;
    root.classList.remove("on-trail");
    ops.setActive(false);
    ops.save();
    if(outcome) ops.audio.play("quest_complete",{vol:.5});
    book.open(outcome,photo);
  }
  function choiceTitle(p) {
    if(p.rule==="kind") return lex.animal(p.kind);
    if(p.rule==="age") return p.old?w("В листве","Leaf-filled"):w("Чёткий","Sharp");
    if(p.rule==="heading") return p.back?w("К нам","Back"):w("От нас","Away");
    return p.ground==="moss"?w("Мох","Moss"):p.ground==="scree"?w("Осыпь","Shale"):w("Ветки","Twigs");
  }
  function arrows(r) {
    guides.replaceChildren();pins.length=0;
    const scouting=r.phase==="survey"||r.phase==="choose";
    const places=r.phase==="mark"?r.fork.xs:scouting?r.sites:r.phase==="track"?r.pair:r.phase==="approach"?r.covers:[];
    for(const p of places) {
      const pin=document.createElement("button");
      pin.type="button";pin.className="tr-pin";pin.dataset.field=(r.def.search?"spot":scouting?"check":"move")+p.side;
      pin.disabled=scouting && r.phase==="survey" && !!(r.a.mask & 1<<p.side);
      pin.setAttribute("aria-hidden","true");pin.tabIndex=-1;
      pin.innerHTML=r.def.search?landmark(p.side):scouting?(r.a.mask & 1<<p.side?imprint(p.kind,p.old,p.back):String(p.side+1)):
        r.phase==="track"?imprint(p.kind,p.old,p.back):"⌄";
      guides.append(pin);
      pins.push({pin,p,x:NaN,y:NaN});
    }
  }
  function tickPins(r) {
    const selected=r.goal?.choice?.side;
    const helpSide=r.assist?r.def.search?r.fork.right:markPoint(r)?.side:null;
    for(const mark of pins) {
      const {pin,p}=mark;
      const pos=scene.place(p,r.def.search?.8:.38,screen);
      const x=Math.round(clamp(pos.x,28,h.hudWidth-28)),y=Math.round(pos.y);
      expose(pin,y>=62 && y<h.hudHeight-(h.hudHeight<440?88:132));
      if(!pin.hidden && (x!==mark.x||y!==mark.y)) {
        mark.x=x;mark.y=y;
        pin.style.transform="translate3d("+x+"px,"+y+"px,0)";
      }
      pin.classList.toggle("hint",helpSide===p.side);
      pin.classList.toggle("picked",selected===p.side);
    }
    for(const node of choiceButtons) {
      const side=Number(node.dataset.field.slice(4));
      node.classList.toggle("hint",helpSide===side);
      node.classList.toggle("picked",selected===side);
    }
  }
  function hint(r) {
    if(r.def.search) return dogHint(r,w);
    if(r.def.patrol) return cameraPrompt(r,w,lex);
    if(r.phase==="track") {
      const rule=r.pair[0].rule;
      if(rule==="age") return w("Ищи свежий след без листьев","Find a fresh print without leaves");
      if(rule==="heading") return w("Носки лап должны вести от тебя","Follow the toes pointing away");
      return w("Выбери такой же след","Match the print");
    }
    if(r.phase==="approach") {
      if(r.def.key<2 || r.assist || r.a.scares) return w("Выбери укрытие ","Choose cover on the ")+(r.wind>0?w("справа по ветру","right, downwind"):w("слева по ветру","left, downwind"));
      return w("Крадись туда, куда дует ветер","Creep in the direction of the wind");
    }
    if(r.phase==="flight") return w("Слишком шумно. Дай зверю успокоиться.","Too loud. Give it a moment.");
    if(r.phase==="hide") return w("Ты в укрытии","In cover");
    if(r.phase==="snare") return w("Иди от кольца к узлу","Trace the ring to its knot")+" · "+(1+r.a.snags)+"/2";
    if(r.phase==="echo") return r.callStart>=0?w("Запомни порядок","Remember the order"):w("Повтори зов","Repeat the call");
    if(r.phase==="sight") return r.calm?w("Выбери кадр со зверем","Pick the frame with the animal"):
      r.breath && !r.settleIn && r.holdFor>0?w("Сейчас!","Now!"):
      w("Нажми, когда метка в центре","Tap as the pointer crosses the centre");
    return "";
  }
  function footer(r) {
    const d=r.def;
    if(d.search) return dogActions(r,w,btn);
    if(d.patrol) return cameraActions(r,w,lex,btn);
    const pipe=r.gear.pipe&&!r.a.lured?btn("pipe",icon("pipe")+w("Манок","Lure"),"tr-pipe"):"";
    if(r.phase==="track") {
      return `<div class="tr-pair">${r.pair.map(p=>btn("move"+p.side,imprint(p.kind,p.old,p.back)+choiceTitle(p),"tr-choice")).join("")}</div>`;
    }
    if(r.phase==="approach") {
      const way=s=>'<span class="tr-arrow tr-a'+s+'">'+icon("up")+"</span>";
      const speed=r.quiet?w("Крадусь","Creeping"):w("Красться","Creep");
      return `<div class="tr-two">${btn("quiet",icon("quiet")+speed,"tr-quiet",`aria-pressed="${r.quiet}"`)}${pipe}</div>
        <div class="tr-three">${r.covers.map(p=>btn("move"+p.side,`<i>${way(p.side)}</i>${choiceTitle(p)}`,"tr-choice")).join("")}</div>`;
    }
    if(r.phase==="hide") {
      const label={look:w("Снять зверя","Frame animal"),hunt:w("Прицелиться","Take aim"),
        rescue:w("Осмотреть петлю","Examine snare"),call:w("Послушать зов","Hear call")}[d.task];
      return `<div class="tr-two">${btn("take",icon(d.task)+label,"tr-action")}${pipe}</div>`;
    }
    if(r.phase==="snare") {
      const ropes=knotArt(knotOrder(r,r.a.snags),r.a.snags);
      const tools=[0,1,2].map(i=>btn("answer"+i,icon("rescue")+" "+(i+1),"tr-answer",
        `aria-label="${w("Узел ","Knot ")+(i+1)}"`)).join("");
      return `<div class="tr-knot">${ropes}<div class="tr-three">${tools}</div></div>`;
    }
    if(r.phase==="echo") {
      const notes=[w("Низкий","Low"),w("Средний","Mid"),w("Высокий","High")];
      return `<div class="tr-echo"><div class="tr-dots">${r.notes.map(()=>"<b>·</b>").join("")}</div>
        ${btn("repeat","↻ "+w("Ещё раз","Replay"),"tr-repeat")}</div>
        <div class="tr-three">${notes.map((n,i)=>btn("answer"+i,"<i>"+["▁","▄","▇"][i]+"</i>"+n,"tr-answer")).join("")}</div>`;
    }
    if(r.phase==="sight") {
      const shot=d.task==="hunt"?"hunt":"look";
      if(r.calm) {
        return `<div class="tr-three">${[0,1,2].map(i=>btn("cell"+i,i===frameCell(r)?plate(d.kind):"—","tr-cell",
          `aria-label="${i===frameCell(r)?lex.animal(d.kind):w("Пусто","Empty")}"`)).join("")}</div>`;
      }
      return `<div class="tr-meter"><i></i><b><em></em></b></div><div class="tr-two">
        ${btn("fire",icon(shot)+(shot==="hunt"?w("Выстрел","Shoot"):w("Снимок","Photo")),"tr-action")}
        ${btn("steady",w("Затаить дыхание","Hold breath"),"tr-hold")}</div>`;
    }
    return "";
  }
  function layout(r) {
    const phase=r.phase,walking=phase==="track"||phase==="approach";
    const title=r.def.search?w("Искра","Iskra")+" · "+Math.min(r.def.steps,1+r.a.found)+"/"+r.def.steps:phase==="survey"?w("Следы ","Clues ")+r.a.signs+"/3":
      phase==="post"?siteName(r.sites[r.a.post],w):phase==="track"?lex.animal(r.def.kind)+" · "+w("след ","print ")+(r.a.signs+1)+"/"+signCount(r.def):
      (phase==="finish"?w("Готово","Done"):lex.animal(r.def.kind));
    text(header,title);
    panel.dataset.phase=phase;
    panel.classList.toggle("tr-calm",r.calm);
    expose(wind,phase==="approach"||phase==="hide");
    expose(focus,phase==="sight" && !r.calm || phase==="framing");
    if(phase!=="sight") focus.classList.remove("held","on-target");
    if(phase==="framing") crosshair.style.transform="";
    expose(breathe,walking || phase==="mark");
    dock.innerHTML=footer(r);
    arrows(r);
    caption.innerHTML=(phase==="choose" || phase==="track" && r.pair[0].rule==="kind"?imprint(r.def.kind):"")+"<span></span>";
    if(phase==="echo") {
      echo=$(".tr-echo");shapes=[...echo.querySelectorAll("b")];echoBtns=[...dock.querySelectorAll(".tr-answer")];
    }
    cueText=caption.querySelector("span");
    choiceButtons=dock.querySelectorAll(".tr-choice");
    clueButtons=dock.querySelectorAll(".tr-clue");
    needle=$(".tr-meter b");steady=$(".tr-hold");hit=$(".tr-action");whistleBtn=$(".tr-pipe");
    if(phase==="approach" || phase==="hide") {
      text(wind.querySelector("b"),r.wind>0?"→":"←");
      text(wind.querySelector("small"),w("Тревога","Alert"));
    }
    if(whistleBtn) whistleBtn.disabled=r.a.lured;
  }
  function paint() {
    const r=run;
    if(night) {night(r);return;}
    // Patrols have no lure or wind controls. Coerce optional flags first
    // so the layout key stays finite and an ongoing tap keeps its node.
    const key=16*r.phaseNonce+r.wind+(r.quiet?4:0)+(r.a.lured?8:0);
    if(key!==previous) {previous=key;layout(r);}
    const landscape=h.hudHeight<=520 && h.hudWidth>h.hudHeight;
    const msg=landscape && r.phase==="approach"?hint(r):r.tipTime>0?lex.hint(r.tip):"";
    text(tips,msg);expose(tips,!!msg);
    text(cueText,hint(r));
    if(r.phase==="mark") {
      breathe.disabled=r.assist;
      text(breathe.querySelector("b"),r.assist?"✓":"?");
      tickPins(r);
    }
    if(r.phase==="track" || r.phase==="approach") {
      const aid=Math.max(0,aids(g.trailCareer)-r.a.assist);
      breathe.disabled=r.assist||!aid;
      text(breathe.querySelector("b"),String(aid));
      tickPins(r);
    }
    if(r.phase==="survey" || r.phase==="choose") {
      tickPins(r);
      for(const node of clueButtons) {
        node.classList.toggle("picked",r.goal?.choice?.side===Number(node.dataset.field.slice(5)));
      }
    }
    if(r.phase==="framing") {
      const match=cameraHint(r)==="ready";
      focus.classList.toggle("on-target",match);
      hit.classList.toggle("on-target",match);
      hit.disabled=r.cooldown>0 || r.slip>0;
    }
    if(!wind.hidden) {
      level.style.transform="scaleX("+clamp(r.noise)+")";
      wind.classList.toggle("tr-loud",r.noise>.59);
    }
    if(r.phase==="echo") {
      const at=currentEcho(r),idx=at<0?-1:r.notes[at];
      for(let i=0;i<3;i++) {
        echoBtns[i].classList.toggle("playing",i===idx);
        echoBtns[i].disabled=r.callStart>=0;
      }
      for(let i=0;i<shapes.length;i++) {
        const played=r.callStart>=0 && i===at || r.callStart<0 && i<r.combo;
        text(shapes[i],played?["▁","▄","▇"][r.notes[i]]:"·");
        shapes[i].classList.toggle("played",played);
      }
    }
    if(needle) {
      const {width,meter}=aimFrame(r,shownAim);
      const ok=Math.abs(meter-.5)<=width;
      const offset=(meter*100).toFixed(3);
      needle.style.transform="translateX("+offset+"%)";
      needle.previousElementSibling.style.width=width*200+"%";
      crosshair.style.transform="translateX("+Math.round((meter-.5)*122)+"%)";
      focus.classList.toggle("on-target",ok);
      hit.classList.toggle("on-target",ok);
      hit.disabled=r.phaseTime<.26||r.slip>0;
      steady.disabled=r.breath;
      const held=r.breath && !r.settleIn && r.holdFor>0;
      text(steady,held?w("В фокусе","In focus"):r.breath?w("Держи фокус","Steady now"):w("Затаить дыхание","Hold breath"));
      focus.classList.toggle("held",held);
    }
    dust.style.opacity=r.calm?"0":String(clamp(r.flash/.32));
  }
  function tick(dt,painted,held) {
    if(!run) return;
    paused=held;
    if(held) {
      keys.clear();
      if(painted>0 && !h.holdBackdrop) scene.draw(run,0);
      return;
    }
    const r=run;
    const axis=input(keys,movement);
    const count=Math.ceil(dt*30);
    for(let i=0;i<count;i++) {
      tickField(r,dt/count,axis);
      scene.step(r,dt/count);
      if(r.signal) noise(r,ops);
    }
    sync();
    if(painted>0) {
      scene.draw(r,painted);
      paint();
    }
    if(r.phase==="finish" && r.phaseTime>=.64 && painted>0) leave(true);
  }
  return {open:()=>book.open(),tick,suspend,get active(){return !!run;}};
}
