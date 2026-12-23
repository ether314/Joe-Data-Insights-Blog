#!/usr/bin/env node
/**
 * Render a hero image (1600x900 PNG) from a self-contained HTML file.
 *
 * Usage: node lanes/render-hero.mjs lanes/heroes/<slug>.html public/images/<name>-hero.png
 * PW_EXECUTABLE_PATH picks the browser when Playwright's own download is absent.
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const [source, target] = process.argv.slice(2);
if (!source || !target) {
  console.error("usage: node lanes/render-hero.mjs <hero.html> <out.png>");
  process.exit(1);
}

const browser = await chromium.launch({
  executablePath: process.env.PW_EXECUTABLE_PATH || undefined,
});
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  await page.goto(pathToFileURL(path.resolve(source)).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const size = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.scrollHeight,
  ]);
  if (size[0] > 1600 || size[1] > 900) {
    console.warn(`render-hero: content is ${size[0]}x${size[1]} and will be cropped to 1600x900`);
  }
  await page.screenshot({ path: target });
  console.log(`render-hero: wrote ${target}`);
} finally {
  await browser.close();
}
