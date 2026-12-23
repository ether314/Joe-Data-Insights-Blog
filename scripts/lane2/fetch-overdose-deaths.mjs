/**
 * U.S. drug overdose deaths, 12-month-ending counts.
 *
 * Source: CDC/NCHS, VSRR Provisional Drug Overdose Death Counts
 *   https://data.cdc.gov/d/xkb8-kh2a
 *
 * "Predicted" values are CDC's counts adjusted for reporting delays; peaks and
 * falls are computed from them. Drug classes overlap: one death can involve several.
 *
 *   node scripts/lane2/fetch-overdose-deaths.mjs
 */
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const API = "https://data.cdc.gov/resource/xkb8-kh2a.json";
const TOTAL = "Number of Drug Overdose Deaths";
const DRUGS = {
  synthetic: "Synthetic opioids, excl. methadone (T40.4)",
  stimulants: "Psychostimulants with abuse potential (T43.6)",
  cocaine: "Cocaine (T40.5)",
  natural: "Natural & semi-synthetic opioids (T40.2)",
  heroin: "Heroin (T40.1)",
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const period = (row) => `${row.year}-${String(MONTHS.indexOf(row.month) + 1).padStart(2, "0")}`;
const query = (where) => fetchJson(`${API}?${new URLSearchParams({ $where: where, $limit: "50000" })}`);
const value = (row) => Number(row.predicted_value ?? row.data_value);
const byPeriod = (rows) => [...rows].sort((a, b) => period(a).localeCompare(period(b)));

const national = byPeriod(await query(`state='US'`));
const total = national.filter((r) => r.indicator === TOTAL);
const months = total.map((r) => period(r));
const lookup = (indicator) => new Map(national.filter((r) => r.indicator === indicator).map((r) => [period(r), r]));
const series = total.map((r) => ({ month: period(r), reported: Number(r.data_value), predicted: value(r) }));
const drugs = months.map((month) => {
  const row = { month };
  for (const [key, indicator] of Object.entries(DRUGS)) {
    const hit = lookup(indicator).get(month);
    row[key] = hit ? value(hit) : null;
  }
  return row;
});

// CDC reports New York City ("YC") apart from the rest of New York; add them back together.
const rawStates = byPeriod(await query(`state not in('US','PR') AND indicator='${TOTAL}'`));
const city = new Map(rawStates.filter((r) => r.state === "YC").map((r) => [period(r), r]));
const stateRows = rawStates
  .filter((r) => r.state !== "YC")
  .map((r) => (r.state === "NY" ? { ...r, data_value: Number(r.data_value) + Number(city.get(period(r)).data_value), predicted_value: value(r) + value(city.get(period(r))) } : r));
const latestMonth = months.at(-1);
const states = [...new Set(stateRows.map((r) => r.state))].sort().map((code) => {
  const rows = stateRows.filter((r) => r.state === code && r.data_value !== undefined);
  const peak = rows.reduce((a, b) => (value(b) > value(a) ? b : a));
  const latest = rows.at(-1);
  return {
    code,
    name: latest.state_name,
    peak: value(peak),
    peakMonth: period(peak),
    latest: value(latest),
    latestMonth: period(latest),
    y2019: value(rows.find((r) => period(r) === "2019-12")),
    y2019Reported: Number(rows.find((r) => period(r) === "2019-12").data_value),
    change: Math.round((1000 * (value(latest) - value(peak))) / value(peak)) / 10,
    reported: Number(latest.data_value),
    pendingPct: Math.round(Number(latest.percent_pending_investigation) * 100) / 100,
  };
});

const peak = series.reduce((a, b) => (b.predicted > a.predicted ? b : a));
const latest = series.at(-1);
const at = (month) => series.find((s) => s.month === month);
const latestRow = total.at(-1);
const current = states.filter((s) => s.latestMonth === latestMonth);

writeDataModule("src/data/lane2/overdose-deaths.data.ts", {
  script: "scripts/lane2/fetch-overdose-deaths.mjs",
  types: `export type Month = { month: string; reported: number; predicted: number };
export type DrugMonth = { month: string; synthetic: number | null; stimulants: number | null; cocaine: number | null; natural: number | null; heroin: number | null };
export type StateFall = { code: string; name: string; peak: number; peakMonth: string; latest: number; latestMonth: string; y2019: number; change: number; reported: number; y2019Reported: number; pendingPct: number };
`,
  exports: {
    RETRIEVED: { value: today() },
    SERIES: { type: "Month[]", value: series },
    DRUGS: { type: "DrugMonth[]", value: drugs },
    STATES: { type: "StateFall[]", value: states },
    HEADLINE: {
      value: {
        firstMonth: months[0],
        latest,
        peak,
        y2019: at("2019-12"),
        fallPct: Math.round((100 * (peak.predicted - latest.predicted)) / peak.predicted),
        pendingPct: Math.round(Number(latestRow.percent_pending_investigation) * 100) / 100,
        statesCurrent: current.length,
        statesBelow2019: current.filter((s) => s.latest < s.y2019).length,
        statesStillAbovePeakHalf: current.filter((s) => s.change > -20).length,
      },
    },
  },
});
