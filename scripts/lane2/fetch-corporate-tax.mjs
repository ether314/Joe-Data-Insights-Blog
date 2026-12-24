// Corporate income tax: Treasury's Monthly Treasury Statement (cash), BEA profits
// and GDP, and IRS pages for the two changes that affect fiscal 2026.
// Do not add cbo.gov: it refused an automated request.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchJson, fetchText, today, writeDataModule } from "./lib.mjs";

const MTS = "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/mts";
const FIRST = 2015;
const LAST = 2026;
const bn = (v) => Math.round((Number(v) / 1e9) * 1000) / 1000;

// Table 4: corporate gross receipts, refunds and net, monthly and fiscal year to date.
const t4 = (await fetchJson(`${MTS}/mts_table_4?filter=classification_desc:eq:Corporation%20Income%20Taxes&sort=record_date&page[size]=500`)).data;
const at = (date) => {
  const rows = t4.filter((r) => r.record_date === date);
  if (rows.length !== 1) throw new Error(`table 4 ${date}: ${rows.length} rows`);
  return rows[0];
};

// Table 9: receipts by source, for the individual and total lines.
const septembers = Array.from({ length: LAST - FIRST + 1 }, (_, i) => `${FIRST + i}-09-30`);
const t9 = (await fetchJson(`${MTS}/mts_table_9?filter=record_date:in:(${septembers.join(",")}),line_code_nbr:in:(20,30,120)&page[size]=200`)).data;
const line = (date, code) => {
  const rows = t9.filter((r) => r.record_date === date && Number(r.line_code_nbr) === code);
  if (rows.length !== 1) throw new Error(`table 9 ${date} line ${code}: ${rows.length} rows`);
  return bn(rows[0].current_fytd_rcpt_outly_amt);
};

// BEA quarterly series, annual rates in millions. A fiscal year is the October to
// September average: the fourth quarter before plus the first three quarters.
const bea = await fetchText("https://apps.bea.gov/national/Release/TXT/NipaDataQ.txt");
function quarterly(code) {
  const out = new Map();
  for (const m of bea.matchAll(new RegExp(`^${code},(\\d{4}Q\\d),"?([\\d,.-]+)"?\\s*$`, "gm"))) out.set(m[1], Number(m[2].replace(/,/g, "")));
  if (!out.size) throw new Error(`BEA series ${code} missing`);
  return out;
}
const SERIES = { gdp: quarterly("A191RC"), profits: quarterly("A053RC"), adjusted: quarterly("A051RC"), accrued: quarterly("B075RC") };
const fiscal = (series, fy) => {
  const values = [`${fy - 1}Q4`, `${fy}Q1`, `${fy}Q2`, `${fy}Q3`].map((q) => series.get(q));
  if (values.some((v) => !(v > 0))) throw new Error(`BEA quarters missing for FY${fy}`);
  return Math.round(values.reduce((s, v) => s + v, 0) / 4 / 100) / 10;
};

const YEARS = septembers.map((date) => {
  const fy = Number(date.slice(0, 4));
  const r = at(date);
  const row = {
    fy,
    gross: bn(r.current_fytd_gross_rcpt_amt),
    refunds: bn(r.current_fytd_refund_amt),
    net: bn(r.current_fytd_net_rcpt_amt),
    individual: line(date, 20),
    receipts: line(date, 120),
    gdp: fiscal(SERIES.gdp, fy),
    profits: fiscal(SERIES.profits, fy),
    adjusted: fiscal(SERIES.adjusted, fy),
    accrued: fiscal(SERIES.accrued, fy),
  };
  if (Math.abs(row.gross - row.refunds - row.net) > 0.01) throw new Error(`FY${fy}: gross less refunds is not net`);
  if (Math.abs(line(date, 30) - row.net) > 0.01) throw new Error(`FY${fy}: tables 4 and 9 disagree`);
  return row;
});

