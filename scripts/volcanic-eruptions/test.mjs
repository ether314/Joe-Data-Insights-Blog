/**
 * Checks on the volcanic eruptions story: the fetch rules, the figures the charts and the post
 * derive, and its registration.
 *
 * Usage: node --experimental-strip-types --test scripts/volcanic-eruptions/test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { ERAS, GIANT, centuryCounts, deadliest, inEra, pointRadius, summary } from "../../src/data/stories/volcanic-eruptions.ts";
import { buildData, serialize } from "./fetch.mjs";

const read = (file) => fs.readFileSync(file, "utf8");
const data = JSON.parse(read("src/data/stories/volcanic-eruptions.data.json"));

const record = (id, year, extra = {}) => ({
  id,
  year,
  name: `V${id}`,
  latitude: 1,
  longitude: 2,
  eruption: true,
  ...extra,
});

test("only eruptions are kept, and a missing value stays null", () => {
  const built = buildData(
    [record(2, 1900, { deathsTotal: 5, tsunamiEventId: 9 }), record(1, -100), record(3, 1950, { eruption: false })],
    "2026-01-01",
  );
  assert.equal(built.excluded, 1);
  assert.deepEqual(built.eruptions.map((e) => e.id), [1, 2]);
  assert.equal(built.eruptions[0].vei, null);
  assert.equal(built.eruptions[0].deaths, null);
  assert.deepEqual([built.eruptions[1].deaths, built.eruptions[1].tsunami, built.eruptions[1].quake], [5, true, false]);
  assert.deepEqual(JSON.parse(serialize(built)), built);
});

test("a record without a place, or a repeated id, is refused", () => {
  assert.throws(() => buildData([record(1, 1900, { latitude: undefined })], "x"), /lacks/);
  assert.throws(() => buildData([record(1, 1900), record(1, 1901)], "x"), /duplicate/);
});

test("centuries turn over after the 00 year, and BCE years share one row", () => {
  const rows = centuryCounts(
    buildData([record(1, -4360), record(2, -5), record(3, 100), record(4, 101), record(5, 2001, { vei: 6 })], "x")
      .eruptions,
  );
  assert.equal(rows.length, 22);
  assert.deepEqual([rows[0].total, rows[1].total, rows[2].total, rows[21].total, rows[21].giant], [2, 1, 1, 1, 1]);
});

test("every era after the first splits the data with nothing lost or counted twice", () => {
  const parts = ERAS.slice(1).map((era) => inEra(data.eruptions, era).length);
  assert.equal(parts.reduce((sum, n) => sum + n, 0), data.eruptions.length);
  const rows = centuryCounts(data.eruptions);
  for (const era of ERAS) {
    const lit = rows.filter((row) => row.from >= era.from && row.to <= era.to);
    assert.equal(lit.reduce((sum, row) => sum + row.total, 0), inEra(data.eruptions, era).length, era.key);
  }
});

test("an eruption with no recorded deaths is not ranked", () => {
  const ranked = deadliest(
    buildData([record(1, 1800), record(2, 1900, { deathsTotal: 3 }), record(3, 1700, { deathsTotal: 7 })], "x").eruptions,
    10,
  );
  assert.deepEqual(ranked.map((e) => e.id), [3, 2]);
});

test("the post's claims hold in the committed data", () => {
  const facts = summary(data);
  assert.equal(facts.topTen.length, 10);
  // "Only N of the 10" and "the rest rate lower, or carry no rating".
  // The hero picture has this number drawn into it: if it changes, recompose the picture too.
  assert.equal(facts.topTenGiants, 4);
  assert.equal(facts.topTen.filter((e) => e.vei === null || e.vei < GIANT).length, 10 - facts.topTenGiants);
  // The last of the ten is not tied with the first one left out.
  assert.ok(facts.topTen[9].deaths > deadliest(data.eruptions, 11)[10].deaths);
  // "Old eruptions are thin on the record."
  assert.ok(facts.firstMillennium < facts.nineteenth && facts.nineteenth < facts.twentieth);
  const ruiz = data.eruptions.find((e) => e.year === 1985 && e.name.startsWith("Ruiz"));
  assert.ok(ruiz.vei < GIANT && facts.topTen.some((e) => e.id === ruiz.id));
});

test("the legend draws its points at the map's size", () => {
  // Phone, the reference width and a wide desktop: scaled, with a floor and a ceiling.
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);
  close(pointRadius(6, 390), pointRadius(6, 900) * (390 / 900));
  close(pointRadius(6, 300), pointRadius(6, 900) * 0.42);
  close(pointRadius(6, 2000), pointRadius(6, 900) * 1.3);
  close(pointRadius(null, 390), pointRadius(1, 390));
  const dashboard = read("src/components/visualizations/stories/VolcanicEruptionsDashboard.tsx");
  assert.match(dashboard, /r: pointRadius\(eruption\.vei, width\)/);
  assert.match(dashboard, /width: 2 \* pointRadius\(vei, width\)/);
  assert.match(dashboard, /width: 2 \* pointRadius\(null, width\)/);
});

test("the headline and the picture's text say what the toll counts", () => {
  const post = read("src/content/posts/volcanic-eruptions.ts");
  for (const field of ["title", "imageAlt"]) {
    assert.match(post.match(new RegExp(`^  ${field}: .*$`, "m"))[0], /quakes and tsunamis/i, field);
  }
});

test("the story is registered and has its picture", () => {
  const slug = "volcanic-eruptions";
  assert.match(read("src/content/posts/index.ts"), /p_volcanic_eruptions,/);
  assert.match(read("src/content/visualizations.tsx"), new RegExp(`"lane-${slug}"`));
  const marker = JSON.parse(read("src/content/smoke-markers.json")).find((m) => m.slug === slug);
  assert.ok(read("src/components/visualizations/stories/VolcanicEruptionsDashboard.tsx").includes(marker.marker));
  assert.match(read(`src/content/posts/${slug}.ts`), /imageAlt: `Photo:/);
  assert.ok(fs.existsSync("public/images/volcanic-eruptions-hero.jpg"));
});
