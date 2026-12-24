/**
 * Draws the sunspot story's hero image from the committed data.
 *
 *   node scripts/stories/render-sunspots-hero.mjs
 */
import path from "node:path";
import sharp from "sharp";
import { CYCLE_STARTS, MONTHLY } from "../../src/data/stories/sunspots.data.ts";
import {
  CYCLE_COLORS,
  dialMonths,
  dialXY,
  longMonth,
  pointAt,
  lastT,
  recentPoints,
  smoothedPath,
  smoothedPeak,
  splitCycles,
} from "../../src/data/stories/sunspots.stats.ts";
import { REPO_ROOT } from "./lib.mjs";

const WIDTH = 1600;
const HEIGHT = 900;
const cycles = splitCycles(MONTHLY, CYCLE_STARTS);
const current = cycles[cycles.length - 1];
const dial = { cx: 1150, cy: 450, inner: 80, outer: 400, months: dialMonths(cycles), max: 200 };
const xy = (t, value) => dialXY(dial, t, value);

const rings = [0, 50, 100, 150, 200]
  .map((value) => {
    const radius = dial.cy - xy(0, value)[1];
    const label = value ? `<text x="${dial.cx + 8}" y="${dial.cy - radius + 26}" font-size="22" fill="#94a3b8">${value}</text>` : "";
    return `<circle cx="${dial.cx}" cy="${dial.cy}" r="${radius.toFixed(1)}" fill="none" stroke="#35588f" stroke-opacity="0.55"/>${label}`;
  })
  .join("");

const spokes = Array.from({ length: dial.months / 12 }, (_, year) => {
  const [x1, y1] = xy(year * 12, 0);
  const [x2, y2] = xy(year * 12, dial.max);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#35588f" stroke-opacity="0.35"/>`;
}).join("");

const lines = cycles
  .map((c) => {
    const color = CYCLE_COLORS[c.number];
    const d = smoothedPath(c, xy);
    const width = c === current ? 8 : 5;
    const dots = recentPoints(c)
      .map((p) => {
        const [x, y] = xy(p.t, p.observed);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${color}"/>`;
      })
      .join("");
    const [mx, my] = xy(lastT(c), pointAt(c, lastT(c)).observed);
    const marker = c === current ? `<circle cx="${mx}" cy="${my}" r="11" fill="${color}" stroke="#ffffff" stroke-width="4"/>` : "";
    return `<path d="${d}" fill="none" stroke="${color}" stroke-opacity="0.22" stroke-width="${width * 3.5}" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>${dots}${marker}`;
  })
  .join("");

const legend = cycles
  .map((c, i) => {
    const y = 520 + i * 76;
    const peak = smoothedPeak(c);
    return `<circle cx="78" cy="${y - 10}" r="12" fill="${CYCLE_COLORS[c.number]}"/>` +
      `<text x="108" y="${y}" font-size="34" font-weight="bold" fill="#ffffff">Cycle ${c.number}</text>` +
      `<text x="292" y="${y}" font-size="30" fill="#cbd5e1">peak ${peak.smoothed.toFixed(1)}, ${longMonth(peak.month)}</text>`;
  })
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" font-family="DejaVu Sans, sans-serif">
<rect width="${WIDTH}" height="${HEIGHT}" fill="#070d1f"/>
${rings}${spokes}${lines}
<g font-family="DejaVu Serif, serif" font-weight="bold" fill="#ffffff" font-size="76">
<text x="60" y="140">The Sun&#8217;s last</text>
<text x="60" y="235">three cycles</text>
</g>
<g font-family="DejaVu Sans, sans-serif">
<text x="60" y="310" font-size="30" fill="#cbd5e1">13-month average sunspot number,</text>
<text x="60" y="352" font-size="30" fill="#cbd5e1">clockwise from each cycle&#8217;s start</text>
${legend}
<text x="60" y="${HEIGHT - 45}" font-size="24" fill="#94a3b8">Source: NOAA Space Weather Prediction Center&#8217;s own count</text>
</g>
</svg>`;

const file = path.join(REPO_ROOT, "public/images/global-systems-solar-cycles-since-1996-hero.png");
await sharp(Buffer.from(svg)).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(file);
console.log(`wrote ${path.relative(REPO_ROOT, file)}`);
