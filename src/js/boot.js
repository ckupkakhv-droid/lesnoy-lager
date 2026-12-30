import { openingModels } from "./model-library.js";
import { welcome, welcomeNote, defaultQuality, sizeCanvas, softwareRenderer, soilImage } from "./opening.js";

/* Лесной Лагерь — загрузочный скрипт.
 * 1) Держит основную тему оформления (styles/theme.css, id="ll-modern-ui") последней
 *    в <head>: стили, которые игра добавляет во время работы, вставляются перед ней,
 *    поэтому тема всегда имеет приоритет.
 * 2) Показывает понятное сообщение и кнопку «Повторить», если основной скрипт игры
 *    не удалось загрузить (например, пропал интернет).
 */
(function () {
  var theme = document.getElementById('ll-modern-ui');
  if (theme && document.head) {
    var keepThemeLast = function () {
      var node = theme.nextElementSibling;
      while (node) {
        var next = node.nextElementSibling;
        document.head.insertBefore(node, theme);
        node = next;
      }
    };
    try { new MutationObserver(keepThemeLast).observe(document.head, { childList: true }); } catch (e) {}
  }

  window.campBootFailed = function () {
    window.campEntry?.stop();
    window.campEntry?.dismiss();
    var card = document.querySelector('#boot .boot-card');
    if (!card || card.querySelector('[data-retry]')) return;
    var ru = /^(ru|uk|be|kk)/i.test(navigator.language || 'ru');
    var status = document.getElementById('boot-sub');
    if (status) status.textContent = ru ? 'Не удалось открыть игру. Попробуйте ещё раз.' : 'The game could not start. Please try again.';
    var button = document.createElement('button');
    button.type = 'button';
    button.dataset.retry = '';
    button.textContent = ru ? 'Повторить' : 'Retry';
    button.onclick = function () { location.reload(); };
    card.appendChild(button);
  };
})();

