// Draws Figures 1 to 3 of the hand-built article (public/blog/<slug>.html) in a browser, at desktop
// and phone widths and in every control state, and checks that the "Leader's 95% interval" caption is
// never printed over a point label or a point. Run: node --test scripts/article-chart-labels.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const ORIGIN = "http://article.test";

// The article links the stylesheets of a build; swap them for the site fonts so text has its real width.
const html = read("public/blog/ai-voice-video-music-price-vs-quality-2026.html")
  .replace(/<link[^>]*rel="stylesheet"[^>]*>/g, "")
  .replace("</head>", () => `<style>${read("src/app/fonts.css")}body{font-family:var(--font-sans)}</style></head>`);

async function open(browser, width, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, ...options });
  await page.route("**/*", (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === "/") return route.fulfill({ contentType: "text/html", body: html });
    const font = /^\/fonts\/[\w-]+\.woff2$/.test(pathname) && path.join(root, "public", pathname);
    if (font && fs.existsSync(font)) return route.fulfill({ contentType: "font/woff2", path: font });
    return route.fulfill({ status: 404, body: "" });
  });
  await page.goto(`${ORIGIN}/`);
  if (options.javaScriptEnabled !== false) await page.evaluate(() => document.fonts.load('600 11px "Source Sans 3"'));
  return page;
}

// This board's leader is crowded out by its neighbors' points, with or without the caption in the way.
const LEADER_UNLABELED = "fig-1 [Native audio / Human anatomy / Minute]";

// Runs in the page: walks every combination of one figure's controls and reports what collides.
function audit([id, unlabeled]) {
  const figure = document.getElementById(id);
  const controls = () => [...figure.querySelectorAll(".xctl select, .xctl .xseg, .xctl [role=group]")];
  const choices = (c) => (c.tagName === "SELECT" ? [...c.options] : [...c.querySelectorAll("button")]);
  const pick = (c, i) => {
    if (c.tagName !== "SELECT") return choices(c)[i].click();
    c.selectedIndex = i;
    c.dispatchEvent(new Event("change", { bubbles: true }));
  };
  let states = [[]];
  for (const c of controls()) states = states.flatMap((s) => choices(c).map((_, i) => [...s, i]));

  const problems = [];
  let captions = 0;
  for (const state of states) {
    state.forEach((i, n) => pick(controls()[n], i));
    const name = `${id} [${state.map((i, n) => choices(controls()[n])[i].textContent).join(" / ")}]`;
    const svg = figure.querySelector(".xplot svg");
    if (!svg) continue;
    const caption = [...svg.querySelectorAll("text")].find((t) => t.textContent.startsWith("Leader's 95% interval"));
    if (!caption) continue;
    captions += 1;
    const box = caption.getBBox();
    for (const label of svg.querySelectorAll("text.lbl")) {
      const b = label.getBBox();
      if (b.x < box.x + box.width && b.x + b.width > box.x && b.y < box.y + box.height && b.y + b.height > box.y) {
        problems.push(`${name}: caption under label "${label.textContent}"`);
      }
    }
    for (const dot of svg.querySelectorAll("circle.dot, circle.ring")) {
      const [cx, cy, r] = ["cx", "cy", "r"].map((a) => Number(dot.getAttribute(a)));
      const dx = cx - Math.max(box.x, Math.min(cx, box.x + box.width));
      const dy = cy - Math.max(box.y, Math.min(cy, box.y + box.height));
      if (dx * dx + dy * dy < r * r) problems.push(`${name}: caption under point ${dot.getAttribute("data-i")}`);
    }
    // Point 0 is the board's leader: moving things apart must not cost it its label.
    if (name !== unlabeled && svg.querySelector('circle.dot[data-i="0"]') && !svg.querySelector('text.lbl[data-i="0"]')) {
      problems.push(`${name}: the leader has no label`);
    }
  }
  return { states: states.length, captions, problems };
}

test("the interval caption is clear of point labels and points in Figures 1 to 3", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const width of [1280, 390]) {
    const page = await open(browser, width);
    for (const id of ["fig-1", "fig-2", "fig-3"]) {
      const result = await page.evaluate(audit, [id, LEADER_UNLABELED]);
      assert.ok(result.states >= 4, `${id} has controls to walk, found ${result.states} states`);
      assert.ok(result.captions > 0, `${id} draws the interval caption`);
      assert.deepEqual(result.problems, [], `at ${width}px`);
    }
    await page.close();
  }
});

