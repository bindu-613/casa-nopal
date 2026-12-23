/* Casa Nopal v2: interactions. Lenis for smooth scroll, everything else hand-written. */
(() => {
  const d = document, root = d.documentElement, $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  /* Smooth scroll */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1, anchors: { offset: -110 } });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }

  /* Intro */
  const ready = () => d.body.classList.add('is-ready');
  if (root.classList.contains('intro')) {
    lenis?.stop();
    setTimeout(() => { root.classList.add('intro-out'); setTimeout(ready, 200); }, 1700);
    setTimeout(() => { root.classList.remove('intro', 'intro-out'); lenis?.start(); try { sessionStorage.setItem('cn-intro', '1'); } catch {} }, 2900);
  } else requestAnimationFrame(() => requestAnimationFrame(ready));

  /* Papel picado */
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const dia = (x, y, s) => `M${x} ${y - s}L${x + s} ${y}L${x} ${y + s}L${x - s} ${y}Z`;
  const flagPaths = [
    () => { let p = 'M2 6H56V54'; for (let x = 56; x > 2; x -= 6) p += `L${x - 3} 62L${x - 6} 54`; p += 'Z'; return p + circ(29, 28, 7) + circ(29, 14, 3) + circ(29, 42, 3) + circ(15, 28, 3) + circ(43, 28, 3) + dia(12, 14, 3) + dia(46, 14, 3) + dia(12, 44, 3) + dia(46, 44, 3); },
    () => { let p = 'M2 6H56V56'; for (let x = 56; x > 2; x -= 9) p += `Q${x - 4.5} 66 ${x - 9} 56`; p += 'Z'; return p + dia(29, 30, 10) + dia(29, 30, 4).replace('M', 'M') + circ(13, 16, 2.5) + circ(45, 16, 2.5) + circ(13, 46, 2.5) + circ(45, 46, 2.5) + circ(29, 12, 2) + circ(29, 50, 2); },
    () => { let p = 'M2 6H56V54'; for (let x = 56; x > 2; x -= 6) p += `L${x - 3} 62L${x - 6} 54`; p += 'Z'; let h = ''; for (let a = 0; a < 8; a++) { const r = a * Math.PI / 4; h += circ(29 + Math.cos(r) * 11, 30 + Math.sin(r) * 11, 3); } return p + h + circ(29, 30, 4) + dia(10, 12, 2.5) + dia(48, 12, 2.5); },
  ];
  const colors = ['#9b2c1f', '#e3a13b', '#efa3bf', '#5f7563', '#1e1611'];
  $$('[data-picado]').forEach(el => {
    const n = Math.ceil(innerWidth / 56) + 2; let h = '';
    const pal = el.classList.contains('picado--overlay') ? ['#f5ecdd', '#e3a13b', '#efa3bf', '#f5ecdd'] : colors;
    for (let i = 0; i < n; i++) h += `<span class="flag" style="--i:${i};--c:${pal[i % pal.length]}"><svg viewBox="0 0 58 68"><path fill-rule="evenodd" d="${flagPaths[i % 3]()}"/></svg></span>`;
    el.innerHTML = h;
  });

  /* Word split */
  let wi = 0;
  const splitNode = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = d.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return; if (/^\s+$/.test(part)) { frag.append(' '); return; }
        const w = d.createElement('span'); w.className = 'w'; const i = d.createElement('span'); i.textContent = part; i.style.setProperty('--d', wi++); w.append(i); frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== 'BR' && !n.classList.contains('dot')) splitNode(n);
  });
  $$('[data-split],[data-scrub]').forEach(el => { wi = 0; el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim()); splitNode(el); $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true')); });

  /* Reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: .1 });
  $$('[data-reveal],[data-split]').forEach(el => io.observe(el));

  /* Pill header */
  const pill = $('[data-header]'); let lastY = scrollY;
  const onPill = y => { if (d.body.classList.contains('menu-open')) return; if (y > 300 && y > lastY + 3) pill.classList.add('is-hidden'); else if (y < lastY - 3) pill.classList.remove('is-hidden'); lastY = y; };

  /* Overlay menu */
  const mBtn = $('.pill-menu'), ov = $('#overlay'), ovImg = $('.overlay-img img');
  const setMenu = open => {
    mBtn.setAttribute('aria-expanded', open); $('.pill-menu-label').textContent = open ? 'Close' : 'Menu';
    $$('main, footer, .cookie').forEach(el => { el.inert = open; });
    if (open) { ov.hidden = false; requestAnimationFrame(() => ov.classList.add('is-open')); lenis?.stop(); pill.classList.remove('is-hidden'); setTimeout(() => $('.overlay-nav a')?.focus({ preventScroll: true }), 350); }
    else { ov.classList.remove('is-open'); setTimeout(() => { ov.hidden = true; }, 900); lenis?.start(); mBtn.focus({ preventScroll: true }); }
    d.body.classList.toggle('menu-open', open);
  };
  mBtn?.addEventListener('click', () => setMenu(mBtn.getAttribute('aria-expanded') !== 'true'));
  d.addEventListener('keydown', e => {
    if (mBtn.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') { setMenu(false); return; }
    if (e.key === 'Tab') { const f = [...$$('.pill a, .pill button'), ...$$('.overlay a')]; const i = f.indexOf(d.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  $$('.overlay-nav a').forEach(a => a.addEventListener('mouseenter', () => { if (ovImg.src.endsWith(a.dataset.img)) return; ovImg.style.opacity = 0; setTimeout(() => { ovImg.src = a.dataset.img; ovImg.style.opacity = 1; }, 180); }));

  /* Hero image trail */
  const trail = $('[data-trail]');
  if (trail && fine && !reduce) {
    const imgs = trail.dataset.trailImgs.split(','); let k = 0, lx = -999, ly = -999, z = 1;
    const spawn = (x, y) => { const im = d.createElement('img'); im.src = imgs[k++ % imgs.length]; im.alt = ''; im.className = 'trail-img'; im.style.left = x + 'px'; im.style.top = y + 'px'; im.style.zIndex = 1 + (z++ % 40); im.style.setProperty('--r', (Math.random() * 16 - 8).toFixed(1) + 'deg'); trail.append(im); setTimeout(() => im.remove(), 1350); };
    trail.addEventListener('mouseenter', () => imgs.forEach(s => { const p = new Image(); p.src = s; }), { once: true });
    trail.addEventListener('mousemove', e => { const r = trail.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; if (Math.hypot(x - lx, y - ly) > 110) { spawn(x, y); lx = x; ly = y; } });
  }

  /* Scroll scenes */
  const expands = $$('[data-expand]'), scrubs = $$('[data-scrub]'), carta = $('[data-carta]'), tHome = $('.ticket--home');
  const par = reduce ? [] : $$('[data-parallax]');
  const frame = () => {
    const vh = innerHeight;
    if (!reduce) expands.forEach(s => {
      const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const p = clamp(-r.top / (r.height - vh)); const e = easeOut(clamp(p / .6));
      const m = s.querySelector('.expand-media'), c = s.querySelector('.expand-sticky');
      m.style.setProperty('--ix', (30 * (1 - e)).toFixed(2) + '%'); m.style.setProperty('--iy', (22 * (1 - e)).toFixed(2) + '%'); m.style.setProperty('--rr', (8 * (1 - e)).toFixed(1) + 'px'); m.style.setProperty('--s', (1.25 - .25 * e).toFixed(3));
      c.style.setProperty('--o', clamp((p - .5) / .3).toFixed(3));
    });
    scrubs.forEach(s => {
      const r = s.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      const ws = s._ws || (s._ws = $$('.w>span', s)); const p = clamp((vh * .85 - r.top) / (r.height + vh * .35));
      const lit = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < lit || reduce));
    });
    par.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; const k = parseFloat(el.dataset.parallax) || .1; el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * -k).toFixed(1)}px,0)`; });
    if (carta && !reduce) { const r = carta.getBoundingClientRect(); const c = clamp((r.top + r.height / 2) / vh, -.5, 1.5); carta.style.setProperty('--rot', (-2 - c * 5).toFixed(2) + 'deg'); carta.style.setProperty('--ty', ((c - .5) * 60).toFixed(1) + 'px'); }
    if (tHome && !reduce) { const r = tHome.getBoundingClientRect(); tHome.style.setProperty('--ty', (((r.top + r.height / 2) / vh - .5) * 50).toFixed(1) + 'px'); }
  };
  let ticking = false;
  const onScroll = () => { onPill(scrollY); if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } };
  if (lenis) lenis.on('scroll', onScroll); else addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll); frame();

  /* Magnetic */
  if (fine && !reduce) $$('[data-magnetic]').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; }); b.addEventListener('mouseleave', () => { b.style.transform = ''; }); });

  /* Hover preview for dish lists */
  const prev = $('.cursor-preview'), prevImg = prev && $('img', prev);
  if (prev && fine) {
    let x = 0, y = 0, cx = 0, cy = 0, raf, on = false;
    const loop = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; prev.style.transform = `translate3d(${cx + 34}px,${cy - 140}px,0) rotate(${((x - cx) * .06).toFixed(2)}deg)`; if (on || Math.abs(x - cx) > .5) raf = requestAnimationFrame(loop); };
    $$('[data-preview]').forEach(a => {
      if (!a.dataset.preview) return;
      a.addEventListener('mouseenter', e => { prevImg.src = a.dataset.preview; if (!on) { x = cx = e.clientX; y = cy = e.clientY; } on = true; prev.classList.add('is-on'); cancelAnimationFrame(raf); loop(); });
      a.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
      a.addEventListener('mouseleave', () => { on = false; prev.classList.remove('is-on'); });
    });
  }

  /* Menu tabs + filter */
  const tabs = $$('.mbar-tabs a');
  if (tabs.length) {
    const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tabs.forEach(t => t.classList.toggle('is-active', t.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
    tabs.forEach(t => { const s = $(t.getAttribute('href')); if (s) spy.observe(s); });
    $$('.mbar-filter button').forEach(b => b.addEventListener('click', () => {
      $$('.mbar-filter button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const f = b.dataset.filter; let shown = 0;
      $$('.mrows li').forEach(li => { const t = li.dataset.tags.split('|'); const ok = f === 'All' || t.includes(f) || (f === 'Vegetarian' && t.includes('Vegan')); li.hidden = !ok; if (ok) { shown++; li.classList.add('is-in'); } });
      $$('.msec').forEach(s => { s.hidden = !$$('.mrows li:not([hidden])', s).length; });
      $('.menu-empty').hidden = shown > 0; lenis?.resize();
    }));
  }

  /* Journal filter */
  $$('.cat-filter button').forEach(b => b.addEventListener('click', () => {
    $$('.cat-filter button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.blog .pcard, .blog .feature').forEach(c => { c.hidden = b.dataset.cat !== 'All' && c.dataset.cat !== b.dataset.cat; c.classList.add('is-in'); });
  }));

  /* Experiences slider */
  const track = $('[data-slider]'), bar = $('[data-slide-bar]');
  if (track) {
    const upd = () => { const max = track.scrollWidth - track.clientWidth; const w = track.clientWidth / track.scrollWidth; bar.style.width = (w * 100) + '%'; bar.style.transform = `translateX(${max ? (track.scrollLeft / max) * ((1 - w) / w) * 100 : 0}%)`; };
    track.addEventListener('scroll', upd, { passive: true }); upd();
    $$('[data-slide]').forEach(b => b.addEventListener('click', () => { const c = track.firstElementChild; track.scrollBy({ left: (+b.dataset.slide) * (c.offsetWidth + 18), behavior: 'smooth' }); }));
  }

  /* Footer stamps */
  const sz = $('[data-stamps]');
  sz?.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const r = sz.getBoundingClientRect(); const s = d.createElement('span'); s.className = 'foot-stamp is-new'; s.innerHTML = $('.foot-stamp').innerHTML;
    s.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); s.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); s.style.setProperty('--r', (Math.random() * 30 - 15).toFixed(1) + 'deg'); s.style.opacity = (.35 + Math.random() * .5).toFixed(2);
    sz.append(s); const all = $$('.foot-stamp.is-new', sz); if (all.length > 14) all[0].remove();
  });

  /* Open status (Hyderabad time) */
  const HOURS = [['11:00', '22:00'], ['17:00', '23:00'], ['17:00', '23:00'], ['17:00', '23:00'], ['17:00', '23:30'], ['17:00', '24:00'], ['11:00', '24:00']];
  const P = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(P.weekday), min = +P.hour * 60 + +P.minute;
  const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const fmt = m => { const h = Math.floor(m / 60) % 24, mm = m % 60; return h === 0 ? 'midnight' : `${((h + 11) % 12) + 1}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`; };
  const [o, c] = HOURS[day].map(toMin); const open = min >= o && min < c;
  const txt = open ? `Open now · until ${fmt(c)}` : min < o ? `Closed · opens today at ${fmt(o)}` : `Closed · opens ${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][(day + 1) % 7]} at ${fmt(toMin(HOURS[(day + 1) % 7][0]))}`;
  $$('[data-open-status]').forEach(el => { el.textContent = txt; el.classList.toggle('is-open', open); });
  $$(`.hours li[data-day="${day}"]`).forEach(li => li.classList.add('is-today'));

  /* Dates */
  const t = new Date(); const iso = new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $$('[data-min-today]').forEach(i => { i.min = iso; if (!i.value && i.closest('.ticket')) i.value = iso; });

  /* Radio chips */
  d.addEventListener('click', e => { const b = e.target.closest('[role=radio]'); if (!b || b.closest('[data-booking]')) return; const g = b.closest('[role=radiogroup]'); $$('[role=radio]', g).forEach(x => x.setAttribute('aria-checked', x === b)); });
  $$('[data-pick-package]').forEach(a => a.addEventListener('click', () => { const s = $('#c-package'); if (s) s.value = a.dataset.pickPackage; }));

  /* Forms */
  const validate = f => { let ok = true; $$('[required]', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)) || (i.type === 'number' && i.min && +i.value < +i.min); i.classList.toggle('is-invalid', bad); i.setAttribute('aria-invalid', bad); if (bad && ok) { i.focus(); ok = false; } }); return ok; };
  $$('[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const msg = $('.form-msg', f); msg.className = 'form-msg';
    if (!validate(f)) { msg.textContent = 'Please check the highlighted fields.'; msg.classList.add('err'); return; }
    if (f.company_website?.value) return;
    const data = Object.fromEntries(new FormData(f)); delete data.company_website;
    $$('[data-radio]', f).forEach(g => { data[g.dataset.radio] = $('[aria-checked=true]', g)?.dataset.value; });
    const kind = f.dataset.form; const log = store.get('cn-submissions') || []; log.push({ kind, at: new Date().toISOString(), ...data }); store.set('cn-submissions', log);
    if (kind === 'newsletter') { msg.textContent = '¡Gracias! Demo signup saved in this browser only. No email sent.'; msg.classList.add('ok'); f.reset(); return; }
    const first = (data.name || '').split(' ')[0];
    const body = kind === 'catering'
      ? `<span class="stamp">¡Recibido!</span><h3>Gracias, ${first}</h3><p>We have your ${(data.eventType || 'event').toLowerCase()} enquiry for ${data.guests} guests on ${new Date(data.date + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}. This is a local demo enquiry only. No message or email was sent.</p><p><strong>Reference CN-E${Math.random().toString(36).slice(2, 6).toUpperCase()}</strong></p>`
      : `<span class="stamp">¡Enviado!</span><h3>Demo saved</h3><p>Thanks, ${first}. This message is saved in your browser only. No email was sent.</p>`;
    const edge = $('.ticket-edge', f)?.outerHTML || '';
    f.innerHTML = `${edge}<div class="form-sent" tabindex="-1">${body}</div>`; $('.form-sent', f).focus();
  }));
  d.addEventListener('input', e => { if (e.target.classList?.contains('is-invalid')) { e.target.classList.remove('is-invalid'); e.target.removeAttribute('aria-invalid'); } });

  /* Table order (QR) */
  $$('[data-add-order]').forEach(b => b.addEventListener('click', () => { const o = store.get('cn-table-order') || []; o.push({ name: b.dataset.name, price: +b.dataset.price }); store.set('cn-table-order', o); const m = b.nextElementSibling; m.textContent = `Added. ${o.length} item${o.length > 1 ? 's' : ''} on your table's order, ₹${o.reduce((s, x) => s + x.price, 0).toLocaleString('en-IN')}.`; m.className = 'form-msg ok'; }));

  /* Copy, map */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Link copied'; } catch { b.textContent = b.dataset.copy; } }));
  $$('[data-map-load]').forEach(b => b.addEventListener('click', () => { const m = b.closest('[data-map]'); const f = d.createElement('iframe'); f.src = b.dataset.src; f.title = 'Map showing Casa Nopal on Road No. 36'; f.loading = 'lazy'; m.prepend(f); m.classList.add('is-live'); }));

  /* Cookie consent */
  const ck = $('[data-cookie]');
  if (ck) {
    const prefs = $('[data-cookie-prefs]', ck), save = $('[data-cookie-save]', ck);
    const show = () => { ck.hidden = false; requestAnimationFrame(() => ck.classList.add('is-in')); };
    const hide = () => { ck.classList.remove('is-in'); setTimeout(() => { ck.hidden = true; }, 600); };
    const set = (analytics, marketing) => { store.set('cn-consent', { essential: true, analytics, marketing, at: new Date().toISOString() }); d.dispatchEvent(new CustomEvent('consent', { detail: { analytics, marketing } })); hide(); };
    if (!store.get('cn-consent')) setTimeout(show, root.classList.contains('intro') ? 3400 : 1000);
    $('[data-cookie-accept]', ck).addEventListener('click', () => set(true, true));
    $('[data-cookie-reject]', ck).addEventListener('click', () => set(false, false));
    $('[data-cookie-custom]', ck).addEventListener('click', e => { prefs.hidden = !prefs.hidden; save.hidden = prefs.hidden; e.target.textContent = prefs.hidden ? 'Preferences' : 'Hide'; });
    save.addEventListener('click', () => set($('[name=analytics]', ck).checked, $('[name=marketing]', ck).checked));
    $$('[data-cookie-open]').forEach(b => b.addEventListener('click', () => { const c = store.get('cn-consent'); if (c) { $('[name=analytics]', ck).checked = c.analytics; $('[name=marketing]', ck).checked = c.marketing; } prefs.hidden = false; save.hidden = false; show(); }));
  }
})();

