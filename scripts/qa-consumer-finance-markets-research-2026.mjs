/**
 * QA: consumer-finance-markets-research-2026
 * // viz-types: stacked area balances, delinquency lines | layout: canvas
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { BALANCES, LATE, NEWLY_LATE } from "../src/data/consumer-finance-markets-research-2026-data.ts";

assert.equal(BALANCES.length, LATE.length);
assert.equal(BALANCES.length, NEWLY_LATE.length);
assert.equal(BALANCES.at(-1).quarter, "2026 Q3");
for (const row of BALANCES) {
  const parts = row.Mortgage + row.HELOC + row.Auto + row.Card + row.Student + row.Other;
  assert.ok(Math.abs(parts - row.Total) < 0.05, `total mismatch in ${row.quarter}`);
}

const slug = "consumer-finance-markets-research-2026";
const port = Number(process.env.SMOKE_PORT || 4188);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["90+ days late", "Newly late", "Balances"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
