// Usage: node scripts/lane3/render-hero.mjs spec.json
// spec: { out, big, headline, note, bars: [[label, value, valueText, color?]] }
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const spec = JSON.parse(readFileSync(process.argv[2], "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const max = Math.max(...spec.bars.map((b) => b[1]));
const bars = spec.bars
  .map(
    ([label, value, text, color]) =>
      `<div class="r"><span>${esc(label)}</span><div><i style="width:${Math.max(6, Math.round((value / max) * 420))}px;background:${color || "#38bdf8"}"></i><b>${esc(text)}</b></div></div>`,
  )
  .join("");
const html = `<style>
body{margin:0;width:1600px;height:900px;background:radial-gradient(circle at 75% 15%,#1d3566,#0b1124 65%);font-family:Inter,Arial,sans-serif;color:#fff;display:flex;align-items:center;gap:40px;padding:0 70px;box-sizing:border-box}
h1{font-size:${spec.big.length > 5 ? 170 : 220}px;margin:0;line-height:.95;letter-spacing:-5px;white-space:nowrap}
h2{font-size:56px;margin:16px 0 0;color:#38bdf8;line-height:1.15}
p{font-size:30px;margin:30px 0 0;color:#fbbf24;font-weight:700;line-height:1.4}
.r{display:flex;align-items:center;gap:18px;margin:0 0 26px;font-size:29px;font-weight:600;white-space:nowrap}
.r span{width:250px;text-align:right}
.r div{display:flex;align-items:center;gap:14px}
.r i{display:block;height:46px;border-radius:6px}
</style><body><div style="width:640px"><h1>${esc(spec.big)}</h1><h2>${esc(spec.headline)}</h2><p>${esc(spec.note)}</p></div><div>${bars}</div></body>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.setContent(html);
await page.screenshot({ path: spec.out });
await browser.close();
