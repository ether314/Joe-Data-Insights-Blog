/**
 * QA: energy-systems-research-2026
 * // viz-types: stacked mix bars, paired bars, ranked import bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { SYSTEMS } from "../src/data/energy-systems-research-2026-data.ts";

assert.equal(SYSTEMS.length, 16);
for (const s of SYSTEMS) {
  const mix = s.Oil + s.Gas + s.Coal + s.Nuclear + s.Hydro + s["Other renewables"];
  assert.ok(Math.abs(mix - 100) < 0.6, `${s.name} mix sums to ${mix}`);
}

const slug = "energy-systems-research-2026";
const port = Number(process.env.SMOKE_PORT || 4180);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Power vs all energy", "Imports", "Energy mix"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
