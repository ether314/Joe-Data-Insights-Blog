/**
 * Checks on the fireball story's data, numbers and wiring. No build needed:
 *
 *   node --experimental-strip-types --test scripts/stories/*.test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { STORY_POSTS } from "../../src/data/stories/index.ts";
import { FIREBALLS } from "../../src/data/stories/fireballs.data.ts";
import {
  coordinates,
  energyShare,
  fireballsInView,
  formatTotalKt,
  largest,
  mapPoint,
  median,
  pointRadius,
  repeats,
  yearCounts,
} from "../../src/data/stories/fireballs.stats.ts";

const fireball = (time, energy, lat = 10, lon = 20) => [time, lat, lon, energy, null, null];

test("every year gets a bar, empty ones too", () => {
  const list = [fireball("1988-04-15 03:03", 1), fireball("1990-10-01 03:51", 1), fireball("1990-11-01 03:51", 1)];
  assert.deepEqual(yearCounts(list), [
    { year: 1988, count: 1 },
    { year: 1989, count: 0 },
    { year: 1990, count: 2 },
  ]);
});

test("the biggest come first and their share is of energy", () => {
  const list = [fireball("1990-01-01 00:00", 1), fireball("1991-01-01 00:00", 3)];
  assert.equal(largest(list, 1)[0][3], 3);
  assert.equal(energyShare(list, 1), 0.75);
});

test("a small total keeps its decimals", () => {
  assert.equal(formatTotalKt(0.13 + 0.092), "0.22");
  assert.equal(formatTotalKt(0), "0");
  assert.equal(formatTotalKt(1234.6), "1,235");
});

test("the scrubber shows one year or everything up to it", () => {
  const list = [fireball("2000-01-01 00:00", 1), fireball("2001-01-01 00:00", 1), fireball("2002-01-01 00:00", 1)];
  assert.equal(fireballsInView(list, 2001, false).length, 2);
  assert.equal(fireballsInView(list, 2001, true).length, 1);
});

test("medians, repeats, coordinates and map places", () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(repeats([fireball("2002-06-02 04:28", 8.8), fireball("2002-06-06 04:28", 8.8), fireball("2002-06-06 04:29", 8.8)]), 1);
  assert.equal(coordinates(fireball("2000-01-01 00:00", 1, -4.2, -174.5)), "4.2°S, 174.5°W");
  assert.equal(coordinates(fireball("2000-01-01 00:00", 1, null, null)), "not reported");
  assert.deepEqual(mapPoint(90, -30, -30), { x: 0, y: 0 });
  assert.deepEqual(mapPoint(-90, -31, -30), { x: 359, y: 180 });
  assert.ok(pointRadius(441) > pointRadius(49) && pointRadius(49) > pointRadius(0.1));
});

test("the list is in date order, with energy on every entry and places on the globe", () => {
  assert.ok(FIREBALLS.length > 1000);
  FIREBALLS.forEach((f, i) => {
    assert.ok(f[3] > 0, `energy of ${f}`);
    assert.equal(f[1] === null, f[2] === null, `half a location in ${f}`);
    assert.ok(f[1] === null || (Math.abs(f[1]) <= 90 && Math.abs(f[2]) <= 180), `place of ${f}`);
    assert.ok(i === 0 || FIREBALLS[i - 1][0] <= f[0], `date order at ${f}`);
  });
});

test("the fireball post and its thumbnail state the numbers in the data", () => {
  const post = STORY_POSTS.find((p) => p.slug === "fireball-map-us-government-sensors");
  assert.ok(post, "the fireball story is registered");
  const total = FIREBALLS.length.toLocaleString("en-US");
  const [biggest, second] = largest(FIREBALLS, 2);
  const times = `${Math.round(biggest[3] / second[3])}X`;
  assert.ok(post.title.startsWith(total) && post.content.includes(total));
  assert.ok(post.title.length <= 70, `headline of ${post.title.length} characters`);
  assert.ok(post.imageAlt.startsWith("Illustration:") && post.imageAlt.includes(times));
  assert.ok(fs.existsSync(`public${post.imageUrl}`), post.imageUrl);
  // The words are baked into the image: a data refresh has to redraw it.
  const [thumb] = JSON.parse(fs.readFileSync("scripts/stories/fireballs-thumb.json", "utf8"));
  assert.equal(thumb.name, post.slug);
  assert.equal(thumb.number, times);
  assert.ok(thumb.sub.includes(total), "the thumbnail's count");
});
