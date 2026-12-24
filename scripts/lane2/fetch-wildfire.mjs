// National Interagency Fire Center: annual wildfire totals, this year to date
// against earlier years on the same date, and fires and acres by cause.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.nifc.gov/fire-information";
const ENTITIES = { "&nbsp;": " ", "&amp;": "&", "&#039;": "'" };
const strip = (s) => s.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ").replace(/&[#a-z0-9]+;/g, (e) => ENTITIES[e] ?? " ").replace(/\s+/g, " ").trim();
const rows = (page) => [...page.matchAll(/<tr[\s\S]*?<\/tr>/g)].map((r) => [...r[0].matchAll(/<t[dh][\s\S]*?<\/t[dh]>/g)].map((c) => strip(c[0])));
const num = (s) => {
  const v = Number(s.replace(/[*,\s]/g, ""));
  if (!Number.isFinite(v) || !s) throw new Error(`not a number: "${s}"`);
  return v;
};
const isYear = (row) => /^(19|20)\d\d$/.test(row[0] ?? "");

const [annualPage, humanPage, lightningPage, newsPage] = await Promise.all(
  [`${BASE}/statistics/wildfires`, `${BASE}/statistics/human-caused`, `${BASE}/statistics/lightning-caused`, `${BASE}/nfn`].map((u) => fetchText(u)),
);

const ANNUAL = rows(annualPage).filter(isYear).map(([year, fires, acres]) => ({ year: Number(year), fires: num(fires), acres: num(acres) })).sort((a, b) => a.year - b.year);
ANNUAL.forEach((r, i) => {
  if (r.year !== 1983 + i) throw new Error(`annual series has a gap at ${r.year}`);
});

// Fires by cause, newest year first; the last column is the national total. Acres by
// cause are not used: in some years they do not add up to the Center's own annual
// totals (2020 is 23% over and 2014 is 17% short).
const FIRST_CAUSE_YEAR = 2015;
const fireCounts = (page) => {
  const all = rows(page);
  const split = all.findIndex((r) => /Acres \(by Geographic Area\)/.test(r[0] ?? ""));
  if (split < 0) throw new Error("no acres block");
  return new Map(all.slice(0, split).filter(isYear).map((r) => [Number(r[0]), num(r[r.length - 1])]));
};
const human = fireCounts(humanPage);
const lightning = fireCounts(lightningPage);
const CAUSES = [...human.keys()].filter((y) => y >= FIRST_CAUSE_YEAR).sort((a, b) => a - b).map((year) => {
  const total = ANNUAL.find((r) => r.year === year);
  const row = { year, human: human.get(year), lightning: lightning.get(year) };
  if (!total || row.lightning === undefined) throw new Error(`incomplete cause data for ${year}`);
  if (Math.abs((row.human + row.lightning) / total.fires - 1) > 0.002) throw new Error(`causes do not match the total in ${year}`);
  return row;
});

const news = strip(newsPage);
const TO_DATE = [...news.matchAll(/(20\d\d) \(1\/1\/\d\d-(\d+\/\d+)\/\d\d\) Fires: ([\d,]+) Acres: ([\d,]+)/g)]
  .map(([, year, through, fires, acres]) => ({ year: Number(year), through, fires: num(fires), acres: num(acres) }))
  .sort((a, b) => a.year - b.year);
if (TO_DATE.length !== 11 || new Set(TO_DATE.map((r) => r.through)).size !== 1) throw new Error("year-to-date table has changed shape");
const average = news.match(/10-year average Year-to-Date (20\d\d)-(20\d\d) Fires: ([\d,]+) Acres: ([\d,]+)/);
if (!average) throw new Error("no ten-year average");
const AVERAGE = { from: Number(average[1]), to: Number(average[2]), fires: num(average[3]), acres: num(average[4]) };

writeDataModule("src/data/lane2/wildfire.data.ts", {
  script: "scripts/lane2/fetch-wildfire.mjs",
  types: `export type Year = { year: number; fires: number; acres: number };
export type ToDate = { year: number; through: string; fires: number; acres: number };
export type Cause = { year: number; human: number; lightning: number };
export type Average = { from: number; to: number; fires: number; acres: number };`,
  exports: {
    RETRIEVED: { value: today() },
    ANNUAL: { type: "Year[]", value: ANNUAL },
    TO_DATE: { type: "ToDate[]", value: TO_DATE },
    AVERAGE: { type: "Average", value: AVERAGE },
    CAUSES: { type: "Cause[]", value: CAUSES },
  },
});
console.log(TO_DATE, AVERAGE, CAUSES.slice(-10));
