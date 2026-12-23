/**
 * QA: geopolitics-institutions-research-2026
 * // viz-types: grouped vote/GDP bars, stacked veto bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { MEMBERS, VETOES } from "../src/data/geopolitics-institutions-research-2026-data.ts";

assert.equal(MEMBERS.length, 12);
assert.equal(VETOES.length, 16);
assert.ok(MEMBERS[0].imf > 15);

const slug = "geopolitics-institutions-research-2026";
const port = Number(process.env.SMOKE_PORT || 4194);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Vetoes", "Votes vs GDP"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
