// The same physical keys work with the Russian and English keyboard layouts.
// Record individual keys so holding W and ↑ then releasing W keeps moving.
const movement = new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
const panels = '.sheet-wrap,.select,.river-details,dialog[open]';
const edit = 'input,textarea,select,[contenteditable]:not([contenteditable=false])';
function reserved(event) {
  return event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey ||
    event.target?.closest?.(panels+','+edit) || document.querySelector('.sheet-wrap,.select,dialog[open]');
}

export function readKeys(keys) {
  const x = Number(keys.has('KeyD') || keys.has('ArrowRight')) - Number(keys.has('KeyA') || keys.has('ArrowLeft'));
  const y = Number(keys.has('KeyW') || keys.has('ArrowUp')) - Number(keys.has('KeyS') || keys.has('ArrowDown'));
  const scale = x && y ? Math.SQRT1_2 : 1;
  return {x:x*scale,y:y*scale};
}

export class CampStick {
  input = {x:0, y:0};
  lastMoveAt = 0;
  movedOnce = false;
  id = null;
  keys = new Set();
  override = null;
  enabled = true;

  constructor(surface,settings) {
    this.surface = surface;
    this.settings = settings;
    this.base = document.createElement('div');
    this.knob = document.createElement('div');
    this.base.className = 'joy';
    this.knob.className = 'joy-knob';
    this.base.setAttribute('aria-hidden','true');
    this.base.appendChild(this.knob);
    document.getElementById('ui').appendChild(this.base);
    surface.addEventListener('pointerdown',this.down,{passive:false});
    window.addEventListener('pointermove',this.move,{passive:false});
    window.addEventListener('pointerup',this.up);
    window.addEventListener('pointercancel',this.up);
    surface.addEventListener('lostpointercapture',this.up);
    window.addEventListener('blur',this.stop);
    document.addEventListener('visibilitychange',()=>{ if (document.hidden) this.stop(); });
    document.addEventListener('focusin',event=>{
      if (event.target?.closest?.(panels+','+edit)) this.stop();
    });
    window.addEventListener('keydown',event=>{
      if (!this.enabled || !movement.has(event.code) || event.repeat || reserved(event)) return;
      this.keys.add(event.code);
      event.preventDefault();
    });
    window.addEventListener('keyup',event=>this.keys.delete(event.code));
  }

  down = event => {
    if (!this.enabled || !event.isPrimary || this.id !== null || event.button!==0 ||
        event.defaultPrevented || event.clientY < innerHeight*this.settings.topBlockFrac || this.blocked?.()) return;
    event.preventDefault();
    this.id = event.pointerId;
    this.bx = event.clientX;
    this.by = event.clientY;
    // Keep receiving the release if the mouse crosses the canvas edge.
    if (event.pointerType==='mouse') this.surface.setPointerCapture?.(this.id);
  };

  move = event => {
    if (event.pointerId!==this.id) return;
    if (event.pointerType==='mouse' && !(event.buttons&1)) return this.release();
    event.preventDefault();
    const {travel,deadZone} = this.settings;
    let x = event.clientX-this.bx, y = event.clientY-this.by;
    let radius = Math.hypot(x,y);
    if (radius>travel) {
      const shift = (radius-travel)/radius;
      this.bx += x*shift;
      this.by += y*shift;
      x *= 1-shift;
      y *= 1-shift;
      radius = travel;
    }
    const active = radius>deadZone;
    const strength = active ? (radius-deadZone)/(travel-deadZone)/radius : 0;
    this.input.x = x*strength;
    this.input.y = -y*strength;
    // A ground tap should not flash a full joystick under the player's finger.
    if (!active && !this.visible) return;
    if (!this.visible) {
      this.visible = true;
      this.base.classList.add('on');
    }
    this.base.style.transform = 'translate('+this.bx+'px,'+this.by+'px)';
    this.knob.style.transform = 'translate('+x+'px,'+y+'px)';
  };

  up = event => {
    if (event.pointerId===this.id) this.release();
  };

  stop = () => {
    this.keys.clear();
    this.release();
  };

