import {placeX,placeZ,moveTo,width} from "./herd.js";

const keys={
  Escape:"exit",KeyH:"help",KeyR:"back",Backspace:"back",ArrowDown:"back",
  ArrowLeft:"steer0",KeyA:"steer0",Digit1:"steer0",
  ArrowUp:"steer1",KeyW:"steer1",Digit2:"steer1",
  ArrowRight:"steer2",KeyD:"steer2",Digit3:"steer2"
};
export function driveKey(r,key) {
  if(key==="Space") return r.phase==="meadow"?"keep":"gather";
  return keys[key];
}
const arrows=[-45,0,45].map(angle=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="hd-glyph">
  <path transform="rotate(${angle} 12 12)" d="M12 21V3M4.5 10.5 12 3l7.5 7.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="none"/></svg>`);
const flag=`<svg viewBox="0 0 24 24" aria-hidden="true" class="hd-glyph"><path d="M4 2h2v20H4zM7 4q3-4 8-1l6 1v11l-7-1q-4-3-7 0z" fill="currentColor"/></svg>`;
const fireweed=`<svg class="hd-flower" aria-hidden="true" viewBox="0 0 32 32">
  <path d="M15 30C13 17 14 11 18 4" fill="none" stroke="#bdeb86" stroke-width="2.4"/>
  <path d="M15 27Q6 27 4 18Q14 19 15 27M15 25Q17 16 29 16Q24 24 15 25" fill="#addf6d"/>
  <path d="M16 14Q6 15 6 7Q13 4 16 11Q13 2 19 1Q24 3 19 10Q25 3 29 9Q27 14 20 14Q26 18 19 20Q14 17 16 14" fill="#ff95bf"/>
  <circle cx="17" cy="12" r="3.1" fill="#ffef99"/></svg>`;
export function herdHUD(panel,scene,w,btn,text) {
  const select=id=>panel.querySelector(id);
  const header=select(".tr-site b"),help=select(".tr-help"),caption=select(".tr-advice");
  const dock=select(".tr-controls"),flash=select(".tr-flash");
  const markers=document.createElement("div");
  markers.className="hd-markers";
  panel.appendChild(markers);
  const lanes=[w("Слева","Left lane"),w("По центру","Centre"),w("Справа","Right lane")];
  const verbs=[w("Влево","Left"),w("Прямо","Ahead"),w("Вправо","Right")];
  const call=w("Собрать","Gather");
  let prior=-1,err=false,marks=[],lane=null;
  text(help.querySelector("b"),"?");
  function advice(r,row) {
    if(r.phase==="meadow") return r.path.flower?
      w("У флажков. Кипрей собран!","At the flags with fireweed!"):w("Все у цели. Назад за кипреем?","Safe. Go back for fireweed?");
    if(r.phase==="arrival") return w("Искра подводит малышей","Iskra brings the young ones around");
    if(r.phase==="passage") return r.plucked?w("Кипрей найден","Fireweed found"):
      [w("Искра обходит справа","Iskra circles right"),w("Искра идёт следом","Iskra follows"),w("Искра обходит слева","Iskra circles left")][r.a.moves.at(-1)%3];
    if(r.blocked) return w("Тупик. Отступи на шаг.","Dead end. Go back one move.");
    if(r.reveal) return w("Подсказка · ","Hint · ")+(r.reveal==="gather"?
      r.a.gathered?w("Отпусти стадо","Release the herd"):call:verbs[Number(r.reveal[5])]);
    if(r.tipTime>0) return r.tip==="gust"?w("Сильный снос. Собери стадо.","Too much drift. Gather the herd."):
      w("Здесь завал. Выбери другой проход.","Blocked. Pick a different lane.");
    if(r.a.gathered) return w("Все рядом. Ветер не помешает.","Together. No drift this move.");
    if(row.wind) return (row.wind>0?w("Ветер →","Wind →"):w("Ветер ←","Wind ←"))+
      w(" · Снос на один проход"," · Drift by one lane");
    if(row.cells.includes("*")) return w("Проведи стадо через кипрей","Lead them through the fireweed");
    if(r.def.n===0&&!r.a.moves.length) return w("Нажми «Влево». Искра зайдёт справа.","Tap Left. Iskra will circle right.");
    return r.a.moves.length+1===r.def.path.length?w("Веди стадо к жёлтым флажкам","Head for the yellow flags"):
      w("Выбери проход для стада","Choose a way through");
  }
  function layout(r) {
    const n=r.a.moves.length,total=r.def.path.length,row=r.def.path[n];
    const ready=r.phase==="herding";
    panel.dataset.phase=r.phase;
    markers.replaceChildren();marks=[];
    help.hidden=!ready;
    if(r.phase==="finish") return;
    const count=w("Путь ","Route ")+n+"/"+total;
    header.innerHTML=count+" <span class='hd-tally'>"+fireweed+(r.path.flower?" ✓":"")+"</span>";
    text(caption,advice(r,row));
    const undo=btn("back",w("↶ Назад","↶ Back"),"hd-back");
    if(r.phase==="meadow") {
      dock.innerHTML=`<div class="hd-photo">${undo}${btn("keep",w("Сделать фото","Take photo"),"tr-action")}</div>`;
      return;
    }
    if(!ready) {dock.replaceChildren();return;}
    const bonus=n+1===total,z=placeZ(r.def,n+1);
    lane={a:{x:0,z},b:{x:width,z}};
    const moves=verbs.map((label,i)=>{
      const id="steer"+i,dest=moveTo(r,i);
      const bad=dest<0,flower=!bad&&row.cells[dest]==="*";
      const preview=bad?w("Завал","Blocked"):lanes[dest]+(flower?w(", кипрей",", fireweed"):"");
      const title=label+" · "+preview;
      if(!bad) {
        const mark=document.createElement("button");
        mark.type="button";mark.tabIndex=-1;
        mark.setAttribute("aria-label",preview);
        mark.dataset.field=id;mark.dataset.lane=dest;
        mark.className="hd-mark"+(flower?" bloom":bonus?" flag":"")+(id===r.reveal?" hd-hint":"");
        mark.innerHTML=flower?fireweed:bonus?flag:arrows[dest-r.path.lane+1];
        markers.appendChild(mark);marks.push({mark,p:{x:placeX(dest),z}});
      }
      return btn(id,`${arrows[i]}${label}`,"hd-steer"+(bad?" jam":"")+(r.reveal===id?" hd-hint":""),
        `aria-label="${title}" title="${title}"${bad?" disabled":""}`);
    }).join("");
    const gust=!!row.wind;
    const gather=gust?btn("gather",r.a.gathered?w("Отпустить","Release"):call,
      "hd-gather"+(r.reveal==="gather"?" hd-hint":""),'aria-pressed="'+r.a.gathered+'"'):"";
    dock.innerHTML=`<div class="hd-bar">${n?undo:""}${gather}</div><div class="hd-arrows">${moves}</div>`;
  }
  return r=>{
    const invalid=r.tipTime>0;
    if(r.phaseNonce!==prior || invalid!==err) {
      prior=r.phaseNonce;err=invalid;
      layout(r);
    }
    flash.style.opacity=r.calm||!r.flash?"0":String(r.flash*2);
    if(!marks.length) return;
    // On short landscape screens the ground projects adjacent lanes
    // closer than a fingertip. Fan out from the centre by just the shortfall.
    const left=scene.place(lane.a,.12),right=scene.place(lane.b,.12);
    const dx=Math.max(0,49-(right.x-left.x));
    for(const {mark,p} of marks) {
      const {x,y}=scene.place(p,.12);
      const transform="translate("+Math.round(x-22+Math.sign(p.x)*dx)+"px,"+Math.round(y-22)+"px)";
      if(mark.style.transform!==transform) mark.style.transform=transform;
    }
  };
}
export const herdCSS=`
#ui .tr-book .sea-body button.hd-link {background:linear-gradient(102deg,#305532,#406c4e);border-color:#234833}
#ui .tr-book .hd-prize,#ui .tr-book .hd-result {background:linear-gradient(113deg,#153d33,#2c5a42)}
#ui .tr-book .hd-cover strong {display:block}
#ui .herd-field .tr-site b,.hd-tally {display:flex;align-items:center;gap:5px}
.hd-glyph {height:20px;width:20px;flex:none}
.hd-mark .hd-glyph {height:24px;width:24px}
.hd-flower {width:24px;height:24px;flex:none;filter:drop-shadow(0 1px 1px #15251577)}
.hd-tally {color:#c9f19a;gap:1px}
.hd-tally .hd-flower {width:18px;height:18px}
.hd-markers {position:absolute;inset:0;pointer-events:none;z-index:1}
#ui .trail-hud .hd-mark {position:absolute;top:0;left:0;min-height:44px;width:44px;height:44px;
  padding:0;border-radius:50%;color:#fff7dc;border:2px solid #fffbdf;box-shadow:0 3px 7px #12271966;
  font-size:22px;line-height:1;background:#1b473ce8}
#ui .herd-field .hd-mark.bloom {background:#682b48;border-color:#ffd3e5}
#ui .herd-field .hd-mark.flag {background:#81471e;border-color:#ffdf67;color:#ffd654}
#ui .herd-field .tr-top,#ui .herd-field .tr-dock {z-index:2}
.hd-arrows,.hd-photo,.hd-bar {display:grid;gap:7px;grid-template-columns:repeat(3,minmax(0,1fr))}
.hd-bar {display:flex;justify-content:center}
.hd-bar:empty {display:none}
.hd-photo {grid-template-columns:1fr 2fr}
#ui .herd-field .hd-bar button {background:#183c31ed;color:#fff7d7;min-width:101px;border-color:#edcf93}
#ui .herd-field .hd-bar [aria-pressed=true] {color:#11422f;background:#b2e3a3}
#ui .herd-field .hd-steer.jam {background:#403e36ed;color:#e3d9bb;opacity:.93;border-color:#5a4d36}
#ui .herd-field .hd-steer.jam .hd-glyph {opacity:.5}
#ui .herd-field .hd-hint {outline:3px solid #ffda54;outline-offset:1px}
@media(max-width:400px) {
  #ui .herd-field .tr-site {padding:5px 7px;gap:4px}
  #ui .herd-field .tr-site small {letter-spacing:.02em;font-size:10px}
  #ui .herd-field .tr-site b {font-size:14px}
  #ui .herd-field .hd-steer {gap:2px;font-size:13px}
  #ui .herd-field .tr-dock,#ui .herd-field .tr-controls {gap:5px}
}
@media(max-height:520px) and (orientation:landscape),(min-aspect-ratio:16/11) {
  #ui .herd-field .tr-dock {width:min(94%,670px);gap:4px;bottom:calc(7px + var(--sab,0px))}
  #ui .herd-field[data-phase=meadow] .tr-advice {position:absolute;left:0;bottom:4px;font-size:12px;
    padding:5px 8px;max-width:calc(50% - 155px);min-height:35px}
  #ui .herd-field .tr-controls {display:flex;justify-content:center;width:100%;gap:5px}
  #ui .herd-field .hd-photo {width:min(293px,100%)}
  #ui .herd-field .hd-arrows {flex:1;max-width:380px;gap:5px}
  #ui .herd-field .hd-bar {gap:5px}
  #ui .herd-field .hd-bar button {min-width:85px}
  #ui .herd-field .hd-arrows button,#ui .herd-field .hd-bar button {gap:3px;padding-inline:5px;min-height:44px}
}
@media(max-width:545px) and (max-height:520px) and (orientation:landscape) {
  #ui .herd-field[data-phase=meadow] .tr-advice {position:static;max-width:100%}
}
`;
