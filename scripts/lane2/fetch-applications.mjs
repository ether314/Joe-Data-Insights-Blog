// U.S. Census Bureau Business Formation Statistics: applications for new employer identification numbers.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const URL = "https://www.census.gov/econ/bfs/csv/bfs_monthly.csv";
const FIRST = 2005; // first full calendar year
const SECTORS = {
  NAICSRET: "Retail trade", NAICS54: "Professional and technical services", NAICS81: "Other services",
  NAICSTW: "Transportation and warehousing", NAICS23: "Construction", NAICS72: "Accommodation and food", NAICS56: "Administrative and support",
  NAICS62: "Health care and social assistance", NAICS53: "Real estate", NAICS71: "Arts and recreation", NAICS52: "Finance and insurance",
  NAICS61: "Education", NAICS51: "Information", NAICS42: "Wholesale trade", NAICSMNF: "Manufacturing",
};

const rows = (await fetchText(URL)).trim().split(/\r?\n/).map((l) => l.split(","));
const head = rows[0];
const at = (name) => head.indexOf(name);
const table = new Map(rows.slice(1).map((r) => [[r[at("sa")], r[at("naics_sector")], r[at("series")], r[at("geo")], r[at("year")]].join("|"), r.slice(at("jan"), at("jan") + 12).map((v) => (/^\d+$/.test(v) ? Number(v) : null))]));
const months = (sa, sector, series, geo, year) => {
  const found = table.get([sa, sector, series, geo, year].join("|"));
  if (!found) throw new Error(`no row ${sa} ${sector} ${series} ${geo} ${year}`);
  return found;
};
const total = (values, count) => {
  const part = values.slice(0, count);
  if (part.some((v) => v === null)) throw new Error("a month is missing");
  return part.reduce((a, b) => a + b, 0);
};

const latestYear = Math.max(...rows.slice(1).map((r) => Number(r[at("year")])));
const latestMonths = months("U", "TOTAL", "BA_BA", "US", latestYear).filter((v) => v !== null).length;
const LAST = latestMonths === 12 ? latestYear : latestYear - 1;

// Calendar-year totals are sums of the unadjusted monthly counts.
const YEARS = [];
for (let year = FIRST; year <= latestYear; year++) {
  const count = year > LAST ? latestMonths : 12;
  const value = (series) => total(months("U", "TOTAL", series, "US", year), count);
  YEARS.push({ year, months: count, all: value("BA_BA"), likely: value("BA_HBA"), wages: value("BA_WBA"), sameMonths: total(months("U", "TOTAL", "BA_BA", "US", year), latestMonths), sameLikely: total(months("U", "TOTAL", "BA_HBA", "US", year), latestMonths), sameWages: total(months("U", "TOTAL", "BA_WBA", "US", year), latestMonths) });
}

const MONTHLY = [];
for (let year = FIRST; year <= latestYear; year++) {
  const all = months("A", "TOTAL", "BA_BA", "US", year);
  const likely = months("A", "TOTAL", "BA_HBA", "US", year);
  all.forEach((v, i) => v !== null && MONTHLY.push({ month: `${year}-${String(i + 1).padStart(2, "0")}`, all: v, likely: likely[i] }));
}

const SECTOR_ROWS = Object.entries(SECTORS).map(([code, name]) => ({ name, then: total(months("U", code, "BA_BA", "US", 2019), 12), now: total(months("U", code, "BA_BA", "US", LAST), 12) }));
const STATE_CODES = [...new Set(rows.slice(1).map((r) => r[at("geo")]))].filter((g) => !["US", "MW", "NO", "SO", "WE", "PR"].includes(g));
const STATES = STATE_CODES.map((code) => ({ code, then: total(months("U", "TOTAL", "BA_BA", code, 2019), 12), now: total(months("U", "TOTAL", "BA_BA", code, LAST), 12) }));
if (STATES.length !== 51) throw new Error(`${STATES.length} states`);

writeDataModule("src/data/lane2/applications.data.ts", {
  script: "scripts/lane2/fetch-applications.mjs",
  types: `/** all: every business application; likely: high-propensity applications; wages: applications with a planned first wage date. The same* fields cover January to LATEST_MONTHS of each year. */
export type ApplicationYear = { year: number; months: number; all: number; likely: number; wages: number; sameMonths: number; sameLikely: number; sameWages: number };`,
  exports: {
    RETRIEVED: { value: today() },
    LAST_FULL_YEAR: { value: LAST },
    LATEST_YEAR: { value: latestYear },
    LATEST_MONTHS: { value: latestMonths },
    YEARS: { type: "ApplicationYear[]", value: YEARS },
    MONTHLY: { type: "{ month: string; all: number; likely: number | null }[]", value: MONTHLY },
    SECTORS: { type: "{ name: string; then: number; now: number }[]", value: SECTOR_ROWS },
    STATES: { type: "{ code: string; then: number; now: number }[]", value: STATES },
  },
});
