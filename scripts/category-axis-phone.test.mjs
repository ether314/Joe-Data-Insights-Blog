#!/usr/bin/env node
/**
 * Category labels of an expanded figure wrap on a phone and stay whole (Playwright, static export).
 *
 * Opens a post whose first figure is a horizontal bar chart with long country names, expands it,
 * and checks that on a 390 px phone at least one label wraps onto two lines, no label runs past
 * the left edge of the chart and no two labels print over each other. On a 1280 px desktop the same
 * labels stay on one line. A second post with about 50 rows has no room for a second line, so on the
 * phone its labels must stay on one line each.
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
const DENSE_SLUG = "electrician-and-plumber-age-cohorts-2026";

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
}

function ok(msg) {
  console.log(`OK: ${msg}`);
}

/**
 * Each category label in the expanded figure: its number of lines, whether it runs past the
 * chart's left edge and how far (px) it overlaps the label above it. Category names contain letters; the numeric axis ticks do not.
 */
async function labelLines(page) {
  return page.evaluate(() => {
    const dialog = document.querySelector("dialog.chart-frame");
    const svg = dialog?.querySelector(".recharts-wrapper > svg.recharts-surface");
    if (!svg) return null;
    const left = svg.getBoundingClientRect().left;
    const labels = [...svg.querySelectorAll("text.recharts-cartesian-axis-tick-value")]
      .filter((text) => /[A-Za-z]/.test(text.textContent))
      .map((text) => ({ text, box: text.getBoundingClientRect() }))
      .sort((a, b) => a.box.top - b.box.top);
    return labels.map(({ text, box }, i) => ({
      lines: text.querySelectorAll("tspan").length,
      label: text.textContent,
      clipped: box.left < left - 1,
      overlap: i === 0 ? 0 : labels[i - 1].box.bottom - box.top,
    }));
  });
}

async function expandFirstFigure(page, url) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  const expand = page.locator("dialog.chart-frame button.chart-frame-button").first();
  if ((await expand.count()) === 0) fail(`${url} has no expandable figure`);
  await expand.click();
  await page.waitForFunction(() => document.querySelector("dialog.chart-frame")?.matches(":modal"));
  await page.waitForSelector("dialog.chart-frame .recharts-wrapper > svg.recharts-surface", { timeout: 30_000 });
  await page.waitForFunction(() => {
    const dialog = document.querySelector("dialog.chart-frame");
    return [...(dialog?.querySelectorAll("text.recharts-cartesian-axis-tick-value") ?? [])].some((t) =>
      /[A-Za-z]/.test(t.textContent),
    );
  }, null, { timeout: 30_000 });
  // The label column narrows a render or two after the dialog opens.
  await page.waitForTimeout(1_000);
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
    const overlapping = phoneLabels.filter((l) => l.overlap > 1);
    if (overlapping.length) fail(`labels print over the one above on a phone: ${overlapping.map((l) => l.label).join(", ")}`);
    ok("no category label prints over another on a phone");
    await phone.close();

    const dense = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await expandFirstFigure(dense, `${bound.url}/blog/${DENSE_SLUG}`);
    const denseLabels = await labelLines(dense);
    if (!denseLabels || denseLabels.length < 30) fail(`expected a dense chart on ${DENSE_SLUG}`);
    const stacked = denseLabels.filter((l) => l.lines > 1);
    if (stacked.length) fail(`labels wrap in rows too short for two lines: ${stacked.map((l) => l.label).join(", ")}`);
    ok(`all ${denseLabels.length} labels of the dense chart stay on one line on a phone`);
    await dense.close();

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
