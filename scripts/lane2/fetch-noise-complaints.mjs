/**
 * Noise complaints to New York City's 311 system.
 *
 * Source: NYC Open Data, "311 Service Requests"
 *   2010–2019: https://data.cityofnewyork.us/d/76ig-c548
 *   2020–now:  https://data.cityofnewyork.us/d/erm2-nwe9
 *
 * A complaint is a report, not a measurement of sound. Rows are complaint types
 * beginning "Noise". Addresses are only counted, never stored.
 *
 *   node scripts/lane2/fetch-noise-complaints.mjs
 */
import { fetchJson, mapLimit, today, writeDataModule } from "./lib.mjs";

const OLD = "https://data.cityofnewyork.us/resource/76ig-c548.json";
const NEW = "https://data.cityofnewyork.us/resource/erm2-nwe9.json";
const NOISE = "starts_with(complaint_type,'Noise')";
const FOCUS = 2025;
const query = (base, params) => fetchJson(`${base}?${new URLSearchParams({ $limit: "50000", ...params })}`);
const inYear = (year) => `${NOISE} AND created_date between '${year}-01-01T00:00:00' and '${year}-12-31T23:59:59.999'`;
const count = (row) => Number(row.count);
const YEARS = Array.from({ length: new Date().getFullYear() - 2009 }, (_, i) => 2010 + i);

// One query per year keeps each request small enough for the older dataset.
const quote = (text) => text.replaceAll("'", "''");
const perYear = await mapLimit(YEARS, 3, async (year) => {
  const base = year < 2020 ? OLD : NEW;
  const grouped = async (where) =>
    (
      await query(base, {
        $select: "complaint_type, open_data_channel_type AS channel, borough, count(*) AS count",
        $where: where,
        $group: "complaint_type, channel, borough",
      })
    ).map((row) => ({ ...row, y: year }));
  // The ten most complained-about addresses. Their text is used in one filter and never stored.
  const top = await query(base, {
    $select: "incident_address, borough, count(*) AS count",
    $where: `${inYear(year)} AND incident_address IS NOT NULL`,
    $group: "incident_address, borough",
    $order: "count DESC",
    $limit: "10",
  });
  const atTop = `${inYear(year)} AND incident_address='${quote(top[0].incident_address)}' AND borough='${top[0].borough}'`;
  return {
    year,
    all: await grouped(inYear(year)),
    top: await grouped(atTop),
    atTop,
    top1: count(top[0]),
    top10: top.reduce((s, r) => s + count(r), 0),
    topBorough: top[0].borough,
  };
});
const typeRows = perYear.flatMap((p) => p.all);
const topRows = perYear.flatMap((p) => p.top);
const [{ last }] = await query(NEW, { $select: "max(created_date) AS last", $where: NOISE });

const years = YEARS;
const typeTotals = new Map();
for (const r of typeRows) typeTotals.set(r.complaint_type, (typeTotals.get(r.complaint_type) ?? 0) + count(r));
const types = [...typeTotals].sort((a, b) => b[1] - a[1]).map(([name]) => name);
const pivot = (rows, field, keys) =>
  years.map((year) => {
    const row = { year };
    for (const key of keys) row[key] = 0;
    for (const r of rows.filter((x) => x.y === year)) {
      const key = keys.includes(r[field]) ? r[field] : "Other";
      row[key] = (row[key] ?? 0) + count(r);
    }
    return row;
  });
const BOROUGHS = ["BRONX", "BROOKLYN", "MANHATTAN", "QUEENS", "STATEN ISLAND"];
const CHANNELS = ["PHONE", "ONLINE", "MOBILE"];
const mainTypes = types.slice(0, 5);
const annual = perYear.map((p) => ({ year: p.year, total: p.all.reduce((s, r) => s + count(r), 0), top1: p.top1, top10: p.top10, topBorough: p.topBorough }));
const without = (rows) => [...rows, ...topRows.map((r) => ({ ...r, count: String(-count(r)) }))];
const pivots = (field, keys) => ({ all: pivot(typeRows, field, keys), withoutTop: pivot(without(typeRows), field, keys) });

