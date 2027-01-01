// Draws the figures of the hand-built article (public/blog/<slug>.html) in a browser at phone widths,
// in every control state, and checks that chart text renders at 10px or more without sideways
// scrolling, clipping or overprinting. Run: node --test scripts/article-chart-text-size.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const ORIGIN = "http://article.test";
const FIGURES = ["fig-1", "fig-2", "fig-3", "fig-4", "fig-5", "fig-6", "fig-7", "fig-8"];

// The article links the stylesheets of a build; swap them for the site fonts so text has its real
// width, and for the site rules that keep the page narrow on a phone: the article's 20px gutters, the
// header links hidden there, and the wrapping of long source links.
const html = read("public/blog/ai-voice-video-music-price-vs-quality-2026.html")
  .replace(/<link[^>]*rel="stylesheet"[^>]*>/g, "")
  .replace(
    "</head>",
    () => `<style>${read("src/app/fonts.css")}body{font-family:var(--font-sans);margin:0;padding:0 20px}.sources-block a{word-break:break-all}.hidden{display:none}</style></head>`,
  );

async function open(browser, width, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, ...options });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && m.text().startsWith("explorer") && errors.push(m.text()));
  await page.route("**/*", (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === "/") return route.fulfill({ contentType: "text/html", body: html });
    const font = /^\/fonts\/[\w-]+\.woff2$/.test(pathname) && path.join(root, "public", pathname);
    if (font && fs.existsSync(font)) return route.fulfill({ contentType: "font/woff2", path: font });
    return route.fulfill({ status: 404, body: "" });
  });
  await page.goto(`${ORIGIN}/`);
  return { page, errors };
}

// Runs in the page: walks every combination of one figure's controls and reports what cannot be read.
function audit(id) {
  const figure = document.getElementById(id);
  const controls = () => [...figure.querySelectorAll(".xctl select, .xctl .xseg")];
  const choices = (c) => (c.tagName === "SELECT" ? [...c.options] : [...c.querySelectorAll("button")]);
  const pick = (c, i) => {
    if (c.tagName !== "SELECT") return choices(c)[i].click();
    c.selectedIndex = i;
    c.dispatchEvent(new Event("change", { bubbles: true }));
  };
  let states = [[]];
  for (const c of controls()) states = states.flatMap((s) => choices(c).map((_, i) => [...s, i]));

  const problems = new Set();
  let texts = 0;
  for (const state of states) {
    state.forEach((i, n) => pick(controls()[n], i));
    const name = `${id} [${state.map((i, n) => choices(controls()[n])[i].textContent).join(" / ")}]`;
    const scroller = figure.querySelector(".tfig-scroll");
    if (scroller.scrollWidth > scroller.clientWidth + 1) {
      problems.add(`${name}: the figure scrolls sideways (${scroller.scrollWidth}px in ${scroller.clientWidth}px)`);
    }
    for (const svg of figure.querySelectorAll(".xplot svg")) {
      const view = svg.viewBox.baseVal;
      const scale = svg.getBoundingClientRect().width / view.width;
      const boxes = [];
      for (const text of svg.querySelectorAll("text")) {
        texts += 1;
        const size = Number(text.getAttribute("font-size")) * scale;
        if (size < 10) problems.add(`${name}: "${text.textContent}" renders at ${size.toFixed(1)}px`);
        const b = text.getBBox();
        if (text.getAttribute("transform")) continue;
        if (b.x < -0.5 || b.x + b.width > view.width + 0.5 || b.y < -1 || b.y + b.height > view.height + 1) {
          problems.add(`${name}: "${text.textContent}" is cut off`);
        }
        for (const [other, o] of boxes) {
          const across = Math.min(b.x + b.width, o.x + o.width) - Math.max(b.x, o.x);
          const down = Math.min(b.y + b.height, o.y + o.height) - Math.max(b.y, o.y);
          if (across > 1 && down > 2) problems.add(`${name}: "${text.textContent}" is printed over "${other}"`);
        }
        boxes.push([text.textContent, b]);
      }
      // A scatter plot names its points in a list: the leader is numbered and every number is listed.
      if (svg.querySelector("circle.dot")) {
        const numbers = [...svg.querySelectorAll("text.lbl")];
        if (svg.querySelector('circle.dot[data-i="0"]') && !svg.querySelector('text.lbl[data-i="0"]')) {
          problems.add(`${name}: the leader is not labeled`);
        }
        for (const n of numbers) {
          const listed = [...svg.querySelectorAll('text[text-anchor="end"]:not(.lbl)')].some(
            (t) => t.getAttribute("x") === "14" && t.textContent === n.textContent,
          );
          if (!listed) problems.add(`${name}: point number ${n.textContent} is not in the list`);
        }
      }
    }
  }
  if (document.documentElement.scrollWidth > window.innerWidth) {
    const wide = [...document.querySelectorAll("body *")].filter(
      (e) => e.getBoundingClientRect().right > window.innerWidth + 1 && !e.closest("svg, .tfig-scroll, .table-scroll"),
    );
    problems.add(
      `${id}: the page is ${document.documentElement.scrollWidth}px wide: ${wide.slice(0, 3).map((e) => `${e.tagName}.${e.getAttribute("class")} ${e.textContent.slice(0, 30)}`)}`,
    );
  }
  return { states: states.length, texts, problems: [...problems] };
}

