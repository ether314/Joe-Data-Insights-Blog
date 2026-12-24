// U.S. Drought Monitor: weekly share of area in each drought class, for the
// contiguous U.S. and each of its states.
import { fetchJson, mapLimit, today, writeDataModule } from "./lib.mjs";

const API = "https://usdmdataservices.unl.edu/api";
const END = "12/31/2026";
const query = (kind, aoi) => `${API}/${kind}/GetDroughtSeverityStatisticsByAreaPercent?aoi=${aoi}&startdate=1/1/2000&enddate=${END}&statisticsType=1`;
// statisticsType=1 is cumulative: d1 means moderate drought or worse.
const weeks = (rows) => {
  const out = rows.map((r) => ({ date: r.mapDate.slice(0, 10), d0: r.d0, d1: r.d1, d2: r.d2, d3: r.d3, d4: r.d4, none: r.none }));
  out.sort((a, b) => a.date.localeCompare(b.date));
  out.forEach((w, i) => {
    if (Math.abs(w.none + w.d0 - 100) > 0.1 || w.d1 > w.d0 || w.d2 > w.d1 || w.d3 > w.d2 || w.d4 > w.d3) throw new Error(`bad shares ${w.date}`);
    if (i && Date.parse(w.date) - Date.parse(out[i - 1].date) !== 7 * 864e5) throw new Error(`gap before ${w.date}`);
  });
  return out.map(({ none, ...w }) => w);
};
const mean = (v) => Math.round((v.reduce((s, x) => s + x, 0) / v.length) * 10) / 10;

const national = await fetchJson(query("USStatistics", "us"));
const WEEKS = weeks(national.filter((r) => r.areaOfInterest === "CONUS"));
const LAST = WEEKS[WEEKS.length - 1].date;
const YEAR = LAST.slice(0, 4);

const fips = [1, 4, 5, 6, 8, 9, 10, 12, 13, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 50, 51, 53, 54, 55, 56];
const STATES = await mapLimit(fips, 3, async (code) => {
  const rows = weeks(await fetchJson(query("StateStatistics", String(code).padStart(2, "0"))));
  const state = (await fetchJson(query("StateStatistics", String(code).padStart(2, "0")).replace("1/1/2000", "12/1/2026")))[0].stateAbbreviation;
  if (rows.length !== WEEKS.length || rows[rows.length - 1].date !== LAST) throw new Error(`${state} does not match the national series`);
  const now = rows.filter((w) => w.date.startsWith(YEAR));
  return { state, year: mean(now.map((w) => w.d1)), peak: Math.max(...now.map((w) => w.d1)), latest: rows[rows.length - 1].d1, before: mean(rows.filter((w) => w.date < `${YEAR}-01-01`).map((w) => w.d1)) };
});
STATES.sort((a, b) => b.year - a.year || a.state.localeCompare(b.state));

writeDataModule("src/data/lane2/drought.data.ts", {
  script: "scripts/lane2/fetch-drought.mjs",
  types: `export type Week = { date: string; d0: number; d1: number; d2: number; d3: number; d4: number };
export type State = { state: string; year: number; peak: number; latest: number; before: number };`,
  exports: { RETRIEVED: { value: today() }, WEEKS: { type: "Week[]", value: WEEKS }, STATES: { type: "State[]", value: STATES } },
});
console.log(WEEKS.length, LAST, STATES.length);
