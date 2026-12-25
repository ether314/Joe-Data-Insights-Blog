/**
 * Checks on the sunspot story's data, numbers and wiring. No build needed:
 *
 *   node --experimental-strip-types --test scripts/stories/*.test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { STORY_POSTS } from "../../src/data/stories/index.ts";
import { CYCLE_STARTS, MONTHLY, RETRIEVED } from "../../src/data/stories/sunspots.data.ts";
import {
  averageBetween,
  dialXY,
  monthAt,
  monthsAhead,
  monthsBetween,
  recentPoints,
  sharedFrom,
  smoothedPath,
  smoothedPeak,
  splitCycles,
} from "../../src/data/stories/sunspots.stats.ts";

const rows = [
  ["2000-11", 1, null],
  ["2000-12", 2, 5],
  ["2001-01", 3, 4],
  ["2001-02", 9, 8],
  ["2001-03", 7, null],
];
const [first, second] = splitCycles(rows, [
  { number: 1, start: "2000-10" },
  { number: 2, start: "2001-01" },
]);

test("months are counted from each cycle's own start", () => {
  assert.equal(monthsBetween("1996-11", "1997-01"), 2);
  assert.equal(monthAt("1996-11", 2), "1997-01");
  assert.deepEqual(first.points.map((p) => p.t), [1, 2]);
  assert.deepEqual(second.points.map((p) => p.t), [0, 1, 2]);
  assert.equal(sharedFrom([first, second]), 1);
});

test("cycles are compared over the same months only", () => {
  assert.equal(averageBetween(second, 1, 2), 8);
  assert.equal(averageBetween(first, 1, 3), null, "a cycle that has not got that far has no average");
  assert.deepEqual(monthsAhead(second, first, 1), { ahead: 2, compared: 2 });
});

test("the peak uses the average, and the latest months without one are kept apart", () => {
  assert.equal(smoothedPeak(second).month, "2001-02");
  assert.deepEqual(recentPoints(second).map((p) => p.month), ["2001-03"]);
  const xy = (t, value) => [t, value];
  assert.equal(smoothedPath(second, xy), "M0.0 4.0L1.0 8.0");
  assert.equal(smoothedPath(second, xy, 0), "M0.0 4.0");
});

test("the dial runs clockwise from the top, farther out for more spots", () => {
  const dial = { cx: 0, cy: 0, inner: 10, outer: 110, months: 12, max: 100 };
  const near = ([x, y], [ex, ey]) => assert.ok(Math.hypot(x - ex, y - ey) < 1e-9, `${x},${y}`);
  near(dialXY(dial, 0, 0), [0, -10]);
  near(dialXY(dial, 3, 100), [110, 0]);
});

test("the data is an unbroken monthly series of NOAA's own count, without the current month", () => {
  // The international (SILSO) series in the same NOAA file starts in 1749; its license bars it here.
  assert.equal(MONTHLY[0][0], "1997-01");
  assert.ok(MONTHLY.length > 300);
  MONTHLY.forEach(([month, observed, smoothed], i) => {
    assert.equal(month, monthAt(MONTHLY[0][0], i), "no gaps");
    assert.ok(observed >= 0 && (smoothed === null || smoothed >= 0), month);
  });
  assert.ok(MONTHLY[MONTHLY.length - 1][0] < RETRIEVED.slice(0, 7));
  assert.deepEqual(CYCLE_STARTS.map((c) => c.number), [23, 24, 25]);
});

test("NOAA's average matches the 13-month formula applied to its monthly counts", () => {
  for (let i = 6; i < MONTHLY.length - 6; i++) {
    const [month, , given] = MONTHLY[i];
    const inner = MONTHLY.slice(i - 5, i + 6).reduce((sum, row) => sum + row[1], 0);
    const average = (inner + (MONTHLY[i - 6][1] + MONTHLY[i + 6][1]) / 2) / 12;
    if (given !== null) assert.ok(Math.abs(average - given) < 0.6, `${month}: ${average} against ${given}`);
  }
});

test("the sunspot post is registered, with its numbers, license note and hero", () => {
  const post = STORY_POSTS.find((p) => p.slug === "solar-cycles-since-1996");
  assert.ok(post, "the sunspot story is registered");
  const peaks = splitCycles(MONTHLY, CYCLE_STARTS).map((c) => smoothedPeak(c).smoothed);
  for (const peak of peaks) assert.ok(post.content.includes(peak.toFixed(1)), `peak ${peak}`);
  assert.ok(post.title.includes(`${Math.round(100 * (peaks[2] / peaks[1] - 1))}% Higher`));
  assert.match(post.content, /SILSO licenses it for non-commercial use only/);
  assert.ok(fs.existsSync(`public${post.imageUrl}`), post.imageUrl);
});
