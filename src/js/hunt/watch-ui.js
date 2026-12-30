import {imprint} from "./art.js";
import {lantern} from "./watch-state.js";
import {atLamp,spacing} from "./watch.js";

const speech={
  species:["Другой зверь. Сравни отпечатки.","Another animal. Match the tracks."],
  leaves:["Листья внутри. Старый след.","Full of leaves. An old track."],
  away:["Зверь шёл к нам. Ищи обратное направление.","Coming towards you. Find the other direction."],
  here:["Вот свежий след","A fresh print here"],
  turn:["Поверни отмеченный фонарь","Turn the marked lamp"],
  broken:["Свет не дошёл до берега","The light hasn’t reached the bank"]
};
const labels=(w,i)=>[w("Слева","Left"),w("Прямо","Ahead"),w("Справа","Right")][i+1];
const cardinal=(w,n)=>[w("вверх","up"),w("вправо","right"),w("вниз","down"),w("влево","left")][n];
export function watchKey(r,code) {
  const n=/^Digit[1-9]$/.test(code)?Number(code.at(-1))-1:-1;
  if(code==="Escape") return "exit";
  if(code==="KeyH") return "help";
  if(r.phase==="listen") {
    if(n>=0 && n<3) return "beam"+n;
    return ({KeyA:"left",KeyD:"right",ArrowLeft:"left",ArrowRight:"right",KeyR:"hear",Space:"follow"})[code];
  }
  if(r.phase==="lanterns") return n>=0?"lamp"+n:code==="KeyR"?"undo":code==="Space"?"cross":null;
  if(r.phase==="safe" && code==="Space") return "keep";
}
export function nightHUD(panel,scene,w,lex,btn,text) {
  const find=name=>panel.querySelector(name);
  const help=find(".tr-help"),b=help.querySelector("b");
  const header=find(".tr-site b"),tips=find(".tr-tips");
  const caption=find(".tr-advice"),dock=find(".tr-controls");
  const ground=document.createElement("div");
  ground.className="nw-guide";panel.appendChild(ground);
  const reveal=(item,on)=>{if(item.hidden===on) item.hidden=!on;};
  const controls=[];
  let previous="",count=-1,lastWidth=0,message="",lit=-1,cell=-1,stamp=-1;
  const messageFor=r=>{
    if(r.phase==="listen") {
      const p=r.bank.sites[r.lamp+1];
      const track=r.a.found?p.old?w("В листве","Leaf-filled"):p.back?w("К нам","Towards us"):
        r.a.found>1?w("От нас","Away"):w("Свежий","Fresh"):lex.animal(p.kind);
      return labels(w,r.lamp)+" · "+track;
    }
    if(r.phase==="advance") return w("След ведёт к воде","Tracks lead to the water");
    if(r.phase==="lanterns") return r.chain.open?w("Путь до берега готов","A clear path to the bank"):
      r.def.n===0?w("Нажми на средний фонарь","Tap the middle lamp"):
      w("Соедини огни сверху вниз","Link the lights, top to bottom");
    if(r.phase==="cross") return w("Зверь переходит реку","Crossing the river");
    if(r.phase==="safe") return w("На этом берегу тихо","Safe on this bank");
    return "";
  };
  function prepare(r) {
    previous=r.phase;count=r.a.found;
    panel.dataset.phase=r.phase;
    panel.classList.toggle("tr-calm",r.calm);
    ground.style.removeProperty("--nw-edge");
    controls.length=0;ground.replaceChildren();dock.replaceChildren();
    lastWidth=0;lit=cell=stamp=-1;
    const bridge=r.phase==="lanterns",seek=r.phase==="listen";
    reveal(help,bridge||seek);
    help.disabled=false;text(b,"?");
    text(header,lex.animal(r.def.kind)+(seek?" · "+(r.a.found+1)+"/"+r.def.stops:""));
    caption.innerHTML=(seek?imprint(r.def.kind):"")+"<span></span>";
    if(seek) {
      dock.innerHTML=`<div class="nw-directions">${[-1,0,1].map(i=>btn("beam"+(i+1),
        labels(w,i),"nw-aim")).join("")}</div>
        <div class="tr-two">${btn("hear",w("Слушать","Listen"),"nw-listen")}
        ${btn("follow",w("Идти по следу","Follow track"),"tr-action")}</div>`;
      for(const button of dock.querySelectorAll(".nw-aim")) controls.push(button);
      message=r.a.found===0?w("Где такой же след?","Find this print"):r.a.found===1?
        w("Ищи след без листьев","Look for a track without leaves"):
        w("Свежий след от нас","Fresh track going away");
      const nodes=r.bank.sites.map(p=>btn("beam"+(p.i+1),'<i></i>',"nw-touch",'tabindex="-1" aria-hidden="true"'));
      ground.innerHTML=nodes.join("");
      for(let i=0;i<3;i++) {
        const touch=ground.children[i];
        const p=r.bank.sites[i];
        touch.dataset.side=p.i;
        touch.innerHTML=imprint(p.kind,p.old,p.back)+(p.old?w("<small>Листья</small>","<small>Leaves</small>"):p.back?"<small>↓</small>":"");
      }
    } else if(bridge) {
      dock.innerHTML=`<div class="tr-two">${btn("undo",w("Сбросить","Reset"),"nw-undo")}
        ${btn("cross",w("Провести","Guide across"),"tr-action")}</div>`;
      for(let i=0;i<9;i++) {
        const mask=r.def.pieces[i],p=atLamp(i);
        if(!mask) continue;
        const fixed=!!(r.def.fixed & 1<<i);
        const element=document.createElement(fixed?"span":"button");
        element.className="nw-tile";
        if(!fixed) {element.type="button";element.dataset.field="lamp"+i;}
        ground.append(element);
        controls.push({element,i,p,fixed});
      }
    } else if(r.phase==="safe") {
      dock.innerHTML=btn("keep",w("Снять на память","Take a photo"),"tr-action");
    }
  }
  function place(item,p,y) {
    const pos=scene.place(p,y);
    item.style.transform="translate3d("+Math.round(pos.x)+"px,"+Math.round(pos.y)+"px,0) translate(-50%,-50%)";
  }
  function paint(r) {
    if(previous!==r.phase || count!==r.a.found) prepare(r);
    const seek=r.phase==="listen",board=r.phase==="lanterns";
    const tip=r.tipTime>0 && speech[r.tip]?w(...speech[r.tip]):"";
    reveal(tips,!!tip);text(tips,tip);
    if(seek) {
      const swing=r.ring>0;
      const pulse=r.calm?false:swing;
      const side=r.bank.right;
      text(caption.querySelector("span"),message+" · "+messageFor(r));
      const cue=controls[side+1];
      for(let i=0;i<3;i++) {
        const active=i===r.lamp+1;
        const touch=ground.children[i];
        place(touch,r.bank.sites[i],.73);
        if(active!==(touch.dataset.active==="1")) {
          touch.dataset.active=active?"1":"0";
          controls[i].setAttribute("aria-pressed",String(active));
          touch.classList.toggle("lit",active);
        }
        touch.classList.toggle("hint",r.reveal===i+1);
        controls[i].classList.toggle("calling",pulse && controls[i]===cue);
      }
      if(cell!==r.lamp+1||lit!==Number(swing)) {
        cell=r.lamp+1;lit=Number(swing);
        const listen=dock.querySelector(".nw-listen");
        listen.dataset.call=swing?String(side+1):"";
        text(listen,swing?labels(w,side):w("Слушать","Listen"));
        listen.setAttribute("aria-label",w("Слушать зов","Listen for the call")+(swing?" · "+labels(w,side):""));
        const f=dock.querySelector('[data-field="follow"]');
        f.setAttribute("aria-label",w("Идти по следу","Follow track")+" · "+messageFor(r));
      }
      return;
    }
    if(board) {
      const span=Math.abs(scene.place({x:spacing*.5,z:-7.58},.08).x-scene.place({x:-spacing*.5,z:-7.58},.08).x);
      const size=Math.round(span*.845);
      if(lastWidth!==size) {
        lastWidth=size;
        ground.style.setProperty("--nw-edge",size+"px");
      }
      const update=stamp!==r.phaseNonce || cell!==r.reveal;
      for(const {element,i,p,fixed} of controls) {
        place(element,p,.095);
        if(!update) continue;
        const mask=lantern(r.def,i,r.a.bits);
        const beam=!!(r.chain.lit&1<<i);
        const help=r.reveal===i+2;
        element.classList.toggle("hint",help);
        if(!fixed) {
          const direction=[0,1,2,3].filter(k=>mask&1<<k).map(k=>cardinal(w,k)).join(", ");
          element.setAttribute("aria-label",w("Фонарь ","Lamp ")+(i+1)+" · "+direction+
            (beam?w(" · горит"," · lit"):"")+(help?w(" · поверни"," · turn"):""));
        }
      }
      if(update) {
        cell=r.reveal;stamp=r.phaseNonce;
        const start=dock.querySelector('[data-field="cross"]');
        start.disabled=!r.chain.open;
        help.disabled=r.chain.open;
        dock.querySelector('[data-field="undo"]').disabled=r.a.bits===r.def.initial;
      }
    }
    text(caption.querySelector("span"),messageFor(r));
  }
  return paint;
}