  release() {
    this.id = null;
    this.input.x = this.input.y = 0;
    if (this.visible) this.base.classList.remove('on');
    this.visible = false;
  }

  read(time) {
    const {x,y} = this.override || (this.id===null && this.keys.size ? readKeys(this.keys) : this.input);
    if (Math.abs(x)>.05 || Math.abs(y)>.05) {
      this.lastMoveAt = time;
      this.movedOnce = true;
    }
    return {x,y};
  }
}

// The campaign has two hand-tuned camera distances. Snap to those exact
// limits so a tiny movement neither changes the saved setting nor zooms past
// the edge of the playable scenery. One gesture produces at most one save.
export function pinchDirection(start,span) {
  const delta = span-start;
  if (start<12 || Math.abs(delta)<Math.max(16,start*.09)) return null;
  return delta<0;
}

export function bindFieldControls(canvas,stick,walk,view,journal) {
  const points = new Map();
  let start=0, changed=false, lastWheel=-Infinity, scroll=0;
  const span = () => {
    const [a,b]=points.values();
    return Math.hypot(a.x-b.x,a.y-b.y);
  };
  const zoom = wide => {
    if (wide !== view.wide()) view.button.click();
  };
  const reset = () => {points.clear(); start=0; changed=false;};
  const store = e => points.set(e.pointerId,{x:e.clientX,y:e.clientY});
  stick.blocked = () => walk.isBlocked();
  canvas.addEventListener('pointerdown',e=>{
    if (e.pointerType!=='touch' || walk.isBlocked()) return;
    if (e.isPrimary) reset();
    store(e);
    if (points.size<2) return;
    // The first finger may already be driving the hero. Drop its pending
    // ground tap too, even if it is lifted without moving during the pinch.
    e.preventDefault();
    walk.down=null;
    stick.release();
    if (points.size===2) start=span();
    else changed=true;
  },{capture:true,passive:false});
  window.addEventListener('pointermove',e=>{
    if (points.size!==2 || changed || !points.has(e.pointerId)) return;
    store(e);
    const wide = pinchDirection(start,span());
    if (wide===null || walk.isBlocked()) return;
    changed=true;
    zoom(wide);
  },{passive:true});
  const end = e => {
    if (!points.delete(e.pointerId)) return;
    if (points.size) changed=true;
    else reset();
  };
  window.addEventListener('pointerup',end);
  window.addEventListener('pointercancel',end);
  canvas.addEventListener('lostpointercapture',end);
  window.addEventListener('blur',reset);
  document.addEventListener('visibilitychange',()=>{if (document.hidden) reset();});
  canvas.addEventListener('wheel',e=>{
    // Don't capture browser zoom, trackpad horizontal swipes, or scrolling
    // inside a panel that temporarily borrowed the game canvas.
    if (!e.deltaY || e.shiftKey || reserved(e) || walk.isBlocked() || Math.abs(e.deltaX)>Math.abs(e.deltaY)) return;
    const now=performance.now();
    const delta=e.deltaY*(e.deltaMode===1 ? 16 : e.deltaMode===2 ? innerHeight : 1);
    if (now-lastWheel>200 || delta*scroll<0) scroll=0;
    lastWheel=now;
    scroll+=delta;
    if (Math.abs(scroll)>=24) {
      zoom(scroll>0);
      scroll=0;
    }
  },{passive:true});
  view.button.setAttribute('aria-keyshortcuts','Z');
  journal.button.setAttribute('aria-keyshortcuts','J');
  window.addEventListener('keydown',event=>{
    if (!['KeyJ','KeyZ','Escape'].includes(event.code) || event.repeat || reserved(event) || walk.isBlocked()) return;
    if (event.code==='Escape') {
      if (!walk.path.length && !walk.down && stick.id===null && !stick.keys.size) return;
      walk.cancel();
      stick.stop();
    } else if (event.code==='KeyZ') {
      zoom(!view.wide());
    } else {
      stick.stop();
      walk.cancel();
      journal.button.click();
    }
    event.preventDefault();
  });
}
