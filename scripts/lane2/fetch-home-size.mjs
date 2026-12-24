// U.S. Census Bureau, Characteristics of New Housing: size and features of new single-family houses completed.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.census.gov/construction/chars/xls";
const REGIONS = ["us", "northeast", "midwest", "south", "west"];
const dir = mkdtempSync(join(tmpdir(), "chars-"));

/** Downloads one workbook and returns the rows of a sheet (the first when no name is given). */
const sheet = async (file, name) => {
  const res = await fetch(`${BASE}/${file}_cust.xls`, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${file} ${res.status}`);
  writeFileSync(join(dir, `${file}.xls`), Buffer.from(await res.arrayBuffer()));
  // The last filter option (-1) writes every sheet to its own CSV file.
  const filter = name ? "csv:Text - txt - csv (StarCalc):44,34,76,1,,0,false,true,false,false,false,-1" : "csv";
  execFileSync("libreoffice", ["--headless", "--convert-to", filter, "--outdir", dir, join(dir, `${file}.xls`)], { stdio: "ignore" });
  return readFileSync(join(dir, name ? `${file}-${name}.csv` : `${file}.csv`), "utf8").split(/\r?\n/).map((l) => l.split(","));
};
const isYear = (r) => /^(19|20)\d\d$/.test(r[0]);
const num = (v) => (/^\d+$/.test(v) ? Number(v) : null);
/** Consecutive year rows, one block per table section, in file order. */
const blocks = (rows) => {
  const out = [];
  let open = null;
  for (const r of rows) {
    if (!isYear(r)) open = null;
    else {
      if (!open) out.push((open = []));
      open.push(r);
    }
  }
  return out;
};

const sizes = blocks(await sheet("squarefeet", "SFTotalMedAvgSqFt"))[0];
const SIZES = sizes.map((r) => ({
  year: Number(r[0]),
  median: Object.fromEntries(REGIONS.map((k, i) => [k, num(r[1 + i])])),
  average: Object.fromEntries(REGIONS.map((k, i) => [k, num(r[6 + i])])),
}));
if (SIZES[0].year !== 1973 || SIZES.some((r) => Object.values(r.median).concat(Object.values(r.average)).some((v) => !v || v < 800 || v > 4000))) throw new Error("size table changed");

const distribution = blocks(await sheet("squarefeet", "SFTotalSqFt"));
if (distribution.length !== REGIONS.length) throw new Error(`${distribution.length} regions`);
// Published percentages: under 1,400; 1,400-1,799; 1,800-2,399; 2,400-2,999; 3,000-3,999; 4,000 or more.
const DISTRIBUTION = Object.fromEntries(REGIONS.map((k, i) => [k, distribution[i].map((r) => ({ year: Number(r[0]), shares: r.slice(9, 15).map(num), thousands: r.slice(2, 8).map(num) }))]));
if (Object.values(DISTRIBUTION).flat().some((r) => r.shares.concat(r.thousands).some((v) => v === null) || Math.abs(r.shares.reduce((a, b) => a + b, 0) - 100) > 4)) throw new Error("distribution changed");

// National percent columns of the feature tables.
const feature = async (file, column) => new Map(blocks(await sheet(file))[0].map((r) => [Number(r[0]), num(r[column])]));
const [bedrooms, baths, cooling, garage] = [await feature("bedrooms", 8), await feature("bathrooms", 10), await feature("aircond", 5), await feature("parking", 10)];
const FEATURES = SIZES.map(({ year }) => ({ year, fourBedrooms: bedrooms.get(year) ?? null, threeBaths: baths.get(year) ?? null, cooling: cooling.get(year) ?? null, threeCarGarage: garage.get(year) ?? null }));

writeDataModule("src/data/lane2/home-size.data.ts", {
  script: "scripts/lane2/fetch-home-size.mjs",
  types: `export type Region = "us" | "northeast" | "midwest" | "south" | "west";
/** Square feet of floor area, new single-family houses completed. */
export type SizeYear = { year: number; median: Record<Region, number>; average: Record<Region, number> };
/** Percent of completions with each feature; null where not published. */
export type FeatureYear = { year: number; fourBedrooms: number | null; threeBaths: number | null; cooling: number | null; threeCarGarage: number | null };`,
  exports: {
    RETRIEVED: { value: today() },
    SIZES: { type: "SizeYear[]", value: SIZES },
    DISTRIBUTION: { type: "Record<Region, { year: number; shares: number[]; thousands: number[] }[]>", value: DISTRIBUTION },
    FEATURES: { type: "FeatureYear[]", value: FEATURES },
  },
});
