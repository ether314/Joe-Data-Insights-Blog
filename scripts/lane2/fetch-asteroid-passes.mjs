/**
 * Asteroid passes inside the Moon's distance, and how late they were first seen.
 *
 * Sources (no API key):
 *   JPL SBDB Close-Approach Data API   https://ssd-api.jpl.nasa.gov/doc/cad.html
 *   JPL SBDB Query API (first_obs)     https://ssd-api.jpl.nasa.gov/doc/sbdb_query.html
 *   CNEOS discoveries by survey        https://cneos.jpl.nasa.gov/stats/site_all.html
 *
 * The passes are limited to closest approaches up to CUTOFF so that the year in
 * progress is a stated partial year, never a mix of observed and predicted passes.
 *
 *   node scripts/lane2/fetch-asteroid-passes.mjs
 */
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const FIRST_YEAR = 2000;
const CUTOFF = "2026-12-22";
const FOCUS_YEAR = Number(CUTOFF.slice(0, 4));
const AU_KM = 149_597_870.7;
const LD_KM = 384_400; // mean Earth–Moon distance
const GEO_RADIUS_KM = 42_164; // geostationary orbit, measured from Earth's center

const CAD_URL = `https://ssd-api.jpl.nasa.gov/cad.api?date-min=${FIRST_YEAR}-01-01&date-max=${CUTOFF}&dist-max=1LD&sort=date`;
const NEO_URL = "https://ssd-api.jpl.nasa.gov/sbdb_query.api?fields=pdes,first_obs,last_obs&sb-group=neo";
const SURVEY_URL = "https://cneos.jpl.nasa.gov/stats/site_all.json";

const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const isoDate = (calendar) => {
  const [y, m, d] = calendar.split(" ")[0].split("-");
  return `${y}-${String(MONTHS[m]).padStart(2, "0")}-${d}`;
};
const dayDiff = (a, b) => Math.round((Date.parse(a) - Date.parse(b)) / 86_400_000);
/** CNEOS size relation: d(km) = 10^(3.1236 − 0.5·log10(albedo) − 0.2·H) */
const diameterM = (h, albedo) => 1000 * 10 ** (3.1236 - 0.5 * Math.log10(albedo) - 0.2 * h);
const median = (values) => {
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};
const round = (x, digits = 0) => Number(x.toFixed(digits));

const BUCKETS = [
  { key: "after", test: (lead) => lead < 0 },
  { key: "sameDay", test: (lead) => lead === 0 },
  { key: "oneToTwo", test: (lead) => lead >= 1 && lead <= 2 },
  { key: "threeToSeven", test: (lead) => lead >= 3 && lead <= 7 },
  { key: "eightToThirty", test: (lead) => lead >= 8 && lead <= 30 },
  { key: "overThirty", test: (lead) => lead > 30 },
];

const [cad, neo, surveys] = await Promise.all([fetchJson(CAD_URL), fetchJson(NEO_URL), fetchJson(SURVEY_URL)]);
const column = Object.fromEntries(cad.fields.map((name, i) => [name, i]));
const firstObs = new Map(neo.data.map(([pdes, first]) => [pdes, first]));
const lastObs = new Map(neo.data.map(([pdes, , last]) => [pdes, last]));

const passes = cad.data.map((row) => {
  const des = row[column.des];
  const first = firstObs.get(des);
  if (!first) throw new Error(`no first_obs for ${des}`);
  const date = isoDate(row[column.cd]);
  return {
    des,
    date,
    year: Number(date.slice(0, 4)),
    km: Number(row[column.dist]) * AU_KM,
    minKm: Number(row[column.dist_min]) * AU_KM,
    maxKm: Number(row[column.dist_max]) * AU_KM,
    lastObserved: lastObs.get(des),
    h: Number(row[column.h]),
    speed: Number(row[column.v_rel]),
    lead: dayDiff(date, first),
  };
});

const passesByYear = [];
for (let year = FIRST_YEAR; year <= FOCUS_YEAR; year++) {
  const inYear = passes.filter((p) => p.year === year);
  const entry = { year, passes: inYear.length };
  for (const bucket of BUCKETS) entry[bucket.key] = inYear.filter((p) => bucket.test(p.lead)).length;
  passesByYear.push(entry);
}

