import {icon,imprint} from "./art.js";
const keys={Escape:"exit",Digit1:"trace0",Digit2:"trace1",Digit3:"trace2",
  KeyF:"plume",KeyH:"help",Space:"look",KeyE:"hunt"};
export const flightKey=key=>keys[key];
const feather=`<svg class="rf-feather" viewBox="0 0 40 40" aria-hidden="true" stroke="#72451b" stroke-width="1.8" stroke-linejoin="round">
  <path fill="#ffcc4a" d="M10 30C9 18 17 7 35 4Q35 12 30 18L22 21L28 21Q23 30 10 30Z"/>
  <path fill="#fff8b6" d="M10 30Q11 12 35 4L17 21Z" stroke="none"/>
  <path d="M4 36Q14 22 30 10" fill="none" stroke-linecap="round"/></svg>`;
export function flightHUD(panel,scene,w,lex,button,text) {
  const pick=q=>panel.querySelector(q);
  const dock=pick(".tr-controls"),header=pick(".tr-site b"),help=pick(".tr-help"),
    advice=pick(".tr-advice"),guides=pick(".tr-guides");
  const messages={
    old:w("Вода размыла след. Ищи чёткий.","Rain blurred this print. Look for a sharp one."),
    back:w("След ведёт назад. Нужен след от нас.","That trail doubles back. Follow prints leading away."),
    wrong:w("Другой зверь. Сравни отпечатки.","Another animal. Match the prints."),
    plume:w("Золотое перо найдено!","Golden feather collected!")
  };
  const prompts={
    kind:w("Лети к такому же следу","Fly to the matching print"),
    age:w("Ищи чёткий отпечаток","Find a clear print"),
    back:w("След должен вести от нас","Follow the trail leading away"),
    mixed:w("Ищи чёткий след от нас","Find a clear print leading away")
  };
  let nonce=-1,notice=false,pins=[],choices=[],plume=null;
  function layout(r) {
    const {clue:c,a,def:d}=r;
    panel.dataset.phase=r.phase;
    help.hidden=r.phase!=="soar";help.disabled=a.revealed;
    text(help.querySelector("b"),a.revealed?"✓":"?");
    header.innerHTML=lex.animal(d.kind)+" · "+a.signs+"/"+d.count+(a.plume?" "+feather:"");
    guides.replaceChildren();pins=[];choices=[];plume=null;
    if(r.phase==="quarry") {
      text(advice,r.peaceful?w("Зверь найден. Подойди с камерой.","Found it. Approach with your camera."):
        r.borrowed?w("Егерь может одолжить ружьё.","The warden can lend you a rifle."):
        w("Зверь найден. Что возьмёшь?","Quarry found. Choose your gear."));
      dock.innerHTML=`<div class="rf-gear">${button("look",icon("look")+w("Камера","Camera"),"tr-action")}
        ${r.peaceful?"":button("hunt",icon("hunt")+w("Ружьё","Rifle"))}</div>`;
      return;
    }
    if(r.phase==="swoop") {
      text(advice,a.signs===d.count?w("Тропа ведёт к укрытию","The trail leads to a hide"):
        w("Свежий след. Летим дальше!","Fresh prints. Onward!"));
      dock.replaceChildren();return;
    }
    const cue=notice?messages[r.tip]:a.revealed?
      w("Верный след · ","Correct print · ")+(c.right+1):prompts[c.rule];
    advice.innerHTML=(c.rule==="kind"?imprint(d.kind):"")+"<span>"+cue+"</span>";
    function tag(el,point) {
      const mark=document.createElement("button");
      mark.type="button";mark.className="rf-pin";
      mark.tabIndex=-1;mark.setAttribute("aria-hidden","true");
      mark.dataset.field=el.dataset.field;
      mark.innerHTML=el.querySelector("svg").outerHTML;
      if(el.classList.contains("hint")) mark.classList.add("hint");
      guides.appendChild(mark);pins.push({mark,point,x:0,y:0});
    }
    const marks=c.signs.map(p=>{
      const label=c.rule==="kind"?lex.animal(p.kind):c.rule==="age"?(p.old?w("Размыт","Faint"):w("Чёткий","Sharp")):
        c.rule==="back"?(p.back?w("К нам","Nearer"):w("От нас","Away")):p.old?w("Старый","Old"):p.back?w("К нам","Nearer"):w("От нас","Away");
      const style=a.revealed && p.correct?" hint":notice && r.tip!=="plume" && r.wrong===p.side?" miss":"";
      return button("trace"+p.side,imprint(p.kind,p.old,p.back)+"<span>"+label+"</span>","rf-clue"+style);
    });
    const bonus=c.plume&&!a.plume?button("plume",feather,"rf-plume",'aria-label="'+w("Взять золотое перо","Collect golden feather")+'"'):"";
    dock.innerHTML=`<div class="rf-row">${marks.join("")}${bonus}</div>`;
    choices=[...dock.querySelectorAll(".rf-clue")];
    choices.forEach((el,j)=>tag(el,c.signs[j]));
    if(bonus) {
      plume=dock.querySelector(".rf-plume");tag(plume,c.plume);
    }
  }
  const screen={};
  return r=>{
    const msg=r.tipTime>0;
    if(r.phaseNonce!==nonce) {
      nonce=r.phaseNonce;notice=msg;
      layout(r);
    } else if(notice && !msg && r.phase==="soar") {
      // Keep the same touch targets under the finger when a hint fades.
      notice=false;
      text(advice.querySelector("span"),r.a.revealed?
        w("Верный след · ","Correct print · ")+(r.clue.right+1):prompts[r.clue.rule]);
      for(const el of choices) el.classList.remove("miss");
    }
    if(r.phase!=="soar") return;
    const wide=window.innerHeight<=520 && window.innerWidth>window.innerHeight;
    const w=window.innerWidth,h=window.innerHeight;
    for(let i=0;i<pins.length;i++) {
      const pin=pins[i],{mark,point}=pin;
      const pos=scene.place(point,.19,screen);
      const x=Math.round(pos.x),y=Math.round(pos.y);
      let hide=y<90||y>h-(wide?108:158)||x<25||x>w-25;
      // On small screens keep prints first, with every action duplicated in the dock.
      for(let j=0;j<i && !hide;j++) {
        const prev=pins[j];
        if(!prev.mark.hidden && Math.abs(x-prev.x)<50 && Math.abs(y-prev.y)<50) hide=true;
      }
      if(mark.hidden!==hide) mark.hidden=hide;
      if(!hide && (pin.x!==x || pin.y!==y)) {
        mark.style.transform="translate3d("+x+"px,"+y+"px,0)";
        pin.x=x;pin.y=y;
      }
      mark.classList.toggle("picked",point===r.bird.goal);
    }
    for(let i=0;i<3;i++) choices[i].classList.toggle("picked",r.bird.goal===r.clue.signs[i]);
    if(plume) plume.classList.toggle("picked",r.bird.goal===r.clue.plume);
  };
}
export const flightRules=`
#ui .tr-book .sea-body button.rf-link,#ui .tr-book .rf-result{background:linear-gradient(122deg,#263249,#3f617a)}
#ui .tr-book .rf-link>.tr-icon{width:45px;height:45px}
.tr-book .rf-cover>div{display:flex;align-items:flex-end;justify-content:space-between;
  gap:3px;padding:16px 10px 12px 12px;background:linear-gradient(0deg,#101f30f2,#11213184 55%,transparent)}
.tr-book .rf-cover section{line-height:1.14}
.tr-book .rf-cover section small,.tr-book .rf-cover section strong{display:block}
.tr-book .rf-cover section small{margin-bottom:4px}
.tr-book .rf-cover div>svg{width:clamp(60px,20vw,86px);height:auto;flex-shrink:0;filter:drop-shadow(1px 3px 2px #10183080)}
.tr-book .rf-awards p{font-size:14px}
.bird-field .tr-site b{display:flex;align-items:center;gap:3px;white-space:nowrap}
.bird-field .rf-feather{width:29px;height:29px;flex:none}
.bird-field .tr-site .rf-feather{width:19px;height:19px}
#ui .bird-field .tr-guides{display:block}
.bird-field .rf-row,.bird-field .rf-gear{display:flex;gap:6px;justify-content:center}
#ui .bird-field .rf-row button,#ui .bird-field .rf-gear button{flex:1 1 0;max-width:207px;padding:6px 3px}
#ui .bird-field .rf-row .rf-clue{flex-direction:column;font-size:14px;gap:4px}
#ui .bird-field .rf-row .rf-plume{flex:none;width:48px;background:#8a582a;border-color:#ffcf67}
#ui .bird-field .rf-pin{position:absolute;left:-23px;top:-41px;width:46px;height:46px;min-height:46px;
  border-radius:24px;background:#fdf3d5e8;color:#452c1e;padding:5px;border:1px solid #fff8d8;box-shadow:0 2px 4px #14284175}
#ui .bird-field .rf-pin svg{width:28px;height:28px}
#ui .bird-field .hint{box-shadow:0 0 0 3px #ffdf71,0 2px 11px #6b421e}
#ui .bird-field .miss{background:#f3b184;color:#55251f}
#ui .bird-field .picked{color:#fff6cd;background:#325e56;border-color:#fbe493}
#ui .bird-field .rf-pin[data-field=plume]{background:#60482fc2;border-color:#ffdd78}
@media(max-width:365px) {
  #ui .bird-field .rf-row .rf-clue{font-size:12px}
  #ui .bird-field .tr-site b{font-size:13px}
  #ui .bird-field .tr-site small{font-size:9px;letter-spacing:0}
}
@media(max-height:520px) and (orientation:landscape) {
  #ui .bird-field .rf-row .rf-clue{flex-direction:row;font-size:13px;gap:2px;padding:2px}
  #ui .bird-field .rf-row button .tr-paw{width:23px;height:23px}
  #ui .bird-field .rf-row .rf-plume{width:43px}
  #ui .bird-field .tr-dock{width:min(82vw,480px)}
}
`;
