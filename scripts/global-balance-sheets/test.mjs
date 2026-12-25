/**
 * Checks on the global balance sheets story: the fetch rules, the claims the post makes and
 * its registration.
 *
 * Usage: node --experimental-strip-types --test scripts/global-balance-sheets/test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  comparedDebt,
  debtSummary,
  rankedDebt,
  rankedPositions,
} from "../../src/data/stories/global-balance-sheets.ts";
import { buildDebt, buildHouseholdWealth, buildNetPosition, buildGdp, parseCsv } from "./fetch.mjs";

const read = (file) => fs.readFileSync(file, "utf8");
const data = JSON.parse(read("src/data/stories/global-balance-sheets.data.json"));

const bisRow = (borrower, valuation, unit, values) => ({
  BORROWERS_CTY: "ZZ",
  "Borrowers' country": "Nowhere",
  TC_BORROWERS: borrower,
  TC_LENDERS: "A",
  VALUATION: valuation,
  UNIT_TYPE: unit,
  TC_ADJUST: "A",
  "2019-Q4": values[0],
  "2020-Q4": values[1],
  "2025-Q4": values[2],
});

test("total debt takes government at nominal value, not market value", () => {
  const [row] = buildDebt([
    bisRow("P", "M", "770", ["100", "110", "90"]),
    bisRow("P", "M", "XDC", ["10", "11", "12"]),
    bisRow("G", "N", "770", ["50", "60", "55"]),
    bisRow("G", "N", "XDC", ["5", "6", "8"]),
    bisRow("G", "M", "770", ["80", "90", "20"]),
    bisRow("G", "M", "XDC", ["8", "9", "2"]),
  ]);
  assert.deepEqual(row.total, { y2019: 150, y2020: 170, y2025: 145 });
  assert.equal(row.moneyChangePct, 17.6);
});

test("a missing value stays null instead of counting as zero", () => {
  const [row] = buildDebt([
    bisRow("P", "M", "770", ["100", "110", "90"]),
    bisRow("P", "M", "XDC", ["10", "11", "12"]),
    bisRow("H", "M", "770", ["", "40", "30"]),
  ]);
  assert.deepEqual(row.total, { y2019: null, y2020: null, y2025: null });
  assert.equal(row.moneyChangePct, null);
  assert.equal(row.households.y2019, null);
  assert.equal(row.government.y2025, null);
});

test("positions are divided by the same year's GDP and need both sides", () => {
  const gdp = buildGdp(
    parseCsv("REF_AREA,TIME_PERIOD,OBS_VALUE,UNIT_MEASURE,CURRENCY,UNIT_MULT\nUSA,2025,200,XDC,USD,6\n"),
  );
  const iip = { REF_AREA: "USA", ACCOUNTING_ENTRY: "N", MEASURE: "FA", UNIT_MEASURE: "XDC", CURRENCY: "USD", UNIT_MULT: "6" };
  const net = buildNetPosition([{ ...iip, TIME_PERIOD: "2025-Q4", OBS_VALUE: "-50" }], gdp);
  assert.deepEqual(net.countries, [{ code: "USA", name: "United States", y2020: null, y2025: -25 }]);

  const assetsOnly = {
    REF_AREA: "USA", SECTOR: "S1M", INSTR_ASSET: "F", UNIT_MEASURE: "XDC", TRANSACTION: "LE",
    CONSOLIDATION: "N", COUNTERPART_SECTOR: "S1", ACCOUNTING_ENTRY: "A", TIME_PERIOD: "2025",
    OBS_VALUE: "500", CURRENCY: "USD", UNIT_MULT: "6",
  };
  assert.deepEqual(buildHouseholdWealth([assetsOnly], gdp).countries, []);
});

test("the headline and the text's claims hold in the fetched data", () => {
  const summary = debtSummary(data);
  assert.deepEqual(summary.owesLess, ["Ireland"]);
  assert.ok(summary.ratioDown > summary.economies / 2);
  assert.equal(summary.ratioDownButOwesMore, summary.ratioDown - 1);
  assert.ok(summary.ratioDownSince2019 < summary.ratioDown);
  // The text says the pandemic pushed ratios up.
  assert.ok(summary.ratioUpIn2020 > summary.economies / 2 && summary.ratioUpIn2020 <= summary.economies);
  assert.equal(summary.biggestRise.name, "China");
  // "Since 2019" is counted over the same economies as "since 2020".
  assert.deepEqual(
    data.debt.filter((d) => d.total.y2019 !== null && d.total.y2025 !== null).map((d) => d.code),
    data.debt.filter((d) => comparedDebt(data).some((c) => c.code === d.code)).map((d) => d.code),
  );
  const positions = rankedPositions(data.netPosition.countries);
  assert.equal(positions.at(-1).name, "Greece");
  assert.equal(positions.at(-2).code, "USA");
  assert.ok(data.netPosition.usTrillionUsd < 0);
  const wealth = rankedPositions(data.householdWealth.countries);
  assert.equal(wealth[0].code, "USA");
  assert.equal(positions[0].name, "Norway");
  assert.ok(wealth.slice(-3).some((row) => row.code === "NOR"));
});

test("rankings are sorted and leave out economies without a value", () => {
  for (const sector of ["total", "government", "households", "companies"]) {
    const rows = rankedDebt(data, sector);
    assert.equal(rows.length, data.debt.filter((d) => d[sector].y2025 !== null).length);
    assert.deepEqual(rows, [...rows].sort((a, b) => b.value - a.value));
  }
});

test("the post, its chart and its hero are registered", () => {
  const slug = "global-balance-sheets";
  assert.match(read("src/content/posts/index.ts"), /from "\.\/global-balance-sheets";/);
  assert.match(read("src/content/visualizations.tsx"), /"lane-global-balance-sheets": dynamic/);
  assert.ok(JSON.parse(read("src/content/smoke-markers.json")).some((m) => m.slug === slug));
  const hero = `/images/thumbs/${slug}.jpg`;
  assert.ok(read(`src/content/posts/${slug}.ts`).includes(`imageUrl: "${hero}"`));
  assert.equal(JSON.parse(read(`lanes/manifests/${slug}.json`)).hero, hero);
  assert.deepEqual([...fs.readFileSync(`public${hero}`).subarray(0, 2)], [0xff, 0xd8]);
});
