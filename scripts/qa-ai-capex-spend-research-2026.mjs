/**
 * QA: ai-capex-spend-research-2026
 * // viz-types: stacked quarterly bars, grouped year-over-year bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { QUARTERS, nineMonths } from "../src/data/ai-capex-spend-research-2026-data.ts";

const sum = (row) => Math.round(Object.values(row).reduce((a, b) => a + b, 0));
assert.equal(QUARTERS.length, 15);
assert.equal(sum(nineMonths(2025)), 281);
assert.equal(sum(nineMonths(2026)), 560);

const slug = "ai-capex-spend-research-2026";
const port = Number(process.env.SMOKE_PORT || 4183);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["2025 vs 2026", "By quarter"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector(".recharts-bar-rectangle", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
