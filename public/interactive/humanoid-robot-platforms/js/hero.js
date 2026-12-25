/* Header photo strip and the section highlight in the sticky nav. */
(function () {
'use strict';
function start() {
  const X = window.HX, D = X.D, h = X.h, $ = X.$;

  /* ---------- photo strip: one robot per maker, the most prominent makers first ---------- */
  const box = $('#marquee');
  if (box) {
    const rank = m => (m.status === 'shipping' ? 0 : m.status === 'limited-pilot' || m.status === 'preorder' ? 1 : 2);
    const byProd = new Map();
    D.models.forEach(m => {
      if (!X.hasPhoto(m) || m.config || (m.media.c && m.media.c.k === 'family')) return;
      const cur = byProd.get(m.producer_key);
      if (!cur || rank(m) < rank(cur) || (rank(m) === rank(cur) && String(m.unveiled || '') > String(cur.unveiled || ''))) byProd.set(m.producer_key, m);
    });
    const count = k => D.models.filter(m => m.producer_key === k).length;
    const picks = Array.from(byProd.values()).sort((a, b) => count(b.producer_key) - count(a.producer_key) || a.producer.localeCompare(b.producer)).slice(0, 56);
    const rows = [[], []];
    picks.forEach((m, i) => rows[i % 2].push(m));
    const tiles = [];
    const mk = (m, dup) => {
      const label = X.shortName ? X.shortName(m.producer) + ' ' + m.label : m.producer + ' ' + m.label;
      const b = h('button', { class: 'mtile', type: 'button', 'data-id': m.id, 'aria-pressed': 'false', tabindex: dup ? '-1' : '0', 'aria-hidden': dup ? 'true' : null,
        'aria-label': dup ? null : label + '. Press to add this robot to the compare tool.' },
        h('img', { src: m.media.p, alt: dup ? '' : 'Photo of ' + label, loading: 'lazy', decoding: 'async', width: 152, height: 190 }),
        h('span', { class: 'mcap' }, X.trunc(label, 38)));
      b.addEventListener('click', () => { if (X.compare) X.compare.toggle(m.id); });
      tiles.push(b);
      return b;
    };
    rows.forEach((r, i) => {
      if (!r.length) return;
      const row = h('div', { class: 'mrow' + (i ? ' rev' : ''), style: '--dur:' + (r.length * 5.2).toFixed(0) + 's' });
      r.forEach(m => row.append(mk(m, false)));
      r.forEach(m => row.append(mk(m, true)));
      box.append(row);
    });
    const paint = () => tiles.forEach(b => { const on = X.compare && X.compare.has(b.getAttribute('data-id')); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', !!on); });
    queueMicrotask(() => { if (X.compare) { X.compare.subscribe(paint); paint(); } });
  }

  /* ---------- which chapter is on screen ---------- */
  const nav = $('#toc');
  if (nav) {
    const links = Array.from(nav.querySelectorAll('a[data-ch]'));
    const marks = [['top', null], ['takeaways', 'overview'], ['four', 'overview'], ['ch-compare', 'compare'], ['compare', 'compare'], ['records', 'compare'], ['ch-machines', 'machines'], ['gallery', 'machines'], ['timeline', 'machines'], ['price', 'machines'], ['range', 'machines'],
      ['compute', 'machines'], ['software', 'machines'], ['skills', 'machines'], ['models', 'machines'], ['ch-money', 'money'], ['market', 'money'], ['atlas', 'atlas'], ['payback', 'payback'], ['ch-fine', 'fine'], ['coverage', 'fine'], ['method', 'fine']]
      .map(([id, ch]) => [document.getElementById(id), ch]).filter(p => p[0]);
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = null;
      marks.forEach(([el, ch]) => { if (el.getBoundingClientRect().top <= 120) cur = ch; });
      links.forEach(a => { if (a.getAttribute('data-ch') === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      const on = nav.querySelector('a[aria-current]');
      if (on) { const ul = on.closest('ul'); if (ul && ul.scrollWidth > ul.clientWidth) { const r = on.getBoundingClientRect(), u = ul.getBoundingClientRect(); if (r.left < u.left || r.right > u.right) ul.scrollLeft += (r.left + r.right) / 2 - (u.left + u.right) / 2; } }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    X.hooks.resize.push(kick);
    update();
  }
}
if (window.HX && window.HX.ready) start(); else document.addEventListener('hx:ready', start, { once: true });
})();
