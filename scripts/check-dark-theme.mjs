#!/usr/bin/env node
/**
 * Opens the built site in out/ and fails on what the dark theme must not have:
 * light gray or white blocks, text under WCAG AA contrast, and sideways scrolling
 * at phone width. Run after `npm run build`.
 *
 *   node scripts/check-dark-theme.mjs            a sample of every page type
 *   node scripts/check-dark-theme.mjs --all      every built page
 *   node scripts/check-dark-theme.mjs /about     the pages named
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
const routes = args.includes("--all") ? everyPage() : args.length ? args : SAMPLE;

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

  const light = new Set();
  const faint = new Set();
  for (const el of document.querySelectorAll("body *")) {
    const box = el.getBoundingClientRect();
    if (box.width < 2 || box.height < 2 || el.closest(".sr-only, option, optgroup, ins.adsbygoogle")) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const style = getComputedStyle(el);
    const fill = rgba(style.backgroundColor);
    const gray = Math.max(...fill.slice(0, 3)) - Math.min(...fill.slice(0, 3)) < 40;
    // A labeled cell with an inline background is a data color (heat map), not a surface.
    const data = el.style.background !== "" && el.hasAttribute("aria-label");
    if (!data && fill[3] > 0.5 && gray && luminance(fill.slice(0, 3)) > 0.5 && box.width * box.height > 600) {
      light.add(describe(el));
    }
    const text = [...el.childNodes]
      .filter((node) => node.nodeType === 3)
      .map((node) => node.textContent.trim())
      .join("");
    if (!/[\p{L}\p{N}]/u.test(text) || el.closest(":disabled, [aria-hidden=true]")) continue;
    if (style.backgroundClip === "text") continue;
    const behind = backdrop(el);
    if (!behind) continue;
    const svg = el instanceof SVGElement;
    const ink = rgba(svg ? style.fill : style.color);
    const ratio = contrast(over(ink, behind), behind);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) faint.add(`${ratio.toFixed(2)}:1 ${describe(el)} "${text.slice(0, 30)}"`);
  }
  const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  return { light: [...light], faint: [...faint], wide };
}

const { server, url: base } = await startStaticServerBound(out);
const browser = await chromium.launch();
let failures = 0;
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
    const { light, faint, wide } = await page.evaluate(audit);
    const found = [
      ...light.map((what) => `light block ${what}`),
      ...faint.map((what) => `low contrast ${what}`),
      ...(width < 500 && wide > 1 ? [`scrolls sideways by ${wide}px`] : []),
    ];
    failures += found.length;
    for (const line of found.slice(0, 4)) console.error(`  ${width} ${route}: ${line}`);
    if (found.length > 4) console.error(`  ${width} ${route}: and ${found.length - 4} more`);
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
console.log(`check-dark-theme: ${routes.length} pages at ${WIDTHS.join(" and ")} px, ${failures} problems`);
process.exit(failures ? 1 : 0);
