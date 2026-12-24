#!/usr/bin/env node
/**
 * Screenshot one article from the built site at desktop and phone widths, and report problems.
 *
 * Usage: node lanes/shoot.mjs <slug> <outDir>     (needs out/ from `npm run build`)
 * SMOKE_PORT picks the port. PW_EXECUTABLE_PATH picks the browser.
 * Writes <outDir>/<slug>-{desktop,phone}-N.png (page slices) and -viz.png (the dashboard).
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "../scripts/lib/static-server.mjs";

const [slug, outDir] = process.argv.slice(2);
if (!slug || !outDir) {
  console.error("usage: node lanes/shoot.mjs <slug> <outDir>");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

const bound = await startStaticServerBound(
  path.join(process.cwd(), "out"),
  Number(process.env.SMOKE_PORT || 4600),
);
const browser = await chromium.launch({
  executablePath: process.env.PW_EXECUTABLE_PATH || undefined,
});
const report = {};
try {
  for (const [name, width, height] of [
    ["desktop", 1280, 900],
    ["phone", 390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
    await page.route(/googlesyndication|doubleclick|googletagmanager|google-analytics|fundingchoices/i, (r) =>
      r.abort(),
    );
    await page.goto(`${bound.url}/blog/${slug}`, { waitUntil: "networkidle", timeout: 60_000 });
    await page
      .getByText("Loading interactive charts")
      .first()
      .waitFor({ state: "hidden", timeout: 20_000 })
      .catch(() => {});
    await page.waitForTimeout(600);

    const metrics = await page.evaluate(() => ({
      pageHeight: document.documentElement.scrollHeight,
      horizontalOverflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    }));
    const viz = page.locator("[data-viz-dashboard]").first();
    const hasViz = (await viz.count()) > 0;
    if (hasViz) await viz.screenshot({ path: path.join(outDir, `${slug}-${name}-viz.png`) });

    const slices = Math.min(8, Math.ceil(metrics.pageHeight / height));
    for (let i = 0; i < slices; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), i * height);
      await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(outDir, `${slug}-${name}-${i + 1}.png`) });
    }
    report[name] = { ...metrics, slices, hasViz, errors };
    await page.close();
  }
} finally {
  await browser.close();
  await stopStaticServer(bound.server);
}
console.log(JSON.stringify(report, null, 2));
