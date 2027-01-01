// A fullscreen post renders only its header, chart and trust footer: its written text is never printed.
// So a published post with a body must not use layout "fullscreen". The data is TypeScript that only loads
// under tsx, so this is a .ts file (outside the plain `node --test` glob): npx tsx scripts/fullscreen-content.test.ts
import assert from "node:assert/strict";
import test from "node:test";
import { samplePosts } from "../src/data/posts.ts";

const BILLION_SLUG = "us-billion-dollar-weather-disasters-2026";

test("no post with a text body uses the fullscreen layout", () => {
  const offenders = samplePosts
    .filter((post) => post.layout === "fullscreen" && (post.content ?? "").trim() !== "")
    .map((post) => post.slug);
  assert.deepEqual(
    offenders,
    [],
    `fullscreen layout hides post.content; switch these to the normal article layout: ${offenders.join(", ")}`,
  );
});

test("the billion-dollar disasters article uses the normal article layout with its text", () => {
  const post = samplePosts.find((item) => item.slug === BILLION_SLUG);
  assert.ok(post, `${BILLION_SLUG} is missing from samplePosts`);
  assert.notEqual(post.layout, "fullscreen");
  assert.ok((post.content ?? "").includes("Corrected December 23, 2026"), "the correction notice is missing from the body");
  assert.ok(post.visualization, "the chart is missing");
});