export const nightCSS=`
#ui .tr-book .sea-body button.nw-link {color:#ffefc8;background:linear-gradient(110deg,#1b3853,#225b62);
  border:1px solid #164559;display:flex;gap:10px;padding:8px 13px;text-align:left;font-size:16px}
.nw-link small {color:#cdeddf;display:block;margin-top:3px;font-size:13px}
.nw-link span {flex:1;min-width:0}
.nw-beacon {width:37px;height:43px;flex:none}
.nw-banner {border-radius:13px;overflow:hidden;background:#132e41;color:#fbefc6}
.nw-scene {width:100%;height:clamp(88px,17vh,152px);object-fit:cover;display:block}
.nw-banner>div {display:flex;align-items:center;padding:4px 12px;gap:7px}
.nw-banner .nw-beacon {height:33px;width:26px}
.nw-banner span {margin-left:auto;font-weight:800;font-size:13px}
.nw-prize,.nw-prize>span {display:flex;gap:4px;align-items:center}
.nw-prize {margin:5px 0 10px;justify-content:center;gap:11px;font-size:14px;flex-wrap:wrap}
.nw-prize .tr-icon {width:21px;height:21px}
#ui .tr-book .nw-bonus {background:#203f51;color:#f9d48d}
#ui .tr-book .nw-bonus p {color:#f1e5c8}
#ui .tr-book .nw-result {background:linear-gradient(120deg,#1e3c58,#175154);border-radius:14px;padding:10px 6px}
#ui .tr-book .nw-result small,#ui .tr-book .nw-result .tr-fee {color:#ffe2a5}
#ui .tr-book .nw-result strong {color:#fff9e9}
.nw-guide {position:absolute;z-index:2;inset:0;pointer-events:none}
#ui .nw-guide button.nw-touch,#ui .nw-guide .nw-tile {position:absolute;left:0;top:0;margin:0;
  padding:0;width:var(--nw-edge,58px);height:var(--nw-edge,58px);background:none;color:#fadd85;
  min-height:0;border:0;box-shadow:none;border-radius:12px;display:grid;place-items:center}
#ui .nw-guide button.nw-touch {border:1px solid #cbe0e153;color:#e5f6f3;background:#11304675;
  height:46px;min-height:40px;width:50px}
#ui .nw-guide button.nw-touch:not(.lit) .tr-paw,#ui .nw-guide button.nw-touch:not(.lit) small {display:none}
#ui .nw-guide button.nw-touch:not(.lit):before {content:"✦";font-size:19px;color:#f7e7ad}
#ui .nw-guide button.nw-touch.lit {background:#ffe7a3;color:#442f21;box-shadow:0 0 18px #f9c66e88}
#ui .nw-guide .nw-touch small {font-size:11px;color:#573412;margin-top:-5px}
#ui .nw-guide .nw-touch.hint,#ui .nw-guide .nw-tile.hint {box-shadow:0 0 0 3px #fdd35d,0 0 16px #ffc76f}
#ui .nw-guide button.nw-tile:hover {background:#ffd99819}
#ui .nw-guide button.nw-tile:active {background:#ffdc772e}
#ui .nw-guide button.nw-tile:focus-visible {outline:3px solid #fee783;outline-offset:1px}
#ui .trail-hud.nw-field {--toast:#0e2135eb;--drop:0 3px 10px #0004}
#ui .nw-field .tr-site,#ui .nw-field .tr-back,#ui .nw-field .tr-help {background:var(--toast)}
#ui .nw-field .tr-top {max-width:460px}
#ui .nw-field .tr-dock {max-width:400px}
#ui .nw-field .tr-tips {top:calc(71px + var(--sat,0px));max-width:min(88vw,350px)}
.nw-directions {display:grid;gap:7px;grid-template-columns:repeat(3,minmax(0,1fr))}
#ui .trail-hud .nw-aim {background:#203d4d;color:#e1eae6;min-height:44px;padding-inline:4px}
#ui .nw-field .nw-aim:before,#ui .nw-field .nw-listen:not([data-call=""]):before {
  content:"";display:inline-block;vertical-align:-1px;width:13px;height:14px;
  margin-right:4px;background:currentColor;clip-path:polygon(0 45%,50% 0,100% 45%,88% 56%,58% 31%,58% 100%,42% 100%,42% 31%,12% 56%)}
#ui .nw-field .nw-aim[data-field="beam0"]:before,#ui .nw-field .nw-listen[data-call="0"]:before {transform:rotate(-42deg)}
#ui .nw-field .nw-aim[data-field="beam2"]:before,#ui .nw-field .nw-listen[data-call="2"]:before {transform:rotate(42deg)}
#ui .trail-hud .nw-aim[aria-pressed=true] {background:#f2cc83;color:#352614}
#ui .trail-hud .nw-aim.calling {outline:2px solid #83e0d4;outline-offset:1px}
#ui .nw-field button.tr-action:disabled {opacity:1;background:#1e3947;color:#a3b6b6;filter:none}
#ui .nw-field .tr-advice {font-size:14px}
@media (max-width:355px) {
  .nw-banner b,.nw-banner span {font-size:12px}
  .nw-prize {gap:6px;font-size:12px}
  #ui .nw-field .tr-advice {font-size:12px}
}
@media (max-height:520px) and (orientation:landscape) {
  #ui .nw-field .tr-tips {top:calc(60px + var(--sat,0px));right:8px;max-width:22vw}
  #ui .nw-field .tr-dock {max-width:none;width:min(94%,672px)}
  #ui .nw-field .tr-advice {font-size:12px;max-width:100%;margin:0}
  #ui .nw-field[data-phase=listen] .tr-controls {grid-template-columns:1fr 1fr;gap:7px}
  #ui .nw-field[data-phase=listen] .tr-controls button {font-size:12px;padding:4px 3px;min-height:42px}
  #ui .nw-field .tr-two {width:min(100%,400px);margin:auto;gap:6px}
  #ui .nw-field[data-phase=lanterns] .tr-dock {width:clamp(115px,23vw,185px);left:auto;right:calc(9px + var(--sar,0px));bottom:20px;gap:10px}
  #ui .nw-field[data-phase=lanterns] .tr-two {display:flex;flex-direction:column-reverse}
  #ui .nw-field[data-phase=lanterns] .tr-two button {width:100%;min-height:41px}
  #ui .nw-field[data-phase=lanterns] .tr-top {max-width:none}
  #ui .nw-field[data-phase=lanterns] .tr-site {position:absolute;top:61px;left:0;max-width:23vw;gap:0;flex-wrap:wrap}
  #ui .nw-field[data-phase=lanterns] .tr-site>div {width:100%;text-align:center;display:block}
  #ui .nw-field[data-phase=lanterns] .tr-site small {display:none}
  #ui .nw-field[data-phase=lanterns] .tr-site b {font-size:12px}
  #ui .nw-field[data-phase=lanterns] .tr-tips {left:7px;top:calc(164px + var(--sat,0px));margin:0}
}
`;
