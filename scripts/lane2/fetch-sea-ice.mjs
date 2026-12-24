// NSIDC Sea Ice Index: daily Arctic sea ice extent since late 1978.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const URL = "https://noaadata.apps.nsidc.org/NOAA/G02135/north/daily/data/N_seaice_extent_daily_v4.0.csv";
const FIRST = 1979; // first full year
const LAST = 2026; // the September minimum and March maximum have passed

const DAY = 86_400_000;
const daily = new Map();
for (const line of (await fetchText(URL)).split("\n")) {
  const [year, month, day, extent] = line.split(",").map((s) => s.trim());
  if (!/^\d{4}$/.test(year)) continue;
  daily.set(Date.UTC(Number(year), Number(month) - 1, Number(day)), Number(extent));
}

const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const round = (v) => Math.round(v * 1000) / 1000;
const isoDay = (t) => new Date(t).toISOString().slice(5, 10);

/** Lowest or highest five-day trailing average between two dates, as NSIDC defines the annual minimum and maximum. */
function extreme(year, from, to, better) {
  let found = null;
  for (let t = Date.UTC(year, from[0] - 1, from[1]); t <= Date.UTC(year, to[0] - 1, to[1]); t += DAY) {
    // Every other day before August 1987, so the window holds two or three values there.
    const window = [0, 1, 2, 3, 4].map((i) => daily.get(t - i * DAY)).filter((v) => v !== undefined);
    if (window.length < 2) continue;
    const value = mean(window);
    if (!found || better(value, found.value)) found = { value, day: isoDay(t) };
  }
  if (!found) throw new Error(`no window in ${year}`);
  return found;
}

const YEARS = [];
for (let year = FIRST; year <= LAST; year++) {
  const months = [];
  for (let month = 0; month < 12; month++) {
    const values = [...daily].filter(([t]) => new Date(t).getUTCFullYear() === year && new Date(t).getUTCMonth() === month).map(([, v]) => v);
    // A month still in progress, or with a long gap, is left empty.
    const complete = values.length >= 12 && !(year === LAST && month === 11);
    months.push(complete ? round(mean(values)) : null);
  }
  const low = extreme(year, [8, 1], [10, 31], (a, b) => a < b);
  const high = extreme(year, [2, 1], [4, 30], (a, b) => a > b);
  YEARS.push({ year, min: round(low.value), minDay: low.day, max: round(high.value), maxDay: high.day, months });
}

writeDataModule("src/data/lane2/sea-ice.data.ts", {
  script: "scripts/lane2/fetch-sea-ice.mjs",
  types: `/** Extent in million square kilometers. min and max are five-day trailing averages; months are means of daily values. */
export type IceYear = { year: number; min: number; minDay: string; max: number; maxDay: string; months: (number | null)[] };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "IceYear[]", value: YEARS },
  },
});
