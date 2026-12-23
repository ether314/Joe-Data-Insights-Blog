/**
 * QA: fiscal-plumbing-research-2026
 * // viz-types: ranked horizontal bars (tax breaks, outlays, credit) | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { CREDIT, OUTLAYS, TAX_BREAKS } from "../src/data/fiscal-plumbing-research-2026-data.ts";

assert.equal(TAX_BREAKS.length, 10);
assert.equal(OUTLAYS.length, 4);
assert.equal(CREDIT.length, 3);

const slug = "fiscal-plumbing-research-2026";
const port = Number(process.env.SMOKE_PORT || 4193);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Outlays", "Loans and guarantees", "Tax breaks"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
