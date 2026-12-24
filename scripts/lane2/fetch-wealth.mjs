// Federal Reserve Distributional Financial Accounts: household wealth by wealth
// group, 1989 to the latest quarter.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://www.federalreserve.gov/releases/z1/dataviz";
const LATEST = "2026:Q3";
const SURVEY = "2025:Q3"; // last quarter tied to a household survey

const res = await fetch(`${BASE}/download/zips/dfa.zip`, { headers: { "User-Agent": "data-research-script/1.0" } });
if (!res.ok) throw new Error(`DFA download ${res.status}`);
const zip = join(mkdtempSync(join(tmpdir(), "dfa-")), "dfa.zip");
writeFileSync(zip, Buffer.from(await res.arrayBuffer()));

function csv(name) {
  const [head, ...lines] = execFileSync("unzip", ["-p", zip, name], { maxBuffer: 2 ** 26 }).toString().replace(/^﻿/, "").trim().split(/\r?\n/);
  const keys = head.split(",");
  return lines.map((line) => Object.fromEntries(line.split(",").map((v, i) => [keys[i], v])));
}
const levels = csv("dfa-networth-levels.csv");
const detail = csv("dfa-networth-levels-detail.csv");

// Four groups: the Fed's top 0.1% and next 0.9% are added together.
const GROUPS = [
  { key: "top1", label: "Top 1%", cats: ["TopPt1", "RemainingTop1"] },
  { key: "next9", label: "Next 9%", cats: ["Next9"] },
  { key: "next40", label: "Next 40%", cats: ["Next40"] },
  { key: "bottom50", label: "Bottom 50%", cats: ["Bottom50"] },
];
const EQ = "Corporate equities and mutual fund shares";
const NW = "Net worth";
const num = (v) => {
  const n = Number(v);
  if (v === "" || v === undefined || Number.isNaN(n)) throw new Error(`not a number: "${v}"`);
  return n;
};
function sum(rows, date, cats, col) {
  const hit = rows.filter((r) => r.Date === date && cats.includes(r.Category));
  if (hit.length !== cats.length) throw new Error(`${date} ${cats}: ${hit.length} rows`);
  return hit.reduce((s, r) => s + num(r[col]), 0);
}
const ALL = GROUPS.flatMap((g) => g.cats);
const round = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;

const dates = [...new Set(levels.map((r) => r.Date))].sort();
if (dates[0] !== "1989:Q3" || dates.at(-1) !== LATEST) throw new Error(`unexpected range ${dates[0]} to ${dates.at(-1)}`);

const QUARTERS = dates.map((date) => {
  const share = (col) => GROUPS.map((g) => round((100 * sum(levels, date, g.cats, col)) / sum(levels, date, ALL, col), 4));
  const assets = sum(levels, date, ALL, "Assets");
  return {
    q: date.replace(":", " "),
    netWorth: round(sum(levels, date, ALL, NW) / 1e6, 2), // trillions
    wealth: share(NW),
    stocks: share(EQ),
    homes: share("Real estate"),
    stocksOfAssets: round((100 * sum(levels, date, ALL, EQ)) / assets, 2),
    homesOfAssets: round((100 * sum(levels, date, ALL, "Real estate")) / assets, 2),
  };
});

const LATEST_GROUPS = GROUPS.map((g) => {
  const col = (name, date = LATEST) => sum(detail, date, g.cats, name);
  const assets = col("Assets");
  const part = (...names) => round((100 * names.reduce((s, n) => s + col(n), 0)) / assets);
  const mix = {
    homes: part("Real estate"),
    stocks: part(EQ),
    pensions: part("DC pension entitlements", "DB pension entitlements"),
    deposits: part("Deposits", "Money market fund shares"),
    business: part("Miscellaneous other equity"),
  };
  return {
    key: g.key,
    label: g.label,
    households: col("Household count"),
    netWorth: round(col(NW) / 1e6, 3),
    gain: round((col(NW) - col(NW, SURVEY)) / 1e6, 3),
    average: Math.round((col(NW) * 1e6) / col("Household count")),
    mix: { ...mix, other: round(100 - Object.values(mix).reduce((s, v) => s + v, 0)) },
    debt: part("Liabilities"),
  };
});

