import {cameraHint} from "./patrol.js";
import {imprint,icon} from "./art.js";

export function siteName(p,w) {
  return [w("Пень","Stump"),w("Камыш","Reeds"),w("Камни","Rocks")][p.place];
}

export function evidence(p,w,lex) {
  const age=p.old?w("Старый","Old"):p.back?w("К нам","Back"):w("Свежий","Fresh");
  return `<small>${lex.animal(p.kind)}</small><b>${age}</b>`;
}
export function cameraPrompt(r,w,lex) {
  if(r.phase==="survey") return w("Осмотри три места в любом порядке","Inspect all three sites in any order");
  if(r.phase==="choose") return w("Где свежий след ведёт от тебя?","Which fresh trail leads away?");
  if(r.phase==="post") return w("Займи укрытие и включи камеру","Retreat to cover and turn on the camera");
  if(r.phase==="framing") return lex.hint(cameraHint(r));
  return "";
}

export function cameraActions(r,w,lex,btn) {
  if(r.phase==="post") return btn("lens",icon("look")+w("Включить камеру","Use camera"),"tr-action");
  if(r.phase==="framing") {
    const nav=(id,s,label,off)=>btn(id,s,"tr-dial",`aria-label="${label}" ${off?"disabled":""}`);
    return `<div class="tr-frame-tools">
      ${nav("left","←",w("Влево","Left"),r.pan===-2)}
      ${nav("right","→",w("Вправо","Right"),r.pan===2)}
      ${btn("photo",icon("look")+" ×"+r.zoom,"tr-action",`aria-label="${w("Снимок","Photo")}"`)}
      ${nav("farther","−",w("Отдалить","Zoom out"),r.zoom===1)}
      ${nav("closer","+",w("Приблизить","Zoom in"),r.zoom===3)}
    </div>`;
  }
  if(r.phase!=="survey"&&r.phase!=="choose") return "";
  const buttons=r.sites.map(p=>{
    const seen=r.a.mask & 1<<p.side;
    const mark=seen?imprint(p.kind,p.old,p.back):"?";
    return btn("check"+p.side,`<i>${mark}</i><span>${seen?evidence(p,w,lex):siteName(p,w)}</span>`,
      "tr-clue",seen&&r.phase==="survey"?"disabled":"");
  });
  return `<div class="tr-three">${buttons.join("")}</div>`;
}
