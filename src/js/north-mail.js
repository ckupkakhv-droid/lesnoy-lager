import {welcomeNote,guideName} from "./opening.js";
import {excerpts,prepareLetter} from "./narration.js";
import {expeditionStage,canJoin} from "./voyage.js";

// These pages have no reward or second checkpoint. They follow the mine,
// harbor and sailing ledger, including an existing player's old port.
export const mail = [
  ["Помнишь ту запись в гостевой книге? Её оставил капитан. Теперь просит помочь. В бухте негде пришвартовать лесовоз. На перевале есть старая штольня. Добудем там железа.",
   "Remember that first line in the guest book? The captain wrote it. Now he needs our help. There’s nowhere in the bay to tie up his timber ship. We can dig for iron in the old mine up on the pass."],
  ["Гляди, на чугуне ещё следы от песка. А ведь вчера эта руда лежала в горе. Поставим тумбы на причале. Первый канат я сам приму.",
   "Look, the cast iron still bears the marks of the sand. Just yesterday that ore was inside a mountain. Let’s set these bollards on the wharf. I’ll catch the first line myself."],
  ["Капитан привёз мне щепку от нашего бревна. Представляешь, она уже дважды пересекла океан! А на первые доллары присмотри в мастерской тягач.",
   "The captain brought me a chip from one of our logs. Imagine that little thing crossing the ocean twice! Take a look at the forwarders in the workshop when you get your first dollars."],
  ["Помнишь, как мы с тобой таскали по четыре бревна к костру? Теперь их считают тысячами. Зажги на берегу маяк. Пускай и ночью видят дорогу домой.",
   "Remember bringing four logs at a time to the fire? Now they count them by the thousand. Light the beacon on shore so they can find their way home even at night."],
  ["С того берега прислали рисунок. На нём дом из наших брёвен. В окошке горит огонёк. Совсем как у нас. Я вложил рисунок в гостевую книгу. Загляни.",
   "Someone across the sea sent a drawing of a house built with our logs. There’s a light in the window. Just like ours. I tucked the drawing into the guest book for you to see."]
];
const homecoming="assets/world/z-homecoming.webp";
const roman=["XI","XII","XIII","XIV","XV"];
export function lastMail(g) {
  return canJoin(g) ? expeditionStage(g)-11 : -1;
}
export function morningMail(boot,g,lang) {
  if(!g.expedition?.started) return false;
  const last=lastMail(g);
  if(last<0) return false;
  welcomeNote(boot,mail[last],lang);
  return true;
}

