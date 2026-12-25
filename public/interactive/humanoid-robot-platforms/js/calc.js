/* Payback calculator: would one humanoid pay for itself? Every number is an assumption the reader can change.
   Cost per human-equivalent hour is discounted: (price + setup + upkeep + energy + oversight - resale) / (output hours), set against the loaded wage. */
(function () {
'use strict';
function start() {
  const X = window.HX, D = X.D, h = X.h, add = X.add, $ = X.$, isNum = X.isNum, nf0 = X.nf0, nf1 = X.nf1;
  const fmtUSDk = X.fmtUSDk, trunc = X.trunc;
  const root = $('#calc-root'); if (!root) return;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('calc: ' + name, e); } };
  const BM = ((D.finance && D.finance.v) ? D.finance.benchmarks : null) || {};
  const usd = v => !isNum(v) ? '—' : '$' + (Math.abs(v) >= 100 ? nf0.format(v) : nf1.format(v));
  const usd2 = v => !isNum(v) ? '—' : '$' + v.toFixed(2);
  const usdS = v => !isNum(v) ? '—' : (v < 0 ? '−' : '') + fmtUSDk(Math.abs(v));
  const pct0 = v => Math.round(v) + '%';

  /* ---------- data: wages, electricity, robots ---------- */
  const MULT = 1.3; /* assumed employer on-cost multiplier where no sourced one exists */
  const roleLabel = r => /warehouse|logistic|material|stock/i.test(r) ? 'Warehouse and logistics' : /factory|assembl|production|manufactur/i.test(r) ? 'Factory and assembly' : trunc(r, 30);
  const wages = (BM.wages || []).filter(w => isNum(w.hourly_wage_usd) && w.hourly_wage_usd > 0).map(w => {
    const sourced = isNum(w.loaded_hourly_usd);
    return { country: w.country, role: roleLabel(String(w.role || '').replace(/\s*\(.*$/, '')), loaded: sourced ? w.loaded_hourly_usd : Math.round(w.hourly_wage_usd * MULT * 100) / 100, sourced, raw: w };
  });
  const elec = new Map((BM.electricity || []).filter(e => isNum(e.usd_per_kwh)).map(e => [e.country, e.usd_per_kwh]));
  const robots = D.models.filter(m => X.OBTAINABLE.has(m.status) && isNum(X.buyPrice(m)) && X.buyPrice(m) > 0)
    .sort((a, b) => X.CLASSES.indexOf(a.class) - X.CLASSES.indexOf(b.class) || X.buyPrice(b) - X.buyPrice(a));
  const robotById = new Map(robots.map(m => [m.id, m]));
  const wi0 = Math.max(0, wages.findIndex(w => w.country === 'United States' && /warehouse/.test(w.role)));

  /* ---------- state ---------- */
  const DEF = { robot: 'digit', price: 200000, deploy: 20000, maintPct: 18, life: 5, resid: 0, disc: 8, wageSel: wages.length ? String(wi0) : 'custom', wage: wages.length ? wages[wi0].loaded : 28.16, wageGrowth: 3, hoursWk: 40, uptime: 80, prod: 50, oversight: 10, kwhPerH: 0.4, kwhPrice: wages.length && elec.has(wages[wi0].country) ? elec.get(wages[wi0].country) : 0.15, scen: 'today' };
  const SCEN = {
    today: { label: 'Pilot today', set: { prod: 50, uptime: 80, hoursWk: 40, maintPct: 18, oversight: 10, life: 5, disc: 8, resid: 0, wageGrowth: 3 },
      note: 'One shift a week of 40 hours. Half a person’s output: UBTech says its robots reach 30 to 50% of a human worker on selected tasks, and a logistics consultancy measured Digit at about 65% of human speed in one pilot. Uptime of 80% matches a charge of 4 to 5 hours followed by about an hour on the dock. Upkeep is the 18% a year Agility charges owners for software and maintenance.' },
    vendor: { label: 'Vendor case', set: { prod: 80, uptime: 83, hoursWk: 80, maintPct: 7.5, oversight: 5, life: 5, disc: 8, resid: 0, wageGrowth: 3 },
      note: 'Two shifts, 80 hours a week. Productivity of 80% is UBTech’s target for 2027. Uptime of 83% is 20 hours in every 24, the design goal for Digit v5, which has not shipped. Upkeep is 7.5% a year, which is Agility’s own cost of delivering software and maintenance. These are makers’ goals, not measured results.' },
    published: { label: 'Published example', set: { robot: 'custom', price: 200000, deploy: 20000, maintPct: 18, prod: 35, uptime: 100, hoursWk: 40, oversight: 0, life: 5, disc: 0, resid: 0, wageGrowth: 0, wageSel: 'custom', wage: 30.5, kwhPerH: 0 },
      note: 'Reproduces a published model (NextMSC): a $200,000 owned robot with $20,000 setup and $36,000 a year of upkeep, 40 hours a week at 35% of a person’s productivity, against $30.50 an hour of labor. It gets $109.89 per human-equivalent hour, and so should this calculator with these settings.' },
  };
  let C = Object.assign({}, DEF, SCEN.today.set), T = {};
  X.persist('calc', () => ({ C, T }), v => { if (v && v.C) { Object.keys(DEF).forEach(k => { if (v.C[k] !== undefined && typeof v.C[k] === typeof DEF[k]) C[k] = v.C[k]; }); T = v.T || {}; } });

  /* ---------- the model ---------- */
  function calc(c) {
    const L = Math.max(1, Math.round(c.life)), d = c.disc / 100, g = c.wageGrowth / 100, df = t => 1 / Math.pow(1 + d, t);
    let A = 0, W = 0;
    for (let t = 1; t <= L; t++) { A += df(t); W += c.wage * Math.pow(1 + g, t - 1) * df(t); }
    const H = c.hoursWk * 52 * c.uptime / 100, e = c.kwhPerH * c.kwhPrice, ov = c.oversight / 100, p = c.prod / 100;
    const residPV = c.price * c.resid / 100 * df(L), maintPV = c.price * c.maintPct / 100 * A, energyPV = H * e * A, overPV = H * ov * W;
    const setupPV = c.price + c.deploy - residPV, fixedPV = setupPV + maintPV, costPV = fixedPV + energyPV + overPV;
    const K = H * W, benefitPV = p * K, Epv = H * p * A;
    const r = { L, A, W, H, e, costPV, benefitPV, K, npv: benefitPV - costPV, setupPV, maintPV, energyPV, overPV, Epv };
    r.lcohR = Epv > 0 ? costPV / Epv : null; r.lcohH = A > 0 ? W / A : null; r.ratio = benefitPV > 0 ? costPV / benefitPV : null;
    r.pStar = K > 0 ? 100 * costPV / K : null;
    const den = W * (p - ov) - e * A; r.hStar = den > 0 && c.uptime > 0 ? fixedPV / den / (52 * c.uptime / 100) : null;
    const k1 = 1 + c.maintPct / 100 * A - c.resid / 100 * df(L), pr = k1 > 0 ? (benefitPV - c.deploy - energyPV - overPV) / k1 : null; r.priceStar = pr != null && pr > 0 ? pr : null;
    r.monthly = A > 0 ? costPV / A / 12 : null;
    /* month by month, undiscounted, for the chart and the simple payback */
    let robot = c.price + c.deploy, human = 0, cum = -(c.price + c.deploy), pay = null; const ser = [{ m: 0, robot, human }];
    for (let m = 1; m <= L * 12; m++) {
      const wt = c.wage * Math.pow(1 + g, Math.ceil(m / 12) - 1), ben = p * H * wt / 12, opex = (c.price * c.maintPct / 100 + H * e + H * ov * wt) / 12;
      robot += opex; human += ben; const prev = cum; cum += ben - opex;
      if (pay == null && cum >= 0 && ben - opex > 0) pay = m - 1 + (-prev) / (ben - opex);
      ser.push({ m, robot, human });
    }
    r.pay = pay; r.ser = ser; return r;
  }

  /* ---------- small UI helpers ---------- */
  const CF = { reported: ['R', 'Reported by the press, not read from a filing'], 'single-source': ['1', 'Only one outlet was found'], estimated: ['E', 'Estimated by the researcher'], claim: ['C', 'A company claim, not independently confirmed'] };
  const cfb = c => { const d = CF[c]; return d ? h('span', { class: 'cf cf-' + (c === 'estimated' ? 'estimated' : 'reported'), title: d[1] }, d[0]) : null; };
  const srcLink = s => s && s.url ? X.link(s.url, trunc(s.label || 'Source', 60)) : null;
  const inputs = {}; /* key -> {num, rng} */
  let queued = false;
  const refresh = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; safe('results', results); X.save(); }); };
  function fld(label, key, o) {
    const id = 'c-' + key, num = h('input', { type: 'number', id, min: o.min, max: o.max, step: o.step || 1, value: C[key], inputmode: 'decimal' });
    const rng = o.slider ? h('input', { type: 'range', min: o.min, max: o.max, step: o.step || 1, value: C[key], 'aria-label': label + ', slider' }) : null;
    const set = v => { if (!isFinite(v)) return; C[key] = Math.min(o.hi != null ? o.hi : Infinity, Math.max(o.lo != null ? o.lo : -Infinity, v)); T[key] = true; if (o.afterSet) o.afterSet(); if (rng) rng.value = C[key]; refresh(); };
    num.addEventListener('input', () => { if (num.value !== '') set(parseFloat(num.value)); });
    if (rng) rng.addEventListener('input', () => { num.value = rng.value; set(parseFloat(rng.value)); });
    inputs[key] = { num, rng };
    return h('div', { class: 'fld' }, h('label', { for: id }, label), h('div', { class: 'frow' }, rng, h('span', { class: 'nw' }, o.pre ? h('i', null, o.pre) : null, num, o.unit ? h('i', null, o.unit) : null)), o.hint ? h('p', { class: 'hint' }, o.hint) : null);
  }
  const push = () => { Object.keys(inputs).forEach(k => { inputs[k].num.value = C[k]; if (inputs[k].rng) inputs[k].rng.value = C[k]; }); if (robotSel) robotSel.value = C.robot; if (wageSel) wageSel.value = C.wageSel; paintScen(); factsLine(); wageNote(); };

  /* ---------- controls ---------- */
  const autoDeploy = () => { if (!T.deploy) C.deploy = Math.max(1000, Math.round(C.price * 0.1 / 500) * 500); };
  const robotSel = h('select', { id: 'c-robot', onchange: e => {
    C.robot = e.target.value;
    if (C.robot === 'digit') { C.price = 200000; if (!T.kwhPerH) C.kwhPerH = 0.4; T.price = false; }
    else if (robotById.has(C.robot)) { const m = robotById.get(C.robot); C.price = X.buyPrice(m); T.price = false; if (!T.kwhPerH) { const wh = m.battery && m.battery.capacity_wh, rt = m.endurance && m.endurance.runtime_h; C.kwhPerH = isNum(wh) && isNum(rt) && rt > 0 ? Math.round(wh / 1000 / rt * 100) / 100 : 0.4; } }
    autoDeploy(); push(); refresh(); } },
    h('optgroup', { label: 'Examples' }, h('option', { value: 'digit' }, 'Industrial biped at Digit’s ownership price · $200k'), h('option', { value: 'custom' }, 'Your own robot (enter a price)')),
    X.CLASSES.map(cl => { const list = robots.filter(m => m.class === cl); return list.length ? h('optgroup', { label: X.CLASS_LABEL[cl] }, list.map(m => h('option', { value: m.id }, trunc(m.producer + ' ' + m.label, 44) + ' · ' + fmtUSDk(X.buyPrice(m))))) : null; }));
  const wageSel = h('select', { id: 'c-wage', onchange: e => {
    C.wageSel = e.target.value;
    if (C.wageSel !== 'custom' && wages[+C.wageSel]) { const w = wages[+C.wageSel]; C.wage = w.loaded; T.wage = false; if (!T.kwhPrice && elec.has(w.country)) C.kwhPrice = elec.get(w.country); }
    push(); refresh(); } },
    wages.length ? Array.from(new Set(wages.map(w => w.country))).map(co => h('optgroup', { label: co }, wages.map((w, i) => w.country === co ? h('option', { value: String(i) }, w.country + ' · ' + w.role + ' · ' + usd2(w.loaded) + '/h') : null))) : null,
    h('option', { value: 'custom' }, 'Your own wage (enter below)'));
  const facts = h('p', { class: 'hint', id: 'c-facts' }), wnote = h('p', { class: 'hint', id: 'c-wnote' });
  function factsLine() {
    const m = robotById.get(C.robot);
    facts.textContent = C.robot === 'digit' ? 'Agility’s filing prices an owned Digit at about $200,000, with a one-time deployment fee near $20,000 and $36,000 a year for software and maintenance.'
      : m ? X.join([X.STATUS_LABEL[m.status], isNum(m.endurance && m.endurance.runtime_h) ? m.endurance.runtime_h + ' hours per charge' : 'runtime not published', isNum(m.body && m.body.payload_kg) ? m.body.payload_kg + ' kg payload' : 'payload not published', 'price basis: ' + (X.BASIS_LABEL[m.price.basis] || m.price.basis)], ' · ') : 'Enter any price. The setup cost follows it unless you change that too.';
  }
  function wageNote() {
    const w = C.wageSel !== 'custom' ? wages[+C.wageSel] : null;
    wnote.textContent = w ? (w.sourced ? 'Includes employer costs (' + w.raw.loaded_multiplier + '× the wage). ' : 'Employer costs are assumed at ' + MULT + '× the wage because no sourced figure was found. ') + trunc(w.raw.basis || '', 170) : 'Use the full hourly cost to the employer: wage plus taxes, benefits and insurance.';
  }
  const scenSeg = h('div', { class: 'seg2', role: 'group', 'aria-label': 'Starting assumptions' }, Object.keys(SCEN).map(k => h('button', { type: 'button', 'data-k': k, onclick: () => applyScen(k) }, SCEN[k].label)));
  const scenNote = h('p', { class: 'note', id: 'c-scen' });
  const paintScen = () => { scenSeg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-k') === C.scen ? 'true' : 'false')); scenNote.textContent = SCEN[C.scen] ? SCEN[C.scen].note : 'You have changed the assumptions from a starting scenario.'; };
  function applyScen(k) { const s = SCEN[k]; Object.keys(s.set).forEach(f => { C[f] = s.set[f]; T[f] = true; }); C.scen = k; if (s.set.robot === 'custom') { T.deploy = true; T.kwhPerH = true; } else { T.price = false; } if (k !== 'published') { autoDeploy(); } push(); refresh(); }
  const origRefresh = refresh;

  /* ---------- layout ---------- */
  const out = h('div', { class: 'cres' }), benchBox = h('div', { class: 'cbench' });
  const inCol = h('div', { class: 'cin' },
    h('div', { class: 'cg' }, h('h4', null, '1. The robot'), h('div', { class: 'fld' }, h('label', { for: 'c-robot' }, 'Which robot'), robotSel, facts), fld('Price to buy', 'price', { min: 0, step: 500, lo: 0, pre: '$', hint: 'List or quoted price before tax and shipping.' })),
    h('div', { class: 'cg' }, h('h4', null, '2. The person it replaces'), h('div', { class: 'fld' }, h('label', { for: 'c-wage' }, 'Country and job'), wageSel), fld('Full hourly cost of the worker', 'wage', { min: 0, step: 0.5, lo: 0, pre: '$', unit: '/h', hint: 'Wage plus employer costs.' }), wnote),
    h('div', { class: 'cg' }, h('h4', null, '3. How the robot works'),
      fld('Hours scheduled per week', 'hoursWk', { min: 5, max: 168, step: 1, lo: 0, hi: 168, slider: true, unit: 'h', hint: '40 is one shift, 80 is two, 168 is every hour of the week.' }),
      fld('Share of those hours it actually works', 'uptime', { min: 20, max: 100, step: 1, lo: 0, hi: 100, slider: true, unit: '%', hint: 'Lost to charging, faults, waiting for a task and fixes.' }),
      fld('Output per hour worked, against a person', 'prod', { min: 5, max: 150, step: 1, lo: 0, hi: 300, slider: true, unit: '%', hint: '100% means it does exactly what one worker does in an hour.' }),
      fld('Years in service', 'life', { min: 1, max: 10, step: 1, lo: 1, hi: 15, slider: true, unit: 'yr', hint: 'Agility assumes 5; tax rules treat robots as 5 to 6 years.' })),
    h('details', { class: 'cmore' }, h('summary', null, 'More assumptions (8)'),
      fld('One-time setup and integration', 'deploy', { min: 0, step: 500, lo: 0, pre: '$', hint: 'Follows the price (10%) until you change it.' }),
      fld('Upkeep, software and repairs', 'maintPct', { min: 0, max: 40, step: 0.5, lo: 0, hi: 100, unit: '% of price a year', hint: 'Agility charges owners 18% for software and maintenance; its own cost is about 7.5%.' }),
      fld('Human oversight', 'oversight', { min: 0, max: 100, step: 1, lo: 0, hi: 300, unit: '% of a person’s time', hint: 'Supervisor time per robot hour: 10% is one supervisor for ten robots.' }),
      fld('Energy used', 'kwhPerH', { min: 0, step: 0.05, lo: 0, unit: 'kWh per hour', hint: 'Battery size divided by runtime where both are published.' }),
      fld('Electricity price', 'kwhPrice', { min: 0, step: 0.01, lo: 0, pre: '$', unit: '/kWh', hint: 'Follows the country chosen above until you change it.' }),
      fld('Discount rate', 'disc', { min: 0, max: 30, step: 0.5, lo: 0, hi: 60, unit: '% a year', hint: 'What money tied up in the robot could earn elsewhere.' }),
      fld('Resale value at the end', 'resid', { min: 0, max: 80, step: 1, lo: 0, hi: 100, unit: '% of price', hint: 'No humanoid resale market exists yet, so the default is zero.' }),
      fld('Yearly rise in the wage', 'wageGrowth', { min: -5, max: 15, step: 0.5, lo: -20, hi: 30, unit: '% a year' })));
  const body = h('div', { class: 'card stack calc' },
    h('div', { class: 'mx-h' }, h('div', null, h('h3', null, 'Try your own assumptions'), h('p', { class: 'sub' }, 'Choose a robot, the job it would take over and how it works. Every figure is an assumption you can change. The results show what you would have to believe for the robot to beat a person on cost.')), scenSeg),
    scenNote, h('div', { class: 'calc-grid' }, inCol, out), benchBox);
  root.replaceChildren(body);

  /* ---------- results ---------- */
  const tile = (k, v, s, cls) => h('div', { class: 'ctile' + (cls ? ' ' + cls : '') }, h('span', { class: 'ck' }, k), h('b', null, v), h('span', { class: 'cs' }, s));
  const cards = {};
  function results() {
    const r = calc(C), ok = isNum(r.ratio);
    out.replaceChildren();
    if (!ok) { out.append(h('p', { class: 'empty' }, 'Set the hours, uptime and productivity above zero to see a result.')); return; }
    const cheaper = r.ratio <= 1;
    const payTxt = r.pay == null ? 'Not within ' + r.L + ' yr' : (r.pay < 24 ? nf1.format(r.pay) + ' months' : nf1.format(r.pay / 12) + ' years');
    add(out, h('div', { class: 'ctiles', role: 'group', 'aria-label': 'Results' },
      tile('Robot, per hour of human-equivalent work', usd2(r.lcohR), 'all-in over ' + r.L + ' years', cheaper ? 'good' : 'bad'),
      tile('Person, per hour', usd2(r.lcohH), 'wage plus employer costs'),
      tile('Payback', payTxt, 'simple, before discounting', r.pay == null ? 'bad' : 'good'),
      tile('Net value over the robot’s life', usdS(r.npv), 'in today’s dollars at ' + C.disc + '%', r.npv >= 0 ? 'good' : 'bad')));
    const hr = r.hStar != null && r.hStar <= 168 ? 'work at least ' + Math.ceil(r.hStar) + ' hours a week (you chose ' + C.hoursWk + ')' : 'work more than the 168 hours in a week';
    const pr = r.pStar <= 100 ? 'do ' + Math.ceil(r.pStar) + '% of a person’s work per hour (you chose ' + C.prod + '%)' : 'do ' + Math.ceil(r.pStar) + '% of a person’s work per hour, more than a person does';
    const pc = r.priceStar != null ? 'cost no more than ' + fmtUSDk(r.priceStar) + ' (you chose ' + fmtUSDk(C.price) + ')' : 'cost nothing, and still would not win, because its running costs exceed the labor it saves';
    add(out, h('div', { class: 'verdict', role: 'status' },
      h('p', { class: 'big' }, cheaper ? 'At these settings the robot costs ' + Math.round((1 - r.ratio) * 100) + '% less than the person it replaces.' : 'At these settings the robot costs ' + nf1.format(r.ratio) + ' times as much as the person it replaces.'),
      h('p', { class: 'dim' }, 'Owning and running it comes to about ' + fmtUSDk(r.monthly) + ' a month. To break even on its own, with the other settings held, it would have to:'),
      h('ul', null, h('li', null, h('b', null, 'Productivity: '), pr + '.'), h('li', null, h('b', null, 'Hours: '), hr + '.'), h('li', null, h('b', null, 'Price: '), pc + '.'))));
    ['cum', 'stack', 'heat'].forEach(k => { cards[k] = { box: h('div', { class: 'chart' }) }; });
    add(out, [
      h('div', { class: 'cch' }, h('h4', null, 'Cumulative cost, robot against person'), cards.cum.box, h('p', { class: 'note' }, 'Both lines are the cost of getting the same amount of work done, without discounting. Where the robot line drops below the person line, the robot has paid for itself.')),
      h('div', { class: 'cch' }, h('h4', null, 'Where each hour’s cost comes from'), cards.stack.box, h('div', { class: 'legend', id: 'c-stack-leg' })),
      h('div', { class: 'cch' }, h('h4', null, 'What would have to be true'), cards.heat.box, h('div', { class: 'legend' }, [X.legendItem('', 'var(--c3)', 'Robot cheaper than a person'), X.legendItem('', 'var(--c2)', 'Robot dearer'), X.legendItem('line', 'var(--ink)', 'Break-even'), X.legendItem('hollow', 'var(--ink)', 'Your settings')]),
        h('p', { class: 'note' }, 'Each cell holds your other settings and changes only the robot’s price and its output per hour. Darker means further from break-even: a quarter, half, double or four times a person’s cost.'))]);
    safe('cum', () => drawCum(cards.cum.box, r)); safe('stack', () => drawStack(cards.stack.box, r)); safe('heat', () => drawHeat(cards.heat.box, r));
  }

  /* ---------- charts ---------- */
  function drawCum(box, r) {
    const W = X.rw(box), H = W < 520 ? 250 : 300, m = { l: 54, r: W < 520 ? 14 : 96, t: 22, b: 32 }, svg = X.svgIn(box, W, H, 'Cumulative cost of the robot and of equivalent human labor over ' + r.L + ' years');
    const x = d3.scaleLinear([0, r.L], [m.l, W - m.r]), y = d3.scaleLinear([0, d3.max(r.ser, d => Math.max(d.robot, d.human)) * 1.04 || 1], [H - m.b, m.t]).nice(5);
    y.ticks(5).forEach(t => { svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(t)).attr('y2', y(t)).style('stroke', 'var(--line)'); svg.append('text').attr('class', 'ref').attr('x', m.l - 8).attr('y', y(t)).attr('dy', '0.35em').attr('text-anchor', 'end').text(t === 0 ? '$0' : fmtUSDk(t)); });
    d3.range(0, r.L + 1, r.L > 6 ? 2 : 1).forEach(t => svg.append('text').attr('class', 'ref').attr('x', x(t)).attr('y', H - 10).attr('text-anchor', 'middle').text(t === 0 ? 'Start' : 'Year ' + t));
    const ar = (a, b) => d3.area().x(d => x(d.m / 12)).y0(d => y(a(d))).y1(d => y(b(d)));
    svg.append('path').attr('d', ar(d => Math.min(d.robot, d.human), d => d.human)(r.ser)).style('fill', 'var(--c3)').style('opacity', 0.16);
    svg.append('path').attr('d', ar(d => Math.min(d.robot, d.human), d => d.robot)(r.ser)).style('fill', 'var(--c2)').style('opacity', 0.16);
    const ln = k => d3.line().x(d => x(d.m / 12)).y(d => y(d[k]));
    svg.append('path').attr('d', ln('human')(r.ser)).style('fill', 'none').style('stroke', 'var(--ink)').style('stroke-width', 2.6);
    svg.append('path').attr('d', ln('robot')(r.ser)).style('fill', 'none').style('stroke', 'var(--c2)').style('stroke-width', 3);
    const last = r.ser[r.ser.length - 1];
    if (W >= 520) {
      const yr = y(last.robot), yh = y(last.human), gap = Math.abs(yr - yh) < 16 ? 9 : 0, up = yr < yh ? -1 : 1;
      svg.append('text').attr('x', x(r.L) + 8).attr('y', yr + up * gap).attr('dy', '0.35em').style('font', '600 12.5px var(--font-body)').style('fill', 'var(--c2)').text('Robot ' + fmtUSDk(last.robot));
      svg.append('text').attr('x', x(r.L) + 8).attr('y', yh - up * gap).attr('dy', '0.35em').style('font', '600 12.5px var(--font-body)').style('fill', 'var(--ink)').text('Person ' + fmtUSDk(last.human));
    }
    if (r.pay != null) {
      const px = x(r.pay / 12); svg.append('line').attr('x1', px).attr('x2', px).attr('y1', m.t - 4).attr('y2', H - m.b).style('stroke', 'var(--ink)').style('stroke-dasharray', '4 4');
      svg.append('text').attr('x', Math.min(px, W - m.r - 40)).attr('y', m.t - 8).attr('text-anchor', 'middle').style('font', '600 12px var(--font-body)').style('fill', 'var(--ink)').text('Payback, year ' + nf1.format(r.pay / 12));
    }
    const dot = svg.append('g').style('display', 'none'); const dr = dot.append('circle').attr('r', 4.5).style('fill', 'var(--c2)').style('stroke', 'var(--surface)').style('stroke-width', 2), dh = dot.append('circle').attr('r', 4.5).style('fill', 'var(--ink)').style('stroke', 'var(--surface)').style('stroke-width', 2);
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).style('fill', 'transparent').style('touch-action', 'pan-y')
      .on('pointermove pointerdown', e => { const p = d3.pointer(e)[0], mo = Math.max(0, Math.min(r.L * 12, Math.round(x.invert(p) * 12))), d = r.ser[mo]; dot.style('display', null); dr.attr('cx', x(mo / 12)).attr('cy', y(d.robot)); dh.attr('cx', x(mo / 12)).attr('cy', y(d.human));
        X.showTip(e, [h('div', { class: 'tip-h' }, 'Year ' + nf1.format(mo / 12)), X.tipRow('Robot, cumulative', fmtUSDk(d.robot)), X.tipRow('Person, cumulative', fmtUSDk(d.human)), X.tipRow(d.human >= d.robot ? 'Robot is ahead by' : 'Person is ahead by', fmtUSDk(Math.abs(d.human - d.robot)))]); })
      .on('pointerleave', () => { dot.style('display', 'none'); X.hideTip(); });
  }
  function drawStack(box, r) {
    const W = X.rw(box), H = 118, m = { l: 74, r: 64, t: 10, b: 8 }, svg = X.svgIn(box, W, H, 'Robot cost per human-equivalent hour split into purchase, upkeep, energy and oversight, against the person’s hourly cost');
    const per = v => v / r.Epv, segs = [['Purchase and setup', per(r.setupPV), 'var(--accent)'], ['Upkeep and software', per(r.maintPV), 'var(--c2)'], ['Energy', per(r.energyPV), 'var(--c3)'], ['Human oversight', per(r.overPV), 'var(--r-eu)']];
    const tot = d3.sum(segs, s => s[1]), mx = Math.max(tot, r.lcohH) * 1.02, x = d3.scaleLinear([0, mx], [m.l, W - m.r]);
    [['Robot', segs, tot, 14], ['Person', [['Wage and employer costs', r.lcohH, 'var(--ink)']], r.lcohH, 66]].forEach(row => {
      svg.append('text').attr('x', m.l - 10).attr('y', row[3] + 19).attr('text-anchor', 'end').style('font', '600 13px var(--font-body)').style('fill', 'var(--ink)').text(row[0]);
      let acc = 0; row[1].forEach(s => { const w = Math.max(0, x(acc + s[1]) - x(acc)); if (w > 0) svg.append('rect').attr('x', x(acc)).attr('y', row[3]).attr('width', w).attr('height', 38).style('fill', s[2]).style('stroke', 'var(--surface)').style('stroke-width', 1.5)
        .on('pointermove pointerdown', e => X.showTip(e, [h('div', { class: 'tip-h' }, s[0]), X.tipRow('Per hour', usd(s[1])), X.tipRow('Share of the total', pct0(100 * s[1] / row[2]))])).on('pointerleave', () => X.hideTip()); acc += s[1]; });
      svg.append('text').attr('x', x(row[2]) + 8).attr('y', row[3] + 25).style('font', '800 20px var(--font-display)').style('font-stretch', '66%').style('fill', 'var(--ink)').text(usd(row[2]));
    });
    const lg = $('#c-stack-leg'); if (lg) { lg.replaceChildren(); segs.forEach(s => lg.append(X.legendItem('', s[2], s[0] + ' ' + usd(s[1])))); }
  }
  function drawHeat(box, r) {
    const W = X.rw(box), H = W < 520 ? 270 : 330, m = { l: 48, r: 12, t: 12, b: 44 }, svg = X.svgIn(box, W, H, 'Map of the robot’s cost against a person, by robot price and output per hour');
    const lo = Math.min(3000, C.price / 1.4), hi = Math.max(400000, C.price * 1.4), NX = W < 520 ? 26 : 40, py = d3.range(10, 101, 5), x = d3.scaleLog([lo, hi], [m.l, W - m.r]), y = d3.scaleLinear([7.5, 102.5], [H - m.b, m.t]);
    const cw = (W - m.l - m.r) / NX, ch = (H - m.b - m.t) / py.length, /* rows tile the plot exactly: 19 rows of 5 points from 7.5 to 102.5 */ ratioAt = (p, q) => { const z = calc(Object.assign({}, C, { price: p, prod: q })); return z.ratio; };
    const xs = d3.range(NX).map(i => lo * Math.pow(hi / lo, (i + 0.5) / NX));
    xs.forEach((p, i) => py.forEach(q => { const ra = ratioAt(p, q); if (!isNum(ra)) return; const t = Math.max(-2, Math.min(2, Math.log2(ra)));
      svg.append('rect').attr('x', m.l + i * cw).attr('y', y(q + 2.5)).attr('width', cw).attr('height', ch).style('shape-rendering', 'crispEdges').style('fill', t < 0 ? 'var(--c3)' : 'var(--c2)').style('opacity', Math.min(1, Math.abs(t) / 2) * 0.88 + 0.03)
        .on('pointermove pointerdown', e => X.showTip(e, [h('div', { class: 'tip-h' }, fmtUSDk(p) + ' robot, ' + q + '% of a person'), X.tipRow('Robot cost against person', ra <= 1 ? Math.round((1 - ra) * 100) + '% cheaper' : nf1.format(ra) + '× dearer')])).on('pointerleave', () => X.hideTip()); }));
    const be = d3.range(0, 121).map(i => { const p = lo * Math.pow(hi / lo, i / 120), z = calc(Object.assign({}, C, { price: p })); return [p, z.pStar]; }).filter(d => isNum(d[1]));
    let seg = [], parts = []; be.forEach(d => { if (d[1] >= 7.5 && d[1] <= 102.5) seg.push(d); else if (seg.length) { parts.push(seg); seg = []; } }); if (seg.length) parts.push(seg);
    parts.forEach(pp => svg.append('path').attr('d', d3.line().x(d => x(d[0])).y(d => y(d[1]))(pp)).style('fill', 'none').style('stroke', 'var(--ink)').style('stroke-width', 2.2));
    [10, 25, 50, 75, 100].forEach(t => svg.append('text').attr('class', 'ref').attr('x', m.l - 8).attr('y', y(t)).attr('dy', '0.35em').attr('text-anchor', 'end').text(t + '%'));
    X.logTicks(x, 56).filter(t => t >= lo && t <= hi).forEach(t => svg.append('text').attr('class', 'ref').attr('x', x(t)).attr('y', H - m.b + 16).attr('text-anchor', 'middle').text(fmtUSDk(t)));
    svg.append('text').attr('class', 'ref').attr('x', (m.l + W - m.r) / 2).attr('y', H - 6).attr('text-anchor', 'middle').text('Robot price');
    svg.append('text').attr('class', 'ref').attr('transform', 'rotate(-90)').attr('x', -(m.t + H - m.b) / 2).attr('y', 12).attr('text-anchor', 'middle').text('Output per hour, against a person');
    const cx = x(Math.max(lo, Math.min(hi, C.price))), cy = y(Math.max(7.5, Math.min(102.5, C.prod)));
    svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', 7).style('fill', 'var(--surface)').style('stroke', 'var(--ink)').style('stroke-width', 3).style('pointer-events', 'none');
  }

  /* ---------- published benchmarks ---------- */
  function bench() {
    const sec = (title, rows, cols) => rows.length ? h('details', { class: 'tv' }, h('summary', null, title + ' (' + rows.length + ')'), h('div', { class: 'scroll' }, X.simpleTable(cols, rows))) : null;
    const src = r => srcLink(r.source);
    const conf = r => cfb(r.conf);
    const raas = (BM.raas || []).filter(r => r.item && (isNum(r.price_usd) || r.amount_local)).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const costs = (BM.uptime_and_cost || []).filter(r => r.item && r.value);
    const prod = (BM.productivity || []).filter(r => r.item && r.value);
    const price = r => isNum(r.price_usd) ? usd(r.price_usd) + ' ' + (r.unit || '') : (isNum(r.price_usd_low) ? usd(r.price_usd_low) + ' to ' + usd(r.price_usd_high) + ' ' + (r.unit || '') : (r.amount_local || '') + (r.unit ? ' ' + r.unit : ''));
    const kids = [
      sec('Productivity evidence', prod, [{ label: 'Item', cls: 'wrapc', r: r => r.item }, { label: 'What was reported', cls: 'wrapc', r: r => trunc(r.value, 230) }, { label: 'Basis', r: r => conf(r) }, { label: 'Source', cls: 'wrapc', r: src }]),
      sec('Costs, lifetimes and payback claims', costs, [{ label: 'Item', cls: 'wrapc', r: r => r.item }, { label: 'Figure', cls: 'wrapc', r: r => trunc(String(r.value), 200) }, { label: 'Basis', r: conf }, { label: 'Source', cls: 'wrapc', r: src }]),
      sec('Rental and subscription prices', raas, [{ label: 'Item', cls: 'wrapc', r: r => r.item }, { label: 'Price', cls: 'wrapc', r: r => price(r) }, { label: 'Date', r: r => r.date || '' }, { label: 'Basis', r: conf }, { label: 'Source', cls: 'wrapc', r: src }]),
      wages.length ? sec('Wages by country and job', wages, [{ label: 'Country', r: w => w.country }, { label: 'Job', cls: 'wrapc', r: w => w.role }, { label: 'Wage', num: true, r: w => usd(w.raw.hourly_wage_usd) }, { label: 'Full cost', num: true, r: w => usd(w.loaded) + (w.sourced ? '' : ' (est.)') }, { label: 'Year', r: w => w.raw.year || '' }, { label: 'Basis', r: w => cfb(w.raw.conf) }, { label: 'Source', cls: 'wrapc', r: w => srcLink(w.raw.source) }]) : null,
    ].filter(Boolean);
    benchBox.replaceChildren(h('h4', { class: 'mx-sub' }, 'What published sources say'), h('p', { class: 'note' }, 'Where the defaults above come from. Most productivity figures are company claims or press reports, and no source reports a humanoid’s service life, so treat all of them as starting points.'), kids,
      BM.notes ? h('p', { class: 'note' }, 'Research notes: ' + trunc(String(BM.notes).replace(/PARTIAL FILE[^.]*\.\s*/i, ''), 700)) : null);
  }

  /* ---------- go ---------- */
  push(); bench(); results();
  X.hooks.resize.push(() => safe('resize', results));
  /* the headline under the section title is fixed to the two named scenarios and the default robot and wage */
  const ff = $('#f-payback');
  if (ff) {
    const a = calc(Object.assign({}, DEF, SCEN.today.set)), b = calc(Object.assign({}, DEF, SCEN.vendor.set));
    if (isNum(a.ratio) && isNum(b.ratio)) ff.textContent = 'A $200,000 humanoid costs about ' + nf1.format(a.ratio) + ' times as much as the US warehouse worker it replaces under today’s pilot assumptions, and about ' + nf1.format(b.ratio) + ' times under the vendors’ own targets' + (b.ratio <= 1 ? ', which is where it starts to win' : '') + '. Change any assumption below.';
  }
}
if (window.HX && window.HX.ready) start(); else document.addEventListener('hx:ready', start, { once: true });
})();
