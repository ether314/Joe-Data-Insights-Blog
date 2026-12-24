/**
 * NOAA GML's monthly mean carbon dioxide at Mauna Loa, with NOAA's "deseasonalized" trend value
 * for each month. No API key.
 *
 *   https://gml.noaa.gov/ccgg/trends/
 *
 *   node scripts/stories/fetch-mauna-loa-co2.mjs
 */
import { writeData } from "./lib.mjs";

const url = "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv";
const response = await fetch(url, { signal: AbortSignal.timeout(120_000) });
if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
const text = await response.text();
const retrieved = new Date().toISOString().slice(0, 10);

const rows = text
  .split("\n")
  .filter((line) => /^\d{4},/.test(line))
  .map((line) => {
    const [year, month, , average, trend] = line.split(",").map(Number);
    return [year, month, average, trend];
  });
if (rows.length < 800) throw new Error(`unexpected number of months: ${rows.length}`);
rows.forEach(([year, month, ppm, trend], i) => {
  if (!(ppm > 300 && trend > 300)) throw new Error(`bad value in ${year}-${month}`);
  const previous = rows[i - 1];
  if (previous && year * 12 + month !== previous[0] * 12 + previous[1] + 1) throw new Error(`gap before ${year}-${month}`);
});

// One line per year keeps the file readable in a diff.
const years = new Map();
for (const row of rows) {
  if (!years.has(row[0])) years.set(row[0], []);
  years.get(row[0]).push(JSON.stringify(row));
}

writeData(
  "mauna-loa-co2",
  "fetch-mauna-loa-co2.mjs",
  `/** ppm is the monthly mean; trend is NOAA's value with the seasonal cycle removed. */
export type Month = [year: number, month: number, ppm: number, trend: number];

export const RETRIEVED = ${JSON.stringify(retrieved)};

export const SOURCE_URL = ${JSON.stringify(url)};

export const MONTHS: Month[] = [
${[...years.values()].map((line) => `${line.join(",")},`).join("\n")}
];
`,
);
