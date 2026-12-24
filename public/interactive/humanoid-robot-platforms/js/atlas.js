/* World map of makers and the photo timeline of unveilings. */
(function () {
'use strict';
function start() {
  const X = window.HX, D = X.D, h = X.h, add = X.add, $ = X.$, isNum = X.isNum, nf0 = X.nf0, fmtUSDk = X.fmtUSDk, shortName = X.shortName, trunc = X.trunc;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('atlas: ' + name, e); } };

  /* =====================================================================
     World map
     ===================================================================== */
  const root = $('#atlas-root');
  const ST = { metric: 'makers', sel: null };
  X.persist('atlas', () => ({ metric: ST.metric, sel: ST.sel }), v => { if (v && ['makers', 'models', 'funding', 'value'].indexOf(v.metric) >= 0) ST.metric = v.metric; if (v && typeof v.sel === 'string') ST.sel = v.sel; });
  const G = D.geo && D.geo.countries ? D.geo : null;
  const REGF = X.region || { of: () => 'other', info: { other: ['Rest of world', 'var(--r-other)'] }, order: ['other'], legend: () => [] };
  const EXCL_VAL = new Set(['huggingface']);
  const METRICS = {
    makers: { label: 'Makers', one: 'maker', val: p => 1, fmt: v => nf0.format(v), unit: 'makers' },
    models: { label: 'Shipping models', one: 'shipping model', val: p => D.models.filter(m => m.producer_key === p.key && m.status === 'shipping').length, fmt: v => nf0.format(v), unit: 'shipping models' },
    funding: { label: 'Funding raised', one: 'raised', val: p => isNum(p.funding_usd_total) ? p.funding_usd_total : 0, fmt: fmtUSDk, unit: 'raised' },
    value: { label: 'Valuation', one: 'valuation', val: p => isNum(p.valuation_usd) && !EXCL_VAL.has(p.key) ? p.valuation_usd : 0, fmt: fmtUSDk, unit: 'valuation' },
  };
  const mapName = c => (G && G.names && G.names[c]) || c;
  const disp = {};
  D.producers.forEach(p => { if (p.country) disp[mapName(p.country)] = p.country; });
  const dn = n => disp[n] || n;
  function mapAtlas() {
    if (!root) return;
    if (!G) { root.replaceChildren(X.empty('The map data did not load, so only the list is shown.')); return; }
    const box = h('div', { class: 'chart atlas-map' }), side = h('div', { class: 'atlas-side' }), lg = h('div', { class: 'legend' });
    const seg = h('div', { class: 'seg2', role: 'group', 'aria-label': 'What the dots measure' });
    const paintSeg = () => seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-k') === ST.metric ? 'true' : 'false'));
    Object.keys(METRICS).forEach(k => seg.append(h('button', { type: 'button', 'data-k': k, onclick: () => { ST.metric = k; X.save(); paintSeg(); draw(); } }, METRICS[k].label)));
    paintSeg();
    root.replaceChildren(h('div', { class: 'card stack atlas' }, h('div', { class: 'mx-h' }, h('div', null, h('h3', null, 'Makers on the map'), h('p', { class: 'sub', id: 'atlas-sub' })), seg),
      h('div', { class: 'atlas-grid' }, h('div', null, box, lg, h('p', { class: 'note' }, 'Each dot is a maker at its headquarters city; dots in crowded cities are nudged apart so they do not overlap. A hollow dot means the research gave no city, so the country’s capital region is used. Shading shows each country’s share of the selected measure. The map is not affected by the filters.')), side)));
    function agg() {
      const rows = D.producers.filter(p => p.n_models > 0 || (G.pins && G.pins[p.key])).map(p => ({ p, reg: REGF.of(p.country), country: mapName(p.country), v: METRICS[ST.metric].val(p),
        ship: D.models.filter(m => m.producer_key === p.key && m.status === 'shipping').length }));
      const by = new Map();
      rows.forEach(r => { const c = by.get(r.country) || { name: r.country, makers: 0, ship: 0, funding: 0, value: 0, v: 0, rows: [] }; c.makers++; c.ship += r.ship; c.funding += isNum(r.p.funding_usd_total) ? r.p.funding_usd_total : 0; c.value += (isNum(r.p.valuation_usd) && !EXCL_VAL.has(r.p.key)) ? r.p.valuation_usd : 0; c.v += r.v; c.rows.push(r); by.set(r.country, c); });
      return { rows, by };
    }
    function draw() {
      const { rows, by } = agg(), M = METRICS[ST.metric];
      const W = X.rw(box), k = W / G.w, H = Math.round(G.h * k);
      box.replaceChildren();
      const svg = X.svgIn(box, W, H, 'World map of humanoid robot makers by headquarters city');
      const g = svg.append('g').attr('transform', 'scale(' + k + ')');
      g.append('path').attr('d', G.outline).style('fill', 'var(--band)').style('stroke', 'var(--line-strong)').style('stroke-width', 1 / k);
      const mx = d3.max(Array.from(by.values()), c => c.v) || 1;
      g.selectAll('path.cty').data(G.countries).join('path').attr('class', 'cty').attr('d', d => d.d).each(function (d) {
        const c = by.get(d.n), sel = ST.sel === d.n;
        const r = c && c.rows.length ? c.rows.slice().sort((a, b) => b.v - a.v)[0].reg : null;
        const pct = c && c.v > 0 ? Math.round(16 + 44 * Math.sqrt(c.v / mx)) : 0;
        d3.select(this).style('fill', r && pct ? 'color-mix(in srgb, ' + REGF.info[r][1] + ' ' + pct + '%, var(--surface))' : 'color-mix(in srgb, var(--ink) 8%, var(--surface))')
          .style('stroke', sel ? 'var(--ink)' : 'var(--surface)').style('stroke-width', (sel ? 2 : 0.6) / k).style('cursor', c ? 'pointer' : 'default');
        if (sel) this.parentNode.appendChild(this);
      }).on('pointermove pointerdown', (e, d) => {
        const c = by.get(d.n); if (!c) { X.hideTip(); return; }
        X.showTip(e, [h('div', { class: 'tip-h' }, dn(c.name)), X.tipRow('Makers', nf0.format(c.makers)), X.tipRow('Shipping models', nf0.format(c.ship)), c.funding ? X.tipRow('Funding raised', fmtUSDk(c.funding)) : null, c.value ? X.tipRow('Valuations added up', fmtUSDk(c.value)) : null, h('div', { class: 'tip-n' }, 'Press to list its makers')]);
      }).on('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); })
        .on('click', (e, d) => { if (by.get(d.n)) { ST.sel = ST.sel === d.n ? null : d.n; X.save(); draw(); } });
      /* pins: sized by the measure, nudged apart with a small collision pass */
      const rr = d3.scaleSqrt().domain([0, d3.max(rows, r => r.v) || 1]).range([0, W < 600 ? 9 : 13]);
      const nodes = rows.filter(r => G.pins[r.p.key]).map(r => { const pin = G.pins[r.p.key]; const rad = ST.metric === 'makers' ? (W < 600 ? 4 : 5.2) : Math.max(W < 600 ? 3 : 3.6, rr(r.v)); return { r, ax: pin.x * k, ay: pin.y * k, x: pin.x * k, y: pin.y * k, rad, a: pin.a, c: pin.c }; });
      const sim = d3.forceSimulation(nodes).force('x', d3.forceX(n => n.ax).strength(0.35)).force('y', d3.forceY(n => n.ay).strength(0.35)).force('c', d3.forceCollide(n => n.rad + 1.4)).stop();
      for (let i = 0; i < 160; i++) sim.tick();
      const pg = svg.append('g');
      nodes.sort((a, b) => b.rad - a.rad).forEach(n => {
        const col = REGF.info[n.r.reg][1], hollow = n.a === 2;
        const el = pg.append('circle').attr('cx', n.x).attr('cy', n.y).attr('r', n.rad).style('cursor', 'pointer')
          .style('fill', hollow ? 'var(--surface)' : col).style('fill-opacity', hollow ? 1 : 0.88).style('stroke', hollow ? col : 'var(--surface)').style('stroke-width', hollow ? 2 : 1.4);
        el.on('pointermove pointerdown', e => X.showTip(e, [h('div', { class: 'tip-h' }, n.r.p.name), h('div', { class: 'tip-s' }, X.join([n.c, n.r.p.country])),
          X.tipRow('Versions tracked', nf0.format(n.r.p.n_models || 0)), X.tipRow('Shipping', nf0.format(n.r.ship)), isNum(n.r.p.funding_usd_total) ? X.tipRow('Funding raised', fmtUSDk(n.r.p.funding_usd_total)) : null,
          isNum(n.r.p.valuation_usd) && !EXCL_VAL.has(n.r.p.key) ? X.tipRow('Valuation', fmtUSDk(n.r.p.valuation_usd)) : null, hollow ? h('div', { class: 'tip-n' }, 'No city stated; placed by country.') : null]))
          .on('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); })
          .on('click', () => { ST.sel = n.r.country; X.save(); draw(); });
      });
      if (W >= 640) {
        const placed = [];
        nodes.slice().sort((a, b) => (b.r.v || 0) - (a.r.v || 0) || b.r.p.n_models - a.r.p.n_models).slice(0, ST.metric === 'makers' ? 9 : 14).forEach(n => {
          const t = trunc(shortName(n.r.p.name), 17), w = t.length * 6 + 4;
          for (const c of [[n.x + n.rad + 4, n.y, 'start'], [n.x - n.rad - 4, n.y, 'end'], [n.x, n.y - n.rad - 8, 'middle'], [n.x, n.y + n.rad + 14, 'middle']]) {
            const x0 = c[2] === 'start' ? c[0] : c[2] === 'end' ? c[0] - w : c[0] - w / 2;
            if (x0 < 2 || x0 + w > W - 2 || c[1] < 8 || c[1] > H - 4) continue;
            if (placed.some(b => x0 < b.x + b.w && x0 + w > b.x && Math.abs(c[1] - b.y) < 13)) continue;
            placed.push({ x: x0, w, y: c[1] });
            svg.append('text').attr('class', 'dlab').attr('x', c[0]).attr('y', c[1]).attr('dy', '0.35em').attr('text-anchor', c[2]).style('pointer-events', 'none').text(t); break;
          }
        });
      }
      lg.replaceChildren(); add(lg, REGF.legend());
      lg.append(h('span', { class: 'dim' }, 'Dot size: ' + (ST.metric === 'makers' ? 'one maker each' : M.unit)));
      sideDraw(by, mx);
      const top = Array.from(by.values()).sort((a, b) => b.makers - a.makers);
      const sub = $('#atlas-sub');
      if (sub) sub.textContent = nf0.format(by.size) + ' countries host the makers in this research. ' + (top[0] ? dn(top[0].name) + ' leads with ' + nf0.format(top[0].makers) + ' makers' + (top[1] ? ', then ' + dn(top[1].name) + ' with ' + nf0.format(top[1].makers) : '') + '.' : '') + ' Press a country or a dot to list its makers.';
    }
    function sideDraw(by, mx) {
      side.replaceChildren();
      const M = METRICS[ST.metric];
      if (ST.sel && by.get(ST.sel)) {
        const c = by.get(ST.sel);
        add(side, [h('button', { class: 'btn', type: 'button', onclick: () => { ST.sel = null; X.save(); draw(); } }, '← All countries'),
          h('h4', { class: 'atl-h' }, dn(c.name)), h('p', { class: 'sub' }, nf0.format(c.makers) + ' makers · ' + nf0.format(c.ship) + ' shipping models' + (c.funding ? ' · ' + fmtUSDk(c.funding) + ' raised' : '')),
          h('ol', { class: 'atl-list' }, c.rows.slice().sort((a, b) => (b.p.funding_usd_total || 0) - (a.p.funding_usd_total || 0) || b.ship - a.ship || b.p.n_models - a.p.n_models).map(r => {
            const flag = D.models.filter(m => m.producer_key === r.p.key && X.hasPhoto(m) && !m.config).sort((a, b) => (X.OBTAINABLE.has(b.status) ? 1 : 0) - (X.OBTAINABLE.has(a.status) ? 1 : 0) || String(b.unveiled || '').localeCompare(String(a.unveiled || '')))[0];
            return h('li', null, flag ? h('button', { class: 'atl-ph', type: 'button', title: 'Add ' + flag.producer + ' ' + flag.label + ' to the compare tool', 'aria-label': 'Add ' + flag.producer + ' ' + flag.label + ' to the compare tool', onclick: () => { if (X.compare) X.compare.add(flag.id); } }, X.thumb(flag)) : h('span', { class: 'atl-ph none' }, X.thumb({ media: null })),
              h('div', { class: 'atl-t' }, h('b', null, shortName(r.p.name)), h('span', { class: 'sm' }, X.join([r.p.hq_city, X.plural(r.p.n_models || 0, 'version'), r.ship ? r.ship + ' shipping' : null, isNum(r.p.funding_usd_total) ? fmtUSDk(r.p.funding_usd_total) + ' raised' : null, isNum(r.p.valuation_usd) && !EXCL_VAL.has(r.p.key) ? fmtUSDk(r.p.valuation_usd) + ' valued' : null]))));
          }))]);
        return;
      }
      const list = Array.from(by.values()).filter(c => c.v > 0 || ST.metric === 'makers').sort((a, b) => b.v - a.v).slice(0, 12);
      add(side, [h('h4', { class: 'atl-h' }, 'Top countries by ' + M.label.toLowerCase()), h('ol', { class: 'atl-rank' }, list.map(c => h('li', null,
        h('button', { type: 'button', onclick: () => { ST.sel = c.name; X.save(); draw(); } }, h('span', { class: 'cn' }, dn(c.name)), h('span', { class: 'cv' }, M.fmt(c.v)), h('span', { class: 'cb' }, h('i', { style: 'width:' + Math.max(2, 100 * c.v / mx).toFixed(1) + '%' }))))))]);
    }
    X.hooks.resize.push(() => safe('map', draw));
    safe('map', draw);
    const by0 = agg().by, top = Array.from(by0.values()).sort((a, b) => b.makers - a.makers);
    const fund = Array.from(by0.values()).reduce((s, c) => s + c.funding, 0), f2 = (by0.get('China') ? by0.get('China').funding : 0) + (by0.get('United States of America') ? by0.get('United States of America').funding : (by0.get('United States') ? by0.get('United States').funding : 0));
    const fa = $('#f-atlas');
    if (fa && top.length > 1) fa.textContent = 'Makers cluster in a few places: ' + dn(top[0].name) + ' alone hosts ' + nf0.format(top[0].makers) + ' of the ' + nf0.format(D.producers.filter(p => p.n_models > 0).length) + ' makers with versions tracked, and ' + dn(top[1].name) + ' hosts ' + nf0.format(top[1].makers) + '.' + (fund ? ' Together China and the United States account for ' + Math.round(100 * f2 / fund) + '% of the funding disclosed.' : '');
  }

  /* =====================================================================
     Photo timeline (follows the filters)
     ===================================================================== */
  const TL = { basis: 'uv', open: new Set() };
  X.persist('timeline', () => ({ basis: TL.basis }), v => { if (v && (v.basis === 'uv' || v.basis === 'fa')) TL.basis = v.basis; });
  const tlRoot = $('#tl-root');
  function timeline(f) {
    if (!tlRoot) return;
    const keep = tlRoot.scrollLeft;
    const yearOf = m => TL.basis === 'fa' ? m.yFA : m.yUV;
    const ms = f.filter(m => !m.config);
    const groups = new Map();
    ms.forEach(m => { const y = yearOf(m); const k = isNum(y) ? y : 'unknown'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(m); });
    const keys = Array.from(groups.keys()).sort((a, b) => a === 'unknown' ? 1 : b === 'unknown' ? -1 : a - b);
    const score = m => (X.hasPhoto(m) ? 8 : 0) + ({ shipping: 4, 'limited-pilot': 3, preorder: 3, announced: 2, prototype: 1, discontinued: 0 }[m.status] || 0) + (X.hasVideo(m) ? 1 : 0) + (isNum(m.price_usd) ? 0.5 : 0);
    const mxN = d3.max(keys, k => groups.get(k).length) || 1;
    const PER = 10;
    tlRoot.replaceChildren();
    keys.forEach(k => {
      const list = groups.get(k).slice().sort((a, b) => score(b) - score(a) || a.producer.localeCompare(b.producer) || a.label.localeCompare(b.label));
      const open = TL.open.has(k), shown = open ? list : list.slice(0, PER);
      const col = h('div', { class: 'tl-col', role: 'group', 'aria-label': (k === 'unknown' ? 'Year unknown' : String(k)) + ', ' + list.length + ' versions' },
        h('header', null, h('b', { class: 'tl-y' }, k === 'unknown' ? 'Year unknown' : k), h('span', { class: 'tl-n' }, nf0.format(list.length) + (list.length === 1 ? ' version' : ' versions')), h('span', { class: 'tl-bar' }, h('i', { style: 'width:' + Math.max(4, 100 * list.length / mxN).toFixed(1) + '%' }))),
        h('div', { class: 'tl-tiles' }, shown.map(m => {
          const nm = m.producer + ' ' + m.label, on = X.compare && X.compare.has(m.id);
          const b = h('button', { class: 'tl-tile' + (X.hasPhoto(m) ? '' : ' nophoto') + (on ? ' on' : ''), type: 'button', 'aria-pressed': on ? 'true' : 'false', 'aria-label': nm + ', ' + X.STATUS_LABEL[m.status] + '. Press to add to the compare tool.' },
            X.hasPhoto(m) ? h('img', { src: m.media.p, alt: '', loading: 'lazy', decoding: 'async', width: 96, height: 120 }) : X.silhouette(),
            h('span', { class: 'tl-cap' }, X.trunc(nm, 34)), h('i', { class: 'tl-st ' + m.status, 'aria-hidden': 'true' }));
          b.addEventListener('click', () => { if (X.compare) { X.compare.toggle(m.id); const now = X.compare.has(m.id); b.classList.toggle('on', now); b.setAttribute('aria-pressed', now ? 'true' : 'false'); } });
          b.addEventListener('pointermove', e => X.showTip(e, X.tipHead(m).concat([X.tipRow('Price', isNum(m.price_usd) ? X.priceText(m) : '—'), X.tipRow('Unveiled', m.unveiled || '—'), X.tipRow('First available', m.first_available || '—')])));
          b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); });
          return b;
        })),
        list.length > PER ? h('button', { class: 'tl-more', type: 'button', onclick: () => { if (open) TL.open.delete(k); else TL.open.add(k); timeline(f); } }, open ? 'Show fewer' : 'Show all ' + nf0.format(list.length)) : null);
      tlRoot.append(col);
    });
    tlRoot.scrollLeft = keep;
    navState();
    const ctrl = $('#tl-ctrl');
    if (ctrl && !ctrl.firstChild) {
      const seg = h('div', { class: 'seg2', role: 'group', 'aria-label': 'Which year to use' });
      [['uv', 'Year unveiled'], ['fa', 'Year first available']].forEach(o => seg.append(h('button', { type: 'button', 'data-k': o[0], onclick: () => { TL.basis = o[0]; X.save(); paint(); X.renderAll(); } }, o[1])));
      const paint = () => seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-k') === TL.basis ? 'true' : 'false'));
      paint(); ctrl.append(seg, h('span', { class: 'dim', style: 'margin-left:12px' }, 'The ten strongest records per year are shown first: shipping, with a photo and a demo.'));
    }
    const withY = ms.filter(m => isNum(yearOf(m))), c25 = withY.filter(m => yearOf(m) === 2025).length, c23 = withY.filter(m => yearOf(m) === 2023).length;
    const ff = $('#f-timeline');
    if (ff) ff.textContent = ms.length ? nf0.format(withY.length) + ' of ' + nf0.format(ms.length) + ' versions in the current filters have ' + (TL.basis === 'fa' ? 'a first-available' : 'an unveiling') + ' year' + (c23 && c25 ? '; ' + nf0.format(c25) + ' appeared in 2025 against ' + nf0.format(c23) + ' in 2023' : '') + '. Press a photo to add that robot to the compare tool.' : 'No versions match the current filters.';
    const tn = $('#tl-note'); if (tn) tn.textContent = TL.basis === 'fa' ? 'First available is known for only a minority of versions, so most fall under Year unknown. Switch to Year unveiled for the full picture.' : 'Unveiled is the year a robot was first shown publicly. Configuration options are left out because they share their version’s photo.';
  }
  const navBtns = { prev: $('#tl-prev'), next: $('#tl-next') };
  function navState() { if (!tlRoot || !navBtns.prev) return; navBtns.prev.disabled = tlRoot.scrollLeft <= 2; navBtns.next.disabled = tlRoot.scrollLeft + tlRoot.clientWidth >= tlRoot.scrollWidth - 2; }
  if (tlRoot && navBtns.prev) {
    const by = dir => tlRoot.scrollBy({ left: dir * Math.max(240, tlRoot.clientWidth * 0.8), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    navBtns.prev.addEventListener('click', () => by(-1)); navBtns.next.addEventListener('click', () => by(1));
    tlRoot.addEventListener('scroll', navState, { passive: true });
    tlRoot.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); tlRoot.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 160 }); } });
    X.hooks.resize.push(navState);
  }
  X.hooks.render.push(f => safe('timeline', () => timeline(f)));
  safe('atlas', mapAtlas);
}
if (window.HX && window.HX.ready) start(); else document.addEventListener('hx:ready', start, { once: true });
})();
