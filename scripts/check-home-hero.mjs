#!/usr/bin/env node
/**
 * Opens the built home page and checks the story map: one link per published
 * story, counts that match, no-JavaScript and reduced-motion fallbacks, hover,
 * touch, keyboard, and no sideways scrolling on a phone.
 * Run after `npm run build`:  node scripts/check-home-hero.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

const out = path.join(process.cwd(), "out");
assert.ok(fs.existsSync(path.join(out, "index.html")), "no site in out/: run `npm run build` first");
const published = JSON.parse(fs.readFileSync(path.join(out, "search-index.json"), "utf8"));
const desks = new Set(published.map((post) => post.category)).size;

const { server, url } = await startStaticServerBound(out, 4178);
const browser = await chromium.launch({ executablePath: process.env.PW_EXECUTABLE_PATH || undefined });

async function open(options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    // Blocked third-party scripts are not this page's errors.
    const text = message.text();
    if (message.type() === "error" && !text.startsWith("Failed to load resource")) errors.push(text);
  });
  await page.goto(`${url}/`, { waitUntil: "networkidle" });
  return { context, page, errors };
}

const dotCenter = async (dot) => {
  // The dots drift, so Playwright would wait forever for them to hold still.
  await dot.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const box = await dot.locator("circle").last().boundingBox();
  return [box.x + box.width / 2, box.y + box.height / 2];
};
const animation = (page) =>
  page.locator(".story-drift").first().evaluate((el) => getComputedStyle(el).animationName);
const mapTop = (page) =>
  page.locator(".story-map").evaluate((el) => el.getBoundingClientRect().top + scrollY);
// A long title must not grow the readout: the map would move under the pointer.
const longest = published.reduce((a, b) => (b.title.length > a.title.length ? b : a));
const longestDot = (page) => page.locator(`a.story-dot[href="/blog/${longest.slug}"]`);
const noSidewaysScroll = async (page) =>
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "sideways scroll");

// Puts every title in the readout in turn: none may be cut off.
const clippedTitles = (page) =>
  page.locator("[data-story-readout] > span").last().evaluate((el, titles) => {
    const box = el.closest("[data-story-readout]").parentElement;
    const text = el.firstChild;
    const shown = text.textContent;
    const clipped = titles.filter((title) => {
      text.textContent = title;
      return el.scrollHeight > el.clientHeight || box.scrollHeight > box.clientHeight;
    });
    text.textContent = shown;
    return clipped;
  }, published.map((post) => post.title));

try {
  // Without JavaScript: every story is a link with a title, and the counts are there.
  {
    const { context, page } = await open({ javaScriptEnabled: false });
    const dots = await page.locator("a.story-dot").evaluateAll((links) =>
      links.map((a) => [a.getAttribute("href"), a.querySelector("title")?.textContent]),
    );
    assert.deepEqual(
      dots.map(String).sort(),
      published.map((post) => String([`/blog/${post.slug}`, post.title])).sort(),
    );
    assert.equal(await page.locator('[data-count="stories"]').innerText(), String(published.length));
    assert.equal(await page.locator('[data-count="desks"]').innerText(), String(desks));
    assert.equal(await page.locator("a[data-spotlight]").getAttribute("href"), `/blog/${published[0].slug}`);
    const first = page.locator("a.story-dot").first();
    const href = await first.getAttribute("href");
    await page.mouse.click(...(await dotCenter(first)));
    await page.waitForURL(`${url}${href}`);
    await context.close();
    console.log(`OK: without JavaScript, ${dots.length} story links on ${desks} desks`);
  }

  // Mouse, keyboard and motion.
  {
    const { context, page, errors } = await open();
    assert.notEqual(await animation(page), "none");
    const readout = page.locator("[data-story-readout]");
    const dot = page.locator("a.story-dot").nth(3);
    await page.mouse.move(...(await dotCenter(dot)));
    assert.equal(await readout.getAttribute("href"), await dot.getAttribute("href"));
    assert.ok((await readout.innerText()).includes(await dot.getAttribute("data-story")));

    const before = await mapTop(page);
    await longestDot(page).focus();
    await page.locator(`[data-story-readout][href="/blog/${longest.slug}"]`).waitFor();
    assert.equal(await mapTop(page), before, "the longest title must not move the map");

    assert.equal(await page.locator('a.story-dot[tabindex="0"]').count(), 1, "the map is one tab stop");
    await page.locator('a.story-dot[tabindex="0"]').focus();
    await page.keyboard.press("ArrowRight");
    const second = await page.locator("a.story-dot").nth(1).getAttribute("href");
    assert.equal(await readout.getAttribute("href"), second);
    await page.keyboard.press("Enter");
    await page.waitForURL(`${url}${second}`);

    await page.goto(`${url}/`, { waitUntil: "networkidle" });
    const target = await dot.getAttribute("href");
    await page.mouse.click(...(await dotCenter(dot)));
    await page.waitForURL(`${url}${target}`);
    assert.deepEqual(errors, []);
    await context.close();
    console.log("OK: hover shows the title; click and keyboard open the story");
  }

  // A phone: first tap shows the title, second tap opens.
  {
    const { context, page, errors } = await open({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    await noSidewaysScroll(page);
    const dot = longestDot(page);
    const href = await dot.getAttribute("href");
    const [x, y] = await dotCenter(dot);
    const before = await mapTop(page);
    await page.touchscreen.tap(x, y);
    await page.locator(`[data-story-readout][href="${href}"]`).waitFor();
    assert.equal(page.url(), `${url}/`, "the first tap must not leave the page");
    assert.equal(await mapTop(page), before, "the first tap must not move the map");
    assert.deepEqual(await clippedTitles(page), [], "titles cut off at 390px");
    await page.setViewportSize({ width: 640, height: 844 });
    assert.deepEqual(await clippedTitles(page), [], "titles cut off at 640px");
    await page.setViewportSize({ width: 390, height: 844 });
    // A finger does not land on the same pixel twice.
    const [againX, againY] = await dotCenter(dot);
    await page.touchscreen.tap(againX + 6, againY + 4);
    await page.waitForURL(`${url}${href}`);
    assert.deepEqual(errors, []);
    await context.close();
    console.log("OK: at 390px nothing scrolls sideways; two taps open a story");
  }

  {
    const { context, page } = await open({ reducedMotion: "reduce" });
    const running = () =>
      page.locator("section").first().evaluate((el) => el.getAnimations({ subtree: true }).length);
    assert.equal(await animation(page), "none");
    assert.equal(await running(), 0, "nothing in the hero may move");
    // The preference is followed when it changes on an open page.
    await page.emulateMedia({ reducedMotion: "no-preference" });
    assert.notEqual(await running(), 0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await running(), 0);
    await context.close();
    console.log("OK: reduced motion stops the animation, also when the preference changes");
  }
} finally {
  await browser.close();
  await stopStaticServer(server);
}
