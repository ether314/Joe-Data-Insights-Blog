/**
 * Pins what the header search needs to draw a thumbnail for every result: each
 * record in the search index carries the post's hero image.
 *
 * A .ts file because src/lib/posts only loads under tsx (extensionless and "@/"
 * imports), so it must stay out of the plain `node --test` glob in ci.yml.
 *
 *   npx tsx scripts/check-search-thumbs.test.ts
 */
import assert from "node:assert/strict";
import test from "node:test";
import { getPostSearchIndex } from "../src/lib/posts";

test("the search index has records", async () => {
  const records = await getPostSearchIndex();
  assert.ok(records.length > 0);
});

test("every search record names a hero image under /images/", async () => {
  for (const record of await getPostSearchIndex()) {
    assert.equal(typeof record.imageUrl, "string", `${record.slug} has no imageUrl`);
    assert.match(record.imageUrl, /^\/images\/.+\.(?:png|jpe?g)$/i, record.slug);
  }
});
