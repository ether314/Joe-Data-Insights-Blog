// Treasury Fiscal Data: interest expense on the public debt, average interest
// rates, debt held by the public and federal receipts.
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const API = "https://api.fiscaldata.treasury.gov/services/api/fiscal_service";
const all = async (path) => {
  const json = await fetchJson(`${API}/${path}${path.includes("?") ? "&" : "?"}page%5Bsize%5D=10000`);
  if (json.meta.count !== json.meta["total-count"]) throw new Error(`truncated: ${path}`);
  return json.data;
};
const billions = (v) => Math.round(v / 1e8) / 10;
const PUBLIC = "INTEREST EXPENSE ON PUBLIC ISSUES";
const ACCOUNTS = "INTEREST EXPENSE ON GOVT ACCOUNT SERIES";

const expense = await all("v2/accounting/od/interest_expense?sort=record_date");
const rates = await all("v2/accounting/od/avg_interest_rates?sort=record_date");
const debt = await all("v2/accounting/od/debt_to_penny?sort=record_date");
const months = [...new Set(expense.map((r) => r.record_date))].sort();
const lastMonth = months[months.length - 1];
const total = (rows, category) => rows.filter((r) => r.expense_catg_desc === category).reduce((s, r) => s + Number(r.month_expense_amt), 0);
for (const r of expense) if (![PUBLIC, ACCOUNTS].includes(r.expense_catg_desc)) throw new Error(`unknown category ${r.expense_catg_desc}`);

// Federal receipts for a fiscal year, from the Monthly Treasury Statement.
const receiptsFor = async (year, reportDate) => {
  const rows = await all(`v1/accounting/mts/mts_table_1?filter=record_date:eq:${reportDate}`);
  const header = rows.find((r) => r.classification_desc === `FY ${year}`);
  const toDate = header && rows.find((r) => r.classification_desc === "Year-to-Date" && r.parent_id === header.classification_id);
  if (!toDate) throw new Error(`no receipts for FY ${year}`);
  return Number(toDate.current_month_gross_rcpt_amt);
};

// Fiscal years run October to September. FY2010 is skipped: the expense file
// starts partway through it.
const lastMonthNumber = Number(lastMonth.slice(5, 7));
const fiscalYear = (date) => Number(date.slice(0, 4)) + (Number(date.slice(5, 7)) >= 10 ? 1 : 0);
const LAST_FY = fiscalYear(lastMonth) - (lastMonthNumber === 9 ? 0 : 1);
const YEARS = [];
for (let year = 2011; year <= LAST_FY; year++) {
  const rows = expense.filter((r) => Number(r.record_fiscal_year) === year);
  if (new Set(rows.map((r) => r.record_date)).size !== 12) throw new Error(`FY ${year} is incomplete`);
  const end = debt.filter((r) => r.record_date <= `${year}-09-30`).pop();
  const rate = rates.find((r) => r.security_desc === "Total Marketable" && r.record_date === `${year}-09-30`);
  // The latest report carries revisions to the year just ended.
  const receipts = year >= 2015 ? await receiptsFor(year, year === LAST_FY ? lastMonth : `${year}-09-30`) : null;
  YEARS.push({ year, publicInterest: billions(total(rows, PUBLIC)), accountInterest: billions(total(rows, ACCOUNTS)), debtPublic: billions(Number(end.debt_held_public_amt)), rate: Number(rate.avg_interest_rate_amt), receipts: receipts === null ? null : billions(receipts) });
}

const current = fiscalYear(lastMonth);
const span = (year) => expense.filter((r) => Number(r.record_fiscal_year) === year && months.filter((m) => fiscalYear(m) === current).some((m) => m.slice(5) === r.record_date.slice(5)));
const TO_DATE = { year: current, through: lastMonth, publicInterest: billions(total(span(current), PUBLIC)), earlier: billions(total(span(current - 1), PUBLIC)) };

const KINDS = { "Total Marketable": "marketable", "Treasury Bills": "bills", "Treasury Notes": "notes", "Treasury Bonds": "bonds" };
const byDate = new Map();
for (const r of rates) {
  const key = KINDS[r.security_desc];
  if (!key) continue;
  if (!byDate.has(r.record_date)) byDate.set(r.record_date, { date: r.record_date });
  byDate.get(r.record_date)[key] = Number(r.avg_interest_rate_amt);
}
const RATES = [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
// A month with a class missing from the file stays blank for that class.
const blanks = RATES.filter((r) => Object.keys(r).length !== 5).map((r) => `${r.date} ${Object.keys(r).join("/")}`);
if (blanks.length > 3) throw new Error(`rates missing: ${blanks.join(", ")}`);
console.log("months with a blank class:", blanks);

// The budget's own "net interest" line for the latest fiscal year, for comparison.
const functions = await all(`v1/accounting/mts/mts_table_9?filter=record_date:eq:${LAST_FY}-09-30`);
const netRow = functions.find((r) => r.classification_desc === "Net Interest");
if (!netRow) throw new Error("no net interest line");
const NET_INTEREST = { year: LAST_FY, value: billions(Number(netRow.current_fytd_rcpt_outly_amt)) };

writeDataModule("src/data/lane2/interest.data.ts", {
  script: "scripts/lane2/fetch-interest.mjs",
  types: `export type Year = { year: number; publicInterest: number; accountInterest: number; debtPublic: number; rate: number; receipts: number | null };
export type Rate = { date: string; marketable?: number; bills?: number; notes?: number; bonds?: number };
export type ToDate = { year: number; through: string; publicInterest: number; earlier: number };`,
  exports: { RETRIEVED: { value: today() }, NET_INTEREST: { type: "{ year: number; value: number }", value: NET_INTEREST }, YEARS: { type: "Year[]", value: YEARS }, TO_DATE: { type: "ToDate", value: TO_DATE }, RATES: { type: "Rate[]", value: RATES } },
});
console.log(YEARS, TO_DATE, RATES.at(-1), RATES[0], Math.min(...RATES.filter((r) => r.marketable).map((r) => r.marketable)));
