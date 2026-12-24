// Census Bureau, Characteristics of New Housing: heating system and fuel in newly completed homes.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.census.gov/construction/chars/xls";
const LAST = 2025;
const REGIONS = [["us", "United States"], ["northeast", "Northeast"], ["midwest", "Midwest"], ["south", "South"], ["west", "West"]];
const dir = mkdtempSync(join(tmpdir(), "heating-"));
const sheet = async (file, name) => {
  const res = await fetch(`${BASE}/${file}_cust.xls`, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${file} ${res.status}`);
  writeFileSync(join(dir, `${file}.xls`), Buffer.from(await res.arrayBuffer()));
  execFileSync("libreoffice", ["--headless", "--convert-to", "csv:Text - txt - csv (StarCalc):44,34,76,1,,0,false,true,false,false,false,-1", "--outdir", dir, join(dir, `${file}.xls`)], { stdio: "ignore" });
  return readFileSync(join(dir, `${file}-${name}.csv`), "utf8").split(/\r?\n/).map((l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").trim()).slice(0, -1));
};
/** (Z) is under 0.5%; (NA), (S) and blanks are not published. */
const value = (v) => {
  if (v === "(Z)") return 0;
  if (/^\((NA|S)\)$/.test(v) || v === "") return null;
  if (!/^\d+$/.test(v)) throw new Error(`unexpected cell "${v}"`);
  return Number(v);
};
/** Year rows under each region heading, keeping the percentage columns named in the header check. */
const byRegion = (rows, expected, columns) => {
  const header = rows.slice(0, 14).map((r) => r.join("|")).join("\n");
  for (const word of expected.words) if (!header.includes(word)) throw new Error(`header lacks ${word}`);
  const out = {};
  let region = null;
  for (const r of rows) {
    const heading = r.find((c) => REGIONS.some(([, label]) => c === label));
    if (heading) region = REGIONS.find(([, label]) => label === heading)[0];
    else if (region && /^(19|20)\d\d$/.test(r[0])) (out[region] ??= []).push({ year: Number(r[0]), ...Object.fromEntries(Object.entries(columns).map(([k, i]) => [k, value(r[i])])) });
  }
  for (const [key] of REGIONS) if (out[key]?.at(-1)?.year !== LAST) throw new Error(`${key} does not reach ${LAST}`);
  return out;
};

const SYSTEM = byRegion(await sheet("heatsystem", "SFTotalHeatSystem"), { words: ["Percent distribution", "Ground-source", "Hot water or steam"] }, { furnace: 9, heatPump: 10, hotWater: 13, other: 14 });
const FUEL = byRegion(await sheet("heatingfuel", "SFTotalHeatingFuel"), { words: ["Percent distribution", "Electricity", "Oil3"] }, { gas: 7, electricity: 8, oil: 9, other: 10 });
const APARTMENTS = byRegion(await sheet("mfu_heatingfuel", "MFUHFuelAll"), { words: ["Percent distribution", "Electricity", "Multifamily"] }, { gas: 6, electricity: 7, other: 8 });
const APARTMENT_SYSTEM = byRegion(await sheet("mfu_heatsystem", "MFUHPAll"), { words: ["Percent distribution", "Ground-source", "Multifamily"] }, { furnace: 9, heatPump: 10, hotWater: 13, other: 14 });
const dropped = [];
for (const key of Object.keys(SYSTEM)) {
  for (const r of SYSTEM[key]) {
    const sum = r.furnace + r.heatPump + r.hotWater + r.other;
    // A published row whose shares do not add to about 100 is left out rather than guessed at.
    if (r.heatPump !== null && Math.abs(sum - 100) > 2) {
      r.furnace = r.heatPump = r.hotWater = r.other = null;
      dropped.push(`${key} ${r.year}`);
    }
  }
}

if (dropped.join() !== "northeast 1978,northeast 1997") throw new Error(`unexpected inconsistent rows: ${dropped.join()}`);

// National fuel split within furnaces and within heat pumps, latest year.
const combo = await sheet("heatfuelbysystem", "TotalHeatFuelbySystem");
const fuelWithin = (title) => {
  const start = combo.findIndex((r) => r.some((c) => c.replace(/\d+$/, "") === title));
  const row = combo.slice(start).find((r) => r[0] === String(LAST));
  if (start < 0 || !row) throw new Error(`no ${title} block`);
  return { houses: value(row[1]), gas: value(row[7]), electricity: value(row[8]) };
};
const WITHIN = { furnace: fuelWithin("Forced-air Furnace"), heatPump: fuelWithin("Heat Pump") };

writeDataModule("src/data/lane2/heating.data.ts", {
  script: "scripts/lane2/fetch-heating.mjs",
  types: `/** Percent of homes completed in the year. null means the Bureau did not publish a figure. */
export type Region = "us" | "northeast" | "midwest" | "south" | "west";
export type SystemYear = { year: number; furnace: number | null; heatPump: number | null; hotWater: number | null; other: number | null };
export type FuelYear = { year: number; gas: number | null; electricity: number | null; oil?: number | null; other: number | null };`,
  exports: {
    RETRIEVED: { value: today() },
    SYSTEM: { type: "Record<Region, SystemYear[]>", value: SYSTEM },
    FUEL: { type: "Record<Region, FuelYear[]>", value: FUEL },
    APARTMENTS: { type: "Record<Region, FuelYear[]>", value: APARTMENTS },
    APARTMENT_SYSTEM: { type: "Record<Region, SystemYear[]>", value: APARTMENT_SYSTEM },
    WITHIN: { type: "Record<\"furnace\" | \"heatPump\", { houses: number; gas: number; electricity: number }>", value: WITHIN },
  },
});
