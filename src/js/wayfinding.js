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

// Static panels are measured after layout changes, separately from the
// moving world labels. No DOM reads on the camera's per-frame path.
const panels = ".hk-set,.hk-portrait,.hk-coins,.hk-gems,.hud-hearts,.camp-journal-button,.camp-view40,.hk-daily,.hk-decline,.eh46-access,.camp-actions49 button,.estate-mill-entry,.meadow-context,.camp-lesson,.river-summary,.camp-bell,.parcel-desk,.port160-open,.sea-log,.sea-guide,.estate-compass,.camp-train-back";

function intersects(list,left,top,right,bottom) {
  for (let i=0;i<list.length;i++) {
    const rect=list[i];
    if (left<rect.right+3 && rect.left-3<right && top<rect.bottom+3 && rect.top-3<bottom) return true;
  }
  return false;
}

// Keep the backpack in its usual place if possible. Prices can float a
// little higher when the hero walks into a project or another price tag.
export function arrangeLabels(layer) {
  const {pending,placed,w,h,panels} = layer;
  if (!pending.length) return;
  for (const tag of pending) {
    const slip = tag.px!==undefined;
    // The total above the register has a fixed footprint. It moves to
    // either side of the buyer and yields to inventory and controls.
    const {pack,porch,bubble,wish} = tag;
    const half=slip?50:tag.half, height=slip?32:tag.height;
    const x=slip?tag.px:tag.x, y=slip?tag.py:tag.y;
    const floor = Math.min(y,h-8);
    let at = floor, px=x;
    let fits = false;
    for (let i=0; i<(slip ? 13 : 5); i++) {
      // At the guest house the price belongs below the payment ring.
      // Moving it upward would put it across the party or the doorway.
      if (slip && i>4) {
        // At the counter the bell can fill the whole width above the
        // hero. Use a side lane, clear of the pack and its price tags.
        if (layer.hx==null || layer.hy==null) continue;
        const side = i%2===1 ? 1 : -1;
        px=clamp(layer.hx+side*(half+42),half+5,w-half-5);
        at=layer.hy+(i<7 ? 16 : i<9 ? 58 : i<11 ? -26 : -68);
      } else if (slip) {
        const shift=i===0 ? 0 : (i%2===1 ? -1 : 1)*(half+34);
        px=clamp(x+shift,half+5,w-half-5);
        at=floor+(i>2?height+13:0);
      } else if (bubble) {
        // Keep the tail near its owner. A speech balloon can step to
        // either side of the pack or the ranger, then yield to the HUD.
        const side = i===1 || i===3 ? 1 : i===2 || i===4 ? -1 : 0;
        px=x+side*(half+(i<3 ? 10 : 30));
        at=floor-(i>2 ? 18 : 0);
        if (px-half<0 || px+half>w) continue;
      } else if (porch) at = floor + i*(height*.6+6);
      else if (i===1 && pack) at = floor + height + 8;
      else if (i===2 && pack) at = floor - height - 8;
      else if (i) at -= (height*.6+6);
      if (at-height<4 || ((pack || porch) && at>h-6)) continue;
      const left = px-half, top = at-height-(wish ? 9 : 3), right = px+half, bottom = at+6;
      if (top<0 || right>w || left<0 || bottom>h) continue;
      if ((slip || bubble) && left<layer.hx+26 && right>layer.hx-26 && top<layer.hy+29 && bottom>layer.hy-42) continue;
      if (intersects(panels,left,top,right,bottom) || intersects(placed,left,top,right,bottom)) continue;
      tag.left=left;
      tag.right=right;
      tag.top=top;
      tag.bottom=bottom;
      placed.push(tag);
      fits = true;
      break;
    }
    const el = tag.el;
    if (tag.shown!==fits) {
      tag.shown=fits;
      el.style.visibility=fits ? "" : "hidden";
    }
    if (!fits) continue;
    const transform = "translate3d("+px.toFixed(1)+"px,"+at.toFixed(1)+"px,0) translate(-50%,-100%)";
    if (transform!==tag.last) el.style.transform = tag.last = transform;
  }
}

