/* Compare tool, record boards and the compare tray. Reads the shared helpers from window.HX (set by app.js). */
(function () {
'use strict';
function start() {
  const X = window.HX, D = X.D, h = X.h, add = X.add, $ = X.$, isNum = X.isNum, nf0 = X.nf0, nf1 = X.nf1, nf2 = X.nf2, METRICS = X.METRICS;
  const MAX = 4;
  const OPEN_LABEL = { 'open-source': 'Open source', 'open-sdk': 'Open SDK', 'closed-sdk': 'Closed SDK', closed: 'Closed', unknown: 'Not stated' };
  const EVID_LABEL = { 'independent-verification': 'Independently verified', 'customer-deployment': 'Customer deployment', 'company-demo': 'Company demo', 'claim-only': 'Claim only' };
  const DEFAULTS = ['unitree-h2', 'agibot-a3', '1x-neo-early-access', 'ubtech-walker-s2'];
  const FOUR = ['agibot-a3', 'tesla-optimus-v2-5-2025', 'figure-f03', 'unitree-h2'];
  const byId = id => D.byId.get(id);
  const name = m => m.producer + ' ' + m.label;
  const st = { ids: [], scope: 'obtainable', open: false, active: -1, q: '', touched: false };
  const subs = [];
  const fmtR = v => (v >= 100 ? nf0.format(v) : v >= 10 ? nf1.format(v) : nf2.format(v));

  X.persist('compare', () => ({ ids: st.ids, scope: st.scope, touched: st.touched }), v => {
    if (!v) return;
    if (Array.isArray(v.ids)) st.ids = v.ids.filter(id => byId(id) && !byId(id).config).slice(0, MAX);
    if (v.scope === 'all' || v.scope === 'obtainable') st.scope = v.scope;
    st.touched = !!v.touched;
    st.seeded = true;
  });

  /* ---------- API used by the photo strip, the gallery and the timeline ---------- */
  const has = id => st.ids.indexOf(id) >= 0;
  function changed(user) { if (user !== false) st.touched = true; subs.forEach(fn => fn()); X.save(); }
  function addId(id) {
    const m = byId(id); if (!m || m.config) return false;
    if (has(id)) return true;
    if (st.ids.length >= MAX) st.ids.shift();
    st.ids.push(id); changed(); return true;
  }
  function removeId(id) { st.ids = st.ids.filter(x => x !== id); changed(); }
  function toggle(id) { if (has(id)) removeId(id); else addId(id); }
  X.compare = { add: addId, remove: removeId, toggle, has, ids: () => st.ids.slice(), subscribe: fn => subs.push(fn), max: MAX };
  X.compareBtn = m => {
    const id = m.id, b = h('button', { class: 'cmpbtn', type: 'button', 'data-id': id });
    const paint = () => { const on = has(id); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '✓ In compare' : '+ Compare'; b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + name(m) + (on ? ' from' : ' to') + ' the compare tool'); };
    b.addEventListener('click', e => { e.stopPropagation(); toggle(id); });
    b.__paint = paint; paint(); return b;
  };
  subs.push(() => document.querySelectorAll('button.cmpbtn').forEach(b => b.__paint && b.__paint()));

  /* ---------- percentile ranks for the radar ---------- */
  const AX = [
    { k: 'payload', label: 'Payload', get: m => m.body.payload_kg, unit: ' kg' },
    { k: 'runtime', label: 'Runtime', get: m => m.endurance.runtime_h, unit: ' h' },
    { k: 'speed', label: 'Walk speed', get: m => m.body.walk_speed_mps, unit: ' m/s' },
    { k: 'dof', label: 'Joints', get: m => m.body.dof_total, unit: ' DoF' },
    { k: 'tops', label: 'AI compute', get: m => m.compute.ai_tops, unit: ' TOPS' },
    { k: 'battery', label: 'Battery', get: m => m.battery.capacity_wh, unit: ' Wh' },
    { k: 'price', label: 'Low price', get: X.buyPrice, inv: true, full: X.fmtUSD },
  ];
  AX.forEach(a => { a.sorted = D.models.map(a.get).filter(isNum).sort((p, q) => p - q); });
  function pct(a, v) {
    const arr = a.sorted, n = arr.length; if (!n || !isNum(v)) return null;
    let lo = 0, hi = n; while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] < v) lo = mid + 1; else hi = mid; }
    let up = lo; while (up < n && arr[up] === v) up++;
    const p = (lo + (up - lo) / 2) / n;
    return a.inv ? 1 - p : p;
  }

  /* ---------- the compare section ---------- */
  const root = $('#cmp-root');
  const slotVar = i => 'var(--s' + (i + 1) + ')';
  const SHAPES = [d3.symbolCircle, d3.symbolSquare, d3.symbolDiamond, d3.symbolTriangle];
  const dot = i => h('i', { class: 'rdot k' + (i + 1), style: 'background:' + slotVar(i) });
  function priceLine(m) {
    if (!isNum(m.price_usd)) return h('span', { class: 'dim' }, 'No price on record');
    const b = { preorder: 'preorder', subscription: 'subscription', 'lease/RaaS': 'lease', 'quote-range': 'quote', target: 'target, not orderable', estimate: 'estimate, not orderable' }[m.price.basis];
    return h('span', null, h('b', null, X.priceText(m)), b ? h('span', { class: 'sm' }, ' ' + b) : null);
  }
  function robotCard(m, i) {
    const t = name(m);
    return h('article', { class: 'cr', style: '--slot:' + slotVar(i) },
      h('div', { class: 'cr-img' },
        X.hasPhoto(m) ? h('img', { src: m.media.p, alt: 'Photo of ' + t, loading: 'lazy', decoding: 'async' }) : h('div', { class: 'cr-none' }, X.silhouette(), h('span', null, 'No photo found')),
        h('button', { class: 'cr-x', type: 'button', 'aria-label': 'Remove ' + t + ' from the comparison', onclick: () => removeId(m.id) }, '×'),
        h('span', { class: 'cr-slot' }, dot(i), 'Robot ' + (i + 1))),
      h('div', { class: 'cr-body' },
        h('h3', { class: 'cr-name' }, h('span', { class: 'cr-prod' }, m.producer), m.label),
        h('div', { class: 'cr-meta' }, X.statusPill(m.status), X.classTag(m.class)),
        h('div', { class: 'cr-price' }, priceLine(m)),
        X.hasVideo(m) ? h('div', { class: 'cr-vid' }, X.videoLink(m, false)) : null,
        X.hasPhoto(m) ? h('div', { class: 'cr-credit' }, X.creditLine(m)) : null));
  }

  /* radar: distance from the center is the share of versions with a lower value */
  function radar(box, list) {
    box.replaceChildren();
    const W = Math.min(440, Math.max(280, X.rw(box))), H = W, cx = W / 2, cy = H / 2 + 4, R = W / 2 - 62, n = AX.length;
    const svg = X.svgIn(box, W, H + 8, 'Radar chart comparing the selected robots on payload, runtime, walking speed, joints, AI compute, battery and low price, as a rank among all versions that disclose each measure');
    const ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;
    const pt = (i, r) => [cx + Math.cos(ang(i)) * R * r, cy + Math.sin(ang(i)) * R * r];
    [0.25, 0.5, 0.75, 1].forEach(r => {
      svg.append('polygon').attr('points', AX.map((a, i) => pt(i, r).join(',')).join(' ')).style('fill', r === 1 ? 'var(--surface-2)' : 'none').style('stroke', 'var(--grid)').style('stroke-width', 1);
      if (r < 1) svg.append('text').attr('class', 'ref').attr('x', cx + 4).attr('y', cy - R * r - 3).text(Math.round(r * 100) + '%');
    });
    AX.forEach((a, i) => {
      const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.17);
      svg.append('line').attr('x1', cx).attr('y1', cy).attr('x2', x).attr('y2', y).style('stroke', 'var(--grid)');
      const anchor = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end';
      svg.append('text').attr('class', 'lbl').attr('x', lx).attr('y', ly).attr('dy', '0.35em').attr('text-anchor', anchor).text(a.label);
    });
    list.forEach((m, k) => {
      const vals = AX.map(a => pct(a, a.get(m))), have = vals.filter(v => v != null).length;
      if (have < 2) return;
      const pts = vals.map((v, i) => pt(i, v == null ? 0 : v));
      const col = slotVar(k);
      svg.append('polygon').attr('points', pts.map(p => p.join(',')).join(' ')).style('fill', col).style('fill-opacity', 0.1).style('stroke', col).style('stroke-width', 2.2).style('stroke-linejoin', 'round');
      pts.forEach((p, i) => {
        const a = AX[i], v = a.get(m), na = vals[i] == null;
        const g = svg.append('path').attr('transform', 'translate(' + p[0] + ',' + p[1] + ')').attr('d', d3.symbol().type(SHAPES[k % 4]).size(na ? 46 : 78)())
          .style('fill', na ? 'var(--surface)' : col).style('stroke', na ? col : 'var(--surface)').style('stroke-width', na ? 1.6 : 1.4);
        g.on('pointermove pointerdown', e => X.showTip(e, [h('div', { class: 'tip-h' }, name(m)), h('div', { class: 'tip-s' }, a.label),
          vals[i] == null ? h('div', { class: 'tip-n' }, 'Not disclosed, so it plots at the center.') : X.tipRow('Value', (a.full ? a.full(v) : fmtR(v) + a.unit)),
          vals[i] == null ? null : X.tipRow('Rank', (a.inv ? 'cheaper than ' : 'higher than ') + Math.round(100 * (a.inv ? vals[i] : vals[i])) + '% of versions')]))
          .on('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); });
      });
    });
  }

  /* specification rows */
  const R = (k, label, get, o) => Object.assign({ k, label, get }, o || {});
  const ROWS = [
    { g: 'Size and strength' },
    R('height', 'Height', m => m.body.height_cm, { unit: ' cm' }),
    R('weight', 'Weight', m => m.body.weight_kg, { unit: ' kg' }),
    R('payload', 'Payload', m => m.body.payload_kg, { unit: ' kg', best: 'max' }),
    R('pw', 'Payload per kg of robot', METRICS.pw.get, { best: 'max', fmt: fmtR }),
    { g: 'Motion' },
    R('dof', 'Degrees of freedom', m => m.body.dof_total, { best: 'max' }),
    R('hand', 'DoF per hand', m => m.body.hand_dof_each, { best: 'max' }),
    R('speed', 'Top walking speed', m => m.body.walk_speed_mps, { unit: ' m/s', best: 'max' }),
    { g: 'Power' },
    R('runtime', 'Runtime per charge', m => m.endurance.runtime_h, { unit: ' h', best: 'max', conf: m => m.endurance.conf }),
    R('battery', 'Battery capacity', m => m.battery.capacity_wh, { unit: ' Wh', best: 'max', conf: m => m.battery.conf }),
    R('whkg', 'Battery per kg of robot', METRICS.whkg.get, { unit: ' Wh/kg', best: 'max', fmt: fmtR }),
    R('charge', 'Charge time', m => m.endurance.charge_h, { unit: ' h', best: 'min' }),
    { g: 'Compute' },
    R('tops', 'AI compute', m => m.compute.ai_tops, { unit: ' TOPS', best: 'max', conf: m => m.compute.conf }),
    R('ram', 'RAM', m => m.compute.ram_gb, { unit: ' GB', best: 'max', conf: m => m.compute.mem_conf }),
    R('chip', 'Main chip', null, { text: m => m.compute.main_chip }),
    { g: 'Price' },
    R('price', 'Price', X.buyPrice, { best: 'min', fmt: X.fmtUSD, conf: m => m.price.conf }),
    R('ppd', 'Price per degree of freedom', METRICS.ppd.get, { best: 'min', fmt: X.fmtUSD }),
    R('ppkg', 'Price per kg of payload', METRICS.ppkg.get, { best: 'min', fmt: X.fmtUSD }),
    R('tpk', 'AI compute per $1,000', METRICS.tpk.get, { best: 'max', fmt: fmtR, unit: ' TOPS' }),
    { g: 'Availability' },
    R('status', 'Status', null, { text: m => X.STATUS_LABEL[m.status] }),
    R('unv', 'Unveiled', null, { text: m => m.unveiled }),
    R('fa', 'First available', null, { text: m => m.first_available }),
    R('dev', 'Developer stack', null, { text: m => m.software.openness !== 'unknown' ? OPEN_LABEL[m.software.openness] : null }),
    R('evid', 'Evidence for the skills', null, { text: m => EVID_LABEL[m.skills.evidence] }),
  ];
  function specTable(list) {
    const rows = [], hidden = [];
    let pendingG = null;
    ROWS.forEach(r => {
      if (r.g) { pendingG = r.g; return; }
      const vals = list.map(m => r.text ? (r.text(m) || null) : r.get(m));
      const any = vals.some(v => v != null && v !== '');
      if (!any) { hidden.push(r.label); return; }
      if (pendingG) { rows.push(h('tr', { class: 'g' }, h('th', { colspan: list.length + 1, scope: 'colgroup' }, pendingG))); pendingG = null; }
      let best = null;
      if (r.best && !r.text) {
        const nums = vals.filter(isNum);
        if (nums.length >= 2) { const b = r.best === 'max' ? Math.max.apply(null, nums) : Math.min.apply(null, nums); if (nums.filter(v => v === b).length < nums.length) best = b; }
      }
      const mx = r.text ? 0 : Math.max.apply(null, vals.filter(isNum).concat([0]));
      rows.push(h('tr', null, h('th', { scope: 'row' }, r.label),
        vals.map((v, i) => {
          if (v == null || v === '') return h('td', { class: 'na' }, h('span', { class: 'dim' }, '—'));
          if (r.text) return h('td', { class: 'tx' }, X.trunc(String(v), 46));
          const shown = (r.fmt ? r.fmt(v) : fmtR(v)) + (r.fmt && !r.unit ? '' : (r.unit || ''));
          const w = r.best === 'min' ? (v > 0 && mx > 0 ? Math.max(6, 100 * Math.min.apply(null, vals.filter(x => isNum(x) && x > 0)) / v) : 6) : (mx > 0 ? Math.max(3, 100 * v / mx) : 0);
          return h('td', { class: best === v ? 'best' : '' },
            h('div', { class: 'sv' }, h('span', { class: 'sn' }, best === v ? h('span', { class: 'win' }, 'Best') : null, X.withBadge(shown, r.conf ? r.conf(list[i]) : null))),
            h('span', { class: 'sbar', style: '--slot:' + slotVar(i) }, h('i', { style: 'width:' + w.toFixed(1) + '%' })));
        })));
    });
    return { table: h('table', { class: 'cmp-spec', style: '--n:' + list.length },
      h('thead', null, h('tr', null, h('th', { class: 'corner' }, ''), list.map((m, i) => h('th', { scope: 'col', style: '--slot:' + slotVar(i) }, h('div', { class: 'hd' }, dot(i), h('span', { class: 'sh' }, h('span', { class: 'cr-prod' }, m.producer), m.label)))))),
      h('tbody', null, rows)), hidden };
  }

  function makerStrip(list) {
    const seen = new Set(), out = [];
    list.forEach((m, i) => {
      const p = m.prod; if (!p || seen.has(p.key)) return; seen.add(p.key);
      const fin = D.finance && D.finance.by_producer && D.finance.by_producer[p.key];
      const last = fin && fin.rounds && fin.rounds.length ? fin.rounds[fin.rounds.length - 1] : null;
      const ls = fin && fin.listed;
      const fact = (k, v) => v ? h('div', { class: 'mf' }, h('span', { class: 'k' }, k), h('span', { class: 'v' }, v)) : null;
      out.push(h('div', { class: 'mk', style: '--slot:' + slotVar(i) },
        h('div', { class: 'mk-h' }, dot(i), h('b', null, p.name), h('span', { class: 'dim' }, X.join([p.country, p.hq_city && X.trunc(p.hq_city, 24)]))),
        h('div', { class: 'mk-g' },
          fact('Funding raised', isNum(p.funding_usd_total) ? X.fmtUSDk(p.funding_usd_total) : 'Not disclosed'),
          fact('Valuation', isNum(p.valuation_usd) ? X.fmtUSDk(p.valuation_usd) : 'Not disclosed'),
          last ? fact('Latest round', X.join([last.round, isNum(last.amount_usd) ? X.fmtUSDk(last.amount_usd) : null, last.date], ' · ')) : null,
          ls && isNum(ls.market_cap_usd) ? fact('Market cap', X.fmtUSDk(ls.market_cap_usd) + (ls.market_cap_as_of ? ' (' + ls.market_cap_as_of + ')' : '')) : null,
          fact('Listing', X.trunc(String(p.listing || '').replace(/^private.*/i, 'Private'), 60)),
          fact('Shipped so far', X.trunc(p.humanoid_units_shipped, 120)))));
    });
    return out;
  }

  /* picker */
  const cand = () => D.models.slice().sort((a, b) => (X.hasPhoto(b) ? 1 : 0) - (X.hasPhoto(a) ? 1 : 0) || X.STATUSES.indexOf(a.status) - X.STATUSES.indexOf(b.status) || a.producer.localeCompare(b.producer) || a.label.localeCompare(b.label));
  let CAND = null;
  function results(q) {
    CAND = CAND || cand();
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    return CAND.filter(m => !has(m.id) && toks.every(t => m._s.indexOf(t) >= 0)).slice(0, 8);
  }
  function presets() {
    const ok = m => X.hasPhoto(m) && !m.config;
    const sel = (arr, n) => arr.slice(0, n).map(m => m.id);
    const ship = D.models.filter(m => ok(m) && (m.status === 'shipping' || m.status === 'limited-pilot'));
    const disclosed = m => [m.body.payload_kg, m.body.dof_total, m.endurance.runtime_h, m.battery.capacity_wh].filter(isNum).length;
    const cheap = ship.filter(m => isNum(X.buyPrice(m)) && X.buyPrice(m) > 1500 && disclosed(m) >= 3).sort((a, b) => X.buyPrice(a) - X.buyPrice(b));
    const strong = ship.filter(m => isNum(m.body.payload_kg) && disclosed(m) >= 3).sort((a, b) => b.body.payload_kg - a.body.payload_kg);
    const smart = ship.filter(m => isNum(m.compute.ai_tops) && disclosed(m) >= 3).sort((a, b) => b.compute.ai_tops - a.compute.ai_tops);
    const uniq = arr => { const seenP = new Set(), r = []; arr.forEach(m => { if (!seenP.has(m.producer)) { seenP.add(m.producer); r.push(m); } }); return r; };
    return [
      ['The four named makers', FOUR.filter(id => byId(id))],
      ['Cheapest to order', sel(uniq(cheap), 4)],
      ['Strongest', sel(uniq(strong), 4)],
      ['Most AI compute', sel(uniq(smart), 4)],
    ].filter(p => p[1].length >= 2);
  }

  let picker = null, listEl = null, inputEl = null, boxEl = null;
  function buildPicker() {
    inputEl = h('input', { class: 'input', id: 'cmp-q', type: 'search', role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': 'cmp-list', autocomplete: 'off', placeholder: 'Add a robot: type a maker or model', 'aria-label': 'Add a robot to compare' });
    listEl = h('ul', { class: 'cmp-list', id: 'cmp-list', role: 'listbox', hidden: true, 'aria-label': 'Matching robots' });
    const draw = () => {
      listEl.replaceChildren();
      const r = results(inputEl.value.trim());
      st.active = r.length ? Math.min(Math.max(st.active, 0), r.length - 1) : -1;
      if (!r.length) { listEl.append(h('li', { class: 'none', role: 'presentation' }, inputEl.value.trim() ? 'No robot matches. Try another word.' : 'Every version is already selected.')); }
      r.forEach((m, i) => listEl.append(h('li', { role: 'option', id: 'cmp-o' + i, class: 'opt', 'aria-selected': i === st.active ? 'true' : 'false', onpointerdown: e => { e.preventDefault(); pick(m.id); } },
        X.thumb(m), h('span', { class: 'ot' }, h('b', null, m.producer), ' ', m.label), h('span', { class: 'os' }, X.STATUS_LABEL[m.status]))));
      listEl.hidden = false; inputEl.setAttribute('aria-expanded', 'true');
      inputEl.setAttribute('aria-activedescendant', st.active >= 0 ? 'cmp-o' + st.active : '');
      return r;
    };
    const close = () => { listEl.hidden = true; inputEl.setAttribute('aria-expanded', 'false'); inputEl.removeAttribute('aria-activedescendant'); };
    const pick = id => { addId(id); inputEl.value = ''; close(); inputEl.focus(); };
    inputEl.addEventListener('input', () => { st.active = 0; draw(); });
    inputEl.addEventListener('focus', () => { st.active = 0; draw(); });
    inputEl.addEventListener('blur', () => setTimeout(close, 120));
    inputEl.addEventListener('keydown', e => {
      const r = results(inputEl.value.trim());
      if (e.key === 'ArrowDown') { e.preventDefault(); st.active = Math.min(r.length - 1, st.active + 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); st.active = Math.max(0, st.active - 1); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (r[st.active]) pick(r[st.active].id); }
      else if (e.key === 'Escape') { close(); }
    });
    return h('div', { class: 'cmp-pick' }, h('div', { class: 'cmp-search' }, inputEl, listEl));
  }

  function render() {
    const list = st.ids.map(byId).filter(Boolean);
    if (!boxEl) {
      picker = buildPicker();
      boxEl = h('div', { class: 'cmp-out' });
      root.replaceChildren(h('div', { class: 'card cmp-top' }, picker, h('div', { class: 'cmp-presets', id: 'cmp-presets' })), boxEl);
    }
    const pr = $('#cmp-presets'); pr.replaceChildren();
    add(pr, [h('span', { class: 'cap' }, 'Start from'), presets().map(([label, ids]) => h('button', { class: 'chip', type: 'button', onclick: () => { st.ids = ids.slice(0, MAX); changed(); } }, label)),
      list.length ? h('button', { class: 'btn', type: 'button', onclick: () => { st.ids = []; changed(); } }, 'Clear') : null]);
    $('#f-compare').textContent = list.length < 2
      ? 'Search above, press a photo in the strip at the top, or use the Compare buttons in the gallery to add robots. Up to four fit side by side.'
      : 'Side by side: ' + list.map(name).join(', ') + '. The radar ranks each robot against every version that discloses the measure; the table shows the maker-stated figures and marks the best value in each row.';
    boxEl.replaceChildren();
    if (!list.length) { boxEl.append(X.empty('No robots selected. Pick a starting set above or search for one.')); return; }
    const cards = h('div', { class: 'cr-grid', style: '--n:' + list.length }, list.map(robotCard));
    const rbox = h('div', { class: 'chart cmp-radar' }), legend = h('div', { class: 'legend' }, list.map((m, i) => h('span', null, dot(i), name(m))));
    const spec = specTable(list);
    const plotted = list.filter(m => AX.filter(a => isNum(a.get(m))).length >= 2);
    const sub = list.length - plotted.length;
    boxEl.append(cards, h('div', { class: 'cmp-mid' },
      h('div', { class: 'card cmp-radar-card' }, h('h3', null, 'Where each robot ranks'),
        h('p', { class: 'sub' }, 'Each axis ranks a robot among all ' + nf0.format(D.models.length) + ' versions that disclose that measure. The rim is the best on record; the center is the lowest, or not disclosed.'),
        rbox, legend,
        sub ? h('p', { class: 'note' }, X.trunc(list.filter(m => plotted.indexOf(m) < 0).map(name).join(', '), 120) + (sub === 1 ? ' discloses' : ' disclose') + ' too little to plot.') : null),
      h('div', { class: 'card cmp-spec-card' }, h('h3', null, 'Specifications'),
        h('p', { class: 'sub' }, 'Bars compare the selected robots only. A yellow Best marks the strongest value in a row where a higher or lower figure is clearly better. Rows with no disclosed value for any selected robot are hidden.'),
        h('div', { class: 'scroll' }, spec.table),
        spec.hidden.length ? h('p', { class: 'note' }, 'Hidden because none of these robots disclose them: ' + spec.hidden.join(', ') + '.') : null)),
      h('div', { class: 'card' }, h('h3', null, 'The money behind each maker'), h('p', { class: 'sub' }, 'Funding and valuations are as reported in the research; “Not disclosed” means none was found.'), h('div', { class: 'mk-grid' }, makerStrip(list))));
    requestAnimationFrame(() => radar(rbox, list));
  }
  subs.push(render);
  X.hooks.resize.push(() => { const l = st.ids.map(byId).filter(Boolean); const rb = root.querySelector('.cmp-radar'); if (rb) radar(rb, l); });

  /* ---------- tray ---------- */
  const tray = h('div', { class: 'tray', role: 'region', 'aria-label': 'Robots selected for comparison', hidden: true });
  document.body.append(tray);
  let inView = false;
  function drawTray() {
    tray.replaceChildren();
    const list = st.ids.map(byId).filter(Boolean);
    tray.hidden = !list.length || inView || !st.touched;
    if (tray.hidden) return;
    add(tray, [h('span', { class: 'tray-t' }, 'Compare ' + list.length + ' of ' + MAX),
      list.map((m, i) => h('span', { class: 'tray-c', style: '--slot:' + slotVar(i) }, X.thumb(m), h('span', { class: 'tn' }, X.trunc(name(m), 26)), h('button', { type: 'button', 'aria-label': 'Remove ' + name(m), onclick: () => removeId(m.id) }, '×'))),
      h('a', { class: 'btn-solid tray-go', href: '#compare', onclick: () => { inView = true; drawTray(); } }, 'Open compare')]);
  }
  subs.push(drawTray);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { inView = es.some(e => e.isIntersecting); drawTray(); }, { rootMargin: '0px 0px -10% 0px' }).observe($('#compare'));
  }

  /* ---------- records ---------- */
  const RB = [
    { k: 'payload', title: 'Strongest', sub: 'Heaviest payload', get: m => m.body.payload_kg, unit: ' kg' },
    { k: 'runtime', title: 'Longest running', sub: 'Runtime per charge', get: m => m.endurance.runtime_h, unit: ' h', conf: m => m.endurance.conf },
    { k: 'speed', title: 'Fastest walker', sub: 'Top walking speed', get: m => m.body.walk_speed_mps, unit: ' m/s' },
    { k: 'tops', title: 'Most AI compute', sub: 'Vendor TOPS on the main computer', get: m => m.compute.ai_tops, unit: ' TOPS', conf: m => m.compute.conf },
    { k: 'dof', title: 'Most joints', sub: 'Degrees of freedom in total', get: m => m.body.dof_total, unit: ' DoF' },
    { k: 'battery', title: 'Biggest battery', sub: 'Pack capacity', get: m => m.battery.capacity_wh, unit: ' Wh', conf: m => m.battery.conf },
    { k: 'pw', title: 'Strongest for its weight', sub: 'Payload per kg of robot', get: METRICS.pw.get, fmt: v => nf2.format(v) + ' kg/kg' },
    { k: 'price', title: 'Cheapest to buy', sub: 'Lowest list or preorder price', get: m => (m.price.basis === 'list' || m.price.basis === 'preorder') ? X.buyPrice(m) : null, min: true, fmt: X.fmtUSD, conf: m => m.price.conf },
  ];
  function recPool() {
    return D.models.filter(m => st.scope === 'all' || X.OBTAINABLE.has(m.status));
  }
  function recCard(b, pool) {
    const rows = pool.map(m => ({ m, v: b.get(m) })).filter(r => isNum(r.v) && r.v > 0);
    rows.sort((p, q) => b.min ? p.v - q.v : q.v - p.v);
    /* one entry per model: keep the best configuration of each producer's model line */
    const seen = new Set(), top = [];
    for (const r of rows) { const key = r.m.producer + '|' + (r.m.model || r.m.label); if (seen.has(key)) continue; seen.add(key); top.push(r); if (top.length >= 5) break; }
    const fmt = r => (b.fmt ? b.fmt(r.v) : fmtR(r.v) + (b.unit || ''));
    if (!top.length) return h('div', { class: 'card rec' }, h('h3', null, b.title), h('p', { class: 'sub' }, 'No version in this group discloses it.'));
    const lead = top[0], mx = b.min ? top[top.length - 1].v : lead.v, mn = top[0].v;
    return h('div', { class: 'card rec' },
      h('div', { class: 'rec-h' }, h('div', null, h('p', { class: 'cap' }, b.sub), h('h3', null, b.title))),
      h('div', { class: 'rec-lead' },
        h('div', { class: 'rec-img' }, X.hasPhoto(lead.m) ? h('img', { src: lead.m.media.p, alt: 'Photo of ' + name(lead.m), loading: 'lazy', decoding: 'async' }) : h('div', { class: 'rec-none' }, X.silhouette())),
        h('div', { class: 'rec-lt' }, h('div', { class: 'rec-v' }, X.withBadge(fmt(lead), b.conf ? b.conf(lead.m) : null)), h('div', { class: 'rec-n' }, h('b', null, lead.m.producer), ' ', lead.m.label),
          h('div', { class: 'rec-m' }, X.statusPill(lead.m.status)))),
      h('ol', { class: 'rec-l', start: 2 }, top.slice(1).map(r => h('li', null,
        h('button', { class: 'rec-b', type: 'button', title: 'Add to the compare tool', onclick: () => { addId(r.m.id); } }, X.thumb(r.m), h('span', { class: 'rn' }, h('b', null, r.m.producer), ' ', X.trunc(r.m.label, 30))),
        h('span', { class: 'rv' }, X.withBadge(fmt(r), b.conf ? b.conf(r.m) : null)),
        h('span', { class: 'rbar' }, h('i', { style: 'width:' + (b.min ? Math.max(8, 100 * mn / r.v) : Math.max(4, 100 * r.v / mx)).toFixed(1) + '%' }))))),
      h('div', { class: 'rec-f' }, h('button', { class: 'cmpbtn', type: 'button', onclick: () => addId(lead.m.id) }, '+ Compare the leader')));
  }
  function renderRecords() {
    const box = $('#rec-root'); if (!box) return;
    const pool = recPool();
    box.replaceChildren(
      h('div', { class: 'ctrl', style: 'margin-top:0' }, h('div', { class: 'seg2', role: 'group', 'aria-label': 'Which versions count' },
        [['obtainable', 'Shipping, pilot or preorder'], ['all', 'Every version']].map(([k, l]) => h('button', { type: 'button', 'aria-pressed': st.scope === k ? 'true' : 'false', onclick: () => { st.scope = k; renderRecords(); X.save(); } }, l))),
        h('span', { class: 'dim' }, nf0.format(pool.length) + ' versions counted')),
      h('div', { class: 'rec-grid' }, RB.map(b => recCard(b, pool))));
    $('#f-records').textContent = 'The leader in each category among ' + (st.scope === 'all' ? 'every version' : 'versions you can get today or order') + ', using the figures makers state. Many are demo claims or targets, so a mark beside a value tells you how well it is sourced. Press a name to add it to the compare tool.';
  }

  /* first view */
  if (!st.seeded) st.ids = DEFAULTS.filter(id => byId(id)).slice(0, MAX);
  render(); renderRecords(); drawTray();
}
if (window.HX && window.HX.ready) start(); else document.addEventListener('hx:ready', start, { once: true });
})();