const grid = async (where) => {
  const rows = await query(NEW, {
    $select: "date_extract_dow(created_date) AS dow, date_extract_hh(created_date) AS hour, count(*) AS count",
    $where: where,
    $group: "dow, hour",
  });
  const week = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const r of rows) week[Number(r.dow)][Number(r.hour)] = count(r);
  return week;
};
const focus = perYear.find((p) => p.year === FOCUS);
const week = await grid(inYear(FOCUS));
const topWeek = await grid(focus.atTop);
const monthly = await query(NEW, { $select: "date_extract_m(created_date) AS month, count(*) AS count", $where: focus.atTop, $group: "month", $order: "month" });
const atTopMix = await query(NEW, { $select: "descriptor, open_data_channel_type AS channel, count(*) AS count", $where: focus.atTop, $group: "descriptor, channel", $order: "count DESC" });
const mixShare = (field, value) => atTopMix.filter((r) => r[field] === value).reduce((s, r) => s + count(r), 0);

const addresses = [];
for (let offset = 0; ; offset += 50000) {
  const page = await query(NEW, {
    $select: "incident_address, borough, count(*) AS count",
    $where: `${inYear(FOCUS)} AND incident_address IS NOT NULL`,
    $group: "incident_address, borough",
    $order: "incident_address, borough",
    $offset: String(offset),
  });
  addresses.push(...page.map(count));
  if (page.length < 50000) break;
}
addresses.sort((a, b) => b - a);
const located = addresses.reduce((s, x) => s + x, 0);
const topShare = (fraction) => {
  const n = Math.round(addresses.length * fraction);
  return { addresses: n, complaints: addresses.slice(0, n).reduce((s, x) => s + x, 0) };
};
const bands = [
  ["1", 1, 1],
  ["2–5", 2, 5],
  ["6–20", 6, 20],
  ["21–100", 21, 100],
  ["101–1,000", 101, 1000],
  ["Over 1,000", 1001, Infinity],
].map(([label, lo, hi]) => {
  const hit = addresses.filter((x) => x >= lo && x <= hi);
  return { label, addresses: hit.length, complaints: hit.reduce((s, x) => s + x, 0) };
});

writeDataModule("src/data/lane2/noise-complaints.data.ts", {
  script: "scripts/lane2/fetch-noise-complaints.mjs",
  types: `export type YearRow = { year: number } & Record<string, number>;
export type Split = { all: YearRow[]; withoutTop: YearRow[] };
`,
  exports: {
    RETRIEVED: { value: today() },
    FOCUS_YEAR: { value: FOCUS },
    LATEST_DATE: { value: last.slice(0, 10) },
    ANNUAL: { type: "{ year: number; total: number; top1: number; top10: number; topBorough: string }[]", value: annual },
    TYPE_NAMES: { type: "string[]", value: [...mainTypes, "Other"] },
    BY_TYPE: { type: "Split", value: pivots("complaint_type", mainTypes) },
    BY_CHANNEL: { type: "Split", value: pivots("channel", CHANNELS) },
    BY_BOROUGH: { type: "Split", value: pivots("borough", BOROUGHS) },
    WEEK: {
      type: "{ all: number[][]; withoutTop: number[][] }",
      value: { all: week, withoutTop: week.map((day, d) => day.map((n, h) => n - topWeek[d][h])) },
    },
    TOP_ADDRESS: {
      value: {
        borough: focus.topBorough,
        complaints: focus.top1,
        monthly: Array.from({ length: 12 }, (_, i) => Number(monthly.find((r) => Number(r.month) === i + 1)?.count ?? 0)),
        loudMusic: mixShare("descriptor", "Loud Music/Party"),
        mobile: mixShare("channel", "MOBILE"),
        laterYear: Number((await query(NEW, { $select: "count(*) AS count", $where: focus.atTop.replace(inYear(FOCUS), inYear(FOCUS + 1)) }))[0].count),
      },
    },
    BANDS: { type: "{ label: string; addresses: number; complaints: number }[]", value: bands },
    ADDRESSES: {
      value: { total: addresses.length, located, top1: topShare(0.01), top10: topShare(0.1), once: bands[0].addresses, max: addresses[0] },
    },
  },
});
