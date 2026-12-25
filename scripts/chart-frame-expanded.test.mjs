#!/usr/bin/env node
/**
 * Expanded figures use the screen they are given (Playwright, static export).
 *
 * Opens a post whose figure has a Recharts dashboard, presses "Expand", and checks that the chart
 * box grows when the viewport grows, that the chart fills its box, and that the expanded figure
 * does not scroll sideways on a 390 px phone.
 *
 * Usage: node scripts/chart-frame-expanded.test.mjs   (needs out/ from npm run build)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const SLUG = "us-foreign-aid-obligations-fy1946-fy2025";
/** The dialog grows by this much when the viewport does; a fixed-height chart grows by 0. */
const MIN_GROWTH_PX = 200;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
}

function ok(msg) {
  console.log(`OK: ${msg}`);
}

async function chartBoxHeight(page) {
  return page.evaluate(() => {
    const dialog = document.querySelector("dialog.chart-frame");
    const container = dialog?.querySelector(".recharts-responsive-container");
    const box = container?.parentElement;
    if (!box) return null;
    return Math.round(box.getBoundingClientRect().height);
  });
}

async function main() {
  const outDir = path.join(REPO_ROOT, "out");
  if (!fs.existsSync(path.join(outDir, "index.html"))) {
    fail("missing out/index.html; run npm run build first");
  }
  const bound = await startStaticServerBound(outDir, Number(process.env.SMOKE_QA_PORT || 4176));
  const browser = await chromium.launch({
    executablePath: process.env.PW_EXECUTABLE_PATH || undefined,
  });

  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${bound.url}/blog/${SLUG}`, { waitUntil: "networkidle", timeout: 60_000 });

    const expand = page.locator("dialog.chart-frame button.chart-frame-button").first();
    if ((await expand.count()) === 0) fail(`post ${SLUG} has no expandable figure`);
    await expand.click();
    await page.waitForFunction(() => document.querySelector("dialog.chart-frame")?.matches(":modal"));
    await page.waitForSelector("dialog.chart-frame .recharts-responsive-container .recharts-wrapper > svg.recharts-surface", {
      timeout: 30_000,
    });
    ok("figure expanded on a 390 px phone");

    await page.waitForTimeout(400);
    const phoneHeight = await chartBoxHeight(page);
    if (phoneHeight === null) fail("expanded figure has no chart box");

    await page.waitForTimeout(400);
    const bottom = await page.evaluate(() => {
      const box = document.querySelector("dialog.chart-frame .recharts-responsive-container").parentElement;
      return Math.round(box.getBoundingClientRect().bottom);
    });
    if (bottom > 844) fail(`chart ends ${bottom - 844}px below a 844 px screen, hiding its axis and legend`);
    ok(`chart and its axis fit on the screen (ends at ${bottom}px of 844)`);

    await page.setViewportSize({ width: 390, height: 1100 });
    await page.waitForTimeout(400);
    const tallHeight = await chartBoxHeight(page);
    if (tallHeight - phoneHeight < MIN_GROWTH_PX) {
      fail(
        `chart box did not grow with the dialog: ${phoneHeight}px at 844 tall, ${tallHeight}px at 1100 tall`,
      );
    }
    ok(`chart box grows with the dialog: ${phoneHeight}px -> ${tallHeight}px`);

    const fill = await page.evaluate(() => {
      const container = document.querySelector("dialog.chart-frame .recharts-responsive-container");
      // The chart's own svg; legend icons also carry recharts-surface, so match the wrapper's child.
      const surface = container?.querySelector(".recharts-wrapper > svg.recharts-surface");
      return {
        box: Math.round(container.parentElement.getBoundingClientRect().height),
        svg: Math.round(surface?.getBoundingClientRect().height ?? 0),
        attrs: surface ? `${surface.getAttribute("width")}x${surface.getAttribute("height")}` : "none",
        container: Math.round(container.getBoundingClientRect().height),
      };
    });
    if (fill.svg < fill.box - 8) fail(`chart svg ${fill.svg}px (attrs ${fill.attrs}, container ${fill.container}px) does not fill its ${fill.box}px box`);
    ok(`chart svg fills its box (${fill.svg}px of ${fill.box}px)`);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    const sideways = await page.evaluate(() => {
      const dialog = document.querySelector("dialog.chart-frame");
      return dialog.scrollWidth - dialog.clientWidth;
    });
    if (sideways > 1) fail(`expanded figure scrolls sideways by ${sideways}px at 390 px`);
    ok("expanded figure does not scroll sideways at 390 px");

    console.log("\nAll expanded-figure checks passed.");
  } finally {
    await browser.close();
    await stopStaticServer(bound.server);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
