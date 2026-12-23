/**
 * Federal customs duty receipts and refunds by month.
 *
 * Source: U.S. Treasury, Monthly Treasury Statement, table 4 (receipts),
 * via the Fiscal Data API:
 *   https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/
 *
 *   node scripts/lane2/fetch-customs-duties.mjs
 */
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const API = "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/mts/mts_table_4";
const FIELDS = "record_date,current_month_gross_rcpt_amt,current_month_refund_amt,current_month_net_rcpt_amt";
const rows = async (line) =>
  (await fetchJson(`${API}?filter=classification_desc:eq:${encodeURIComponent(line)}&sort=record_date&page[size]=1000&fields=${FIELDS}`)).data;
// Billions to four decimals: annual sums must not accumulate monthly rounding.
const bn = (value) => Math.round(Number(value) / 1e5) / 1e4;

const customs = await rows("Customs Duties");
const receipts = new Map((await rows("Total -- Receipts")).map((r) => [r.record_date.slice(0, 7), bn(r.current_month_net_rcpt_amt)]));
const months = customs.map((r) => {
  const month = r.record_date.slice(0, 7);
  return {
    month,
    gross: bn(r.current_month_gross_rcpt_amt),
    refunds: bn(r.current_month_refund_amt),
    net: bn(r.current_month_net_rcpt_amt),
    receipts: receipts.get(month) ?? null,
  };
});

const sum = (list, key) => Math.round(list.reduce((s, r) => s + r[key], 0) * 1e4) / 1e4;
// Federal fiscal year N runs from October of N-1 through September of N.
const fiscalYear = (month) => Number(month.slice(0, 4)) + (Number(month.slice(5)) >= 10 ? 1 : 0);
const years = [...new Set(months.map((m) => fiscalYear(m.month)))].map((fy) => {
  const list = months.filter((m) => fiscalYear(m.month) === fy);
  return { fy, months: list.length, gross: sum(list, "gross"), refunds: sum(list, "refunds"), net: sum(list, "net"), receipts: sum(list, "receipts") };
});

const latest = months.at(-1);
const since = (from) => months.filter((m) => m.month >= from);
const peakGross = months.reduce((a, b) => (b.gross > a.gross ? b : a));
const refundWave = since("2026-05");
const before = months.filter((m) => m.month >= "2024-01" && m.month <= "2024-12");

writeDataModule("src/data/lane2/customs-duties.data.ts", {
  script: "scripts/lane2/fetch-customs-duties.mjs",
  types: `export type CustomsMonth = { month: string; gross: number; refunds: number; net: number; receipts: number | null };
export type CustomsYear = { fy: number; months: number; gross: number; refunds: number; net: number; receipts: number };
`,
  exports: {
    RETRIEVED: { value: today() },
    MONTHS: { type: "CustomsMonth[]", value: months },
    YEARS: { type: "CustomsYear[]", value: years },
    HEADLINE: {
      value: {
        latest,
        peakGross,
        average2024Gross: Math.round((sum(before, "gross") / before.length) * 100) / 100,
        refundWave: { from: "2026-05", gross: sum(refundWave, "gross"), refunds: sum(refundWave, "refunds"), net: sum(refundWave, "net") },
        negativeMonths: months.filter((m) => m.net < 0).map((m) => m.month),
      },
    },
  },
});
