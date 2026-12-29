// Optional help at the crane. Missing the mark costs neither wood nor
// money. Reduced motion uses a stationary three-bay matching puzzle.
const middle=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
export function signalAt(elapsed) {
  return .5-.468*Math.cos(Math.max(0,elapsed)*2.22);
}
export function signalTarget(g) {
  const p=g.port160;
  return [.33,.5,.67][(p.done+Math.floor(p.order.loaded/48)+p.order.qty)%3];
}
export function markSignal(g,order,center,mark) {
  const p=g.port160,s=g.expedition;
  if(!s?.started || s.shift>0 || !p.open || !order || p.order!==order || order.state!=="loading" ||
     !Number.isFinite(mark) || !Number.isFinite(center) || Math.abs(mark-center)>.132) return false;
  s.shift=15;
  return true;
}

export function makeSignal(g,ops,here) {
  const {w}=ops;
  const panel=document.createElement("section");
  panel.className="sea-signal";
  panel.hidden=true;
  const quiet=matchMedia("(prefers-reduced-motion: reduce)");
  // All taps are native buttons. The signal is aligned to the last
  // painted pointer at input time, never to the next simulation frame.
  panel.innerHTML='<header><strong></strong><button type="button" class="signal-close">×</button></header>'+
    '<div class="signal-zone"><i></i><b></b></div><div class="signal-options"></div><small role="status"></small>';
  const [head,zone,choices,status]=panel.children;
  const close=head.lastElementChild;
  close.setAttribute("aria-label",w("Оставить погрузку бригаде","Leave loading to the crew"));
  ops.root.append(panel);
  let order=null,elapsed=0,center=0,mark=0,calm=false,retry=0;
  function end() {
    order=null;
    panel.hidden=true;
  }
  function valid() {
    return here() && order===g.port160.order && order?.state==="loading" && !g.expedition.shift;
  }
  function press(value) {
    if(!valid()) return end();
    if(retry>0) return;
    if(markSignal(g,order,center,value)) {
      ops.sound("merchant_bell");
      ops.helped();
      ops.commit();
      end();
    } else {
      ops.sound("ui_click");
      retry=.62;
      status.textContent=w("Мимо. Груз цел, попробуйте ещё.","Missed. Cargo is safe. Try again.");
      panel.classList.add("off");
    }
  }
  function tick(dt,blocked=false) {
    if(!valid() || blocked) return end();
    if(quiet.matches!==calm) return start();
    if(retry>0) {
      retry-=dt;
      if(retry<=0) {
        panel.classList.remove("off");
        status.textContent=w("Верный сигнал ускорит смену на 15 с","A good signal speeds loading for 15 s");
      }
    }
    if(!calm) {
      elapsed+=dt;
      mark=signalAt(elapsed);
      zone.lastElementChild.style.left=(100*mark).toFixed(2)+"%";
    }
  }
  function start() {
    order=g.port160.order;
    if(!valid()) return end();
    elapsed=mark=retry=0;
    calm=quiet.matches;
    center=signalTarget(g);
    panel.classList.remove("off");
    head.firstElementChild.textContent=calm?w("Выберите отмеченный трюм","Choose the marked hold"):w("Стрелка в рамке? Жмите!","Signal inside the bracket");
    status.textContent=w("Верный сигнал ускорит смену на 15 с","A good signal speeds loading for 15 s");
    choices.replaceChildren();
    panel.classList.toggle("calm",calm);
    zone.lastElementChild.hidden=calm;
    const target=middle(center*100,15,85);
    zone.firstElementChild.style.left=(calm?(target<43?16.67:target>57?83.33:50):target)+"%";
    const labels=calm?["I","II","III"]:[w("Сигнал","Signal")];
    labels.forEach((name,i)=>{
      const b=document.createElement("button");
      b.type="button";b.textContent=name;
      b.onclick=()=>press(calm?[.33,.5,.67][i]:mark);
      choices.append(b);
    });
    panel.hidden=false;
    tick(0);
    choices.firstElementChild.focus({preventScroll:true});
  }
  close.onclick=end;
  window.addEventListener("keydown",ev=>{
    if(!order || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if(ev.code==="Escape") {
      ev.preventDefault();ev.stopImmediatePropagation();end();
    } else if(!calm && ev.code==="Space" && ev.target!==close) {
      ev.preventDefault();ev.stopImmediatePropagation();
      if(!ev.repeat) press(mark);
    }
  },true);
  return {start,tick,get active(){return !!order;}};
}
