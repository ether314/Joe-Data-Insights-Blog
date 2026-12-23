/**
 * QA: chokepoint-commodities-research-2026
 * // viz-types: horizontal ranked bars with leader filter | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { COMMODITIES, HEADLINE } from "../src/data/chokepoint-commodities-research-2026-data.ts";

assert.equal(COMMODITIES.length, HEADLINE.stages);
assert.equal(COMMODITIES.filter((c) => c.leader === "China").length, HEADLINE.chinaLeads);
assert.ok(COMMODITIES.every((c) => c.top1 > 0 && c.top1 <= c.top3 && c.top3 <= 100));

const slug = "chokepoint-commodities-research-2026";
const server = await startStaticServer(path.join(process.cwd(), "out"), Number(process.env.SMOKE_PORT || 4187));
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${Number(process.env.SMOKE_PORT || 4187)}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] .recharts-bar-rectangle`, { timeout: 20000 });
  for (const name of ["China leads", "Others lead", "All stages"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector(".recharts-bar-rectangle", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
