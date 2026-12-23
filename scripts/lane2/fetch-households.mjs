// U.S. Census Bureau historical household tables (CPS and, for 1940, the decennial census).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const BASE = "https://www2.census.gov/programs-surveys/demo/tables/families/time-series";

/** Minimal CSV reader for quoted fields. */
const csv = (text) => text.split(/\r?\n/).map((line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").trim()));

const dir = mkdtempSync(join(tmpdir(), "census-"));
/** Rows of one table keyed by year. A revised row is listed before the original and wins. */
async function table(path) {
  const name = path.split("/").pop().replace(/\.xls$/, "");
  const res = await fetch(`${BASE}/${path}`, { headers: { "User-Agent": "data-research-script/1.0" }, signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${path}`);
  writeFileSync(join(dir, `${name}.xls`), Buffer.from(await res.arrayBuffer()));
  execFileSync("libreoffice", ["--headless", "--convert-to", "csv", "--outdir", dir, join(dir, `${name}.xls`)], { stdio: "ignore" });
  const rows = new Map();
  for (const cells of csv(readFileSync(join(dir, `${name}.csv`), "latin1"))) {
    const match = /^((?:19|20)\d\d)(?:\s*[a-z]?\d?| Census)$/i.exec(cells[0] ?? "");
    if (!match || rows.has(Number(match[1]))) continue;
    rows.set(Number(match[1]), cells.slice(1).map((c) => (c === "" || !/^[\d,.]+$/.test(c) ? null : Number(c.replace(/,/g, "")))));
  }
  if (rows.size < 20) throw new Error(`only ${rows.size} years in ${path}`);
  return rows;
}

try {
  const [types, sizes, average, adults] = [await table("households/hh1.xls"), await table("households/hh4.xls"), await table("households/hh6.xls"), await table("adults/ad3.xls")];
  const ascending = (rows) => [...rows].sort((a, b) => a[0] - b[0]);

  // Columns follow the printed tables; blank spacer columns are kept, so positions matter.
  const AVERAGE = ascending(average).map(([year, c]) => ({ year, people: c[1], children: c[2], adults: c[3] }));
  const SIZES = ascending(sizes).map(([year, c]) => ({ year, households: c[0], one: c[1], two: c[2], three: c[3], four: c[4], five: c[5], six: c[6], sevenPlus: c[7] }));
  const TYPES = ascending(types).map(([year, c]) => ({ year, households: c[0], married: c[2], otherFamily: (c[4] ?? 0) + (c[5] ?? 0), menNonfamily: c[8], womenNonfamily: c[9] }));
  const ADULTS = ascending(adults).map(([year, c]) => ({ year, alone: c[3], spouse: c[5], parent: c[7], partner: c[9] }));

  for (const s of SIZES) {
    const sum = s.one + s.two + s.three + s.four + s.five + s.six + s.sevenPlus;
    if (Math.abs(sum / s.households - 1) > 0.003) throw new Error(`sizes do not add up in ${s.year}: ${sum} of ${s.households}`);
  }
  for (const t of TYPES) {
    const sum = t.married + t.otherFamily + t.menNonfamily + t.womenNonfamily;
    if (Math.abs(sum / t.households - 1) > 0.003) throw new Error(`types do not add up in ${t.year}: ${sum} of ${t.households}`);
  }

  writeDataModule("src/data/lane2/households.data.ts", {
    script: "scripts/lane2/fetch-households.mjs",
    types: `/** Household counts are in thousands. ADULTS values are percentages of people 18 and over. */
export type SizeYear = { year: number; households: number; one: number; two: number; three: number; four: number; five: number; six: number; sevenPlus: number };
export type TypeYear = { year: number; households: number; married: number; otherFamily: number; menNonfamily: number; womenNonfamily: number };`,
    exports: {
      RETRIEVED: { value: today() },
      AVERAGE: { type: "{ year: number; people: number; children: number | null; adults: number | null }[]", value: AVERAGE },
      SIZES: { type: "SizeYear[]", value: SIZES },
      TYPES: { type: "TypeYear[]", value: TYPES },
      ADULTS: { type: "{ year: number; alone: number; spouse: number; parent: number; partner: number }[]", value: ADULTS },
    },
  });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
