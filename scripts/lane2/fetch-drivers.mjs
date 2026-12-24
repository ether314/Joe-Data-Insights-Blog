// Federal Highway Administration, Highway Statistics: licensed drivers by age (tables DL-220 and DL-20).
import { today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.fhwa.dot.gov/policyinformation/statistics";
const LAST = 2024;
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ").trim();
const tableRows = (html) => [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => strip(c[1])));
const num = (v) => (/^-?[\d,]+(\.\d+)?$/.test(v) ? Number(v.replace(/,/g, "")) : null);
/** Returns null when the year's page does not exist. */
const page = async (year, table) => {
  const res = await fetch(`${BASE}/${year}/${table}.cfm`, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${table} ${year}: ${res.status}`);
  return tableRows(await res.text());
};

// DL-220, thousands of drivers: male, female, total for each age column, 1963 onward.
const AGES = ["under16", "16", "17", "18", "19", "19under", "20", "21", "22", "23", "24", "20to24", "25to29", "30to34"];
const trend = (await page(LAST, "dl220")).filter((r) => /^(19|20)\d\d$/.test(r[0]));
// A few published totals are mistyped. Where a teenage total is more than 2% away from male plus female
// (small gaps are drivers of unknown sex), use the sum and record the cell.
const CORRECTED = [];
const COUNTS = trend.map((r) => {
  const year = Number(r[0]);
  const total = (age) => {
    const [male, female, published] = [0, 1, 2].map((i) => num(r[1 + AGES.indexOf(age) * 3 + i]));
    if (male === null || female === null || published === null) return published;
    if (Math.abs(male + female - published) <= 0.02 * published) return published;
    CORRECTED.push({ year, age: Number(age), published, used: male + female });
    return male + female;
  };
  return { year, age16: total("16"), age17: total("17"), age18: total("18"), age19: total("19"), all: num(r[r.length - 1]) };
});
if (COUNTS[0].year !== 1963 || COUNTS.at(-1).year !== LAST || COUNTS.some((r) => Object.values(r).some((v) => v === null))) throw new Error("DL-220 changed");

// DL-20: licensed drivers as a percent of each age group's population.
const KEYS = ["16", "17", "18", "19", "20-24", "25-29", "30-34", "35-39", "40-44", "45-49", "50-54", "55-59", "60-64", "65-69", "70-74", "75-79", "80-84", "85 AND OVER", "TOTAL"];
const RATES = [];
const MISSING = [];
for (let year = 2000; year <= LAST; year++) {
  const rows = await page(year, "dl20");
  if (!rows) {
    MISSING.push(year);
    continue;
  }
  const byAge = new Map(rows.filter((r) => r.length >= 10).map((r) => [r[0].replace(/[()]/g, "").toUpperCase(), r]));
  const rate = {};
  const male = {};
  const female = {};
  for (const key of KEYS) {
    const r = byAge.get(key);
    if (!r) throw new Error(`DL-20 ${year} has no row ${key}`);
    [male[key], female[key], rate[key]] = [num(r.at(-7)), num(r.at(-4)), num(r.at(-1))];
    if ([male[key], female[key], rate[key]].some((v) => v === null || v <= 0 || v > 115)) throw new Error(`DL-20 ${year} ${key}: ${r.join(" | ")}`);
  }
  // The two tables are compiled from the same reports, so their counts should agree.
  for (const age of ["16", "17", "18", "19"]) {
    const count = num(byAge.get(age).at(-3)) / 1000;
    const trendCount = COUNTS.find((c) => c.year === year)[`age${age}`];
    if (Math.abs(count - trendCount) / trendCount > 0.02) throw new Error(`${year} age ${age}: ${Math.round(count)} in DL-20, ${trendCount} in DL-220`);
  }
  RATES.push({ year, total: rate, male, female });
}

writeDataModule("src/data/lane2/drivers.data.ts", {
  script: "scripts/lane2/fetch-drivers.mjs",
  types: `/** Thousands of licensed drivers. */
export type DriverCount = { year: number; age16: number; age17: number; age18: number; age19: number; all: number };
/** Licensed drivers as a percent of the age group's population; TOTAL is ages 16 and over plus younger drivers. */
export type DriverRate = { year: number; total: Record<string, number>; male: Record<string, number>; female: Record<string, number> };`,
  exports: {
    RETRIEVED: { value: today() },
    COUNTS: { type: "DriverCount[]", value: COUNTS },
    CORRECTED: { type: "{ year: number; age: number; published: number; used: number }[]", value: CORRECTED },
    RATES: { type: "DriverRate[]", value: RATES },
    MISSING_YEARS: { type: "number[]", value: MISSING },
  },
});
