// U.S. Census Bureau, Quarterly Retail E-Commerce Sales: total and online retail sales.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.census.gov/retail/mrts/www/data/excel";
const dir = mkdtempSync(join(tmpdir(), "ecomm-"));

const fields = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "")).slice(0, -1);
/** First sheet of a workbook as rows of unformatted values; rows that start with a quarter only. */
const quarters = async (file) => {
  const res = await fetch(`${BASE}/${file}.xlsx`, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${file} ${res.status}`);
  writeFileSync(join(dir, `${file}.xlsx`), Buffer.from(await res.arrayBuffer()));
  execFileSync("libreoffice", ["--headless", "--convert-to", "csv:Text - txt - csv (StarCalc):44,34,76,1,,0,false,true,false", "--outdir", dir, join(dir, `${file}.xlsx`)], { stdio: "ignore" });
  // The time-series sheets leave column A blank; the supplemental sheet does not.
  return readFileSync(join(dir, `${file}.csv`), "utf8").split(/\r?\n/).map(fields).map((r) => (r[0] === "" ? r.slice(1) : r)).flatMap((r) => {
    const m = r[0]?.match(/^([1-4])(?:st|nd|rd|th) quarter (\d{4})/i);
    return m ? [{ year: Number(m[2]), quarter: Number(m[1]), preliminary: r[0].includes("(p)"), cells: r.slice(1) }] : [];
  });
};
const num = (v) => {
  if (!/^\d+$/.test(v)) throw new Error(`not a number: "${v}"`);
  return Number(v);
};
const order = (a, b) => a.year - b.year || a.quarter - b.quarter;

const series = async (file) => (await quarters(file)).map((r) => ({ year: r.year, quarter: r.quarter, total: num(r.cells[0]), online: num(r.cells[1]), preliminary: r.preliminary })).sort(order);
const ADJUSTED = await series("tsadjustedsales");
const UNADJUSTED = await series("tsnotadjustedsales");
if (ADJUSTED.length !== UNADJUSTED.length || ADJUSTED[0].year !== 1999 || ADJUSTED[0].quarter !== 4) throw new Error("series changed");

// Supplemental table by kind of business: columns are store-and-nonstore total, then e-commerce.
const GROUPS = { motor: [2, 3], home: [4, 5], general: [9, 10], other: [13, 14], nonstore: [19, 20] };
const BY_KIND = (await quarters("supptsnotadjustedsales")).map((r) => {
  const groups = Object.fromEntries(Object.entries(GROUPS).map(([k, [t, e]]) => [k, { total: num(r.cells[t]), online: num(r.cells[e]) }]));
  const row = { year: r.year, quarter: r.quarter, total: num(r.cells[0]), online: num(r.cells[1]), groups };
  const sum = (key) => Object.values(groups).reduce((a, g) => a + g[key], 0);
  if (Math.abs(sum("total") - row.total) > 5 || Math.abs(sum("online") - row.online) > 5) throw new Error(`groups do not add up ${r.year} Q${r.quarter}`);
  return row;
}).sort(order);

writeDataModule("src/data/lane2/ecommerce.data.ts", {
  script: "scripts/lane2/fetch-ecommerce.mjs",
  types: `/** Millions of dollars, not adjusted for price changes. */
export type Quarter = { year: number; quarter: number; total: number; online: number; preliminary: boolean };
export type Group = "motor" | "home" | "general" | "other" | "nonstore";
export type KindQuarter = { year: number; quarter: number; total: number; online: number; groups: Record<Group, { total: number; online: number }> };`,
  exports: {
    RETRIEVED: { value: today() },
    ADJUSTED: { type: "Quarter[]", value: ADJUSTED },
    UNADJUSTED: { type: "Quarter[]", value: UNADJUSTED },
    BY_KIND: { type: "KindQuarter[]", value: BY_KIND },
  },
});
