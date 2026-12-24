// Alcohol per person: NIAAA Surveillance Report #124 (1934–2024) and its data file through 2024
// (the reports page links the file ending "_final" under link text that still says 1970-2023).
// The file gives year-by-year beverage strengths from 1977.
// U.S. brewery shipments: Alcohol and Tobacco Tax and Trade Bureau (TTB) beer statistics.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const NIAAA = "https://www.niaaa.nih.gov/sites/default/files/";
const TTB = "https://www.ttb.gov/system/files/2025-05/";
const dir = mkdtempSync(join(tmpdir(), "beer-"));
const save = async (url, name) => {
  const res = await fetch(url, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  const path = join(dir, name);
  writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  return path;
};

// Table 1 of the report: gallons of ethanol per person, fixed beverage strengths.
const report = await save(`${NIAAA}surveillance-report124-capita-consumption.pdf`, "report.pdf");
const text = execFileSync("pdftotext", ["-layout", report, "-"], { encoding: "utf8", maxBuffer: 1 << 26 });
const table1 = text.slice(text.indexOf("Table 1. Apparent per capita ethanol consumption, United States, 1850"), text.indexOf("Table 2. Apparent alcohol consumption for States"));
const PER_PERSON = [...table1.matchAll(/^\s*(\d{4}) \.{6,}\s+(\d\.\d\d)\s+(\d\.\d\d)\s+(\d\.\d\d)\s+(\d\.\d\d)\s*$/gm)]
  .map((m) => ({ year: Number(m[1]), beer: Number(m[2]), wine: Number(m[3]), spirits: Number(m[4]), all: Number(m[5]) }))
  .filter((r) => r.year >= 1934)
  .sort((a, b) => a.year - b.year);
if (PER_PERSON.length !== 91 || PER_PERSON.some((r, i) => r.year !== 1934 + i)) throw new Error(`Table 1: ${PER_PERSON.length} years`);

// Data file, national rows (geography 99): year, place, type, gallons, ethanol, population 14+, per person
// (in ten-thousandths), decile, population 21+, per person, decile, source, year-by-year strength, ethanol at that strength.
const lines = readFileSync(await save(`${NIAAA}pcyr1970-2024_final.txt`, "pcyr.txt"), "utf8").split(/\r?\n/);
const national = new Map();
for (const line of lines.filter((l) => /^\d{4} 99 [123] /.test(l) && Number(l.slice(0, 4)) >= 1977)) {
  const f = line.trim().split(/\s+/);
  const year = Number(f[0]);
  const kind = { 1: "spirits", 2: "wine", 3: "beer" }[f[2]];
  const [fixed, pop, printed, abv, varying] = [f[4], f[5], f[6], f[12], f[13]].map(Number);
  // The file prints fixed-strength gallons per person itself; recomputing it checks that the fields line up.
  if (f.length !== 14 || !varying || Math.abs((10000 * fixed) / pop - printed) > 1) throw new Error(`${year} ${kind}: unexpected record`);
  national.set(year, { ...national.get(year), year, [`${kind}Fixed`]: +(fixed / pop).toFixed(5), [`${kind}Varying`]: +(varying / pop).toFixed(5), [`${kind}Abv`]: abv / 10 });
}
const STRENGTH = [...national.values()].sort((a, b) => a.year - b.year);
if (STRENGTH[0].year !== 1977 || STRENGTH.at(-1).year !== 2024 || STRENGTH.length !== 48) throw new Error("data file years");

const csv = async (name) => {
  const [head, ...rows] = readFileSync(await save(TTB + name, name), "utf8").replace(/^\uFEFF/, "").trim().split(/\r?\n/).map((l) => l.split(","));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const annual = await csv("Beer_National_Report_Annual_csv.csv");
const monthly = await csv("Beer_National_Report_Monthly_csv.csv");
const taxable = (r) => r.Statistical_Group === "2-Removals" && (r.Statistical_Detail === "0-Category Total" || r.Statistical_Detail === "2-Taxable*") && r.Statistical_Category.replace(/\*/g, "").match(/Taxable|0-Category Total/);
const produced = (r) => r.Statistical_Group === "1-Production";
const pick = (rows, test, year) => {
  const found = rows.filter((r) => Number(r.Year) === year && test(r));
  if (found.length !== 1) throw new Error(`annual ${year}: ${found.length} rows`);
  return Number(found[0].Value);
};
const years = [...new Set(annual.map((r) => Number(r.Year)))].sort((a, b) => a - b);
const SHIPMENTS = years.map((year) => ({ year, shipped: pick(annual, taxable, year), produced: pick(annual, produced, year) }));

/** Sum of the monthly totals for January to September. Quarterly filers report in quarter-end months. */
const nineMonths = (year) => {
  const rows = monthly.filter((r) => Number(r.Year) === year && Number(r.CY_Month_Number) <= 9 && taxable(r));
  if (rows.length !== 9) throw new Error(`monthly ${year}: ${rows.length} rows`);
  return rows.reduce((a, r) => a + Number(r.Value), 0);
};
const lastYear = years.at(-1);
const filers = (year) => Number(monthly.find((r) => Number(r.Year) === year && Number(r.CY_Month_Number) === 9 && r.Statistical_Detail === "Number of Industry Members").Value);
const NINE_MONTHS = { year: lastYear + 1, previous: nineMonths(lastYear), current: nineMonths(lastYear + 1), previousFilers: filers(lastYear), filers: filers(lastYear + 1) };

// Brewers grouped by how much each produced: number of breweries and barrels produced.
const sizes = await save(`${TTB}BrewersProduction_22-MAY-2025.xlsx`, "sizes.xlsx");
execFileSync("libreoffice", ["--headless", "--convert-to", "csv:Text - txt - csv (StarCalc):44,34,76,1,,0,false,true,false,false,false,-1", "--outdir", dir, sizes], { stdio: "ignore" });
const fields = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").trim()).slice(0, -1);
const BANDS = [
  ["Over 1 million", ["Greater Than 1,000,000 Barrels"]],
  ["100,000 to 1 million", ["Greater Than 500,000 to 1,000,000 Barrels", "Greater Than 100,000 to 500,000 Barrels"]],
  ["7,500 to 100,000", ["Greater Than 60,000 to 100,000 Barrels", "Greater Than 30,000 to 60,000 Barrels", "Greater Than 15,000 to 30,000 Barrels", "Greater Than 7,500 to 15,000 Barrels"]],
  ["Up to 7,500", ["Greater Than 1,000 to 7,500 Barrels", "Greater Than 0 to 1,000 Barrels"]],
  ["None produced", ["0 Barrels"]],
];
const SIZES = [2015, 2025].flatMap((year) => {
  const rows = readFileSync(join(dir, `sizes-${year}.csv`), "utf8").split(/\r?\n/).map(fields);
  const band = ([label, names]) => {
    const found = names.map((n) => rows.find((r) => r[0] === n));
    if (found.some((r) => !r)) throw new Error(`sizes ${year}: ${label}`);
    return { year, band: label, breweries: found.reduce((a, r) => a + Number(r[1]), 0), barrels: Math.round(found.reduce((a, r) => a + Number(r[2]), 0)) };
  };
  const out = BANDS.map(band);
  const total = rows.find((r) => r[0] === "Total");
  if (out.reduce((a, b) => a + b.breweries, 0) !== Number(total[1]) || Math.abs(out.reduce((a, b) => a + b.barrels, 0) - Number(total[2])) > 10) throw new Error(`sizes ${year}: bands do not add up`);
  return out;
});

writeDataModule("src/data/lane2/beer.data.ts", {
  script: "scripts/lane2/fetch-beer.mjs",
  types: `/** Gallons of pure alcohol per person aged 14 or older (15 or older before 1970). */
export type PerPersonYear = { year: number; beer: number; wine: number; spirits: number; all: number };
/** Per person 14+, with fixed or year-by-year assumed strengths; Abv is the year-by-year percentage. */
export type StrengthYear = { year: number; beerFixed: number; wineFixed: number; spiritsFixed: number; beerVarying: number; wineVarying: number; spiritsVarying: number; beerAbv: number; wineAbv: number; spiritsAbv: number };`,
  exports: {
    RETRIEVED: { value: today() },
    PER_PERSON: { type: "PerPersonYear[]", value: PER_PERSON },
    STRENGTH: { type: "StrengthYear[]", value: STRENGTH },
    SHIPMENTS: { type: "{ year: number; shipped: number; produced: number }[]", value: SHIPMENTS },
    NINE_MONTHS: { type: "{ year: number; previous: number; current: number; previousFilers: number; filers: number }", value: NINE_MONTHS },
    SIZES: { type: "{ year: number; band: string; breweries: number; barrels: number }[]", value: SIZES },
  },
});
