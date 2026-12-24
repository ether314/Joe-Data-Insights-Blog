/* Humanoid robot comparison: page script.
   Data comes from data/*.json (sourced research, checked 7 Dec 2026). All data text is inserted as text nodes, never as HTML. */
(function () {
'use strict';

/* ================= helpers ================= */
const $ = (s, r) => (r || document).querySelector(s);
const SVGNS = 'http://www.w3.org/2000/svg';
function add(el, kid) {
  if (kid == null || kid === false) return;
  if (Array.isArray(kid)) { kid.forEach(k => add(el, k)); return; }
  el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
}
function h(tag, attrs) {
  const el = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (let i = 2; i < arguments.length; i++) add(el, arguments[i]);
  return el;
}
const isNum = v => typeof v === 'number' && isFinite(v);
const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const fmtN = v => !isNum(v) ? '—' : (Number.isInteger(v) || Math.abs(v) >= 100 ? nf0.format(v) : Math.abs(v) >= 10 ? nf1.format(v) : nf2.format(v));
const fmtUSD = v => !isNum(v) ? '—' : '$' + nf0.format(v);
function fmtUSDk(v) {
  if (!isNum(v)) return '—';
  if (v >= 1e9) return '$' + nf1.format(v / 1e9) + 'B';
  if (v >= 1e6) return '$' + nf1.format(v / 1e6) + 'M';
  if (v >= 1e3) return '$' + nf1.format(v / 1e3) + 'k';
  return '$' + nf0.format(v);
}
const trunc = (s, n) => {
  if (!s || s.length <= n) return s || '';
  let t = s.slice(0, Math.max(1, n - 1)); const k = t.lastIndexOf(' ');
  if (k > t.length * 0.6) t = t.slice(0, k);
  return t.replace(/[\s,;:.\-–]+$/, '') + '…';
};
const debounce = (fn, ms) => { let t; return function () { clearTimeout(t); const a = arguments; t = setTimeout(() => fn.apply(null, a), ms); }; };
const plural = (n, one, many) => nf0.format(n) + ' ' + (n === 1 ? one : (many || one + 's'));
const safeUrl = u => (typeof u === 'string' && /^https?:\/\//i.test(u)) ? u : null;
const empty = msg => h('div', { class: 'empty' }, msg);
const join = (a, sep) => a.filter(x => x != null && x !== '').join(sep || ' · ');
const cleanWhy = t => String(t || '').replace(/\s*On \d+ lists?\s*\([^)]*\)\.?/gi, '').trim();
function shortName(n) {
  let s = String(n).replace(/\s*\([^)]*\)/g, '').trim();
  for (let i = 0; i < 3; i++) {
    const t = s.replace(/[,\s]+(Robotics|Robotic|Technologies|Technology|Intelligence|Inc\.?|Ltd\.?|Co\.?|Corp\.?|Corporation)$/i, '');
    if (t === s || t.length < 3) break;
    s = t;
  }
  return s || String(n);
}
const normKey = n => shortName(n).toLowerCase().replace(/[^a-z0-9\u00c0-\uffff]+/g, '');
function wrapLines(s, n) {
  const words = String(s).split(' '), out = []; let cur = '';
  words.forEach(w => { if ((cur + ' ' + w).trim().length > n && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
  if (cur) out.push(cur);
  return out;
}

/* ================= vocabulary ================= */
const CLASSES = ['full-size biped', 'wheeled-base', 'small/consumer/education'];
const CLASS_LABEL = { 'full-size biped': 'Full-size biped', 'wheeled-base': 'Wheeled base', 'small/consumer/education': 'Small / consumer / education' };
const CLASS_VAR = { 'full-size biped': 'var(--c1)', 'wheeled-base': 'var(--c2)', 'small/consumer/education': 'var(--c3)' };
const STATUSES = ['shipping', 'limited-pilot', 'preorder', 'announced', 'prototype', 'discontinued'];
const STATUS_LABEL = { shipping: 'Shipping', 'limited-pilot': 'Pilot', preorder: 'Preorder', announced: 'Announced', prototype: 'Prototype', discontinued: 'Discontinued' };
const OBTAINABLE = new Set(['shipping', 'limited-pilot', 'preorder']);
const CONF_LABEL = { official: 'Official', reported: 'Reported', inferred: 'Inferred', estimated: 'Estimated', undisclosed: 'Not found' };
const CONF_HELP = { official: 'stated by the maker', reported: 'credible third party or executive quote', inferred: 'derived from related facts', estimated: 'an estimate', undisclosed: 'searched for, not found' };
const CONF_ORDER = ['official', 'reported', 'inferred', 'estimated', 'undisclosed'];
const OPEN_ORDER = ['open-source', 'open-sdk', 'closed-sdk', 'closed', 'unknown'];
const OPEN_LABEL = { 'open-source': 'Open source', 'open-sdk': 'Open SDK', 'closed-sdk': 'Closed SDK', closed: 'Closed', unknown: 'Not stated' };
const EVID_ORDER = ['independent-verification', 'customer-deployment', 'company-demo', 'claim-only'];
const EVID_LABEL = { 'independent-verification': 'Independently verified', 'customer-deployment': 'Customer deployment', 'company-demo': 'Company demo', 'claim-only': 'Claim only' };
const AUT_ORDER = ['mostly-autonomous', 'mixed', 'teleop-heavy', 'unknown'];
const AUT_LABEL = { 'mostly-autonomous': 'Mostly autonomous', mixed: 'Mixed', 'teleop-heavy': 'Teleoperation-heavy', unknown: 'Not stated' };
const RAMP = ['var(--o1)', 'var(--o2)', 'var(--o3)', 'var(--o4)', 'var(--none)'];
const FOUR = [['AgiBot', 'AgiBot'], ['Tesla', 'Tesla Optimus'], ['Figure', 'Figure AI'], ['Unitree', 'Unitree']];
const CEN_STATUS = { shipping: 'Shipping', 'limited-pilot': 'Pilot', preorder: 'Preorder', announced: 'Announced', prototype: 'Prototype', discontinued: 'Discontinued', research: 'Research only', 'software-only': 'Software only', 'components-only': 'Components only', unknown: 'Unclear' };
const BASIS_LABEL = { list: 'List price', preorder: 'Preorder price', subscription: 'Subscription', 'lease/RaaS': 'Lease or per-hour', 'quote-range': 'Quoted range', target: 'Target (not orderable)', estimate: 'Estimate (not orderable)', none: 'No price' };
const METRICS = {
  price: { label: 'Price (USD)', tip: 'Price', get: m => m.price_usd, log: true, fmt: fmtUSDk, full: fmtUSD },
  payload: { label: 'Payload (kg)', tip: 'Payload', get: m => m.body.payload_kg, unit: ' kg' },
  height: { label: 'Height (cm)', tip: 'Height', get: m => m.body.height_cm, unit: ' cm' },
  weight: { label: 'Weight (kg)', tip: 'Weight', get: m => m.body.weight_kg, unit: ' kg' },
  dof: { label: 'Degrees of freedom', tip: 'Degrees of freedom', get: m => m.body.dof_total, unit: '' },
  speed: { label: 'Top walking speed (m/s)', tip: 'Top speed', get: m => m.body.walk_speed_mps, unit: ' m/s' },
  runtime: { label: 'Runtime per charge (hours)', tip: 'Runtime', get: m => m.endurance.runtime_h, unit: ' h' },
  battery: { label: 'Battery capacity (Wh)', tip: 'Battery', get: m => m.battery.capacity_wh, log: true, unit: ' Wh' },
  tops: { label: 'AI compute (TOPS)', tip: 'AI compute', get: m => m.compute.ai_tops, log: true, unit: ' TOPS' },
  ram: { label: 'RAM (GB)', tip: 'RAM', get: m => m.compute.ram_gb, log: true, unit: ' GB' },
};
const RUNTIME_LOG = Object.assign({}, METRICS.runtime, { log: true });
/* monthly subscription and per-hour lease prices cannot be compared with purchase prices, so charts leave them out */
const buyPrice = m => isNum(m.price_usd) && m.price.basis !== 'subscription' && m.price.basis !== 'lease/RaaS' ? m.price_usd : null;
METRICS.price.get = buyPrice;
/* derived ratios: every one needs two disclosed inputs, so each covers fewer versions than the raw fields */
const ratio = (a, b) => (isNum(a) && isNum(b) && b > 0) ? a / b : null;
const ratioMetric = (label, tip, get, o) => Object.assign({ group: 'Derived ratios', label, tip, get }, o || {});
Object.assign(METRICS, {
  pw: ratioMetric('Payload per kg of robot (kg per kg)', 'Payload per kg of robot', m => ratio(m.body.payload_kg, m.body.weight_kg), { unit: '' }),
  whkg: ratioMetric('Battery energy per kg of robot (Wh/kg)', 'Battery per kg of robot', m => ratio(m.battery.capacity_wh, m.body.weight_kg), { unit: ' Wh/kg' }),
  ppd: ratioMetric('Price per degree of freedom (USD)', 'Price per DoF', m => ratio(buyPrice(m), m.body.dof_total), { log: true, fmt: fmtUSDk, full: fmtUSD }),
  ppkg: ratioMetric('Price per kg of payload (USD)', 'Price per kg of payload', m => ratio(buyPrice(m), m.body.payload_kg), { log: true, fmt: fmtUSDk, full: fmtUSD }),
  tpk: ratioMetric('AI compute per $1,000 of price (TOPS)', 'TOPS per $1,000', m => { const r = ratio(m.compute.ai_tops, buyPrice(m)); return r == null ? null : r * 1000; }, { log: true, unit: ' TOPS' }),
  rtk: ratioMetric('Runtime per kg of robot (minutes per kg)', 'Runtime per kg', m => { const r = ratio(m.endurance.runtime_h, m.body.weight_kg); return r == null ? null : r * 60; }, { unit: ' min/kg' }),
});
const mval = (mt, m) => mt.full ? mt.full(mt.get(m)) : fmtN(mt.get(m)) + (mt.unit || '');

/* ================= state ================= */
let D = null;
const S = { classes: new Set(CLASSES), statuses: new Set(STATUSES), q: '', ex: 'price', ey: 'payload', hl: '', ladderAll: false,
  sortKey: 'producer', sortDir: 1, rows: 25, open: new Set(), shipYear: null, lastW: 0, cfg: false, yb: 'fa', yAll: true, ySel: new Set(), yUnk: false, galN: 24, galNo: false };
/* hooks for the extra modules (compare, money, calculator, atlas): they register callbacks and draw their own sections */
const HOOKS = { render: [], resize: [] };
let SAVED = {};
const PERSIST = {};
/* state that survives a republish: each module registers a getter and a setter; the viewer's claude.hot keeps the snapshot */
const save = debounce(() => {
  const hot = window.claude && window.claude.hot;
  if (!hot || typeof hot.snapshot !== 'function') return;
  hot.snapshot(() => { const o = {}; Object.keys(PERSIST).forEach(k => { try { o[k] = PERSIST[k].get(); } catch (e) { /* skip */ } }); return o; });
}, 300);
function persist(name, get, set) {
  PERSIST[name] = { get, set };
  if (SAVED[name] !== undefined) { try { set(SAVED[name]); } catch (e) { /* ignore a stale value */ } }
}
const yOf = m => S.yb === 'fa' ? m.yFA : m.yUV;
const yearOn = () => !S.yAll;
const yearOk = m => { if (S.yAll) return true; const y = yOf(m); return isNum(y) ? S.ySel.has(y) : S.yUnk; };
const matches = m => S.classes.has(m.class) && S.statuses.has(m.status) && (!S.q || m._s.indexOf(S.q) !== -1) && yearOk(m);
const pool = () => S.cfg ? D.all : D.models;
const filtered = () => pool().filter(matches);

/* ================= tooltip ================= */
let tipEl = null, tipT = 0;
function showTip(e, nodes) {
  tipEl.replaceChildren(); add(tipEl, nodes); tipEl.hidden = false;
  const r = tipEl.getBoundingClientRect(), pad = 8;
  let x = e.clientX + 16, y = e.clientY + 16;
  if (x + r.width > innerWidth - pad) x = e.clientX - r.width - 16;
  if (y + r.height > innerHeight - pad) y = e.clientY - r.height - 16;
  tipEl.style.left = Math.max(pad, x) + 'px'; tipEl.style.top = Math.max(pad, y) + 'px';
  if (e.pointerType && e.pointerType !== 'mouse') { clearTimeout(tipT); tipT = setTimeout(hideTip, 3500); }
}
function hideTip() { if (tipEl) tipEl.hidden = true; }
const tipHead = m => [h('div', { class: 'tip-h' }, m.producer + ' ' + m.label), h('div', { class: 'tip-s' }, CLASS_LABEL[m.class] + ' · ' + STATUS_LABEL[m.status])];
const tipRow = (k, v) => h('div', { class: 'tip-r' }, h('span', { class: 'k' }, k), h('b', null, v));

/* ================= small components ================= */
function confBadge(c) {
  if (!c || c === 'official' || c === 'undisclosed') return null;
  return h('span', { class: 'cf cf-' + c, title: CONF_LABEL[c] + ': ' + CONF_HELP[c] }, { reported: 'R', inferred: 'I', estimated: 'E' }[c]);
}
const dash = () => h('span', { class: 'dim' }, '—');
/* keeps the confidence badge on the same line as the last word it describes */
function withBadge(text, conf) {
  const s = text == null ? '' : String(text), b = confBadge(conf);
  if (!b || !s) return s;
  const i = s.lastIndexOf(' ');
  if (i < 0) return h('span', { class: 'nw' }, s, b);
  return h('span', null, s.slice(0, i + 1), h('span', { class: 'nw' }, s.slice(i + 1), b));
}
const NB = ' ';
function numCell(v, unit, conf) { return isNum(v) ? withBadge(fmtN(v) + (unit ? NB + unit.trim() : ''), conf) : dash(); }
function priceText(m) {
  const p = m.price;
  return fmtUSD(m.price_usd) + (isNum(p.usd_max) && p.usd_max > m.price_usd ? ' – ' + fmtUSD(p.usd_max) : '');
}
function priceCell(m) {
  if (!isNum(m.price_usd)) return dash();
  const b = { preorder: 'preorder', subscription: 'subscription', 'lease/RaaS': 'lease', 'quote-range': 'quote', target: 'target, not orderable', estimate: 'estimate, not orderable' }[m.price.basis];
  return h('span', null, withBadge(priceText(m), m.price.conf), b ? h('span', { class: 'sm' }, b) : null);
}
function chipCell(m) {
  const c = m.compute;
  if (!c.main_chip) return dash();
  return h('span', { title: c.main_chip }, withBadge(trunc(c.main_chip, 34), c.conf), isNum(c.ai_tops) ? h('span', { class: 'sm' }, fmtN(c.ai_tops) + ' TOPS') : null);
}
function statusIcon(s) {
  const svg = document.createElementNS(SVGNS, 'svg');
  svg.setAttribute('viewBox', '0 0 12 12'); svg.setAttribute('width', '11'); svg.setAttribute('height', '11'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('class', 'si');
  const el = (tag, a) => { const e = document.createElementNS(SVGNS, tag); for (const k in a) e.setAttribute(k, a[k]); svg.append(e); };
  const ring = { cx: 6, cy: 6, r: 4.4, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4 };
  if (s === 'shipping') { el('circle', { cx: 6, cy: 6, r: 5.2, fill: 'currentColor' }); el('path', { d: 'M3.4 6.2l1.7 1.7 3.5-3.6', stroke: 'var(--surface)', 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); }
  else if (s === 'limited-pilot') { el('circle', ring); el('path', { d: 'M6 1.6a4.4 4.4 0 0 1 0 8.8z', fill: 'currentColor' }); }
  else if (s === 'preorder') { el('circle', ring); el('path', { d: 'M6 6V1.6A4.4 4.4 0 0 1 10.4 6z', fill: 'currentColor' }); }
  else if (s === 'announced') el('circle', ring);
  else if (s === 'prototype') el('path', { d: 'M6 1.2L10.8 6 6 10.8 1.2 6z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round' });
  else { el('circle', ring); el('path', { d: 'M2.9 9.1L9.1 2.9', stroke: 'currentColor', 'stroke-width': 1.4 }); }
  return svg;
}
const statusPill = s => h('span', { class: 'pill ' + s }, statusIcon(s), STATUS_LABEL[s] || s);
const classTag = c => h('span', { class: 'ctag' }, h('i', { class: 'sw', style: 'background:' + CLASS_VAR[c] }), CLASS_LABEL[c] || c);
function link(url, text) { const u = safeUrl(url); return u ? h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, text || u) : h('span', null, text || ''); }
function legendItem(kind, color, text) { return h('span', null, h('i', { class: 'sw ' + kind, style: 'background:' + color + ';color:' + color }), text); }
function setLegend(sel, items) { const el = $(sel); if (el) { el.replaceChildren(); add(el, items); } }
const classLegend = () => CLASSES.map(c => legendItem('', CLASS_VAR[c], CLASS_LABEL[c]));
const markLegend = diamond => [legendItem('', 'var(--ink-2)', 'Filled: shipping, pilot or preorder'), legendItem('hollow', 'var(--ink-2)', 'Hollow: announced, prototype or discontinued')].concat(diamond ? [legendItem('dia', 'var(--ink-2)', 'Diamond: target or estimate, not orderable')] : []);
function simpleTable(cols, rows) {
  if (!rows.length) return h('p', { class: 'note' }, 'Nothing to list for the current filters.');
  return h('table', { class: 'tbl' },
    h('thead', null, h('tr', null, cols.map(c => h('th', { class: c.num ? 'num' : '' }, c.label)))),
    h('tbody', null, rows.map(r => h('tr', null, cols.map(c => {
      const v = c.r ? c.r(r) : r[c.k];
      return h('td', { class: (c.num ? 'num ' : '') + (c.cls || '') }, v == null || v === '' ? dash() : v);
    })))));
}
function putTable(sel, cols, rows) { const el = $(sel); if (el) { el.replaceChildren(simpleTable(cols, rows)); } }
const rw = root => Math.max(280, Math.floor(root.clientWidth || (root.parentElement && root.parentElement.clientWidth) || 600));
function svgIn(root, W, H, label) {
  root.replaceChildren();
  return d3.select(root).append('svg').attr('width', W).attr('height', H).attr('viewBox', '0 0 ' + W + ' ' + H).attr('role', 'img').attr('aria-label', label);
}
const LOGT = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5, 2e5, 5e5, 1e6, 2e6, 5e6, 1e7];
function logTicks(sc, gap) {
  const d = sc.domain(), out = []; let last = -1e9;
  for (const v of LOGT) { if (v < d[0] || v > d[1]) continue; const p = sc(v); if (Math.abs(p - last) >= gap) { out.push(v); last = p; } }
  return out.length ? out : sc.ticks(3);
}
const linTicks = (sc, gap) => { const r = sc.range(); return sc.ticks(Math.max(2, Math.floor(Math.abs(r[1] - r[0]) / gap))); };
function nearest(pts, x, y, maxD) {
  let best = null, bd = maxD * maxD;
  for (const p of pts) { const d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y); if (d < bd) { bd = d; best = p; } }
  return best;
}
function dotMark(g, m, o) {
  const col = CLASS_VAR[m.class], solid = OBTAINABLE.has(m.status), s = o.r || 5;
  const dia = o.diamond && (m.price.basis === 'target' || m.price.basis === 'estimate');
  const el = dia ? g.append('path').attr('d', 'M0,' + (-s * 1.3) + 'L' + (s * 1.3) + ',0L0,' + (s * 1.3) + 'L' + (-s * 1.3) + ',0Z') : g.append('circle').attr('r', s);
  if (solid) el.style('fill', col).style('stroke', 'var(--surface)').style('stroke-width', '2px');
  else el.style('fill', 'var(--surface)').style('stroke', col).style('stroke-width', '2px');
  return el;
}

/* ================= generic charts ================= */
function hbars(root, rows, o) {
  o = o || {};
  root.replaceChildren();
  if (!rows.length) { root.append(empty(o.empty || 'Nothing to show for the current filters.')); return; }
  const W = rw(root), rowH = o.rowH || 28, barH = 16, labelW = Math.min(o.labelW || 150, Math.floor(W * 0.4)), valueW = 64;
  const H = rows.length * rowH + 8;
  const svg = svgIn(root, W, H, o.label || 'Bar chart');
  const max = o.max || d3.max(rows, r => r.value) || 1;
  const xs = d3.scaleLinear().domain([0, max]).range([0, Math.max(40, W - labelW - valueW - 8)]);
  const fmt = o.fmt || fmtN;
  rows.forEach((r, i) => {
    const g = svg.append('g').attr('transform', 'translate(0,' + (4 + i * rowH) + ')');
    g.append('text').attr('class', 'lbl' + (r.strong ? ' strong' : '')).attr('x', labelW - 8).attr('y', rowH / 2).attr('dy', '0.35em').attr('text-anchor', 'end').text(trunc(r.label, Math.floor((labelW - 12) / 6.4)));
    const w = Math.max(r.value > 0 ? 3 : 0, xs(r.value)), y0 = (rowH - barH) / 2, rad = Math.min(4, w, barH / 2);
    g.append('path').attr('class', 'bar').attr('d', 'M' + labelW + ',' + y0 + 'H' + (labelW + w - rad) + 'Q' + (labelW + w) + ',' + y0 + ' ' + (labelW + w) + ',' + (y0 + rad) + 'V' + (y0 + barH - rad) + 'Q' + (labelW + w) + ',' + (y0 + barH) + ' ' + (labelW + w - rad) + ',' + (y0 + barH) + 'H' + labelW + 'Z')
      .style('fill', r.color || (r.muted ? 'var(--none)' : 'var(--c1)'));
    g.append('text').attr('class', 'val').attr('x', labelW + w + 7).attr('y', rowH / 2).attr('dy', '0.35em').text(fmt(r.value));
    g.append('rect').attr('x', 0).attr('y', 0).attr('width', W).attr('height', rowH).attr('fill', 'transparent')
      .on('pointermove pointerdown', e => showTip(e, r.tip || [h('div', { class: 'tip-h' }, r.label), tipRow(o.valueName || 'Value', fmt(r.value))]))
      .on('pointerleave', e => { if (e.pointerType === 'mouse') hideTip(); });
  });
}
function stackedBars(root, rows, keys, color, labels, aria) {
  root.replaceChildren();
  rows = rows.filter(r => r.n > 0);
  if (!rows.length) { root.append(empty('Nothing to show for the current filters.')); return; }
  const W = rw(root), rowH = 38, barH = 18, mg = { top: 4, right: 58, bottom: 4, left: Math.min(160, Math.round(W * 0.3)) };
  const H = mg.top + rows.length * rowH + mg.bottom, iw = W - mg.left - mg.right;
  const svg = svgIn(root, W, H, aria);
  rows.forEach((r, i) => {
    const cy = mg.top + i * rowH + rowH / 2, lines = wrapLines(r.label, Math.floor((mg.left - 12) / 6.4));
    const t = svg.append('text').attr('class', 'lbl').attr('text-anchor', 'end').attr('x', mg.left - 8).attr('y', cy - (lines.length - 1) * 6.5).attr('dy', '0.35em');
    lines.forEach((ln, j) => t.append('tspan').attr('x', mg.left - 8).attr('dy', j ? '1.2em' : '0.35em').text(ln));
    let x = mg.left;
    keys.forEach(k => {
      const c = r.counts[k] || 0; if (!c) return;
      const full = iw * c / r.n, w = Math.max(2, full - 2);
      svg.append('rect').attr('x', x).attr('y', cy - barH / 2).attr('width', w).attr('height', barH).attr('rx', 3).style('fill', color[k])
        .on('pointermove pointerdown', e => showTip(e, [h('div', { class: 'tip-h' }, labels[k]), h('div', { class: 'tip-s' }, r.label), tipRow('Versions', c + ' of ' + r.n + ' (' + Math.round(100 * c / r.n) + '%)')]))
        .on('pointerleave', e => { if (e.pointerType === 'mouse') hideTip(); });
      x += full;
    });
    svg.append('text').attr('class', 'ref').attr('x', W - mg.right + 10).attr('y', cy).attr('dy', '0.35em').text('n = ' + r.n);
  });
}
function countBy(models, keyFn, keys) {
  const out = {}; keys.forEach(k => { out[k] = 0; });
  models.forEach(m => { const k = keyFn(m); if (out[k] != null) out[k]++; });
  return out;
}

/* scatter with nearest-point hover, optional highlight and constant-power lines */
function drawScatter(root, models, xm, ym, o) {
  o = o || {};
  const pts = [];
  models.forEach(m => { const x = xm.get(m), y = ym.get(m); if (isNum(x) && isNum(y) && (!xm.log || x > 0) && (!ym.log || y > 0)) pts.push({ m, x, y }); });
  root.replaceChildren();
  if (!pts.length) { root.append(empty('No version in the current filters discloses both values.')); return pts; }
  const W = rw(root), H = Math.round(Math.max(300, Math.min(500, W * 0.58)));
  const ext = (get, log) => {
    const e = d3.extent(pts, get);
    if (log) { let lo = e[0] / 1.5, hi = e[1] * 1.5; if (hi / lo < 8) { const g = Math.sqrt(lo * hi), f = Math.sqrt(8); lo = g / f; hi = g * f; } return [lo, hi]; }
    const pad = (e[1] - e[0]) * 0.08 || 1; return [Math.max(0, e[0] - pad), e[1] + pad];
  };
  const xd = ext(p => p.x, xm.log), yd = ext(p => p.y, ym.log);
  const mk = (log, d, r) => (log ? d3.scaleLog() : d3.scaleLinear()).domain(d).range(r);
  const yfmt = ym.fmt || fmtN, xfmt = xm.fmt || fmtN;
  const probeY = mk(ym.log, yd, [H - 64, 14]);
  const yT = ym.log ? logTicks(probeY, 30) : linTicks(probeY, 40);
  const left = Math.max(48, Math.max.apply(null, yT.map(t => yfmt(t).length)) * 7.4 + 28);
  const mg = { top: 14, right: 24, bottom: 52, left };
  const xs = mk(xm.log, xd, [mg.left, W - mg.right]), ys = mk(ym.log, yd, [H - mg.bottom, mg.top]);
  const svg = svgIn(root, W, H, 'Scatter plot of ' + ym.label + ' against ' + xm.label + ', one dot per humanoid version');
  const xT = xm.log ? logTicks(xs, 58) : linTicks(xs, 64);
  xT.forEach(v => { const x = xs(v); svg.append('line').attr('class', 'gl').attr('x1', x).attr('x2', x).attr('y1', mg.top).attr('y2', H - mg.bottom); svg.append('text').attr('x', x).attr('y', H - mg.bottom + 18).attr('text-anchor', 'middle').text(xfmt(v)); });
  yT.forEach(v => { const y = ys(v); svg.append('line').attr('class', 'gl').attr('x1', mg.left).attr('x2', W - mg.right).attr('y1', y).attr('y2', y); svg.append('text').attr('x', mg.left - 8).attr('y', y).attr('dy', '0.35em').attr('text-anchor', 'end').text(yfmt(v)); });
  svg.append('line').attr('class', 'ax').attr('x1', mg.left).attr('x2', W - mg.right).attr('y1', H - mg.bottom).attr('y2', H - mg.bottom);
  svg.append('line').attr('class', 'ax').attr('x1', mg.left).attr('x2', mg.left).attr('y1', mg.top).attr('y2', H - mg.bottom);
  svg.append('text').attr('x', (mg.left + W - mg.right) / 2).attr('y', H - 8).attr('text-anchor', 'middle').text(xm.label);
  svg.append('text').attr('transform', 'translate(14,' + ((mg.top + H - mg.bottom) / 2) + ') rotate(-90)').attr('text-anchor', 'middle').text(ym.label);
  (o.powerLines || []).forEach(P => {
    const xa = Math.max(xd[0], P * yd[0]), xb = Math.min(xd[1], P * yd[1]);
    if (!(xb > xa)) return;
    svg.append('line').attr('class', 'refline').attr('x1', xs(xa)).attr('y1', ys(xa / P)).attr('x2', xs(xb)).attr('y2', ys(xb / P));
    svg.append('text').attr('class', 'ref').attr('x', xs(xb) - 4).attr('y', ys(xb / P) + 13).attr('text-anchor', 'end').text(P + ' W');
  });
  const dots = pts.map(p => ({ m: p.m, x: xs(p.x), y: ys(p.y), vx: p.x, vy: p.y }));
  const hl = o.hl || '';
  const order = dots.slice().sort((a, b) => (OBTAINABLE.has(a.m.status) ? 1 : 0) - (OBTAINABLE.has(b.m.status) ? 1 : 0));
  order.forEach(d => {
    const on = !hl || d.m.producer === hl, g = svg.append('g').attr('transform', 'translate(' + d.x + ',' + d.y + ')').style('opacity', on ? 1 : 0.2);
    dotMark(g, d.m, { r: hl && on ? 6 : 5, diamond: o.diamond });
  });
  if (hl) {
    const lab = order.filter(d => d.m.producer === hl).slice(0, 14);
    lab.forEach(d => svg.append('text').attr('class', 'dlab').attr('x', d.x + 9).attr('y', d.y - 8).text(trunc(d.m.label, 22)));
  }
  const ring = svg.append('circle').attr('r', 10).style('fill', 'none').style('stroke', 'var(--ink)').style('stroke-width', '1.5px').attr('display', 'none');
  svg.append('rect').attr('x', 0).attr('y', 0).attr('width', W).attr('height', H).attr('fill', 'transparent')
    .on('pointermove pointerdown', e => {
      const [mx, my] = d3.pointer(e), n = nearest(dots, mx, my, 28);
      if (!n) { ring.attr('display', 'none'); hideTip(); return; }
      ring.attr('display', null).attr('cx', n.x).attr('cy', n.y);
      const rows = [tipRow(xm.tip, mval(xm, n.m)), tipRow(ym.tip, mval(ym, n.m))];
      if (xm === METRICS.battery && ym.tip === 'Runtime') rows.push(tipRow('Implied average draw', fmtN(n.vx / n.vy) + ' W'));
      if (xm === METRICS.price || ym === METRICS.price) rows.push(tipRow('Price basis', BASIS_LABEL[n.m.price.basis] || n.m.price.basis));
      const same = dots.filter(d => d !== n && Math.abs(d.x - n.x) < 1.5 && Math.abs(d.y - n.y) < 1.5);
      if (same.length) rows.push(h('div', { class: 'tip-n' }, 'Same spot: ' + trunc(same.slice(0, 4).map(d => d.m.producer + ' ' + d.m.label).join('; '), 170) + (same.length > 4 ? ' and ' + nf0.format(same.length - 4) + ' more.' : '')));
      showTip(e, tipHead(n.m).concat(rows));
    })
    .on('pointerleave', e => { if (e.pointerType === 'mouse') { ring.attr('display', 'none'); hideTip(); } });
  return pts;
}

/* ================= photos and demo videos ================= */
const hasPhoto = m => !!(m.media && m.media.p);
const hasVideo = m => !!(m.media && m.media.v && m.media.v.id);
const ytUrl = id => 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
const VK_LABEL = { official: 'the maker’s own channel', press: 'a press or review channel', other: 'a third-party upload' };
function silhouette() {
  const svg = document.createElementNS(SVGNS, 'svg');
  [['viewBox', '0 0 48 64'], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '2.4'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true']].forEach(a => svg.setAttribute(a[0], a[1]));
  [['circle', { cx: 24, cy: 10, r: 6 }], ['path', { d: 'M15 24h18v17H15z' }], ['path', { d: 'M15 26L8 41M33 26l7 15' }], ['path', { d: 'M20 41v17M28 41v17' }]].forEach(p => { const e = document.createElementNS(SVGNS, p[0]); for (const k in p[1]) e.setAttribute(k, p[1][k]); svg.append(e); });
  return svg;
}
function playIcon() {
  const svg = document.createElementNS(SVGNS, 'svg');
  [['viewBox', '0 0 24 24'], ['width', '16'], ['height', '16'], ['aria-hidden', 'true']].forEach(a => svg.setAttribute(a[0], a[1]));
  const c = document.createElementNS(SVGNS, 'circle'); [['cx', 12], ['cy', 12], ['r', 11], ['fill', 'currentColor'], ['opacity', '0.14']].forEach(a => c.setAttribute(a[0], a[1])); svg.append(c);
  const p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', 'M9.5 7.5v9l7.5-4.5z'); p.setAttribute('fill', 'currentColor'); svg.append(p);
  return svg;
}
function thumb(m) {
  return hasPhoto(m) ? h('img', { class: 'thumb', src: m.media.p, alt: '', width: 44, height: 44, loading: 'lazy', decoding: 'async' })
    : h('span', { class: 'thumb none', title: 'No photo found' }, silhouette());
}
function creditLine(m) {
  const c = m.media && m.media.c; if (!c) return null;
  let host = ''; try { host = new URL(c.u).hostname; } catch (e) { host = ''; }
  const commons = /wikimedia\.org$/.test(host);
  return h('span', null, commons ? 'Photo: ' : 'Image: ', c.a, ' · ', c.lu ? link(c.lu, c.l) : c.l, ' · ', link(c.u, commons ? 'Wikimedia Commons' : (/^Press/.test(c.l) ? 'Source page' : 'Maker’s page')), c.k === 'family' ? ' · shows a related version of this model' : '');
}
function videoLink(m, big) {
  if (!hasVideo(m)) return big ? h('p', { class: 'note' }, 'No demo video found yet.') : dash();
  const v = m.media.v, rel = !!v.a, label = rel ? 'Related demo' : 'Demo';
  return h('a', { class: 'vid' + (big ? ' big' : '') + (rel ? ' rel' : ''), href: ytUrl(v.id), target: '_blank', rel: 'noopener noreferrer', title: v.t + (v.ch ? ' · ' + v.ch : ''), 'aria-label': label + ': ' + v.t + (v.ch ? ' by ' + v.ch : '') + ', opens YouTube in a new tab' },
    playIcon(), big ? [h('span', { class: 'vt' }, v.t), h('span', { class: 'vs' }, join([v.ch, VK_LABEL[v.k] ? 'from ' + VK_LABEL[v.k] : null]))] : label);
}
function mediaBlock(m) {
  const alt = m.producer + ' ' + m.label;
  return h('div', { class: 'full mediabox' },
    h('figure', null, hasPhoto(m) ? h('img', { src: m.media.p, alt: 'Photo of ' + alt, loading: 'lazy' }) : h('div', { class: 'phnone' }, silhouette(), h('span', null, 'No photo found')),
      hasPhoto(m) ? h('figcaption', { class: 'credit' }, creditLine(m)) : null),
    h('div', { class: 'vbox' }, h('h4', null, 'Demo video'), videoLink(m, true),
      hasVideo(m) && m.media.v.a ? h('p', { class: 'note' }, 'The closest video found: it may show another version of this model or the maker’s general demo.') : null));
}

/* ================= detail panel ================= */
function detail(m) {
  const B = m.body, E = m.endurance, Bt = m.battery, C = m.compute, Sw = m.software, Sk = m.skills, P = m.price, pr = m.prod;
  const dl = rows => { const r = rows.filter(x => x[1] != null && x[1] !== '' && x[1] !== false); return r.length ? h('dl', null, r.map(x => [h('dt', null, x[0]), h('dd', null, x[1])])) : null; };
  const sec = (title, node, cls) => node ? h('div', { class: cls || '' }, h('h4', null, title), node) : null;
  const withConf = (t, c) => t == null || t === '' ? null : h('span', null, t, confBadge(c));
  const sources = m.sources.length ? h('ul', null, m.sources.map(s => h('li', null, link(s.url, trunc(s.label, 90)), ' ', h('span', { class: 'dim' }, join([s.type, s.date])))))
    : h('p', { class: 'note' }, 'No source links recorded.');
  return h('div', { class: 'detail' }, mediaBlock(m),
    sec('Overview', dl([['Summary', m.summary], ['Class', CLASS_LABEL[m.class]], ['Status', STATUS_LABEL[m.status]], ['Configuration of', m.config_of && D.byId.get(m.config_of) ? D.byId.get(m.config_of).label : null], ['Unveiled', m.unveiled], ['First available', m.first_available],
      ['Sold', ({ public: 'To anyone', 'business-only': 'Business customers only', 'quote-only': 'By quote', 'invite-only': 'By invitation', subscription: 'By subscription', 'not-for-sale': 'Not for sale', unknown: null })[m.sales_channel]],
      ['Last checked', m.last_verified], ['Maker page', m.official_url ? link(m.official_url, 'Open') : null]])),
    sec('Price', dl([['Price', isNum(m.price_usd) ? withConf(priceText(m), P.conf) : null], ['Type', P.basis !== 'none' ? BASIS_LABEL[P.basis] : null], ['In original currency', P.original], ['Note', P.note], ['As of', P.as_of],
      ['Confidence', isNum(m.price_usd) ? CONF_LABEL[P.conf] : null]]) || h('p', { class: 'note' }, 'No public price found.')),
    sec('Size and endurance', dl([['Height', isNum(B.height_cm) ? fmtN(B.height_cm) + ' cm' : null], ['Weight', isNum(B.weight_kg) ? fmtN(B.weight_kg) + ' kg' : null], ['Joints', isNum(B.dof_total) ? fmtN(B.dof_total) + ' DoF' : null],
      ['Per hand', isNum(B.hand_dof_each) ? fmtN(B.hand_dof_each) + ' DoF' : null], ['Payload', isNum(B.payload_kg) ? fmtN(B.payload_kg) + ' kg' : null], ['Top walking speed', isNum(B.walk_speed_mps) ? fmtN(B.walk_speed_mps) + ' m/s' : null],
      ['Runtime', isNum(E.runtime_h) ? withConf(fmtN(E.runtime_h) + ' h' + (E.runtime_basis && E.runtime_basis !== 'undisclosed' ? ' (' + E.runtime_basis.replace('-', ' ') + ')' : ''), E.conf) : null],
      ['Distance per charge', isNum(E.range_km) ? fmtN(E.range_km) + ' km' : null], ['Charge time', isNum(E.charge_h) ? fmtN(E.charge_h) + ' h' : null], ['Battery swap', E.swap === true ? 'Yes' : E.swap === false ? 'No' : null],
      ['Notes', join([B.note, E.note], ' ')]])),
    sec('Battery', dl([['Capacity', isNum(Bt.capacity_wh) ? withConf(fmtN(Bt.capacity_wh) + ' Wh', Bt.conf) : null], ['Voltage', isNum(Bt.voltage_v) ? fmtN(Bt.voltage_v) + ' V' : null], ['Chemistry', Bt.chemistry], ['Mass', isNum(Bt.mass_kg) ? fmtN(Bt.mass_kg) + ' kg' : null],
      ['Cells from', Bt.cell_supplier], ['Implied average draw', isNum(Bt.capacity_wh) && isNum(E.runtime_h) && E.runtime_h > 0 ? fmtN(Bt.capacity_wh / E.runtime_h) + ' W' : null], ['Note', Bt.note]]) || h('p', { class: 'note' }, 'Battery details not disclosed.')),
    sec('Compute and memory', dl([['Main chip', withConf(C.main_chip, C.conf)], ['Chip note', C.chip_note], ['AI compute', isNum(C.ai_tops) ? fmtN(C.ai_tops) + ' TOPS' : null], ['Other hardware', C.other_chips], ['RAM', isNum(C.ram_gb) ? withConf(fmtN(C.ram_gb) + ' GB', C.mem_conf) : null],
      ['Storage', isNum(C.storage_gb) ? fmtN(C.storage_gb) + ' GB' : null], ['Note', C.memory_note]]) || h('p', { class: 'note' }, 'Chips and memory not disclosed.')),
    sec('Software and AI', dl([['Developer stack', Sw.stack], ['AI models', Sw.ai_models], ['Simulators', Sw.sim && Sw.sim.length ? Sw.sim.join(', ') : null], ['Openness', Sw.openness !== 'unknown' ? OPEN_LABEL[Sw.openness] : null], ['Note', Sw.note]]) || h('p', { class: 'note' }, 'Software details not disclosed.')),
    sec('Skills and evidence', dl([['Summary', Sk.summary], ['Shown doing', Sk.demonstrated && Sk.demonstrated.length ? Sk.demonstrated.join('; ') : null], ['Autonomy', Sk.autonomy !== 'unknown' ? AUT_LABEL[Sk.autonomy] : null], ['Evidence', EVID_LABEL[Sk.evidence]], ['Deployments', Sk.deployments]]), 'full'),
    sec('Production', dl([['Units', m.production.units], ['Note', m.production.note]])),
    pr ? sec('Producer', dl([['Country', pr.country], ['Listing', pr.listing], ['Valuation', isNum(pr.valuation_usd) ? fmtUSDk(pr.valuation_usd) : null], ['Funding', pr.funding_note], ['How to buy', pr.how_to_buy], ['Watch-outs', pr.red_flags]]), 'full') : null,
    sec('Sources', sources, 'full'));
}
function toggleRow(tr, m, ncols) {
  const open = S.open.has(m.id), next = tr.nextSibling;
  const btn = tr.querySelector('button.x');
  if (open) { S.open.delete(m.id); if (next && next.classList.contains('d')) next.remove(); if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.textContent = '▸'; } }
  else { S.open.add(m.id); const d = h('tr', { class: 'd' }, h('td', { colspan: ncols }, detail(m))); tr.after(d); if (btn) { btn.setAttribute('aria-expanded', 'true'); btn.textContent = '▾'; } }
}
function expandBtn(m, tr, ncols) {
  return h('button', { class: 'x', type: 'button', 'aria-expanded': S.open.has(m.id) ? 'true' : 'false', 'aria-label': 'Show details for ' + m.producer + ' ' + m.label, onclick: e => { e.stopPropagation(); toggleRow(tr, m, ncols); } }, S.open.has(m.id) ? '▾' : '▸');
}

/* ================= header and the four ================= */
function renderHeader() {
  const M = D.models, prods = new Set(M.map(m => m.producer_key));
  const countries = new Set(D.producers.filter(p => prods.has(p.key) && p.country).map(p => p.country));
  const ship = M.filter(m => m.status === 'shipping'), soon = M.filter(m => m.status === 'limited-pilot' || m.status === 'preorder');
  const ord = M.filter(m => OBTAINABLE.has(m.status) && (m.price.basis === 'list' || m.price.basis === 'preorder') && isNum(m.price_usd));
  const full = M.filter(m => isNum(m.price_usd) && isNum(m.endurance.runtime_h) && isNum(m.battery.capacity_wh) && m.compute.main_chip && isNum(m.compute.ram_gb));
  const lo = d3.min(ord, m => m.price_usd), hi = d3.max(ord, m => m.price_usd), med = d3.median(ord, m => m.price_usd);
  const kpi = (k, v, s, cls) => h('div', { class: 'kpi' + (cls ? ' ' + cls : '') }, h('div', { class: 'k' }, k), h('div', { class: 'v' }, v), h('div', { class: 's' }, s));
  const shortNum = n => !isNum(n) ? '—' : n >= 1e6 ? nf1.format(n / 1e6) + 'M' : n >= 1e3 ? nf0.format(Math.round(n / 1e3)) + 'k' : nf0.format(n);
  const withFunding = D.producers.filter(p => isNum(p.funding_usd_total) && p.funding_usd_total > 0);
  const fundTotal = d3.sum(withFunding, p => p.funding_usd_total);
  const topVal = D.producers.filter(p => isNum(p.valuation_usd)).sort((a, b) => b.valuation_usd - a.valuation_usd)[0];
  const mkt = (D.market && D.market.market) || [], fcs = (D.market && D.market.forecasts) || [];
  const sh25 = mkt.filter(x => x.metric === 'Global humanoid shipments' && x.year === 2025 && isNum(x.value_num)).map(x => x.value_num);
  const num = t => { const m = /([\d][\d,.]*)\s*(million|billion)?/i.exec(String(t || '')); if (!m) return null; let v = parseFloat(m[1].replace(/,/g, '')); if (/million/i.test(m[2] || '')) v *= 1e6; if (/billion/i.test(m[2] || '')) v *= 1e9; return isFinite(v) ? v : null; };
  const f30 = fcs.filter(x => x.metric === 'Global humanoid shipments' && x.year === 2030).map(x => num(x.value)).filter(isNum);
  const k = $('#kpis'); k.replaceChildren();
  add(k, [kpi('Versions tracked', nf0.format(M.length), D.configs.length ? 'every generation found, plus ' + plural(D.configs.length, 'configuration option') : 'every generation and variant found'),
    kpi('Producers', nf0.format(prods.size), 'in ' + plural(countries.size, 'country', 'countries')),
    kpi('Shipping now', nf0.format(ship.length), '+ ' + nf0.format(soon.length) + ' in pilot or preorder'),
    kpi('Orderable list prices', ord.length ? (lo === hi ? fmtUSDk(lo) : fmtUSDk(lo) + '–' + fmtUSDk(hi)) : '—', ord.length ? (ord.length === 1 ? 'one version with a list price' : 'median ' + fmtUSDk(med) + ' across ' + ord.length + ' versions') : 'none on record'),
    kpi('Funding disclosed', fmtUSDk(fundTotal), 'raised by ' + nf0.format(withFunding.length) + ' makers that publish a total', 'money'),
    kpi('Highest valuation', topVal ? fmtUSDk(topVal.valuation_usd) : '—', topVal ? shortName(topVal.name) : 'none on record', 'money'),
    kpi('Shipped worldwide, 2025', sh25.length ? (Math.min.apply(null, sh25) === Math.max.apply(null, sh25) ? shortNum(sh25[0]) : shortNum(Math.min.apply(null, sh25)) + '–' + shortNum(Math.max.apply(null, sh25))) : '—', 'humanoids, per Omdia and IDC', 'money'),
    kpi('Forecast for 2030', f30.length ? shortNum(Math.min.apply(null, f30)) + '–' + shortNum(Math.max.apply(null, f30)) + '+' : '—', 'humanoids a year, analyst projections', 'money')]);
  $('#lede').textContent = nf0.format(M.length) + ' versions from ' + nf0.format(prods.size) + ' producers, compared on price, skills, range, software, battery, chips and memory. ' +
    (ship.length === 1 ? '1 is shipping today' : nf0.format(ship.length) + ' are shipping today') + (ord.length ? (lo === hi ? ', with an orderable list price of ' + fmtUSDk(lo) : ', with orderable list prices from ' + fmtUSDk(lo) + ' to ' + fmtUSDk(hi)) : '') + '. Only ' + nf0.format(full.length) + ' disclose price, runtime, battery, chip and memory together.';
  if (D.meta && D.meta.as_of) {
    const fmtD = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    $('#eyebrow').textContent = 'Public sources, specs checked ' + fmtD(D.meta.as_of) + (D.finance && D.finance.v && D.finance.as_of && D.finance.as_of > D.meta.as_of ? ' · money updated ' + fmtD(D.finance.as_of) : '');
  }
}
function renderFour() {
  const root = $('#fourcards'); root.replaceChildren();
  let nAll = 0, nShip = 0, nCfg = 0; const prices = [];
  const byDate = (a, b) => (a.unveiled || '9999').localeCompare(b.unveiled || '9999') || a.label.localeCompare(b.label);
  FOUR.forEach(([key, title]) => {
    const ms = D.models.filter(m => m.focus === key).sort(byDate), cs = D.configs.filter(m => m.focus === key).sort(byDate);
    nAll += ms.length; nCfg += cs.length; nShip += ms.filter(m => m.status === 'shipping').length; ms.forEach(m => { if (isNum(m.price_usd) && OBTAINABLE.has(m.status) && (m.price.basis === 'list' || m.price.basis === 'preorder')) prices.push(m.price_usd); });
    const pr = (ms[0] && ms[0].prod) || D.producers.find(p => p.focus === key) || null;
    const card = h('div', { class: 'card fourcard stack', id: 'four-' + key.toLowerCase() });
    card.append(h('div', { class: 'fourhead' }, h('h3', null, title),
      h('div', { class: 'fourmeta' }, join([pr && pr.country, pr && pr.hq_city, pr && pr.listing, pr && isNum(pr.valuation_usd) ? 'valued at ' + fmtUSDk(pr.valuation_usd) : null, plural(ms.length, 'version') + (cs.length ? ' and ' + plural(cs.length, 'configuration option') : '')], ' · '))));
    if (pr) {
      const fact = (k, v) => v ? h('div', null, h('span', { class: 'k' }, k), v) : null;
      card.append(h('div', { class: 'facts' }, fact('Shipped so far', pr.humanoid_units_shipped), fact('How to buy', pr.how_to_buy), fact('Plans', pr.capacity_plan), fact('Customers and partners', pr.customers_partners), fact('Watch-outs', pr.red_flags)));
    }
    const cols = ['Version', 'Status', 'Price', 'Size and payload', 'Runtime and battery', 'Compute and memory', 'Software and AI'];
    const tb = h('tbody');
    ms.concat(cs).forEach(m => {
      const B = m.body, E = m.endurance, C = m.compute, Sw = m.software;
      const rtt = isNum(E.runtime_h) ? withBadge(fmtN(E.runtime_h) + NB + 'h', E.conf) : null;
      const btt = isNum(m.battery.capacity_wh) ? withBadge(fmtN(m.battery.capacity_wh) + NB + 'Wh', m.battery.conf) : null;
      const tr = h('tr', { class: m.config ? 'm cfg' : 'm' });
      tr.append(
        h('td', null, h('div', { class: 'vcell' }, expandBtn(m, tr, cols.length), thumb(m), h('span', { class: 'vtxt' }, h('span', { class: 'nm' }, m.label), h('span', { class: 'sm' }, join([m.unveiled ? m.unveiled.slice(0, 7) : null, CLASS_LABEL[m.class]])), hasVideo(m) ? videoLink(m, false) : null))),
        h('td', null, statusPill(m.status)),
        h('td', null, priceCell(m)),
        h('td', null, join([isNum(B.height_cm) ? fmtN(B.height_cm) + ' cm' : null, isNum(B.weight_kg) ? fmtN(B.weight_kg) + ' kg' : null]) || dash(), h('span', { class: 'sm' }, join([isNum(B.payload_kg) ? 'carries ' + fmtN(B.payload_kg) + ' kg' : null, isNum(B.dof_total) ? fmtN(B.dof_total) + ' DoF' : null]))),
        h('td', null, rtt && btt ? [rtt, ' · ', btt] : (rtt || btt || dash()), E.swap === true ? h('span', { class: 'sm' }, 'swappable battery') : null),
        h('td', null, C.main_chip ? h('span', { title: C.main_chip }, withBadge(trunc(C.main_chip, 30), C.conf)) : dash(), h('span', { class: 'sm' }, join([isNum(C.ai_tops) ? fmtN(C.ai_tops) + ' TOPS' : null, isNum(C.ram_gb) ? fmtN(C.ram_gb) + ' GB RAM' : null]))),
        h('td', null, Sw.openness !== 'unknown' ? OPEN_LABEL[Sw.openness] : dash(), h('span', { class: 'sm' }, trunc(Sw.ai_models || '', 40))));
      tr.addEventListener('click', ev => { if (ev.target.closest('a')) return; toggleRow(tr, m, cols.length); });
      tb.append(tr);
      if (S.open.has(m.id)) tr.after(h('tr', { class: 'd' }, h('td', { colspan: cols.length }, detail(m))));
    });
    const vers = h('details', { class: 'vers card-in' }, h('summary', null, 'Show all ' + plural(ms.length, 'version') + ' with specs'));
    if (S.openFour && S.openFour.has(key)) vers.open = true;
    vers.addEventListener('toggle', () => { S.openFour = S.openFour || new Set(); if (vers.open) S.openFour.add(key); else S.openFour.delete(key); });
    vers.append(ms.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', null, h('tr', null, cols.map(c => h('th', null, c)))), tb)) : empty('No version records were found for ' + title + ' in this research.'));
    card.append(vers);
    if (cs.length) {
      const what = plural(cs.length, 'configuration option'), tg = h('button', { class: 'btn', type: 'button', 'aria-expanded': 'false' }, 'Show ' + what);
      tg.addEventListener('click', () => { const on = card.dataset.cfg === 'on'; card.dataset.cfg = on ? 'off' : 'on'; tg.setAttribute('aria-expanded', on ? 'false' : 'true'); tg.textContent = (on ? 'Show ' : 'Hide ') + what; });
      vers.append(h('div', { class: 'pager' }, h('span', null, 'Configuration options are hand, compute and reseller tiers of a version listed above.'), tg));
    }
    root.append(card);
  });
  $('#f-four').textContent = nf0.format(nAll) + ' versions across the four' + (nCfg ? ' (plus ' + plural(nCfg, 'configuration option') + ')' : '') + ', ' + nf0.format(nShip) + ' of them shipping' + (prices.length ? (d3.min(prices) === d3.max(prices) ? ', with an orderable list price of ' + fmtUSDk(prices[0]) : ', with orderable list prices from ' + fmtUSDk(d3.min(prices)) + ' to ' + fmtUSDk(d3.max(prices))) : '') + '. Click any row for the full specs and sources. The filters further down do not change this section.';
}

/* ================= year filter ================= */
const YB = { fa: 'First available', uv: 'Unveiled' };
function yearList() {
  const P = pool(), cnt = new Map();
  P.forEach(x => { const y = yOf(x); if (isNum(y)) cnt.set(y, (cnt.get(y) || 0) + 1); });
  const years = Array.from(cnt.keys()).sort((a, b) => a - b);
  return { years, cnt, known: years.reduce((s, y) => s + cnt.get(y), 0), total: P.length };
}
function yearSummary(L) {
  if (S.yAll) return 'All years';
  const ys = L.years.filter(y => S.ySel.has(y));
  let t = '';
  if (ys.length === 1) t = String(ys[0]);
  else if (ys.length > 1) { const a = ys[0], b = ys[ys.length - 1]; t = L.years.filter(y => y >= a && y <= b).length === ys.length ? a + ' to ' + b : plural(ys.length, 'year'); }
  return t + (S.yUnk ? (t ? ' + ' : '') + 'unknown' : '');
}
function setYearSel(next, unk) { S.ySel = next; S.yUnk = unk; S.yAll = !next.size && !unk; }
function fillYear(box) {
  const L = yearList(); box.dataset.cfg = String(S.cfg); box.replaceChildren();
  if (!L.years.length) return;
  const lo = L.years[0], hi = L.years[L.years.length - 1], unk = L.total - L.known;
  const out = h('output', { class: 'yrout', 'aria-live': 'polite' });
  const r0 = h('input', { type: 'range', min: lo, max: hi, step: 1, value: lo, 'aria-label': 'Earliest year' });
  const r1 = h('input', { type: 'range', min: lo, max: hi, step: 1, value: hi, 'aria-label': 'Latest year' });
  const fill = h('div', { class: 'fill' }), chips = [];
  const mkSel = label => h('select', { class: 'input ysel', 'aria-label': label }, L.years.map(y => h('option', { value: String(y) }, String(y))));
  const s0 = mkSel('From year'), s1 = mkSel('To year');
  const pos = v => (hi === lo ? 0 : (v - lo) / (hi - lo));
  const sync = () => {
    const ys = L.years.filter(y => S.ySel.has(y)), none = S.yAll || !ys.length;
    const a = none ? lo : ys[0], b = none ? hi : ys[ys.length - 1];
    r0.value = a; r1.value = b; s0.value = String(a); s1.value = String(b);
    fill.style.left = 'calc(10px + (100% - 20px) * ' + pos(a) + ')'; fill.style.right = 'calc(10px + (100% - 20px) * ' + (1 - pos(b)) + ')';
    r0.style.zIndex = a > lo + (hi - lo) / 2 ? 3 : 2; r1.style.zIndex = 2;
    chips.forEach(c => c.el.setAttribute('aria-pressed', c.on() ? 'true' : 'false'));
    out.textContent = yearSummary(L);
  };
  const apply = () => { sync(); renderAll(); };
  const chip = (label, n, on, fn) => { const b = h('button', { class: 'chip', type: 'button', 'aria-pressed': 'false', 'aria-label': n == null ? label : label + ', ' + plural(n, 'version') }, label, n == null ? null : h('span', { class: 'n' }, nf0.format(n))); b.addEventListener('click', fn); chips.push({ el: b, on }); return b; };
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Which year to filter by' }, Object.keys(YB).map(k => {
    const b = h('button', { class: 'segb', type: 'button', 'aria-pressed': S.yb === k ? 'true' : 'false' }, YB[k]);
    b.addEventListener('click', () => { if (S.yb === k) return; S.yb = k; setYearSel(new Set(), false); const yc = TCOLS.find(x => x.k === 'year'); if (yc) yc.label = k === 'uv' ? 'Unveiled' : 'Available from'; fillYear(box); renderAll(); });
    return b;
  }));
  const onRange = which => () => {
    let a = +r0.value, b = +r1.value;
    if (a > b) { if (which === 0) { a = b; r0.value = a; } else { b = a; r1.value = b; } }
    if (a === lo && b === hi) setYearSel(new Set(), false); else setYearSel(new Set(L.years.filter(y => y >= a && y <= b)), false);
    apply();
  };
  r0.addEventListener('input', onRange(0)); r1.addEventListener('input', onRange(1));
  const onSel = which => () => {
    let a = +s0.value, b = +s1.value;
    if (a > b) { if (which === 0) b = a; else a = b; }
    if (a === lo && b === hi) setYearSel(new Set(), false); else setYearSel(new Set(L.years.filter(y => y >= a && y <= b)), false);
    apply();
  };
  s0.addEventListener('change', onSel(0)); s1.addEventListener('change', onSel(1));
  const toggle = y => () => { const next = new Set(S.yAll ? [] : S.ySel); if (next.has(y)) next.delete(y); else next.add(y); setYearSel(next, S.yAll ? false : S.yUnk); apply(); };
  const allChip = chip('All years', null, () => S.yAll, () => { setYearSel(new Set(), false); apply(); });
  const yChips = L.years.map(y => chip(String(y), L.cnt.get(y), () => !S.yAll && S.ySel.has(y), toggle(y)));
  const unkChip = unk ? chip('Unknown', unk, () => !S.yAll && S.yUnk, () => { setYearSel(new Set(S.yAll ? [] : S.ySel), S.yAll ? true : !S.yUnk); apply(); }) : null;
  box.append(
    h('div', { class: 'yhead' }, h('span', { class: 'fl' }, 'Year'), seg, out, h('span', { class: 'ycov' }, 'Recorded for ' + nf0.format(L.known) + ' of ' + nf0.format(L.total) + ' versions.' + (S.yb === 'fa' && unk > L.known ? ' Most makers give no first-available date, so most versions sit under Unknown; switch to Unveiled for fuller coverage.' : ''))),
    h('div', { class: 'ydrop' }, h('label', null, 'From', s0), h('label', null, 'To', s1)),
    h('div', { class: 'ysl' }, h('span', { class: 'yrlab' }, lo), h('div', { class: 'yrange' }, h('div', { class: 'track' }), fill, r0, r1), h('span', { class: 'yrlab' }, hi)),
    h('div', { class: 'ychips', role: 'group', 'aria-label': 'Pick years' }, allChip, yChips, unkChip));
  sync();
}
function yearPanel() { const box = h('div', { class: 'yearbox', id: 'yearbox', role: 'group', 'aria-label': 'Year filter' }); fillYear(box); return box; }

/* ================= filter bar ================= */
function buildFilters() {
  const root = $('#filters'); root.replaceChildren();
  const chip = (label, on, fn, sw) => { const b = h('button', { class: 'chip', type: 'button', 'aria-pressed': on ? 'true' : 'false' }, sw, label); b.addEventListener('click', () => { fn(); b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); renderAll(); }); return b; };
  const flip = (set, v) => () => { if (set.has(v)) set.delete(v); else set.add(v); };
    const q = h('input', { class: 'input', type: 'search', placeholder: 'Search producer or model', 'aria-label': 'Search producer or model', id: 'q' });
  q.addEventListener('input', debounce(() => { S.q = q.value.trim().toLowerCase(); renderAll(); }, 160));
  const reset = h('button', { class: 'btn', type: 'button' }, 'Reset');
  reset.addEventListener('click', () => { S.classes = new Set(CLASSES); S.statuses = new Set(STATUSES); S.q = ''; S.hl = ''; S.cfg = false; S.yb = 'fa'; setYearSel(new Set(), false); { const yc = TCOLS.find(x => x.k === 'year'); if (yc) yc.label = 'Available from'; } S.galN = 24; S.galNo = false; buildFilters(); const hs = $('#ex-hl'); if (hs) hs.value = ''; renderAll(); });
  root.append(h('div', { class: 'row' },
    h('div', { class: 'fgroup', role: 'group', 'aria-label': 'Class' }, h('span', { class: 'fl' }, 'Class'), CLASSES.map(c => chip(CLASS_LABEL[c], S.classes.has(c), flip(S.classes, c), h('i', { class: 'sw', style: 'background:' + CLASS_VAR[c] })))),
    h('div', { class: 'fgroup', role: 'group', 'aria-label': 'Status' }, h('span', { class: 'fl' }, 'Status'), STATUSES.map(s => chip(STATUS_LABEL[s], S.statuses.has(s), flip(S.statuses, s)))),
    D.configs.length ? h('div', { class: 'fgroup', role: 'group', 'aria-label': 'Configuration options' }, h('span', { class: 'fl' }, 'Also show'), chip('Configuration options (' + nf0.format(D.configs.length) + ')', S.cfg, () => { S.cfg = !S.cfg; })) : null,
    null,
    h('div', { class: 'fgroup' }, q, reset), h('span', { class: 'fcount', id: 'fcount', role: 'status' })));
  q.value = S.q;
  { let w = $('#yearwrap'); if (!w) { w = h('div', { class: 'card yearwrap', id: 'yearwrap' }); root.after(w); } w.replaceChildren(yearPanel()); }
}
function buildSelects() {
  const keys = Object.keys(METRICS);
  ['ex-x', 'ex-y'].forEach(id => {
    const s = $('#' + id); s.replaceChildren();
    const g1 = h('optgroup', { label: 'Disclosed specs' }), g2 = h('optgroup', { label: 'Derived ratios' });
    keys.forEach(k => (METRICS[k].group ? g2 : g1).append(h('option', { value: k }, METRICS[k].label)));
    s.append(g1, g2);
  });
  $('#ex-x').value = S.ex; $('#ex-y').value = S.ey;
  $('#ex-x').addEventListener('change', e => { S.ex = e.target.value; renderExplorer(filtered()); });
  $('#ex-y').addEventListener('change', e => { S.ey = e.target.value; renderExplorer(filtered()); });
  const hs = $('#ex-hl'); hs.replaceChildren(h('option', { value: '' }, 'None'));
  const names = Array.from(new Set(D.models.map(m => m.producer))).sort((a, b) => a.localeCompare(b));
  const fourN = FOUR.map(f => (D.models.find(m => m.focus === f[0]) || {}).producer).filter(Boolean);
  const g1 = h('optgroup', { label: 'The four makers in focus' }), g2 = h('optgroup', { label: 'All producers' });
  fourN.forEach(n => g1.append(h('option', { value: n }, n))); names.forEach(n => g2.append(h('option', { value: n }, n)));
  hs.append(g1, g2);
  hs.addEventListener('change', e => { S.hl = e.target.value; renderExplorer(filtered()); });
  $('#ladder-more').addEventListener('click', () => { S.ladderAll = !S.ladderAll; renderLadder(filtered()); });
  $('#ship-year').addEventListener('change', e => { S.shipYear = Number(e.target.value); renderShipments(); });
  $('#gal-all').addEventListener('click', () => { S.galNo = !S.galNo; S.galN = 24; renderGallery(filtered()); });
  $('#copy-csv').addEventListener('click', copyCsv);
}