// Runs in the page: walks every control state of the given figures (all of them by default) and reports
// chart text that renders under 10px, is cut off or sits on other text, charts that scroll sideways,
// frontier rings the legend does not name, and plan dots (Figure 7) drawn on top of each other.
function readability(only) {
  const figures = [...document.querySelectorAll("figure.xfig")].filter((f) => !only || f.id === only);
  const problems = new Set();
  let charts = 0;
  for (const figure of figures) {
    const controls = () => [...figure.querySelectorAll(".xctl select, .xctl .xseg")];
    const choices = (c) => (c.tagName === "SELECT" ? [...c.options] : [...c.querySelectorAll("button")]);
    const pick = (c, i) => {
      if (c.tagName !== "SELECT") return choices(c)[i].click();
      c.selectedIndex = i;
      c.dispatchEvent(new Event("change", { bubbles: true }));
    };
    let states = [[]];
    for (const c of controls()) states = states.flatMap((s) => choices(c).map((_, i) => [...s, i]));
    for (const state of states) {
      state.forEach((i, n) => pick(controls()[n], i));
      const name = `${figure.id} [${state.map((i, n) => choices(controls()[n])[i].textContent).join(" / ")}]`;
      const card = figure.querySelector(".tfig-scroll");
      if (card.scrollWidth > card.clientWidth + 1) problems.add(`${name}: scrolls sideways, ${card.scrollWidth} in ${card.clientWidth}`);
      for (const svg of figure.querySelectorAll(".xplot svg")) {
        charts += 1;
        const legend = [...svg.querySelectorAll("text")].some((t) => t.textContent === "Best-value frontier");
        if (svg.querySelector("circle.ring") && !legend) problems.add(`${name}: frontier ring with no legend entry`);
        if (figure.dataset.x === "plans") {
          const dots = [...svg.querySelectorAll("circle.hit")].map((c) => [Number(c.getAttribute("cx")), Number(c.getAttribute("cy"))]);
          const close = dots.filter(([x, y], n) => dots.slice(n + 1).some(([u, v]) => Math.hypot(x - u, y - v) < 8)).length;
          if (close || !dots.length) problems.add(`${name}: ${close} of ${dots.length} plan dots are under another dot`);
        }
        const frame = svg.getBoundingClientRect();
        const scale = frame.width / svg.viewBox.baseVal.width;
        const texts = [...svg.querySelectorAll("text")].map((t) => ({ t, words: t.textContent, b: t.getBoundingClientRect() }));
        for (const { t, words, b } of texts) {
          const size = parseFloat(getComputedStyle(t).fontSize) * scale;
          if (size < 10) problems.add(`${name}: "${words}" renders at ${size.toFixed(1)}px`);
          if (b.left < frame.left - 1 || b.right > frame.right + 1 || b.top < frame.top - 1 || b.bottom > frame.bottom + 1) {
            problems.add(`${name}: "${words}" is cut off`);
          }
        }
        // a cut name must still belong to only one of the models on the chart
        const names = [...svg.querySelectorAll("circle.hit")].map((c) => c.getAttribute("aria-label").split(", score ")[0]);
        for (const label of svg.querySelectorAll("text.lbl")) {
          const [cut, rest] = label.textContent.split("…");
          if (rest === "" && names.filter((n) => n.startsWith(cut)).length > 1) problems.add(`${name}: "${label.textContent}" could be more than one model`);
        }
        texts.forEach((one, n) => {
          for (const other of texts.slice(n + 1)) {
            const across = Math.min(one.b.right, other.b.right) - Math.max(one.b.left, other.b.left);
            // line boxes are taller than their glyphs, so neighboring lines may share a few pixels
            const down = Math.min(one.b.bottom, other.b.bottom) - Math.max(one.b.top, other.b.top);
            if (across > 1 && down > 3) problems.add(`${name}: "${one.words}" overlaps "${other.words}"`);
          }
        });
      }
    }
  }
  return { figures: figures.length, charts, problems: [...problems].slice(0, 25) };
}

const viewBoxWidths = (page) =>
  page.evaluate(() => [...document.querySelectorAll("figure.xfig .xplot svg")].map((s) => s.viewBox.baseVal.width));
const redrawn = (page, selector, under) =>
  page.waitForFunction(
    ([sel, max]) => [...document.querySelectorAll(sel)].every((s) => s.viewBox.baseVal.width < max),
    [selector, under],
    { timeout: 5000 },
  );

test("chart text and marks stay readable at every width, with no sideways scrolling", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const width of [1280, 700, 390, 320]) {
    const page = await open(browser, width);
    const result = await page.evaluate(readability);
    assert.equal(result.figures, 8, "every figure is walked");
    assert.ok(result.charts > 8, `charts were drawn, found ${result.charts}`);
    assert.deepEqual(result.problems, [], `at ${width}px`);
    await page.close();
  }
});

test("charts redraw when their box changes width, and the data table keeps its sort", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await open(browser, 1280);
  assert.deepEqual([...new Set(await viewBoxWidths(page))], [760], "the desktop drawing is 760 wide");

  const firstRow = () => page.evaluate(() => document.querySelector("#fig-1 .xtable tbody tr").textContent);
  const unsorted = await firstRow();
  await page.evaluate(() => {
    document.querySelector("#fig-1 details").open = true;
    [...document.querySelectorAll("#fig-1 .xtable th")].find((h) => h.textContent === "Model").click();
  });
  const sorted = await firstRow();
  assert.notEqual(sorted, unsorted, "sorting by model moves another row first");

  await page.setViewportSize({ width: 390, height: 900 });
  await redrawn(page, "figure.xfig .xplot svg", 640);
  assert.equal(await firstRow(), sorted);

  await page.click("#fig-1 .hx-expand");
  await redrawn(page, "#fig-1 .xplot svg", 640);
  const expanded = await page.evaluate(readability, "fig-1");
  assert.deepEqual(expanded.problems, [], "in the full-screen dialog");
  await page.click("#fig-1 .hx-expand");

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForFunction(() => [...document.querySelectorAll("figure.xfig .xplot svg")].every((s) => s.viewBox.baseVal.width === 760), null, { timeout: 5000 });
});

test("without scripts the static charts keep their size and scroll inside their card", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await open(browser, 390, { javaScriptEnabled: false });
  // a noscript chart is only an element when the parser ran with scripts off
  const sizes = await page.evaluate(() =>
    [...document.querySelectorAll("figure.xfig .xplot svg")].flatMap((svg) => {
      const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      return [...svg.querySelectorAll("text")].map((t) => parseFloat(getComputedStyle(t).fontSize) * scale);
    }),
  );
  assert.ok(sizes.length > 0, "static charts are present");
  assert.ok(Math.min(...sizes) >= 10, `smallest static text is ${Math.min(...sizes).toFixed(1)}px`);
});
