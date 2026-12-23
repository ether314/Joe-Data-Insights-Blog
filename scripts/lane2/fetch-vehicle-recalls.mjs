/**
 * U.S. vehicle and equipment recall campaigns.
 *
 * Source: NHTSA, "Recalls Data" on the DOT open data portal
 *   https://data.transportation.gov/d/6axg-epim
 *
 * "Potentially affected" is the count filed for a campaign. One vehicle can be in
 * several campaigns, so sums are recall-vehicle instances, not distinct vehicles.
 *
 *   node scripts/lane2/fetch-vehicle-recalls.mjs
 */
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const API = "https://data.transportation.gov/resource/6axg-epim.json";
const FROM = 2016;
const TO = 2025;
const rows = await fetchJson(`${API}?${new URLSearchParams({ $limit: "50000" })}`);
const all = rows.map((r) => ({
  date: r.report_received_date.slice(0, 10),
  year: Number(r.report_received_date.slice(0, 4)),
  id: r.nhtsa_id,
  type: r.recall_type,
  maker: r.manufacturer,
  component: r.component,
  affected: Number(r.potentially_affected ?? 0),
  park: r.fire_risk_when_parked === "Yes",
  stop: r.do_not_drive === "Yes",
}));
const sum = (list) => list.reduce((s, r) => s + r.affected, 0);
const group = (list, key) => {
  const map = new Map();
  for (const item of list) {
    const k = key(item);
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(item);
  }
  return map;
};

const vehicle = all.filter((r) => r.type === "Vehicle");
const annual = [...group(vehicle.filter((r) => r.year >= 1980), (r) => r.year)]
  .map(([year, list]) => {
    const sorted = [...list].sort((a, b) => b.affected - a.affected);
    return {
      year,
      campaigns: list.length,
      affected: sum(list),
      top10: sum(sorted.slice(0, 10)),
      median: sorted[Math.floor(sorted.length / 2)].affected,
      park: list.filter((r) => r.park).length,
      stop: list.filter((r) => r.stop).length,
    };
  })
  .sort((a, b) => a.year - b.year);

const window = vehicle.filter((r) => r.year >= FROM && r.year <= TO).sort((a, b) => b.affected - a.affected);
const total = sum(window);
const top = (fraction) => {
  const n = Math.round(window.length * fraction);
  return { campaigns: n, affected: sum(window.slice(0, n)) };
};
const BANDS = [
  ["Under 100", 0, 99],
  ["100–999", 100, 999],
  ["1,000–9,999", 1000, 9999],
  ["10,000–99,999", 10000, 99999],
  ["100,000–999,999", 100000, 999999],
  ["1 million or more", 1000000, Infinity],
];
const bands = BANDS.map(([label, lo, hi]) => {
  const hit = window.filter((r) => r.affected >= lo && r.affected <= hi);
  return { label, campaigns: hit.length, affected: sum(hit) };
});
const rank = (key) =>
  [...group(window, key)].map(([name, list]) => ({ name, campaigns: list.length, affected: sum(list) }));
const makers = rank((r) => r.maker);
const byAffected = (list) => [...list].sort((a, b) => b.affected - a.affected);
const byCampaigns = (list) => [...list].sort((a, b) => b.campaigns - a.campaigns);

const flagged = (flag) => all.filter((r) => r[flag]).map((r) => r.date).sort();
const types = [...group(all.filter((r) => r.year >= FROM && r.year <= TO), (r) => r.type)].map(([name, list]) => ({
  name,
  campaigns: list.length,
  affected: sum(list),
}));

writeDataModule("src/data/lane2/vehicle-recalls.data.ts", {
  script: "scripts/lane2/fetch-vehicle-recalls.mjs",
  types: `export type RecallYear = { year: number; campaigns: number; affected: number; top10: number; median: number; park: number; stop: number };
export type Share = { label: string; campaigns: number; affected: number };
export type Ranked = { name: string; campaigns: number; affected: number };
export type Campaign = { id: string; year: number; maker: string; component: string; affected: number };
`,
  exports: {
    RETRIEVED: { value: today() },
    FROM: { value: FROM },
    TO: { value: TO },
    ANNUAL: { type: "RecallYear[]", value: annual },
    BANDS: { type: "Share[]", value: bands },
    MAKERS_BY_AFFECTED: { type: "Ranked[]", value: byAffected(makers).slice(0, 15) },
    MAKERS_BY_CAMPAIGNS: { type: "Ranked[]", value: byCampaigns(makers).slice(0, 15) },
    COMPONENTS: { type: "Ranked[]", value: byAffected(rank((r) => r.component)).slice(0, 12) },
    TYPES: { type: "Ranked[]", value: byAffected(types) },
    LARGEST: {
      type: "Campaign[]",
      value: window.slice(0, 10).map((r) => ({ id: r.id, year: r.year, maker: r.maker, component: r.component, affected: r.affected })),
    },
    HEADLINE: {
      value: {
        campaigns: window.length,
        affected: total,
        median: window[Math.floor(window.length / 2)].affected,
        top1: top(0.01),
        top10: top(0.1),
        small: window.filter((r) => r.affected < 1000).length,
        firstParkFlag: flagged("park")[0],
        firstStopFlag: flagged("stop")[0],
        parkInWindow: window.filter((r) => r.park).length,
        stopInWindow: window.filter((r) => r.stop).length,
        latestDate: all.map((r) => r.date).sort().at(-1),
      },
    },
  },
});
