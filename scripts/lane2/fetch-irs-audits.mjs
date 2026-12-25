// IRS examination (audit) coverage of individual returns by tax year, from the
// IRS Data Book, plus the latest fiscal year's audit and notice counts.
// Needs the `unzip` command.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.irs.gov/pub/irs-soi/";
// Each tax year is read from the newest edition used here that still shows it.
const EDITIONS = [
  { file: "25db-3-01-ex.xlsx", edition: 2025, years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023] },
  { file: "24dbs03t17ex.xlsx", edition: 2024, years: [2014] },
  { file: "22dbs03t17ex.xlsx", edition: 2022, years: [2012, 2013] },
  { file: "20dbs03t17ex.xlsx", edition: 2020, years: [2010, 2011] },
];
// key -> start of the row label
const CLASSES = {
  all: "Individual income tax returns, total",
  none: "No total positive income",
  u25: "$1 under $25,000",
  u50: "$25,000 under $50,000",
  u75: "$50,000 under $75,000",
  u100: "$75,000 under $100,000",
  u200: "$100,000 under $200,000",
  u500: "$200,000 under $500,000",
  u1m: "$500,000 under $1,000,000",
  u5m: "$1,000,000 under $5,000,000",
  u10m: "$5,000,000 under $10,000,000",
  top: "$10,000,000 or more",
  eitc: "Returns with earned income tax credit",
};
const need = (ok, what) => {
  if (!ok) throw new Error(what);
};
const dir = mkdtempSync(join(tmpdir(), "irs-"));
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, "&");

