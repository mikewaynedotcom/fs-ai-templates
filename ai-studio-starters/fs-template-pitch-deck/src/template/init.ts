/* eslint-disable */
// @ts-nocheck
// Interactions and editable data for the template. Runs in the browser only.
export function initDeck(signal?: AbortSignal): () => void {
  const on = (t, e, f, o = {}) => t.addEventListener(e, f, { ...o, signal });
  /* Presenter controls. Slides are the <section class="slide"> blocks in index.html,
     so adding or removing a slide needs no change here. */
  const deck = document.getElementById('deck');
  const slides = [...deck.querySelectorAll('.slide')];
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const full = document.getElementById('full');
  const steps = document.getElementById('steps');
  const pad = n => String(n).padStart(2, '0');
  let index = 0;

  const marks = slides.map((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = (i + 1) + '. ' + s.dataset.title;
    b.setAttribute('aria-label', 'Go to slide ' + b.title);
    b.onclick = () => go(i);
    steps.append(b);
    return b;
  });
  document.getElementById('total').textContent = pad(slides.length);

  function show(i) {
    index = i;
    slides.forEach((s, n) => s.classList.toggle('active', n === i));
    marks.forEach((m, n) => n === i ? m.setAttribute('aria-current', 'step') : m.removeAttribute('aria-current'));
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    document.getElementById('now').textContent = pad(i + 1);
    document.getElementById('said').textContent = 'Slide ' + (i + 1) + ' of ' + slides.length + '. ' + slides[i].dataset.title;
    document.body.classList.toggle('on-dark', slides[i].classList.contains('dark'));
    document.body.classList.toggle('on-split', slides[i].classList.contains('split') && !slides[i].classList.contains('dark'));
  }
  function go(i) {
    i = Math.max(0, Math.min(i, slides.length - 1));
    deck.scrollTo({ left: i * deck.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    show(i);
  }

  /* Keep the counter right when someone swipes or scrolls */
  let t;
  on(deck, 'scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const i = Math.round(deck.scrollLeft / deck.clientWidth);
      if (i !== index) show(i);
    }, 60);
  }, { passive: true });
  const ro = new ResizeObserver(() => { deck.scrollLeft = index * deck.clientWidth; });
  ro.observe(deck);

  prev.onclick = () => go(index - 1);
  next.onclick = () => go(index + 1);

  on(document, 'keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': go(index + 1); break;
      case 'ArrowLeft': case 'PageUp': go(index - 1); break;
      case ' ': if (e.target.closest('a,button')) return; go(index + (e.shiftKey ? -1 : 1)); break;
      case 'Home': go(0); break;
      case 'End': go(slides.length - 1); break;
      case 'f': case 'F': if (!full.hidden) full.click(); break;
      default: return;
    }
    e.preventDefault();
  });

  full.hidden = !document.fullscreenEnabled;
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { full.hidden = true; }
  };

  show(0);

  return () => ro.disconnect();
}
