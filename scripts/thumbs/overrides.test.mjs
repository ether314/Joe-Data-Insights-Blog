// node --test scripts/thumbs/overrides.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { applyToStaticArticle, applyToStaticCards, checkOverrides, readBatches } from "./overrides.mjs";

const good = (slug) => ({
  title: "A headline",
  imageUrl: `/images/thumbs/${slug}.jpg`,
  imageAlt: "Illustration: a picture",
});

/** A throwaway repo root with these batch files and thumbnails. */
function fixture(t, batches, images = [], imported = Object.keys(batches)) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "overrides-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, "src", "data", "clickbait");
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(path.join(root, "public", "images", "thumbs"), { recursive: true });
  for (const [file, batch] of Object.entries(batches)) {
    fs.writeFileSync(path.join(dir, file), JSON.stringify(batch));
  }
  fs.writeFileSync(path.join(dir, "index.ts"), imported.map((file) => `import x from "./${file}";`).join("\n"));
  for (const slug of images) fs.writeFileSync(path.join(root, "public", "images", "thumbs", `${slug}.jpg`), "x");
  return root;
}

test("a complete override for a published post passes", (t) => {
  const root = fixture(t, { "batch-01.json": { a: good("a") }, "batch-02.json": {} }, ["a"]);
  assert.deepEqual(checkOverrides(root, ["a"]), []);
});

test("a stock photo's alt text may start with Photo:, and other wording is reported", (t) => {
  const root = fixture(
    t,
    {
      "batch-01.json": { a: { ...good("a"), imageAlt: "Photo: stacked coins" } },
      "batch-02.json": { b: { ...good("b"), imageAlt: "Stacked coins" } },
    },
    ["a", "b"],
  );
  const problems = checkOverrides(root, ["a", "b"]);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /b: imageAlt must start with/);
});

test("unknown slug and missing image are reported", (t) => {
  const root = fixture(t, { "batch-01.json": { gone: good("gone") } });
  const problems = checkOverrides(root, ["a"]).join("\n");
  assert.match(problems, /gone: no published post has this slug/);
  assert.match(problems, /gone: missing image/);
});

test("duplicates, extra fields, blank fields and unimported files are reported", (t) => {
  const root = fixture(
    t,
    {
      "batch-01.json": { a: { ...good("a"), slug: "b" } },
      "batch-02.json": { a: { ...good("a"), title: " " } },
    },
    ["a"],
    ["batch-01.json"],
  );
  const problems = checkOverrides(root, ["a"]).join("\n");
  assert.match(problems, /"slug" cannot be overridden/);
  assert.match(problems, /also in batch-01\.json/);
  assert.match(problems, /needs title/);
  assert.match(problems, /batch-02\.json is not imported/);
});

test("a hand-built article takes the headline, preview image and alt text", () => {
  const html = [
    "<title>Old &amp; dull</title>",
    '<meta property="og:title" content="Old &amp; dull"/>',
    '<meta property="og:image" content="https://example.test/images/old-hero.jpg"/>',
    '<meta property="og:image:alt" content="old alt"/>',
    '<meta name="twitter:image:alt" content="older alt"/>',
    '<h1 class="x">Old &amp; dull</h1>',
  ].join("");
  const result = applyToStaticArticle(html, { ...good("a"), title: "New & loud" });
  assert.doesNotMatch(result, /dull|old-hero|old alt|older alt/);
  assert.match(result, /<h1 class="x">New &amp; loud<\/h1>/);
  assert.match(result, /content="https:\/\/example\.test\/images\/variants\/thumbs\/a-share\.jpg"/);
  assert.equal(result.match(/content="Illustration: a picture"/g).length, 2);
});

test("every hand-built article in public/blog/ can take an override", () => {
  const folder = new URL("../../public/blog/", import.meta.url);
  const files = fs.readdirSync(folder).filter((name) => name.endsWith(".html"));
  assert.ok(files.length);
  for (const file of files) {
    const html = fs.readFileSync(new URL(file, folder), "utf8");
    const oldTitle = /<meta property="og:title" content="([^"]*)"/.exec(html)[1];
    const result = applyToStaticArticle(html, { ...good("a"), title: "A new headline" });
    assert.ok(!result.includes(oldTitle), `${file} still shows its old headline`);
    assert.match(result, /<h1[^>]*>A new headline<\/h1>/);
    assert.match(result, /og:image" content="[^"]*\/images\/variants\/thumbs\/a-share\.jpg"/);
  }
});

test("JSON-LD takes the headline as a JSON string, not as HTML", () => {
  const ld = JSON.stringify({ "@type": "Article", headline: "Old" });
  const html = [
    '<meta property="og:title" content="Old"/>',
    '<meta property="og:image" content="https://example.test/images/old-hero.jpg"/>',
    `<script type="application/ld+json">${ld}</script>`,
  ].join("");
  const title = `Florida's "$&" boom </script> & bust`;
  const result = applyToStaticArticle(html, { ...good("a"), title });
  const json = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(result)[1];
  assert.equal(JSON.parse(json).headline, title);
  assert.match(result, /og:title" content="Florida&#x27;s &quot;\$&amp;&quot; boom/);
});

test("related-post cards take the other posts' headlines", () => {
  const card = (slug) => `<a class="c" href="/blog/${slug}"><span>Topic</span><h3 class="t">Old ${slug}</h3></a>`;
  const result = applyToStaticCards(card("a") + card("b"), [{ slug: "b", value: { ...good("b"), title: "B's new" } }]);
  assert.equal(result, card("a") + card("b").replace("Old b", "B&#x27;s new"));
});

// The post's table has 25% over 75% of income and another 8% at 50% to 75%, so "most" would be about 1 in 3.
test("the gig-income headline and alt text give the threshold their 25% belongs to", () => {
  const slug = "platform-earnings-swings-and-household-reliance-2026";
  const { value } = readBatches(new URL("../../", import.meta.url).pathname).find((entry) => entry.slug === slug);
  for (const text of [value.title, value.imageAlt]) {
    assert.match(text, /(over|more than) 75%/i);
    assert.doesNotMatch(text, /\bmost\b/i);
  }
});
