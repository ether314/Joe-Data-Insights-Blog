// USGS daily water-surface elevations of Great Salt Lake (south and north arms)
// and the depletion figures in the Great Salt Lake Commissioner's 2024 plan.
// Needs `pdftotext` on the path for the plan.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fetchText, today, writeDataModule } from "./lib.mjs";

const UA = { "User-Agent": "data-research-script/1.0" };
const PLAN = "https://greatsaltlake.utah.gov/wp-content/uploads/Great-Salt-Lake-Strategic-Plan.pdf";
const usgs = (site) => `https://waterservices.usgs.gov/nwis/dv/?format=rdb&sites=${site}&startDT=1847-01-01&endDT=${today()}&siteStatus=all`;

async function daily(site) {
  const rows = (await fetchText(usgs(site))).split("\n").filter((l) => l.startsWith("USGS\t")).map((l) => l.split("\t")).filter((p) => p[3]);
  return rows.map((p) => {
    const feet = Number(p[3]);
    // Guards against unit or parameter changes: the record lies within this band.
    if (!(feet > 4180 && feet < 4220)) throw new Error(`${site} ${p[2]}: ${p[3]}`);
    return { date: p[2], feet, provisional: p[4].startsWith("P") };
  });
}
const south = await daily("10010000");
const north = await daily("10010100");

const round = (v) => Math.round(v * 10) / 10;
const extreme = (rows, better) => rows.reduce((a, b) => (better(b.feet, a.feet) ? b : a));
const high = (rows) => extreme(rows, (x, y) => x > y);
const low = (rows) => extreme(rows, (x, y) => x < y);
const between = (from, to) => south.filter((r) => r.date >= from && r.date <= to);

const years = [...new Set(south.map((r) => Number(r.date.slice(0, 4))))];
const ANNUAL = years.map((year) => {
  const rows = between(`${year}-01-01`, `${year}-12-31`);
  return { year, high: high(rows).feet, low: low(rows).feet, readings: rows.length };
});

// Spring peak (January to July) against the autumn lows (August to December) either side.
// Readings are daily from late 1989, so the first full comparison is 1991.
const SEASONS = [];
for (let year = 1991; year <= Number(today().slice(0, 4)); year++) {
  const spring = between(`${year}-01-01`, `${year}-07-31`);
  const autumn = between(`${year}-08-01`, `${year}-12-31`);
  const before = between(`${year - 1}-08-01`, `${year - 1}-12-31`);
  if (spring.length < 200 || autumn.length < 80 || before.length < 140) throw new Error(`${year}: too few readings`);
  const peak = high(spring);
  const trough = low(autumn);
  SEASONS.push({ year, rise: round(peak.feet - low(before).feet), fall: round(peak.feet - trough.feet), peakDate: peak.date, peak: peak.feet, lowDate: trough.date, low: trough.feet });
}

const monthly = (rows) => {
  const groups = new Map();
  for (const r of rows) if (r.date >= "2000-01") groups.set(r.date.slice(0, 7), [...(groups.get(r.date.slice(0, 7)) ?? []), r.feet]);
  return groups;
};
const southMonths = monthly(south);
const northMonths = monthly(north);
const mean = (v) => (v ? Math.round((v.reduce((s, x) => s + x, 0) / v.length) * 100) / 100 : null);
const MONTHLY = [...southMonths].filter(([, v]) => v.length >= 25).map(([month, v]) => ({ month, south: mean(v), north: mean(northMonths.get(month)) }));

const latest = (rows) => rows[rows.length - 1];
const NOW = {
  date: latest(south).date,
  south: latest(south).feet,
  north: latest(north).feet,
  low2026: low(between("2026-01-01", "2026-12-31")),
  record: low(south),
  peak: high(south),
  first: south[0].date,
};
// The low is one day's value, so also record the three days either side of it.
const at = south.findIndex((r) => r.date === NOW.low2026.date);
const near = [...south.slice(at - 3, at), ...south.slice(at + 1, at + 4)].map((r) => r.feet);
if (near.length !== 6) throw new Error("low: too few neighboring days");
NOW.near = { min: Math.min(...near), max: Math.max(...near) };
// Every reading at or below this year's low, outside this year.
NOW.asLow = [...new Set(south.filter((r) => r.feet <= NOW.low2026.feet && !r.date.startsWith("2026")).map((r) => r.date.slice(0, 4)))].map(Number);

const response = await fetch(PLAN, { headers: UA });
if (!response.ok) throw new Error(`plan: HTTP ${response.status}`);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gsl-"));
const pdf = path.join(dir, "plan.pdf");
fs.writeFileSync(pdf, Buffer.from(await response.arrayBuffer()));
const plan = execFileSync("pdftotext", ["-q", pdf, "-"], { encoding: "utf8" }).replace(/\s+/g, " ");
const find = (pattern, what) => {
  const m = plan.match(pattern);
  if (!m) throw new Error(`plan: ${what} not found`);
  return Number(m[1].replaceAll(",", ""));
};
const million = (v) => Math.round(v * 1e6);
const PLAN_FIGURES = {
  healthyLow: find(/between ([\d,]+) and [\d,]+ feet above sea level/, "range"),
  healthyHigh: find(/between [\d,]+ and ([\d,]+) feet above sea level/, "range"),
  totalDepletion: million(find(/depletion from 2017-2021 was estimated to be about ([\d.]+) million/, "total")),
  agriculture: million(find(/agricultural depletion averaged about ([\d.]+) million/, "agriculture")),
  cities: find(/municipal and industrial uses averaged about ([\d,]+) acre-feet/, "cities"),
  minerals: find(/mineral extraction activities \(([\d,]+) acre-feet\)/, "minerals"),
  reservoirs: find(/evaporation off of reservoirs \(([\d,]+) acre-feet\)/, "reservoirs"),
  wetlands: find(/managed wetlands \(([\d,]+) acre-feet\)/, "wetlands"),
  addLow: find(/will require between ([\d,]+) and [\d,]+ acre-feet per year/, "refill"),
  addHigh: find(/will require between [\d,]+ and ([\d,]+) acre-feet per year/, "refill"),
};

writeDataModule("src/data/lane2/salt-lake.data.ts", {
  script: "scripts/lane2/fetch-salt-lake.mjs",
  types: `export type Year = { year: number; high: number; low: number; readings: number };
export type Season = { year: number; rise: number; fall: number; peakDate: string; peak: number; lowDate: string; low: number };
export type Month = { month: string; south: number | null; north: number | null };`,
  exports: {
    RETRIEVED: { value: today() },
    NOW: { value: NOW },
    ANNUAL: { type: "Year[]", value: ANNUAL },
    SEASONS: { type: "Season[]", value: SEASONS },
    MONTHLY: { type: "Month[]", value: MONTHLY },
    PLAN: { value: PLAN_FIGURES },
  },
});
console.log(NOW, PLAN_FIGURES, SEASONS.at(-1), MONTHLY.length);
