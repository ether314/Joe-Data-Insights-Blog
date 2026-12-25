// Checks on the home hero's story map. Run: node --test scripts/story-map.test.mjs
// The built page is checked by scripts/check-home-hero.mjs.
import assert from "node:assert/strict";
import test from "node:test";
import { buildStoryMap, clickAction, isRepeatTap, keyTarget, nearestPoint } from "../src/lib/story-map.mjs";

/** Newest first: 35 stories on one desk, 3 and 1 on two others. */
const stories = [
  ...Array.from({ length: 35 }, (_, i) => ({ slug: `g${i}`, category: "Global Systems" })),
  ...Array.from({ length: 3 }, (_, i) => ({ slug: `c${i}`, category: "Capital Markets" })),
  { slug: "e0", category: "Energy" },
];

test("every story is one dot, clustered by desk with the largest desk first", () => {
  const { clusters } = buildStoryMap(stories);
  assert.deepEqual(
    clusters.map((c) => [c.category, c.points.length]),
    [["Global Systems", 35], ["Capital Markets", 3], ["Energy", 1]],
  );
  assert.deepEqual(
    clusters.flatMap((c) => c.points.map((p) => p.story.slug)).sort(),
    stories.map((s) => s.slug).sort(),
  );
});

test("dots stay inside the cluster, do not overlap, and put the newest at the center", () => {
  const { clusters, dotRadius } = buildStoryMap(stories);
  for (const { points } of clusters) {
    const distances = points.map((p) => Math.hypot(p.x, p.y));
    assert.ok(Math.max(...distances) + dotRadius <= 50);
    assert.equal(distances[0], Math.min(...distances));
    for (const [i, a] of points.entries()) {
      for (const b of points.slice(i + 1)) {
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 2 * dotRadius, "two dots overlap");
      }
      assert.ok(a.opacity >= 0.65 && a.opacity <= 1);
    }
  }
});

test("an empty library draws nothing", () => {
  assert.deepEqual(buildStoryMap([]).clusters, []);
});

test("a near miss picks the closest dot within reach", () => {
  const points = [{ x: 0, y: 0 }, { x: 20, y: 0 }];
  assert.equal(nearestPoint(points, 13, 0, 22), 1);
  assert.equal(nearestPoint(points, 60, 0, 22), -1);
  assert.equal(nearestPoint([], 0, 0, 22), -1);
});

test("a finger selects first and opens on the second tap; mouse and keyboard open at once", () => {
  assert.equal(clickAction("touch", "/blog/a", ""), "select");
  assert.equal(clickAction("touch", "/blog/a", "/blog/b"), "select");
  assert.equal(clickAction("touch", "/blog/a", "/blog/a"), "open");
  assert.equal(clickAction("mouse", "/blog/a", ""), "open");
  assert.equal(clickAction("", "/blog/a", ""), "open");
});

test("a second tap a few pixels off still counts as the same spot", () => {
  const armed = { x: 100, y: 100 };
  assert.equal(isRepeatTap("touch", 105, 103, armed), true);
  assert.equal(isRepeatTap("pen", 100, 112, armed), true);
  assert.equal(isRepeatTap("touch", 113, 100, armed), false);
  assert.equal(isRepeatTap("mouse", 100, 100, armed), false);
  assert.equal(isRepeatTap("touch", 100, 100, null), false);
});

test("arrow, Home and End keys walk the dots and wrap", () => {
  assert.equal(keyTarget("ArrowRight", 0, 3), 1);
  assert.equal(keyTarget("ArrowDown", 2, 3), 0);
  assert.equal(keyTarget("ArrowLeft", 0, 3), 2);
  assert.equal(keyTarget("End", 0, 3), 2);
  assert.equal(keyTarget("Home", 2, 3), 0);
  assert.equal(keyTarget("Enter", 0, 3), null);
});
