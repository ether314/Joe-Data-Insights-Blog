// USAspending.gov: federal contract obligations by fiscal month, overall and by awarding department.
import { today, writeDataModule } from "./lib.mjs";

const URL = "https://api.usaspending.gov/api/v2/search/spending_over_time/";
const FIRST = 2008; // the search service starts at October 2007
const LAST = 2025; // fiscal 2026 is still subject to the Defense Department's reporting delay
const AGENCIES = [
  "Department of Defense",
  "Department of Veterans Affairs",
  "Department of Energy",
  "Department of Health and Human Services",
  "Department of Homeland Security",
  "General Services Administration",
  "National Aeronautics and Space Administration",
  "Department of State",
];

// The service takes one award type group per request: contract awards, then
// obligations recorded directly on umbrella agreements (indefinite delivery vehicles).
const GROUPS = [
  ["A", "B", "C", "D"],
  ["IDV_A", "IDV_B", "IDV_B_A", "IDV_B_B", "IDV_B_C", "IDV_C", "IDV_D", "IDV_E"],
];

/** Fiscal years of 12 amounts, October first, summed over both groups. */
async function months(extra) {
  const [awards, vehicles] = [await query(GROUPS[0], extra, true), await query(GROUPS[1], extra, false)];
  return awards.map((y, i) => ({ year: y.year, months: y.months.map((v, m) => v + vehicles[i].months[m]) }));
}

async function query(codes, extra, complete) {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "User-Agent": "data-research-script/1.0" },
    body: JSON.stringify({
      group: "month",
      filters: { award_type_codes: codes, time_period: [{ start_date: `${FIRST - 1}-10-01`, end_date: `${LAST}-09-30` }], ...extra },
    }),
    signal: AbortSignal.timeout(180_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { results } = await res.json();
  const years = [];
  for (let year = FIRST; year <= LAST; year++) {
    const amounts = Array(12).fill(null);
    for (const r of results) {
      if (Number(r.time_period.fiscal_year) === year) amounts[Number(r.time_period.month) - 1] = Math.round(r.aggregated_amount);
    }
    // Some buyers record nothing on umbrella agreements in some months.
    if (complete && amounts.includes(null)) throw new Error(`missing month in ${year}`);
    years.push({ year, months: amounts.map((v) => v ?? 0) });
  }
  return years;
}

const ALL = await months({});
const BY_AGENCY = [];
for (const name of AGENCIES) {
  BY_AGENCY.push({ name, years: await months({ agencies: [{ type: "awarding", tier: "toptier", name }] }) });
}

writeDataModule("src/data/lane2/contract-months.data.ts", {
  script: "scripts/lane2/fetch-contract-months.mjs",
  types: `/** Dollars obligated in each fiscal month, October first. */
export type FiscalYear = { year: number; months: number[] };
export type AgencyYears = { name: string; years: FiscalYear[] };`,
  exports: {
    RETRIEVED: { value: today() },
    ALL: { type: "FiscalYear[]", value: ALL },
    BY_AGENCY: { type: "AgencyYears[]", value: BY_AGENCY },
  },
});
