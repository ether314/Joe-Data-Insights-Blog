#!/usr/bin/env node
/**
 * Opens the built site in out/ and fails on what the dark theme must not have:
 * light gray or white blocks (HTML or SVG), text under WCAG AA contrast, legend
 * swatches that vanish into their card, series marks (lines, bars, areas) under
 * 3:1 against their card, and sideways scrolling at phone width. Every collapsed
 * panel (a closed <details>) is opened first, so its charts are judged too.
 * A ring in the card's own color around a visible fill only separates neighbors, so
 * it is not judged; decoration (gridlines, row stripes) is marked aria-hidden.
 * Charts inside [data-chart-raw] keep their own colors by design and skip the mark check.
 * Run after `npm run build`.
 *
 *   node scripts/check-dark-theme.mjs            a sample of every page type
 *   node scripts/check-dark-theme.mjs --all      every built page
 *   node scripts/check-dark-theme.mjs /about     the pages named
 *   --verbose prints every finding, not only the first four of each page.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

const SAMPLE = [
  "/",
  "/blog",
  "/categories",
  "/category/economics",
  "/about",
  "/methodology",
  "/contact",
  "/privacy",
  "/terms",
  "/404",
  "/blog/world-currency-pegs",
];
const WIDTHS = [1440, 390];

const out = path.join(process.cwd(), "out");
if (!fs.existsSync(path.join(out, "index.html"))) {
  console.error("check-dark-theme: no site in out/. Run `npm run build` first.");
  process.exit(1);
}

function everyPage() {
  return fs
    .readdirSync(out, { recursive: true })
    .map((name) => name.split(path.sep).join("/"))
    // public/interactive/ pages are self-contained, with a theme and palette of their own.
    .filter((name) => name.endsWith(".html") && !name.startsWith("_") && !name.startsWith("interactive/"))
    .map((name) => `/${name.replace(/(^|\/)index\.html$|\.html$/g, "")}`);
}

const args = process.argv.slice(2);
const shown = args.includes("--verbose") ? Infinity : 4;
const named = args.filter((arg) => !arg.startsWith("--"));
const routes = args.includes("--all") ? everyPage() : named.length ? named : SAMPLE;

/** Runs in the page: what on it is light, unreadable or too wide. */
function audit() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const cache = new Map();
  /** Any CSS color (hex, rgb, oklch, color-mix result) as [r, g, b, alpha]. */
  const rgba = (color) => {
    if (!cache.has(color)) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "rgba(0,0,0,0)";
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      cache.set(color, [r, g, b, a / 255]);
    }
    return cache.get(color);
  };
  const over = ([r, g, b, a], base) => [r, g, b].map((c, i) => c * a + base[i] * (1 - a));
  const luminance = (color) => {
    const [r, g, b] = color.map((v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const describe = (el) =>
    `${el.tagName.toLowerCase()}.${String(el.getAttribute("class") ?? "").split(/\s+/).slice(0, 6).join(".")}`;
  /** The color behind an element's text, or null where an image or gradient decides it. */
  const backdrop = (el) => {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== "none") return null;
      const color = rgba(style.backgroundColor);
      if (color[3] > 0) layers.push(color);
      if (color[3] === 1) break;
    }
    return layers.reverse().reduce((base, layer) => over(layer, base), rgba(getComputedStyle(document.body).backgroundColor));
  };

  const SHAPES = "rect, circle, ellipse, path, polygon";
  /** A shape's fill as [r, g, b, alpha], or null if it paints none or a gradient or pattern. */
  const paint = (shape) => {
    const style = getComputedStyle(shape);
    if (style.fill === "none" || style.fill.startsWith("url(")) return null;
    const [r, g, b, a] = rgba(style.fill);
    let alpha = a * Number(style.fillOpacity);
    for (let node = shape; node instanceof SVGElement; node = node.parentElement) {
      alpha *= Number(getComputedStyle(node).opacity);
    }
    return [r, g, b, alpha];
  };
  const drawn = (shape) =>
    !shape.closest("defs, clipPath, mask, pattern, marker") &&
    shape.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  /** The color behind SVG text: the shapes painted before it that cover its center. */
  const svgBackdrop = (text) => {
    const svg = text.ownerSVGElement;
    let color = backdrop(svg);
    if (!color) return null;
    const box = text.getBoundingClientRect();
    const center = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2);
    for (const shape of svg.querySelectorAll(SHAPES)) {
      if (!(shape.compareDocumentPosition(text) & Node.DOCUMENT_POSITION_FOLLOWING) || !drawn(shape)) continue;
      const matrix = shape.getScreenCTM();
      const fill = paint(shape);
      if (matrix && fill && shape.isPointInFill(center.matrixTransform(matrix.inverse()))) color = over(fill, color);
    }
    return color;
  };
  const glaring = (fill) =>
    fill[3] > 0.5 && Math.max(...fill.slice(0, 3)) - Math.min(...fill.slice(0, 3)) < 40 && luminance(fill.slice(0, 3)) > 0.5;

  const light = new Set();
  const faint = new Set();
  const unseen = new Set();
  for (const el of document.querySelectorAll("body *")) {
    const box = el.getBoundingClientRect();
    if (box.width < 2 || box.height < 2 || el.closest(".sr-only, option, optgroup, ins.adsbygoogle")) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const style = getComputedStyle(el);
    const fill = rgba(style.backgroundColor);
    if (glaring(fill) && box.width * box.height > 300) light.add(describe(el));
    if (el.matches(SHAPES) && el instanceof SVGElement && box.width * box.height > 600 && drawn(el)) {
      const shape = paint(el);
      if (shape && glaring(shape)) light.add(`${describe(el)} fill="${el.getAttribute("fill")}"`);
    }
    // A legend swatch: a small empty box filled inline. Heat map cells are labeled, swatches are not.
    const swatch = el.matches("span, i, div") && !el.hasAttribute("aria-label") && box.width <= 20 && box.height <= 20;
    if (swatch && el.style.background && !el.textContent.trim()) {
      const around = backdrop(el.parentElement);
      if (around && fill[3] > 0 && contrast(over(fill, around), around) < 1.5) unseen.add(describe(el) + ` ${style.backgroundColor}`);
    }
    const text = [...el.childNodes]
      .filter((node) => node.nodeType === 3)
      .map((node) => node.textContent.trim())
      .join("");
    if (!/[\p{L}\p{N}]/u.test(text) || el.closest(":disabled, [aria-hidden=true]")) continue;
    if (style.backgroundClip === "text") continue;
    const svg = el instanceof SVGElement;
    // Text with a halo (stroke painted under the letters) reads against the halo.
    const halo = svg && style.paintOrder.startsWith("stroke") && style.stroke !== "none";
    const behind = halo ? rgba(style.stroke).slice(0, 3) : svg && el.ownerSVGElement ? svgBackdrop(el) : backdrop(el);
    if (!behind) continue;
    const ink = rgba(svg ? style.fill : style.color);
    const ratio = contrast(over(ink, behind), behind);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) faint.add(`${ratio.toFixed(2)}:1 ${describe(el)} "${text.slice(0, 30)}"`);
  }
  // Series marks (lines, bars, areas, dots) against the card they sit on. Charts inside
  // [data-chart-raw] keep their own colors by design; axes, grids and legends are not series.
  const strokePaint = (shape) => {
    const style = getComputedStyle(shape);
    // Computed stroke widths are px strings, but in a scaled SVG they are in user units, so a
    // sub-pixel series line can still be visible: only a zero-width stroke paints nothing.
    if (style.stroke === "none" || style.stroke.startsWith("url(") || parseFloat(style.strokeWidth) <= 0) return null;
    const [r, g, b, a] = rgba(style.stroke);
    let alpha = a * Number(style.strokeOpacity);
    for (let node = shape; node instanceof SVGElement; node = node.parentElement) {
      alpha *= Number(getComputedStyle(node).opacity);
    }
    return [r, g, b, alpha];
  };
  const marks = new Set();
  for (const el of document.querySelectorAll("svg :is(line, polyline, path, rect, circle, ellipse, polygon)")) {
    if (el.closest("[data-chart-raw], .sr-only, [aria-hidden=true], .recharts-cartesian-grid, .recharts-cartesian-axis, .recharts-polar-grid, .recharts-polar-angle-axis, .recharts-polar-radius-axis, .recharts-legend-wrapper, .recharts-tooltip-wrapper")) continue;
    if (!drawn(el)) continue;
    const box = el.getBoundingClientRect();
    if (box.width < 2 && box.height < 2) continue;
    const svgBox = el.ownerSVGElement.getBoundingClientRect();
    // A frame or background rect that covers the chart is not a series.
    if (box.width * box.height >= 0.9 * svgBox.width * svgBox.height) continue;
    const card = backdrop(el.ownerSVGElement);
    if (!card) continue;
    // An open line has no area, so its default (black) fill never paints.
    const fill = el instanceof SVGLineElement || el instanceof SVGPolylineElement ? null : paint(el);
    const stroke = strokePaint(el);
    const onCard = (color) => (color && color[3] >= 0.5 ? contrast(over(color, card), card) : null);
    const filled = onCard(fill);
    const stroked = onCard(stroke);
    const ring = filled >= 3 && stroked !== null && stroked < 1.05;
    for (const [kind, ratio] of [
      ["fill", filled],
      ["stroke", ring ? null : stroked],
    ]) {
      if (ratio !== null && ratio < 3) marks.add(`${ratio.toFixed(2)}:1 ${kind} ${describe(el)}`);
    }
  }
  const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  return { light: [...light], faint: [...faint], unseen: [...unseen], marks: [...marks], wide };
}

