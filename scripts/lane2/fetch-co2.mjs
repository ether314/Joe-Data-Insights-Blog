// NOAA Global Monitoring Laboratory: carbon dioxide at Mauna Loa by month and
// year, its annual increase, and the global annual mean.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://gml.noaa.gov/webdata/ccgg/trends/co2";
const table = async (file, header) => {
  const lines = (await fetchText(`${BASE}/${file}`)).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  if (!lines[0].startsWith(header)) throw new Error(`${file}: unexpected header ${lines[0]}`);
  return lines.slice(1).map((l) => l.split(",").map(Number));
};
const positive = (v) => {
  if (!Number.isFinite(v) || v <= 0) throw new Error(`bad value ${v}`);
  return v;
};

const MONTHLY = (await table("co2_mm_mlo.csv", "year,month,decimal date,average,deseasonalized")).map((r) => ({ year: r[0], month: r[1], ppm: positive(r[3]), trend: positive(r[4]) }));
MONTHLY.forEach((r, i) => {
  if (i && r.year * 12 + r.month !== MONTHLY[i - 1].year * 12 + MONTHLY[i - 1].month + 1) throw new Error(`gap before ${r.year}-${r.month}`);
});
const ANNUAL = (await table("co2_annmean_mlo.csv", "year,mean")).map((r) => ({ year: r[0], ppm: positive(r[1]) }));
// Annual increase from January 1 to December 31, as NOAA computes it.
const GROWTH = (await table("co2_gr_mlo.csv", "year,ann inc")).map((r) => ({ year: r[0], ppm: positive(r[1]) }));
const GLOBAL = (await table("co2_annmean_gl.csv", "year,mean")).map((r) => ({ year: r[0], ppm: positive(r[1]) }));
for (const series of [ANNUAL, GROWTH, GLOBAL]) series.forEach((r, i) => {
  if (i && r.year !== series[i - 1].year + 1) throw new Error(`gap at ${r.year}`);
});

writeDataModule("src/data/lane2/co2.data.ts", {
  script: "scripts/lane2/fetch-co2.mjs",
  types: `export type Month = { year: number; month: number; ppm: number; trend: number };
export type Value = { year: number; ppm: number };`,
  exports: { RETRIEVED: { value: today() }, MONTHLY: { type: "Month[]", value: MONTHLY }, ANNUAL: { type: "Value[]", value: ANNUAL }, GROWTH: { type: "Value[]", value: GROWTH }, GLOBAL: { type: "Value[]", value: GLOBAL } },
});
console.log(MONTHLY.length, MONTHLY.at(-1), ANNUAL.at(-1), GROWTH.at(-1), GLOBAL.at(-1));
