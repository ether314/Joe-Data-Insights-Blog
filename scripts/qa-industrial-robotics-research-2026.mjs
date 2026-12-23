/**
 * QA: industrial-robotics-research-2026
 * // viz-types: grouped region bars, industry bars, density bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { DENSITY, INDUSTRIES, REGIONS } from "../src/data/industrial-robotics-research-2026-data.ts";

assert.equal(REGIONS.length, 11);
assert.equal(INDUSTRIES.length, 4);
assert.equal(DENSITY[0].robots, 1066);

const slug = "industrial-robotics-research-2026";
const port = Number(process.env.SMOKE_PORT || 4198);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Industries", "Density", "Regions"]) {
    await page.locator(`[data-viz="${slug}"] button`, { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
