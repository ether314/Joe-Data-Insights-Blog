// Checks that a Sources entry renders as a card that links by host name, not by the raw URL.
// Run: npx tsx scripts/source-cards-render.test.ts
import assert from "node:assert/strict";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { renderPostContent } from "../src/lib/markdown";

const url = "https://www.oecd.org/content/dam/oecd/en/publications/reports/social-housing.pdf";
const html = renderToStaticMarkup(
  createElement(Fragment, null, renderPostContent(`Sources\n[OECD]: Social housing review ${url}`)),
);

assert.ok(html.includes('<span class="source-tag">OECD</span>'), html);
assert.ok(html.includes('<span class="source-desc">Social housing review</span>'), html);
assert.ok(html.includes(`href="${url}" title="${url}"`), html);
assert.ok(html.includes(">oecd.org · PDF</a>"), html);
assert.ok(!html.includes(`>${url}<`), html);

// A second URL stays in the description and is auto-linked there by the same trimming rule.
const second = renderToStaticMarkup(
  createElement(
    Fragment,
    null,
    renderPostContent(`Sources\n[Wiki]: ${url} and (also https://a.org/b) or https://a.org/c_(d).`),
  ),
);
assert.ok(second.includes('href="https://a.org/b"'), second);
assert.ok(second.includes('href="https://a.org/c_(d)"'), second);

console.log("source cards: ok");
