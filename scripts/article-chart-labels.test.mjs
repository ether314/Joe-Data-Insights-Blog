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

async function open(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.route("**/*", (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === "/") return route.fulfill({ contentType: "text/html", body: html });
    const font = /^\/fonts\/[\w-]+\.woff2$/.test(pathname) && path.join(root, "public", pathname);
    if (font && fs.existsSync(font)) return route.fulfill({ contentType: "font/woff2", path: font });
    return route.fulfill({ status: 404, body: "" });
  });
  await page.goto(`${ORIGIN}/`);
  await page.evaluate(() => document.fonts.load('600 11px "Source Sans 3"'));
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
  const lines = [];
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
    // A label must not sit on an error bar (its line and caps) or on the dashed frontier line.
    const whiskers = [...svg.querySelectorAll("g.whisk line")].map((l) => ["x1", "y1", "x2", "y2"].map((a) => Number(l.getAttribute(a))));
    const frontier = svg.querySelector("polyline")?.getAttribute("points").trim().split(/\s+/).map((p) => p.split(",").map(Number)) || [];
    const fsegs = [];
    for (let i = 1; i < frontier.length; i++) fsegs.push([...frontier[i - 1], ...frontier[i]]);
    for (const label of svg.querySelectorAll("text.lbl")) {
      const b = label.getBBox();
      const crossed = (segments) => segments.some(([x1, y1, x2, y2]) => {
        const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1)));
        for (let k = 0; k <= n; k++) {
          const x = x1 + ((x2 - x1) * k) / n, y = y1 + ((y2 - y1) * k) / n;
          if (x >= b.x - 1 && x <= b.x + b.width + 1 && y >= b.y - 1 && y <= b.y + b.height + 1) return true;
        }
        return false;
      });
      if (crossed(whiskers)) lines.push(`${name}: label "${label.textContent}" sits on an error bar`);
      if (crossed(fsegs)) lines.push(`${name}: label "${label.textContent}" sits on the frontier line`);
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
  return { states: states.length, captions, problems, lines };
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

test("labels keep off error bars and the frontier line in Figures 1 to 3", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const width of [1280, 390]) {
    const page = await open(browser, width);
    for (const id of ["fig-1", "fig-2", "fig-3"]) {
      const result = await page.evaluate(audit, [id, LEADER_UNLABELED]);
      assert.ok(result.captions > 0, `${id} draws the interval caption`);
      assert.deepEqual(result.lines, [], `at ${width}px`);
    }
    await page.close();
  }
});
