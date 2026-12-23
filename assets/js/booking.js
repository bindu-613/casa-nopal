/* Casa Nopal: reservation module */
(() => {
  const root = document.querySelector('[data-booking]'); if (!root) return;
  const $ = (s, c = root) => c.querySelector(s), $$ = (s, c = root) => [...c.querySelectorAll(s)];
  const form = $('form'), steps = $$('.booking-steps li');
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const HOURS = [['11:00', '22:00'], ['17:00', '23:00'], ['17:00', '23:00'], ['17:00', '23:00'], ['17:00', '23:30'], ['17:00', '24:00'], ['11:00', '24:00']];
  const q = new URLSearchParams(location.search);
  const state = { guests: Math.min(8, Math.max(1, +q.get('guests') || 2)), date: q.get('date') || '', time: q.get('time') || '', seating: 'Dining room' };
  const pad = n => String(n).padStart(2, '0');
  const isoOf = dt => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  const fmtTime = t => { const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? 'am' : 'pm'}`; };
  const fmtDate = iso => new Date(iso + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
  const ny = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])); return { iso: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute }; };

  /* Party size */
  const setGuests = n => { state.guests = n; $$('[data-guests] [role=radio]').forEach(b => b.setAttribute('aria-checked', +b.dataset.value === n)); renderSlots(); };
  $$('[data-guests] [role=radio]').forEach(b => b.addEventListener('click', () => setGuests(+b.dataset.value)));

  /* Seating */
  $$('[data-seating] [role=radio]').forEach(b => b.addEventListener('click', () => { state.seating = b.dataset.value; $$('[data-seating] [role=radio]').forEach(x => x.setAttribute('aria-checked', x === b)); }));

  /* Dates: next 30 days */
  const strip = $('[data-dates]'); const now = ny(); const start = new Date(now.iso + 'T12:00');
  const dates = Array.from({ length: 30 }, (_, i) => { const dt = new Date(start); dt.setDate(dt.getDate() + i); return dt; });
  if (!dates.some(dt => isoOf(dt) === state.date)) state.date = isoOf(dates[0]);
  strip.innerHTML = dates.map((dt, i) => `<button type="button" role="radio" aria-checked="false" data-value="${isoOf(dt)}" aria-label="${fmtDate(isoOf(dt))}"><small>${i === 0 ? 'Today' : i === 1 ? 'Tmrw' : DAYS[dt.getDay()]}</small><strong>${dt.getDate()}</strong><small>${dt.toLocaleDateString('en-US', { month: 'short' })}</small></button>`).join('');
  const setDate = iso => { state.date = iso; $$('button', strip).forEach(b => b.setAttribute('aria-checked', b.dataset.value === iso)); renderSlots(); };
  strip.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setDate(b.dataset.value); });

  /* Time slots */
  const slotsEl = $('[data-slots]'), countEl = $('[data-slot-count]'), next = $('[data-next]');
  function slotsFor(iso) {
    const day = new Date(iso + 'T12:00').getDay(); const [o, c] = HOURS[day].map(t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; });
    const out = [];
    for (let m = o; m <= c - 75; m += 30) { if (o === 660 && m >= 900 && m < 1020) continue; out.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`); }
    return out;
  }
  function renderSlots() {
    const n = ny(); const list = slotsFor(state.date);
    let open = 0;
    slotsEl.innerHTML = list.map(t => {
      const [h, m] = t.split(':').map(Number); const mins = h * 60 + m;
      const past = state.date === n.iso && mins < n.min + 30;
      const prime = mins >= 1140 && mins <= 1230 ? .28 : 0; const big = state.guests >= 6 ? .25 : state.guests >= 4 ? .1 : 0;
      const full = !past && hash(state.date + t + state.guests) < .18 + prime + big;
      const ok = !past && !full; if (ok) open++;
      return `<button type="button" role="radio" aria-checked="${ok && t === state.time}" data-value="${t}"${ok ? '' : ' disabled'} aria-label="${fmtTime(t)}${full ? ', fully booked' : past ? ', unavailable' : ''}">${fmtTime(t).replace(':00', '')}</button>`;
    }).join('') || '';
    if (!open) slotsEl.insertAdjacentHTML('beforeend', `<p class="slots-empty">No tables left for ${state.guests} on this date. Try another day, or walk in: the bar is always first come, first served.</p>`);
    countEl.textContent = open ? `· ${open} available` : '';
    if (!$$('[aria-checked=true]', slotsEl).length) state.time = '';
    next.disabled = !state.time;
  }
  slotsEl.addEventListener('click', e => { const b = e.target.closest('button:not(:disabled)'); if (!b) return; state.time = b.dataset.value; $$('button', slotsEl).forEach(x => x.setAttribute('aria-checked', x === b)); next.disabled = false; });

  /* Steps */
  const go = n => {
    $$('[data-pane]').forEach(p => { p.hidden = +p.dataset.pane !== n; });
    steps.forEach((s, i) => { s.classList.toggle('is-active', i === n - 1); s.classList.toggle('is-done', i < n - 1); });
    const top = root.getBoundingClientRect().top + scrollY - 100; if (scrollY > top) scrollTo({ top, behavior: 'smooth' });
  };
  next.addEventListener('click', () => {
    $('[data-summary]').innerHTML = `Table for <strong>${state.guests}</strong> on <strong>${fmtDate(state.date)}</strong> at <strong>${fmtTime(state.time)}</strong>, ${state.seating.toLowerCase()}.`;
    go(2); $('#b-name').focus({ preventScroll: true });
  });
  $('[data-back]').addEventListener('click', () => go(1));
  $('[data-restart]').addEventListener('click', () => { form.reset(); go(1); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('[data-pane="2"] .form-msg'); let ok = true;
    $$('[data-pane="2"] [required]').forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)) || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 7); i.classList.toggle('is-invalid', bad); i.setAttribute('aria-invalid', bad); if (bad && ok) { i.focus(); ok = false; } });
    if (!ok) { msg.textContent = 'Please check the highlighted fields.'; msg.className = 'form-msg err'; return; }
    msg.textContent = '';
    const data = Object.fromEntries(new FormData(form));
    const ref = 'CN-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const booking = { ref, ...state, name: data.name, email: data.email, phone: data.phone, occasion: data.occasion, notes: data.notes, sms: !!data.sms, at: new Date().toISOString() };
    try { const l = JSON.parse(localStorage.getItem('cn-bookings') || '[]'); l.push(booking); localStorage.setItem('cn-bookings', JSON.stringify(l)); } catch {}
    $('[data-done-text]').textContent = `Thanks, ${data.name.split(' ')[0]}. This demo booking is saved in your browser only. No real table is reserved and no email was sent.`;
    $('[data-done-list]').innerHTML = [['Reference', ref], ['Date', fmtDate(state.date)], ['Time', fmtTime(state.time)], ['Guests', state.guests], ['Seating', state.seating], ...(data.occasion ? [['Occasion', data.occasion]] : [])].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    const [h, m] = state.time.split(':').map(Number); const dt = state.date.replace(/-/g, '');
    const end = `${pad(h + 2)}${pad(m)}00`;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Casa Nopal//Reservations//EN', 'BEGIN:VEVENT', `UID:${ref}@casanopal.in`, `DTSTART;TZID=Asia/Kolkata:${dt}T${pad(h)}${pad(m)}00`, `DTEND;TZID=Asia/Kolkata:${dt}T${end}`, `SUMMARY:Dinner at Casa Nopal (${state.guests})`, 'LOCATION:Road No. 36\\, Jubilee Hills\\, Hyderabad\\, Telangana 500033', `DESCRIPTION:Reservation ${ref}. Table for ${state.guests}. Call +91 40 0000 0147 to change.`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    $('[data-ics]').href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
    go(3); $('[data-pane="3"]').focus({ preventScroll: true });
  });

  setGuests(state.guests); setDate(state.date);
  if (state.time) { const b = $(`[data-value="${state.time}"]:not(:disabled)`, slotsEl); if (b) b.click(); }
})();

