/**
 * QA: medicare-part-d-glp-1-diabetes-spending-2026
 * // viz-types: year bars, drug bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { BY_YEAR, DRUGS_2025, TOP_DRUGS_2025 } from "../src/data/medicare-part-d-glp-1-diabetes-spending-2026-data.ts";

assert.equal(BY_YEAR.length, 6);
assert.ok(DRUGS_2025.length >= 4);
assert.equal(TOP_DRUGS_2025.length, 8);

const slug = "medicare-part-d-glp-1-diabetes-spending-2026";
const port = Number(process.env.SMOKE_PORT || 4201);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["GLP-1 drugs", "Top Part D drugs", "By year"]) {
    await page.locator(`[data-viz="${slug}"] button`, { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
