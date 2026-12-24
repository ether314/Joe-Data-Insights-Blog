/**
 * Checks on the earthquake story's data, numbers and wiring. No build needed:
 *
 *   node --experimental-strip-types --test scripts/stories/*.test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { STORY_POSTS } from "../../src/data/stories/index.ts";
import { QUAKES } from "../../src/data/stories/great-earthquakes.data.ts";
import { MAP } from "../../src/data/stories/world-land.data.ts";
import {
  decadeCounts,
  energyShare,
  largest,
  longDate,
  quakesInView,
} from "../../src/data/stories/great-earthquakes.stats.ts";

const quake = (date, magnitude) => [date, 0, 0, 10, magnitude, "Test"];

test("decades split major from great quakes", () => {
  const list = [quake("1900-01-01", 7), quake("1909-12-31", 8), quake("1910-01-01", 7.9)];
  assert.deepEqual(decadeCounts(list), [
    { decade: 1900, major: 1, great: 1, total: 2 },
    { decade: 1910, major: 1, great: 0, total: 1 },
  ]);
});

test("energy grows about 32 times per whole magnitude", () => {
  const list = [quake("1900-01-01", 7), quake("1901-01-01", 8)];
  assert.ok(Math.abs(energyShare(list, 1) - 10 ** 1.5 / (1 + 10 ** 1.5)) < 1e-9);
});

test("the largest come first, ties in date order", () => {
  const list = [quake("1990-01-01", 7.1), quake("1980-01-01", 9), quake("1970-01-01", 9)];
  assert.deepEqual(largest(list, 2).map((q) => q[0]), ["1970-01-01", "1980-01-01"]);
});

test("the scrubber shows one year or everything up to it", () => {
  const list = [quake("1900-01-01", 7), quake("1901-01-01", 7), quake("1902-01-01", 7)];
  assert.equal(quakesInView(list, 1901, false).length, 2);
  assert.equal(quakesInView(list, 1901, true).length, 1);
  assert.equal(longDate("1960-05-22"), "May 22, 1960");
});

test("the catalog is in date order, magnitude 7 and up, and on the map", () => {
  assert.ok(QUAKES.length > 1000);
  QUAKES.forEach((q, i) => {
    assert.ok(q[4] >= 7, `magnitude of ${q}`);
    assert.ok(q[1] < MAP.north && q[1] > MAP.south, `latitude of ${q}`);
    assert.ok(i === 0 || QUAKES[i - 1][0] <= q[0], `date order at ${q}`);
  });
});

test("each story post has its hero image and article numbers", () => {
  const post = STORY_POSTS.find((p) => p.slug === "major-earthquakes-since-1900");
  assert.ok(post, "the earthquake story is registered");
  assert.ok(post.content.includes(QUAKES.length.toLocaleString("en-US")));
  for (const { imageUrl } of STORY_POSTS) assert.ok(fs.existsSync(`public${imageUrl}`), imageUrl);
});
