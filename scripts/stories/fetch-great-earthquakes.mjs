/**
 * Every magnitude 7+ earthquake since 1900, from the USGS ANSS Comprehensive Catalog
 * (ComCat) FDSN event service. No API key.
 *
 *   https://earthquake.usgs.gov/fdsnws/event/1/
 *
 * Event type is restricted to "earthquake", so nuclear tests and other blasts are left out.
 * Magnitudes are rounded to one decimal, as USGS shows them, before anything is counted.
 * The end date is the day of the run, so the last year in the file is usually partial.
 *
 *   node scripts/stories/fetch-great-earthquakes.mjs
 */
import { fetchJson, writeData } from "./lib.mjs";

const LIMIT = 20000;
const retrieved = new Date().toISOString().slice(0, 10);
const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&eventtype=earthquake&minmagnitude=7&starttime=1900-01-01&endtime=${retrieved}&orderby=time-asc&limit=${LIMIT}`;

const { features } = await fetchJson(url);
if (!features.length || features.length >= LIMIT) throw new Error(`unexpected number of events: ${features.length}`);

const round = (value, digits) => Number(value.toFixed(digits));
// Place names end up in Markdown tables, so characters with a meaning there are dropped.
const clean = (text) => String(text ?? "").replace(/[|[\]<>*_`\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim() || "Unnamed location";

const events = features.map(({ properties, geometry }) => {
  const [lon, lat, depth] = geometry.coordinates;
  const date = new Date(properties.time).toISOString().slice(0, 10);
  return {
    net: String(properties.net),
    row: [date, round(lat, 2), round(lon, 2), depth === null ? null : Math.round(depth), round(properties.mag, 1), clean(properties.place)],
  };
});

// ISC-GEM is a later re-computation of old instrument records; ComCat marks those events.
const iscgem = events.filter((e) => e.net.startsWith("iscgem")).map((e) => Number(e.row[0].slice(0, 4)));

// One line per decade keeps the file readable in a diff.
const decades = new Map();
for (const { row } of events) {
  const decade = `${row[0].slice(0, 3)}0`;
  if (!decades.has(decade)) decades.set(decade, []);
  decades.get(decade).push(JSON.stringify(row));
}

writeData(
  "great-earthquakes",
  "fetch-great-earthquakes.mjs",
  `export type Quake = [date: string, lat: number, lon: number, depthKm: number | null, magnitude: number, place: string];

export const RETRIEVED = ${JSON.stringify(retrieved)};

export const SOURCE_URL = ${JSON.stringify(url)};

export const ISC_GEM = ${JSON.stringify({ events: iscgem.length, firstYear: Math.min(...iscgem), lastYear: Math.max(...iscgem) })};

export const QUAKES: Quake[] = [
${[...decades.values()].map((rows) => `${rows.join(",")},`).join("\n")}
];
`,
);
