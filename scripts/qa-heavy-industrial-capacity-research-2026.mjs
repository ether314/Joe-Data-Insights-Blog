/**
 * QA: heavy-industrial-capacity-research-2026
 * // viz-types: stacked share area, built-vs-owned bars, steel bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { BUILD_OWN, SHIP_HISTORY, STEEL } from "../src/data/heavy-industrial-capacity-research-2026-data.ts";

assert.equal(SHIP_HISTORY.at(-1).year, 2025);
assert.equal(BUILD_OWN.length, 5);
assert.equal(STEEL[0].country, "China");

const slug = "heavy-industrial-capacity-research-2026";
const port = Number(process.env.SMOKE_PORT || 4192);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Built vs owned", "Steel", "Shipbuilding"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
