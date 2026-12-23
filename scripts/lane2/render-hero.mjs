/**
 * Renders the lane 2 hero images (1600x900 PNG) from the generated data modules.
 * Listing thumbnails crop the sides, so text and marks stay in the middle 900px.
 *
 *   node --experimental-strip-types scripts/lane2/render-hero.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { REPO_ROOT } from "./lib.mjs";

const load = (name) => import(path.join(REPO_ROOT, "src/data/lane2", `${name}.data.ts`));
const asteroids = await load("asteroid-passes");
const quakes = await load("earthquake-counts");
const migration = await load("irs-migration");

const BLUE = "#4f9be8";
const ORANGE = "#f47230";
const INK = "#f8fafc";
const MUTED = "#a7b4c8";
const LEFT = 350;
const WIDTH = 900;
const TOP = 340;
const BOTTOM = 790;

const text = (x, y, value, size, fill = INK, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${value}</text>`;
const serif = `font-family="Georgia, 'Times New Roman', serif" font-weight="700"`;

function frame(title, subtitle, legend, body) {
  const keys = legend
    .map(([label, color], i) => {
      const x = 800 + (i - (legend.length - 1) / 2) * 360;
      return `<circle cx="${x - 140}" cy="278" r="9" fill="${color}"/><text x="${x - 122}" y="286" font-size="24" fill="${MUTED}">${label}</text>`;
    })
    .join("");
  return `<!doctype html><meta charset="utf-8"><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" font-family="'Segoe UI', Inter, Arial, sans-serif">
  <defs><radialGradient id="bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#16233b"/><stop offset="1" stop-color="#080e1a"/></radialGradient></defs>
  <rect width="1600" height="900" fill="url(#bg)"/>
  ${text(800, 130, title, 66, INK, serif)}
  ${text(800, 200, subtitle, 30, MUTED)}
  ${keys}${body}</svg></body>`;
}

function asteroidHero() {
  const year = asteroids.HEADLINE.focusYear;
  const day = (iso) => (Date.parse(iso) - Date.parse(`${year}-01-01`)) / 86_400_000;
  const dots = asteroids.FOCUS_PASSES.map((p) => {
    const x = LEFT + (day(p.date) / 365) * WIDTH;
    const y = BOTTOM - p.ld * (BOTTOM - TOP);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3 + Math.sqrt(p.sizeM) * 2.3).toFixed(1)}" fill="${p.lead < 0 ? ORANGE : BLUE}" fill-opacity="0.88" stroke="#080e1a" stroke-width="1.5"/>`;
  }).join("");
  const axes = `<line x1="${LEFT}" x2="${LEFT + WIDTH}" y1="${TOP}" y2="${TOP}" stroke="${MUTED}" stroke-width="2" stroke-dasharray="10 8"/>
    ${text(800, TOP - 12, "Moon's distance", 24, MUTED)}
    <rect x="${LEFT}" y="${BOTTOM}" width="${WIDTH}" height="10" rx="5" fill="#2f7d63"/>
    ${text(800, BOTTOM + 44, `Earth · January to December ${year}`, 24, MUTED)}`;
  return frame(
    "Closer Than the Moon",
    `${asteroids.HEADLINE.passes} known asteroid passes in ${year}, through December 22`,
    [["Seen only afterwards", ORANGE], ["Seen that day or earlier", BLUE]],
    axes + dots,
  );
}

function quakeHero() {
  const { ANNUAL, HEADLINE } = quakes;
  const max = Math.max(...ANNUAL.map((y) => y.m25 / HEADLINE.early.m25));
  const x = (i) => LEFT + (i / (ANNUAL.length - 1)) * (WIDTH - 110);
  const y = (v) => BOTTOM - (v / max) * (BOTTOM - TOP);
  const line = (key, color) => `<polyline fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="round" points="${ANNUAL.map((row, i) => `${x(i).toFixed(1)},${y(row[key] / HEADLINE.early[key]).toFixed(1)}`).join(" ")}"/>`;
  const last = ANNUAL.at(-1);
  const ratio = (key) => HEADLINE.recent[key] / HEADLINE.early[key];
  const end = (key, color) => text(x(ANNUAL.length - 1) + 60, y(ratio(key)) + 12, `${ratio(key).toFixed(1)}×`, 36, color, `font-weight="700"`);
  const axes = `<line x1="${LEFT}" x2="${LEFT + WIDTH}" y1="${BOTTOM}" y2="${BOTTOM}" stroke="#34435f" stroke-width="2"/>
    <line x1="${LEFT}" x2="${LEFT + WIDTH - 110}" y1="${y(1)}" y2="${y(1)}" stroke="${MUTED}" stroke-width="2" stroke-dasharray="10 8"/>
    ${text(LEFT + 30, BOTTOM + 44, ANNUAL[0].year, 24, MUTED)}${text(x(ANNUAL.length - 1), BOTTOM + 44, last.year, 24, MUTED)}
    ${text(800, BOTTOM + 44, `Labels: ${HEADLINE.recentLabel} average`, 24, MUTED)}`;
  return frame(
    "More Quakes, or Better Ears?",
    "Recorded earthquakes per year, relative to the 1973–1982 average",
    [["Magnitude 2.5 and up", BLUE], ["Magnitude 6 and up", ORANGE]],
    axes + line("m25", BLUE) + line("m6", ORANGE) + end("m25", BLUE) + end("m6", ORANGE),
  );
}

function migrationHero() {
  const { YEARS, STATES, HEADLINE } = migration;
  const values = STATES.FL.map(([inR, outR]) => inR - outR);
  const max = Math.max(...values);
  const slot = WIDTH / values.length;
  const bars = values
    .map((v, i) => {
      const height = (v / max) * (BOTTOM - TOP - 50);
      const x = LEFT + i * slot + 7;
      const isKey = v === max || i === values.length - 1;
      const label = isKey ? text(x + (slot - 14) / 2, BOTTOM - height - 14, `${Math.round(v / 1000)}k`, 34, INK, `font-weight="700"`) : "";
      return `<rect x="${x}" y="${BOTTOM - height}" width="${slot - 14}" height="${height}" rx="6" fill="${i === values.length - 1 ? ORANGE : BLUE}"/>${label}`;
    })
    .join("");
  const axes = `${text(LEFT + slot / 2 + 20, BOTTOM + 44, YEARS[0], 24, MUTED)}${text(LEFT + WIDTH - slot / 2 - 20, BOTTOM + 44, HEADLINE.latestYear, 24, MUTED)}`;
  return frame(
    "Florida’s Surge Has Cooled",
    "Net households gained from other states, by pair of tax-filing years",
    [["Earlier years", BLUE], [HEADLINE.latestYear, ORANGE]],
    bars + axes,
  );
}

const HEROES = {
  "technology-asteroids-closer-than-the-moon": asteroidHero,
  "global-systems-are-earthquakes-getting-more-frequent": quakeHero,
  "economics-irs-state-income-migration-2011-2024": migrationHero,
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
for (const [name, render] of Object.entries(HEROES)) {
  await page.setContent(render());
  const file = path.join(REPO_ROOT, "public/images", `${name}-hero.png`);
  await page.screenshot({ path: file });
  console.log(path.relative(REPO_ROOT, file), fs.statSync(file).size);
}
await browser.close();
