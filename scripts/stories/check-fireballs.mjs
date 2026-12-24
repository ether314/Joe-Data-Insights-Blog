/**
 * Drives the fireball chart in the built site, at phone and desktop widths.
 *
 *   npm run build && node scripts/stories/check-fireballs.mjs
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
    await page.goto(`http://127.0.0.1:${port}/blog/fireball-map-us-government-sensors.html`, { waitUntil: "networkidle" });

    const read = async (id) => Number((await page.getByTestId(id).textContent()).replace(/,/g, ""));
    await page.getByRole("button", { name: "Play the years" }).waitFor();
    const all = await read("shown");
    assert.ok(all > 1000, `all fireballs at the start: ${all}`);
    assert.ok((await read("mapped")) < all, "some have no location");

    const canvas = page.locator("canvas[role=img]");
    const box = await canvas.boundingBox();
    assert.ok(box.width > 250 && box.height > 100, `map size ${box.width}x${box.height}`);
    const painted = await canvas.evaluate((el) => el.getContext("2d").getImageData(0, 0, el.width, el.height).data.some((v) => v > 0));
    assert.ok(painted, "the map is drawn");

    await page.getByRole("slider", { name: "Year" }).fill("2000");
    assert.equal(await read("year"), 2000);
    const to2000 = await read("shown");
    assert.ok(to2000 > 0 && to2000 < all, `up to 2000: ${to2000}`);
    await page.getByRole("checkbox", { name: "This year only" }).check();
    assert.ok((await read("shown")) < to2000, "one year is a part");

    await page.getByRole("button", { name: /^1989:/ }).click();
    assert.equal(await read("shown"), 0);
    await page.getByText("None listed for this year.").waitFor();

    // A year of small fireballs still has a total.
    await page.getByRole("button", { name: /^1993:/ }).click();
    assert.equal(await page.getByTestId("total").textContent(), "0.22");

    await page.getByRole("button", { name: "Play the years" }).click();
    await page.waitForFunction(() => Number(document.querySelector('[data-testid="year"]').textContent) > 1991);
    await page.getByRole("button", { name: "Pause" }).click();

    // The biggest can be picked from the list, and by pointing at its place on the map.
    await page.getByRole("slider", { name: "Year" }).fill("2013");
    await page.getByRole("button", { name: /^441 kt/ }).click();
    await page.getByText("441 kt impact energy", { exact: false }).waitFor();
    await canvas.scrollIntoViewIfNeeded();
    const at = await canvas.boundingBox();
    // 54.8° N, 61.1° E on a map that starts at 30° W and spans the whole globe.
    await canvas.click({ position: { x: (at.width * 91.1) / 360, y: (at.height * 35.2) / 180 } });
    await page.getByText("441 kt impact energy", { exact: false }).waitFor();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `sideways scroll of ${overflow}px at ${width}px`);
    assert.deepEqual(errors, []);
    console.log(`check-fireballs: passed at ${width}px`);
    await page.close();
  }
} finally {
  await browser.close();
  await stopStaticServer(server);
}
