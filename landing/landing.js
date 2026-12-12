(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hdr = $('.hdr'), bar = $('.progress');

  /* ---------- меню ---------- */
  const burger = $('.burger'), drawer = $('#drawer');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $('.scrim', drawer).addEventListener('click', () => setMenu(false));
  $$('a', drawer).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- активный раздел ---------- */
  const links = $$('.nav a, .drawer nav a[href^="#"]');
  const ids = ['mechanics-3d', 'heroes', 'chapters', 'devices', 'faq', 'support'];
  const markNav = () => {
    const y = innerHeight * 0.45; let cur = '';
    for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= y) cur = id; }
    if (cur) { const el = document.getElementById(cur); if (el.getBoundingClientRect().bottom < y * 0.3) cur = ''; }
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  };

  /* ---------- появление ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- наклон карточек ---------- */
  if (fine && !reduce) {
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        el.style.setProperty('--hl', '1');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--hl', '0'); });
    });
    const art = $$('[data-mouse]');
    addEventListener('pointermove', e => {
      const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
      art.forEach(el => { const k = +el.dataset.mouse; el.style.transform = 'translate3d(' + (-dx * k).toFixed(1) + 'px,' + (-dy * k).toFixed(1) + 'px,0) rotateY(' + (dx * k * 0.25).toFixed(2) + 'deg) rotateX(' + (-dy * k * 0.2).toFixed(2) + 'deg)'; });
    }, { passive: true });
  }

  /* ---------- 3D-сцена механик ---------- */
  const sec = $('#mechanics-3d'), cards = $$('.card', sec), slides = $$('.slide', sec), dots = $$('.dot', sec);
  const prev = $('.prev', sec), next = $('.next', sec), scene = $('.scene', sec);
  const N = cards.length;
  let target = 0, cur = 0, active = -1, raf = 0;
  const ease = t => t * t * (3 - 2 * t);
  const fromScroll = () => {
    const total = sec.offsetHeight - innerHeight;
    const t = clamp(-sec.getBoundingClientRect().top / Math.max(1, total), 0, 1);
    const raw = t * (N - 1), i = Math.floor(raw), f = raw - i;
    return i >= N - 1 ? N - 1 : i + ease(clamp((f - 0.22) / 0.56, 0, 1));
  };
  const setActive = i => {
    if (i === active) return; active = i;
    slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', String(k !== i)); });
    dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    prev.disabled = i === 0; next.disabled = i === N - 1;
  };
  const layout = () => {
    const w = scene.clientWidth, mobile = w < 620;
    const R = mobile ? w * 1.05 : w * 0.78, step = mobile ? 0.62 : 0.5;
    for (let k = 0; k < N; k++) {
      const d = k - cur, ad = Math.abs(d), a = d * step;
      const x = Math.sin(a) * R, z = (Math.cos(a) - 1) * R - ad * (mobile ? 40 : 90), y = (mobile ? 10 : 18) * ad;
      const rot = -a * (180 / Math.PI) * 0.92, s = 1 - Math.min(ad, 3) * 0.05;
      const c = cards[k];
      c.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + rot.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
      c.style.opacity = (1 - clamp(ad - 1.7, 0, 1)).toFixed(3);
      c.style.zIndex = String(100 - Math.round(ad * 10));
      const br = 1 - Math.min(ad, 2) * 0.24;
      c.style.filter = ad < 0.02 ? 'none' : 'brightness(' + br.toFixed(2) + ') saturate(' + (1 - Math.min(ad, 2) * 0.15).toFixed(2) + ')';
      c.style.setProperty('--glare', clamp(1 - ad * 1.5, 0, 1).toFixed(2));
      c.style.setProperty('--sheen', (100 + d * 160).toFixed(0) + '%');
      c.classList.toggle('on', ad < 0.5);
      c.style.pointerEvents = ad > 2.2 ? 'none' : '';
    }
    setActive(clamp(Math.round(cur), 0, N - 1));
  };
  let lastT = 0;
  const tick = t => {
    const dt = lastT ? Math.min(0.25, (t - lastT) / 1000) : 1 / 60; lastT = t;
    const diff = target - cur;
    cur = Math.abs(diff) < 0.001 || reduce ? target : cur + diff * (1 - Math.exp(-dt / 0.11));
    layout();
    if (cur !== target) raf = requestAnimationFrame(tick); else { raf = 0; lastT = 0; }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const go = i => {
    i = clamp(i, 0, N - 1);
    const total = sec.offsetHeight - innerHeight;
    const top = sec.getBoundingClientRect().top + scrollY + (i / (N - 1)) * total + 2;
    scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };
  dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.go)));
  prev.addEventListener('click', () => go(active - 1));
  next.addEventListener('click', () => go(active + 1));
  cards.forEach(c => c.addEventListener('click', () => { const i = +c.dataset.i; if (i !== active) go(i); }));
  let sx = 0, sy = 0, st = 0;
  scene.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
  scene.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3 && Date.now() - st < 800) go(active + (dx < 0 ? 1 : -1));
  }, { passive: true });
  addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const r = sec.getBoundingClientRect(); if (r.top > 10 || r.bottom < innerHeight - 10) return;
    e.preventDefault(); go(active + (e.key === 'ArrowRight' ? 1 : -1));
  });

  /* ---------- прокрутка: прогресс, шапка, параллакс ---------- */
  const par = reduce ? [] : $$('[data-par]'), heroCopy = $('.hero-copy');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', (h > 0 ? y / h : 0).toFixed(4));
    hdr.classList.toggle('solid', y > 30);
    if (y < innerHeight * 1.2) {
      par.forEach(el => { el.style.transform = 'translate3d(0,' + (y * +el.dataset.par).toFixed(1) + 'px,0)' + (el.classList.contains('hero-bg') ? ' scale(' + (1.04 + y / innerHeight * 0.06).toFixed(3) + ')' : ''); });
      if (heroCopy && !reduce) { heroCopy.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)'; heroCopy.style.opacity = String(clamp(1 - y / (innerHeight * 0.85), 0, 1).toFixed(3)); }
    }
    target = fromScroll(); kick();
    markNav();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { onScroll(); layout(); });
  target = cur = fromScroll(); layout(); onScroll();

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
      if (!reduce) {
        fill.style.width = '0px';
        const gio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fill.style.width = ''; gio.disconnect(); } }), { threshold: 0.3 });
        gio.observe(goalBox);
      }
    }
  }

  /* ---------- искры костра и светлячки ---------- */
  const cv = $('#sparks');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, parts = [], run = true, last = 0;
    const count = () => innerWidth < 700 ? 22 : 46;
    const spawn = (p, init) => {
      const fly = Math.random() < 0.35;
      p.fly = fly; p.x = Math.random() * W;
      p.y = init ? Math.random() * H : fly ? Math.random() * H : H + 10;
      p.r = fly ? 1.2 + Math.random() * 1.6 : 0.8 + Math.random() * 1.8;
      p.vy = fly ? (Math.random() - 0.5) * 0.15 : -(0.35 + Math.random() * 0.9);
      p.vx = (Math.random() - 0.5) * 0.3; p.life = 0; p.max = fly ? 400 + Math.random() * 500 : 260 + Math.random() * 380;
      p.ph = Math.random() * 6.28; p.hue = fly ? 70 + Math.random() * 25 : 18 + Math.random() * 26;
      return p;
    };
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = count(); while (parts.length < n) parts.push(spawn({}, true)); parts.length = n;
    };
    const frame = t => {
      if (!run) return;
      const dt = Math.min(3, (t - (last || t)) / 16.7); last = t;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        p.life += dt; p.ph += 0.03 * dt;
        p.x += (p.vx + Math.sin(p.ph) * (p.fly ? 0.35 : 0.25)) * dt; p.y += p.vy * dt;
        const k = p.life / p.max, a = (p.fly ? (0.5 + 0.5 * Math.sin(p.ph * 2.2)) : 1) * Math.sin(Math.PI * Math.min(1, k)) * (p.fly ? 0.75 : 0.85);
        if (k >= 1 || p.y < -20) { spawn(p, false); continue; }
        const rr = p.r * (p.fly ? 5 : 4);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr);
        g.addColorStop(0, 'hsla(' + p.hue + ',100%,' + (p.fly ? 70 : 65) + '%,' + a.toFixed(3) + ')');
        g.addColorStop(0.35, 'hsla(' + p.hue + ',100%,55%,' + (a * 0.35).toFixed(3) + ')');
        g.addColorStop(1, 'hsla(' + p.hue + ',100%,50%,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(frame);
    };
    resize(); addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => { run = !document.hidden; last = 0; if (run) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  }
})();
