import { guideName, welcome } from "./opening.js";
import { firstDelivery } from "./campaign.js";
import { prepareLetter, stopLetter, tourRecording } from "./narration.js";

// Camera targets use the same tree and delivery points as the first walk.
// An old save may have a different pine or only need a part of a load.
export function tourStops(game, camp, tree, till, english) {
  const need = firstDelivery(game);
  const words = (ru, en) => english ? en : ru;
  const hero = game.world.hero;
  const platform=game.pads.get("pad_wood")?.spot || camp.woodPad;
  return [
    { at:{x:hero.x-.085,z:hero.z-.35}, y:.69, yaw:-.58, pitch:19, distance:4.56,
      title:words("У старого костра", "The old campfire"),
      text:welcome[Number(english)] },
    { at:tree, ring:tree, silent:need!==4, y:1.4, yaw:.08, pitch:22, distance:8.25,
      title:words("Сосна у костра", "The pine by the fire"),
      text:words(`Видишь светлый круг? Подойди к стволу. Топор сам пойдёт в ход. На первый рейс возьми ${need} ${need===1?"бревно":need<5?"бревна":"брёвен"}.`,
        `See the ring? Walk up to the trunk to start chopping. Bring ${need} log${need===1?"":"s"} on your first trip.`) },
    { at:platform, ring:{x:platform.x,z:platform.z,r:.81,floor:.192}, y:.5, yaw:1.16, pitch:31, distance:7.9,
      title:words("Настил у склада", "The loading platform"),
      text:words("Встань на доски со стрелками. Брёвна сами скатятся в поленницу. Пока я зову покупателя, погляди, где у нас касса.",
        "Stand on the painted arrows. The logs will roll onto the pile. Have a look at the till while I call our first customer.") },
    { at:{x:(camp.cashier.x+till[0])/2,z:(camp.cashier.z+till[1])/2},
      ring:{x:till[0],z:till[1],r:.95}, y:.55, yaw:.84, pitch:55, distance:9.6,
      title:words("Первая выручка", "First earnings"),
      text:words("Встань в круг за прилавком и дождись покупателя. Он сам возьмёт дрова со склада. Первые монеты прибереги на верстак.",
        "Wait in the circle behind the counter. The customer will pick up the logs from the pile. Save the first coins for a workbench.") }
  ];
}

// Account for the space the letter actually occupies, including text zoom,
// device safe areas and the short wide view after turning a phone sideways.
export function frameStop(stop, aspect, fov, layout) {
  const { yaw, pitch } = stop;
  const distance = stop.distance * Math.max(1, .51 / aspect);
  const span = 2 * distance * Math.tan(fov * Math.PI / 360);
  const dx = -layout.side * span * aspect * .5;
  const dy = -layout.floor * span * .46;
  const along = -Math.sin(pitch*Math.PI/180)*dy;
  return {
    x:stop.at.x + Math.cos(yaw)*dx + Math.sin(yaw)*along,
    z:stop.at.z - Math.sin(yaw)*dx + Math.cos(yaw)*along,
    y:stop.y + Math.cos(pitch*Math.PI/180)*dy,
    distance, yaw, pitch
  };
}

export function travel(from, to, t) {
  if (!from || t>=1) return to;
  const k=t*t*(3-2*t), arc=4*k*(1-k);
  const lift=arc*Math.min(1,Math.hypot(to.x-from.x,to.z-from.z)/6);
  const value = key => from[key]+k*(to[key]-from[key]);
  return {x:value("x"), z:value("z"), y:value("y"),
    yaw:value("yaw"), pitch:value("pitch")+15*lift, distance:value("distance")+2*lift};
}

const compass = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9.6"/><path fill="currentColor" d="M7 17l3.2-6.8 6.8-3.2-3.2 6.8z"/><circle cx="12" cy="12" r="1" stroke="none" fill="#214938"/></svg>';
const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" fill="none" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>';

