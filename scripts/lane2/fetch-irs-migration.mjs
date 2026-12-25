/**
 * State-to-state migration of tax filers and their income.
 *
 * Source: IRS Statistics of Income, U.S. Population Migration Data,
 * state-to-state outflow files (CSV), filing years 2011→2012 through 2023→2024.
 *   https://www.irs.gov/statistics/soi-tax-stats-migration-data
 *
 * Flows are built from the state-pair rows (50 states plus D.C.). The script
 * checks their sum against the IRS's own per-state total in every file.
 * Returns approximate households; AGI is from the second-year return.
 *
 *   node scripts/lane2/fetch-irs-migration.mjs
 */
import { fetchText, mapLimit, today, writeDataModule } from "./lib.mjs";

const FILES = ["1112", "1213", "1314", "1415", "1516", "1617", "1718", "1819", "1920", "2021", "2122", "2223", "2324"];
const label = (code) => `20${code.slice(0, 2)}–${code.slice(2)}`;

const STATE_NAMES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut",
  DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
  IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
  NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania",
  RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

function parse(csv) {
  const [header, ...lines] = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  const keys = header.toLowerCase().split(",");
  return lines.map((line) => Object.fromEntries(line.split(",").map((value, i) => [keys[i], value])));
}

const files = await mapLimit(FILES, 3, async (code) => ({
  code,
  rows: parse(await fetchText(`https://www.irs.gov/pub/irs-soi/stateoutflow${code}.csv`)),
}));

// FIPS → postal code, read from the destination columns of the newest file.
const postal = new Map();
for (const row of files.at(-1).rows) {
  const fips = Number(row.y2_statefips);
  if (fips <= 56 && STATE_NAMES[row.y2_state]) postal.set(fips, row.y2_state);
}
if (postal.size !== 51) throw new Error(`expected 51 states, found ${postal.size}`);

const states = Object.fromEntries([...postal.values()].sort().map((code) => [code, []]));
const national = [];
let latestPairs = [];
let largestGap = 0;

for (const { code, rows } of files) {
  const flow = Object.fromEntries(Object.keys(states).map((s) => [s, { inR: 0, outR: 0, inAgi: 0, outAgi: 0, inP: 0, outP: 0 }]));
  const published = {};
  const pairs = [];
  for (const row of rows) {
    const from = postal.get(Number(row.y1_statefips));
    if (!from) continue;
    if (/Total Migration[- ]US$/.test(row.y2_state_name)) {
      published[from] = Number(row.n1);
      continue;
    }
    const to = postal.get(Number(row.y2_statefips));
    if (!to || to === from || /Total|Non-migrant/i.test(row.y2_state_name)) continue;
    const returns = Number(row.n1);
    if (returns < 0) continue; // -1 marks a suppressed cell
    const people = Number(row.n2);
    const agi = Number(row.agi); // thousands of dollars
    flow[from].outR += returns;
    flow[from].outP += people;
    flow[from].outAgi += agi;
    flow[to].inR += returns;
    flow[to].inP += people;
    flow[to].inAgi += agi;
    pairs.push({ from, to, returns, agi });
  }
  for (const [state, total] of Object.entries(published)) {
    const gap = Math.abs(total - flow[state].outR);
    largestGap = Math.max(largestGap, gap);
    if (gap > 25) throw new Error(`${code} ${state}: state pairs differ from IRS total by ${gap} returns`);
  }
  if (Object.keys(published).length !== 51) throw new Error(`${code}: missing published totals`);
  for (const [state, f] of Object.entries(flow)) states[state].push([f.inR, f.outR, f.inAgi, f.outAgi, f.inP - f.outP]);
  const sum = (key) => Object.values(flow).reduce((s, f) => s + f[key], 0);
  national.push({ year: label(code), returns: sum("outR"), people: sum("outP"), agiBn: Math.round(sum("outAgi") / 1e5) / 10 });
  if (code === FILES.at(-1)) latestPairs = pairs;
}

const years = FILES.map(label);
const last = years.length - 1;
const at = (state, i) => {
  const [inR, outR, inAgi, outAgi, netP] = states[state][i];
  return { netReturns: inR - outR, netPeople: netP, netAgiBn: (inAgi - outAgi) / 1e6, inAvg: (inAgi * 1000) / inR, outAvg: (outAgi * 1000) / outR };
};
const ranked = (metric) =>
  Object.keys(states)
    .map((state) => ({ state, name: STATE_NAMES[state], value: at(state, last)[metric] }))
    .sort((a, b) => b.value - a.value);
const peak = (state, metric, direction) =>
  years
    .map((year, i) => ({ year, value: at(state, i)[metric] }))
    .reduce((a, b) => (direction * (b.value - a.value) > 0 ? b : a));

const latest = Object.fromEntries(["FL", "CA", "TX", "NY"].map((s) => [s, at(s, last)]));
const flPeak = peak("FL", "netReturns", 1);
const flPeakAgi = peak("FL", "netAgiBn", 1);
const caTrough = peak("CA", "netAgiBn", -1);
const byReturns = ranked("netReturns");
const byAgi = ranked("netAgiBn");

const headline = {
  firstYear: years[0],
  latestYear: years[last],
  moversLatest: national[last].returns,
  moversPeak: national.reduce((a, b) => (b.returns > a.returns ? b : a)),
  latest,
  flPeak,
  flPeakAgi,
  flDropPct: Math.round(100 * (1 - latest.FL.netReturns / flPeak.value)),
  caTrough,
  gainersReturns: byReturns.slice(0, 5),
  losersReturns: byReturns.slice(-5).reverse(),
  gainersAgi: byAgi.slice(0, 5),
  losersAgi: byAgi.slice(-5).reverse(),
  statesGainingReturns: byReturns.filter((s) => s.value > 0).length,
  largestCheckGap: largestGap,
};

const topFlows = [...latestPairs]
  .sort((a, b) => b.returns - a.returns)
  .slice(0, 15)
  .map((p) => ({ from: STATE_NAMES[p.from], to: STATE_NAMES[p.to], returns: p.returns, agiBn: p.agi / 1e6 })); // unrounded: the article rounds once

writeDataModule("src/data/lane2/irs-migration.data.ts", {
  script: "scripts/lane2/fetch-irs-migration.mjs",
  types: `/** [returns in, returns out, AGI in ($000), AGI out ($000), net individuals] for one filing-year pair */
export type StateYear = [number, number, number, number, number];
`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "string[]", value: years },
    STATE_NAMES: { type: "Record<string, string>", value: STATE_NAMES },
    STATES: { type: "Record<string, StateYear[]>", value: states },
    NATIONAL: { type: "{ year: string; returns: number; people: number; agiBn: number }[]", value: national },
    TOP_FLOWS: { type: "{ from: string; to: string; returns: number; agiBn: number }[]", value: topFlows },
    HEADLINE: { value: headline },
  },
});
console.log(JSON.stringify(headline, null, 1));