// A long way across the map, the bearing is more useful than exact pin
// placement. Slide along the nearest available edge, keeping the angle.
export function clearMarker(point,w,h,heroX,heroY,panels,placed) {
  const {x,y,edge} = point;
  const r = edge ? 29 : 24;
  const free = (px,py) => px>=r && px<=w-r && py>=r && py<=h-r &&
    !(Math.abs(heroX-px)<40 && Math.abs(heroY-py)<52) &&
    !intersects(panels,px-r,py-r,px+r,py+r) &&
    !intersects(placed,px-r,py-r,px+r,py+r);
  if (free(x,y)) return point;
  if (!edge) {
    for (let offset=14;offset<=56;offset+=14) {
      if (free(x,y-offset)) return {...point,y:y-offset};
    }
    return null;
  }
  const alongX = Math.min(x,w-x)>Math.min(y,h-y);
  for (let offset=14;offset<Math.max(w,h)*.6;offset+=14) {
    for (let dir=-1;dir<=1;dir+=2) {
      const px=alongX?x+offset*dir:x, py=alongX?y:y+offset*dir;
      if (free(px,py)) return {...point,x:px,y:py};
    }
  }
  // The target may be behind a full-height lesson in landscape.
  const horizontal = x < w/2 ? 1 : -1;
  for (let offset=24;offset<w*.5;offset+=24) {
    const px=x+offset*horizontal;
    if (free(px,y)) return {...point,x:px};
    if (free(px,34)) return {...point,x:px,y:34};
  }
  return null;
}


export class Wayfinder {
  constructor(node) {
    this.node = node;
    node.classList.add("camp-compass");
    node.setAttribute("aria-hidden","true");
  }

  follow(note,layer) {
    const root = note.parentElement;
    const controls = new Set(root.querySelectorAll(panels));
    const refresh = () => {
      layer.panels.length = 0;
      this.card = null;
      for (const el of controls) {
        if (el.hidden || el.classList.contains("ll-off")) continue;
        const bounds = el.getBoundingClientRect();
        if (bounds.width && bounds.height) {
          layer.panels.push(bounds);
          if (el === note) this.card = bounds;
        }
      }
      // A new task can change the card height in the very frame that
      // placed the old marker. Reuse projections before the next paint.
      layer.placed.length = 0;
      arrangeLabels(layer);
      if (this.active) this.draw(layer);
    };
    this.observer = new ResizeObserver(refresh);
    this.observer.observe(root);
    for (const el of controls) this.observer.observe(el);
    // District controls mount on first unlock, sometimes many chapters
    // after startup. Watch only direct HUD additions, never moving labels.
    const mounted = new MutationObserver(records => {
      for (const {addedNodes} of records) for (const node of addedNodes) {
        if (node.nodeType !== 1) continue;
        const el = node.matches(panels) ? node : node.querySelector(panels);
        if (!el || controls.has(el)) continue;
        controls.add(el);
        this.observer.observe(el);
      }
    });
    mounted.observe(root,{childList:true});
    // Daily visibility is controlled with CSS visibility, not display.
    const daily = root.querySelector(".hk-daily");
    if (daily) {
      const visibility = new MutationObserver(refresh);
      visibility.observe(daily,{attributes:true,attributeFilter:["class"]});
    }
  }

  hide() {
    if (this.shown) {
      this.node.classList.remove("on");
      this.shown = false;
    }
  }

  show(layer,goal,hero,floor) {
    this.active = goal && Math.hypot(goal.x-hero.x,goal.z-hero.z)>=1.72;
    if (!this.active) return this.hide();
    const {w,h,v,camera} = layer;
    v.set(hero.x,.82,hero.z).project(camera);
    this.hx = (1+v.x)*w*.5;
    this.hy = (1-v.y)*h*.5;
    v.set(goal.x,floor+.07,goal.z).project(camera);
    this.x = (1+v.x)*w*.5;
    this.y = (1-v.y)*h*.5;
    this.behind = v.z>1;
    this.goal = goal;
    this.kind = goal.kind;
    this.draw(layer);
  }

  // Use the last displayed marker, including its displacement around HUD
  // controls. The canvas keeps pointer events for drags starting on a badge.
  hit(x,y) {
    if (!this.active || !this.shown || !this.goal) return null;
    if (Math.hypot(this.pinX-x,this.pinY-y)>24) return null;
    const {x:gx,z,kind}=this.goal;
    return {x:gx,z,kind};
  }

  draw(layer) {
    const {w,h} = layer;
    const {x,y,behind,hx,hy} = this;
    const target = markerLayout(w,h,x,y,behind,hx,hy,this.card);
    const pt = target && clearMarker(target,w,h,hx,hy,layer.panels,layer.placed);
    if (!pt) return this.hide();
    this.pinX = pt.x;
    this.pinY = pt.y;
    const key = pt.edge ? "edge" : icon(this.kind);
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