// The picker has no dependency on the 3D engine. Only an empty pair
// of save slots can show it immediately. The game still reads both slots,
// migrates and validates the chosen camp before accepting any new hero.
(function() {
  const boot=document.getElementById("boot"),ui=document.getElementById("ui");
  const ru=/^(ru|uk|be|kk)/i.test(navigator.languages?.[0]||navigator.language||"ru");
  const w=(r,e)=>ru?r:e;
  const slot="lesnoy-lager-save";
  let screen=null,ready=false,selection=null,accept=null;
  let pendingFile=false,disarm=null;
  function dismiss() {
    if(screen) screen.remove();
    boot.classList.remove("choosing");
    screen=selection=accept=disarm=null;
    pendingFile=false;
  }
  function show(words,extra) {
    const menu=screen=document.createElement("div");
    menu.className="select";
    menu.dataset.k="select";
    const card=(hero,i)=>`<button type="button" class="hcard" data-hero="${hero}">
      <span class="hc-space"></span><span class="hc-info">
        <span class="hc-name num">${words[i]}</span>
        <span class="hc-bonus">${words[2+i]}</span>
      </span></button>`;
    menu.innerHTML=`<div class="sel-header"><div class="sel-crest" aria-hidden="true"></div>
      <h1>${words[4]}</h1><div class="sel-title" aria-live="polite" aria-atomic="true"></div></div>
      <div class="sel-cards">${card("forester",0)}${card("goblin",1)}</div>
      <button type="button" class="front45-confirm" data-hero-confirm>${words[5]}</button>
      <div class="camp-resume-entry"><button type="button" data-resume-camp>${words[6]}</button>
      <input type="file" accept=".json,application/json" hidden></div>`;
    const choose=menu.querySelector(".front45-confirm");
    const summary=menu.querySelector(".sel-title");
    const route=document.createElement("span");
    route.className="sel-route";
    const russian=document.documentElement.lang==="ru";
    const trips=russian?["15 глав от костра до порта","Тропа следопыта, лайка и дозор"]:
      ["15 chapters from campfire to port","Trails, a hunting dog and night patrol"];
    const cards=[...menu.querySelectorAll(".hcard")];
    const upload=menu.querySelector("input");
    const open=menu.querySelector("[data-resume-camp]");
    let active=0;
    function preview(i) {
      active=i;
      route.textContent=trips[i];
      summary.replaceChildren(document.createTextNode(extra(cards[i].dataset.hero)),route);
      choose.setAttribute("aria-label",words[7]+" · "+words[i]);
      for(const [j,item] of cards.entries()) {
        item.classList.toggle("picked",i===j);
        item.setAttribute("aria-label",words[j]+" · "+words[2+j]+" · "+trips[j]);
        item.setAttribute("aria-pressed",String(i===j));
      }
    }
    for(const [i,button] of cards.entries()) {
      button.addEventListener("click",()=>preview(i));
      button.addEventListener("keydown",e=>{
        if(e.key!=="ArrowRight" && e.key!=="ArrowLeft") return;
        e.preventDefault();preview(1-i);cards[1-i].focus();
      });
    }
    // Only suggest a hero. A link cannot start, replace or save a camp.
    preview(new URLSearchParams(location.search).get("hero")==="goblin"?1:0);
    choose.addEventListener("click",()=>{
      if(selection || pendingFile || screen!==menu) return;
      selection=cards[active].dataset.hero;
      menu.remove();boot.classList.remove("choosing");
      if(accept) accept(selection);
      else {
        welcomeNote(boot,welcome,ru?"ru":"en");
        // Paint the letter before asking the browser for the GPU. The
        // engine can still finish first, especially on repeat visits.
        requestAnimationFrame(()=>requestAnimationFrame(prepare));
      }
    });
    const pick=()=>upload.click();
    const queue=()=>{
      if(!upload.files?.length) return;
      // Keep the File on the actual input. Only the normal backup
      // reader may parse it and only the normal dialog may confirm it.
      pendingFile=true;
      choose.disabled=open.disabled=true;
      open.textContent=w("Загружаем игру…","Loading the game…");
    };
    open.addEventListener("click",pick);
    upload.addEventListener("change",queue);
    disarm=()=>{
      open.removeEventListener("click",pick);
      upload.removeEventListener("change",queue);
      choose.disabled=open.disabled=false;
      open.textContent=words[6];
    };
    ui.appendChild(menu);
    boot.classList.add("choosing");
  }
  // Link preloads for fetch can download the whole model pack twice
  // in WebKit. Give the engine ownership of the initial response once.
  // Abort handlers also cover the body if the transfer stalls mid-stream.
  const early=new Map();
  function start(url) {
    const controller=new AbortController();
    const response=fetch(url,{signal:controller.signal,priority:"low"}).catch(()=>null);
    early.set(url,{controller,response});
  }
  let prepared=null,soil=null;
  function preventLoss(e) { e.preventDefault(); }
  function prepare() {
    if(ready || !selection || document.hidden) return;
    const canvas=document.getElementById("c");
    try {
      const quality=defaultQuality();
      sizeCanvas(canvas,quality);
      // r170 requests an alpha-capable drawing buffer even for opaque
      // scenes. Reuse this exact canvas and context in the renderer.
      const gl=canvas.getContext("webgl2",{alpha:true,depth:true,stencil:false,
        antialias:quality!=="low",powerPreference:"high-performance"});
      if(!gl) return;
      prepared={canvas,gl,quality};
      canvas.addEventListener("webglcontextlost",preventLoss);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.flush();
      if(quality==="lite" || softwareRenderer(gl)) soil=soilImage();
    } catch { /* The normal startup handles GPU errors and retries. */ }
  }
  function acquire(quality) {
    if(!prepared) return;
    const old=prepared,{canvas,gl}=old;
    prepared=null;
    canvas.removeEventListener("webglcontextlost",preventLoss);
    if(old.quality===quality && !gl.isContextLost()) return canvas;
    // Another tab may have saved a different quality while we loaded.
    // Context attributes (especially antialiasing) are immutable.
    const fresh=canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    soil=null;
    return fresh;
  }
  window.campEntry={
    canvas:acquire,
    takeSoil() {const image=soil;soil=null;return image;},
    dismiss,
    take(url,signal) {
      const entry=early.get(url);
      if(!entry) return null;
      early.delete(url);
      signal?.addEventListener("abort",()=>entry.controller.abort(),{once:true});
      return entry.response.then(r=>r??fetch(url,{signal}));
    },
    stop() {
      acquire(null);
      early.forEach(x=>x.controller.abort());
      early.clear();
    },
    attach({empty,words,extra,resume,confirm}) {
      if(ready) return;
      ready=true;
      if(!empty) dismiss();
      if(selection) {confirm(selection);dismiss();return;}
      if(!screen) show(words,extra);
      accept=hero=>{dismiss();confirm(hero);};
      disarm();disarm=null;
      resume(screen);
      if(pendingFile) {
        pendingFile=false;
        screen.querySelector("input").dispatchEvent(new Event("change"));
      }
    }
  };
  for(const path of [...openingModels,"assets/world/country-v1.bin","assets/world/sky-r170.bin"]) start(path);
  try {
    if(!boot || !ui || localStorage.getItem(slot)!==null || localStorage.getItem(slot+".bak")!==null) return;
    document.documentElement.lang=ru?"ru":"en";
    document.getElementById("boot-title").textContent=w("Лесной Лагерь","Forest Camp");
    document.getElementById("boot-sub").textContent=w("Лагерь просыпается…","The camp is waking up…");
    show([w("Лесник","Forester"),w("Гоблин","Goblin"),w("+20% по деревьям","+20% vs trees"),
      w("+20% по зверям","+20% vs animals"),w("Выбери героя","Pick your hero"),w("Выбрать","Choose"),
      w("Открыть сохранённый лагерь","Open a saved camp"),w("Выбрать героя","Choose hero")],
      h=>h==="goblin"?w("Шанс двойной добычи · 15%","15% chance of double loot"):
        w("+1 бревно за 10 деревьев","+1 log every 10 trees"));
  } catch {
    // Storage may be unavailable. The regular reader explains recovery.
    dismiss();
  }
})();
