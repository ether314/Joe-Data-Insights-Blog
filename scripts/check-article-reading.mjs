#!/usr/bin/env node
/**
 * Opens built article pages in out/ and checks the reading layout: figure first, contents list,
 * drop cap, reading progress, and the full-screen view of the chart. Run after `npm run build`.
 *
 *   node scripts/check-article-reading.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

// A canvas post with five sections, bold figures and right-aligned table columns.
const SLUG = "us-foreign-aid-obligations-fy1946-fy2025";

const out = path.join(process.cwd(), "out");
if (!fs.existsSync(path.join(out, "blog", `${SLUG}.html`))) {
  console.error("check-article-reading: no site in out/. Run `npm run build` first.");
  process.exit(1);
}

let failures = 0;
const check = (ok, what) => {
  if (ok) return;
  failures += 1;
  console.error(`  FAIL ${what}`);
};

const { server, url } = await startStaticServerBound(out, 4183);
const browser = await chromium.launch();

async function open(width, height) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  // No ads or analytics from a test browser.
  await context.route((u) => u.hostname !== "127.0.0.1", (route) => route.abort());
  const page = await context.newPage();
  await page.goto(`${url}/blog/${SLUG}`, { waitUntil: "load" });
  await page.waitForSelector(".site-viz-frame svg", { timeout: 30_000 });
  return page;
}

const state = (page) =>
  page.evaluate(() => {
    const dialog = document.querySelector("dialog.chart-frame");
    const box = dialog.getBoundingClientRect();
    const button = document.querySelector(".chart-frame-button");
    return {
      modal: dialog.matches(":modal"),
      role: dialog.getAttribute("role"),
      width: box.width,
      height: box.height,
      sideways: dialog.scrollWidth - dialog.clientWidth,
      focused: document.activeElement === button,
      label: button.getAttribute("aria-label"),
      minHeight: dialog.parentElement.style.minHeight,
      sameChart: window.__chart?.isConnected && dialog.contains(window.__chart),
      // The site's reduced-motion rule leaves 0.01ms stubs, which nobody sees.
      motion: document
        .getAnimations()
        .filter((a) => Number(a.effect.getComputedTiming().duration) > 1)
        .map((a) => `${a.constructor.name} on ${a.effect.target?.getAttribute("class")}`),
      scrollY: window.scrollY,
    };
  });

async function checkFullScreen(page, width, height) {
  const expand = page.getByRole("button", { name: "Expand figure to full screen" });
  check((await expand.count()) === 1, `${width}px: one Expand button`);
  if ((await expand.count()) !== 1) return;
  await page.evaluate(() => {
    window.__chart = document.querySelector("dialog.chart-frame svg");
  });
  await expand.scrollIntoViewIfNeeded();
  const before = await state(page);
  check(!before.modal && before.role === "group", `${width}px: the figure starts inline`);

  for (const way of ["Escape", "button"]) {
    await expand.click();
    const open = await state(page);
    check(open.modal && open.role === "dialog", `${width}px: Expand opens a modal dialog`);
    check(open.width >= width - 20 && Math.abs(open.height - height) <= 1, `${width}px: the dialog fills the screen`);
    check(open.sideways <= 0, `${width}px: the full-screen view scrolls sideways by ${open.sideways}px`);
    check(open.focused && open.label === "Close full screen figure", `${width}px: focus is on Close`);
    check(open.sameChart, `${width}px: the same chart is shown, not a new copy`);
    check(open.minHeight !== "", `${width}px: the page keeps the figure's place`);
    check(open.motion.length === 0, `${width}px: motion under prefers-reduced-motion: ${open.motion.join("; ")}`);

    if (way === "Escape") await page.keyboard.press("Escape");
    else await page.getByRole("button", { name: "Close full screen figure" }).click();
    await page.waitForFunction(() => !document.querySelector("dialog.chart-frame").matches(":modal"));
    await page.waitForFunction(() => document.querySelector("dialog.chart-frame").parentElement.style.minHeight === "");
    const closed = await state(page);
    check(closed.focused && closed.label === "Expand figure to full screen", `${width}px: ${way} returns focus to Expand`);
    check(closed.sameChart && closed.role === "group", `${width}px: ${way} puts the chart back`);
    check(Math.abs(closed.scrollY - before.scrollY) <= 2, `${width}px: ${way} keeps the scroll position`);
  }
}

try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const page = await open(width, height);
    const layout = await page.evaluate(() => {
      const after = (a, b) => Boolean(a && b && a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
      const figure = document.querySelector(".site-viz-frame");
      const prose = document.querySelector(".prose-content");
      const note = document.querySelector(".analysis-note");
      const toc = document.querySelector(".article-toc");
      const cap = document.querySelector(".prose-content p.drop-cap");
      return {
        figureFirst: after(figure, prose),
        noteBelow: after(prose, note),
        standfirst: document.querySelector(".article-standfirst")?.textContent ?? "",
        ids: [...document.querySelectorAll(".prose-content h2[id]")].map((h) => `#${h.id}`),
        links: [...(toc?.querySelectorAll("a") ?? [])].map((a) => a.getAttribute("href")),
        tocShown: Boolean(toc && toc.getClientRects().length),
        dropCap: cap ? getComputedStyle(cap, "::first-letter").float : "",
        pullNumbers: document.querySelectorAll(".prose-content .pull-number").length,
        rightColumns: document.querySelectorAll(".prose-content td.align-right").length,
        measure: prose.getBoundingClientRect().width,
        relatedImages: document.querySelectorAll(".related-posts img").length,
        relatedShape: (() => {
          const frame = document.querySelector(".related-posts img")?.parentElement.getBoundingClientRect();
          return frame ? frame.width / frame.height : 0;
        })(),
        titleSize: parseFloat(getComputedStyle(document.querySelector("h1")).fontSize),
        sideways: document.documentElement.scrollWidth - window.innerWidth,
        progress: document.querySelector(".reading-progress")?.style.transform ?? "",
      };
    });
    check(layout.figureFirst, `${width}px: the figure comes before the story`);
    check(layout.noteBelow, `${width}px: "How this analysis was made" comes after the story`);
    check(layout.standfirst.length > 40, `${width}px: the excerpt is the standfirst`);
    check(layout.ids.length >= 5, `${width}px: the h2 headings have ids`);
    check(layout.links.join() === layout.ids.join(), `${width}px: the contents list matches the headings`);
    check(layout.tocShown === width >= 1280, `${width}px: contents list shown only on wide screens`);
    check(layout.dropCap === "left", `${width}px: drop cap`);
    check(layout.pullNumbers > 0, `${width}px: pull numbers`);
    check(layout.rightColumns > 0, `${width}px: number columns are right aligned`);
    check(layout.measure <= 705, `${width}px: the story is ${layout.measure}px wide`);
    check(layout.relatedImages === 3, `${width}px: three related stories with images`);
    check(Math.abs(layout.relatedShape - 16 / 9) < 0.02, `${width}px: related images are cropped (${layout.relatedShape})`);
    check(width >= 640 || layout.titleSize === 30, `${width}px: the phone title is ${layout.titleSize}px`);
    check(layout.sideways <= 0, `${width}px: the page scrolls sideways by ${layout.sideways}px`);
    check(layout.progress === "scaleX(0)", `${width}px: reading progress starts empty (${layout.progress})`);

    await checkFullScreen(page, width, height);

    if (width >= 1280 && layout.links.length > 2) {
      await page.locator(".article-toc a").nth(2).click();
      await page.waitForFunction(
        () => document.querySelectorAll(".article-toc a")[2].getAttribute("aria-current") === "location",
        undefined,
        { timeout: 5_000 },
      ).catch(() => check(false, "the contents list marks the section being read"));
      const jumped = await page.evaluate(() => ({
        heading: document.querySelectorAll(".prose-content h2[id]")[2].getBoundingClientRect().top,
        list: document.querySelector(".article-toc nav").getBoundingClientRect().top,
        progress: document.querySelector(".reading-progress").style.transform,
      }));
      check(jumped.heading > 50 && jumped.heading < 120, `the heading clears the header (${jumped.heading}px)`);
      check(Math.abs(jumped.list - 80) <= 2, `the contents list sticks (${jumped.list}px)`);
      check(jumped.progress !== "scaleX(0)", "reading progress fills while reading");
    }
    await page.context().close();
  }
} finally {
  await browser.close();
  await stopStaticServer(server);
}

if (failures) {
  console.error(`check-article-reading: ${failures} check(s) failed`);
  process.exit(1);
}
console.log("check-article-reading: all checks passed");