/** The first sheet as a list of rows, each a map from column number to text. */
async function sheet(file) {
  const res = await fetch(BASE + file, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${file} ${res.status}`);
  const path = join(dir, file);
  writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  const part = (name) => execFileSync("unzip", ["-p", path, name], { maxBuffer: 1 << 28 }).toString();
  const shared = [...part("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => decode([...m[1].matchAll(/<t(?: [^>]*)?>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join("")));
  return [...part("xl/worksheets/sheet1.xml").matchAll(/<row [^>]*?>([\s\S]*?)<\/row>/g)].map((row) => {
    const cells = {};
    for (const c of row[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = c[3]?.match(/<v>([\s\S]*?)<\/v>/)?.[1];
      if (v === undefined) continue;
      const column = [...c[1]].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
      cells[column] = /t="s"/.test(c[2]) ? shared[Number(v)] : v;
    }
    return cells;
  });
}

const found = new Map();
let footnotes = "";
for (const { file, edition, years } of EDITIONS) {
  const rows = await sheet(file);
  if (edition === 2025) footnotes = rows.map((r) => r[1] ?? "").join(" ").replace(/\s+/g, " ");
  const header = rows.find((r) => Object.values(r).some((v) => /^Tax Year \d{4}/.test(v)));
  const columns = new Map(Object.entries(header).flatMap(([col, v]) => (/^Tax Year \d{4}/.test(v) ? [[Number(v.slice(9, 13)), Number(col)]] : [])));
  // The individual rows come first; corporate rows repeat the money brackets below them.
  const end = rows.findIndex((r) => r[1]?.startsWith("Corporation income tax returns"));
  need(end > 0, `${file}: no corporate section`);
  for (const year of years) {
    const col = columns.get(year);
    need(col, `${file}: no column for ${year}`);
    const classes = {};
    for (const [key, label] of Object.entries(CLASSES)) {
      const hits = rows.slice(0, end).filter((r) => r[1]?.trim().startsWith(label));
      need(hits.length === 1, `${file}: ${hits.length} rows for ${label}`);
      // "d" means a handful of open cases withheld to protect taxpayers; count them as none.
      const [filed, closed, open, published] = [0, 1, 2, 3].map((i) => (i === 2 && hits[0][col + i] === "d" ? 0 : Number(hits[0][col + i])));
      need([filed, closed, open].every(Number.isFinite), `${file}: bad numbers for ${year} ${label}`);
      const rate = (100 * (closed + open)) / filed;
      need(!Number.isFinite(published) || Math.abs(rate - published) <= 0.11, `${file}: ${year} ${key} rate ${rate} vs ${published}`);
      classes[key] = { filed, examined: closed + open };
    }
    found.set(year, { year, edition, classes });
  }
}
const YEARS = [...found.values()].sort((a, b) => a.year - b.year);
need(YEARS.length === 14 && YEARS[0].year === 2010 && YEARS.at(-1).year === 2023, "tax years missing");
need(footnotes.includes("closed as of September 30, 2025"), "status date changed");
need(footnotes.includes("normal 3-year statute"), "statute note changed");
need(footnotes.includes("This percentage may increase in future years"), "coverage note changed");
need(footnotes.includes("on the basis of an earned income tax credit (EITC) claim"), "credit note changed");
need(footnotes.includes("3 years after the return was due, or 6 years if the income on the return was understated by 25% or more"), "statute wording changed");
need(footnotes.includes("Tax Year 2021 is the most recent year outside of the normal statute period"), "statute year changed");

// How far a year can move after it is first reported: tax year 2016 in the 2020 edition.
const old = await sheet("20dbs03t17ex.xlsx");
const oldHeader = old.find((r) => Object.values(r).some((v) => /^Tax Year \d{4}/.test(v)));
const oldCol = Number(Object.entries(oldHeader).find(([, v]) => v.startsWith("Tax Year 2016"))[0]);
const oldRow = old.find((r) => r[1]?.trim().startsWith(CLASSES.all));
const oldCount = (label) => {
  const row = old.find((r) => r[1]?.trim().startsWith(label));
  return { filed: Number(row[oldCol]), examined: Number(row[oldCol + 1]) + Number(row[oldCol + 2]) };
};
const REVISION = { year: 2016, edition: 2020, all: oldCount(CLASSES.all), u5m: oldCount(CLASSES.u5m) };
need(oldRow && REVISION.all.filed > 1e8 && REVISION.u5m.examined > 0, "old edition figure missing");

// Fiscal year 2025 activity.
const activity = new Map((await sheet("25dbfigure04.xlsx")).filter((r) => r[1] && r[2]).map((r) => [r[1].trim(), Number(r[2])]));
const count = (label) => {
  const value = activity.get(label);
  need(Number.isFinite(value), `no count for ${label}`);
  return value;
};
// Examinations of individual returns by type (Table 3-2), and math error notices for
// every tax year (Table 3-9; Figure 4 counts only the newest year's returns).
const byType = await sheet("25db-3-02-ex.xlsx");
const individual = byType.find((r) => r[1]?.trim().startsWith(CLASSES.all));
const notices = (await sheet("25db-3-09-nm.xlsx")).find((r) => r[1]?.trim().startsWith("Math error notices"));
const FY2025 = {
  exams: Number(individual[2]),
  field: Number(individual[3]),
  mail: Number(individual[4]),
  underreporter: count("Automated Underreporter program, cases closed"),
  mathNotices: Number(notices[2]) + Number(notices[4]),
};
need(FY2025.field + FY2025.mail === FY2025.exams && FY2025.exams > 1e5, "exam types do not add up");
need(Number(notices[2]) === count("Math errors notices sent"), "math notices disagree with Figure 4");

const types = `export type AuditClass = { filed: number; examined: number };
export type AuditYear = {
  year: number;
  /** Data Book edition (fiscal year) the figures come from. */
  edition: number;
  classes: Record<${Object.keys(CLASSES).map((k) => `"${k}"`).join(" | ")}, AuditClass>;
};
`;
writeDataModule("src/data/lane2/irs-audits.data.ts", {
  script: "scripts/lane2/fetch-irs-audits.mjs",
  types,
  exports: { YEARS: { type: "AuditYear[]", value: YEARS }, FY2025: { value: FY2025 }, REVISION: { value: REVISION }, RETRIEVED: { value: today() } },
});
for (const y of YEARS) console.log(y.year, y.edition, Object.entries(y.classes).map(([k, v]) => `${k}:${((100 * v.examined) / v.filed).toFixed(2)}`).join(" "));
console.log(FY2025);
