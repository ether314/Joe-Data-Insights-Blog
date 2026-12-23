/**
 * U.S. tornado records by damage rating, 1950-2025.
 *
 * Source: NOAA Storm Prediction Center, "actual tornadoes" file (one row per tornado)
 *   https://www.spc.noaa.gov/wcm/
 *
 * Coverage here is the 48 contiguous states and D.C.; a tornado that crosses a
 * border is counted once, in its touchdown state. Rating -9 is "unrated" (EF-unknown
 * in recent years). NOAA researchers describe EF-unknown as a stand-in for ratings
 * that would otherwise be EF0, so the two are grouped.
 *
 *   node scripts/lane2/fetch-tornadoes.mjs
 */
import { fetchText, today, writeDataModule } from "./lib.mjs";

const URL_CSV = "https://www.spc.noaa.gov/wcm/data/1950-2025_actual_tornadoes.csv";
const [header, ...lines] = (await fetchText(URL_CSV)).trim().split(/\r?\n/);
const columns = header.split(",");
const rows = lines.map((line) => {
  const cells = line.split(",");
  if (cells.length !== columns.length) throw new Error(`unexpected row: ${line}`);
  return Object.fromEntries(columns.map((c, i) => [c, cells[i]]));
});
if (rows.some((r) => r.sg !== "1")) throw new Error("file is no longer one row per tornado");

const OUTSIDE = new Set(["AK", "HI", "PR", "VI"]);
const tornadoes = rows
  .filter((r) => !OUTSIDE.has(r.st))
  .map((r) => ({ year: Number(r.yr), month: Number(r.mo), date: r.date, state: r.st, rating: Number(r.mag), deaths: Number(r.fat), filled: r.fc === "1" }));

const GROUPS = { ef0: (r) => r === 0 || r === -9, ef1: (r) => r === 1, ef2: (r) => r === 2, ef3: (r) => r === 3, ef45: (r) => r >= 4 };
const round = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;
const between = (list, from, to) => list.filter((t) => t.year >= from && t.year <= to);
const groups = (list, years = 1) => Object.fromEntries(Object.entries(GROUPS).map(([k, f]) => [k, round(list.filter((t) => f(t.rating)).length / years)]));
/** Number of EF1-or-stronger tornadoes on each calendar day (Central Standard Time). */
const perDay = (list) => {
  const days = new Map();
  for (const t of list) if (t.rating >= 1) days.set(t.date, (days.get(t.date) ?? 0) + 1);
  return [...days.values()];
};
const sum = (list) => list.reduce((a, b) => a + b, 0);

const last = Math.max(...tornadoes.map((t) => t.year));
const annual = Array.from({ length: last - 1949 }, (_, i) => 1950 + i).map((year) => {
  const list = between(tornadoes, year, year);
  return { year, ...groups(list), total: list.length, unrated: list.filter((t) => t.rating === -9).length, deaths: sum(list.map((t) => t.deaths)) };
});

const starts = [1956, 1966, 1976, 1986, 1996, 2006, 2016];
const decades = starts.map((from) => {
  const to = from + 9;
  const list = between(tornadoes, from, to);
  const days = perDay(list);
  return {
    label: `${from}–${to}`,
    ...groups(list, 10),
    total: round(list.length / 10),
    ef1plus: round(list.filter((t) => t.rating >= 1).length / 10),
    ef2plus: round(list.filter((t) => t.rating >= 2).length / 10),
    unrated: round(list.filter((t) => t.rating === -9).length / 10),
    daysEf1: round(days.length / 10),
    daysAny: round(new Set(list.map((t) => t.date)).size / 10),
    bigDayShare: round((100 * sum(days.filter((n) => n >= 10))) / sum(days)),
  };
});

const [first, latest] = [starts[0], starts.at(-1)];
const decade = (from) => between(tornadoes, from, from + 9);
const months = Array.from({ length: 12 }, (_, i) => {
  const count = (from, min) => round(decade(from).filter((t) => t.month === i + 1 && (min === null || t.rating >= min)).length / 10);
  return { month: i + 1, firstAll: count(first, null), lastAll: count(latest, null), firstEf1: count(first, 1), lastEf1: count(latest, 1) };
});
const states = [...new Set(tornadoes.map((t) => t.state))].sort().map((state) => {
  const count = (from, min) => round(decade(from).filter((t) => t.state === state && (min === null || t.rating >= min)).length / 10);
  return { state, firstAll: count(first, null), lastAll: count(latest, null), firstEf1: count(first, 1), lastEf1: count(latest, 1) };
});

const recent = between(tornadoes, last - 29, last);
const deathsByRating = Object.entries(GROUPS).map(([key, f]) => {
  const list = recent.filter((t) => f(t.rating));
  return { key, tornadoes: list.length, deaths: sum(list.map((t) => t.deaths)) };
});

writeDataModule("src/data/lane2/tornadoes.data.ts", {
  script: "scripts/lane2/fetch-tornadoes.mjs",
  types: `export type TornadoYear = { year: number; ef0: number; ef1: number; ef2: number; ef3: number; ef45: number; total: number; unrated: number; deaths: number };
export type TornadoDecade = { label: string; ef0: number; ef1: number; ef2: number; ef3: number; ef45: number; total: number; ef1plus: number; ef2plus: number; unrated: number; daysEf1: number; daysAny: number; bigDayShare: number };
export type TornadoPlace = { firstAll: number; lastAll: number; firstEf1: number; lastEf1: number };`,
  exports: {
    RETRIEVED: { value: today() },
    SOURCE_URL: { value: URL_CSV },
    ANNUAL: { type: "TornadoYear[]", value: annual },
    DECADES: { type: "TornadoDecade[]", value: decades },
    MONTHS: { type: "(TornadoPlace & { month: number })[]", value: months },
    STATES: { type: "(TornadoPlace & { state: string })[]", value: states },
    DEATHS_BY_RATING: { value: deathsByRating },
    HEADLINE: { value: { lastYear: last, deathsFrom: last - 29, records: tornadoes.length, filledRatings: tornadoes.filter((t) => t.filled).length } },
  },
});
