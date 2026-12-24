#!/usr/bin/env node
/** Print selected posts as JSON. Usage: npx tsx lanes/extract-posts.mjs <slug> [<slug> ...] */
import { samplePosts } from "../src/data/posts.ts";

const wanted = process.argv.slice(2);
const found = samplePosts.filter((post) => wanted.includes(post.slug));
const missing = wanted.filter((slug) => !found.some((post) => post.slug === slug));
if (missing.length) console.error(`not found: ${missing.join(", ")}`);
console.log(
  JSON.stringify(
    found.map(({ slug, title, excerpt, publishedAt, visualization, keyPoints, content }) => ({
      slug,
      title,
      excerpt,
      publishedAt,
      visualization,
      keyPoints,
      content,
    })),
    null,
    2,
  ),
);
