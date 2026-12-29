// The compass sits in screen space. Its point stays legible at every render
// scale and the marker never competes with the player's actual tap target.
const symbols = {
  tree: '<path fill="#d18446" d="m9 28 14-17 3 2-13 18z"/><path fill="#f1bf6d" d="m10 27 13-16 1 1-13 16z"/><path fill="#dcebe1" d="m13 7 11 4 5 5-6 7-5-5-8-2z"/><path fill="#8caeac" d="m12 13 7 2 6 6-2 2-5-5-8-2z"/>',
  coins: '<circle cx="19" cy="19" r="11" fill="#ffb436"/><circle cx="19" cy="19" r="8" fill="#e88d24" stroke="#ffe8a0" stroke-width="2"/><path fill="#fff1b0" d="m19 13 2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>',
  stack: '<path stroke="#b9763b" stroke-width="8" stroke-linecap="round" d="m13 23 10-4m-5-3 7-3m-6 13 9-4"/><g fill="#ffd491" stroke="#63391d" stroke-width="1.7"><circle cx="12" cy="22" r="5"/><circle cx="18" cy="14" r="5"/><circle cx="21" cy="24" r="5"/></g>',
  hammer: '<path stroke="#efb060" stroke-linecap="round" stroke-width="5" d="M12 28 23 14"/><path fill="#f3f5df" d="M12 13q5-8 12-1l6 5-4 5-3-3-1-3-4-2z"/>',
  trail: '<path fill="#ffd667" d="M19 5 32 19 19 33 6 19z"/><path fill="#ffefb8" d="M19 5v28L6 19z"/><path fill="#285342" d="m19 13 6 6-6 6-6-6z"/>'
};

function badge(kind) {
  const symbol = symbols[kind] || symbols.trail;
  return `<svg viewBox="0 0 38 46" focusable="false" aria-hidden="true">
    <path d="M19 1a18 18 0 0 1 6 35l-6 9-6-9A18 18 0 0 1 19 1" fill="#f5ba55" stroke="#49391f" stroke-width="1.7"/>
    <circle cx="19" cy="19" r="15.7" fill="#224738" stroke="#ffedaa" stroke-width="1.6"/>
    ${symbol}</svg>`;
}
const compass = `<svg viewBox="0 0 40 40" focusable="false" aria-hidden="true">
  <circle cx="20" cy="20" r="18" fill="#214838" stroke="#51371f" stroke-width="2"/>
  <circle cx="20" cy="20" r="16.5" fill="none" stroke="#ffe097" stroke-width="2"/>
  <path d="m11 10 22 10-22 10 5-10z" fill="#ffbf52"/><path d="m11 10 22 10H16z" fill="#fff3ba"/>
</svg>`;

function icon(kind) {
  if (kind === "tree") return "tree";
  if (kind === "cashier" || kind === "table") return "coins";
  if (kind === "holo" || kind === "bench") return "hammer";
  if (kind === "pad" || kind === "stock") return "stack";
  return "trail";
}

const clamp = (x,lo,hi) => Math.max(lo,Math.min(x,hi));

export function markerLayout(w,h,x,y,behind,heroX,heroY,card) {
  // Avoid the journal, pause controls and the current lesson. Coordinates
  // are CSS pixels even if Auto is rendering the world at a lower resolution.
  const ceiling = px => px < 196 ? Math.min(h*.42,146) : px > w-78 ? Math.min(h*.4,124) : 34;
  const bottom = px => card && px > card.left-22 && px < card.right+22 ? card.top-32 : h-38;
  const top = ceiling(x), foot = bottom(x);
  if (!behind && x>25 && x<w-25 && y>top-4 && y<foot+25) {
    // Anchor the tip above the ground. Hide it if the player is between
    // the camera and the location. The world-space ring is still visible.
    const py = Math.max(top,y-60);
    if (Math.abs(heroX-x)<40 && Math.abs(heroY-py)<52) return null;
    return {x,y:py,angle:0,edge:false};
  }
  const sign = behind ? -1 : 1;
  const dx = (x-w/2)*sign, dy = (y-h/2)*sign;
  const angle = Math.atan2(dy,dx);
  const a = Math.cos(angle), b = Math.sin(angle);
  const length = Math.min((w/2-32)/Math.max(.001,Math.abs(a)),(h/2-34)/Math.max(.001,Math.abs(b)));
  let px = clamp(w/2+length*a,32,w-32);
  if (dy<0 && Math.abs(a)<.46 && h>450 && w<460) px = clamp(px,195,w-84);
  const py = clamp(h/2+length*b,ceiling(px),bottom(px));
  if (Math.abs(heroX-px)<36 && Math.abs(heroY-py)<48) return null;
  return {x:px,y:py,angle,edge:true};
}

export class Wayfinder {
  constructor(node) {
    this.node = node;
    node.classList.add("camp-compass");
    node.setAttribute("aria-hidden","true");
  }

  follow(note) {
    // Layout is read only after the card changes size, never per frame.
    this.observer = new ResizeObserver(() => {
      this.card = note.hidden ? null : note.getBoundingClientRect();
    });
    this.observer.observe(note);
  }

  hide() {
    if (this.shown) {
      this.node.classList.remove("on");
      this.shown = false;
    }
  }

  show(layer,goal,hero,floor) {
    if (!goal || Math.hypot(goal.x-hero.x,goal.z-hero.z)<1.72) return this.hide();
    const {w,h,v,camera} = layer;
    v.set(hero.x,.82,hero.z).project(camera);
    const hx = (1+v.x)*w*.5, hy = (1-v.y)*h*.5;
    v.set(goal.x,floor+.07,goal.z).project(camera);
    const pt = markerLayout(w,h,(1+v.x)*w*.5,(1-v.y)*h*.5,v.z>1,hx,hy,this.card);
    if (!pt) return this.hide();
    const key = pt.edge ? "edge" : icon(goal.kind);
    const el = this.node;
    if (key !== this.key) {
      this.key = key;
      el.innerHTML = pt.edge ? compass : badge(key);
      el.dataset.target = key;
    }
    const transform = `translate3d(${pt.x.toFixed(1)}px,${pt.y.toFixed(1)}px,0) translate(-50%,-50%) rotate(${pt.angle.toFixed(3)}rad)`;
    if (this.transform !== transform) this.transform = el.style.transform = transform;
    if (!this.shown) {
      this.shown = true;
      el.classList.add("on");
    }
  }
}
