/**
 * Drives the carbon dioxide spiral in the built site, at phone and desktop widths.
 *
 *   npm run build && node scripts/stories/check-mauna-loa-co2.mjs
 */
import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "../lib/static-server.mjs";

const port = Number(process.env.STORY_PORT || 4181);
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
    await page.goto(`http://127.0.0.1:${port}/blog/mauna-loa-co2-spiral.html`, { waitUntil: "networkidle" });

    const when = () => page.getByTestId("when").textContent();
    const loops = () => page.locator("path[data-year]").count();
    await page.getByRole("button", { name: "Play the record" }).waitFor();
    const all = await loops();
    assert.ok(all > 60, `one loop per year at the start: ${all}`);
    const box = await page.locator('svg[role="img"][aria-label^="Spiral"]').boundingBox();
    assert.ok(box.width > 250 && box.height > 250, `spiral size ${box.width}x${box.height}`);

    const slider = page.getByRole("slider", { name: "Month" });
    await slider.fill("0");
    assert.equal(await when(), "March 1958");
    assert.equal(await loops(), 1);
    assert.equal(await page.getByTestId("ring").count(), 0);

    await page.getByRole("button", { name: "Play the record" }).click();
    await page.waitForFunction(() => document.querySelectorAll("path[data-year]").length > 3);
    await page.getByRole("button", { name: "Pause" }).click();

    // The slider counts months from March 1958. A year is compared only once the chart reaches its December.
    const passed = () => page.getByTestId("passed").textContent();
    await slider.fill("21"); // December 1959, the first full year
    assert.equal(await passed(), "The record starts in March 1958.");
    await slider.fill("106"); // January 1967, so the latest full year is 1966
    assert.equal(await passed(), "In 1966, the lowest month had not yet topped the peak of any earlier full year (the first is 1959).");
    assert.equal(await page.getByTestId("ring").count(), 0);
    await slider.fill("117"); // December 1967
    assert.match(await passed(), /^In 1967, .* every month of 1959\./);
    assert.equal(await page.getByTestId("ring").count(), 1);

    // 813 is December 2025.
    await slider.fill("813");
    assert.equal(await when(), "December 2025");
    await page.getByText("every month of 2023", { exact: false }).waitFor();
    assert.equal(await page.getByTestId("ring").count(), 1);
    // The site's dark theme redraws white chart strokes; this chart opts out, so its marks stay white.
    const stroke = (id) => page.getByTestId(id).evaluate((el) => getComputedStyle(el).stroke);
    assert.equal(await stroke("ring"), "rgb(255, 255, 255)");

    await page.getByRole("button", { name: "Seasonal cycle" }).click();
    const points = await page.getByTestId("season-year").getAttribute("points");
    assert.equal(points.trim().split(" ").length, 12);
    assert.equal(await stroke("season-year"), "rgb(255, 255, 255)");
    const pressed = page.getByRole("button", { name: "Seasonal cycle", pressed: true });
    // Pressed wears the site accent, as Play does: the dark theme allows no white blocks.
    const background = (button) => button.evaluate((el) => getComputedStyle(el).backgroundColor);
    assert.equal(await background(pressed), await background(page.getByRole("button", { name: "Play the record" })));
    await slider.fill("815");
    assert.equal((await page.getByTestId("season-year").getAttribute("points")).trim().split(" ").length, 2);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `sideways scroll of ${overflow}px at ${width}px`);
    assert.deepEqual(errors, []);
    console.log(`check-mauna-loa-co2: passed at ${width}px`);
    await page.close();
  }
} finally {
  await browser.close();
  await stopStaticServer(server);
}