/* containers marked data-limit="N" show N table rows, with a toggle for the rest */
function autoLimit() {
  document.querySelectorAll('[data-limit]').forEach(el => {
    const n = Number(el.dataset.limit), t = el.querySelector('table.tbl');
    const old = el.nextElementSibling;
    if (old && old.classList.contains('pager') && old.dataset.for === el.id) old.remove();
    if (!t) return;
    const rows = Array.from(t.querySelectorAll('tbody tr')), all = el.dataset.all === '1';
    rows.forEach((r, i) => { r.hidden = !all && i >= n; });
    if (rows.length <= n) return;
    const btn = h('button', { class: 'btn', type: 'button', 'aria-controls': el.id, 'aria-expanded': all ? 'true' : 'false' }, all ? 'Show fewer' : 'Show all ' + nf0.format(rows.length));
    btn.addEventListener('click', () => { el.dataset.all = el.dataset.all === '1' ? '0' : '1'; autoLimit(); });
    el.after(h('div', { class: 'pager', 'data-for': el.id }, h('span', null, 'Showing ' + nf0.format(all ? rows.length : n) + ' of ' + nf0.format(rows.length)), btn));
  });
}

/* ================= scoped sections ================= */
function renderAll() {
  { const yb = $('#yearbox'); if (yb && yb.dataset.cfg !== String(S.cfg)) fillYear(yb); }
  const f = filtered();
  $('#fcount').textContent = nf0.format(f.length) + ' of ' + nf0.format(pool().length) + (S.cfg ? ' versions and configuration options shown' : ' versions shown') + (yearOn() ? ' · ' + YB[S.yb].toLowerCase() + ' year: ' + yearSummary(yearList()) + (S.yUnk ? '' : ', versions with no year hidden') : '');
  renderLadder(f); renderExplorer(f); renderRange(f); renderCompute(f); renderSoftware(f); renderSkills(f); renderGallery(f); renderTable(f);
  HOOKS.render.forEach(fn => { try { fn(f); } catch (e) { if (window.console) console.error(e); } });
  autoLimit(); save();
  $('#f-models').textContent = nf0.format(f.length) + (S.cfg ? ' versions and configuration options' : ' versions') + ' match the filters. Click a row, or its arrow, for specs, notes and sources. Sort by any column.';
}
const priceBasisNote = m => m.price.basis === 'none' ? 'Basis not stated' : (BASIS_LABEL[m.price.basis] || m.price.basis);
function renderLadder(f) {
  const root = $('#ladder'), btn = $('#ladder-more');
  const pts = f.filter(m => isNum(buyPrice(m)) && m.price_usd > 0);
  setLegend('#lg-ladder', classLegend().concat(markLegend(true)));
  const orderable = pts.filter(m => OBTAINABLE.has(m.status) && (m.price.basis === 'list' || m.price.basis === 'preorder'));
  $('#f-price').textContent = nf0.format(pts.length) + ' of ' + nf0.format(f.length) + ' versions in view have a price on record. ' + (orderable.length ? nf0.format(orderable.length) + ' can be ordered at a list or preorder price today, with a median of ' + fmtUSDk(d3.median(orderable, m => m.price_usd)) + '. ' : 'None can be ordered at a list price today. ') + 'Prices marked as targets or estimates are goals or analyst guesses, not offers.';
  if (!pts.length) { root.replaceChildren(empty('No priced versions match the current filters.')); btn.hidden = true; putTable('#tv-ladder', [], []); return; }
  const groups = d3.groups(pts, m => m.producer).map(([name, ms]) => ({ name, ms: ms.slice().sort((a, b) => a.price_usd - b.price_usd), min: d3.min(ms, m => m.price_usd), focus: !!ms[0].focus }));
  groups.sort((a, b) => a.min - b.min);
  const LIMIT = 22, shown = S.ladderAll ? groups : groups.slice(0, LIMIT);
  btn.hidden = groups.length <= LIMIT;
  btn.textContent = S.ladderAll ? 'Show only the ' + LIMIT + ' cheapest producers' : 'Show all ' + groups.length + ' producers';
  const W = rw(root), rowH = 30, mg = { top: 6, right: 22, bottom: 34, left: Math.min(190, Math.max(116, Math.round(W * 0.24))) };
  const H = mg.top + shown.length * rowH + mg.bottom;
  const xs = d3.scaleLog().domain([d3.min(pts, m => m.price_usd) / 1.35, d3.max(pts, m => m.price_usd) * 1.35]).range([mg.left, W - mg.right]);
  const svg = svgIn(root, W, H, 'Price of each humanoid version grouped by producer, on a logarithmic scale');
  const bands = svg.append('g');
  logTicks(xs, 56).forEach(v => { const x = xs(v); svg.append('line').attr('class', 'gl').attr('x1', x).attr('x2', x).attr('y1', mg.top).attr('y2', H - mg.bottom); svg.append('text').attr('x', x).attr('y', H - mg.bottom + 18).attr('text-anchor', 'middle').text(fmtUSDk(v)); });
  svg.append('line').attr('class', 'ax').attr('x1', mg.left).attr('x2', W - mg.right).attr('y1', H - mg.bottom).attr('y2', H - mg.bottom);
  const dots = [];
  shown.forEach((g, i) => {
    const cy = mg.top + i * rowH + rowH / 2;
    if (i % 2 === 0) bands.append('rect').attr('x', 0).attr('y', cy - rowH / 2).attr('width', W).attr('height', rowH).style('fill', 'var(--grid)').style('opacity', 0.38);
    svg.append('text').attr('class', 'lbl' + (g.focus ? ' strong' : '')).attr('x', mg.left - 10).attr('y', cy).attr('dy', '0.35em').attr('text-anchor', 'end').text(trunc(shortName(g.name), Math.floor((mg.left - 14) / 6.6)));
    let prev = -1e9, k = 0;
    g.ms.forEach(m => { const x = xs(m.price_usd); k = (x - prev < 12) ? k + 1 : 0; prev = x; dots.push({ m, x, y: cy + [0, -6, 6, -11, 11][k % 5] }); });
  });
  dots.slice().sort((a, b) => (OBTAINABLE.has(a.m.status) ? 1 : 0) - (OBTAINABLE.has(b.m.status) ? 1 : 0)).forEach(d => dotMark(svg.append('g').attr('transform', 'translate(' + d.x + ',' + d.y + ')'), d.m, { r: 5, diamond: true }));
  const ring = svg.append('circle').attr('r', 10).style('fill', 'none').style('stroke', 'var(--ink)').style('stroke-width', '1.5px').attr('display', 'none');
  svg.append('rect').attr('x', 0).attr('y', 0).attr('width', W).attr('height', H).attr('fill', 'transparent')
    .on('pointermove pointerdown', e => {
      const [mx, my] = d3.pointer(e), n = nearest(dots, mx, my, 26);
      if (!n) { ring.attr('display', 'none'); hideTip(); return; }
      ring.attr('display', null).attr('cx', n.x).attr('cy', n.y);
      showTip(e, tipHead(n.m).concat([tipRow('Price', priceText(n.m)), tipRow('Type', priceBasisNote(n.m)), tipRow('Confidence', CONF_LABEL[n.m.price.conf]), n.m.price.note ? h('div', { class: 'tip-n' }, trunc(n.m.price.note, 140)) : null]));
    })
    .on('pointerleave', e => { if (e.pointerType === 'mouse') { ring.attr('display', 'none'); hideTip(); } });
  putTable('#tv-ladder', [{ label: 'Producer', k: 'producer' }, { label: 'Version', r: m => m.label }, { label: 'Price', num: true, r: m => priceText(m) }, { label: 'Type', r: priceBasisNote }, { label: 'Status', r: m => STATUS_LABEL[m.status] }],
    groups.flatMap(g => g.ms));
}
function renderExplorer(f) {
  const xm = METRICS[S.ex], ym = METRICS[S.ey];
  const pts = drawScatter($('#explorer'), f, xm, ym, { hl: S.hl, diamond: S.ex === 'price' || S.ey === 'price' });
  setLegend('#lg-explorer', classLegend().concat(markLegend(S.ex === 'price' || S.ey === 'price')));
  $('#explorer-note').textContent = nf0.format(pts.length) + ' of ' + nf0.format(f.length) + ' versions in view disclose both ' + xm.tip.toLowerCase() + ' and ' + ym.tip.toLowerCase() + '.';
  putTable('#tv-explorer', [{ label: 'Producer', k: 'producer' }, { label: 'Version', r: p => p.m.label }, { label: xm.label, num: true, r: p => mval(xm, p.m) }, { label: ym.label, num: true, r: p => mval(ym, p.m) }], pts);
}
const median = (a, fn) => d3.median(a, fn);
function renderRange(f) {
  const rt = f.filter(m => isNum(m.endurance.runtime_h) && m.endurance.runtime_h > 0);
  const sw = f.filter(m => m.endurance.swap !== null && m.endurance.swap !== undefined), swy = sw.filter(m => m.endurance.swap === true);
  const pw = f.filter(m => isNum(m.battery.capacity_wh) && isNum(m.endurance.runtime_h) && m.endurance.runtime_h > 0).map(m => m.battery.capacity_wh / m.endurance.runtime_h);
  const kpi = (k, v, s) => h('div', { class: 'kpi' }, h('div', { class: 'k' }, k), h('div', { class: 'v' }, v), h('div', { class: 's' }, s));
  const kr = $('#range-kpis'); kr.replaceChildren();
  add(kr, [kpi('Median runtime', rt.length ? fmtN(median(rt, m => m.endurance.runtime_h)) + ' h' : '—', 'across ' + plural(rt.length, 'version')), kpi('Longest runtime', rt.length ? fmtN(d3.max(rt, m => m.endurance.runtime_h)) + ' h' : '—', rt.length ? (rt.slice().sort((a, b) => b.endurance.runtime_h - a.endurance.runtime_h)[0].producer + ' ' + rt.slice().sort((a, b) => b.endurance.runtime_h - a.endurance.runtime_h)[0].label) : ''),
    kpi('Swappable battery', sw.length ? nf0.format(swy.length) + ' of ' + nf0.format(sw.length) : '—', 'versions that say either way'), kpi('Median average draw', pw.length ? fmtN(d3.median(pw)) + ' W' : '—', 'battery capacity ÷ runtime, ' + plural(pw.length, 'version'))]);
  $('#f-range').textContent = rt.length ? 'Runtime per charge has a median of ' + fmtN(median(rt, m => m.endurance.runtime_h)) + ' hours across ' + plural(rt.length, 'version') + ', from ' + fmtN(d3.min(rt, m => m.endurance.runtime_h)) + ' to ' + fmtN(d3.max(rt, m => m.endurance.runtime_h)) + ' hours. Many figures are rated or demo-claimed, so treat them as ceilings for continuous light work.' : 'No version in the current filters states a runtime.';
  const pts = drawScatter($('#rangeScatter'), f, METRICS.battery, RUNTIME_LOG, { powerLines: [25, 50, 100, 200, 400, 800] });
  setLegend('#lg-range', classLegend().concat(markLegend(false)));
  putTable('#tv-range', [{ label: 'Producer', k: 'producer' }, { label: 'Version', r: p => p.m.label }, { label: 'Battery', num: true, r: p => fmtN(p.x) + ' Wh' }, { label: 'Runtime', num: true, r: p => fmtN(p.y) + ' h' }, { label: 'Average draw', num: true, r: p => fmtN(p.x / p.y) + ' W' }], pts);
  renderStrip(f);
}
function renderStrip(f) {
  const root = $('#runStrip');
  const rows = CLASSES.map(c => ({ c, ms: f.filter(m => m.class === c && isNum(m.endurance.runtime_h) && m.endurance.runtime_h > 0) })).filter(r => r.ms.length);
  setLegend('#lg-strip', markLegend(false));
  if (!rows.length) { root.replaceChildren(empty('No runtime data in the current filters.')); putTable('#tv-strip', [], []); return; }
  const W = rw(root), rowH = 68, mg = { top: 8, right: 20, bottom: 36, left: Math.min(150, Math.round(W * 0.3)) };
  const H = mg.top + rows.length * rowH + mg.bottom, max = d3.max(rows, r => d3.max(r.ms, m => m.endurance.runtime_h));
  const xs = d3.scaleLinear().domain([0, Math.ceil(max * 1.08)]).range([mg.left, W - mg.right]);
  const svg = svgIn(root, W, H, 'Runtime per charge by class, one dot per humanoid version');
  linTicks(xs, 56).forEach(v => { const x = xs(v); svg.append('line').attr('class', 'gl').attr('x1', x).attr('x2', x).attr('y1', mg.top).attr('y2', H - mg.bottom); svg.append('text').attr('x', x).attr('y', H - mg.bottom + 18).attr('text-anchor', 'middle').text(fmtN(v) + ' h'); });
  svg.append('line').attr('class', 'ax').attr('x1', mg.left).attr('x2', W - mg.right).attr('y1', H - mg.bottom).attr('y2', H - mg.bottom);
  const dots = [];
  rows.forEach((r, i) => {
    const cy = mg.top + i * rowH + rowH / 2, lines = wrapLines(CLASS_LABEL[r.c], Math.floor((mg.left - 14) / 6.4));
    const t = svg.append('text').attr('class', 'lbl').attr('text-anchor', 'end').attr('x', mg.left - 10).attr('y', cy - (lines.length - 1) * 6.5).attr('dy', '0.35em');
    lines.forEach((ln, j) => t.append('tspan').attr('x', mg.left - 10).attr('dy', j ? '1.2em' : '0.35em').text(ln));
    const med = d3.median(r.ms, m => m.endurance.runtime_h);
    svg.append('line').attr('x1', xs(med)).attr('x2', xs(med)).attr('y1', cy - 28).attr('y2', cy + 26).style('stroke', 'var(--ink)').style('stroke-width', '2px');
    svg.append('text').attr('class', 'ref').attr('x', xs(med) + 6).attr('y', cy - 25).text('median ' + fmtN(med) + ' h');
    const sorted = r.ms.slice().sort((a, b) => a.endurance.runtime_h - b.endurance.runtime_h); let prev = -1e9, k = 0;
    sorted.forEach(m => { const x = xs(m.endurance.runtime_h); k = (x - prev < 12) ? k + 1 : 0; prev = x; dots.push({ m, x, y: cy + 4 + [0, -9, 9, -18, 18][k % 5] }); });
  });
  dots.slice().sort((a, b) => (OBTAINABLE.has(a.m.status) ? 1 : 0) - (OBTAINABLE.has(b.m.status) ? 1 : 0)).forEach(d => dotMark(svg.append('g').attr('transform', 'translate(' + d.x + ',' + d.y + ')'), d.m, { r: 5 }));
  const ring = svg.append('circle').attr('r', 10).style('fill', 'none').style('stroke', 'var(--ink)').style('stroke-width', '1.5px').attr('display', 'none');
  svg.append('rect').attr('x', 0).attr('y', 0).attr('width', W).attr('height', H).attr('fill', 'transparent')
    .on('pointermove pointerdown', e => {
      const [mx, my] = d3.pointer(e), n = nearest(dots, mx, my, 26);
      if (!n) { ring.attr('display', 'none'); hideTip(); return; }
      ring.attr('display', null).attr('cx', n.x).attr('cy', n.y);
      showTip(e, tipHead(n.m).concat([tipRow('Runtime', fmtN(n.m.endurance.runtime_h) + ' h'), tipRow('Basis', (n.m.endurance.runtime_basis || '').replace('-', ' ') || '—'), isNum(n.m.battery.capacity_wh) ? tipRow('Battery', fmtN(n.m.battery.capacity_wh) + ' Wh') : null]));
    })
    .on('pointerleave', e => { if (e.pointerType === 'mouse') { ring.attr('display', 'none'); hideTip(); } });
  putTable('#tv-strip', [{ label: 'Class', r: r => CLASS_LABEL[r.c] }, { label: 'Versions', num: true, r: r => r.ms.length }, { label: 'Median runtime', num: true, r: r => fmtN(d3.median(r.ms, m => m.endurance.runtime_h)) + ' h' }, { label: 'Range', num: true, r: r => fmtN(d3.min(r.ms, m => m.endurance.runtime_h)) + ' to ' + fmtN(d3.max(r.ms, m => m.endurance.runtime_h)) + ' h' }], rows);
}
function ramBucket(v) { return !isNum(v) ? 'Not disclosed' : v <= 8 ? '8 GB or less' : v <= 16 ? '12 to 16 GB' : v <= 32 ? '24 to 32 GB' : v <= 64 ? '48 to 64 GB' : '96 GB or more'; }
function renderCompute(f) {
  const named = f.filter(m => m.compute.main_chip), withRam = f.filter(m => isNum(m.compute.ram_gb));
  const vend = d3.rollups(f, v => v, m => m.chip_vendor).map(([k, ms]) => ({ k, ms })).sort((a, b) => (a.k === 'Undisclosed') - (b.k === 'Undisclosed') || b.ms.length - a.ms.length);
  const top = vend.find(v => v.k !== 'Undisclosed' && v.k !== 'Other');
  $('#f-compute').textContent = nf0.format(named.length) + ' of ' + nf0.format(f.length) + ' versions in view name their main compute, and ' + nf0.format(withRam.length) + ' disclose RAM.' + (top ? ' ' + top.k + ' is the most common named supplier, with ' + plural(top.ms.length, 'version') + '.' : '');
  hbars($('#vendors'), vend.map(v => ({ label: v.k, value: v.ms.length, muted: v.k === 'Undisclosed', tip: [h('div', { class: 'tip-h' }, v.k), tipRow('Versions', String(v.ms.length)), h('div', { class: 'tip-n' }, trunc(v.ms.slice(0, 5).map(m => m.producer + ' ' + m.label).join(', '), 150))] })), { label: 'Versions by main compute supplier', valueName: 'Versions', labelW: 130 });
  putTable('#tv-vendors', [{ label: 'Supplier', k: 'k' }, { label: 'Versions', num: true, r: v => v.ms.length }], vend);
  const bk = ['8 GB or less', '12 to 16 GB', '24 to 32 GB', '48 to 64 GB', '96 GB or more', 'Not disclosed'], cnt = {}; bk.forEach(b => { cnt[b] = []; }); f.forEach(m => cnt[ramBucket(m.compute.ram_gb)].push(m));
  hbars($('#ramBuckets'), bk.map(b => ({ label: b, value: cnt[b].length, muted: b === 'Not disclosed', tip: [h('div', { class: 'tip-h' }, b), tipRow('Versions', String(cnt[b].length)), h('div', { class: 'tip-n' }, trunc(cnt[b].slice(0, 5).map(m => m.producer + ' ' + m.label).join(', '), 150))] })), { label: 'Versions by RAM size', valueName: 'Versions', labelW: 120 });
  putTable('#tv-ram', [{ label: 'RAM', k: 'b' }, { label: 'Versions', num: true, r: r => r.n }], bk.map(b => ({ b, n: cnt[b].length })));
  const pts = drawScatter($('#topsRam'), f, METRICS.ram, METRICS.tops, {});
  setLegend('#lg-tops', classLegend().concat(markLegend(false)));
  const spots = new Set(pts.map(p => p.x + '|' + p.y)).size;
  $('#tops-note').textContent = pts.length ? nf0.format(pts.length) + ' of ' + nf0.format(f.length) + ' versions in view disclose both RAM and AI compute.' + (spots < pts.length ? ' Versions that use the same module share a spot, so they show as ' + nf0.format(spots) + ' dots. Hover a dot to see which versions sit there.' : '') : '';
  putTable('#tv-tops', [{ label: 'Producer', k: 'producer' }, { label: 'Version', r: p => p.m.label }, { label: 'Chip', r: p => p.m.compute.main_chip }, { label: 'RAM', num: true, r: p => fmtN(p.x) + ' GB' }, { label: 'AI compute', num: true, r: p => fmtN(p.y) + ' TOPS' }], pts);
  const plats = (D.compute && D.compute.compute_platforms) || [];
  $('#platforms').replaceChildren(plats.length ? simpleTable([
    { label: 'Chip or module', r: c => h('span', null, h('span', { class: 'nm' }, c.name), h('span', { class: 'sm' }, join([c.vendor, c.type]))) },
    { label: 'AI compute', num: true, cls: 'nw1', r: c => isNum(c.ai_tops) ? h('span', null, fmtN(c.ai_tops) + ' TOPS', c.tops_precision ? h('span', { class: 'sm' }, clip(c.tops_precision, 44)) : null) : null },
    { label: 'RAM', num: true, cls: 'nw1', r: c => isNum(c.ram_gb) || c.memory_type ? h('span', null, isNum(c.ram_gb) ? fmtN(c.ram_gb) + ' GB' : null, c.memory_type ? h('span', { class: 'sm' }, clip(c.memory_type, 40)) : null) : null },
    { label: 'Power', num: true, r: c => c.power_w ? clip(c.power_w, 18) : null },
    { label: 'Price', num: true, r: c => isNum(c.price_usd) ? fmtUSD(c.price_usd) : null },
    { label: 'Used in', cls: 'wrapc', r: c => c.used_in && c.used_in.length ? clip(c.used_in.join('; '), 150) : null }], plats) : h('p', { class: 'note' }, 'No reference platform table is available.'));
  const note = D.compute && D.compute.memory_supply_note, mn = $('#memnote');
  if (note) { mn.hidden = false; mn.textContent = 'Memory supply: ' + note.replace(/[.\s]*$/, '.'); } else mn.hidden = true;
}
function stackByClass(f, keyFn, keys) {
  const rows = CLASSES.map(c => { const ms = f.filter(m => m.class === c); return { label: CLASS_LABEL[c], n: ms.length, counts: countBy(ms, keyFn, keys) }; });
  const all = { label: 'All classes', n: f.length, counts: countBy(f, keyFn, keys) };
  return rows.concat([all]);
}
function renderSoftware(f) {
  const rows = stackByClass(f, m => m.software.openness, OPEN_ORDER);
  const color = { 'open-source': RAMP[0], 'open-sdk': RAMP[1], 'closed-sdk': RAMP[2], closed: RAMP[3], unknown: RAMP[4] };
  const stated = f.filter(m => m.software.openness !== 'unknown'), open = f.filter(m => m.software.openness === 'open-source' || m.software.openness === 'open-sdk');
  $('#f-software').textContent = nf0.format(stated.length) + ' of ' + nf0.format(f.length) + ' versions in view say how open their developer stack is. ' + nf0.format(open.length) + ' offer an open SDK or open source code, which is what lets a customer build their own behaviors.';
  stackedBars($('#openness'), rows, OPEN_ORDER, color, OPEN_LABEL, 'Share of versions by developer-stack openness, by class');
  setLegend('#lg-open', OPEN_ORDER.map(k => legendItem('bar', color[k], OPEN_LABEL[k])));
  putTable('#tv-open', [{ label: 'Class', k: 'label' }].concat(OPEN_ORDER.map(k => ({ label: OPEN_LABEL[k], num: true, r: r => r.counts[k] }))), rows.filter(r => r.n));
  const latest = d3.groups(f, m => m.producer).map(([name, ms]) => ms.slice().sort((a, b) => (b.unveiled || '').localeCompare(a.unveiled || ''))[0]).filter(m => m.software.ai_models || m.software.stack).sort((a, b) => a.producer.localeCompare(b.producer));
  $('#swtable').replaceChildren(simpleTable([
    { label: 'Producer', r: m => h('span', null, h('span', { class: 'nm' }, m.producer), h('span', { class: 'sm' }, m.label)) },
    { label: 'AI models', cls: 'wrapc', r: m => m.software.ai_models },
    { label: 'Developer stack', cls: 'wrapc', r: m => m.software.stack },
    { label: 'Simulators', cls: 'wrapc', r: m => m.software.sim && m.software.sim.length ? m.software.sim.join(', ') : null },
    { label: 'Openness', r: m => m.software.openness !== 'unknown' ? OPEN_LABEL[m.software.openness] : null }], latest));
}
function renderSkills(f) {
  const ev = stackByClass(f, m => m.skills.evidence, EVID_ORDER), au = stackByClass(f, m => m.skills.autonomy, AUT_ORDER);
  const evColor = { 'independent-verification': RAMP[0], 'customer-deployment': RAMP[1], 'company-demo': RAMP[2], 'claim-only': RAMP[3] };
  const auColor = { 'mostly-autonomous': RAMP[0], mixed: RAMP[1], 'teleop-heavy': RAMP[2], unknown: RAMP[4] };
  const backed = f.filter(m => m.skills.evidence === 'independent-verification' || m.skills.evidence === 'customer-deployment');
  $('#f-skills').textContent = 'Only ' + nf0.format(backed.length) + ' of ' + nf0.format(f.length) + ' versions in view have a customer deployment or independent verification on record; the other ' + nf0.format(f.length - backed.length) + ' rest on company demos or claims. A demo shows what is possible once, not what runs a full shift.';
  stackedBars($('#evidence'), ev, EVID_ORDER, evColor, EVID_LABEL, 'Share of versions by strongest evidence of skills, by class');
  setLegend('#lg-evid', EVID_ORDER.map(k => legendItem('bar', evColor[k], EVID_LABEL[k])));
  putTable('#tv-evid', [{ label: 'Class', k: 'label' }].concat(EVID_ORDER.map(k => ({ label: EVID_LABEL[k], num: true, r: r => r.counts[k] }))), ev.filter(r => r.n));
  stackedBars($('#autonomy'), au, AUT_ORDER, auColor, AUT_LABEL, 'Share of versions by autonomy level, by class');
  setLegend('#lg-aut', AUT_ORDER.map(k => legendItem('bar', auColor[k], AUT_LABEL[k])));
  putTable('#tv-aut', [{ label: 'Class', k: 'label' }].concat(AUT_ORDER.map(k => ({ label: AUT_LABEL[k], num: true, r: r => r.counts[k] }))), au.filter(r => r.n));
  const dep = backed.filter(m => m.skills.deployments).sort((a, b) => EVID_ORDER.indexOf(a.skills.evidence) - EVID_ORDER.indexOf(b.skills.evidence) || a.producer.localeCompare(b.producer));
  $('#deployments').replaceChildren(simpleTable([
    { label: 'Version', r: m => h('span', null, h('span', { class: 'nm' }, m.producer), h('span', { class: 'sm' }, m.label)) },
    { label: 'Evidence', r: m => EVID_LABEL[m.skills.evidence] },
    { label: 'Deployments on record', cls: 'wrapc', r: m => m.skills.deployments },
    { label: 'Autonomy', r: m => m.skills.autonomy !== 'unknown' ? AUT_LABEL[m.skills.autonomy] : null }], dep));
}

