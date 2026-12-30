(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hdr = $('.hdr'), bar = $('.progress');

  // On small screens the open menu owns focus. Keep the close button in reach.
  const burger = $('.burger'), drawer = $('#drawer'), world = $('.world');
  const menuLinks = $$('a', drawer);
  const expanded = () => burger.getAttribute('aria-expanded') === 'true';
  const setMenu = open => {
    if (open === expanded()) return;
    if (!open && drawer.contains(document.activeElement)) burger.focus({preventScroll:true});
    document.body.classList.toggle('menu-open', open);
    world.inert = open;
    drawer.inert = !open;
    drawer.setAttribute('aria-hidden',String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    if (open) requestAnimationFrame(()=>{
      if(expanded() && !drawer.contains(document.activeElement)) menuLinks[0].focus({preventScroll:true});
    });
  };
  burger.addEventListener('click', () => setMenu(!expanded()));
  $('.scrim', drawer).addEventListener('click', () => setMenu(false));
  menuLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
  $$('a',hdr).forEach(link => link.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (!expanded()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setMenu(false);
    }
    if (e.key === 'Tab') {
      const ring = [burger,...menuLinks], i = ring.indexOf(document.activeElement);
      const next = (i + (e.shiftKey ? -1 : 1) + ring.length) % ring.length;
      e.preventDefault();
      ring[next].focus();
    }
  });

  // Reveal the cards as a group when the section comes into view. Do not
  // wait for visibility callbacks in a browser with reduced motion.
  if (!motion.matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-on');
    const io = new IntersectionObserver(items => {
      for (const item of items) {
        if (!item.isIntersecting) continue;
        item.target.classList.add('in');
        io.unobserve(item.target);
      }
    }, {rootMargin:'0px 0px 60px 0px'});
    $$('.reveal').forEach(el => io.observe(el));
  }

  // The pictures and text always have the same index. Leave vertical scrolling
  // to the browser. Only the current and neighbouring cards are composited.
  const sec = $('#mechanics-3d'), scene = $('.scene',sec);
  const cards = $$('.card',sec), slides = $$('.slide',sec), dots = $$('.dot',sec);
  const count = cards.length;
  let active = -1;
  function go(index) {
    const next = (index + count) % count;
    if (next === active) return;
    active = next;
    cards.forEach((card,i) => {
      let d = i - active;
      if (d > count / 2) d -= count;
      if (d < -count / 2) d += count;
      const selected = d === 0;
      const near = Math.abs(d) <= 1;
      card.hidden = !near;
      card.classList.toggle('on',selected);
      card.classList.toggle('before',d < 0);
      card.classList.toggle('after',d > 0);
      card.setAttribute('aria-hidden',String(!selected));
      slides[i].classList.toggle('on',selected);
      slides[i].setAttribute('aria-hidden',String(!selected));
      dots[i].classList.toggle('on',selected);
      dots[i].setAttribute('aria-current',String(selected));
      dots[i].tabIndex = selected ? 0 : -1;
    });
  }
  dots.forEach((d,i) => d.addEventListener('click', () => go(i)));
  $('.prev',sec).addEventListener('click', () => go(active-1));
  $('.next',sec).addEventListener('click', () => go(active+1));
  cards.forEach((card,i) => card.addEventListener('click', () => go(i)));
  go(0);
  let start=null;
  scene.addEventListener('touchstart', e => {
    const t=e.touches[0];
    start=e.touches.length===1 ? [t.clientX,t.clientY] : null;
  },{passive:true});
  scene.addEventListener('touchcancel', () => {start=null;},{passive:true});
  scene.addEventListener('touchend', e => {
    if(!start) return;
    const dx=e.changedTouches[0].clientX-start[0], dy=e.changedTouches[0].clientY-start[1];
    start=null;
    if(Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy)*1.3) go(active+(dx<0?1:-1));
  },{passive:true});
  addEventListener('keydown',e=>{
    if (expanded() || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const inControls = sec.contains(e.target);
    if (!inControls) {
      if(e.target!==document.body) return;
      const rect=scene.getBoundingClientRect();
      if(rect.top<0 || rect.bottom>innerHeight) return;
    }
    if(e.key==='ArrowRight') go(active+1);
    else if(e.key==='ArrowLeft') go(active-1);
    else if(inControls && e.key==='Home') go(0);
    else if(inControls && e.key==='End') go(count-1);
    else return;
    e.preventDefault();
    if(e.target.closest('.dots')) dots[active].focus({preventScroll:true});
  });

  // The small chapter strip stays swipeable without script. Pick the
  // group under its centre even when the last card can't scroll any farther.
  const chapterBar=$('.ch-jumps'), chapterList=$('#ch-list');
  const groups=$$('button',chapterBar),cardsByChapter=$$('.ch',chapterList);
  const pocket=matchMedia('(max-width:600px)');
  let queued=false;
  function syncChapter() {
    queued=false;
    if(!pocket.matches) return;
    const box=chapterList.getBoundingClientRect(),middle=(box.left+box.right)*.5;
    let current=groups[0];
    for(const button of groups) {
      const card=cardsByChapter[+button.dataset.first-1];
      if(card.getBoundingClientRect().left<middle) current=button;
    }
    for(const button of groups) {
      if(button===current) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    }
  }
  const scheduleChapter=()=>{
    if(queued || !pocket.matches) return;
    queued=true;
    requestAnimationFrame(syncChapter);
  };
  for(const button of groups) button.addEventListener('click',()=>{
    const card=cardsByChapter[+button.dataset.first-1];
    const area=chapterList.getBoundingClientRect(),rect=card.getBoundingClientRect();
    const x=chapterList.scrollLeft+rect.left-area.left-(area.width-rect.width)*.5;
    chapterList.scrollTo({left:x,behavior:motion.matches?'auto':'smooth'});
    scheduleChapter();
  });
  chapterList.addEventListener('scroll',scheduleChapter,{passive:true});
  addEventListener('resize',scheduleChapter,{passive:true});
  chapterBar.hidden=false;
  scheduleChapter();

  const links=$$('.nav a, .drawer nav a[href^="#"]');
  const sections=$$('main section[id]').filter(section=>links.some(link=>link.hash==='#'+section.id));
  const cover=$('.hero-bg');
  let scheduled=false, selected;
  function scrollFrame() {
    scheduled=false;
    const y=scrollY, travel=document.documentElement.scrollHeight-innerHeight;
    const middle=innerHeight*.45;
    const section=sections.find(el=>{
      const rect=el.getBoundingClientRect();
      return rect.top<=middle && rect.bottom>middle;
    });
    if(selected!==section) {
      selected=section;
      links.forEach(link=>{
        const current=link.hash==='#'+selected?.id;
        link.classList.toggle('on',current);
        if(current) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    }
    bar.style.setProperty('--p',travel>0 ? clamp(y/travel,0,1).toFixed(4) : '0');
    hdr.classList.toggle('solid',y>30);
    if(!motion.matches && y<innerHeight*1.25) cover.style.transform='translate3d(0,'+Math.round(y*.16)+'px,0)';
  }
  const schedule=()=>{
    if(scheduled) return;
    scheduled=true;
    requestAnimationFrame(scrollFrame);
  };
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',()=>{
    if(expanded() && !burger.offsetWidth) {
      const hash=drawer.contains(document.activeElement) && document.activeElement.hash;
      setMenu(false);
      (hash && links.find(link=>hdr.contains(link) && link.hash===hash) || $('.btn-play',hdr)).focus({preventScroll:true});
    }
    schedule();
  });
  document.addEventListener('toggle',schedule,true);
  scrollFrame();
  if (fine && !motion.matches) {
    $$('[data-tilt]').forEach(el=>{
      let rect;
      el.addEventListener('pointerenter',()=>{rect=el.getBoundingClientRect();});
      el.addEventListener('pointermove',e=>{
        if(!rect || motion.matches) return;
        const x=clamp((e.clientX-rect.left)/rect.width,0,1),y=clamp((e.clientY-rect.top)/rect.height,0,1);
        el.style.setProperty('--ry', ((x-.5)*8).toFixed(2)+'deg');
        el.style.setProperty('--rx', ((.5-y)*6).toFixed(2)+'deg');
        el.style.setProperty('--mx',Math.round(x*100)+'%');
        el.style.setProperty('--my',Math.round(y*100)+'%');
        el.style.setProperty('--hl','1');
      });
      el.addEventListener('pointerleave',()=>{
        rect=null;
        for(const key of ['--rx','--ry','--hl']) el.style.removeProperty(key);
      });
    });
  }

  /* ---------- сбор на цель: шкала считается из data-raised и data-goal ---------- */
  const goalBox = $('#support-goal');
  if (goalBox) {
    const num = v => { const n = parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : 0; };
    const raised = num(goalBox.dataset.raised), goal = num(goalBox.dataset.goal) || 10000;
    const pct = goal > 0 ? Math.min(100, raised / goal * 100) : 0;
    const rub = n => Math.round(n).toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';
    const pctText = (pct > 0 && pct < 1 ? '<1' : String(Math.floor(pct))) + '%';
    $$('[data-goal-raised]', goalBox).forEach(el => { el.textContent = rub(raised); });
    $$('[data-goal-total]', goalBox).forEach(el => { el.textContent = rub(goal); });
    $$('[data-goal-pct]', goalBox).forEach(el => { el.textContent = pctText; });
    const pb = $('.goal-bar', goalBox);
    if (pb) { pb.setAttribute('aria-valuemax', String(goal)); pb.setAttribute('aria-valuenow', String(Math.min(raised, goal))); pb.setAttribute('aria-valuetext', rub(raised) + ' из ' + rub(goal) + ' (' + pctText + ')'); }
    const fill = $('.goal-fill', goalBox);
    if (fill) {
      fill.style.setProperty('--p', (pct / 100).toFixed(4));
      goalBox.classList.toggle('is-empty', pct <= 0);
      if (!motion.matches && 'IntersectionObserver' in window) {
        fill.style.width = '0px';
        const gio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fill.style.width = ''; gio.disconnect(); } }), { threshold: 0.3 });
        gio.observe(goalBox);
      }
    }
  }

  // Paint tiny pre-rendered lights at most 24 times a second. Only the
  // opening and closing campfires need them, never the long page in between.
  const canvas=$('#sparks');
  const ctx=canvas.getContext('2d',{alpha:true});
  if (ctx && 'IntersectionObserver' in window) {
    const lights=['#ffd987','#ff9552','#d1f58a'].map(color=>{
      const sprite=document.createElement('canvas');
      sprite.width=sprite.height=40;
      const paint=sprite.getContext('2d');
      const light=paint.createRadialGradient(20,20,0,20,20,20);
      light.addColorStop(0,'#ffffe8');
      light.addColorStop(.28,color+'bf');
      light.addColorStop(1,color+'00');
      paint.fillStyle=light;
      paint.fillRect(0,0,40,40);
      return sprite;
    });
    let frame=0,last=0;
    const visible=new Set();
    const parts=Array.from({length:34},(_,i)=>({
      tint:lights[i%3],x:Math.random(),y:Math.random(),angle:Math.random()*6.28,
      speed:12+Math.random()*24,radius:5+Math.random()*12
    }));
    const resize=()=>{
      // Match layout pixels. The lights are soft even on high DPI screens.
      if(canvas.width!==innerWidth) canvas.width=innerWidth;
      if(canvas.height!==innerHeight) canvas.height=innerHeight;
    };
    function draw(time) {
      frame=requestAnimationFrame(draw);
      if(last && time-last<40) return;
      const dt=last ? clamp((time-last)/1000,0,.1) : 0;
      last=time;
      const w=canvas.width,h=canvas.height;
      ctx.clearRect(0,0,w,h);
      const n=w>760?parts.length:14;
      for(let i=0;i<n;i++) {
        const p=parts[i],r=p.radius;
        p.angle+=dt;
        p.y-=dt*p.speed/h;
        if(p.y<0) {p.y=1;p.x=Math.random();}
        ctx.globalAlpha=Math.sin(p.y*Math.PI)*(.38+.3*Math.sin(p.angle*1.6));
        ctx.drawImage(p.tint,p.x*w+Math.sin(p.angle)*9,p.y*h,r,r);
      }
    }
    function run() {
      const active=visible.size && !motion.matches && !document.hidden;
      if(active && !frame) {
        resize();
        frame=requestAnimationFrame(draw);
      } else if(!active && frame) {
        cancelAnimationFrame(frame);
        frame=last=0;
        ctx.clearRect(0,0,canvas.width,canvas.height);
      }
    }
    const ends=new IntersectionObserver(entries=>{
      for(const row of entries) {
        if(row.isIntersecting) visible.add(row.target);
        else visible.delete(row.target);
      }
      run();
    });
    ends.observe($('#hero'));
    ends.observe($('.final'));
    motion.addEventListener('change',()=>{cover.style.transform='';run();});
    document.addEventListener('visibilitychange',run);
    addEventListener('resize',()=>{if(frame) resize();});
  }
})();
