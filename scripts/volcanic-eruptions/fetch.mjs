#!/usr/bin/env node
/**
 * Fetches NOAA NCEI's Significant Volcanic Eruptions Database and writes
 * src/data/stories/volcanic-eruptions.data.json.
 *
 * Usage: node scripts/volcanic-eruptions/fetch.mjs
 *
 * Source: NCEI/WDS Global Significant Volcanic Eruptions Database, doi:10.7289/V5JW8BSH.
 * Its metadata record says "Access to this dataset is unrestricted" and asks to be cited.
 * Only records NOAA flags as eruptions are kept. A value the database does not hold stays
 * null. It is never zero.
 */
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const API = "https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/volcanoes";
const OUT = "src/data/stories/volcanic-eruptions.data.json";

const number = (value) => (Number.isFinite(value) ? value : null);

/** The committed file's shape, from the API's records. */
export function buildData(items, retrieved) {
  if (new Set(items.map((item) => item.id)).size !== items.length) throw new Error("duplicate record ids");
  const eruptions = items
    .filter((item) => item.eruption === true)
    .sort(
      (a, b) => a.year - b.year || (a.month ?? 0) - (b.month ?? 0) || (a.day ?? 0) - (b.day ?? 0) || a.id - b.id,
    )
    .map((item) => {
      if (![item.year, item.latitude, item.longitude].every(Number.isFinite) || !item.name) {
        throw new Error(`record ${item.id} lacks a year, a place or a name`);
      }
      return {
        id: item.id,
        year: item.year,
        month: number(item.month),
        day: number(item.day),
        name: item.name,
        country: item.country ?? null,
        lat: item.latitude,
        lon: item.longitude,
        vei: number(item.vei),
        // NOAA's total: the eruption plus any tsunami or earthquake linked to it.
        deaths: number(item.deathsTotal),
        tsunami: item.tsunamiEventId !== undefined,
        quake: item.earthquakeEventId !== undefined,
      };
    });
  return { retrieved, excluded: items.length - eruptions.length, eruptions };
}

/** One record per line, so a refresh reads as a diff. */
export function serialize({ eruptions, ...head }) {
  const lines = eruptions.map((eruption) => `    ${JSON.stringify(eruption)}`).join(",\n");
  return `${JSON.stringify(head, null, 2).slice(0, -2)},\n  "eruptions": [\n${lines}\n  ]\n}\n`;
}

async function download() {
  const items = [];
  let pages = 1;
  let total = 0;
  for (let page = 1; page <= pages; page++) {
    const url = `${API}?page=${page}&itemsPerPage=200`;
    const response = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    if (!response.ok) throw new Error(`${response.status} from ${url}`);
    const body = await response.json();
    items.push(...body.items);
    pages = body.totalPages;
    total = body.totalItems;
  }
  if (items.length !== total) throw new Error(`got ${items.length} of ${total} records`);
  return items;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = buildData(await download(), new Date().toISOString().slice(0, 10));
  fs.writeFileSync(OUT, serialize(data));
  console.log(`${OUT}: ${data.eruptions.length} eruptions, ${data.excluded} other records left out`);
}
