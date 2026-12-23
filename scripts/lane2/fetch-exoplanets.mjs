/**
 * Confirmed exoplanets and how they were found.
 *
 * Source: NASA Exoplanet Archive, Planetary Systems Composite Parameters table
 *   https://exoplanetarchive.ipac.caltech.edu/docs/pscp_about.html
 *
 * The composite table fills some planet sizes by calculation from mass. Those are
 * excluded here: sizes are used only when a published measurement is cited.
 *
 *   node scripts/lane2/fetch-exoplanets.mjs
 */
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const TAP = "https://exoplanetarchive.ipac.caltech.edu/TAP/sync";
const query = "select disc_year,discoverymethod,disc_facility,disc_refname,pl_orbper,pl_rade,pl_rade_reflink,sy_dist,tran_flag,pl_radelim from pscomppars";
const rows = await fetchJson(`${TAP}?${new URLSearchParams({ query, format: "json" })}`);

const METHODS = ["Transit", "Radial Velocity", "Microlensing", "Imaging"];
const method = (r) => (METHODS.includes(r.discoverymethod) ? r.discoverymethod : "Other");
const calculated = (r) => /calculated/i.test(r.pl_rade_reflink ?? "");
// A size counts only if it is a value (not a limit) for a planet seen to transit.
const measured = (r) => r.pl_rade != null && r.tran_flag === 1 && r.pl_radelim === 0 && !calculated(r);
const median = (list) => {
  const s = list.filter((v) => v != null).sort((a, b) => a - b);
  return s.length ? Math.round(s[Math.floor(s.length / 2)] * 100) / 100 : null;
};
const count = (list, key) => {
  const map = new Map();
  for (const item of list) map.set(key(item), (map.get(key(item)) ?? 0) + 1);
  return [...map].sort((a, b) => b[1] - a[1]);
};

const groups = [...METHODS, "Other"];
const years = [...new Set(rows.map((r) => r.disc_year))].sort((a, b) => a - b);
const annual = years.map((year) => {
  const list = rows.filter((r) => r.disc_year === year);
  return { year, total: list.length, ...Object.fromEntries(groups.map((g) => [g, list.filter((r) => method(r) === g).length])) };
});

const methods = groups.map((name) => {
  const list = rows.filter((r) => method(r) === name);
  return {
    name,
    planets: list.length,
    periodDays: median(list.map((r) => r.pl_orbper)),
    periodKnown: list.filter((r) => r.pl_orbper != null).length,
    distanceParsecs: median(list.map((r) => r.sy_dist)),
    radiusEarths: median(list.filter(measured).map((r) => r.pl_rade)),
    radiusKnown: list.filter(measured).length,
    periodMin: Math.min(...list.map((r) => r.pl_orbper).filter((v) => v != null)),
    periodMax: Math.max(...list.map((r) => r.pl_orbper).filter((v) => v != null)),
  };
});

// Orbital period (days) against measured radius (Earth radii), in factor-of-ten and factor-of-two style bins.
const PERIOD_EDGES = [0, 1, 3, 10, 30, 100, 300, 1000, 10000, Infinity];
const RADIUS_EDGES = [0, 1, 1.5, 2, 3, 5, 8, 12, Infinity];
const bin = (edges, value) => edges.findIndex((edge, i) => value >= edge && value < edges[i + 1]);
const grid = {};
for (const g of ["All", ...groups]) grid[g] = Array.from({ length: RADIUS_EDGES.length - 1 }, () => Array(PERIOD_EDGES.length - 1).fill(0));
let plotted = 0;
for (const r of rows) {
  if (r.pl_orbper == null || !measured(r)) continue;
  const x = bin(PERIOD_EDGES, r.pl_orbper);
  const y = bin(RADIUS_EDGES, r.pl_rade);
  grid.All[y][x] += 1;
  grid[method(r)][y][x] += 1;
  plotted += 1;
}

const facility = count(rows, (r) => r.disc_facility).slice(0, 10).map(([name, planets]) => ({ name, planets }));
const stripRef = (html) => (html ?? "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").trim();
const bigBatches = [2014, 2016].map((year) => {
  const list = rows.filter((r) => r.disc_year === year);
  const [ref, planets] = count(list, (r) => stripRef(r.disc_refname))[0];
  return { year, planets: list.length, largestRef: ref, largestRefPlanets: planets };
});

writeDataModule("src/data/lane2/exoplanets.data.ts", {
  script: "scripts/lane2/fetch-exoplanets.mjs",
  types: `export type PlanetYear = { year: number; total: number; Transit: number; "Radial Velocity": number; Microlensing: number; Imaging: number; Other: number };
export type MethodSummary = { name: string; planets: number; periodDays: number | null; periodKnown: number; distanceParsecs: number | null; radiusEarths: number | null; radiusKnown: number; periodMin: number; periodMax: number };
`,
  exports: {
    RETRIEVED: { value: today() },
    ANNUAL: { type: "PlanetYear[]", value: annual },
    METHODS: { type: "MethodSummary[]", value: methods },
    FACILITIES: { type: "{ name: string; planets: number }[]", value: facility },
    PERIOD_EDGES: { type: "number[]", value: PERIOD_EDGES.slice(0, -1) },
    RADIUS_EDGES: { type: "number[]", value: RADIUS_EDGES.slice(0, -1) },
    GRID: { type: "Record<string, number[][]>", value: grid },
    BIG_BATCHES: { type: "{ year: number; planets: number; largestRef: string; largestRefPlanets: number }[]", value: bigBatches },
    HEADLINE: {
      value: {
        planets: rows.length,
        plotted,
        radiusCalculated: rows.filter((r) => r.pl_rade != null && calculated(r)).length,
        earthSize: rows.filter((r) => measured(r) && r.pl_rade <= 1.25).length,
      },
    },
  },
});