const focus = passes.filter((p) => p.year === FOCUS_YEAR);
// Passes not observed on this visit: the orbit rests on observations that ended long before.
const notObserved = focus
  .filter((p) => p.lead > 0 && dayDiff(p.date, p.lastObserved) > 300)
  .map((p) => ({ des: p.des, lastObserved: p.lastObserved, lowLd: round(p.minKm / LD_KM, 2), highLd: round(p.maxKm / LD_KM, 2) }));
const focusRows = focus.map((p) => ({
  des: p.des,
  date: p.date,
  km: Math.round(p.km),
  ld: round(p.km / LD_KM, 3),
  sizeM: round(diameterM(p.h, 0.14), 1),
  speed: round(p.speed, 1),
  lead: p.lead,
}));

const nearest = focusRows.reduce((a, b) => (b.km < a.km ? b : a));
const largest = focusRows.reduce((a, b) => (b.sizeM > a.sizeM ? b : a));
const focusEntry = passesByYear.at(-1);
const late = focusEntry.after + focusEntry.sameDay + focusEntry.oneToTwo;

const headline = {
  focusYear: FOCUS_YEAR,
  cutoff: CUTOFF,
  passes: focus.length,
  after: focusEntry.after,
  afterPct: Math.round((100 * focusEntry.after) / focus.length),
  lateCount: late,
  latePct: Math.round((100 * late) / focus.length),
  weekOrMore: focusEntry.eightToThirty + focusEntry.overThirty,
  certainWithinLd: focus.filter((p) => p.maxKm <= LD_KM * 1.001).length,
  insideGeo: focus.filter((p) => p.km < GEO_RADIUS_KM).length,
  medianSizeM: round(median(focus.map((p) => diameterM(p.h, 0.14))), 1),
  medianSizeLowM: round(median(focus.map((p) => diameterM(p.h, 0.25))), 1),
  medianSizeHighM: round(median(focus.map((p) => diameterM(p.h, 0.05))), 1),
  over25m: focus.filter((p) => diameterM(p.h, 0.14) > 25).length,
  over25mDark: focus.filter((p) => diameterM(p.h, 0.05) > 25).length,
  nearest,
  largest,
};

const SURVEY_GROUPS = ["Catalina", "Pan-STARRS", "ATLAS", "Bok NEO Survey", "LINEAR", "Spacewatch"];
const surveyYears = [];
for (let year = FIRST_YEAR; year <= FOCUS_YEAR; year++) {
  const entry = { year, total: 0, Other: 0 };
  for (const name of SURVEY_GROUPS) entry[name] = 0;
  for (const survey of surveys[1]) {
    const count = new Map(survey.data).get(year) ?? 0;
    entry[SURVEY_GROUPS.includes(survey.name) ? survey.name : "Other"] += count;
    entry.total += count;
  }
  surveyYears.push(entry);
}

writeDataModule("src/data/lane2/asteroid-passes.data.ts", {
  script: "scripts/lane2/fetch-asteroid-passes.mjs",
  types: `export type PassYear = { year: number; passes: number; after: number; sameDay: number; oneToTwo: number; threeToSeven: number; eightToThirty: number; overThirty: number };
export type Pass = { des: string; date: string; km: number; ld: number; sizeM: number; speed: number; lead: number };
export type SurveyYear = { year: number; total: number; Other: number; Catalina: number; "Pan-STARRS": number; ATLAS: number; "Bok NEO Survey": number; LINEAR: number; Spacewatch: number };
`,
  exports: {
    RETRIEVED: { value: today() },
    SURVEY_DATA_DATE: { value: surveys[0].dataDate },
    HEADLINE: { value: headline },
    PASSES_BY_YEAR: { type: "PassYear[]", value: passesByYear },
    FOCUS_PASSES: { type: "Pass[]", value: focusRows },
    NOT_OBSERVED: { type: "{ des: string; lastObserved: string; lowLd: number; highLd: number }[]", value: notObserved },
    SURVEY_YEARS: { type: "SurveyYear[]", value: surveyYears },
  },
});
console.log(headline);