/* ================= gallery ================= */
function groupMedia(list) {
  const g = new Map();
  list.forEach(m => { const k = hasPhoto(m) ? 'p:' + m.media.p : 'i:' + m.id; if (!g.has(k)) g.set(k, []); g.get(k).push(m); });
  return Array.from(g.values());
}
function galleryCard(ms) {
  const m0 = ms[0], fam = ms.length > 1, best = ms.slice().sort((a, b) => STATUSES.indexOf(a.status) - STATUSES.indexOf(b.status))[0];
  const title = m0.producer + ' ' + (fam ? (m0.model || m0.label) : m0.label);
  const vids = [], seen = new Set(), ys = ms.map(yOf).filter(isNum);
  ms.forEach(m => { if (hasVideo(m) && !seen.has(m.media.v.id)) { seen.add(m.media.v.id); vids.push(m); } });
  const img = hasPhoto(m0) ? h('div', { class: 'gimg' }, h('img', { src: m0.media.p, alt: 'Photo of ' + title, loading: 'lazy', decoding: 'async' })) : h('div', { class: 'gimg none' }, silhouette(), h('span', null, 'No photo found'));
  return h('article', { class: 'gcard' }, img, h('div', { class: 'gbody' },
    h('div', { class: 'gname' }, title),
    h('div', { class: 'gmeta' }, statusPill(best.status), fam ? h('span', { class: 'gsub' }, plural(ms.length, 'version')) : classTag(m0.class)),
    ys.length ? h('div', { class: 'gsub' }, YB[S.yb] + ': ' + Math.min.apply(null, ys)) : null,
    vids.length ? h('div', { class: 'gvids' }, vids.slice(0, 2).map(m => videoLink(m, false)), vids.length > 2 ? h('span', { class: 'gsub' }, '+' + (vids.length - 2) + ' more in the table') : null) : null,
    hasPhoto(m0) ? h('div', { class: 'gcredit' }, creditLine(m0)) : null,
    (window.HX && window.HX.compareBtn) ? window.HX.compareBtn(best) : null));
}
function renderGallery(f) {
  const root = $('#gallery-grid'), pg = $('#gallery-pager'); if (!root) return;
  const nP = f.filter(hasPhoto).length, nV = f.filter(hasVideo).length;
  $('#f-gallery').textContent = nf0.format(nP) + ' of ' + nf0.format(f.length) + ' versions in view have a photo and ' + nf0.format(nV) + ' have a demo video link. Versions of the same model share a photo, so there are fewer distinct pictures than versions.';
  $('#gal-all').setAttribute('aria-pressed', S.galNo ? 'true' : 'false');
  const list = S.galNo ? f : f.filter(m => hasPhoto(m) || hasVideo(m));
  const groups = groupMedia(list).sort((a, b) => (hasPhoto(b[0]) ? 1 : 0) - (hasPhoto(a[0]) ? 1 : 0) || a[0].producer.localeCompare(b[0].producer) || a[0].label.localeCompare(b[0].label));
  root.replaceChildren(); pg.replaceChildren();
  if (!groups.length) { root.append(empty('No version in the current filters has a photo or a demo video.')); return; }
  groups.slice(0, S.galN).forEach(g => root.append(galleryCard(g)));
  const shown = Math.min(S.galN, groups.length);
  add(pg, [h('span', null, 'Showing ' + nf0.format(shown) + ' of ' + nf0.format(groups.length) + (S.galNo ? ' models and versions' : ' entries with a photo or video')),
    groups.length > shown ? h('button', { class: 'btn', type: 'button', onclick: () => { S.galN += 24; renderGallery(filtered()); } }, 'Show 24 more') : null]);
}

