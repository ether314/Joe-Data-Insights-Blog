/**
 * QA: adaptation-economics-research-2026
 * // viz-types: need-vs-flows bars, stacked source bars, coverage bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { BY_SOURCE, COVERAGE, NEED_VS_FLOWS } from "../src/data/adaptation-economics-research-2026-data.ts";

assert.equal(NEED_VS_FLOWS.at(-1).billions, 305);
assert.equal(BY_SOURCE.at(-1).year, 2024);
assert.equal(COVERAGE.length, 6);

const slug = "adaptation-economics-research-2026";
const port = Number(process.env.SMOKE_PORT || 4191);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Who provides it", "Insurance cover", "Need vs flows"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