export function openMail(g,ops,legends,emblem,back) {
  const {w,hud,audio}=ops;
  const last=lastMail(g);
  if(last<0) return;
  const k=w(0,1);
  const title=w("Гостевая книга","Guest book");
  const enlarge=w("Развернуть рисунок","Enlarge drawing");
  const restore=w("К письму","Back to the letter");
  const end=w("Дом из наших брёвен. За окном горит свет. Вдали видны маяк и корабль.",
    "A house built from our logs with a light in the window. A lighthouse and a ship stand in the distance.");
  const sheet=hud.mountSheet("expedition",emblem,title,`
    <div class="north-pages">
      <div class="north-page">
        <nav class="north-tabs" aria-label="${w("Письма по главам","Letters by chapter")}"></nav>
        <div class="north-art">
          <div class="north-scene" role="img"></div>
          <div class="north-pan"><button type="button" class="north-open" hidden>
            <img alt="${end}" draggable="false" width="966" height="644"><span></span>
          </button></div>
        </div>
        <div class="north-letter">
          <small></small><h3></h3>
          <div class="north-reader">
            <div class="ranger-voice"><i aria-hidden="true"></i><button type="button" hidden><span></span></button></div>
            <div><b>${guideName[k]}</b><p></p><span class="voice-status" role="status"></span></div>
          </div>
          <blockquote hidden>${w("«Теперь папа с моря видит наше окно. Спасибо за дом!»","“Now Dad can see our window from the sea. Thank you for our house!”")}</blockquote>
        </div>
        <div class="north-gift" hidden>
          <button type="button" class="north-return">${restore}</button>
          <button type="button" class="north-zoom" aria-pressed="false"></button>
          <a aria-disabled="true" draggable="false" download="lesnoy-lager-dom.png">${w("Сохранить","Save")}<span> ${w("рисунок","drawing")}</span></a>
        </div>
      </div>
    </div>
    <footer class="north-foot"><button type="button" class="north-back">${w("К заданию","Back to task")}</button>
      <button type="button" class="north-log">${w("В дневник","Journal")}</button></footer>`,"north-book");
  const q=selector=>sheet.querySelector(selector);
  const book=q(".north-book"),page=q(".north-pages"),nav=q(".north-tabs"),scene=q(".north-scene");
  const letter=q(".north-letter"),picture=q(".north-open"),image=picture.querySelector("img");
  const gift=q(".north-gift"),link=gift.querySelector("a");
  const pan=q(".north-pan"),zoom=q(".north-zoom"),fold=q(".north-return");
  let current=-1,failed=false;
  // Ship only the small WebP. Encode the souvenir once when it is first
  // viewed, so the Save gesture works even if the connection drops.
  image.onload=()=>{
    if(!sheet.isConnected) return;
    const canvas=document.createElement("canvas");
    canvas.width=image.naturalWidth;
    canvas.height=image.naturalHeight;
    const ready=file=>{
      canvas.width=canvas.height=0;
      if(!sheet.isConnected) return;
      if(file && URL.createObjectURL) {
        const url=URL.createObjectURL(file);
        link.href=url;
        const observer=new MutationObserver(()=>{
          if(sheet.isConnected) return;
          observer.disconnect();
          URL.revokeObjectURL(url);
        });
        observer.observe(sheet.parentNode,{childList:true});
      } else {
        link.href=homecoming;
        link.download="lesnoy-lager-dom.webp";
      }
      link.removeAttribute("aria-disabled");
    };
    try{
      canvas.getContext("2d",{alpha:false}).drawImage(image,0,0);
      canvas.toBlob(ready,"image/png");
    }catch{ready(null);}
  };
  function magnify(value) {
    book.classList.toggle("north-detail",value);
    zoom.setAttribute("aria-pressed",String(value));
    zoom.textContent=value?w("Целиком","Fit"):w("Ближе","Zoom");
    if(value) {
      pan.scrollLeft=(pan.scrollWidth-pan.clientWidth)*.71;
      pan.scrollTop=(pan.scrollHeight-pan.clientHeight)*.46;
    } else {
      pan.scrollTop=pan.scrollLeft=0;
    }
  }
  zoom.onclick=()=>magnify(!book.classList.contains("north-detail"));
  fold.onclick=()=>{expand(false);picture.focus({preventScroll:true});};
  function expand(value) {
    book.classList.toggle("reading-drawing",value);
    picture.setAttribute("aria-expanded",String(value));
    magnify(false);
    picture.setAttribute("aria-label",value?w("Приблизить или отдалить рисунок","Zoom drawing in or out"):enlarge);
    picture.querySelector("span").textContent=enlarge;
    page.scrollTop=0;
  }
  const tabs=legends.map((chapter,i)=>{
    const button=document.createElement("button");
    const label=roman[i]+" · "+chapter[k];
    button.type="button";
    button.dataset.north=i+11;
    button.disabled=i>last;
    button.textContent=roman[i];
    button.title=button.disabled?w("Письмо откроется в главе ","Letter unlocks in chapter ")+roman[i]:label;
    button.setAttribute("aria-label",button.title);
    button.onclick=()=>read(i);
    nav.append(button);
    return button;
  });
  function read(i) {
    if(i===current || i<0 || i>last || !sheet.isConnected) return;
    current=i;
    const final=i===4;
    expand(false);
    for(const [j,button] of tabs.entries()) {
      if(j===i) button.setAttribute("aria-current","page");
      else button.removeAttribute("aria-current");
    }
    letter.querySelector("small").textContent=w("Северный путь","Northern route")+"  ·  "+roman[i];
    letter.querySelector("h3").textContent=legends[i][k];
    letter.querySelector("p").textContent=mail[i][k];
    letter.querySelector("blockquote").hidden=!final;
    scene.hidden=final && !failed;
    picture.hidden=gift.hidden=!scene.hidden;
    if(!scene.hidden) {
      scene.style.backgroundImage='url("'+ops.art(legends[i][2])+'")';
      scene.setAttribute("aria-label",legends[i][k]);
    } else if(!image.hasAttribute("src")) image.src=homecoming;
    q(".north-back").textContent=last===4?w("К бухте","To the bay"):w("К заданию","Back to task");
    prepareLetter(letter,k===0?i+excerpts.length:null,audio);
    page.scrollTop=0;
  }
  nav.addEventListener("keydown",event=>{
    if(event.key!=="ArrowLeft" && event.key!=="ArrowRight") return;
    event.preventDefault();
    const index=(current+(event.key==="ArrowRight"?1:last))%(last+1);
    tabs[index].focus({preventScroll:true});
    read(index);
  });
  image.onerror=()=>{
    failed=true;
    if(current!==4) return;
    picture.hidden=gift.hidden=true;
    expand(false);
    scene.hidden=false;
    scene.style.backgroundImage='url("'+ops.art(legends[4][2])+'")';
    scene.setAttribute("aria-label",legends[4][k]);
  };
  picture.onclick=()=>{
    if(!book.classList.contains("reading-drawing")) expand(true);
    else zoom.click();
  };
  // The native overflow element pans at touch speed. Mouse users can
  // drag it too, and keyboard users can inspect every part of the image.
  picture.onkeydown=e=>{
    if(!book.classList.contains("north-detail")) return;
    const dir={ArrowLeft:[-55,0],ArrowRight:[55,0],ArrowUp:[0,-55],ArrowDown:[0,55]}[e.key];
    if(dir){e.preventDefault();e.stopPropagation();pan.scrollBy(...dir);}
  };
  let pointer=null;
  picture.onpointerdown=e=>{
    if(e.pointerType!=="mouse" || e.button!==0 || !book.classList.contains("north-detail")) return;
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,sx:pan.scrollLeft,sy:pan.scrollTop};
    picture.setPointerCapture(e.pointerId);
  };
  picture.onpointermove=e=>{
    if(pointer?.id!==e.pointerId) return;
    const dx=pointer.x-e.clientX,dy=pointer.y-e.clientY;
    if(Math.abs(dx)+Math.abs(dy)>4) pointer.moved=true;
    pan.scrollTo(pointer.sx+dx,pointer.sy+dy);
  };
  picture.onlostpointercapture=()=>{pointer=null;};
  picture.onpointerup=e=>{
    if(pointer?.id!==e.pointerId || !pointer.moved) return;
    const stop=event=>{event.preventDefault();event.stopImmediatePropagation();};
    picture.addEventListener("click",stop,{capture:true,once:true});
    setTimeout(()=>picture.removeEventListener("click",stop,true),0);
  };
  q(".north-back").onclick=back;
  q(".north-log").onclick=ops.journal;
  read(last);
}
