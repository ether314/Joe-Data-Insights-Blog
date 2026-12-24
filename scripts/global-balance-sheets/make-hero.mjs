#!/usr/bin/env node
/**
 * Writes lanes/heroes/global-balance-sheets.html from the fetched data. Then:
 *   node lanes/render-hero.mjs lanes/heroes/global-balance-sheets.html \
 *     public/images/economics-global-balance-sheets-hero.png
 */
import fs from "node:fs";

const data = JSON.parse(fs.readFileSync("src/data/stories/global-balance-sheets.data.json", "utf8"));
const rows = data.debt
  .filter((d) => d.total.y2020 !== null && d.total.y2025 !== null && d.moneyChangePct !== null)
  .map((d) => ({ code: d.code, change: d.total.y2025 - d.total.y2020, money: d.moneyChangePct }))
  .sort((a, b) => a.change - b.change);
const fell = rows.filter((r) => r.change < 0).length;
const less = rows.filter((r) => r.money < 0).length;

const tiles = rows
  .map((r) => {
    const kind = r.money < 0 ? "less" : r.change < 0 ? "fell" : "rose";
    return `<div class="tile ${kind}">${r.code}</div>`;
  })
  .join("");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
@font-face { font-family: Serif; src: url("../../public/fonts/source-serif-4-latin.woff2"); }
@font-face { font-family: Sans; src: url("../../public/fonts/source-sans-3-latin.woff2"); }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 1600px; height: 900px; overflow: hidden; color: #f8fafc; font-family: Sans, sans-serif;
  background: radial-gradient(1100px 700px at 80% 20%, #16294f 0%, #0b1224 65%); padding: 70px 80px; }
h1 { font-family: Serif, serif; font-size: 100px; line-height: 1.02; }
h1 span { color: #22d3ee; }
.sub { font-size: 34px; color: #cbd5e1; margin-top: 18px; }
.grid { display: grid; grid-template-columns: repeat(14, 1fr); gap: 14px; margin-top: 56px; }
.tile { height: 96px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
  font-size: 32px; font-weight: 700; }
.fell { background: #0e3a52; color: #67e8f9; border: 2px solid #22d3ee; }
.rose { background: #3b2150; color: #e9d5ff; border: 2px solid #a855f7; }
.less { background: #fbbf24; color: #0b1224; box-shadow: 0 0 45px 10px rgba(251,191,36,.6); }
.key { display: flex; gap: 44px; margin-top: 44px; font-size: 30px; color: #e2e8f0; }
.key i { display: inline-block; width: 24px; height: 24px; border-radius: 6px; margin-right: 12px; }
</style></head><body>
<h1>Debt &lsquo;fell.&rsquo;<br><span>The bill did not.</span></h1>
<p class="sub">Total debt, end-2020 to end-2025, in ${rows.length} economies. Source: BIS.</p>
<div class="grid">${tiles}</div>
<div class="key">
  <div><i style="background:#22d3ee"></i>Ratio to GDP fell (${fell})</div>
  <div><i style="background:#a855f7"></i>Ratio rose (${rows.length - fell})</div>
  <div><i style="background:#fbbf24"></i>Owes less money (${less})</div>
</div>
</body></html>
`;

fs.writeFileSync("lanes/heroes/global-balance-sheets.html", html);
console.log("make-hero: wrote lanes/heroes/global-balance-sheets.html");
