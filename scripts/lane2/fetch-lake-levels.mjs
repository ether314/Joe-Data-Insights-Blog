// NOAA GLERL: monthly lake-wide average water levels, meters, IGLD 1985, 1918 to date.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.glerl.noaa.gov/data/wlevels/dashboard/data/lakewide";
const LAKES = [
  ["superior", "Superior"],
  ["miHuron", "Michigan-Huron"],
  ["clair", "St. Clair"],
  ["erie", "Erie"],
  ["ontario", "Ontario"],
];

const out = [];
for (const [id, name] of LAKES) {
  const text = await fetchText(`${BASE}/${id}.txt`);
  const years = [];
  for (const line of text.split(/\r?\n/)) {
    const cells = line.trim().split(/\s+/);
    if (!/^(19|20)\d\d$/.test(cells[0]) || cells.length < 13) continue;
    const months = cells.slice(1, 13).map((v) => (v === "NA" ? null : Number(v)));
    if (months.some((v) => v !== null && !Number.isFinite(v))) throw new Error(`bad value for ${name} ${cells[0]}`);
    years.push({ year: Number(cells[0]), months });
  }
  if (years[0]?.year !== 1918 || years.some((y, i) => y.year !== 1918 + i)) throw new Error(`gap in ${name}`);
  out.push({ id, name, years });
}

writeDataModule("src/data/lane2/lake-levels.data.ts", {
  script: "scripts/lane2/fetch-lake-levels.mjs",
  types: `export type Lake = { id: string; name: string; years: { year: number; months: (number | null)[] }[] };`,
  exports: {
    RETRIEVED: { value: today() },
    LAKES: { type: "Lake[]", value: out },
  },
});
