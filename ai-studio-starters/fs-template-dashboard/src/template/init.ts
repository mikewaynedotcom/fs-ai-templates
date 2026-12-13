/* eslint-disable */
// @ts-nocheck
// Interactions and editable data for the template. Runs in the browser only.
export function initDashboard(signal?: AbortSignal): () => void {
  const on = (t, e, f, o = {}) => t.addEventListener(e, f, { ...o, signal });
  /* ============================================================
     DATA: replace these lists with your own numbers.
     Money is whole dollars. Months are in order, oldest first.
     ============================================================ */
  const period = 'November 2026';
  const months = [
    ['May', 31200], ['Jun', 33800], ['Jul', 35100], ['Aug', 37900],
    ['Sep', 39400], ['Oct', 41250], ['Nov', 45600]
  ];
  const metrics = [
    { label: 'Active members', value: '1,482', delta: '+64', good: true, after: 'vs Oct', art: 'people' },
    { label: 'Cancellation rate', value: '3.6%', delta: '+0.8 pp', good: false, after: 'vs Oct', art: 'door', info: 'cancel' },
    { label: 'Course completion', value: '71%', delta: '+5%', good: true, after: 'of members who started', art: 'cap', info: 'complete' }
  ];
  const plans = [
    { name: 'Monthly', price: '$29 / month', members: 914, revenue: 26506, tint: '#3b5bdb' },
    { name: 'Annual', price: '$290 / year', members: 468, revenue: 11310, tint: '#5cc8a8' },
    { name: 'VIP', price: '$79 / month', members: 100, revenue: 7900, tint: '#f39b63' }
  ];
  const members = [
    { name: 'Dana Whitfield', plan: 'VIP', monthly: 79, renews: 'Dec 18', status: 'At risk', why: 'Has not logged in for 24 days.', color: '#7a4fd6' },
    { name: 'Keisha Morgan', plan: 'Monthly', monthly: 29, renews: 'Dec 20', status: 'Ready to upgrade', why: 'Finished every course module this month.', color: '#1f9d7a' },
    { name: 'Priya Natarajan', plan: 'Annual', monthly: 24, renews: 'Dec 22', status: 'Watch', why: 'Card on file expires before renewal.', color: '#d9772b' },
    { name: 'Lauren Brooks', plan: 'Monthly', monthly: 29, renews: 'Dec 27', status: 'At risk', why: 'Asked how to pause her membership.', color: '#c2412a' },
    { name: 'Tasha Greene', plan: 'VIP', monthly: 79, renews: 'Jan 3', status: 'Ready to upgrade', why: 'Booked three extra coaching calls.', color: '#3b5bdb' },
    { name: 'Mei Lin', plan: 'Annual', monthly: 24, renews: 'Jan 9', status: 'Watch', why: 'Completion dropped after week two.', color: '#0f7c8c' }
  ];
  const notes = [
    { title: 'Renewals coming up', text: '23 annual members renew in the next 30 days. Five of them have not opened the last two emails.' },
    { title: 'Week two drop-off', text: 'Most cancellations happen in the second week, right after the first live call.' },
    { title: 'VIP coaching', text: 'Members who book a coaching call stay about twice as long as members who don’t.' }
  ];
  const definitions = {
    revenue: 'Money members paid this month for their plans, with annual plans counted as one twelfth per month.',
    cancel: 'Members who cancelled this month, divided by members at the start of the month.',
    complete: 'Members who finished the course they started, out of everyone who started one.'
  };

  /* ============================================================
     Everything below draws the page from the data above.
     ============================================================ */
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;

  /* Headline */
  const last = months[months.length - 1][1], prior = months[months.length - 2][1];
  const change = (last - prior) / prior * 100;
  $('#period').textContent = period;
  $('#mrr').textContent = money(last);
  $('#mrr-delta').innerHTML = (change >= 0 ? icon('up') : '') + Math.abs(change).toFixed(1) + '%';
  $('#mrr-vs').textContent = 'vs ' + months[months.length - 2][0];

  /* Metric cards with small flat drawings */
  const arts = {
    people: '<circle cx="40" cy="34" r="13" fill="var(--accent)"/><path d="M16 78a24 24 0 0 1 48 0z" fill="var(--accent)"/><circle cx="74" cy="40" r="10" fill="#9fb0f2"/><path d="M56 80a18 18 0 0 1 36 0z" fill="#9fb0f2"/>',
    door: '<rect x="22" y="14" width="40" height="66" rx="3" fill="#ffd2c4"/><path d="M30 20 54 14v66l-24-6z" fill="#e06a4f"/><circle cx="48" cy="48" r="3" fill="#fff"/><path d="M70 47h20m-7-7 7 7-7 7" stroke="#e06a4f" stroke-width="4" stroke-linecap="round" fill="none"/>',
    cap: '<path d="M50 20 92 38 50 56 8 38z" fill="#5cc8a8"/><path d="M26 47v18c0 7 48 7 48 0V47L50 58z" fill="#2c9b7c"/><path d="M84 41v22" stroke="#2c9b7c" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="66" r="5" fill="#2c9b7c"/>'
  };
  $('#metrics').innerHTML = metrics.map(m => `
    <section class="metric card">
      <div>
        <h2>${esc(m.label)}${m.info ? ` <button class="info" data-info="${m.info}" aria-label="About ${esc(m.label.toLowerCase())}">${icon('info')}</button>` : ''}</h2>
        <strong>${esc(m.value)}</strong>
        <p><span class="delta${m.good ? '' : ' bad'}">${esc(m.delta)}</span>${esc(m.after)}</p>
      </div>
      <svg class="art" viewBox="0 0 100 90" aria-hidden="true">${arts[m.art] || ''}</svg>
    </section>`).join('');

  /* Chart: drawn at the size of its box, redrawn on resize */
  const chart = $('#chart'), range = $('#range');
  let type = 'line';
  function draw() {
    const w = chart.clientWidth, h = chart.clientHeight;
    if (!w || !h) return;
    const data = months.slice(-Number(range.value));
    const values = data.map(d => d[1]);
    const lo = Math.floor(Math.min(...values) * 0.9 / 5000) * 5000;
    const stepV = Math.max(5000, Math.ceil((Math.max(...values) * 1.05 - lo) / 3 / 5000) * 5000);
    const hi = lo + stepV * 3;
    const left = 46, right = 14, top = 30, bottom = h - 26;
    const x = i => data.length === 1 ? (left + w - right) / 2 : left + i * (w - left - right) / (data.length - 1);
    const y = v => bottom - (v - lo) / (hi - lo) * (bottom - top);
    const ticks = Array.from({ length: 4 }, (_, i) => lo + i * (hi - lo) / 3);
    const grid = ticks.map(t => `<line x1="${left}" x2="${w - right}" y1="${y(t)}" y2="${y(t)}" stroke="currentColor" stroke-opacity=".2"/><text x="${left - 10}" y="${y(t) + 4}" text-anchor="end">$${Math.round(t / 1000)}k</text>`).join('');
    const bw = Math.min(34, (w - left - right) / data.length * 0.5);
    const xb = i => left + bw / 2 + i * (w - left - right - bw) / Math.max(1, data.length - 1);
    const px = type === 'bar' ? xb : x;
    const path = data.map((d, i) => `${i ? 'L' : 'M'}${x(i)} ${y(d[1])}`).join('');
    const area = `${path}L${x(data.length - 1)} ${bottom}L${x(0)} ${bottom}Z`;
    const shapes = type === 'bar'
      ? data.map((d, i) => `<rect x="${xb(i) - bw / 2}" y="${y(d[1])}" width="${bw}" height="${bottom - y(d[1])}" rx="5" fill="currentColor" fill-opacity="${i === data.length - 1 ? 1 : .45}"/>`).join('')
      : `<path d="${area}" fill="currentColor" fill-opacity=".12"/><path d="${path}" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
    const points = data.map((d, i) => {
      const cx = px(i), cy = y(d[1]);
      const tx = Math.min(Math.max(cx - 42, 0), w - 84);
      return `<g class="pt${i === data.length - 1 ? ' on' : ''}" tabindex="0" aria-label="${d[0]}: ${money(d[1])}">
        <rect x="${cx - 22}" y="0" width="44" height="${h}" fill="transparent"/>
        ${type === 'line' ? `<circle class="dot" cx="${cx}" cy="${cy}" r="4" fill="var(--accent-ink)" stroke="var(--accent)" stroke-width="2"/>` : ''}
        <g class="tip"><rect x="${tx}" y="${cy - 40}" width="84" height="28" rx="7" fill="#fff"/><text x="${tx + 42}" y="${cy - 21}" text-anchor="middle">${money(d[1])}</text></g>
        <text x="${cx}" y="${h - 4}" text-anchor="middle">${d[0]}</text>
      </g>`;
    }).join('');
    chart.innerHTML = `<svg role="img" aria-label="Monthly revenue by month">${grid}${shapes}${points}</svg>`;
    const pts = [...chart.querySelectorAll('.pt')];
    const pick = p => pts.forEach(q => q.classList.toggle('on', q === p));
    pts.forEach(p => { p.onpointerenter = p.onfocus = () => pick(p); });
    chart.querySelector('svg').onpointerleave = () => pick(pts[pts.length - 1]);
  }
  const ro = new ResizeObserver(draw);
  ro.observe(chart);
  range.onchange = draw;
  $$('[data-type]').forEach(b => b.onclick = () => {
    type = b.dataset.type;
    $$('[data-type]').forEach(o => o.setAttribute('aria-pressed', o === b));
    draw();
  });

  /* Plans */
  const total = plans.reduce((s, p) => s + p.revenue, 0);
  const totalMembers = plans.reduce((s, p) => s + p.members, 0);
  $('#stack').innerHTML = plans.map(p => `<span style="--tint:${esc(p.tint)};width:${p.revenue / total * 100}%"></span>`).join('');
  $('#plan-rows').innerHTML = plans.map(p => `
    <div class="plan" style="--tint:${esc(p.tint)}">
      <span class="plan-name"><span>${esc(p.name)}<small>${p.members.toLocaleString('en-US')} members · ${esc(p.price)}</small></span></span>
      <span>${money(p.revenue)}</span>
      <span class="share">${Math.round(p.revenue / total * 100)}%</span>
    </div>`).join('');
  const top = plans.reduce((a, b) => b.revenue > a.revenue ? b : a);
  $('#plan-note').innerHTML = `${esc(top.name)} members are <b>${Math.round(top.members / totalMembers * 100)}%</b> of the membership and bring in <b>${Math.round(top.revenue / total * 100)}%</b> of monthly revenue.`;

  /* Notes */
  $('#notes').innerHTML = notes.map(n => `<article><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`).join('');

  /* Dialog */
  const dialog = $('#dialog');
  function open(title, html) {
    $('#dialog-title').textContent = title;
    $('#dialog-body').innerHTML = html;
    if (!dialog.open) dialog.showModal();
  }
  $('#close').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  on(document, 'click', e => {
    const b = e.target.closest('[data-info]');
    if (b) open(b.parentElement.textContent.trim(), `<p>${esc(definitions[b.dataset.info] || '')}</p>`);
  });

  /* Members table with filters */
  const cls = { 'At risk': 'risk', 'Ready to upgrade': 'ready', 'Watch': 'watch' };
  const tag = s => `<span class="status ${cls[s] || 'watch'}">${esc(s)}</span>`;
  const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
  const form = $('#filter-box'), fbtn = $('#filter-btn');
  let shown = members;
  function render() {
    const st = form.elements.status.value, pl = form.elements.plan.value;
    shown = members.filter(m => (!st || m.status === st) && (!pl || m.plan === pl));
    const n = (st ? 1 : 0) + (pl ? 1 : 0);
    fbtn.classList.toggle('on', n > 0);
    fbtn.querySelector('span').textContent = n ? `Filter (${n})` : 'Filter';
    $('#count').textContent = shown.length;
    $('#empty').hidden = shown.length > 0;
    $('#rows').innerHTML = shown.map((m, i) => `
      <tr data-i="${i}" tabindex="0">
        <td><span class="who"><span class="avatar" style="background:${esc(m.color)}">${esc(initials(m.name))}</span><span>${esc(m.name)}<small>${esc(m.plan)}</small></span></span></td>
        <td>${money(m.monthly)}</td>
        <td>${esc(m.renews)}</td>
        <td class="why">${esc(m.why)}</td>
        <td>${tag(m.status)}</td>
        <td>${icon('next')}</td>
      </tr>`).join('');
  }
  const showMember = m => open(m.name, `${tag(m.status)}<dl>
      <div><dt>Plan</dt><dd>${esc(m.plan)}</dd></div>
      <div><dt>Monthly value</dt><dd>${money(m.monthly)}</dd></div>
      <div><dt>Renews</dt><dd>${esc(m.renews)}</dd></div>
    </dl><p>${esc(m.why)}</p>`);
  $('#rows').onclick = e => { const tr = e.target.closest('tr'); if (tr) showMember(shown[tr.dataset.i]); };
  $('#rows').onkeydown = e => { const tr = e.target.closest('tr'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showMember(shown[tr.dataset.i]); } };
  const toggle = on => { form.hidden = !on; fbtn.setAttribute('aria-expanded', on); };
  fbtn.onclick = () => toggle(form.hidden);
  form.onchange = render;
  form.onreset = () => setTimeout(render);
  form.onsubmit = e => { e.preventDefault(); toggle(false); fbtn.focus(); };
  $('#clear').onclick = () => form.reset();
  on(document, 'click', e => { if (!e.target.closest('.filters')) toggle(false); });
  on(document, 'keydown', e => { if (e.key === 'Escape') toggle(false); });
  render();

  /* Export: copies the members list as CSV text */
  const toast = $('#toast');
  $('#export').onclick = async () => {
    const csv = ['Member,Plan,Monthly,Renews,Status,Why', ...members.map(m => [m.name, m.plan, m.monthly, m.renews, m.status, m.why].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))].join('\n');
    let msg = 'Members list copied as CSV';
    try { await navigator.clipboard.writeText(csv); } catch { msg = 'Copy is blocked here. Try it in your own browser.'; }
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { toast.hidden = true; }, 2600);
  };

  return () => ro.disconnect();
}
