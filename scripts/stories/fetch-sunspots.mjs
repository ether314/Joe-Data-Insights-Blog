/**
 * NOAA's own monthly sunspot number for the last three solar cycles, from the Space Weather
 * Prediction Center (SWPC). No API key. NWS data are in the public domain unless noted
 * (https://www.weather.gov/disclaimer).
 *
 * The same file also has an `ssn` column going back to 1749. That is the international
 * sunspot number from WDC-SILSO, licensed CC BY-NC 4.0, so it may not be reused on a site
 * that carries ads. Only the `*_swpc_ssn` columns are read here; do not add the others.
 *
 * Cycle start dates come from NOAA too: cycle 23 from the NCEI table of minima and maxima
 * (given as a decimal year), cycles 24 and 25 from SWPC's sunspot page.
 *
 *   node scripts/stories/fetch-sunspots.mjs
 */
import { fetchJson, fetchText, writeData } from "./lib.mjs";

const COUNTS_URL = "https://services.swpc.noaa.gov/json/solar-cycle/observed-solar-cycle-indices.json";
const TABLE_URL =
  "https://www.ngdc.noaa.gov/stp/space-weather/solar-data/solar-indices/sunspot-numbers/cycle-data/table_cycle-dates_maximum-minimum.txt";
const PAGE_URL = "https://www.swpc.noaa.gov/phenomena/sunspotssolar-cycle";

const retrieved = new Date().toISOString().slice(0, 10);
const NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const isoMonth = (year, month) => `${year}-${String(month).padStart(2, "0")}`;

const [counts, table, page] = await Promise.all([fetchJson(COUNTS_URL), fetchText(TABLE_URL), fetchText(PAGE_URL)]);

const row23 = table.match(/^\s*23\s+(\d{4})(\.\d)\s/m);
if (!row23) throw new Error("cycle 23 is missing from the NCEI table");
const start23 = isoMonth(row23[1], Math.floor(Number(row23[2]) * 12) + 1);

const text = page.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const said = text.match(/Solar cycle 24 began in (\w+) (\d{4}), peaked in \w+ \d{4}, and ended in (\w+) (\d{4})/);
if (!said) throw new Error("the SWPC page no longer states when cycle 24 began and ended");
const named = (name, year) => {
  if (!NAMES.includes(name)) throw new Error(`not a month: ${name}`);
  return isoMonth(year, NAMES.indexOf(name) + 1);
};

const cycles = [
  { number: 23, start: start23 },
  { number: 24, start: named(said[1], said[2]) },
  { number: 25, start: named(said[3], said[4]) },
];

// -1 means "no value". The month of the run is still in progress, so it is left out.
const rows = counts
  .map((r) => [r["time-tag"], r.observed_swpc_ssn, r.smoothed_swpc_ssn >= 0 ? r.smoothed_swpc_ssn : null])
  .filter(([month, observed]) => observed >= 0 && month < retrieved.slice(0, 7));
if (rows.length < 300) throw new Error(`unexpected number of months: ${rows.length}`);

// One line per year keeps the file readable in a diff.
const years = new Map();
for (const row of rows) {
  const year = row[0].slice(0, 4);
  if (!years.has(year)) years.set(year, []);
  years.get(year).push(JSON.stringify(row));
}

writeData(
  "sunspots",
  "fetch-sunspots.mjs",
  `/** NOAA SWPC's own count. \`smoothed\` is its 13-month average, unknown for the latest six months. */
export type MonthRow = [month: string, observed: number, smoothed: number | null];

export const RETRIEVED = ${JSON.stringify(retrieved)};

export const SOURCE_URL = ${JSON.stringify(COUNTS_URL)};

export const CYCLE_STARTS = [
${cycles.map((c) => `  { number: ${c.number}, start: ${JSON.stringify(c.start)} },`).join("\n")}
];

export const MONTHLY: MonthRow[] = [
${[...years.values()].map((lines) => `${lines.join(",")},`).join("\n")}
];
`,
);
