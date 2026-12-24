// U.S. Census Bureau table A-1: one-year geographic mobility from the Current Population Survey.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const URL = "https://www2.census.gov/programs-surveys/demo/tables/geographic-mobility/time-series/historic/hst_mig_a_1.xlsx";
const csv = (text) => text.split(/\r?\n/).map((line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").trim()));

const dir = mkdtempSync(join(tmpdir(), "moving-"));
const byYear = new Map();
try {
  const res = await fetch(URL, { headers: { "User-Agent": "data-research-script/1.0" }, signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  writeFileSync(join(dir, "a1.xlsx"), Buffer.from(await res.arrayBuffer()));
  execFileSync("libreoffice", ["--headless", "--convert-to", "csv", "--outdir", dir, join(dir, "a1.xlsx")], { stdio: "ignore" });
  for (const c of csv(readFileSync(join(dir, "a1.csv"), "latin1"))) {
    // Footnote digits follow some years. Only the counts section has a population above 1,000 (thousands).
    const year = Number(/^(19|20)\d\d/.exec(c[0] ?? "")?.[0]);
    const n = c.slice(1, 10).map((v) => Number(String(v).replace(/,/g, "")));
    // Where a year appears twice, the row with the newer population controls comes first.
    if (!year || !(n[0] > 1000) || byYear.has(year)) continue;
    const [population, stayed, movers, , sameCounty, , otherCounty, otherState, abroad] = n;
    if (Math.abs((stayed + movers) / population - 1) > 0.002) throw new Error(`counts do not add up in ${year}`);
    if (Math.abs((sameCounty + otherCounty + otherState + abroad) / movers - 1) > 0.003) throw new Error(`movers do not add up in ${year}`);
    byYear.set(year, { year, population, movers, sameCounty, otherCounty, otherState, abroad });
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}

const YEARS = [...byYear.values()].sort((a, b) => a.year - b.year);
if (YEARS.length < 65) throw new Error(`only ${YEARS.length} years`);

writeDataModule("src/data/lane2/moving.data.ts", {
  script: "scripts/lane2/fetch-moving.mjs",
  types: `/** Survey year; a move is one made in the year before. Counts are thousands of people aged 1 and over. otherCounty is a different county in the same state. */
export type MoveYear = { year: number; population: number; movers: number; sameCounty: number; otherCounty: number; otherState: number; abroad: number };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "MoveYear[]", value: YEARS },
  },
});
