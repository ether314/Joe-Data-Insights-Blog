/**
 * World land outline for the story maps, from Natural Earth 1:110m (public domain).
 *
 *   https://www.naturalearthdata.com/
 *
 * The map is centered on the Pacific: x runs east from 30°W (0 to 360), y runs south from
 * 80°N (0 to 150, ending at 70°S). Rings that cross the left or right edge are drawn twice,
 * one turn apart, and the viewport clips what falls outside.
 *
 *   node scripts/stories/fetch-world-land.mjs
 */
import { fetchJson, writeData } from "./lib.mjs";

const URL_LAND = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_land.geojson";
const WEST = -30;
const NORTH = 80;
const SOUTH = -70;

const { features } = await fetchJson(URL_LAND);
const rings = features.flatMap(({ geometry }) => (geometry.type === "Polygon" ? geometry.coordinates : geometry.coordinates.flat()));

const number = (value) => String(Number(value.toFixed(1)));
let path = "";
for (const ring of rings) {
  for (const turn of [-360, 0, 360]) {
    const xs = ring.map(([lon]) => lon - WEST + turn);
    if (Math.max(...xs) <= 0 || Math.min(...xs) >= 360) continue;
    path += `M${ring.map(([, lat], i) => `${number(xs[i])} ${number(NORTH - lat)}`).join("L")}Z`;
  }
}

writeData(
  "world-land",
  "fetch-world-land.mjs",
  `export const MAP = { west: ${WEST}, north: ${NORTH}, south: ${SOUTH}, width: 360, height: ${NORTH - SOUTH} } as const;

export const LAND_PATH = ${JSON.stringify(path)};
`,
);
