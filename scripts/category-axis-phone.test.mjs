#!/usr/bin/env node
/**
 * Category labels of an expanded figure wrap on a phone and stay whole (Playwright, static export).
 *
 * Opens a post whose first figure is a horizontal bar chart with long country names, expands it,
 * and checks that on a 390 px phone at least one label wraps onto two lines and no label runs past
 * the left edge of the chart. On a 1280 px desktop the same labels stay on one line.
 *
 * Usage: node scripts/category-axis-phone.test.mjs   (needs out/ from npm run build)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const SLUG = "demographic-cash-flows-research-2026";

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
}

function ok(msg) {
  console.log(`OK: ${msg}`);
}

/** Each category label in the expanded figure: its number of lines and whether it runs past the chart's left edge. */
async function labelLines(page) {
  return page.evaluate(() => {
    const dialog = document.querySelector("dialog.chart-frame");
    const svg = dialog?.querySelector(".recharts-wrapper > svg.recharts-surface");
    if (!svg) return null;
    const left = svg.getBoundingClientRect().left;
    return [...dialog.querySelectorAll(".recharts-yAxis text.recharts-cartesian-axis-tick-value")].map((text) => ({
      lines: text.querySelectorAll("tspan").length,
      label: text.textContent,
      clipped: text.getBoundingClientRect().left < left - 1,
    }));
  });
}

async function expandFirstFigure(page, url) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  const expand = page.locator("dialog.chart-frame button.chart-frame-button").first();
  if ((await expand.count()) === 0) fail(`post ${SLUG} has no expandable figure`);
  await expand.click();
  await page.waitForFunction(() => document.querySelector("dialog.chart-frame")?.matches(":modal"));
  await page.waitForSelector("dialog.chart-frame .recharts-wrapper > svg.recharts-surface", { timeout: 30_000 });
  const found = await page
    .waitForSelector("dialog.chart-frame .recharts-yAxis text.recharts-cartesian-axis-tick-value", { timeout: 15_000 })
    .then(() => true, () => false);
  if (!found) {
    const dump = await page.evaluate(() => {
      const dialog = document.querySelector("dialog.chart-frame");
      return [...dialog.querySelectorAll("svg text")].slice(0, 12).map((t) => `${t.getAttribute("class")} | parent=${t.parentElement?.getAttribute("class")} | ${t.textContent}`);
    });
    fail(`no category label found in the expanded figure; texts: ${dump.join(" || ")}`);
  }
}

async function main() {
  const outDir = path.join(REPO_ROOT, "out");
  if (!fs.existsSync(path.join(outDir, "index.html"))) {
    fail("missing out/index.html; run npm run build first");
  }
  const bound = await startStaticServerBound(outDir, Number(process.env.SMOKE_QA_PORT || 4177));
  const browser = await chromium.launch({
    executablePath: process.env.PW_EXECUTABLE_PATH || undefined,
  });
  const url = `${bound.url}/blog/${SLUG}`;

  try {
    const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await expandFirstFigure(phone, url);
    const phoneLabels = await labelLines(phone);
    if (!phoneLabels || phoneLabels.length === 0) fail("no category labels in the expanded figure on a phone");
    const wrapped = phoneLabels.filter((l) => l.lines > 1);
    if (wrapped.length === 0) fail(`no label wraps on a 390 px phone (${phoneLabels.length} labels, all one line)`);
    ok(`${wrapped.length} of ${phoneLabels.length} category labels wrap on a 390 px phone`);
    const clipped = phoneLabels.filter((l) => l.clipped);
    if (clipped.length) fail(`labels run past the chart's left edge on a phone: ${clipped.map((l) => l.label).join(", ")}`);
    ok("no category label runs past the chart's left edge on a phone");
    await phone.close();

    const desktop = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await expandFirstFigure(desktop, url);
    const desktopLabels = await labelLines(desktop);
    if (!desktopLabels || desktopLabels.length === 0) fail("no category labels in the expanded figure on desktop");
    const desktopWrapped = desktopLabels.filter((l) => l.lines > 1);
    if (desktopWrapped.length) fail(`labels wrap on desktop too: ${desktopWrapped.map((l) => l.label).join(", ")}`);
    ok(`all ${desktopLabels.length} category labels stay on one line on desktop`);
    await desktop.close();

    console.log("\nAll category-label checks passed.");
  } finally {
    await browser.close();
    await stopStaticServer(bound.server);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