const { server, url: base } = await startStaticServerBound(out);
const browser = await chromium.launch();
let failures = 0;
let panels = 0;
const MAX_PANELS = 40;
const COLLAPSED = "details:not([open]) > summary:visible:not([data-hive-tried])";
/**
 * Clicks each collapsed <details> panel once (nested ones once their parent is open),
 * so the charts inside draw before the audit judges them. Counts a panel as opened only
 * when its <details> really has the open attribute afterwards. Returns what it opened and
 * what it left closed (a failed click, or panels past MAX_PANELS), so none goes unjudged silently.
 */
async function openPanels(page) {
  let opened = 0;
  const unopened = [];
  let i = 0;
  for (; i < MAX_PANELS; i++) {
    // Hold the element, not the locator: once clicked, the summary no longer matches COLLAPSED.
    if (!(await page.locator(COLLAPSED).count())) break;
    const next = await page.locator(COLLAPSED).first().elementHandle({ timeout: 2000 }).catch(() => null);
    if (!next) {
      // The summary vanished between the count and the handle: report what is still closed.
      const remaining = await page.locator(COLLAPSED).count().catch(() => 0);
      if (remaining) unopened.push(`${remaining} panel(s) not reached after a detached summary`);
      break;
    }
    await next.evaluate((el) => (el.dataset.hiveTried = "1"));
    const label = ((await next.innerText().catch(() => "")) || "").trim().slice(0, 30);
    await next.click({ timeout: 2000 }).catch(() => {});
    if (await next.evaluate((el) => el.parentElement.open)) opened++;
    else unopened.push(`"${label}"`);
  }
  if (i === MAX_PANELS && (await page.locator(COLLAPSED).count())) {
    unopened.push(`past the ${MAX_PANELS}-panel cap`);
  }
  if (opened) await page.waitForTimeout(400);
  return { opened, unopened };
}
/** Loads each route the queue hands out and records what the audit finds. */
async function worker(width, queue) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  // Only the site itself: no ads or analytics from a test run.
  await page.route("**/*", (route) =>
    route.request().url().startsWith(base) ? route.continue() : route.abort(),
  );
  for (let route = queue.shift(); route; route = queue.shift()) {
    await page.goto(`${base}${route}`, { waitUntil: "load" });
    await page.waitForTimeout(250);
    const opening = await openPanels(page);
    panels += opening.opened;
    const { light, faint, unseen, marks, wide } = await page.evaluate(audit);
    const found = [
      ...opening.unopened.map((what) => `collapsed panel left closed, not judged: ${what}`),
      ...light.map((what) => `light block ${what}`),
      ...faint.map((what) => `low contrast ${what}`),
      ...unseen.map((what) => `invisible swatch ${what}`),
      ...marks.map((what) => `low mark contrast ${what}`),
      ...(width < 500 && wide > 1 ? [`scrolls sideways by ${wide}px`] : []),
    ];
    failures += found.length;
    for (const line of found.slice(0, shown)) console.error(`  ${width} ${route}: ${line}`);
    if (found.length > shown) console.error(`  ${width} ${route}: and ${found.length - shown} more`);
  }
  await page.close();
}

try {
  for (const width of WIDTHS) {
    const queue = [...routes];
    await Promise.all(Array.from({ length: 4 }, () => worker(width, queue)));
  }
} finally {
  await browser.close();
  await stopStaticServer(server);
}
console.log(
  `check-dark-theme: ${routes.length} pages at ${WIDTHS.join(" and ")} px, ${panels} collapsed panels opened, ${failures} problems`,
);
process.exit(failures ? 1 : 0);
