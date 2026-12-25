// I bond and EE bond sales in TreasuryDirect, by month, from Treasury's Fiscal Data,
// with the I bond rates for new buyers from TreasuryDirect.
import { fetchJson, fetchText, today, writeDataModule } from "./lib.mjs";

const API = "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/od/securities_sales";
const SITE = "https://www.treasurydirect.gov/savings-bonds/i-bonds/";
// October 2017 shows purchases averaging far more than the annual limit allows, so the
// series starts with the first full year after it.
const FIRST_YEAR = 2018;
const RATES_FROM = "2002-11";
const ODD_MONTH = "2017-10";
const text = async (url) => (await fetchText(url)).replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
const need = (ok, what) => {
  if (!ok) throw new Error(what);
};

// Sales. The month we are in is incomplete, so it is left out.
const res = await fetchJson(`${API}?page%5Bsize%5D=10000&sort=record_date&filter=security_type_desc:eq:Savings%20Bond`);
need(res.data.length === res.meta["total-count"], "sales list is incomplete");
const thisMonth = today().slice(0, 7);
const byMonth = new Map();
let oddNet = 0;
let oddCount = 0;
for (const r of res.data) {
  if (r.record_date.startsWith(ODD_MONTH) && r.security_class_desc === "I") {
    oddNet += Number(r.net_sales_amt);
    oddCount += Number(r.securities_sold_cnt);
  }
  const month = r.record_date.slice(0, 7);
  if (month >= thisMonth || month < `${FIRST_YEAR}-01`) continue;
  const cls = r.security_class_desc;
  need(cls === "I" || cls === "EE", `unexpected class ${cls}`);
  const row = byMonth.get(month) ?? { month, i: 0, ee: 0, iCount: 0 };
  const net = Number(r.net_sales_amt);
  need(Number.isFinite(net), `no amount for ${month}`);
  if (cls === "I") {
    row.i += net;
    row.iCount += Number(r.securities_sold_cnt);
  } else row.ee += net;
  byMonth.set(month, row);
}
const MONTHS = [...byMonth.values()].map((m) => ({ month: m.month, i: Math.round(m.i), ee: Math.round(m.ee), iCount: m.iCount }));
const expected = (Number(thisMonth.slice(0, 4)) - FIRST_YEAR) * 12 + Number(thisMonth.slice(5)) - 1;
need(MONTHS.length === expected, `months missing: ${MONTHS.length} of ${expected}`);
const ODD = { month: ODD_MONTH, i: Math.round(oddNet), average: Math.round(oddNet / oddCount) };
need(ODD.average > 10000 && MONTHS.every((m) => m.i / m.iCount < 10000), "purchase averages no longer separate the odd month");

// Rates. Treasury sets a fixed rate and a six-month inflation rate each May and November.
const rates = await text(`${SITE}i-bonds-interest-rates/`);
need(rates.includes("[Fixed rate + (2 x semiannual inflation rate) + (fixed rate x semiannual inflation rate)]"), "rate formula changed");
const table = (from, to) => {
  const part = rates.slice(rates.indexOf(from), rates.indexOf(to, rates.indexOf(from)));
  return new Map([...part.matchAll(/(May|November) 1, (\d{4}) (-?\d+\.\d\d)%/g)].map((m) => [`${m[2]}-${m[1] === "May" ? "05" : "11"}`, Number(m[3]) / 100]));
};
const fixed = table("Date the fixed rate was set", "Date the inflation rate was set");
const inflationStart = rates.indexOf("Date the inflation rate was set");
const inflation = new Map([...rates.slice(inflationStart, inflationStart + 4000).matchAll(/(May|November) 1, (\d{4}) (-?\d+\.\d\d)%/g)].map((m) => [`${m[2]}-${m[1] === "May" ? "05" : "11"}`, Number(m[3]) / 100]));
const RATES = [...fixed.keys()]
  .filter((k) => k >= RATES_FROM && inflation.has(k))
  .sort()
  .map((start) => {
    const f = fixed.get(start);
    const s = inflation.get(start);
    return { start, fixed: Math.round(f * 1e4) / 100, composite: Math.round(Math.max(0, f + 2 * s + f * s) * 1e4) / 100 };
  });
need(RATES.length >= 48, `only ${RATES.length} rate periods read`);
const current = RATES.at(-1);
need(new RegExp(`Nov\\. 2026 Apr\\. 2027 ${current.composite.toFixed(2)}%`).test(rates) && current.start === "2026-11", `computed rate ${current.composite} does not match the table`);

// Purchase rules the article states.
const rules = await text(SITE);
for (const wording of ["up to $10,000 in electronic I bonds", "after 12 months", "lose the last 3 months of interest"]) {
  need(rules.includes(wording), `rule wording changed: ${wording}`);
}
const limits = await text("https://www.treasurydirect.gov/savings-bonds/how-much-can-i-spend-own/");
need(limits.includes("Gift bonds count toward the limit of the recipient, not the giver"), "gift limit wording changed");
need(rules.includes("As of January 1, 2025, I bonds are only available electronically"), "paper bond wording changed");
// The figures cover one sales channel.
const meta = await fetchJson("https://api.fiscaldata.treasury.gov/services/dtg/metadata/");
need(JSON.stringify(meta).includes("Securities Issued in TreasuryDirect: Sales"), "sales table description changed");

writeDataModule("src/data/lane2/savings-bonds.data.ts", {
  script: "scripts/lane2/fetch-savings-bonds.mjs",
  types: `export type BondMonth = { month: string; i: number; ee: number; iCount: number };
export type BondRate = { start: string; fixed: number; composite: number };`,
  exports: {
    RETRIEVED: { value: today() },
    ODD: { value: ODD },
    MONTHS: { type: "BondMonth[]", value: MONTHS },
    RATES: { type: "BondRate[]", value: RATES },
  },
});

const years = {};
for (const m of MONTHS) years[m.month.slice(0, 4)] = (years[m.month.slice(0, 4)] ?? 0) + m.i / 1e6;
console.log(Object.entries(years).map(([y, v]) => `${y}:${Math.round(v)}`).join(" "));
console.log(MONTHS.slice(-14).map((m) => `${m.month}:${Math.round(m.i / 1e6)}`).join(" "));
console.log(RATES.slice(-10).map((r) => `${r.start} ${r.fixed}/${r.composite}`).join(" | "));
const last = MONTHS.at(-1);
console.log("last", last.month, "highest since", [...MONTHS].slice(0, -1).reverse().find((m) => m.i >= last.i)?.month, "fixed since", [...RATES].slice(0, -1).reverse().find((r) => r.fixed >= current.fixed)?.start, "max composite", Math.max(...RATES.map((r) => r.composite)));
console.log(ODD);
