/**
 * QA: migration-humanitarian-research-2026
 * // viz-types: appeal coverage bars, host bars, stacked displacement bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { APPEALS, HISTORY, HOSTS } from "../src/data/migration-humanitarian-research-2026-data.ts";

assert.equal(APPEALS.length, 12);
assert.equal(HOSTS.length, 10);
assert.equal(HISTORY.at(-1).year, 2025);

const slug = "migration-humanitarian-research-2026";
const port = Number(process.env.SMOKE_PORT || 4195);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Host countries", "Displacement", "Funding"]) {
    await page.locator(`[data-viz="${slug}"] button`, { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
