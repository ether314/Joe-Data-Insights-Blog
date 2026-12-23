// NOAA 81-year hazard table (lightning, tornado, flood, hurricane) and Census July 1 population.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchText, today, writeDataModule } from "./lib.mjs";

const FIRST = 1940;
const LAST = 2025;
const PDF = "https://www.weather.gov/media/hazstat/81year_2025.pdf";
const POP = "https://www2.census.gov/programs-surveys/popest";

async function pdfText(url) {
  const res = await fetch(url, { headers: { "User-Agent": "data-research-script/1.0" }, signal: AbortSignal.timeout(90_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const dir = mkdtempSync(join(tmpdir(), "hazstat-"));
  try {
    writeFileSync(join(dir, "t.pdf"), Buffer.from(await res.arrayBuffer()));
    return execFileSync("pdftotext", ["-layout", join(dir, "t.pdf"), "-"], { encoding: "utf8" });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const number = (s) => Number(s.replaceAll(",", ""));
const text = await pdfText(PDF);
const deaths = new Map();
let total = null;
for (const line of text.split("\n")) {
  // The first four columns are filled in every year; later columns have gaps.
  const m = /^\s*(\d{4}|Total)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)/.exec(line);
  if (!m) continue;
  const values = { lightning: number(m[2]), tornado: number(m[3]), flood: number(m[4]), hurricane: number(m[5]) };
  if (m[1] === "Total") total = values;
  else deaths.set(Number(m[1]), values);
}

/** July 1 resident population (1940-1979 also counts armed forces overseas). */
const population = new Map();
for (const m of (await fetchText(`${POP}/tables/1900-1980/national/totals/popclockest.txt`)).matchAll(/July 1, (\d{4})\s+([\d,]+)/g)) {
  population.set(Number(m[1]), number(m[2]));
}
const [head, ...rows] = (await fetchText(`${POP}/datasets/2000-2010/intercensal/national/us-est00int-alldata.csv`)).trim().split(/\r?\n/).map((l) => l.split(","));
const col = (name) => head.indexOf(name);
for (const r of rows) {
  if (r[col("MONTH")] === "7" && r[col("AGE")] === "999" && Number(r[col("YEAR")]) < 2010) population.set(Number(r[col("YEAR")]), Number(r[col("TOT_POP")]));
}
async function usRow(path, years) {
  const lines = (await fetchText(`${POP}/datasets/${path}`)).split(/\r?\n/);
  const names = lines[0].split(",");
  const us = lines.find((l) => l.startsWith("010,")).split(",");
  for (const year of years) population.set(year, Number(us[names.indexOf(`POPESTIMATE${year}`)]));
}
await usRow("2010-2020/state/totals/nst-est2020-alldata.csv", [2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019]);
await usRow("2020-2025/state/totals/NST-EST2025-ALLDATA.csv", [2020, 2021, 2022, 2023, 2024, 2025]);

const YEARS = [];
for (let year = FIRST; year <= LAST; year++) {
  const d = deaths.get(year);
  const people = population.get(year);
  if (!d || !(people > 1e8)) throw new Error(`missing data for ${year}`);
  YEARS.push({ year, ...d, population: people });
}
for (const key of Object.keys(total)) {
  const sum = YEARS.reduce((a, y) => a + y[key], 0);
  if (sum !== total[key]) throw new Error(`${key} rows add to ${sum}, table total is ${total[key]}`);
}

writeDataModule("src/data/lane2/lightning-deaths.data.ts", {
  script: "scripts/lane2/fetch-lightning-deaths.mjs",
  types: `export type HazardYear = { year: number; lightning: number; tornado: number; flood: number; hurricane: number; population: number };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "HazardYear[]", value: YEARS },
  },
});