/* ================= all-models table ================= */
const TCOLS = [
  { k: 'photo', label: 'Photo', get: m => hasPhoto(m) ? 0 : 1, r: m => thumb(m) },
  { k: 'producer', label: 'Producer', get: m => m.producer.toLowerCase(), r: m => h('span', { class: 'nm' }, m.producer) },
  { k: 'model', label: 'Version', get: m => m.label.toLowerCase(), r: m => m.label },
  { hm: 1, cls: 'cl', k: 'class', label: 'Class', get: m => CLASSES.indexOf(m.class), r: m => classTag(m.class) },
  { k: 'status', label: 'Status', get: m => STATUSES.indexOf(m.status), r: m => statusPill(m.status) },
  { k: 'year', label: 'Available from', num: 1, get: m => yOf(m), r: m => isNum(yOf(m)) ? String(yOf(m)) : dash() },
  { k: 'price', label: 'Price', num: 1, get: m => m.price_usd, r: priceCell },
  { hm: 1, k: 'payload', label: 'Payload', num: 1, get: m => m.body.payload_kg, r: m => numCell(m.body.payload_kg, ' kg') },
  { k: 'runtime', label: 'Runtime', num: 1, get: m => m.endurance.runtime_h, r: m => numCell(m.endurance.runtime_h, ' h', m.endurance.conf) },
  { hm: 1, k: 'battery', label: 'Battery', num: 1, get: m => m.battery.capacity_wh, r: m => numCell(m.battery.capacity_wh, ' Wh', m.battery.conf) },
  { cls: 'wrapc', k: 'chip', label: 'Main chip', get: m => m.compute.main_chip ? m.compute.main_chip.toLowerCase() : null, r: chipCell },
  { hm: 1, k: 'ram', label: 'RAM', num: 1, get: m => m.compute.ram_gb, r: m => numCell(m.compute.ram_gb, ' GB', m.compute.mem_conf) },
  { hm: 1, k: 'open', label: 'Dev stack', get: m => m.software.openness === 'unknown' ? null : OPEN_ORDER.indexOf(m.software.openness), r: m => m.software.openness === 'unknown' ? dash() : OPEN_LABEL[m.software.openness] },
  { hm: 1, k: 'evid', label: 'Evidence', get: m => EVID_ORDER.indexOf(m.skills.evidence), r: m => EVID_LABEL[m.skills.evidence] },
  { k: 'demo', label: 'Demo', get: m => hasVideo(m) ? 0 : 1, r: m => hasVideo(m) ? videoLink(m, false) : dash() },
];
const colCls = c => [c.num ? 'num' : '', c.cls || '', c.hm ? 'hm' : ''].filter(Boolean).join(' ');
function sortedRows(f) {
  const col = TCOLS.find(c => c.k === S.sortKey) || TCOLS[0], dir = S.sortDir;
  return f.slice().sort((a, b) => {
    const x = col.get(a), y = col.get(b), nx = x == null, ny = y == null;
    if (nx || ny) { if (nx && ny) return 0; return nx ? 1 : -1; }
    const c = x < y ? -1 : x > y ? 1 : 0;
    return c ? c * dir : (a.producer.localeCompare(b.producer) || (a.unveiled || '').localeCompare(b.unveiled || ''));
  });
}
function renderTable(f) {
  const t = $('#mtable'), rows = sortedRows(f), shown = rows.slice(0, S.rows);
  t.replaceChildren();
  const head = h('tr', null, h('th', { 'aria-label': 'Expand' }), TCOLS.map(c => {
    const on = S.sortKey === c.k;
    const th = h('th', { class: colCls(c), 'aria-sort': on ? (S.sortDir > 0 ? 'ascending' : 'descending') : 'none' },
      h('button', { type: 'button', onclick: () => { if (S.sortKey === c.k) S.sortDir = -S.sortDir; else { S.sortKey = c.k; S.sortDir = 1; } renderTable(filtered()); } }, c.label, on ? (S.sortDir > 0 ? '↑' : '↓') : ''));
    return th;
  }));
  const tb = h('tbody');
  if (!rows.length) tb.append(h('tr', null, h('td', { colspan: TCOLS.length + 1 }, empty('No versions match the current filters. Use Reset to clear them.'))));
  shown.forEach(m => {
    const tr = h('tr', { class: 'm' });
    tr.append(h('td', null, expandBtn(m, tr, TCOLS.length + 1)));
    TCOLS.forEach(c => tr.append(h('td', { class: colCls(c) }, c.r(m))));
    tr.addEventListener('click', ev => { if (ev.target.closest('a')) return; toggleRow(tr, m, TCOLS.length + 1); });
    tb.append(tr);
    if (S.open.has(m.id)) tr.after(h('tr', { class: 'd' }, h('td', { colspan: TCOLS.length + 1 }, detail(m))));
  });
  t.append(h('thead', null, head), tb);
  const pg = $('#pager'); pg.replaceChildren();
  if (rows.length > S.rows) {
    add(pg, [h('span', null, 'Showing ' + nf0.format(shown.length) + ' of ' + nf0.format(rows.length)),
      h('button', { class: 'btn', type: 'button', onclick: () => { S.rows += 25; renderTable(filtered()); } }, 'Show 25 more'),
      h('button', { class: 'btn', type: 'button', onclick: () => { S.rows = rows.length; renderTable(filtered()); } }, 'Show all')]);
  } else if (rows.length) pg.append(h('span', null, 'Showing all ' + nf0.format(rows.length)));
}
function copyCsv() {
  const f = sortedRows(filtered()), q = v => v == null ? '' : '"' + String(v).replace(/"/g, '""') + '"';
  const cols = [['producer', m => m.producer], ['version', m => m.label], ['class', m => m.class], ['status', m => m.status], ['price_usd', m => m.price_usd], ['price_basis', m => m.price.basis], ['price_confidence', m => m.price.conf],
    ['height_cm', m => m.body.height_cm], ['weight_kg', m => m.body.weight_kg], ['payload_kg', m => m.body.payload_kg], ['dof', m => m.body.dof_total], ['runtime_h', m => m.endurance.runtime_h], ['battery_wh', m => m.battery.capacity_wh],
    ['main_chip', m => m.compute.main_chip], ['ai_tops', m => m.compute.ai_tops], ['ram_gb', m => m.compute.ram_gb], ['storage_gb', m => m.compute.storage_gb], ['openness', m => m.software.openness], ['autonomy', m => m.skills.autonomy],
    ['evidence', m => m.skills.evidence], ['unveiled', m => m.unveiled], ['first_available', m => m.first_available], ['photo_credit', m => m.media && m.media.c ? m.media.c.a + ' / ' + m.media.c.l : null], ['demo_video', m => hasVideo(m) ? ytUrl(m.media.v.id) : null], ['first_source', m => m.sources[0] && m.sources[0].url]];
  const csv = [cols.map(c => q(c[0])).join(',')].concat(f.map(m => cols.map(c => q(c[1](m))).join(','))).join('\n');
  const msg = $('#copy-msg');
  try { navigator.clipboard.writeText(csv).then(() => { msg.textContent = 'Copied ' + nf0.format(f.length) + ' rows.'; }, () => { msg.textContent = 'Copying is blocked here. Select the table text instead.'; }); }
  catch (e) { msg.textContent = 'Copying is blocked here. Select the table text instead.'; }
  setTimeout(() => { msg.textContent = ''; }, 5000);
}

/* ================= market and coverage (not scoped by the filters) ================= */
const BASIS_RAMP = { official: 'var(--o1)', reported: 'var(--o2)', estimated: 'var(--o3)' };
function srcLink(s) { return s && s[0] ? link(s[0].url, trunc(s[0].label || 'Source', 40)) : null; }
const BASIS_RANK = { official: 0, reported: 1, estimated: 2 };
const clip = (t, n) => t ? h('span', { title: String(t).length > n ? String(t) : null }, trunc(String(t), n)) : null;
const cap1 = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : '—';
function shipRows(year) {
  const raw = ((D.market && D.market.shipments_by_producer) || []).filter(x => x.year === year && x.producer && isNum(x.units));
  const isAgg = x => /,|\bothers?\b/i.test(x.producer);
  const groups = new Map();
  raw.filter(x => !isAgg(x)).forEach(x => { const k = normKey(x.producer); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); });
  const rows = [];
  groups.forEach(list => {
    list.sort((a, b) => (BASIS_RANK[a.basis] == null ? 3 : BASIS_RANK[a.basis]) - (BASIS_RANK[b.basis] == null ? 3 : BASIS_RANK[b.basis]) || b.units - a.units);
    rows.push(Object.assign({}, list[0], { alts: list.slice(1) }));
  });
  rows.sort((a, b) => b.units - a.units);
  return { rows, agg: raw.filter(isAgg) };
}
function renderShipments() {
  const all = ((D.market && D.market.shipments_by_producer) || []).filter(x => isNum(x.units) && isNum(x.year) && x.producer);
  const years = Array.from(new Set(all.map(x => x.year))).sort((a, b) => b - a), sel = $('#ship-year');
  if (!years.length) { $('#ship').replaceChildren(empty('No shipment figures were found.')); sel.parentElement.hidden = true; return { year: null, rows: [] }; }
  const asOf = Number(String((D.meta && D.meta.as_of) || '').slice(0, 4)) || new Date().getFullYear();
  if (S.shipYear == null || years.indexOf(S.shipYear) < 0) {
    const ok = y => shipRows(y).rows.length >= 3;
    S.shipYear = years.find(y => y < asOf && ok(y)) || years.find(ok) || years[0];
  }
  sel.replaceChildren(); years.forEach(y => sel.append(h('option', { value: y }, String(y) + (y >= asOf ? ' (in progress)' : '')))); sel.value = String(S.shipYear);
  const { rows, agg } = shipRows(S.shipYear);
  hbars($('#ship'), rows.map(x => ({ label: shortName(x.producer), value: x.units, color: BASIS_RAMP[x.basis] || 'var(--o4)',
    tip: [h('div', { class: 'tip-h' }, x.producer), tipRow(S.shipYear + ' units', fmtN(x.units)), tipRow('Source type', cap1(x.basis))].concat(x.alts.map(a => tipRow('Other figure (' + (a.basis || 'unlabeled') + ')', fmtN(a.units)))) })),
    { label: 'Humanoids shipped in ' + S.shipYear + ', one bar per maker', valueName: 'Units', labelW: 130, empty: 'No per-maker figures for this year.' });
  setLegend('#lg-ship', ['official', 'reported', 'estimated'].filter(k => rows.some(r => r.basis === k)).map(k => legendItem('bar', BASIS_RAMP[k], cap1(k))));
  const tr = rows.flatMap(r => [Object.assign({}, r, { role: 'Charted (firmest figure)' })].concat(r.alts.map(a => Object.assign({}, a, { role: 'Other figure, same maker' })))).concat(agg.map(a => Object.assign({}, a, { role: 'Group figure, not charted' })));
  putTable('#tv-ship', [{ label: 'Producer', k: 'producer' }, { label: 'Units', num: true, r: x => fmtN(x.units) }, { label: 'Basis', r: x => cap1(x.basis) }, { label: 'Role', k: 'role' }, { label: 'Source', r: x => srcLink(x.source) }], tr);
  return { year: S.shipYear, rows, asOf };
}
function renderMarket() {
  const ship = renderShipments();
  const val = D.producers.filter(p => isNum(p.valuation_usd) && p.valuation_usd > 0).sort((a, b) => b.valuation_usd - a.valuation_usd);
  hbars($('#valuation'), val.slice(0, 20).map(p => ({ label: shortName(p.name), value: p.valuation_usd, strong: !!p.focus, tip: [h('div', { class: 'tip-h' }, p.name), tipRow('Valuation', fmtUSDk(p.valuation_usd)), p.funding_note ? h('div', { class: 'tip-n' }, trunc(p.funding_note, 160)) : null] })), { fmt: fmtUSDk, label: 'Latest reported valuation by producer', valueName: 'Valuation', labelW: 150, empty: 'No valuations were found.' });
  putTable('#tv-val', [{ label: 'Producer', k: 'name' }, { label: 'Valuation', num: true, r: p => fmtUSDk(p.valuation_usd) }, { label: 'Note', cls: 'wrapc', r: p => p.funding_note }], val);
  const fin = D.producers.filter(p => p.listing || isNum(p.valuation_usd) || isNum(p.funding_usd_total) || p.humanoid_units_shipped || p.capacity_plan).sort((a, b) => (b.valuation_usd || 0) - (a.valuation_usd || 0) || a.name.localeCompare(b.name));
  $('#finance').replaceChildren(simpleTable([
    { label: 'Producer', r: p => h('span', null, h('span', { class: 'nm' }, p.name), h('span', { class: 'sm' }, join([p.country, p.hq_city]))) },
    { label: 'Listing', cls: 'wrapc', r: p => clip(p.listing, 200) },
    { label: 'Valuation', num: true, r: p => isNum(p.valuation_usd) ? fmtUSDk(p.valuation_usd) : null },
    { label: 'Funding', cls: 'wrapc', r: p => clip((isNum(p.funding_usd_total) ? fmtUSDk(p.funding_usd_total) + ' raised. ' : '') + (p.funding_note || ''), 260) },
    { label: 'Shipped so far', cls: 'wrapc', r: p => clip(p.humanoid_units_shipped, 260) },
    { label: 'Production plans', cls: 'wrapc', r: p => clip(p.capacity_plan, 260) }], fin));
  const mk = (D.market && D.market.market) || [], fc = (D.market && D.market.forecasts) || [], pb = (D.market && D.market.price_benchmarks) || [];
  $('#mkt').replaceChildren(simpleTable([{ label: 'Measure', cls: 'wrapc', r: x => x.metric }, { label: 'Value', cls: 'wrapc', r: x => x.value }, { label: 'Year', num: true, r: x => x.year }, { label: 'By', cls: 'wrapc', r: x => x.by }, { label: 'Source', r: x => srcLink(x.source) }], mk));
  $('#fcst').replaceChildren(simpleTable([{ label: 'Forecast or benchmark', cls: 'wrapc', r: x => x.metric || x.item }, { label: 'Value', cls: 'wrapc', r: x => x.value }, { label: 'Year', num: true, r: x => x.year }, { label: 'By', cls: 'wrapc', r: x => x.by }, { label: 'Source', r: x => srcLink(x.source) }], fc.concat(pb)));
  const sy = ship.year, srows = ship.rows, stot = d3.sum(srows, x => x.units), inProg = sy != null && sy >= (ship.asOf || 0);
  $('#f-market').textContent = (sy == null ? '' : (inProg ? 'For ' + sy + ', which is still in progress, ' + nf0.format(srows.length) + ' makers have figures totaling about ' + nf0.format(stot) + ' humanoids, mostly estimates or forecasts. '
    : 'In ' + sy + ', ' + nf0.format(srows.length) + ' makers have a published or estimated figure, about ' + nf0.format(stot) + ' humanoids between them. ')) +
    'Each maker is counted once at its firmest figure. Shipment, valuation and funding figures are per producer, so the filters above do not apply to them, and many shipment numbers are order books or company statements rather than audited deliveries.';
  autoLimit();
}
function renderCoverage() {
  const M = D.models, fields = [['Price', m => m.price.conf], ['Runtime', m => m.endurance.conf], ['Battery', m => m.battery.conf], ['Main chip', m => m.compute.conf], ['Memory', m => m.compute.mem_conf], ['Software', m => m.software.conf], ['Skills', m => m.skills.conf]];
  const rows = fields.map(([label, fn]) => ({ label, n: M.length, counts: countBy(M, m => fn(m) || 'undisclosed', CONF_ORDER) }));
  const color = { official: RAMP[0], reported: RAMP[1], inferred: RAMP[2], estimated: RAMP[3], undisclosed: RAMP[4] };
  stackedBars($('#disclosure'), rows, CONF_ORDER, color, CONF_LABEL, 'Share of versions by how well each field is sourced');
  setLegend('#lg-disc', CONF_ORDER.map(k => legendItem('bar', color[k], CONF_LABEL[k] + ' (' + CONF_HELP[k] + ')')));
  putTable('#tv-disc', [{ label: 'Field', k: 'label' }].concat(CONF_ORDER.map(k => ({ label: CONF_LABEL[k], num: true, r: r => r.counts[k] }))), rows);
  const ps = D.producers.filter(p => p.n_models > 0).sort((a, b) => b.n_models - a.n_models || a.name.localeCompare(b.name));
  const nohum = D.producers.filter(p => !(p.n_models > 0)).sort((a, b) => a.name.localeCompare(b.name));
  $('#nohum-card').hidden = !nohum.length;
  $('#nohumanoid').replaceChildren(simpleTable([
    { label: 'Maker', r: p => h('span', null, h('span', { class: 'nm' }, p.name), h('span', { class: 'sm' }, p.country || '')) },
    { label: 'Listing', cls: 'wrapc', r: p => clip(p.listing, 120) },
    { label: 'What was found', cls: 'wrapc', r: p => clip(join([p.humanoid_units_shipped, p.red_flags], ' '), 300) },
    { label: 'Stated plans', cls: 'wrapc', r: p => clip(p.capacity_plan && !/^none\.?$/i.test(p.capacity_plan) ? p.capacity_plan : null, 260) }], nohum));
  $('#producers').replaceChildren(simpleTable([
    { label: 'Producer', r: p => h('span', { class: 'nm' }, p.name) }, { label: 'Country', k: 'country' }, { label: 'Versions', num: true, r: p => p.n_models }, { label: 'Shipping', num: true, r: p => p.n_shipping },
    { label: 'Classes', cls: 'wrapc', r: p => (p.classes || []).map(c => CLASS_LABEL[c]).join(', ') }, { label: 'Cheapest priced', num: true, r: p => isNum(p.price_min) ? fmtUSDk(p.price_min) : null },
    { label: 'Listing', cls: 'wrapc', r: p => p.listing }], ps));
  /* makers found by the census that no researcher profiled in detail */
  const keys = D.producers.map(p => normKey(p.name));
  const profiled = name => { const a = normKey(name); return !!a && keys.some(b => a === b || (a.length >= 4 && b.indexOf(a) === 0) || (b.length >= 4 && a.indexOf(b) === 0)); };
  const censusAll = (D.market && D.market.census) || [], rank = { high: 0, medium: 1, low: 2 }, rk = v => rank[v] == null ? 3 : rank[v];
  const open = censusAll.filter(c => !c.in_assigned_lists && !profiled(c.name)).sort((a, b) => rk(a.importance) - rk(b.importance) || a.name.localeCompare(b.name));
  const isTop = c => c.importance === 'high' || c.importance === 'medium';
  const top = open.filter(isTop), tail = open.filter(c => !isTop(c));
  const seen = new Set(censusAll.map(c => normKey(c.name)));
  const extra = (D.mentions || []).filter(x => { const k = normKey(x.name); if (!k || seen.has(k) || profiled(x.name)) return false; seen.add(k); return true; });
  const longTail = tail.map(c => ({ name: c.name, country: c.country, tip: join([c.country, CEN_STATUS[c.status], (c.known_models || []).join(', '), cleanWhy(c.why_it_matters)], ' — ') }))
    .concat(extra.map(x => ({ name: x.name, country: x.country, tip: join([x.country, x.why], ' — ') })));
  $('#f-coverage').textContent = nf0.format(ps.length) + ' producers and ' + nf0.format(D.models.length) + ' versions are profiled in detail' + (nohum.length ? ', and ' + nf0.format(nohum.length) + ' well-known names were checked and have nothing to buy' : '') + '. A separate census of industry lists, analyst reports and trade-show rosters found ' + nf0.format(censusAll.length) + ' makers, and the researchers came across more names while profiling. Beyond the producers profiled here, ' + nf0.format(top.length + longTail.length) + ' names turned up: ' +
    nf0.format(top.length) + ' notable ones are not profiled in detail and are listed below, and ' + nf0.format(longTail.length) + ' more are early-stage, research-only, component or software firms. The gray bars above show the biggest data gaps: chips, memory and runtime.';
  $('#missing-sub').textContent = 'Ranked by importance: shipping products, notable funding or major-OEM backing. Hover or tap a name in the long tail for its note.';
  const box = $('#missing'); box.replaceChildren();
  if (top.length) box.append(h('div', { class: 'scroll', id: 'missing-top', 'data-limit': '10' }, simpleTable([
    { label: 'Maker', r: c => h('span', null, h('span', { class: 'nm' }, c.name), h('span', { class: 'sm' }, c.country && c.country !== 'unknown' ? c.country : '')) },
    { label: 'Status', r: c => CEN_STATUS[c.status] || c.status },
    { label: 'Known versions', cls: 'wrapc', r: c => (c.known_models || []).length ? trunc(c.known_models.join(', '), 110) : null },
    { label: 'Why it matters', cls: 'wrapc', r: c => trunc(cleanWhy(c.why_it_matters), 240) },
    { label: 'Funding', cls: 'wrapc', r: c => c.funding_note ? trunc(c.funding_note, 120) : null }], top)));
  if (longTail.length) box.append(h('details', { class: 'tv' }, h('summary', null, 'Long tail: ' + nf0.format(longTail.length) + ' more makers'),
    h('div', { class: 'tags', style: 'margin-top:10px' }, longTail.map(x => h('span', { class: 'tag', title: x.tip }, x.name + (x.country && x.country !== 'unknown' ? ' (' + x.country + ')' : ''))))));
  if (!top.length && !longTail.length) box.append(h('p', { class: 'note' }, 'The census found no maker beyond the ones profiled above.'));
  autoLimit();
}

