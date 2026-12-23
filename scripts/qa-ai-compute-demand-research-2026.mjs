/**
 * QA: ai-compute-demand-research-2026
 * // viz-types: owner bars, stacked share area, designer bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { HEADLINE, OWNERS } from "../src/data/ai-compute-demand-research-2026-data.ts";

const sum = OWNERS.reduce((s, o) => s + o.share, 0);
assert.ok(Math.abs(sum - 100) < 1, `owner shares sum to ${sum}`);
assert.equal(HEADLINE.quarter, "2025 Q4");

const slug = "ai-compute-demand-research-2026";
const port = Number(process.env.SMOKE_PORT || 4190);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Since 2024", "Chip makers", "Owners"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
