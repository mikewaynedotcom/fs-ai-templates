/* eslint-disable */
// @ts-nocheck
// Interactions and editable data for the template. Runs in the browser only.
export function initSite(signal?: AbortSignal): () => void {
  const on = (t, e, f, o = {}) => t.addEventListener(e, f, { ...o, signal });
  /* ============================================================
     CONTENT: edit these two lists to change the products and plans.
     kind picks the little page drawing: week, list, meal, budget, habit, notes.
     To use a photo instead, give a product an image: "file.webp".
     ============================================================ */
  const products = [
    { name: 'The Sunday Reset', note: 'A one-page plan for the whole week, with room for the little things.', price: '$9', kind: 'week', tint: '#ffcac4' },
    { name: 'Meal Plan & Grocery List', note: 'Seven dinners on the left, the shopping list on the right.', price: '$7', kind: 'meal', tint: '#ffe7a3' },
    { name: 'Monthly Money Check-In', note: 'Bills, due dates and what is left over, all on one sheet.', price: '$9', kind: 'budget', tint: '#d9e8c8' },
    { name: 'Habit Tracker', note: 'Thirty-one small circles for the things you want to keep doing.', price: '$5', kind: 'habit', tint: '#f6d5e4' },
    { name: 'Brain Dump Pages', note: 'Write it all down, then sort it into today, later and never.', price: '$5', kind: 'list', tint: '#cfe2ee' },
    { name: 'Gratitude Journal', note: 'Three lines a night. That is the whole practice.', price: '$7', kind: 'notes', tint: '#ffe7a3' },
    { name: 'Holiday Planner', note: 'Gifts, menus and who is bringing what, in one place.', price: '$9', kind: 'list', tint: '#ffcac4' },
    { name: 'School Year Organizer', note: 'Schedules, pickup times and forms that need a signature.', price: '$9', kind: 'week', tint: '#d9e8c8' }
  ];
  const plans = [
    { name: 'One planner', detail: 'Any single download', price: '$5 – $9' },
    { name: 'The starter bundle', detail: 'Any four planners', price: '$24', was: '$32' },
    { name: 'The whole shelf', detail: 'Every planner, plus new ones as they come out', price: '$49', was: '$66' }
  ];

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Small page drawings, one per kind */
  const ink = 'var(--ink)', red = 'var(--accent)';
  const lines = (n, y0, step, x1 = 18, x2 = 82) => Array.from({ length: n }, (_, i) => `M${x1} ${y0 + i * step}H${x2}`).join('');
  const drawings = {
    week: `<path d="${lines(6, 34, 11)}" stroke="${ink}" stroke-opacity=".3" stroke-width="1.5"/><path d="M18 22h34" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><path d="m19 31 3 3 6-7m-9 15 3 3 6-7" stroke="${red}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    list: `<path d="M18 22h40" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>${[34, 48, 62, 76, 90].map((y, i) => `<rect x="18" y="${y - 6}" width="8" height="8" rx="2" fill="none" stroke="${ink}" stroke-width="1.6"/><path d="M32 ${y - 2}h${40 - i * 4}" stroke="${ink}" stroke-opacity=".35" stroke-width="1.6"/>`).join('')}<path d="m17 31 4 4 8-9" stroke="${red}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    meal: `<path d="M18 22h30" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><path d="M50 30v66" stroke="${ink}" stroke-opacity=".25" stroke-width="1.5"/><path d="${lines(6, 36, 10, 18, 44)}${lines(6, 36, 10, 56, 82)}" stroke="${ink}" stroke-opacity=".3" stroke-width="1.5"/><circle cx="70" cy="22" r="6" fill="${red}"/>`,
    budget: `<path d="M18 22h36" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>${[[60, 1], [44, .5], [52, .5], [30, 1]].map(([w, o], i) => `<rect x="18" y="${36 + i * 14}" width="${w}" height="7" rx="3.5" fill="${o === 1 ? red : ink}" fill-opacity="${o === 1 ? 1 : .35}"/>`).join('')}<path d="M18 96h64" stroke="${ink}" stroke-opacity=".3" stroke-width="1.5"/>`,
    habit: `<path d="M18 22h36" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${22 + (i % 6) * 11.5}" cy="${38 + Math.floor(i / 6) * 12}" r="4" fill="${i < 17 ? red : 'none'}" stroke="${i < 17 ? 'none' : ink}" stroke-opacity=".4" stroke-width="1.4"/>`).join('')}`,
    notes: `<path d="M18 22h44" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><path d="${lines(7, 36, 9)}" stroke="${ink}" stroke-opacity=".28" stroke-width="1.5"/><path d="M60 88c4-6 12-6 12 0s-12 10-12 10-12-4-12-10 8-6 12 0" fill="${red}"/>`
  };
  const page = kind => `<svg viewBox="0 0 100 112" aria-hidden="true"><rect x="7" y="9" width="86" height="100" rx="6" fill="#00000014"/><rect x="4" y="4" width="86" height="100" rx="6" fill="var(--paper)"/>${drawings[kind] || drawings.notes}</svg>`;

  const tilts = ['-4deg', '3deg', '-2deg', '5deg'];
  $('#cards').innerHTML = products.map((p, i) => `
    <article class="card">
      <div class="thumb" style="--tint:${esc(p.tint)};--tilt:${tilts[i % 4]}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">` : page(p.kind)}</div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.note)}</p>
      <b>${esc(p.price)}</b>
    </article>`).join('');

  $('#plans').innerHTML = plans.map(p => `
    <a class="plan" href="#top">
      <div><b>${esc(p.name)}</b><span>${esc(p.detail)}</span></div>
      <div class="price"><b>${p.was ? `<s>${esc(p.was)}</s>` : ''}${esc(p.price)}</b></div>
      <span class="round" aria-hidden="true"><svg class="icon"><use href="#arrow"/></svg></span>
    </a>`).join('');

  /* Product row controls */
  const cards = $('#cards'), prev = $('.prev'), next = $('.next'), all = $('#all');
  const step = () => cards.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(cards).columnGap || 0);
  const sync = () => {
    const showAll = cards.classList.contains('all');
    prev.disabled = showAll || cards.scrollLeft < 8;
    next.disabled = showAll || cards.scrollLeft + cards.clientWidth > cards.scrollWidth - 8;
  };
  prev.onclick = () => cards.scrollBy({ left: -step(), behavior: 'smooth' });
  next.onclick = () => cards.scrollBy({ left: step(), behavior: 'smooth' });
  on(cards, 'scroll', sync, { passive: true });
  on(cards, 'keydown', e => {
    if (e.key === 'ArrowRight') { next.click(); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { prev.click(); e.preventDefault(); }
  });
  all.onclick = () => {
    const on = cards.classList.toggle('all');
    all.textContent = on ? 'Show fewer' : 'View all';
    all.setAttribute('aria-expanded', on);
    cards.scrollLeft = 0;
    sync();
  };
  const ro = new ResizeObserver(sync);
  ro.observe(cards);

  /* Phone menu */
  const toggle = $('.toggle'), links = $('#links');
  toggle.onclick = () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  links.onclick = e => { if (e.target.closest('a')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); } };

  return () => ro.disconnect();
}
