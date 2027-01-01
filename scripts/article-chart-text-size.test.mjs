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

// The article links the stylesheets of a build; swap them for the site's chart color rules, so marks
// are painted as the dark theme paints them, the site fonts so text has its real width, and the site
// rules that keep the page narrow on a phone: the article's 20px gutters, the header links hidden
// there, and the wrapping of long source links.
const colors = read("src/app/globals.css")
  .match(/^(?::root|html \.tfig|:is\(\.site-viz-frame, \.tfig\))[^{}]*\{[^{}]*\}/gm)
  .join("\n");
const html = read("public/blog/ai-voice-video-music-price-vs-quality-2026.html")
  .replace(/<link[^>]*rel="stylesheet"[^>]*>/g, "")
  .replace(
    "</head>",
    () => `<style>${colors}${read("src/app/fonts.css")}body{font-family:var(--font-sans);margin:0;padding:0 20px}.sources-block a{word-break:break-all}.hidden{display:none}</style></head>`,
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

  // WCAG contrast between two computed rgb() colors.
  const luminance = (color) => {
    const [r, g, b] = color.match(/[\d.]+/g).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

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
        // Each number says which dot it names: it is nearest that dot, or a line runs from the dot to it.
        const dots = [...svg.querySelectorAll("circle.dot")].map((d) => ({
          id: d.dataset.i,
          x: d.cx.baseVal.value,
          y: d.cy.baseVal.value,
        }));
        for (const n of numbers.filter((el) => /^\d+$/.test(el.textContent))) {
          const own = dots.find((d) => d.id === n.dataset.i);
          const others = dots.filter((d) => d !== own);
          const b = n.getBBox();
          const away = (d) => Math.hypot(b.x + b.width / 2 - d.x, b.y + b.height / 2 - d.y);
          const line = svg.querySelector(`line.lead[data-i="${n.dataset.i}"]`);
          if (!line) {
            const nearer = others.some((d) => away(d) < away(own) + 1);
            if (nearer) problems.add(`${name}: point number ${n.textContent} is as near another dot as its own`);
            continue;
          }
          // The line has to be seen: 3:1 off the card, and not in the color of the gridlines.
          const stroke = getComputedStyle(line).stroke;
          const card = getComputedStyle(svg.querySelector("rect")).fill;
          const grid = getComputedStyle(svg.querySelector('line[stroke="#e2e8f0"]')).stroke;
          if (contrast(stroke, card) < 3 || stroke === grid) {
            problems.add(`${name}: the line to ${n.textContent} is too faint (${stroke} on ${card}, gridlines ${grid})`);
          }
          const [x1, y1, x2, y2] = ["x1", "y1", "x2", "y2"].map((a) => line[a].baseVal.value);
          if (Math.hypot(x2 - x1, y2 - y1) < 5.9) problems.add(`${name}: the line to ${n.textContent} is too short to see`);
          if (Math.hypot(x1 - own.x, y1 - own.y) > 9) problems.add(`${name}: the line to ${n.textContent} misses its dot`);
          if (Math.hypot(Math.max(b.x - x2, 0, x2 - b.x - b.width), Math.max(b.y - y2, 0, y2 - b.y - b.height)) > 3) {
            problems.add(`${name}: the line from its dot stops short of number ${n.textContent}`);
          }
          const crossed = others.some((d) => {
            if (Math.abs(d.x - own.x) + Math.abs(d.y - own.y) <= 6) return false;
            const along = Math.max(0, Math.min(1, ((d.x - x1) * (x2 - x1) + (d.y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2)));
            return Math.hypot(x1 + along * (x2 - x1) - d.x, y1 + along * (y2 - y1) - d.y) < 4;
          });
          if (crossed) problems.add(`${name}: the line to ${n.textContent} runs through another dot`);
        }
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
  if (figure.getBoundingClientRect().right > window.innerWidth + 0.5) problems.add(`${id}: the figure is wider than the screen`);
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
    // Without the dark theme the line colors below would be judged against the wrong card.
    const card = await page.evaluate(() => getComputedStyle(document.querySelector("#fig-1 .xplot svg rect")).fill);
    assert.notEqual(card, "rgb(255, 255, 255)", "the site color rules paint the chart card");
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
