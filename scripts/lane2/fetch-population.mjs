// U.S. Census Bureau, Vintage 2026 national and state population estimates, the
// 1900-1999 national series, and the few figures quoted from Census articles.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const POPEST = "https://www2.census.gov/programs-surveys/popest";
const PAGES = {
  story: "https://www.census.gov/library/stories/2026/12/historic-net-international-migration.html",
  slowdown: "https://www.census.gov/library/stories/2026/12/whats-driving-population.html",
  previous: "https://www.census.gov/newsroom/press-releases/2026/population-growth-slows.html",
};
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

const [header, ...body] = (await fetchText(`${POPEST}/datasets/2020-2026/state/totals/NST-EST2026-ALLDATA.csv`)).trim().split(/\r?\n/).map((l) => l.split(","));
const rows = body.map((cells) => Object.fromEntries(header.map((h, i) => [h, cells[i]])));
const int = (row, key) => {
  const v = Number(row[key]);
  if (row[key] === undefined || !Number.isInteger(v)) throw new Error(`${row.NAME}: bad ${key}`);
  return v;
};

const us = rows.find((r) => r.SUMLEV === "010");
const US = YEARS.map((year) => ({
  year,
  population: int(us, `POPESTIMATE${year}`),
  previous: int(us, `POPESTIMATE${year - 1}`),
  change: int(us, `NPOPCHG_${year}`),
  births: int(us, `BIRTHS${year}`),
  deaths: int(us, `DEATHS${year}`),
  natural: int(us, `NATURALCHG${year}`),
  international: int(us, `INTERNATIONALMIG${year}`),
}));
for (const r of US) {
  if (r.population - r.previous !== r.change) throw new Error(`${r.year}: levels do not match change`);
  if (r.natural + r.international !== r.change) throw new Error(`${r.year}: components do not add up`);
}

const STATES = rows.filter((r) => r.SUMLEV === "040" && r.NAME !== "Puerto Rico").map((r) => ({
  name: r.NAME,
  population: int(r, "POPESTIMATE2026"),
  previous: int(r, "POPESTIMATE2025"),
  years: YEARS.map((year) => {
    const v = { year, change: int(r, `NPOPCHG_${year}`), natural: int(r, `NATURALCHG${year}`), international: int(r, `INTERNATIONALMIG${year}`), domestic: int(r, `DOMESTICMIG${year}`) };
    if (v.natural + v.international + v.domestic + int(r, `RESIDUAL${year}`) !== v.change) throw new Error(`${r.NAME} ${year}: components do not add up`);
    return v;
  }),
}));
if (STATES.length !== 51) throw new Error(`expected 50 states and D.C., got ${STATES.length}`);

// Historical series: resident population, without Alaska and Hawaii before 1950.
const history = await fetchText(`${POPEST}/tables/1900-1980/national/totals/popclockest.txt`);
const number = (s) => Number(s.replaceAll(",", ""));
const HISTORY = [...history.matchAll(/July 1, (\d{4})\s+([\d,]+)/g)].map((m) => ({ year: Number(m[1]), population: number(m[2]) })).sort((a, b) => a.year - b.year);
if (HISTORY.length !== 100 || HISTORY[0].year !== 1900) throw new Error(`history: ${HISTORY.length} years`);
const OVERSEAS = [...history.matchAll(/^(191[789])\s+([\d,]{9,})/gm)].map((m) => ({ year: Number(m[1]), population: number(m[2]) })).sort((a, b) => a.year - b.year);
if (OVERSEAS.length !== 3) throw new Error("history: missing totals with troops overseas");

const text = async (url) => (await fetchText(url)).replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;|\s+/g, " ");
const find = (page, pattern, what) => {
  const m = page.match(pattern);
  if (!m) throw new Error(`not found: ${what}`);
  return m;
};
const story = await text(PAGES.story);
const slowdown = await text(PAGES.slowdown);
const previous = await text(PAGES.previous);
const times = find(story, /negative NIM (\d+) times from (\d{4}) to 2026/, "count of negative years");
const lastNegative = find(story, /The last time was in (\d{4})/, "last negative year");
const lastWithout = find(story, /account for removals, the last time NIM was negative was in (\d{4})/, "last negative year without removals");
const projection = find(slowdown, /increasing from ([\d,]+) Jan\. 1 to only ([\d,]+) Jan\. 1 the next year/, "2027 projection");
const earlier = find(previous, /projected to be approximately ([\d,]+) by July 2026/, "projection made a year earlier");
const HISTORY_NOTES = { negativeTimes: Number(times[1]), since: Number(times[2]), lastNegative: Number(lastNegative[1]), lastWithoutRemovals: Number(lastWithout[1]) };
const PROJECTION = { start: number(projection[1]), end: number(projection[2]), earlierInternational: number(earlier[1]) };
if (!Object.values(HISTORY_NOTES).every(Number.isFinite)) throw new Error("history note missing");

writeDataModule("src/data/lane2/population.data.ts", {
  script: "scripts/lane2/fetch-population.mjs",
  types: `export type National = { year: number; population: number; previous: number; change: number; births: number; deaths: number; natural: number; international: number };
export type StateYear = { year: number; change: number; natural: number; international: number; domestic: number };
export type State = { name: string; population: number; previous: number; years: StateYear[] };
export type Level = { year: number; population: number };`,
  exports: {
    RETRIEVED: { value: today() },
    US: { type: "National[]", value: US },
    STATES: { type: "State[]", value: STATES },
    HISTORY: { type: "Level[]", value: HISTORY },
    OVERSEAS: { type: "Level[]", value: OVERSEAS },
    HISTORY_NOTES: { value: HISTORY_NOTES },
    PROJECTION: { value: PROJECTION },
  },
});
console.log(US.at(-1), HISTORY_NOTES, PROJECTION);