/* ================= boot ================= */
function prep() {
  D.pk = new Map(D.producers.map(p => [p.key, p]));
  D.all = D.models; D.byId = new Map(D.all.map(m => [m.id, m]));
  D.models = D.all.filter(m => !m.config); D.configs = D.all.filter(m => m.config);
  const yearOf = v => { const t = v == null ? null : /^(\d{4})/.exec(String(v)); return t ? +t[1] : null; };
  D.all.forEach(m => { m.yFA = yearOf(m.first_available); m.yUV = isNum(m.year) ? m.year : yearOf(m.unveiled); m.media = (D.media && D.media[m.id]) || null; });
  D.all.forEach(m => { if (m.config_of) { const b = D.byId.get(m.config_of); if (b) { if (!isNum(m.yFA) && isNum(b.yFA)) m.yFA = b.yFA; if (!isNum(m.yUV) && isNum(b.yUV)) m.yUV = b.yUV; if (!m.media && b.media) m.media = b.media; } } });
  /* the year filter builds its list of years from yearList(), once per basis */
  D.all.forEach(m => { m._s = (m.producer + ' ' + m.label + ' ' + (m.country || '') + ' ' + m.class).toLowerCase(); m.prod = D.pk.get(m.producer_key) || null; });
}
/* sources cell: first three links, then a count; the full list sits in the title */
const srcCell = s => {
  const a = (Array.isArray(s) ? s : s ? [s] : []).filter(x => x && x.url);
  if (!a.length) return null;
  return h('span', { title: a.length > 3 ? a.map(x => x.label || x.url).join('\n') : null }, a.slice(0, 3).map((x, i) => [i ? ', ' : '', link(x.url, trunc(x.label || x.url, 34))]), a.length > 3 ? ' and ' + (a.length - 3) + ' more' : '');
};
function renderBattery() {
  const L = (D.compute && D.compute.battery_landscape) || [], el = $('#battery'); if (!el) return;
  $('#battery-card').hidden = !L.length;
  el.replaceChildren(L.length ? simpleTable([
    { label: 'Topic or robot', cls: 'nw1', r: x => h('span', { class: 'nm' }, x.item) },
    { label: 'What the sources say', cls: 'wrapc wide', r: x => x.detail },
    { label: 'Sources', cls: 'wrapc', r: x => srcCell(x.sources) }], L) : '');
}
function renderBom() {
  const L = (D.compute && D.compute.bom_and_cost) || [], el = $('#bom'); if (!el) return;
  $('#bom-card').hidden = !L.length;
  el.replaceChildren(L.length ? simpleTable([
    { label: 'Item', cls: 'nw1', r: x => h('span', { class: 'nm' }, x.item) },
    { label: 'Figure or finding', cls: 'wrapc wide', r: x => x.value },
    { label: 'Source', cls: 'wrapc', r: x => srcCell(x.source) }], L) : '');
}
function renderMemDetail() {
  const L = (D.compute && D.compute.memory_supply_detail) || [], el = $('#memdetail'); if (!el) return;
  $('#memdetail-wrap').hidden = !L.length;
  el.replaceChildren(L.length ? simpleTable([
    { label: 'When and what', cls: 'nw1', r: x => h('span', { class: 'nm' }, x.item) },
    { label: 'Detail', cls: 'wrapc wide', r: x => x.detail },
    { label: 'Source', cls: 'wrapc', r: x => srcCell(x.source) }], L) : '');
}
function renderGaps() {
  const L = (D.meta && D.meta.gaps) || []; const ul = $('#gaps'); ul.replaceChildren();
  L.forEach(t => ul.append(h('li', null, t)));
  $('#gaps-card').hidden = !L.length;
}
function renderTakeaways() {
  const L = (D.meta && D.meta.takeaways) || []; const ol = $('#take'); ol.replaceChildren();
  L.forEach(t => ol.append(h('li', null, h('b', null, t[0] + ' '), t[1])));
  if (!L.length) $('#takeaways').hidden = true;
}
function init() {
  prep();
  persist('filters', () => ({ classes: Array.from(S.classes), statuses: Array.from(S.statuses), q: S.q, cfg: S.cfg, yb: S.yb, yAll: S.yAll, ySel: Array.from(S.ySel), yUnk: S.yUnk }), v => {
    if (!v) return;
    if (Array.isArray(v.classes)) S.classes = new Set(v.classes.filter(c => CLASSES.indexOf(c) >= 0));
    if (Array.isArray(v.statuses)) S.statuses = new Set(v.statuses.filter(c => STATUSES.indexOf(c) >= 0));
    if (typeof v.q === 'string') S.q = v.q;
    S.cfg = !!v.cfg; if (v.yb === 'fa' || v.yb === 'uv') S.yb = v.yb;
    setYearSel(new Set((v.ySel || []).filter(isNum)), !!v.yUnk);
    const yc = TCOLS.find(x => x.k === 'year'); if (yc) yc.label = S.yb === 'uv' ? 'Unveiled' : 'Available from';
  });
  tipEl = h('div', { class: 'tip', role: 'tooltip', hidden: true }); document.body.append(tipEl);
  document.addEventListener('scroll', hideTip, { passive: true });
  renderHeader(); renderTakeaways(); renderGaps(); renderBattery(); renderBom(); renderMemDetail(); renderFour();
  window.HX = { ready: true, D, S, $, h, add, SVGNS, isNum, nf0, nf1, nf2, fmtN, fmtUSD, fmtUSDk, trunc, shortName, normKey, plural, join, link, safeUrl, empty, dash, debounce,
    CLASSES, CLASS_LABEL, CLASS_VAR, STATUSES, STATUS_LABEL, OBTAINABLE, METRICS, buyPrice, mval, yOf, YB, BASIS_LABEL, CONF_LABEL,
    showTip, hideTip, tipRow, tipHead, svgIn, rw, logTicks, linTicks, nearest, hbars, simpleTable, putTable, legendItem, setLegend, classLegend, markLegend,
    statusPill, classTag, silhouette, playIcon, videoLink, hasPhoto, hasVideo, ytUrl, thumb, creditLine, confBadge, withBadge, priceText, priceCell, numCell, srcCell, srcLink,
    filtered, matches, pool, renderAll, hooks: HOOKS, persist, save };
  document.dispatchEvent(new CustomEvent('hx:ready'));
  buildFilters(); buildSelects(); renderMarket(); renderCoverage(); renderAll();
  S.lastW = document.documentElement.clientWidth;
  window.addEventListener('resize', debounce(() => {
    const w = document.documentElement.clientWidth; if (Math.abs(w - S.lastW) < 8) return; S.lastW = w;
    renderAll(); renderMarket(); renderCoverage();
    HOOKS.resize.forEach(fn => { try { fn(); } catch (e) { if (window.console) console.error(e); } });
  }, 180));
}
function load() {
  const names = ['models', 'producers', 'market', 'compute', 'mentions', 'meta', 'media', 'finance', 'geo'], optional = { media: 1, finance: 1, geo: 1 };
  return Promise.all(names.map(n => fetch('/interactive/humanoid-robot-platforms/data/' + n + '.json').then(r => { if (!r.ok) { if (optional[n]) return {}; throw new Error(n + ' ' + r.status); } return r.json(); }).catch(e => { if (optional[n]) return {}; throw e; })))
    .then(a => { D = { models: a[0], producers: a[1], market: a[2], compute: a[3], mentions: a[4], meta: a[5], media: a[6], finance: a[7], geo: a[8] }; init(); })
    .catch(e => { $('#lede').textContent = 'The data could not be loaded (' + e.message + '). Reload the page to try again.'; });
}
let booted = false;
function boot(saved) { if (booted) return; booted = true; SAVED = saved && typeof saved === 'object' ? saved : {}; load(); }
{
  const hot = window.claude && window.claude.hot;
  if (hot && typeof hot.ready === 'function') { hot.ready(boot); setTimeout(() => boot({}), 2500); } else boot((hot && hot.data) || {});
}
})();
