/**
 * QA: bank-commercial-credit-research-2026
 * // viz-types: lending-standard and delinquency lines, loan bars | layout: default
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";
import { LATE, LOANS, STANDARDS } from "../src/data/bank-commercial-credit-research-2026-data.ts";

assert.equal(STANDARDS.at(-1).quarter, "2026 Q4");
assert.equal(LATE.at(-1).quarter, "2026 Q3");
assert.equal(LOANS.length, 3);

const slug = "bank-commercial-credit-research-2026";
const port = Number(process.env.SMOKE_PORT || 4189);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`http://127.0.0.1:${port}/blog/${slug}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(`[data-viz="${slug}"] svg.recharts-surface`, { timeout: 20000 });
  for (const name of ["Late payments", "Loans outstanding", "Lending standards"]) {
    await page.locator("button", { hasText: name }).first().click();
    await page.waitForSelector("svg.recharts-surface", { timeout: 8000 });
  }
  assert.deepEqual(errors, []);
  console.log("✓ QA passed:", slug);
} finally {
  await browser.close();
  await stopStaticServer(server);
}
