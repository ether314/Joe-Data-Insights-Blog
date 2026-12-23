// Administrative Office of the U.S. Courts, table F-2: bankruptcy cases filed in the 12 months to September 30,
// split by chapter and by whether the debt is mainly business or nonbusiness.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mapLimit, today, writeDataModule } from "./lib.mjs";

const SITE = "https://www.uscourts.gov";
const FIRST = 2007;
const LAST = 2026;
const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
const dir = mkdtempSync(join(tmpdir(), "bk-"));
const get = async (url) => {
  const res = await fetch(url, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
};

await mapLimit(YEARS, 3, async (year) => {
  const page = (await get(`${SITE}/data-news/data-tables/${year}/09/30/bankruptcy-filings/f-2`)).toString("utf8");
  const href = [...page.matchAll(/href="([^"]+\.xlsx?)"/g)].map((m) => m[1]).find((h) => /f[-_]?0?2/i.test(h.split("/").pop()));
  if (!href) throw new Error(`${year}: no spreadsheet link`);
  writeFileSync(join(dir, `${year}.${href.split(".").pop()}`), await get(SITE + href));
});

const fields = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").trim()).slice(0, -1);
const rowsOf = (year) => {
  const name = [`${year}.xlsx`, `${year}.xls`].find((n) => { try { readFileSync(join(dir, n)); return true; } catch { return false; } });
  execFileSync("libreoffice", ["--headless", "--convert-to", "csv:Text - txt - csv (StarCalc):44,34,76,1,,0,false,true,false", "--outdir", dir, join(dir, name)], { stdio: "ignore" });
  return readFileSync(join(dir, `${year}.csv`), "utf8").split(/\r?\n/).map(fields);
};
/**
 * The 14 counts after the row label. Newer tables list all chapters (total, 7, 11, 13, other), business (the same
 * five) and nonbusiness (total, 7, 11, 13). Older ones list total, 7, 11, 12, 13 for the first two groups, so
 * chapters 9 and 15 appear only in the totals.
 */
const counts = (row, older) => {
  const values = row.slice(1).filter((v) => v !== "").map((v) => (v === "-" ? 0 : Number(v.replace(/,/g, ""))));
  // Some years add a trailing sort-order column.
  if (values.length < 14 || values.length > 15 || values.slice(0, 14).some((v) => !Number.isInteger(v))) return null;
  const [all, a7, a11, x, y, bus, b7, b11, bx, by, non, n7, n11, n13] = values;
  const parts = older ? all >= a7 + a11 + x + y && bus >= b7 + b11 + bx + by : all === a7 + a11 + x + y && bus === b7 + b11 + bx + by;
  // Older tables also leave a handful of nonbusiness cases outside the three chapters shown.
  const chapters = older ? non >= n7 + n11 + n13 && non - (n7 + n11 + n13) <= non / 1000 : non === n7 + n11 + n13;
  const adds = parts && chapters && all === bus + non;
  return adds ? { all, business: bus, businessCh11: b11, nonbusiness: non, ch7: n7, ch11: n11, ch13: n13 } : null;
};
const label = (row) => (row[0] ?? "").replace(/[.\s¹²³⁴]+/g, "").replace(/^GUAM$/, "GU").replace(/^NMI$/, "MP");
const STATE_OF = (district) => district.split(",")[0].trim();

const YEARLY = [];
let STATES = [];
for (const year of YEARS) {
  const rows = rowsOf(year);
  const older = !rows.slice(0, 20).some((r) => r.some((v) => /other/i.test(v)));
  const totalRow = rows.find((r) => /^total$/i.test(label(r)) && counts(r, older));
  if (!totalRow) throw new Error(`${year}: no total row that adds up`);
  YEARLY.push({ year, ...counts(totalRow, older) });
  if (year === LAST || year === 2019) {
    // District rows are labeled by postal code, with a direction for states that have several courts.
    const byState = new Map();
    for (const r of rows.filter((row) => /^[A-Z]{2}(,[NEWCMS])?$/.test(label(row)))) {
      const c = counts(r, older);
      if (!c) throw new Error(`${year} ${r[0]}: row does not add up`);
      const code = STATE_OF(label(r));
      const s = byState.get(code) ?? { nonbusiness: 0, ch13: 0 };
      byState.set(code, { nonbusiness: s.nonbusiness + c.nonbusiness, ch13: s.ch13 + c.ch13 });
    }
    const sum = [...byState.values()].reduce((a, s) => a + s.nonbusiness, 0);
    if (sum !== YEARLY.at(-1).nonbusiness) throw new Error(`${year}: districts add to ${sum}, not ${YEARLY.at(-1).nonbusiness}`);
    if (year === 2019) STATES = [...byState].map(([code, s]) => ({ code, before: s }));
    else STATES = STATES.map(({ code, before }) => ({ code, nonbusiness2019: before.nonbusiness, ch132019: before.ch13, nonbusiness: byState.get(code).nonbusiness, ch13: byState.get(code).ch13 }));
  }
}

const NAMES = new Map("AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,DC District of Columbia,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming,PR Puerto Rico,GU Guam,VI Virgin Islands,MP Northern Mariana Islands".split(",").map((s) => [s.slice(0, 2), s.slice(3)]));
if (STATES.some((s) => !NAMES.has(s.code)) || STATES.length !== NAMES.size) throw new Error("state codes do not match");
STATES = STATES.map((s) => ({ name: NAMES.get(s.code), ...s }));

writeDataModule("src/data/lane2/bankruptcy.data.ts", {
  script: "scripts/lane2/fetch-bankruptcy.mjs",
  types: `/** Cases filed in the 12 months ending September 30 of the year. ch7, ch11 and ch13 are nonbusiness cases. */
export type FilingYear = { year: number; all: number; business: number; businessCh11: number; nonbusiness: number; ch7: number; ch11: number; ch13: number };
/** Nonbusiness cases by state or territory, latest year and 2019. */
export type StateFilings = { name: string; code: string; nonbusiness: number; ch13: number; nonbusiness2019: number; ch132019: number };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARLY: { type: "FilingYear[]", value: YEARLY },
    STATES: { type: "StateFilings[]", value: STATES },
  },
});
