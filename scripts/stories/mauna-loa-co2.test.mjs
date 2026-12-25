/**
 * Checks on the carbon dioxide story's data, numbers and wiring. No build needed:
 *
 *   node --experimental-strip-types --test scripts/stories/*.test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { STORY_POSTS } from "../../src/data/stories/index.ts";
import { MONTHS } from "../../src/data/stories/mauna-loa-co2.data.ts";
import {
  SPIRAL,
  passedPeak,
  seasonByDecade,
  spiralPath,
  spiralPoint,
  yearCycles,
} from "../../src/data/stories/mauna-loa-co2.stats.ts";

/** A year whose ppm runs level + 0..11 over a flat trend. */
const flatYear = (year, level) => Array.from({ length: 12 }, (_, i) => [year, i + 1, level + i, level]);

test("only full years get a peak, a low and a swing", () => {
  const cycles = yearCycles([...flatYear(2000, 300), [2001, 1, 400, 400]]);
  assert.equal(cycles.length, 1);
  assert.equal(cycles[0].peak[2], 311);
  assert.equal(cycles[0].low[2], 300);
  assert.equal(cycles[0].swing, 11);
});

test("the passed peak is the latest earlier year the reading is above", () => {
  const cycles = yearCycles([...flatYear(2000, 300), ...flatYear(2001, 320), ...flatYear(2002, 340)]);
  assert.equal(passedPeak(cycles, 2002, 340).year, 2001);
  assert.equal(passedPeak(cycles, 2002, 331).year, 2000, "a tie with a peak does not pass it");
  assert.equal(passedPeak(cycles, 2000, 500), null);
});

test("a decade's season is the average distance from the trend", () => {
  const [decade] = seasonByDecade([...flatYear(2000, 300), ...flatYear(2001, 320)]);
  assert.equal(decade.decade, 2000);
  assert.deepEqual(decade.values, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
});

test("the spiral puts January on top, months clockwise, higher readings farther out", () => {
  const top = spiralPoint(1, SPIRAL.edge);
  assert.ok(Math.abs(top.x) < 1e-9 && Math.abs(top.y + 1) < 1e-9);
  const right = spiralPoint(4, SPIRAL.edge);
  assert.ok(Math.abs(right.x - 1) < 1e-9 && Math.abs(right.y) < 1e-9);
  assert.equal(spiralPoint(1, SPIRAL.center).y, -0);
  assert.equal(spiralPath(flatYear(2000, 300), 0, 0, 100).split("L").length, 1);
  assert.equal(spiralPath(flatYear(2000, 300), 0, 2, 100).split("L").length, 7);
});

test("the record has every month in order and stays inside the spiral", () => {
  assert.ok(MONTHS.length > 800);
  MONTHS.forEach(([year, month, ppm, trend], i) => {
    assert.ok(ppm > SPIRAL.center && ppm < SPIRAL.edge && trend > SPIRAL.center, `${year}-${month}`);
    const before = MONTHS[i - 1];
    assert.ok(!before || year * 12 + month === before[0] * 12 + before[1] + 1, `gap before ${year}-${month}`);
  });
});

test("the story is registered with its image and its headline figures", () => {
  const post = STORY_POSTS.find((p) => p.slug === "mauna-loa-co2-spiral");
  assert.ok(post, "the carbon dioxide story is registered");
  assert.ok(fs.existsSync(`public${post.imageUrl}`), post.imageUrl);
  assert.ok(post.title.length <= 70);
  const cycles = yearCycles(MONTHS);
  const last = cycles.at(-1);
  const old = passedPeak(cycles, last.year, last.low[2]);
  assert.ok(post.title.includes(`${last.year}'s Low`) && post.title.includes(`${old.year} Peak`));
  assert.ok(post.content.includes(last.low[2].toFixed(2)) && post.imageAlt.includes(last.low[2].toFixed(2)));
});

test("the dashboard opts out of the dark theme's chart color remap", () => {
  const source = fs.readFileSync("src/components/visualizations/stories/MaunaLoaCo2Dashboard.tsx", "utf8");
  // Without it, the theme redraws the white dashed ring and current-year line in a near-black surface color.
  assert.match(source, /<section data-chart-raw /);
});

test("the pressed view button keeps a white face under the site's dark theme", () => {
  const source = fs.readFileSync("src/components/visualizations/stories/MaunaLoaCo2Dashboard.tsx", "utf8");
  // The dark theme remaps the solid named white background; its dark label would then sit on a dark face.
  assert.doesNotMatch(source, /(?<![\w/-])bg-white(?![\w/-])/);
});
