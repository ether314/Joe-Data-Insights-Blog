/**
 * Drives the earthquake chart in the built site, at phone and desktop widths.
 *
 *   npm run build && node scripts/stories/check-great-earthquakes.mjs
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "../lib/static-server.mjs";

const port = Number(process.env.STORY_PORT || 4179);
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
    await page.goto(`http://127.0.0.1:${port}/blog/major-earthquakes-since-1900.html`, { waitUntil: "networkidle" });

    const shown = async () => Number((await page.getByTestId("shown").textContent()).replace(/,/g, ""));
    const year = async () => Number(await page.getByTestId("year").textContent());
    await page.getByRole("button", { name: "Play the century" }).waitFor();
    const all = await shown();
    assert.ok(all > 1000, `all quakes at the start: ${all}`);

    const canvas = page.locator("canvas[role=img]");
    const box = await canvas.boundingBox();
    assert.ok(box.width > 250 && box.height > 100, `map size ${box.width}x${box.height}`);
    const painted = await canvas.evaluate((el) => el.getContext("2d").getImageData(0, 0, el.width, el.height).data.some((v) => v > 0));
    assert.ok(painted, "the map is drawn");

    await page.getByRole("slider", { name: "Year" }).fill("1950");
    assert.equal(await year(), 1950);
    const to1950 = await shown();
    assert.ok(to1950 > 0 && to1950 < all, `up to 1950: ${to1950}`);
    await page.getByRole("checkbox", { name: "This year only" }).check();
    assert.ok((await shown()) < to1950 / 10, "one year is a small part");

    await page.getByRole("button", { name: /^1960s:/ }).click();
    assert.equal(await year(), 1969);

    await page.getByRole("button", { name: "Play the century" }).click();
    await page.waitForFunction(() => Number(document.querySelector('[data-testid="year"]').textContent) > 1971);
    await page.getByRole("button", { name: "Pause" }).click();

    // The largest quake of the whole catalog can be picked from the list.
    await page.getByRole("slider", { name: "Year" }).fill("1960");
    await page.getByRole("button", { name: /^9\.5/ }).click();
    await page.getByText("Magnitude 9.5,", { exact: false }).waitFor();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `sideways scroll of ${overflow}px at ${width}px`);
    assert.deepEqual(errors, []);
    console.log(`check-great-earthquakes: passed at ${width}px`);
    await page.close();
  }
} finally {
  await browser.close();
  await stopStaticServer(server);
}
