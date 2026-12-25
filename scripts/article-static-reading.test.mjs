// Checks the reading layout of the hand-built article (public/blog/<slug>.html), which Next does not
// generate. Run: node --test scripts/article-static-reading.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "public", "blog", "ai-voice-video-music-price-vs-quality-2026.html");
const html = fs.readFileSync(file, "utf8");
const count = (needle) => html.split(needle).length - 1;

test("the figure leads the story and the analysis note moves below it", () => {
  const figure = html.indexOf('<figure class="tfig xfig" id="fig-1"');
  const story = html.indexOf('<h2 id="what-the-numbers-are">');
  const bottomLine = html.indexOf('<h2 id="bottom-line-for-desks">');
  const note = html.indexOf('<aside class="analysis-note');
  const sources = html.indexOf('<section class="sources-block">');
  assert.ok(figure > 0, "figure 1 exists");
  assert.ok(story > figure, "the first chart comes before the story");
  assert.ok(note > bottomLine && note < sources, "the analysis note sits after the story");
  assert.equal(count('<aside class="analysis-note'), 1);
});

test("the article keeps all eight figures", () => {
  assert.equal(count('<figure class="tfig xfig"'), 8);
});

test("a reading progress bar sits in the page body", () => {
  const bodyStart = html.indexOf("<body");
  const bar = html.indexOf('<div class="hx-progress"');
  assert.equal(count('class="hx-progress"'), 1);
  assert.ok(bar > bodyStart, "progress bar is inside the body");
});

test("the contents list links to every story heading, and each target exists once", () => {
  const navStart = html.indexOf('<nav class="hx-contents"');
  assert.ok(navStart > 0, "contents nav exists");
  const navEnd = html.indexOf("</nav>", navStart);
  const navBlock = html.slice(navStart, navEnd);
  const targets = [...navBlock.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(targets.length >= 6, `at least six contents links, found ${targets.length}`);
  for (const id of targets) {
    assert.equal(count(`id="${id}"`), 1, `#${id} is defined once`);
  }
  const storyHeadings = [...html.matchAll(/<h2 id="([^"]+)">/g)].map((m) => m[1]);
  assert.deepEqual(targets, storyHeadings.slice(0, targets.length));
});

test("every figure has an Expand button and a full-screen dialog script", () => {
  assert.equal(count('class="hx-expand"'), count('<figure class="tfig xfig"'));
  assert.ok(html.includes("showModal()"), "the script opens a modal dialog");
  assert.ok(html.includes("hx-slot"), "the script puts the figure back in place on close");
  assert.ok(html.includes(".hx-dialog::backdrop"), "the dialog has a backdrop style");
  assert.equal(count("dropTips()"), 2, "the script clears pinned tooltips before moving a figure in and out");
});

test("no id is used twice in the article", () => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  const dupes = ids.filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
  assert.deepEqual([...new Set(dupes)], []);
});
