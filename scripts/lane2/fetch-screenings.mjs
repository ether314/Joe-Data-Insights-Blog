// TSA checkpoint passenger volumes: the number screened each day since 2019.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.tsa.gov/travel/passenger-volumes";
const ROW = /<td[^>]*>\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*<\/td>\s*<td[^>]*>\s*([\d,]+)\s*<\/td>/g;
const parse = (html) =>
  [...html.matchAll(ROW)].map(([, m, d, y, v]) => [`${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`, Number(v.replaceAll(",", ""))]);

// Archived years carry a note that they were updated to include crew and
// later-flight travelers. Record whether the current year's page carries it too.
// The note links the words "Known Crewmembers", so compare the text alone.
const NOTE = { test: (html) => /updated including Known Crewmembers/i.test(html.replace(/<[^>]+>/g, "")) };

// The unnumbered page holds the current year; earlier years have their own.
const currentHtml = await fetchText(BASE);
const current = parse(currentHtml);
if (!current.length) throw new Error("no rows on the current page");
const latestYear = Math.max(...current.map(([d]) => Number(d.slice(0, 4))));
const all = new Map(current);
for (let year = 2019; year < latestYear; year++) {
  const html = await fetchText(`${BASE}/${year}`);
  if (!NOTE.test(html)) throw new Error(`${year}: archive note missing`);
  const rows = parse(html);
  if (rows.length < 365) throw new Error(`${year}: only ${rows.length} days`);
  for (const [d, v] of rows) all.set(d, v);
}
const DAYS = [...all].sort((a, b) => a[0].localeCompare(b[0]));
if (DAYS[0][0] !== "2019-01-01") throw new Error(`starts ${DAYS[0][0]}`);
DAYS.forEach(([d, v], i) => {
  if (!(v > 0)) throw new Error(`${d}: ${v}`);
  if (i && Date.parse(d) - Date.parse(DAYS[i - 1][0]) !== 86400000) throw new Error(`gap before ${d}`);
});

writeDataModule("src/data/lane2/screenings.data.ts", {
  script: "scripts/lane2/fetch-screenings.mjs",
  types: `export type Day = [date: string, screened: number];`,
  exports: { RETRIEVED: { value: today() }, CURRENT_HAS_NOTE: { type: "boolean", value: NOTE.test(currentHtml) }, DAYS: { type: "Day[]", value: DAYS } },
});
console.log(DAYS.length, DAYS[0], DAYS.at(-1));
