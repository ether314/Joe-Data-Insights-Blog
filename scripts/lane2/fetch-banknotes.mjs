// Federal Reserve: U.S. currency in circulation by denomination, note lifespans, and an estimate of holdings abroad.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.federalreserve.gov";
const NOTES = ["d1", "d2", "d5", "d10", "d20", "d50", "d100", "large", "total"];
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
const cells = (html) => [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => strip(c[1])));

const table = async (page) => {
  const rows = cells(await fetchText(`${BASE}/paymentsystems/${page}.htm`)).filter((r) => /^\d{4}$/.test(r[0]));
  return new Map(rows.map((r) => {
    const values = r.slice(1).map((v) => Number(v.replace(/[$,]/g, "")));
    if (values.length !== NOTES.length || values.some((v) => !Number.isFinite(v))) throw new Error(`bad row ${page} ${r[0]}`);
    return [Number(r[0]), Object.fromEntries(NOTES.map((k, i) => [k, values[i]]))];
  }));
};

// Billions of notes and billions of dollars at December 31 of each year.
const volume = await table("coin_currcircvolume");
const value = await table("coin_currcircvalue");
const YEARS = [...volume.keys()].sort((a, b) => a - b).map((year) => ({ year, count: volume.get(year), value: value.get(year) }));
if (YEARS.some((r) => !r.value)) throw new Error("tables cover different years");

const life = cells(await fetchText(`${BASE}/faqs/how-long-is-the-life-span-of-us-paper-money.htm`)).filter((r) => /^\$\d+$/.test(r[0] ?? ""));
const LIFESPANS = life.map((r) => ({ note: r[0], years: Number(r[1].replace(/\s*years?/, "")) }));
if (LIFESPANS.length !== 6 || LIFESPANS.some((l) => !Number.isFinite(l.years))) throw new Error("lifespan table changed");

// Judson (2024), IFDP 1387: the author's summary ranges, checked against the text of the paper.
const pdf = await fetch(`${BASE}/econres/ifdp/files/ifdp1387.pdf`, { headers: { "User-Agent": "data-research-script/1.0" } });
if (!pdf.ok) throw new Error(`paper ${pdf.status}`);
const dir = mkdtempSync(join(tmpdir(), "judson-"));
writeFileSync(join(dir, "paper.pdf"), Buffer.from(await pdf.arrayBuffer()));
const text = execFileSync("pdftotext", [join(dir, "paper.pdf"), "-"], { encoding: "utf8" }).replace(/\s+/g, " ");
const found = text.match(/center in the (\d+) to (\d+) percent range for all denominations and around (\d+) percent for \$100s/);
if (!found) throw new Error("estimate sentence not found");

writeDataModule("src/data/lane2/banknotes.data.ts", {
  script: "scripts/lane2/fetch-banknotes.mjs",
  types: `/** count: billions of notes; value: billions of dollars; at December 31. large covers $500 to $10,000 notes. */
export type Denominations = { d1: number; d2: number; d5: number; d10: number; d20: number; d50: number; d100: number; large: number; total: number };
export type NoteYear = { year: number; count: Denominations; value: Denominations };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "NoteYear[]", value: YEARS },
    LIFESPANS: { type: "{ note: string; years: number }[]", value: LIFESPANS },
    ABROAD: { value: { low: Number(found[1]), high: Number(found[2]), hundreds: Number(found[3]), asOf: 2022 } },
  },
});
