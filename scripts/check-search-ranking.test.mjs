/**
 * Pins how the header search ranks posts: whole-word matches first, substring
 * matches last, the index order (newest first) kept inside a tier, and the
 * total reported so the list can say how many matches were left out.
 *
 *   npx tsx scripts/check-search-ranking.test.mjs
 */
import assert from "node:assert/strict";
import test from "node:test";
import { MAX_RESULTS, filterPosts } from "../src/lib/search-rank.ts";

// Records in the order getPostSearchIndex returns them: newest first.
function post(slug, title, extra = {}) {
  return {
    slug,
    title,
    excerpt: "",
    category: "Economics",
    themeId: "",
    tags: [],
    ...extra,
  };
}

const slugs = (rows) => rows.map((row) => row.slug);

test("a token matches only at the start of a word, not inside one", () => {
  const posts = [
    post("rail", "Rail capacity and freight"),
    post("chip", "AI chip supply"),
  ];
  const { results, total } = filterPosts(posts, "ai");
  assert.equal(total, 2, "substring-only matches still count and stay in the list");
  assert.deepEqual(slugs(results), ["chip", "rail"]);
});

test("a title word match outranks a word match found only in the body", () => {
  const posts = [
    post("body", "Grid notes", { excerpt: "Why power prices move." }),
    post("title", "Power prices, explained"),
  ];
  assert.deepEqual(slugs(filterPosts(posts, "power").results), ["title", "body"]);
});

test("equal ranks keep newest-first index order, not alphabetical order", () => {
  const posts = [
    post("newer", "Zeta shipping rates"),
    post("older", "Alpha shipping rates"),
  ];
  assert.deepEqual(slugs(filterPosts(posts, "shipping").results), ["newer", "older"]);
});

test("the result list is capped and the total is reported", () => {
  const posts = Array.from({ length: 11 }, (_, index) =>
    post(`p${index}`, `Copper outlook ${index}`),
  );
  const { results, total } = filterPosts(posts, "copper");
  assert.equal(results.length, MAX_RESULTS);
  assert.equal(total, 11);
  assert.equal(results[0].slug, "p0", "the first (newest) match leads");
});

test("exactly MAX_RESULTS matches report a total equal to the list length", () => {
  const posts = Array.from({ length: MAX_RESULTS }, (_, index) =>
    post(`q${index}`, `Lithium price ${index}`),
  );
  const { results, total } = filterPosts(posts, "lithium");
  assert.equal(results.length, MAX_RESULTS);
  assert.equal(total, MAX_RESULTS);
});

test("accents and case are ignored when matching word starts", () => {
  const posts = [post("cafe", "Éclair prices and Café loans")];
  assert.deepEqual(slugs(filterPosts(posts, "eclair").results), ["cafe"]);
  assert.deepEqual(slugs(filterPosts(posts, "CAFÉ").results), ["cafe"]);
});

test("regex characters in the query are matched literally", () => {
  const posts = [post("gdp", "GDP (real) growth")];
  assert.deepEqual(slugs(filterPosts(posts, "(real").results), ["gdp"]);
  assert.doesNotThrow(() => filterPosts(posts, "c++ [x]"));
});

test("an empty query returns nothing", () => {
  assert.deepEqual(filterPosts([post("a", "Anything")], "   "), { results: [], total: 0 });
});
