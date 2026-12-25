/**
 * Pins what the header search needs to draw a thumbnail for every result: each
 * record in the search index carries the post's hero image and its alt text.
 *
 *   npx tsx scripts/check-search-thumbs.test.mjs
 */
import assert from "node:assert/strict";
import test from "node:test";
import { getPostSearchIndex } from "../src/lib/posts";

const records = await getPostSearchIndex();

test("the search index has records", () => {
  assert.ok(records.length > 0);
});

test("every search record names a hero image under /images/", () => {
  for (const record of records) {
    assert.equal(typeof record.imageUrl, "string", `${record.slug} has no imageUrl`);
    assert.match(record.imageUrl, /^\/images\/.+\.(?:png|jpe?g)$/i, record.slug);
  }
});

test("every search record has non-empty alt text for its image", () => {
  for (const record of records) {
    assert.equal(typeof record.imageAlt, "string", `${record.slug} has no imageAlt`);
    assert.ok(record.imageAlt.trim().length > 0, `${record.slug} has empty imageAlt`);
  }
});
