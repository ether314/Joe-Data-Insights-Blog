/**
 * Are earthquakes getting more frequent, or are we recording more of them?
 *
 * Sources (no API key):
 *   USGS ANSS ComCat, FDSN event count   https://earthquake.usgs.gov/fdsnws/event/1/
 *   EarthScope FDSN station service      https://service.earthscope.org/fdsnws/station/1/
 *
 * Complete calendar years only. Event type is restricted to "earthquake" so that
 * quarry blasts and explosions do not inflate the small-magnitude counts.
 *
 *   node scripts/lane2/fetch-earthquake-counts.mjs
 */
import { fetchText, mapLimit, today, writeDataModule } from "./lib.mjs";

const FIRST_YEAR = 1973;
const LAST_YEAR = 2025;
const HISTORY_FIRST_YEAR = 1900;
const THRESHOLDS = [2.5, 4, 5, 6, 7];
const CURVE_MAGNITUDES = [2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5];
const EARLY = [1973, 1982];
// Digital broadband deployments only become representative around 1990.
const STATION_BASELINE_YEAR = 1990;
const RECENT = [2016, 2025];

const COUNT = "https://earthquake.usgs.gov/fdsnws/event/1/count?eventtype=earthquake";
const count = async (firstYear, lastYear, magnitude) =>
  Number(await fetchText(`${COUNT}&starttime=${firstYear}-01-01&endtime=${lastYear}-12-31T23:59:59.999&minmagnitude=${magnitude}`));

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const mean = (values) => values.reduce((s, x) => s + x, 0) / values.length;
const round = (x, digits = 0) => Number(x.toFixed(digits));

const annual = await mapLimit(range(FIRST_YEAR, LAST_YEAR), 3, async (year) => {
  const values = [];
  for (const magnitude of THRESHOLDS) values.push(await count(year, year, magnitude));
  return { year, m25: values[0], m4: values[1], m5: values[2], m6: values[3], m7: values[4] };
});

const historyM7 = await mapLimit(range(HISTORY_FIRST_YEAR, LAST_YEAR), 4, async (year) => ({
  year,
  m7: await count(year, year, 7),
}));

const curve = await mapLimit(CURVE_MAGNITUDES, 3, async (magnitude) => ({
  magnitude,
  early: round((await count(...EARLY, magnitude)) / (EARLY[1] - EARLY[0] + 1), 1),
  recent: round((await count(...RECENT, magnitude)) / (RECENT[1] - RECENT[0] + 1), 1),
}));

const stations = await mapLimit(range(FIRST_YEAR, LAST_YEAR), 2, async (year) => {
  const text = await fetchText(
    `https://service.earthscope.org/fdsnws/station/1/query?level=station&channel=BHZ&startbefore=${year}-07-01&endafter=${year}-07-01&format=text`,
  );
  const ids = new Set(
    text
      .split("\n")
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => line.split("|").slice(0, 2).join(".")),
  );
  return { year, stations: ids.size };
});

// How the M6+ events in each decade were measured (the yardstick changed).
const magnitudeTypes = async ([a, b]) => {
  const csv = await fetchText(
    `https://earthquake.usgs.gov/fdsnws/event/1/query?format=csv&eventtype=earthquake&starttime=${a}-01-01&endtime=${b}-12-31T23:59:59.999&minmagnitude=6`,
  );
  const [header, ...lines] = csv.trim().split("\n");
  const index = header.split(",").indexOf("magType");
  // magType sits before the first quoted column, so a plain split is safe here.
  const types = lines.map((line) => line.split(",")[index].toLowerCase());
  const share = (match) => Math.round((100 * types.filter(match).length) / types.length);
  return {
    events: types.length,
    surfaceWavePct: share((t) => t === "ms"),
    bodyWavePct: share((t) => t === "mb"),
    momentPct: share((t) => t.startsWith("mw")),
  };
};
const earlyTypes = await magnitudeTypes(EARLY);
const recentTypes = await magnitudeTypes(RECENT);

const decade = (key, [a, b]) => round(mean(annual.filter((r) => r.year >= a && r.year <= b).map((r) => r[key])));
const byM6 = [...annual].sort((a, b) => a.m6 - b.m6);
const peakStations = stations.reduce((a, b) => (b.stations > a.stations ? b : a));

const headline = {
  firstYear: FIRST_YEAR,
  lastYear: LAST_YEAR,
  earlyLabel: `${EARLY[0]}–${EARLY[1]}`,
  recentLabel: `${RECENT[0]}–${RECENT[1]}`,
  early: { m25: decade("m25", EARLY), m4: decade("m4", EARLY), m5: decade("m5", EARLY), m6: decade("m6", EARLY), m7: decade("m7", EARLY) },
  recent: { m25: decade("m25", RECENT), m4: decade("m4", RECENT), m5: decade("m5", RECENT), m6: decade("m6", RECENT), m7: decade("m7", RECENT) },
  quietestM6: { year: byM6[0].year, count: byM6[0].m6 },
  busiestM6: { year: byM6.at(-1).year, count: byM6.at(-1).m6 },
  latest: annual.at(-1),
  stationsBaseline: stations.find((s) => s.year === STATION_BASELINE_YEAR),
  stationsLatest: stations.at(-1),
  stationsPeak: peakStations,
  earlyTypes,
  recentTypes,
  historyM7Mean: round(mean(historyM7.map((r) => r.m7)), 1),
  historyM7Busiest: historyM7.reduce((a, b) => (b.m7 > a.m7 ? b : a)),
};

// The busiest M6+ year: how much of it sits around that year's largest event?
const clusterYear = [...annual].sort((a, b) => b.m6 - a.m6)[0].year;
const QUERY = "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&eventtype=earthquake";
const mainshock = JSON.parse(
  await fetchText(`${QUERY}&starttime=${clusterYear}-01-01&endtime=${clusterYear}-12-31T23:59:59.999&orderby=magnitude&limit=1`),
).features[0];
const [longitude, latitude] = mainshock.geometry.coordinates;
const after = new Date(mainshock.properties.time).toISOString();
const cluster = {
  year: clusterYear,
  magnitude: mainshock.properties.mag,
  place: mainshock.properties.place,
  date: after.slice(0, 10),
  radiusKm: 1000,
  m6Nearby: Number(
    await fetchText(`${COUNT}&starttime=${after}&endtime=${clusterYear}-12-31T23:59:59.999&minmagnitude=6&latitude=${latitude}&longitude=${longitude}&maxradiuskm=1000`),
  ),
};

writeDataModule("src/data/lane2/earthquake-counts.data.ts", {
  script: "scripts/lane2/fetch-earthquake-counts.mjs",
  types: `export type QuakeYear = { year: number; m25: number; m4: number; m5: number; m6: number; m7: number };
export type CurvePoint = { magnitude: number; early: number; recent: number };
`,
  exports: {
    RETRIEVED: { value: today() },
    HEADLINE: { value: headline },
    CLUSTER: { value: cluster },
    ANNUAL: { type: "QuakeYear[]", value: annual },
    HISTORY_M7: { type: "{ year: number; m7: number }[]", value: historyM7 },
    CURVE: { type: "CurvePoint[]", value: curve },
    STATIONS: { type: "{ year: number; stations: number }[]", value: stations },
  },
});
console.log(headline);
console.table(curve);
console.log(stations.map((s) => `${s.year}:${s.stations}`).join(" "));