const viewWidths = (page) =>
  page.evaluate(() => [...document.querySelectorAll("#fig-1 .xplot svg")].map((s) => s.viewBox.baseVal.width));

test("chart text is readable at phone widths in every figure and control state", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const width of [390, 320]) {
    const { page, errors } = await open(browser, width);
    await page.evaluate(() =>
      Promise.all([400, 600, 700].map((w) => document.fonts.load(`${w} 11px "Source Sans 3"`))),
    );
    for (const id of FIGURES) {
      const result = await page.evaluate(audit, id);
      assert.ok(result.states >= 4, `${id} has controls to walk, found ${result.states} states`);
      // Figure 5 is a set of cards, not a chart.
      if (id !== "fig-5") assert.ok(result.texts > 0, `${id} draws chart text`);
      assert.deepEqual(result.problems.slice(0, 12), [], `at ${width}px`);
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
});

test("a chart is redrawn when its width changes, and the table keeps its sort", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const { page, errors } = await open(browser, 1280);
  assert.deepEqual(await viewWidths(page), [760], "a wide card keeps the 760-unit chart");
  await page.evaluate(() => {
    document.querySelector("#fig-1 details").open = true;
  });
  const table = page.locator("#fig-1 .xtable");
  await table.locator("th", { hasText: "Model" }).click();
  const sorted = await table.locator("tbody tr").first().textContent();

  await page.setViewportSize({ width: 390, height: 900 });
  await page.waitForFunction(() => document.querySelector("#fig-1 .xplot svg").viewBox.baseVal.width < 400);
  assert.equal(await table.locator("tbody tr").first().textContent(), sorted);

  // The full-screen dialog is wider than the card, so the chart is drawn again inside it and after it.
  const inCard = (await viewWidths(page))[0];
  await page.locator("#fig-1 .hx-expand").click();
  await page.waitForFunction(
    (before) => document.querySelector(".hx-dialog #fig-1 .xplot svg")?.viewBox.baseVal.width !== before,
    inCard,
  );
  await page.locator("#fig-1 .hx-expand").click();
  await page.waitForFunction(
    (before) => document.querySelector("#fig-1 .xplot svg").viewBox.baseVal.width === before,
    inCard,
  );

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForFunction(() => document.querySelector("#fig-1 .xplot svg").viewBox.baseVal.width === 760);
  assert.deepEqual(errors, []);
});

test("without scripts the static charts scroll inside their card instead of shrinking their text", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const { page } = await open(browser, 390, { javaScriptEnabled: false });
  const charts = await page.locator(".xplot svg").all();
  assert.ok(charts.length >= 3, `found ${charts.length} static charts`);
  for (const chart of charts) {
    const box = await chart.boundingBox();
    const view = Number((await chart.getAttribute("viewBox")).split(" ")[2]);
    assert.ok((11 * box.width) / view >= 10, `11px text renders at ${((11 * box.width) / view).toFixed(1)}px`);
  }
  const pageWidth = await page.locator("body").evaluate(() => document.documentElement.scrollWidth);
  assert.ok(pageWidth <= 390, `the page is ${pageWidth}px wide`);
});
