// Federal Register API: documents published per year by type, and final rules by agency.
import { fetchJson, mapLimit, today, writeDataModule } from "./lib.mjs";

const API = "https://www.federalregister.gov/api/v1/documents/facets";
const FIRST = 1995; // 1994 is only partly covered
const LAST = 2025; // latest complete year

const byYear = async (type) => {
  const data = await fetchJson(`${API}/yearly?conditions%5Btype%5D%5B%5D=${type}`);
  return new Map(Object.values(data).map((v) => [Number(v.name), v.count]));
};
const rules = await byYear("RULE");
const proposed = await byYear("PRORULE");
const notices = await byYear("NOTICE");

const years = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
const YEARS = await mapLimit(years, 4, async (year) => {
  const agencies = await fetchJson(`${API}/agency?conditions%5Btype%5D%5B%5D=RULE&conditions%5Bpublication_date%5D%5Byear%5D=${year}`);
  const count = (slug) => agencies[slug]?.count ?? 0;
  if (!rules.get(year) || !count("federal-aviation-administration")) throw new Error(`missing data for ${year}`);
  return {
    year,
    rules: rules.get(year),
    proposed: proposed.get(year),
    notices: notices.get(year),
    faa: count("federal-aviation-administration"),
    coastGuard: count("coast-guard"),
    epa: count("environmental-protection-agency"),
  };
});

/** Largest rule writers in the latest year. Whole departments are left out, since their bureaus are listed. */
const latest = await fetchJson(`${API}/agency?conditions%5Btype%5D%5B%5D=RULE&conditions%5Bpublication_date%5D%5Byear%5D=${LAST}`);
const AGENCIES = Object.entries(latest)
  .map(([slug, v]) => ({ slug, name: v.name, count: v.count }))
  .filter((a) => !a.slug.endsWith("-department"))
  .sort((a, b) => b.count - a.count)
  .slice(0, 20);

/** What the three largest writers' final rules were about in the latest year, by title. */
const KINDS = {
  "federal-aviation-administration": [
    ["Aircraft safety (airworthiness directives)", /^Airworthiness Directives/i],
    ["Airspace boundaries", /^[^;:]*Airspace/i],
    ["Instrument approach procedures", /^Standard Instrument Approach/i],
  ],
  "coast-guard": [
    ["Safety and security zones", /^[^;:]*(Safety|Security) Zone/i],
    ["Marine event rules", /^Special Local Regulation/i],
    ["Drawbridge schedules", /^Drawbridge/i],
  ],
  "environmental-protection-agency": [
    ["Approvals of state air plans", /^(Air Plan Approval|Approval and Promulgation|Approval of Air Quality)/i],
  ],
};
const DETAIL = [];
for (const [slug, kinds] of Object.entries(KINDS)) {
  const data = await fetchJson(`https://www.federalregister.gov/api/v1/documents.json?conditions%5Bagencies%5D%5B%5D=${slug}&conditions%5Btype%5D%5B%5D=RULE&conditions%5Bpublication_date%5D%5Byear%5D=${LAST}&per_page=1000&fields%5B%5D=title&fields%5B%5D=action`);
  if (data.results.length !== data.count) throw new Error(`title list for ${slug} is incomplete`);
  const counts = kinds.map(([label]) => ({ label, count: 0 }));
  let other = 0;
  for (const { title } of data.results) {
    const i = kinds.findIndex(([, pattern]) => pattern.test(title));
    if (i < 0) other += 1;
    else counts[i].count += 1;
  }
  // Documents that only say when an existing rule will be enforced.
  const enforcement = data.results.filter((r) => /enforcement/i.test(r.action ?? "")).length;
  DETAIL.push({ slug, total: data.count, enforcement, kinds: [...counts, { label: "Everything else", count: other }] });
}

writeDataModule("src/data/lane2/federal-rules.data.ts", {
  script: "scripts/lane2/fetch-federal-rules.mjs",
  types: `export type RuleYear = { year: number; rules: number; proposed: number; notices: number; faa: number; coastGuard: number; epa: number };
export type Agency = { slug: string; name: string; count: number };
export type Detail = { slug: string; total: number; enforcement: number; kinds: { label: string; count: number }[] };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "RuleYear[]", value: YEARS },
    AGENCIES: { type: "Agency[]", value: AGENCIES },
    DETAIL: { type: "Detail[]", value: DETAIL },
  },
});
