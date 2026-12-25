/* Money chapter: funding treemap, raised vs worth, capital per robot shipped, funding rounds, listed companies,
   shipment outlook and the price curve. Reads D.producers, D.market, D.compute and the optional D.finance. */
(function () {
'use strict';
function start() {
  const X = window.HX, D = X.D, h = X.h, add = X.add, $ = X.$, isNum = X.isNum, nf0 = X.nf0, nf1 = X.nf1, nf2 = X.nf2;
  const fmtUSDk = X.fmtUSDk, shortName = X.shortName, trunc = X.trunc, normKey = X.normKey;
  X.shortNum = X.shortNum || (n => !isNum(n) ? '—' : n >= 1e6 ? nf1.format(n / 1e6) + 'M' : n >= 1e3 ? nf1.format(n / 1e3) + 'k' : nf0.format(n));

  /* ---------- regions (shared with the map) ---------- */
  const REG = { cn: ['China', 'var(--r-cn)'], us: ['United States', 'var(--r-us)'], eu: ['Europe', 'var(--r-eu)'], asia: ['Other Asia', 'var(--r-asia)'], other: ['Rest of world', 'var(--r-other)'] };
  const REG_ORDER = ['cn', 'us', 'eu', 'asia', 'other'];
  const EU = new Set(['Germany', 'France', 'Italy', 'United Kingdom', 'Switzerland', 'Spain', 'Poland', 'Norway', 'Netherlands', 'Denmark', 'Sweden', 'Finland', 'Austria', 'Belgium', 'Ireland', 'Portugal', 'Czechia', 'Czech Republic']);
  const ASIA = new Set(['South Korea', 'Japan', 'India', 'Singapore', 'Taiwan', 'Vietnam', 'Thailand', 'Malaysia', 'Indonesia']);
  const regionOf = c => (c === 'China' || c === 'Hong Kong') ? 'cn' : c === 'United States' ? 'us' : EU.has(c) ? 'eu' : ASIA.has(c) ? 'asia' : 'other';
  X.region = { of: regionOf, info: REG, order: REG_ORDER, legend: () => REG_ORDER.map(k => X.legendItem('', REG[k][1], REG[k][0])) };

  const FIN = (D.finance && D.finance.v) ? D.finance : { rounds: [], listed: [], orders: [], by_producer: {}, benchmarks: {} };
  const EXCL_VAL = new Set(['huggingface']); /* its valuation is for the whole AI platform, not a robot business */
  const pkey = new Map(D.producers.map(p => [p.key, p]));
  const MK = (D.market && D.market.market) || [], FC = (D.market && D.market.forecasts) || [], BOM = (D.compute && D.compute.bom_and_cost) || [];
  const ST = { tm: 'funding', open: false };
  X.persist('money', () => ({ tm: ST.tm }), v => { if (v && (v.tm === 'funding' || v.tm === 'value')) ST.tm = v.tm; });
  const draws = [];
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('money: ' + name, e); } };
  const reg = (name, fn) => { draws.push([name, fn]); };
  X.hooks.resize.push(() => draws.forEach(d => safe(d[0], d[1])));

  const card = (title, sub, kids, o) => h('div', { class: 'card stack mx' + (o && o.cls ? ' ' + o.cls : ''), id: o && o.id },
    h('div', { class: 'mx-h' }, h('div', null, h('h3', null, title), sub ? h('p', { class: 'sub' }, sub) : null), o && o.ctrl ? o.ctrl : null), kids);
  const seg = (opts, get, set, label) => {
    const wrap = h('div', { class: 'seg2', role: 'group', 'aria-label': label });
    const paint = () => wrap.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-k') === get() ? 'true' : 'false'));
    opts.forEach(o => wrap.append(h('button', { type: 'button', 'data-k': o[0], onclick: () => { set(o[0]); paint(); } }, o[1])));
    paint(); return wrap;
  };
  const dataTable = (cols, rows) => h('details', { class: 'tv' }, h('summary', null, 'Show the data behind this chart'), h('div', { class: 'scroll' }, X.simpleTable(cols, rows)));
  const regLegend = (counts) => h('div', { class: 'legend' }, REG_ORDER.filter(k => !counts || counts[k]).map(k => X.legendItem('', REG[k][1], REG[k][0] + (counts && counts[k] != null ? ' ' + counts[k] : ''))));
  const srcLink = s => s && s.url ? X.link(s.url, s.label || 'Source') : null;
  /* 1-2-5 ticks for a log axis in dollars, thinned so labels keep at least `gap` pixels apart */
  function usdTicks(sc, gap) {
    const d = sc.domain(), out = []; let last = -1e9;
    for (let e = Math.floor(Math.log10(d[0])); e <= Math.ceil(Math.log10(d[1])); e++) for (const k of [1, 2, 5]) {
      const v = k * Math.pow(10, e); if (v < d[0] || v > d[1]) continue;
      const px = sc(v); if (Math.abs(px - last) >= gap) { out.push(v); last = px; }
    }
    return out;
  }

  /* =====================================================================
     1. Treemap: where the money sits
     ===================================================================== */
  function treemapCard() {
    const box = h('div', { class: 'chart tm' }), lg = h('div', { class: 'legend' }), tvBox = h('div'), sub = h('span'), note = h('p', { class: 'note' });
    const ctrl = seg([['funding', 'Funding raised'], ['value', 'Valuation']], () => ST.tm, k => { ST.tm = k; X.save(); draw(); }, 'What the rectangles measure');
    const el = card('Where the money sits', null, [box, lg, note, tvBox], { ctrl });
    el.querySelector('.mx-h > div').append(h('p', { class: 'sub' }, sub));
    function rows() {
      const key = ST.tm === 'value' ? 'valuation_usd' : 'funding_usd_total';
      return D.producers.filter(p => isNum(p[key]) && p[key] > 0 && !(ST.tm === 'value' && EXCL_VAL.has(p.key))).map(p => ({ p, v: p[key], reg: regionOf(p.country) })).sort((a, b) => b.v - a.v);
    }
    function draw() {
      const rs = rows(), total = d3.sum(rs, r => r.v), isV = ST.tm === 'value';
      sub.textContent = 'Each rectangle is one maker, sized by ' + (isV ? 'its latest reported valuation' : 'the total funding it has raised') + '. Color shows where it is based. ' + nf0.format(rs.length) + ' makers disclose ' + (isV ? 'a valuation' : 'a funding total') + ', together ' + fmtUSDk(total) + '.';
      box.replaceChildren();
      const W = X.rw(box), H = W < 620 ? 380 : 450;
      const svg = X.svgIn(box, W, H, 'Treemap of ' + (isV ? 'valuations' : 'funding raised') + ' by maker, colored by region');
      const root = d3.hierarchy({ children: rs }).sum(d => d.v || 0).sort((a, b) => b.value - a.value);
      d3.treemap().size([W, H]).paddingInner(2).round(true).tile(d3.treemapSquarify.ratio(1.15))(root);
      root.leaves().forEach(n => {
        const d = n.data, w = n.x1 - n.x0, hh = n.y1 - n.y0, p = d.p;
        const g = svg.append('g').attr('transform', 'translate(' + n.x0 + ',' + n.y0 + ')');
        g.append('rect').attr('width', w).attr('height', hh).attr('rx', 5).style('fill', REG[d.reg][1]);
        const nm = shortName(p.name);
        if (w >= 56 && hh >= 30) {
          const big = w > 200 && hh > 110;
          g.append('text').attr('x', 9).attr('y', big ? 28 : 19).style('fill', 'var(--on-r)').style('font-weight', 700).style('font-size', big ? '20px' : '12.5px').text(trunc(nm, Math.max(3, Math.floor((w - 14) / (big ? 11 : 7.1)))));
          if (hh >= 48) g.append('text').attr('x', 9).attr('y', big ? 50 : 36).style('fill', 'var(--on-r)').style('font-size', big ? '16px' : '12px').style('font-variant-numeric', 'tabular-nums').text(fmtUSDk(d.v) + (big ? '  ·  ' + Math.round(100 * d.v / total) + '%' : ''));
        }
        g.append('rect').attr('width', w).attr('height', hh).attr('fill', 'transparent')
          .on('pointermove pointerdown', e => X.showTip(e, [h('div', { class: 'tip-h' }, p.name), h('div', { class: 'tip-s' }, X.join([p.country, p.hq_city])), X.tipRow(isV ? 'Valuation' : 'Funding raised', fmtUSDk(d.v)), X.tipRow('Share of total', (100 * d.v / total).toFixed(1) + '%'),
            isNum(p.funding_usd_total) && isNum(p.valuation_usd) ? X.tipRow(isV ? 'Funding raised' : 'Valuation', fmtUSDk(isV ? p.funding_usd_total : p.valuation_usd)) : null,
            p.funding_note ? h('div', { class: 'tip-n' }, trunc(p.funding_note, 200)) : null]))
          .on('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); });
      });
      const by = {}; REG_ORDER.forEach(k => by[k] = 0); rs.forEach(r => by[r.reg] += r.v);
      lg.replaceChildren(); add(lg, REG_ORDER.filter(k => by[k] > 0).map(k => X.legendItem('', REG[k][1], REG[k][0] + ' ' + Math.round(100 * by[k] / total) + '%')));
      note.textContent = isV ? 'Valuations are the latest reported values and are not audited; some are market capitalizations of listed companies. Hugging Face is left out because its valuation covers its whole AI platform, not a robot business.'
        : 'Funding totals are the sums reported in the research and vary in how complete they are; makers that publish no total are not shown. Some totals include IPO proceeds.';
      tvBox.replaceChildren(dataTable([{ label: 'Maker', r: r => r.p.name }, { label: 'Country', r: r => r.p.country }, { label: isV ? 'Valuation' : 'Funding raised', num: true, r: r => fmtUSDk(r.v) }, { label: 'Share', num: true, r: r => (100 * r.v / total).toFixed(1) + '%' }], rs));
    }
    reg('treemap', draw);
    return el;
  }

  /* =====================================================================
     2. Raised vs worth
     ===================================================================== */
  function scatterCard() {
    const box = h('div', { class: 'chart' }), tvBox = h('div');
    const rs = D.producers.filter(p => isNum(p.funding_usd_total) && p.funding_usd_total > 0 && isNum(p.valuation_usd) && p.valuation_usd > 0 && !EXCL_VAL.has(p.key)).map(p => ({ p, f: p.funding_usd_total, v: p.valuation_usd, reg: regionOf(p.country) }));
    const el = card('Money raised against what a maker is worth', 'Each dot is a maker that discloses both. Dashed lines mark valuations of 1, 3, 10 and 30 times the money raised. Both axes are logarithmic, so each gridline is ten times the one before.', [box, regLegend(), h('p', { class: 'note' }, 'A valuation far above funding means investors price in growth that has not been paid for yet. Several valuations are market capitalizations of listed companies, and some funding totals include IPO proceeds.'), tvBox]);
    function draw() {
      if (rs.length < 3) { box.replaceChildren(X.empty('Too few makers disclose both figures to plot.')); return; }
      box.replaceChildren();
      const W = X.rw(box), H = W < 560 ? 380 : 440, m = { l: 58, r: 70, t: 26, b: 46 };
      const svg = X.svgIn(box, W, H, 'Scatter of money raised against valuation for makers that disclose both');
      const xs = d3.scaleLog().domain([d3.min(rs, r => r.f) / 1.6, d3.max(rs, r => r.f) * 1.7]).range([m.l, W - m.r]);
      const ys = d3.scaleLog().domain([d3.min(rs, r => r.v) / 1.6, d3.max(rs, r => r.v) * 1.7]).range([H - m.b, m.t]);
      usdTicks(ys, 30).forEach(t => { svg.append('line').attr('class', 'gl').attr('x1', m.l).attr('x2', W - m.r).attr('y1', ys(t)).attr('y2', ys(t)); svg.append('text').attr('class', 'ref').attr('x', m.l - 8).attr('y', ys(t)).attr('dy', '0.35em').attr('text-anchor', 'end').text(fmtUSDk(t)); });
      usdTicks(xs, 62).forEach(t => { svg.append('line').attr('class', 'gl').attr('y1', m.t).attr('y2', H - m.b).attr('x1', xs(t)).attr('x2', xs(t)); svg.append('text').attr('class', 'ref').attr('x', xs(t)).attr('y', H - m.b + 18).attr('text-anchor', 'middle').text(fmtUSDk(t)); });
      svg.append('line').attr('class', 'ax').attr('x1', m.l).attr('x2', W - m.r).attr('y1', H - m.b).attr('y2', H - m.b);
      svg.append('text').attr('class', 'ref').attr('x', (m.l + W - m.r) / 2).attr('y', H - 6).attr('text-anchor', 'middle').text('Total funding raised');
      svg.append('text').attr('class', 'ref').attr('transform', 'translate(13,' + (m.t + (H - m.t - m.b) / 2) + ') rotate(-90)').attr('text-anchor', 'middle').text('Latest valuation');
      const x0 = xs.domain()[0], x1 = xs.domain()[1], y0 = ys.domain()[0], y1 = ys.domain()[1];
      [1, 3, 10, 30].forEach(k => {
        const a = Math.max(x0, y0 / k), b = Math.min(x1, y1 / k); if (!(a < b)) return;
        svg.append('line').attr('x1', xs(a)).attr('y1', ys(k * a)).attr('x2', xs(b)).attr('y2', ys(k * b)).style('stroke', 'var(--axis)').style('stroke-width', 1.2).style('stroke-dasharray', '5 4');
        const exitsRight = b >= x1 * 0.9999, lx = exitsRight ? xs(b) + 6 : xs(b), ly = exitsRight ? ys(k * b) + 4 : m.t - 8;
        svg.append('text').attr('class', 'ref').attr('x', lx).attr('y', ly).attr('text-anchor', exitsRight ? 'start' : 'middle').text(k === 1 ? '1× raised' : k + '× raised');
      });
      const pts = rs.map(r => ({ r, x: xs(r.f), y: ys(r.v) }));
      pts.forEach(q => svg.append('circle').attr('cx', q.x).attr('cy', q.y).attr('r', 6.5).style('fill', REG[q.r.reg][1]).style('stroke', 'var(--surface)').style('stroke-width', 2));
      const placed = [];
      pts.slice().sort((a, b) => b.r.v - a.r.v).slice(0, 16).forEach(q => {
        const t = shortName(q.r.p.name), w = t.length * 6.3 + 4;
        const cands = [[q.x + 10, q.y, 'start'], [q.x - 10 - w, q.y, 'end'], [q.x + 10, q.y - 14, 'start'], [q.x + 10, q.y + 14, 'start'], [q.x - 10 - w, q.y - 14, 'end'], [q.x - 10 - w, q.y + 14, 'end']];
        for (const c of cands) {
          const x = c[2] === 'start' ? c[0] : c[0] + w;
          if (x - (c[2] === 'start' ? 0 : w) < m.l - 2 || x + (c[2] === 'start' ? w : 0) > W - 2) continue;
          const bx = c[0], by = c[1];
          if (placed.some(b => bx < b.x + b.w && bx + w > b.x && Math.abs(by - b.y) < 13)) continue;
          placed.push({ x: bx, w, y: by });
          svg.append('text').attr('class', 'dlab').attr('x', x).attr('y', by).attr('dy', '0.35em').attr('text-anchor', c[2]).text(t);
          break;
        }
      });
      svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
        .on('pointermove pointerdown', e => {
          const rc = box.getBoundingClientRect(), q = X.nearest(pts, e.clientX - rc.left, e.clientY - rc.top, 26);
          if (!q) { X.hideTip(); return; }
          const p = q.r.p;
          X.showTip(e, [h('div', { class: 'tip-h' }, p.name), h('div', { class: 'tip-s' }, X.join([p.country, p.hq_city])), X.tipRow('Raised', fmtUSDk(q.r.f)), X.tipRow('Valuation', fmtUSDk(q.r.v)), X.tipRow('Valuation ÷ raised', nf1.format(q.r.v / q.r.f) + '×'),
            p.funding_note ? h('div', { class: 'tip-n' }, trunc(p.funding_note, 220)) : null]);
        }).on('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); });
    }
    tvBox.append(dataTable([{ label: 'Maker', r: r => r.p.name }, { label: 'Raised', num: true, r: r => fmtUSDk(r.f) }, { label: 'Valuation', num: true, r: r => fmtUSDk(r.v) }, { label: 'Multiple', num: true, r: r => nf1.format(r.v / r.f) + '×' }], rs.slice().sort((a, b) => b.v - a.v)));
    reg('scatter', draw);
    return el;
  }

  /* =====================================================================
     3. Capital behind each robot shipped in 2025
     ===================================================================== */
  function perUnitCard() {
    const sp = (D.market && D.market.shipments_by_producer) || [], prio = { official: 3, reported: 2, estimated: 1 };
    const byNorm = new Map(D.producers.map(p => [normKey(p.name), p]));
    const best = new Map();
    sp.forEach(x => {
      if (x.year !== 2025 || !isNum(x.units) || x.units < 100) return;
      if (/,/.test(x.producer.replace(/\([^)]*\)/g, ''))) return;
      const p = byNorm.get(normKey(x.producer)); if (!p) return;
      const cur = best.get(p.key);
      if (!cur || (prio[x.basis] || 0) > (prio[cur.basis] || 0) || ((prio[x.basis] || 0) === (prio[cur.basis] || 0) && x.units > cur.units)) best.set(p.key, { p, units: x.units, basis: x.basis });
    });
    const rows = Array.from(best.values()).filter(r => isNum(r.p.funding_usd_total) || isNum(r.p.valuation_usd)).map(r => ({
      p: r.p, units: r.units, basis: r.basis, f: r.p.funding_usd_total, v: EXCL_VAL.has(r.p.key) ? null : r.p.valuation_usd,
      fpu: isNum(r.p.funding_usd_total) ? r.p.funding_usd_total / r.units : null, vpu: isNum(r.p.valuation_usd) && !EXCL_VAL.has(r.p.key) ? r.p.valuation_usd / r.units : null })).sort((a, b) => b.units - a.units);
    if (rows.length < 3) return null;
    const mxF = d3.max(rows, r => r.fpu) || 1, mxV = d3.max(rows, r => r.vpu) || 1;
    const bar = (v, mx, color) => isNum(v) ? h('div', { class: 'ubar' }, h('b', null, fmtUSDk(v)), h('span', null, h('i', { style: 'width:' + Math.max(3, 100 * v / mx).toFixed(1) + '%;background:' + color }))) : X.dash();
    const tbl = h('table', { class: 'tbl mxt' }, h('thead', null, h('tr', null, ['Maker', 'Shipped in 2025', 'Funding raised', 'Funding per robot', 'Valuation', 'Valuation per robot'].map((t, i) => h('th', { class: i && (i === 1 || i === 2 || i === 4) ? 'num' : '' }, t)))),
      h('tbody', null, rows.map(r => h('tr', null,
        h('td', null, h('span', { class: 'nm' }, h('i', { class: 'rdot', style: 'background:' + REG[regionOf(r.p.country)][1] + ';margin-right:7px' }), shortName(r.p.name))),
        h('td', { class: 'num' }, nf0.format(r.units), h('span', { class: 'sm' }, r.basis)),
        h('td', { class: 'num' }, isNum(r.f) ? fmtUSDk(r.f) : X.dash()),
        h('td', null, bar(r.fpu, mxF, 'var(--c1)')),
        h('td', { class: 'num' }, isNum(r.v) ? fmtUSDk(r.v) : X.dash()),
        h('td', null, bar(r.vpu, mxV, 'var(--c2)'))))));
    return card('Capital behind each robot shipped', 'Funding raised and valuation divided by the humanoids each maker shipped in 2025. It is a rough index of how much investor money stands behind every delivery, not a price or a margin.',
      [h('div', { class: 'scroll' }, tbl), h('p', { class: 'note' }, 'Shipment counts are analyst estimates unless marked official or reported, and funding is cumulative since founding, so the figures flatter makers that raised little and shipped a lot. Valuations of listed makers are market capitalizations. Only makers with at least 100 shipments in 2025 are shown.')]);
  }

  /* =====================================================================
     4. Funding rounds: a timeline from the research, or a ranked list from the market table
     ===================================================================== */
  const parseDate = s => { const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(String(s || '')); if (!m) return null; return Date.UTC(+m[1], m[2] ? +m[2] - 1 : 6, m[3] ? +m[3] : 15); };
  function roundsCard() {
    const ev = (FIN.rounds || []).filter(r => isNum(r.amount_usd) && r.amount_usd > 0 && parseDate(r.date) && r.kind !== 'acquisition' && r.kind !== 'secondary').map(r => {
      const p = pkey.get(r.key) || null;
      return { t: parseDate(r.date), amount: r.amount_usd, p, name: r.name || (p ? p.name : r.key), round: r.round, date: r.date, post: r.post_money_usd, inv: r.investors || [], note: r.note, src: r.source, reg: regionOf((p && p.country) || r.country), conf: r.conf };
    }).sort((a, b) => a.t - b.t);
    if (ev.length >= 12) return roundsTimeline(ev);
    return roundsList();
  }
  function roundsTimeline(ev) {
    const box = h('div', { class: 'chart' }), tvBox = h('div');
    const total = d3.sum(ev, e => e.amount), nMakers = new Set(ev.map(e => e.name)).size;
    const el = card('Funding rounds, 2020 to today', nf0.format(ev.length) + ' priced rounds at ' + nf0.format(nMakers) + ' makers add up to ' + fmtUSDk(total) + '. Each dot is one round: higher means a bigger round, and a bigger dot also means a bigger round. Hover or press a dot for investors and the source.', [box, regLegend(), h('p', { class: 'note' }, 'Rounds are as reported by the makers or the press, in US dollars at about the exchange rate on the announcement date. Rounds whose amount was not disclosed are not shown, and acquisitions and employee share sales are left out. IPOs and share placings by listed makers are included. A date with no month is placed mid-year.'), tvBox]);
    function draw() {
      box.replaceChildren();
      const W = X.rw(box), H = W < 560 ? 360 : 430, m = { l: 58, r: 18, t: 14, b: 34 };
      const svg = X.svgIn(box, W, H, 'Timeline of funding rounds by date and amount, colored by region');
      const t0 = Date.UTC(new Date(ev[0].t).getUTCFullYear(), 0, 1), t1 = Date.UTC(new Date(ev[ev.length - 1].t).getUTCFullYear() + 1, 0, 1);
      const xs = d3.scaleTime().domain([t0, t1]).range([m.l, W - m.r]);
      const ys = d3.scaleLog().domain([Math.max(1e6, d3.min(ev, e => e.amount) / 1.8), d3.max(ev, e => e.amount) * 1.5]).range([H - m.b, m.t]);
      usdTicks(ys, 30).forEach(t => { svg.append('line').attr('class', 'gl').attr('x1', m.l).attr('x2', W - m.r).attr('y1', ys(t)).attr('y2', ys(t)); svg.append('text').attr('class', 'ref').attr('x', m.l - 8).attr('y', ys(t)).attr('dy', '0.35em').attr('text-anchor', 'end').text(fmtUSDk(t)); });
      d3.utcYear.range(t0, t1 + 1).forEach(d => { svg.append('line').attr('class', 'gl').attr('y1', m.t).attr('y2', H - m.b).attr('x1', xs(d)).attr('x2', xs(d)); svg.append('text').attr('class', 'ref').attr('x', xs(d) + 5).attr('y', H - m.b + 18).text(d.getUTCFullYear()); });
      svg.append('line').attr('class', 'ax').attr('x1', m.l).attr('x2', W - m.r).attr('y1', H - m.b).attr('y2', H - m.b);
      const rr = a => Math.max(3.5, Math.min(17, Math.sqrt(a / 1e6) * 0.62 + 2.5));
      const pts = ev.map(e => ({ e, x: xs(e.t), y: ys(e.amount), r: rr(e.amount) }));
      pts.slice().sort((a, b) => b.r - a.r).forEach(q => svg.append('circle').attr('cx', q.x).attr('cy', q.y).attr('r', q.r).style('fill', REG[q.e.reg][1]).style('fill-opacity', 0.82).style('stroke', 'var(--surface)').style('stroke-width', 1.5));
      const placed = [];
      pts.slice().sort((a, b) => b.e.amount - a.e.amount).slice(0, 12).forEach(q => {
        const t = shortName(q.e.name) + ' ' + fmtUSDk(q.e.amount), w = t.length * 6.2, right = q.x + q.r + 5 + w < W - 4, x = right ? q.x + q.r + 5 : q.x - q.r - 5 - w;
        if (placed.some(b => x < b.x + b.w && x + w > b.x && Math.abs(q.y - b.y) < 13)) return;
        placed.push({ x, w, y: q.y });
        svg.append('text').attr('class', 'dlab').attr('x', right ? x : x + w).attr('y', q.y).attr('dy', '0.35em').attr('text-anchor', right ? 'start' : 'end').text(t);
      });
      svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
        .on('pointermove pointerdown', e0 => {
          const rc = box.getBoundingClientRect(), q = X.nearest(pts, e0.clientX - rc.left, e0.clientY - rc.top, 24);
          if (!q) { X.hideTip(); return; }
          const e = q.e;
          X.showTip(e0, [h('div', { class: 'tip-h' }, e.name), h('div', { class: 'tip-s' }, X.join([e.round, e.date])), X.tipRow('Amount', fmtUSDk(e.amount)), isNum(e.post) ? X.tipRow('Valuation after', fmtUSDk(e.post)) : null,
            e.inv.length ? h('div', { class: 'tip-n' }, 'Investors: ' + trunc(e.inv.slice(0, 5).join(', '), 150)) : null, e.note ? h('div', { class: 'tip-n' }, trunc(e.note, 160)) : null, e.src && e.src.label ? h('div', { class: 'tip-n' }, 'Source: ' + trunc(e.src.label, 80)) : null]);
        }).on('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); });
    }
    tvBox.append(dataTable([{ label: 'Date', r: e => e.date }, { label: 'Maker', r: e => e.name }, { label: 'Round', r: e => e.round }, { label: 'Amount', num: true, r: e => fmtUSDk(e.amount) }, { label: 'Valuation after', num: true, r: e => isNum(e.post) ? fmtUSDk(e.post) : null }, { label: 'Investors', cls: 'wrapc', r: e => trunc(e.inv.slice(0, 5).join(', '), 120) }, { label: 'Source', r: e => srcLink(e.src) }], ev.slice().reverse()));
    reg('rounds', draw);
    return el;
  }
  function roundsList() {
    const items = MK.filter(x => /^Funding:/.test(x.metric) && isNum(x.value_num) && x.value_num > 0 && !/cumulative|total/i.test(x.value)).map(x => {
      const nm = x.metric.replace(/^Funding:\s*/, ''), low = nm.toLowerCase();
      const p = D.producers.find(q => low.indexOf(shortName(q.name).toLowerCase()) === 0) || null;
      return { name: nm, v: x.value_num * 1e6, year: x.year, text: x.value, reg: p ? regionOf(p.country) : 'other', src: x.source && x.source[0] };
    }).sort((a, b) => b.v - a.v);
    if (items.length < 4) return null;
    const box = h('div', { class: 'chart' });
    const el = card('Biggest recent funding rounds', 'Rounds of 2025 and 2026 reported in the research, largest first. The bar is the amount raised in that round; the text gives the valuation where one was reported.', [box, regLegend(), h('p', { class: 'note' }, 'Amounts are as reported and several are unconfirmed or reported by one outlet. Skild AI and Physical Intelligence build general robot software rather than humanoid bodies. Rounds with no stated amount are left out.')]);
    reg('roundlist', () => X.hbars(box, items.slice(0, 14).map(i => ({ label: i.name, value: i.v, color: REG[i.reg][1], tip: [h('div', { class: 'tip-h' }, i.name), X.tipRow('Amount', fmtUSDk(i.v)), X.tipRow('Year', String(i.year)), h('div', { class: 'tip-n' }, trunc(i.text, 220))] })), { labelW: 170, fmt: fmtUSDk, valueName: 'Amount', label: 'Largest funding rounds' }));
    return el;
  }

  /* =====================================================================
     5. Listed companies (research)
     ===================================================================== */
  const CF = { reported: ['R', 'Reported by the press or a data aggregator, not read from the filing'], 'single-source': ['1', 'Only one outlet or aggregator was found for this figure'], estimated: ['E', 'Estimated by the researcher from other figures'], claim: ['C', 'A company claim that has not been independently confirmed'] };
  const cfb = c => { const d = CF[c]; return d ? h('span', { class: 'cf cf-' + (c === 'estimated' ? 'estimated' : 'reported'), title: d[1] }, d[0]) : null; };
  const signed = v => isNum(v) ? (v < 0 ? '−' : '') + fmtUSDk(Math.abs(v)) : null;
  function listedTable(rows, mx) {
    return h('div', { class: 'scroll' }, h('table', { class: 'tbl mxt' },
      h('thead', null, h('tr', null, ['Company', 'Market value', 'Revenue', 'Net income', 'What it says about humanoids', 'Source'].map((t, i) => h('th', { class: i > 0 && i < 4 ? 'num' : '' }, t)))),
      h('tbody', null, rows.map(r => h('tr', null,
        h('td', null, h('span', { class: 'nm' }, r.company || r.name), h('span', { class: 'sm' }, X.join([r.ticker, r.exchange]))),
        h('td', { class: 'num' }, isNum(r.market_cap_usd) ? [h('b', null, fmtUSDk(r.market_cap_usd)), cfb(r.conf), h('span', { class: 'sm' }, r.market_cap_as_of || ''), h('span', { class: 'ubar' }, h('span', null, h('i', { style: 'width:' + Math.max(2, 100 * r.market_cap_usd / mx).toFixed(1) + '%;background:var(--accent)' })))] : X.dash()),
        h('td', { class: 'num' }, isNum(r.revenue_usd) ? [fmtUSDk(r.revenue_usd), h('span', { class: 'sm' }, trunc((r.fiscal_period || '').replace(/\s*\(.*$/, ''), 24))] : X.dash()),
        h('td', { class: 'num' }, isNum(r.net_income_usd) ? [signed(r.net_income_usd), h('span', { class: 'sm' }, r.net_income_usd < 0 ? 'loss' : 'profit')] : X.dash()),
        h('td', { class: 'wrapc' }, isNum(r.humanoid_revenue_usd) ? [h('b', null, fmtUSDk(r.humanoid_revenue_usd) + ' humanoid revenue. '), trunc(r.humanoid_note || '', 200)] : (trunc(r.humanoid_note || '', 230) || X.dash())),
        h('td', { class: 'wrapc' }, (r.sources && r.sources[0]) ? srcLink({ url: r.sources[0].url, label: 'Filing or quote' }) : X.dash()))))));
  }
  function listedCard() {
    const all = (FIN.listed || []).filter(r => isNum(r.market_cap_usd) || isNum(r.revenue_usd));
    if (all.length < 3) return null;
    const byCap = (a, b) => (b.market_cap_usd || 0) - (a.market_cap_usd || 0);
    const makers = all.filter(r => r.kind === 'maker').sort(byCap), parents = all.filter(r => r.kind !== 'maker').sort(byCap);
    const hum = makers.filter(r => isNum(r.humanoid_revenue_usd)).sort((a, b) => b.humanoid_revenue_usd - a.humanoid_revenue_usd);
    const lead = hum.length ? ' Humanoid sales are reported separately by only ' + hum.length + ' of them' + (hum[0] ? ': ' + (hum[0].company) + ' reports ' + fmtUSDk(hum[0].humanoid_revenue_usd) + (hum[1] ? ' and ' + hum[1].company + ' ' + fmtUSDk(hum[1].humanoid_revenue_usd) : '') + '.' : '.') : '';
    const kids = [listedTable(makers, d3.max(makers, r => r.market_cap_usd) || 1)];
    if (parents.length) kids.push(h('details', { class: 'tv' }, h('summary', null, 'Show ' + parents.length + ' parent groups that run humanoid programs'), listedTable(parents, d3.max(parents, r => r.market_cap_usd) || 1)));
    kids.push(h('p', { class: 'note' }, 'Market values are in US dollars on the date shown under each; stock prices move daily. Revenue and net income are for the fiscal period shown, converted at about that period’s average exchange rate. A parent group’s revenue has little to do with robots. A marker beside a market value means it is not read straight from an official filing (R: reported, 1: single source, E: estimated, C: company claim). Unitree’s full-year figures come from its pre-listing filing, not a final audited report.'));
    return card('Listed companies: what the public numbers show', makers.length + ' robot makers trade on an exchange, worth ' + fmtUSDk(d3.sum(makers, r => r.market_cap_usd || 0)) + ' together.' + lead, kids);
  }

  /* =====================================================================
     5b. What the research changed or questions
     ===================================================================== */
  function updatesCard() {
    const patch = FIN.patch || {}, pk = Object.keys(patch);
    const listedKeys = new Set((FIN.listed || []).filter(r => isNum(r.market_cap_usd)).map(r => r.key));
    const diffs = [];
    Object.keys(FIN.by_producer || {}).forEach(k => {
      const p = pkey.get(k); if (!p || patch[k]) return;
      const rs = (FIN.by_producer[k].rounds || []).filter(r => r.kind !== 'acquisition' && r.kind !== 'secondary');
      const sum = d3.sum(rs, r => r.amount_usd || 0);
      const big = rs.slice().sort((a, b) => (b.amount_usd || 0) - (a.amount_usd || 0))[0];
      if (sum > 0 && (!isNum(p.funding_usd_total) ? true : sum > p.funding_usd_total * 1.1)) diffs.push({ p, what: 'Funding raised', page: isNum(p.funding_usd_total) ? p.funding_usd_total : null, found: sum, text: (isNum(p.funding_usd_total) ? 'The rounds itemized in the research add up to more than the page shows' : 'The page shows no total; the rounds itemized in the research add up to this') + ' (' + rs.filter(r => isNum(r.amount_usd)).length + ' rounds with a stated amount, a floor because some rounds have none).', src: big && big.source });
      if (!listedKeys.has(k)) {
        const vr = rs.filter(r => (r.kind === 'venture' || r.kind === 'ipo' || r.kind === 'spac') && isNum(r.post_money_usd)).sort((a, b) => a.date < b.date ? -1 : 1).pop();
        if (vr && (!isNum(p.valuation_usd) || Math.abs(vr.post_money_usd / p.valuation_usd - 1) > 0.25)) diffs.push({ p, what: 'Valuation', page: isNum(p.valuation_usd) ? p.valuation_usd : null, found: vr.post_money_usd, text: trunc(vr.round + ', ' + vr.date + (vr.conf !== 'official' ? ' (' + vr.conf + ')' : '') + '.', 120), src: vr.source });
      }
    });
    (FIN.listed || []).filter(r => r.kind === 'maker' && isNum(r.market_cap_usd)).forEach(r => {
      const p = pkey.get(r.key); if (!p || patch[r.key] || !isNum(p.valuation_usd)) return;
      if (Math.abs(r.market_cap_usd / p.valuation_usd - 1) > 0.25) diffs.push({ p, what: 'Valuation', page: p.valuation_usd, found: r.market_cap_usd, text: 'Stock market value on ' + (r.market_cap_as_of || 'the date shown') + (r.conf && r.conf !== 'official' ? ' (' + r.conf + ')' : '') + ', which moves daily. The page keeps its own valuation.', src: r.sources && r.sources[0] });
    });
    if (!pk.length && !diffs.length) return null;
    diffs.sort((a, b) => (b.found || 0) - (a.found || 0));
    const kids = [];
    if (pk.length) {
      const rows = pk.map(k => ({ k, v: patch[k], fs: Object.keys(patch[k].set) }));
      const lab = f => f === 'valuation_usd' ? 'Valuation' : 'Funding raised';
      const stack = (r, fn) => h('div', { class: 'stk' }, r.fs.map(f => h('div', null, fn(f))));
      kids.push(h('h4', { class: 'mx-sub' }, 'Corrected on this page (' + rows.length + ' makers)'),
        h('div', { class: 'scroll' }, X.simpleTable([{ label: 'Maker', r: r => shortName(r.v.name) }, { label: 'Figure', r: r => stack(r, lab) }, { label: 'Before', num: true, r: r => stack(r, f => isNum(r.v.before[f]) ? fmtUSDk(r.v.before[f]) : 'none') }, { label: 'Now', num: true, r: r => stack(r, f => fmtUSDk(r.v.set[f])) }, { label: 'What changed', cls: 'wrapc', r: r => r.v.note }, { label: 'Source', r: r => srcLink(r.v.source) }], rows)));
    }
    if (diffs.length) kids.push(h('h4', { class: 'mx-sub' }, 'Figures that differ but were left as they were (' + diffs.length + ')'),
      h('div', { class: 'scroll' }, X.simpleTable([{ label: 'Maker', r: r => shortName(r.p.name) }, { label: 'Figure', r: r => r.what }, { label: 'On the page', num: true, r: r => isNum(r.page) ? fmtUSDk(r.page) : 'none' }, { label: 'Research found', num: true, r: r => fmtUSDk(r.found) }, { label: 'Note', cls: 'wrapc', r: r => r.text }, { label: 'Source', cls: 'wrapc', r: r => r.src ? srcLink({ url: r.src.url, label: (r.what === 'Valuation' ? '' : 'Largest round: ') + trunc(r.src.label || 'Source', 70) }) : null }], diffs)));
    return card('What this research changed or questions', pk.length + ' makers had headline figures corrected from newer reports. ' + diffs.length + ' more figures differ between the page and the rounds or market values the research found; those are shown but not applied, because sources can mean different things by “raised” or “valued”.', kids);
  }

  /* =====================================================================
     6. Shipments: measured, forecast and targets, by year
     ===================================================================== */
  const find = (list, o) => list.find(x => (!o.metric || o.metric.test(x.metric)) && (o.year == null || x.year === o.year) && (!o.by || o.by.test(x.by || '')) && (!o.val || o.val.test(String(x.value))));
  const FPTS = [
    { y: 2024, lo: 2300, hi: 2960, kind: 'i', label: 'Inferred from growth rates', find: [MK, { year: 2024, by: /own arithmetic/ }] },
    { y: 2025, n: 13318, kind: 'm', label: 'Omdia', find: [MK, { metric: /^Global humanoid shipments$/, year: 2025, by: /Omdia/ }] },
    { y: 2025, n: 18000, kind: 'm', label: 'IDC', find: [MK, { metric: /^Global humanoid shipments$/, year: 2025, by: /IDC/ }] },
    { y: 2025, n: 20000, kind: 'm', label: 'Bank of America (secondary)', find: [MK, { metric: /Global humanoid sales/, year: 2025, by: /Bank of America/ }] },
    { y: 2026, n: 50000, kind: 'f', label: 'Counterpoint, full year', find: [MK, { year: 2026, by: /Counterpoint/, val: /50,000/ }] },
    { y: 2026, n: 60000, kind: 'f', label: 'Smart Analytics Global', find: [MK, { year: 2026, by: /Smart Analytics Global$/, val: /60,000/ }] },
    { y: 2026, n: 90000, kind: 'f', label: 'Bank of America, sales', find: [MK, { year: 2026, by: /Bank of America/, val: /90,000/ }] },
    { y: 2028, n: 30000, kind: 't', label: 'Hyundai / Boston Dynamics plant capacity', find: [FC, { year: 2028, by: /Hyundai/ }] },
    { y: 2030, n: 500000, kind: 'f', label: 'Smart Analytics Global', find: [FC, { year: 2030, by: /Smart Analytics/ }] },
    { y: 2030, lo: 300000, hi: 400000, kind: 'f', label: 'J.P. Morgan (US-made only)', find: [FC, { year: 2030, by: /J\.P\. Morgan/, metric: /US-made/ }] },
    { y: 2030, n: 750000, plus: true, kind: 'f', label: 'IDC', find: [FC, { year: 2030, by: /^IDC/ }] },
    { y: 2030, n: 500000, kind: 't', label: 'Lingyi iTech target', find: [FC, { year: 2030, by: /Lingyi/ }] },
    { y: 2030, n: 1000000, kind: 't', label: 'XPENG target', find: [FC, { year: 2030, by: /XPENG/ }] },
    { y: 2030, n: 5000000, kind: 't', label: 'NEURA target', find: [FC, { year: 2030, by: /NEURA/ }] },
    { y: 2035, n: 1500000, kind: 'f', label: 'J.P. Morgan (US-made only)', find: [FC, { year: 2035, by: /J\.P\. Morgan/, metric: /US-made/ }] },
    { y: 2035, n: 2600000, kind: 'f', label: 'Omdia', find: [FC, { year: 2035, by: /Omdia/ }] },
  ];
  function forecastCard() {
    const pts = FPTS.map(p => { const hit = p.find[1] ? find(p.find[0], p.find[1]) : null; return hit ? Object.assign({}, p, { hit }) : null; }).filter(Boolean);
    if (pts.length < 6) return null;
    const box = h('div', { class: 'chart' }), tvBox = h('div');
    const m25 = pts.filter(p => p.y === 2025 && p.kind === 'm').map(p => p.n), f30 = pts.filter(p => p.y === 2030 && p.kind === 'f' && /Global|IDC|Smart/.test(p.label) || (p.y === 2030 && p.label === 'IDC')).map(p => p.n);
    const lo30 = Math.min.apply(null, f30), hi30 = Math.max.apply(null, f30), lo25 = Math.min.apply(null, m25), hi25 = Math.max.apply(null, m25);
    const sub = 'Analyst counts of humanoids shipped, forecasts and company targets, one row per source, grouped by year. The scale is logarithmic: each gridline is ten times the one before.' +
      (f30.length && m25.length ? ' Analysts see ' + X.shortNum(lo30) + ' to ' + X.shortNum(hi30) + '+ a year by 2030, about ' + Math.round(lo30 / hi25) + ' to ' + Math.round(hi30 / lo25) + ' times the 2025 count.' : '');
    const el = card('How many humanoids: shipped so far and forecast', sub, [box, h('div', { class: 'legend' }, [X.legendItem('', 'var(--ink)', 'Counted or estimated shipments'), X.legendItem('hollow', 'var(--accent)', 'Analyst forecast'), X.legendItem('dia', 'var(--c2)', 'Company target or plant capacity'), X.legendItem('hollow', 'var(--ink-3)', 'Inferred, not published')]),
      h('p', { class: 'note' }, 'Counts differ by what is included: Omdia and IDC count wheeled and bipedal robots, Bank of America counts sales, and J.P. Morgan counts only robots made in the United States. Company targets are ambitions, not forecasts. Full-year 2026 figures are estimates made before the year ended.'), tvBox]);
    const years = Array.from(new Set(pts.map(p => p.y))).sort((a, b) => a - b);
    function draw() {
      box.replaceChildren();
      const W = X.rw(box), narrow = W < 560, lw = narrow ? 124 : 214, rowH = 26, gh = 30, top = 26;
      const groups = years.map(y => ({ y, rows: pts.filter(p => p.y === y).sort((a, b) => (a.n || a.lo) - (b.n || b.lo)) }));
      const H = top + groups.reduce((s, g) => s + gh + g.rows.length * rowH, 0) + 28;
      const svg = X.svgIn(box, W, H, 'Dot plot of humanoid shipment counts, forecasts and targets by year and source');
      const xs = d3.scaleLog().domain([1e3, 1e7]).range([lw, W - (narrow ? 62 : 96)]);
      [1e3, 1e4, 1e5, 1e6, 1e7].forEach(t => {
        svg.append('line').attr('class', 'gl').attr('x1', xs(t)).attr('x2', xs(t)).attr('y1', top - 6).attr('y2', H - 22);
        svg.append('text').attr('class', 'ref').attr('x', xs(t)).attr('y', top - 12).attr('text-anchor', 'middle').text(X.shortNum(t)); svg.append('text').attr('class', 'ref').attr('x', xs(t)).attr('y', H - 6).attr('text-anchor', 'middle').text(X.shortNum(t));
      });
      let y = top; const all = [];
      groups.forEach(g => {
        svg.append('text').attr('x', 0).attr('y', y + 20).style('font', '800 22px var(--font-display)').style('font-stretch', '66%').style('fill', 'var(--ink)').text(g.y);
        svg.append('line').attr('x1', 44).attr('x2', W).attr('y1', y + 14).attr('y2', y + 14).style('stroke', 'var(--line)');
        y += gh;
        g.rows.forEach(p => {
          const cy = y + rowH / 2;
          svg.append('text').attr('class', 'lbl').attr('x', lw - 12).attr('y', cy).attr('dy', '0.35em').attr('text-anchor', 'end').style('font-size', '12px').text(trunc(p.label, Math.floor((lw - 18) / 6.3)));
          const col = p.kind === 'm' ? 'var(--ink)' : p.kind === 't' ? 'var(--c2)' : p.kind === 'i' ? 'var(--ink-3)' : 'var(--accent)';
          const solid = p.kind === 'm', hi = p.hi != null ? p.hi : p.n, lo = p.lo != null ? p.lo : p.n;
          const mark = (v) => p.kind === 't'
            ? svg.append('path').attr('d', 'M0,-7L7,0L0,7L-7,0Z').attr('transform', 'translate(' + xs(v) + ',' + cy + ')').style('fill', 'var(--surface)').style('stroke', col).style('stroke-width', 2.2)
            : svg.append('circle').attr('cx', xs(v)).attr('cy', cy).attr('r', 6).style('fill', solid ? col : 'var(--surface)').style('stroke', col).style('stroke-width', 2.2).style('stroke-dasharray', p.kind === 'i' ? '2.5 2' : null);
          if (lo !== hi) svg.append('line').attr('x1', xs(lo)).attr('x2', xs(hi)).attr('y1', cy).attr('y2', cy).style('stroke', col).style('stroke-width', 3).style('stroke-linecap', 'round').style('opacity', 0.5);
          mark(lo); if (hi !== lo) mark(hi);
          const txt = (p.plus ? '>' : '') + (lo !== hi ? X.shortNum(lo) + '–' + X.shortNum(hi) : X.shortNum(lo));
          svg.append('text').attr('class', 'val').attr('x', xs(hi) + 12).attr('y', cy).attr('dy', '0.35em').style('font-size', '12px').text(txt);
          all.push({ p, x: xs(lo), x2: xs(hi), y: cy });
          y += rowH;
        });
      });
      svg.append('rect').attr('x', 0).attr('y', top).attr('width', W).attr('height', H - top - 22).attr('fill', 'transparent')
        .on('pointermove pointerdown', e0 => {
          const rc = box.getBoundingClientRect(), mx = e0.clientX - rc.left, my = e0.clientY - rc.top;
          const q = all.find(a => Math.abs(a.y - my) <= rowH / 2); if (!q) { X.hideTip(); return; }
          const p = q.p, hit = p.hit;
          X.showTip(e0, [h('div', { class: 'tip-h' }, p.label), h('div', { class: 'tip-s' }, String(p.y) + ' · ' + ({ m: 'counted or estimated', f: 'forecast', t: 'company target or capacity', i: 'inferred' })[p.kind]),
            X.tipRow('Figure', (p.plus ? 'over ' : '') + (p.lo != null ? nf0.format(p.lo) + ' to ' + nf0.format(p.hi) : nf0.format(p.n))), h('div', { class: 'tip-n' }, trunc(hit.metric + ': ' + hit.value, 150) + (hit.by ? ' (' + trunc(hit.by, 60) + ')' : '')), hit.note ? h('div', { class: 'tip-n' }, trunc(hit.note, 140)) : null]);
        }).on('pointerleave', e => { if (e.pointerType === 'mouse') X.hideTip(); });
    }
    tvBox.append(dataTable([{ label: 'Year', r: p => p.y }, { label: 'Source', r: p => p.label }, { label: 'Kind', r: p => ({ m: 'Counted or estimated', f: 'Forecast', t: 'Company target', i: 'Inferred' })[p.kind] }, { label: 'Figure', cls: 'wrapc', r: p => p.hit.value }, { label: 'What it counts', cls: 'wrapc', r: p => trunc(p.hit.metric + (p.hit.note ? '. ' + p.hit.note : ''), 200) }, { label: 'Source link', r: p => srcLink(p.hit.source && p.hit.source[0]) }], pts));
    reg('forecast', draw);
    return el;
  }

  /* =====================================================================
     7. The price curve
     ===================================================================== */
  function costCard() {
    const bom = pat => BOM.find(x => pat.test(x.item));
    const RMB = 7.1;
    const rows = [
      { label: 'Unitree average selling price', note: 'Actual, RMB 593,000 to RMB 168,000 at about 7.1 per dollar', a: { v: 593000 / RMB, t: '2023' }, b: { v: 168000 / RMB, t: 'Jan–Sep 2025' }, kind: 'actual', has: bom(/Unitree average selling price/) },
      { label: 'Average selling price, IDTechEx', note: 'Forecast', a: { v: 114700, t: '2024' }, b: { v: 37000, t: '2030' }, kind: 'forecast', has: bom(/IDTechEx/) },
      { label: 'Build cost, Bank of America Institute', note: 'Forecast, 14% a year', a: { v: 35000, t: 'end of 2025' }, b: { lo: 13000, hi: 17000, t: '2030 to 2035' }, kind: 'forecast', has: bom(/Bank of America Institute BOM/) },
      { label: 'Tesla Optimus: build cost against price target', note: 'Morgan Stanley estimate of the bill of materials, 2026, against Tesla’s 2024 target price', a: { v: 55000, t: 'build cost' }, b: { lo: 20000, hi: 30000, t: 'target price' }, kind: 'gap', has: bom(/Morgan Stanley Optimus/) && bom(/Tesla Optimus price target/) },
      { label: 'Unitree list prices today', note: 'R1, G1 and H2, before tax and shipping', marks: [[5900, 'R1'], [13500, 'G1'], [29900, 'H2']], kind: 'list', has: bom(/Unitree R1 list price/) && bom(/Unitree G1 list price/) && bom(/Unitree H2 list price/) },
    ].filter(r => r.has);
    if (rows.length < 3) return null;
    const box = h('div', { class: 'chart' }), tvBox = h('div');
    const el = card('The price curve', 'Selling prices and build costs for humanoid robots, then and now or now and forecast. Each row is a separate source and measures a different thing, so compare the direction, not the levels. The scale is logarithmic.', [box,
      h('div', { class: 'legend' }, [X.legendItem('', 'var(--ink)', 'Actual'), X.legendItem('hollow', 'var(--accent)', 'Forecast or target'), X.legendItem('bar', 'var(--c2)', 'Build cost above target price')]),
      h('p', { class: 'note' }, 'Build cost means the bill of materials: parts only, before assembly, software and margin. Dollar figures for Unitree’s average price are converted from yuan at about 7.1 per dollar. Forecasts are analysts’ expectations, not promises.'), tvBox]);
    function draw() {
      box.replaceChildren();
      const W = X.rw(box), narrow = W < 560, rowH = 96, top = 26, H = top + rows.length * rowH + 14, m = { l: 14, r: narrow ? 70 : 130 };
      const svg = X.svgIn(box, W, H, 'Dumbbell chart of humanoid selling prices and build costs');
      const xs = d3.scaleLog().domain([4000, 260000]).range([m.l + 6, W - m.r]);
      [5000, 10000, 20000, 50000, 100000, 200000].forEach(t => {
        svg.append('line').attr('class', 'gl').attr('x1', xs(t)).attr('x2', xs(t)).attr('y1', top - 4).attr('y2', H - 18);
        svg.append('text').attr('class', 'ref').attr('x', xs(t)).attr('y', top - 10).attr('text-anchor', 'middle').text(fmtUSDk(t));
      });
      rows.forEach((r, i) => {
        const y = top + i * rowH, cy = y + 64;
        svg.append('text').attr('class', 'lbl strong').attr('x', m.l).attr('y', y + 14).style('font-size', '13.5px').text(r.label);
        svg.append('text').attr('class', 'ref').attr('x', m.l).attr('y', y + 31).text(trunc(r.note, narrow ? 50 : 118));
        const col = r.kind === 'actual' || r.kind === 'list' ? 'var(--ink)' : r.kind === 'gap' ? 'var(--c2)' : 'var(--accent)';
        const dot = (x, hollow) => svg.append('circle').attr('cx', x).attr('cy', cy).attr('r', 7).style('fill', hollow ? 'var(--surface)' : col).style('stroke', col).style('stroke-width', 2.4);
        if (r.kind === 'list') {
          svg.append('line').attr('x1', xs(r.marks[0][0])).attr('x2', xs(r.marks[2][0])).attr('y1', cy).attr('y2', cy).style('stroke', col).style('stroke-width', 3).style('opacity', 0.35);
          r.marks.forEach(mk => { dot(xs(mk[0]), false); svg.append('text').attr('class', 'val').attr('x', xs(mk[0])).attr('y', cy - 13).attr('text-anchor', 'middle').style('font-size', '12px').text(mk[1] + ' ' + fmtUSDk(mk[0])); });
          return;
        }
        const a = r.a.v, bLo = r.b.v != null ? r.b.v : r.b.lo, bHi = r.b.v != null ? r.b.v : r.b.hi;
        const xa = xs(a), xb0 = xs(bLo), xb1 = xs(bHi);
        svg.append('line').attr('x1', xa).attr('x2', xs(bHi)).attr('y1', cy).attr('y2', cy).style('stroke', col).style('stroke-width', 3).style('opacity', 0.45);
        { const dir = xa > xs(bHi) ? -1 : 1, ax = (xa + xs(bHi)) / 2; if (Math.abs(xa - xs(bHi)) > 40) svg.append('path').attr('d', 'M' + (ax + dir * 6) + ',' + cy + 'L' + (ax - dir * 5) + ',' + (cy - 6) + 'L' + (ax - dir * 5) + ',' + (cy + 6) + 'Z').style('fill', col).style('opacity', 0.85); }
        if (bLo !== bHi) svg.append('rect').attr('x', xb0).attr('y', cy - 8).attr('width', xb1 - xb0).attr('height', 16).attr('rx', 8).style('fill', 'var(--surface)').style('stroke', col).style('stroke-width', 2.4);
        dot(xa, false); if (bLo === bHi) dot(xb0, r.kind !== 'actual');
        svg.append('text').attr('class', 'val').attr('x', xa).attr('y', cy - 14).attr('text-anchor', 'middle').style('font-size', '12.5px').text(fmtUSDk(a));
        svg.append('text').attr('class', 'ref').attr('x', xa).attr('y', cy + 24).attr('text-anchor', 'middle').text(r.a.t);
        const bm = (xb0 + xb1) / 2;
        svg.append('text').attr('class', 'val').attr('x', bm).attr('y', cy - 14).attr('text-anchor', 'middle').style('font-size', '12.5px').text(bLo === bHi ? fmtUSDk(bLo) : fmtUSDk(bLo) + '–' + fmtUSDk(bHi).replace('$', ''));
        svg.append('text').attr('class', 'ref').attr('x', bm).attr('y', cy + 24).attr('text-anchor', 'middle').text(r.b.t);
        const chg = r.kind === 'gap' ? (a / bHi).toFixed(1) + '–' + (a / bLo).toFixed(1) + '× target' : (() => { const p1 = Math.round(100 * (bHi - a) / a), p2 = Math.round(100 * (bLo - a) / a); return (p1 === p2 ? p1 : p1 + '% to ' + p2) + '%'; })();
        svg.append('text').attr('x', W - 2).attr('y', cy + 4).attr('text-anchor', 'end').style('font', '800 ' + (narrow ? 17 : 22) + 'px var(--font-display)').style('font-stretch', '66%').style('fill', r.kind === 'gap' ? 'var(--c2)' : 'var(--ink)').text(chg.replace(/-/g, '−'));
      });
    }
    tvBox.append(dataTable([{ label: 'Item', cls: 'wrapc', r: r => r.label }, { label: 'Source figure', cls: 'wrapc', r: r => trunc(r.has.value, 260) }, { label: 'Source', r: r => srcLink(r.has.source && r.has.source[0]) }], rows));
    reg('cost', draw);
    return el;
  }

  /* ---------- mount ---------- */
  const A = $('#mx-a'), B = $('#mx-b'), C = $('#mx-c');
  const mount = (root, fn, name) => { try { const el = fn(); if (el && root) root.append(el); } catch (e) { console.error('money: ' + name, e); } };
  if (A) { mount(A, treemapCard, 'treemap'); mount(A, scatterCard, 'scatter'); }
  if (B) { mount(B, perUnitCard, 'perunit'); mount(B, roundsCard, 'rounds'); mount(B, listedCard, 'listed'); }
  if (C) { mount(C, forecastCard, 'forecast'); mount(C, costCard, 'cost'); mount(C, updatesCard, 'updates'); }
  draws.forEach(d => safe(d[0], d[1]));
}
if (window.HX && window.HX.ready) start(); else document.addEventListener('hx:ready', start, { once: true });
})();