// Smallest net worth needed to be in each group, in the last survey quarter.
const cutoff = (cat) => num(detail.find((r) => r.Date === SURVEY && r.Category === cat)["Minimum Wealth Cutoff"]);
const CUTOFFS = { top1: cutoff("RemainingTop1"), top10: cutoff("Next9"), top50: cutoff("Next40") };

// The statements the article makes about the data.
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const notes = text(await fetchText(`${BASE}/dfa/announcements/`));
for (const wording of [
  "The 2026Q3 release of the DFAs incorporates the newly released 2025 Survey of Consumer Finances",
  "the quarters after 2025Q3 are extrapolated",
  "corporate equities, which includes equity of both publicly traded and privately held corporations",
  "hedge fund shares and private debt fund shares",
]) {
  if (!notes.includes(wording)) throw new Error(`source wording changed: ${wording}`);
}
const definitions = execFileSync("unzip", ["-p", zip, "dfa-data-definitions.txt"]).toString().replace(/\s+/g, " ");
if (!definitions.includes("real estate owned by households for renting out to others")) throw new Error("definition changed: rental property");
if (!definitions.includes("excluding equities and mutual fund shares owned through DC pensions")) throw new Error("definition changed: equities");
if (!definitions.includes("Owner-occupied real estate")) throw new Error("definition changed: real estate");

// The methods paper, for what the accounts leave out.
const paper = await fetch("https://www.federalreserve.gov/econres/feds/files/2019017pap.pdf", { headers: { "User-Agent": "data-research-script/1.0" } });
if (!paper.ok) throw new Error(`methods paper ${paper.status}`);
const pdf = join(mkdtempSync(join(tmpdir(), "dfa-paper-")), "paper.pdf");
writeFileSync(pdf, Buffer.from(await paper.arrayBuffer()));
const method = execFileSync("pdftotext", [pdf, "-"], { maxBuffer: 2 ** 26 }).toString().replace(/\s+/g, " ");
if (!method.includes("held indirectly through IRAs")) throw new Error("source wording changed: IRAs");
if (!method.includes("does not include Social Security")) throw new Error("source wording changed: Social Security");
if (!method.includes("restrict the SCF from sampling households from the Forbes 400")) throw new Error("source wording changed: Forbes 400");

writeDataModule("src/data/lane2/wealth.data.ts", {
  script: "scripts/lane2/fetch-wealth.mjs",
  types: `export type WealthQuarter = { q: string; netWorth: number; wealth: number[]; stocks: number[]; homes: number[]; stocksOfAssets: number; homesOfAssets: number };
export type WealthGroup = { key: string; label: string; households: number; netWorth: number; gain: number; average: number; mix: { homes: number; stocks: number; pensions: number; deposits: number; business: number; other: number }; debt: number };`,
  exports: {
    RETRIEVED: { value: today() },
    LABELS: { value: GROUPS.map((g) => g.label) },
    QUARTERS: { type: "WealthQuarter[]", value: QUARTERS },
    GROUPS: { type: "WealthGroup[]", value: LATEST_GROUPS },
    CUTOFFS: { value: CUTOFFS },
  },
});
const last = QUARTERS.at(-1);
console.log(QUARTERS.length, QUARTERS[0], last, LATEST_GROUPS, CUTOFFS);
const top10 = (r, k) => r[k][0] + r[k][1];
for (const k of ["wealth", "stocks"]) console.log(k, "top10 min", Math.min(...QUARTERS.map((r) => top10(r, k))), "max", Math.max(...QUARTERS.map((r) => top10(r, k))));
const gaps = QUARTERS.map((r) => [round(r.stocksOfAssets - r.homesOfAssets, 2), r.q]).sort((a, b) => b[0] - a[0]);
console.log("widest stock-home gaps", gaps.slice(0, 6), "quarters with stocks ahead", gaps.filter((g) => g[0] > 0).length);
