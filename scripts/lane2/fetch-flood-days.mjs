/**
 * High tide flood days at U.S. tide gauges.
 *
 * Source: NOAA CO-OPS Derived Product API, annual high tide flood counts
 *   https://api.tidesandcurrents.noaa.gov/dpapi/prod/
 * A flood day is one on which observed water level exceeded the NOS minor flood
 * threshold. The counts are nested: a day in modCount or majCount is also in
 * minCount, so minCount alone is the number of flood days. Years are calendar years.
 *
 * Gauges whose minor threshold sits well below the standard formula
 * (MLLW + 1.04 x tide range + 0.5 m) are reported separately and left out of
 * every average, because their counts are not comparable.
 *
 * The long-record set is every station with at least 8 years that are at least 90%
 * complete in both the first and last decades compared.
 *
 *   node scripts/lane2/fetch-flood-days.mjs
 */
import { fetchJson, mapLimit, today, writeDataModule } from "./lib.mjs";

const API = "https://api.tidesandcurrents.noaa.gov/dpapi/prod/webapi/htf/htf_annual.json";
const META = "https://api.tidesandcurrents.noaa.gov/mdapi/prod/webapi/stations";
const FIRST = [1956, 1965];
const LAST = [2016, 2025];
const DECADES = Array.from({ length: 7 }, (_, i) => [1956 + 10 * i, 1965 + 10 * i]);

const rows = (await fetchJson(API)).AnnualFloodCount;
const days = (r) => r.minCount;
if (rows.some((r) => r.modCount > r.minCount || r.majCount > r.modCount)) throw new Error("flood counts are no longer nested");
const complete = (r) => r.percent_completeness >= 90;
const round = (v, places = 2) => Math.round(v * 10 ** places) / 10 ** places;
const mean = (list) => (list.length ? list.reduce((s, x) => s + x, 0) / list.length : null);

const byStation = new Map();
for (const row of rows) {
  if (!byStation.has(row.stnId)) byStation.set(row.stnId, []);
  byStation.get(row.stnId).push(row);
}
const within = (list, [lo, hi]) => list.filter((r) => r.year >= lo && r.year <= hi && complete(r));
const long = [...byStation].filter(([, list]) => within(list, FIRST).length >= 8 && within(list, LAST).length >= 8);

const measured = await mapLimit(long, 4, async ([id, list]) => {
  const meta = (await fetchJson(`${META}/${id}.json`)).stations[0];
  // Both endpoints report feet above the station datum.
  const levels = await fetchJson(`${META}/${id}/floodlevels.json`);
  const datums = Object.fromEntries((await fetchJson(`${META}/${id}/datums.json`)).datums.map((d) => [d.name, d.value]));
  const offsetMeters = round((levels.nos_minor - (datums.MLLW + 1.04 * datums.GT)) * 0.3048 - 0.5);
  const decades = DECADES.map((range) => {
    const hit = within(list, range);
    return hit.length >= 5 ? round(mean(hit.map(days))) : null;
  });
  return { id, name: meta.name, state: meta.state, lat: round(Number(meta.lat), 3), lng: round(Number(meta.lng), 3), offsetMeters, decades };
});
const lowered = (s) => s.offsetMeters < -0.1;
const stations = measured.filter((s) => !lowered(s));
const excluded = measured.filter(lowered).sort((a, b) => b.decades.at(-1) - a.decades.at(-1));
const kept = long.filter(([id]) => stations.some((s) => s.id === id));
stations.sort((a, b) => b.decades.at(-1) - a.decades.at(-1));

const annual = [];
for (let year = 1950; year <= LAST[1]; year++) {
  const hit = kept.map(([, list]) => list.find((r) => r.year === year && complete(r))).filter(Boolean);
  annual.push({
    year,
    stations: hit.length,
    minor: round(mean(hit.map((r) => r.minCount - r.modCount))),
    moderate: round(mean(hit.map((r) => r.modCount - r.majCount))),
    major: round(mean(hit.map((r) => r.majCount))),
    total: round(mean(hit.map(days))),
  });
}

const decadeMean = (i) => round(mean(stations.map((s) => s.decades[i]).filter((v) => v !== null)));
writeDataModule("src/data/lane2/flood-days.data.ts", {
  script: "scripts/lane2/fetch-flood-days.mjs",
  types: `export type FloodYear = { year: number; stations: number; minor: number; moderate: number; major: number; total: number };
export type FloodStation = { id: string; name: string; state: string; lat: number; lng: number; offsetMeters: number; decades: (number | null)[] };
`,
  exports: {
    RETRIEVED: { value: today() },
    DECADE_LABELS: { type: "string[]", value: DECADES.map(([lo, hi]) => `${lo}–${hi}`) },
    ANNUAL: { type: "FloodYear[]", value: annual },
    STATIONS: { type: "FloodStation[]", value: stations },
    EXCLUDED: { type: "FloodStation[]", value: excluded },
    HEADLINE: {
      value: {
        allStations: byStation.size,
        longStations: stations.length,
        firstMean: decadeMean(0),
        lastMean: decadeMean(DECADES.length - 1),
        decadeMeans: DECADES.map((_, i) => decadeMean(i)),
        stationsUp: stations.filter((s) => s.decades.at(-1) > s.decades[0]).length,
      },
    },
  },
});
