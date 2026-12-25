/**
 * Drives the sunspot chart in the built site, at phone and desktop widths.
 *
 *   npm run build && node scripts/stories/check-sunspots.mjs
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "../lib/static-server.mjs";

const port = Number(process.env.STORY_PORT || 4180);
const server = await startStaticServer(path.join(process.cwd(), "out"), port);
const browser = await chromium.launch({ headless: true, executablePath: process.env.PW_EXECUTABLE_PATH || undefined });

try {
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    // Only the site itself: no ads or analytics.
    await page.route("**/*", (route) =>
      new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort(),
    );
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    await page.goto(`http://127.0.0.1:${port}/blog/solar-cycles-since-1996.html`, { waitUntil: "networkidle" });

    const age = async () => Number((await page.getByTestId("age").textContent()).match(/\d+/)[0]);
    const row = async (cycle) => (await page.getByTestId(`row-${cycle}`).textContent()).trim();
    await page.getByRole("button", { name: "Play cycle 25" }).waitFor();
    const dial = page.getByRole("img", { name: /^Round chart/ });
    const box = await dial.boundingBox();
    assert.ok(box.width > 250 && box.height > 250, `dial size ${box.width}x${box.height}`);
    assert.equal(await dial.locator("g[data-cycle]").count(), 3);

    await page.getByRole("button", { name: "Cycle 23" }).click();
    assert.equal(await dial.locator("g[data-cycle]").count(), 2);
    await page.getByRole("button", { name: "Cycle 23" }).click();

    const slider = page.getByRole("slider", { name: "Months since the cycle began" });
    await slider.fill("64");
    assert.equal(await age(), 64);
    assert.match(await row(23), /March 2002/);
    assert.match(await row(24), /April 2014/);
    await slider.fill("120");
    assert.match(await row(25), /Not there yet/);

    await slider.fill("10");
    await page.getByRole("button", { name: "Play cycle 25" }).click();
    await page.waitForFunction(() => Number(document.querySelector('[data-testid="age"]').textContent.match(/\d+/)[0]) > 13);
    await page.getByRole("button", { name: "Pause" }).click();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `sideways scroll of ${overflow}px at ${width}px`);
    const hidden = await page.$$eval(".prose-content .table-scroll", (boxes) => boxes.map((b) => b.scrollWidth - b.clientWidth));
    assert.ok(hidden.length >= 2 && hidden.every((px) => px <= 0), `tables cut off by ${hidden}px at ${width}px`);
    assert.deepEqual(errors, []);
    if (process.env.STORY_SHOTS) {
      await slider.fill("83");
      await page.screenshot({ path: path.join(process.env.STORY_SHOTS, `sunspots-${width}.png`), fullPage: true });
    }
    console.log(`check-sunspots: passed at ${width}px`);
    await page.close();
  }
} finally {
  await browser.close();
  await stopStaticServer(server);
}
