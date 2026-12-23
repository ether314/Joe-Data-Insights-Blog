// Federal Aviation Administration, U.S. Civil Airmen Statistics: pilot certificates held and issued.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const URL = "https://www.faa.gov/data_research/aviation_data_statistics/civil_airmen_statistics/2025_Active_Civil_Airmen_Statistics_FINAL.xlsx";
const LAST = 2025;
// The workbook's published tables start in 2016; the 2014 and 2015 columns are hidden and are not used.
const FIRST = 2016;
const dir = mkdtempSync(join(tmpdir(), "airmen-"));
const res = await fetch(URL, { headers: { "User-Agent": "data-research-script/1.0" } });
if (!res.ok) throw new Error(`workbook ${res.status}`);
writeFileSync(join(dir, "airmen.xlsx"), Buffer.from(await res.arrayBuffer()));
// The last filter option (-1) writes every sheet to its own CSV file, with unformatted values.
execFileSync("libreoffice", ["--headless", "--convert-to", "csv:Text - txt - csv (StarCalc):44,34,76,1,,0,false,true,false,false,false,-1", "--outdir", dir, join(dir, "airmen.xlsx")], { stdio: "ignore" });

const fields = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").trim()).slice(0, -1);
const sheet = (name) => readFileSync(join(dir, `airmen-${name}.csv`), "utf8").split(/\r?\n/).map(fields);
const label = (v) => v.replace(/\d(,\d)*\//g, "").replace(/\(only\s*\)/i, "(only)").replace(/\s+/g, " ").trim();
const num = (v) => {
  if (!/^\d+(\.\d+)?$/.test(v)) throw new Error(`not a number: "${v}"`);
  return Number(v);
};

/** Rows of a table whose header lists the years; the first row with each label wins. */
const byYear = (name, wanted) => {
  const rows = sheet(name);
  const head = rows.find((r) => r.includes(String(LAST)) && r.includes(String(LAST - 1)));
  if (!head) throw new Error(`${name}: no year header`);
  const columns = head.map((v, i) => [Number(v), i]).filter(([y]) => y >= FIRST && y <= LAST);
  const out = {};
  for (const [key, text] of Object.entries(wanted)) {
    const row = rows.find((r) => label(r[0]) === text);
    if (!row) throw new Error(`${name}: no row "${text}"`);
    out[key] = row;
  }
  return columns.map(([year, i]) => ({ year, ...Object.fromEntries(Object.entries(out).map(([k, r]) => [k, num(r[i])])) })).sort((a, b) => a.year - b.year);
};
const CLASSES = { all: "Pilot--Total", student: "Student", private: "Private", commercial: "Commercial", airline: "Airline Transport" };
const HELD = byYear("T1", CLASSES);
const WOMEN = byYear("T2", { all: "Pilot--Total", student: "Student" });
const ISSUED = byYear("T17", CLASSES);

// Table 13: year, all pilots, student, sport, recreational, private, commercial, airline transport.
const AGE = sheet("T13").filter((r) => /^20\d\d$/.test(r[0])).map((r) => ({ year: Number(r[0]), all: num(r[1]), student: num(r[2]), private: num(r[5]), commercial: num(r[6]), airline: num(r[7]) })).sort((a, b) => a.year - b.year);
// Tables 12 and 12a: age group and number of certificate holders (first block is the latest year).
const groups = (name) => sheet(name).filter((r) => /^(\d\d-\d\d|80 and over|80 and Over)$/.test(r[0])).map((r) => ({ age: r[0], holders: num(r[1]), students: num(r[2]) }));
const everyone = groups("T12");
const women = new Map(groups("T12a").map((g) => [g.age.toLowerCase(), g]));
const AGE_GROUPS = everyone.map((g) => ({ age: g.age, all: g.holders, students: g.students, women: women.get(g.age.toLowerCase()).holders }));

const latest = HELD.at(-1);
if (HELD.at(-1).year !== LAST || Math.abs(AGE_GROUPS.reduce((a, g) => a + g.all, 0) - latest.all) > 5) throw new Error("age groups do not add up to the total");

writeDataModule("src/data/lane2/pilots.data.ts", {
  script: "scripts/lane2/fetch-pilots.mjs",
  types: `/** Certificates at December 31 (held) or issued for the first time in the calendar year. all includes classes not listed. */
export type PilotYear = { year: number; all: number; student: number; private: number; commercial: number; airline: number };`,
  exports: {
    RETRIEVED: { value: today() },
    HELD: { type: "PilotYear[]", value: HELD },
    WOMEN: { type: "{ year: number; all: number; student: number }[]", value: WOMEN },
    ISSUED: { type: "PilotYear[]", value: ISSUED },
    AGE: { type: "PilotYear[]", value: AGE },
    AGE_GROUPS: { type: "{ age: string; all: number; students: number; women: number }[]", value: AGE_GROUPS },
  },
});