export function firstWalk({stage, camp, till, ui, lessons, stick, walk, audio, language, blocked}) {
  const g=stage.gameRef, tour={active:false, step, label};
  const start=document.createElement("button");
  start.className="orientation-start";
  start.type="button";
  start.innerHTML=compass+"<span></span>";
  start.setAttribute("aria-haspopup","dialog");
  function label() {
    const ru=language()==="ru";
    start.lastChild.textContent=ru?"Обзор":"Tour";
    start.title=ru?"Осмотреть лагерь с Семёном":"See the camp with Semyon";
    start.setAttribute("aria-label",start.title);
  }
  label();
  lessons.note.append(start);
  const quiet=matchMedia("(prefers-reduced-motion: reduce)");
  let panel, sheet, observer, stops, english, layout, at, from, progress, elapsed;
  const find=sel=>panel.querySelector(sel);
  const reset=()=>{
    if(!tour.active) return;
    const rect=sheet.getBoundingClientRect();
    layout=matchMedia("(min-aspect-ratio: 6/5)").matches
      ? {side:rect.right/innerWidth, floor:0}
      : {side:0, floor:1-rect.top/innerHeight};
  };
  const refresh=()=>{ reset(); from=null; };
  function step(dt) {
    elapsed+=dt;
    const still=quiet.matches;
    progress=Math.min(1,progress+dt/.92);
    const stop=stops[at], camera=stage.camera;
    const pose=frameStop(stop,camera.aspect,camera.fov,layout);
    if(!still) pose.distance*=1-.046*(1-Math.exp(-elapsed*.57));
    tour.ring=stop.ring;
    tour.pose=travel(from,pose,still?1:progress);
  }
  function show(index) {
    if(index<0 || index===at || !tour.active) return;
    if(index>=stops.length) return close(true);
    at=tour.index=index;
    const part=stops[index], next=find(".fw-next"), prev=find(".fw-prev");
    find("h2").textContent=part.title;
    find("p").textContent=part.text;
    find("small").textContent=guideName[Number(english)];
    find(".fw-page").textContent=`0${at+1} / 0${stops.length}`;
    for (const [i,dot] of panel.querySelectorAll(".fw-line i").entries())
      dot.className=i<at?"past":i===at?"current":"";
    prev.disabled=!at;
    next.firstChild.textContent=(at===stops.length-1
      ? english?"Walk to the pine":"К сосне"
      : stops[at+1].title);
    prepareLetter(panel,english || part.silent ? null : tourRecording(at),audio);
    panel.dataset.stop=String(at);
    sheet.scrollTop=0;
    from=tour.pose;
    progress=elapsed=0;
    reset();
    step(0);
    stage.nextDrawAt=0;
    if(!at || !panel.contains(document.activeElement) || document.activeElement?.hidden || document.activeElement?.disabled)
      next.focus({preventScroll:true});
  }
  function close(go=false) {
    if (!tour.active) return;
    stopLetter();
    tour.active=false;
    tour.pose=tour.ring=null;
    observer?.disconnect();
    window.removeEventListener("resize",refresh);
    window.removeEventListener("pagehide",abort);
    document.removeEventListener("visibilitychange",hidden);
    stage.renderer.domElement.removeEventListener("webglcontextlost",abort);
    if(panel.open) panel.close();
    panel.remove();
    ui.classList.remove("on-first-walk");
    panel=sheet=stops=from=observer=null;
    stick.enabled=true;
    stick.stop();
    stage.snapCamera();
    stage.nextDrawAt=0;
    stage.lastDrawAt=null;
    if(document.hidden) return;
    if(go && lessons.current==="move" && !blocked())
      lessons.walkToLesson("move");
    else start.focus({preventScroll:true});
  }
  const abort=()=>close();
  const hidden=()=>{if(document.hidden) close();};
  start.addEventListener("click",()=>{
    if(tour.active || lessons.current!=="move" || lessons.note.hidden || blocked() ||
        !stick.enabled || g.estateLessonTarget?.kind!=="tree") return;
    walk.cancel();
    stick.stop();
    stick.enabled=false;
    tour.active=true;
    at=-1;
    english=language()!=="ru";
    stops=tourStops(g,camp,g.estateLessonTarget,till,english);
    panel=document.createElement("dialog");
    panel.className="first-walk";
    panel.setAttribute("aria-labelledby","fw-title");
    panel.innerHTML=`<button type="button" class="fw-leave"><span aria-hidden="true">×</span>${english?"Skip":"Пропустить"}</button>
      <section class="fw-sheet">
        <div class="fw-intro">
          <div class="ranger-voice"><i aria-hidden="true"></i><button type="button" hidden><span></span></button></div>
          <div class="fw-copy" aria-live="polite" aria-atomic="true">
            <div class="fw-strap"><small></small><span class="fw-page"></span></div>
            <h2 id="fw-title"></h2><p></p>
          </div>
        </div>
        <span class="voice-status" role="status"></span>
        <nav>
          <button type="button" class="fw-prev" aria-label="${english?"Back":"Назад"}">${arrow}</button>
          <div class="fw-line" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <button type="button" class="fw-next"><span></span>${arrow}</button>
        </nav>
      </section>`;
    sheet=find(".fw-sheet");
    find(".fw-prev").onclick=()=>show(at-1);
    find(".fw-next").onclick=()=>show(at+1);
    find(".fw-leave").onclick=abort;
    panel.addEventListener("cancel",e=>{e.preventDefault();close();});
    panel.addEventListener("keydown",e=>{
      e.stopPropagation();
      if(e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;
      if(e.key==="ArrowLeft" || e.key==="ArrowRight") {
        e.preventDefault();
        show(at+(e.key==="ArrowRight"?1:-1));
      }
    });
    ui.append(panel);
    ui.classList.add("on-first-walk");
    panel.showModal();
    show(0);
    if(typeof ResizeObserver==="function") {
      observer=new ResizeObserver(reset);
      observer.observe(sheet);
    }
    window.addEventListener("resize",refresh);
    window.addEventListener("pagehide",abort);
    document.addEventListener("visibilitychange",hidden);
    stage.renderer.domElement.addEventListener("webglcontextlost",abort);
  });
  return tour;
}
