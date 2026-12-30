// Load the distant scenery once. A failed background request must never
// interrupt a player who is still at camp. Only the visible district waits.
export function sceneLoader(load,timeout=24000) {
  let pending=null,failed=false,draw=null;
  function prepare(retry=false) {
    if(draw) return Promise.resolve(true);
    if(pending) return pending;
    if(failed && !retry) return Promise.resolve(false);
    failed=false;
    let timer;
    const limit=new Promise((_,reject)=>{
      timer=setTimeout(()=>reject(new Error("Scene timed out")),timeout);
    });
    pending=Promise.race([Promise.resolve().then(load),limit]).then(value=>{
      if(typeof value!=="function") throw new Error("Invalid scene module");
      draw=value;
      return true;
    }).catch(error=>{
      failed=true;
      console.warn("Distant scenery unavailable",error);
      return false;
    }).finally(()=>{clearTimeout(timer);pending=null;});
    return pending;
  }
  return {prepare,get draw(){return draw;},get failed(){return failed;}};
}

export function passInView(hero,yard) {
  const {x,z}=hero;
  return !!(yard && x< -2 && x> -36 && z< -83 && z> -122 || x< -19 && x> -91 && z< -62 && z> -122);
}

// A failed module may be an old, content-addressed file requested by a
// tab left open during a deployment. Offer a fresh page as well as retry.
// No writes until the player explicitly requests the reload.
export function watchScene(w,save,released) {
  let ui=null,active=null;
  function show(scene,name) {
    if(scene.draw || active===scene) return;
    const box=document.createElement("dialog");
    box.className="distant-loading";
    box.setAttribute("aria-labelledby","distant-title");
    const title=document.createElement("strong");
    title.id="distant-title";title.textContent=name;
    const message=document.createElement("p");
    message.setAttribute("role","status");
    const retry=document.createElement("button"),refresh=document.createElement("button");
    retry.type=refresh.type="button";
    retry.textContent=w("Повторить","Try again");
    refresh.textContent=w("Сохранить и перезагрузить","Save and reload");
    box.append(title,message,retry,refresh);
    box.addEventListener("cancel",e=>e.preventDefault());
    box.addEventListener("keydown",e=>e.stopPropagation());
    box.addEventListener("keyup",e=>e.stopPropagation());
    document.body.append(box);
    const focus=document.activeElement;
    const attempt=async()=>{
      message.textContent=w("Загружаем местность…","Loading scenery…");
      retry.hidden=refresh.hidden=true;
      const ok=await scene.prepare(true);
      if(box!==ui) return;
      if(ok) {
        hide();released();
        if(focus?.isConnected && focus!==document.body) focus.focus({preventScroll:true});
      } else {
        message.textContent=w("Не удалось загрузить местность. Проверь связь и повтори попытку. Игра на паузе.",
          "Couldn’t load the scenery. Check your connection and try again. The game is paused.");
        retry.hidden=refresh.hidden=false;
        retry.focus({preventScroll:true});
      }
    };
    retry.onclick=attempt;
    refresh.onclick=()=>{
      if(save()) location.reload();
      else {
        message.textContent=w("Сохранить игру не удалось. Освободи место на устройстве и попробуй ещё раз.",
          "The game couldn’t be saved. Free some space on this device and try again.");
      }
    };
    active=scene;ui=box;
    const load=attempt();
    box.showModal();
    return load;
  }
  function hide() {
    ui?.close();ui?.remove();ui=active=null;
  }
  return {show,get waiting(){return !!active;}};
}
