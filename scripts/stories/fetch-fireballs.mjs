/**
 * Every fireball on NASA/JPL CNEOS's public list, from the Fireball Data API. No API key.
 *
 *   https://ssd-api.jpl.nasa.gov/doc/fireball.html
 *
 * CNEOS takes these from US government sensors and says the list is not complete. Energy is
 * its estimate of total impact energy in kilotons. Some records have no location, altitude
 * or speed; those stay null. One request per run, as the service's fair use policy asks.
 *
 *   node scripts/stories/fetch-fireballs.mjs
 */
import { writeData } from "./lib.mjs";

const url = "https://ssd-api.jpl.nasa.gov/fireball.api?sort=date&vel-comp=false";
const response = await fetch(url, {
  headers: { "User-Agent": "fireball-data-fetch/1.0" },
  signal: AbortSignal.timeout(120_000),
});
if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
const { fields, data, count } = await response.json();

const need = ["date", "impact-e", "lat", "lat-dir", "lon", "lon-dir", "alt", "vel"];
const missing = need.filter((name) => !fields?.includes(name));
if (missing.length) throw new Error(`fields missing from the response: ${missing.join(", ")}`);
if (!data?.length || data.length !== Number(count)) throw new Error(`unexpected number of records: ${data?.length}`);

const number = (value, what) => {
  if (value === null) return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) throw new Error(`bad ${what}: ${value}`);
  return parsed;
};
const signed = (value, direction, negative, what) => {
  const degrees = number(value, what);
  return degrees === null || degrees === 0 ? degrees : direction === negative ? -degrees : degrees;
};

const rows = data.map((record) => {
  const get = (name) => record[fields.indexOf(name)];
  const time = String(get("date")).slice(0, 16);
  if (!/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(time)) throw new Error(`bad date: ${get("date")}`);
  const energy = number(get("impact-e"), "impact energy");
  if (!(energy > 0)) throw new Error(`no impact energy on ${time}`);
  const lat = signed(get("lat"), get("lat-dir"), "S", "latitude");
  const lon = signed(get("lon"), get("lon-dir"), "W", "longitude");
  if ((lat === null) !== (lon === null)) throw new Error(`half a location on ${time}`);
  return [time, lat, lon, energy, number(get("alt"), "altitude"), number(get("vel"), "speed")];
});
rows.sort((a, b) => a[0].localeCompare(b[0]));

// One line per year keeps the file readable in a diff.
const years = new Map();
for (const row of rows) {
  const year = row[0].slice(0, 4);
  if (!years.has(year)) years.set(year, []);
  years.get(year).push(JSON.stringify(row));
}

writeData(
  "fireballs",
  "fetch-fireballs.mjs",
  `export type Fireball = [time: string, lat: number | null, lon: number | null, impactKt: number, altitudeKm: number | null, speedKms: number | null];

export const RETRIEVED = ${JSON.stringify(new Date().toISOString().slice(0, 10))};

export const SOURCE_URL = ${JSON.stringify(url)};

export const FIREBALLS: Fireball[] = [
${[...years.values()].map((list) => `${list.join(",")},`).join("\n")}
];
`,
);