// Months of the last two fiscal years and the current one, as first reported.
const MONTHS = t4
  .filter((r) => r.record_date >= `${LAST - 2}-10-01`)
  .map((r) => {
    const [y, m] = r.record_date.split("-").map(Number);
    return {
      month: r.record_date.slice(0, 7),
      fy: m >= 10 ? y + 1 : y,
      n: m >= 10 ? m - 9 : m + 3,
      gross: bn(r.current_month_gross_rcpt_amt),
      refunds: bn(r.current_month_refund_amt),
      net: bn(r.current_month_net_rcpt_amt),
    };
  });
for (const fy of [LAST - 1, LAST]) {
  const months = MONTHS.filter((m) => m.fy === fy);
  const year = YEARS.find((y) => y.fy === fy);
  const sum = months.reduce((s, m) => s + m.net, 0);
  if (months.length !== 12 || Math.abs(sum / year.net - 1) > 0.01) throw new Error(`FY${fy} months do not add up: ${sum} vs ${year.net}`);
}

// The statements the article makes about the law and the 2017 transition tax.
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
const must = (ok, what) => {
  if (!ok) throw new Error(`source wording changed: ${what}`);
};
const webinar = text(await fetchText("https://www.irs.gov/newsroom/understanding-the-working-families-tax-cuts-business-tax-provisions-youtube-video-text-script"));
must(webinar.includes("brings back full expensing of domestic research and experimental expenditures"), "research expensing");
must(webinar.includes("You can deduct domestic research costs beginning in 2025"), "research start year");
must(webinar.includes("July 4, 2025") && webinar.includes("date that OB3 was enacted"), "enactment date");
const installments = text(await fetchText("https://www.irs.gov/irm/part21/irm_21-005-013"));
must(/8% in years 1 through 5 15% in year 6 20% in year 7 25% in year 8/.test(installments), "installment schedule");
const disaster = text(await fetchText("https://www.irs.gov/newsroom/tax-relief-in-disaster-situations"));
must(disaster.includes("various deadlines postponed"), "disaster postponements");
const rate = text(await fetchText("https://www.irs.gov/publications/p542"));
must(rate.includes("multiplying taxable income by 21%"), "corporate rate");
async function pdfText(url) {
  const res = await fetch(url, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const file = join(mkdtempSync(join(tmpdir(), "irs-")), "doc.pdf");
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return execFileSync("pdftotext", [file, "-"]).toString().replace(/\s+/g, " ");
}
const notice = await pdfText("https://www.irs.gov/pub/irs-drop/n-26-11.pdf");
must(/40 percent for qualified property placed in service during 2025/.test(notice), "earlier phase-down rate");
const procedure = await pdfText("https://www.irs.gov/pub/irs-drop/rp-25-28.pdf");
must(/amortize any remaining unamortized amount with respect to such expenditures in full in the first taxable year beginning after December 31, 2024/.test(procedure), "research catch-up");
must(/ratably over the 2-taxable year period/.test(procedure), "research catch-up over two years");
must(installments.includes("inclusion period was December 1, 2017 through November 30, 2019"), "inclusion period");
const oldRates = await pdfText("https://www.irs.gov/pub/irs-prior/p542--2016.pdf");
must(oldRates.includes("18,333,333") && oldRates.includes("35%"), "top rate before 2018");
must(/permanent 100 percent additional first year depreciation deduction for qualified property acquired.{0,120}after January 19, 2025/.test(notice), "bonus depreciation");

writeDataModule("src/data/lane2/corporate-tax.data.ts", {
  script: "scripts/lane2/fetch-corporate-tax.mjs",
  types: `export type CorpYear = { fy: number; gross: number; refunds: number; net: number; individual: number; receipts: number; gdp: number; profits: number; adjusted: number; accrued: number };
export type CorpMonth = { month: string; fy: number; n: number; gross: number; refunds: number; net: number };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "CorpYear[]", value: YEARS },
    MONTHS: { type: "CorpMonth[]", value: MONTHS },
  },
});
for (const y of YEARS) console.log(Object.values(y).join(" "));
console.log(MONTHS.length, MONTHS[0].month, MONTHS.at(-1).month);
