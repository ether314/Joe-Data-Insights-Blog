/**
 * The home hero canvas holds still under prefers-reduced-motion. Needs the built site in out/:
 *
 *   npm run build && node --test scripts/hero-motion.test.mjs
 */
import assert from "node:assert/strict";
import path from "node:path";
import test, { after, before } from "node:test";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

const CANVAS = "section canvas[aria-hidden]";
let site;
let browser;

before(async () => {
  site = await startStaticServerBound(path.join(process.cwd(), "out"), 4180);
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await stopStaticServer(site?.server);
});

/** Waits for the hero to be painted; a canvas that was never drawn on, or was just cleared, is transparent. */
const painted = (page) =>
  page.waitForFunction((selector) => {
    const canvas = document.querySelector(selector);
    return canvas?.getContext("2d").getImageData(0, 0, 1, 1).data[3] === 255;
  }, CANVAS);

const picture = (page) => page.$eval(CANVAS, (canvas) => canvas.toDataURL());

async function moves(page) {
  await painted(page);
  await page.waitForTimeout(100);
  const first = await picture(page);
  await page.waitForTimeout(500);
  return (await picture(page)) !== first;
}

async function open(reducedMotion) {
  const page = await browser.newPage({ reducedMotion, viewport: { width: 1280, height: 800 } });
  await page.goto(site.url, { waitUntil: "load" });
  return page;
}

test("animates when no preference is set", async () => {
  const page = await open("no-preference");
  assert.equal(await moves(page), true);
  await page.close();
});

test("draws one still frame under reduced motion, also after a resize", async () => {
  const page = await open("reduce");
  assert.equal(await moves(page), false);

  const width = await page.$eval(CANVAS, (canvas) => canvas.width);
  await page.setViewportSize({ width: 390, height: 800 });
  await page.waitForFunction(([selector, old]) => document.querySelector(selector).width < old, [CANVAS, width]);
  assert.equal(await moves(page), false);

  // A height-only window change (a phone toolbar) leaves the hero's size, so its picture, alone.
  const still = await picture(page);
  await page.setViewportSize({ width: 390, height: 700 });
  await page.waitForTimeout(300);
  assert.equal(await picture(page), still);
  await page.close();
});

test("follows the preference when it changes", async () => {
  const page = await open("no-preference");
  await painted(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await moves(page), false);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.equal(await moves(page), true);
  await page.close();
});
