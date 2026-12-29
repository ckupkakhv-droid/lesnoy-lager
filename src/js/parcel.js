// A matching wax seal earns a fixed packing fee when this particular
// shopping basket is paid. A stamp is never an independent money source.
export const packingFee=18;
export const fairRest=10;
export const readSeal=value=>value===1 || value===-1 ? value : 0;
export const sealFor=id=>(id*5+Math.floor(id/3))%3;

export function offerRecipient(g,customer) {
  return !!customer && !customer.outing51 && !customer.seal && g.customers.includes(customer) &&
    (customer.state==="walk" || customer.state==="take" || customer.state==="queue");
}

export function nextParcel(g) {
  if (!g.isBuilt("hut")) return null;
  for (const c of g.customers) {
    // Don't hand the player a fresh parcel at the instant someone pays.
    if (!c.outing51 && !c.seal && (c.state==="take" || c.state==="walk" &&
        (c.after==="take" || c.path.length>=2))) return c;
  }
  return null;
}

export function sealParcel(g,c,choice) {
  if (!Number.isInteger(choice) || choice<0 || choice>2 || !g.isBuilt("hut") ||
      !(g.cashDispatch45?.fair>fairRest) || !g.playerAtCashier() || !offerRecipient(g,c)) return 0;
  c.seal=choice===sealFor(c.id) ? 1 : -1;
  return c.seal;
}

// Paid parcels keep their earned fee even if the fair ends while the
// buyer is queuing. Restore the attempt on the buyer, never on a timer.
export function payParcel(buyer,goods) {
  if (buyer?.seal!==1 || !goods.length || buyer.outing51) return 0;
  buyer.seal=0;
  return packingFee;
}

const stamps=[
  ["#176049","#72b47a","Ель","Fir",
    '<path d="M22 7 12 20h5l-8 9h10v6h6v-6h10l-8-9h5Z"/>'],
  ["#a63d22","#eb9460","Солнце","Sun",
    '<circle cx="22" cy="22" r="7"/><path d="M22 8v3m0 22v3M8 22h3m22 0h3m-24-10 2.4 2.4m15.2 15.2L32 32m-20 0 2.4-2.4m15.2-15.2L32 12" fill="none" stroke="#fff1ba" stroke-linecap="round" stroke-width="3"/>'],
  ["#334e79","#87a8d1","Месяц","Moon",
    '<path d="M24 9a13 13 0 1 0 11 19 12 12 0 0 1-11-19Z"/><path d="m29 11 1.6 4.4 4.4 1.5-4.4 1.6L29 23l-1.6-4.5-4.4-1.6 4.4-1.5Z"/>']
];
function sealSvg([color,edge,,,glyph]) {
  return '<svg viewBox="0 0 44 44" width="40" height="40" fill="#fff1ba" aria-hidden="true">'+
    '<circle cx="22" cy="23" r="20" fill="#502a1c"/><circle cx="22" cy="21" r="19.5" fill="'+color+'" stroke="#623c21"/>'+
    '<circle cx="22" cy="21" r="17" stroke="'+edge+'" stroke-width="2" fill="none"/>'+glyph+'</svg>';
}
const art=stamps.map(sealSvg);

export class ParcelDesk {
  constructor(root,game,blocked,words,onStamp) {
    this.game=game;
    this.words=words;
    this.desk=document.createElement("section");
    const desk=this.desk;
    desk.className="parcel-desk";
    desk.hidden=true;
    desk.innerHTML='<div><b></b><small></small></div><i></i><div class="parcel-choices"></div>';
    this.title=desk.querySelector("b");
    this.caption=desk.querySelector("small");
    this.symbol=desk.querySelector("i");
    this.title.setAttribute("role","status");
    this.choices=desk.lastElementChild;
    this.buttons=art.map((stamp,index)=>{
      const button=document.createElement("button");
      button.type="button";
      button.innerHTML=stamp;
      button.dataset.seal=index;
      let pressed=null;
      button.addEventListener("pointerdown",()=>{pressed=this.current;});
      button.addEventListener("pointercancel",()=>{pressed=null;});
      button.addEventListener("click",event=>{
        const target=event.detail ? pressed : this.current;
        pressed=null;
        if(!target || target!==this.current || desk.hidden || blocked()) return;
        const result=sealParcel(game,target,index);
        if(!result) return;
        this.feedback=result;
        this.pause=game.time+1.35;
        this.update(true);
        onStamp(result);
      });
      this.choices.appendChild(button);
      return button;
    });
    this.current=null;
    this.pause=0;
    this.feedback=0;
    root.appendChild(desk);
  }

  update(active) {
    const g=this.game,w=this.words,desk=this.desk;
    if (!active) {
      this.current=null;
      this.feedback=0;
      if(!desk.hidden) desk.hidden=true;
      return false;
    }
    const was=this.current;
    if (this.feedback && this.pause<=g.time) this.feedback=0;
    if (!this.feedback && !offerRecipient(g,this.current)) this.current=nextParcel(g);
    if (!this.current) {
      if(!desk.hidden) desk.hidden=true;
      return false;
    }
    const mark=sealFor(this.current.id);
    const ru=w(true,false);
    const state=this.feedback===1?"matched":this.feedback===-1?"miss":"pick";
    const left=Math.ceil(g.cashDispatch45.fair-fairRest);
    if (was!==this.current || this.ru!==ru || this.state!==state) {
      this.ru=ru;
      this.state=desk.dataset.state=state;
      const name=stamps[mark][ru?2:3];
      this.symbol.innerHTML=art[mark];
      this.title.textContent=this.feedback===1?w("Упаковано","Packed"):this.feedback===-1?w("Другой знак","Try next time"):w("Найди знак","Match seal");
      desk.setAttribute("aria-label",this.title.textContent+" · "+name);
      this.title.setAttribute("aria-label",this.title.textContent+" · "+name);
      for(let i=0;i<3;i++) {
        const button=this.buttons[i];
        button.setAttribute("aria-label",w("Печать «","Stamp “")+stamps[i][ru?2:3]+w("»","”"));
        button.setAttribute("aria-disabled",String(state!=="pick"));
        button.classList.toggle("show-seal",this.feedback!==0 && mark===i);
      }
    }
    const note=this.feedback===1 ? "+"+packingFee+w(" при оплате"," on sale") : this.feedback===-1 ?
      w("Без доплаты","Regular sale") : left+w(" с · +","s · +")+packingFee+w(" мон."," coins");
    if (this.caption.textContent!==note) this.caption.textContent=note;
    if(desk.hidden) desk.hidden=false;
    return true;
  }
}
