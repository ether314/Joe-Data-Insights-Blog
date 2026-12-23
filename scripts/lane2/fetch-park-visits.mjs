/**
 * Recreation visits to National Park Service sites, 1979-2025.
 *
 * Source: NPS Visitor Use Statistics (IRMA stats service), every reporting site
 *   https://www.nps.gov/subjects/socialscience/visitor-use-statistics-dashboard.htm
 *
 * A "recreation visit" is an entry, not a person. The service returns monthly rows
 * per site; only recreation visits are used here.
 *
 *   node scripts/lane2/fetch-park-visits.mjs
 */
import { fetchJson, mapLimit, today, writeDataModule } from "./lib.mjs";

const API = "https://irmaservices.nps.gov/v3/rest/stats/visitation";
const FIRST = 1979;
const LAST = 2025;
const years = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);

const byYear = new Map(
  await mapLimit(years, 4, async (year) => {
    const rows = await fetchJson(`${API}?startMonth=1&startYear=${year}&endMonth=12&endYear=${year}&unitCodes=`);
    const sites = new Map();
    for (const r of rows) {
      const site = sites.get(r.UnitCode) ?? { code: r.UnitCode, name: r.UnitName, months: Array(12).fill(0) };
      site.months[r.Month - 1] += r.RecreationVisitors;
      sites.set(r.UnitCode, site);
    }
    const list = [...sites.values()].map((s) => ({ ...s, visits: s.months.reduce((a, b) => a + b, 0) }));
    return [year, list.sort((a, b) => b.visits - a.visits)];
  }),
);

/** The short suffix NPS puts in a site name, mapped to a plain designation group. */
function designation(name) {
  if (/^Wolf Trap/.test(name)) return "Other";
  if (/\bNP\b|National Park of/.test(name)) return "National Park";
  if (/\bNRA\b/.test(name)) return "National Recreation Area";
  if (/\bPKWY\b/.test(name)) return "National Parkway";
  if (/\b(NMEM|MEM)\b/.test(name)) return "Memorial";
  if (/\bNS\b/.test(name)) return "National Seashore";
  if (/\bNHP\b/.test(name)) return "National Historical Park";
  if (/\bNHS\b/.test(name)) return "National Historic Site";
  if (/\bNM\b/.test(name)) return "National Monument";
  return "Other";
}

const sum = (list) => list.reduce((a, b) => a + b, 0);
const round = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;
/** How many of the busiest sites it takes to reach half of all visits. */
function sitesForHalf(list, total) {
  let running = 0;
  return list.findIndex((s) => (running += s.visits) >= total / 2) + 1;
}

const annual = years.map((year) => {
  const list = byYear.get(year);
  const total = sum(list.map((s) => s.visits));
  return {
    year,
    visits: total,
    sites: list.filter((s) => s.visits > 0).length,
    sitesForHalf: sitesForHalf(list, total),
    top10Share: round((100 * sum(list.slice(0, 10).map((s) => s.visits))) / total),
    nationalParkShare: round((100 * sum(list.filter((s) => designation(s.name) === "National Park").map((s) => s.visits))) / total),
  };
});

const latest = byYear.get(LAST).filter((s) => s.visits > 0);
const total = sum(latest.map((s) => s.visits));
const previous = new Map(byYear.get(2019).map((s) => [s.code, s.visits]));
const sites = latest.map((s) => ({
  code: s.code,
  name: s.name,
  designation: designation(s.name),
  visits: s.visits,
  visits2019: previous.get(s.code) ?? null,
  months: s.months,
}));

const designations = [...new Set(sites.map((s) => s.designation))]
  .map((name) => {
    const list = sites.filter((s) => s.designation === name);
    return { name, sites: list.length, visits: sum(list.map((s) => s.visits)) };
  })
  .sort((a, b) => b.visits - a.visits);

const monthly = Array.from({ length: 12 }, (_, m) => ({
  month: m + 1,
  y2025: sum(byYear.get(2025).map((s) => s.months[m])),
}));

/**
 * Sites with visits in both of two years, so a newly counted site cannot move the
 * comparison. (The Appalachian Trail, for one, first appears in 2025.)
 */
function sameSites(from, to) {
  const before = new Map(byYear.get(from).filter((s) => s.visits > 0).map((s) => [s.code, s]));
  const pairs = byYear.get(to).filter((s) => s.visits > 0 && before.has(s.code)).map((s) => [before.get(s.code), s]);
  const then = pairs.map(([a]) => a).sort((a, b) => b.visits - a.visits);
  const now = pairs.map(([, b]) => b).sort((a, b) => b.visits - a.visits);
  const totalThen = sum(then.map((s) => s.visits));
  const totalNow = sum(now.map((s) => s.visits));
  return {
    sites: pairs.length,
    then: totalThen,
    now: totalNow,
    halfThen: sitesForHalf(then, totalThen),
    halfNow: sitesForHalf(now, totalNow),
    months: Array.from({ length: 12 }, (_, m) => ({ month: m + 1, then: sum(then.map((s) => s.months[m])), now: sum(now.map((s) => s.months[m])) })),
  };
}

const seenIn2024 = new Set(byYear.get(2024).map((s) => s.code));
const newSites = latest.filter((s) => !seenIn2024.has(s.code)).map((s) => ({ name: s.name, visits: s.visits }));
const emptyOctober = (year) => byYear.get(year).filter((s) => s.visits > 0 && s.months[9] === 0).length;
const stonewall = (year) => byYear.get(year).find((s) => s.name === "Stonewall NM").months[5];

// Share of all visits held by the busiest N sites, for a concentration curve.
let running = 0;
const curve = sites.map((s, i) => ({ sites: i + 1, share: round((100 * (running += s.visits)) / total, 2) }));

writeDataModule("src/data/lane2/park-visits.data.ts", {
  script: "scripts/lane2/fetch-park-visits.mjs",
  types: `export type ParkYear = { year: number; visits: number; sites: number; sitesForHalf: number; top10Share: number; nationalParkShare: number };
export type ParkSite = { code: string; name: string; designation: string; visits: number; visits2019: number | null; months: number[] };`,
  exports: {
    RETRIEVED: { value: today() },
    ANNUAL: { type: "ParkYear[]", value: annual },
    SITES: { type: "ParkSite[]", value: sites },
    DESIGNATIONS: { value: designations },
    MONTHLY: { value: monthly },
    SINCE_2024: { value: sameSites(2024, LAST) },
    SINCE_2019: { value: sameSites(2019, LAST) },
    SINCE_FIRST: { value: sameSites(FIRST, LAST) },
    NEW_SITES: { value: newSites },
    EMPTY_OCTOBER: { value: { y2024: emptyOctober(2024), y2025: emptyOctober(2025) } },
    STONEWALL_JUNE: { value: { y2024: stonewall(2024), y2025: stonewall(2025) } },
    CURVE: { value: curve },
    HEADLINE: { value: { year: LAST, visits: total, sites: sites.length, sitesForHalf: sitesForHalf(latest, total) } },
  },
});
