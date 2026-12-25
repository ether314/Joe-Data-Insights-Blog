// Checks that the article contents menu is shown below 1280px and that the wide rail is untouched.
// Run: node --test scripts/article-contents-menu.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(new URL("../src/components/TableOfContents.tsx", import.meta.url), "utf8");

test("a phone menu is a native details element hidden from 1280px up", () => {
  assert.match(source, /<details[\s\S]*?className="[^"]*\bxl:hidden\b/);
  assert.match(source, /<summary[^>]*min-h-11/);
  assert.match(source, /In this story/);
});

test("choosing a section closes the phone menu", () => {
  assert.match(source, /const closeMenu = \(\) => \{[\s\S]*?menuRef\.current\.open = false/);
  assert.match(source, /onClick=\{closeMenu\}/);
});

test("the phone menu marks the current section and uses the category accent", () => {
  assert.match(source, /aria-current=\{i === active \? "location" : undefined\}/);
  assert.match(source, /aria-\[current\]:border-\[color:var\(--article-accent,var\(--accent\)\)\]/);
});

test("the wide rail keeps its class and is still rendered", () => {
  assert.match(source, /<div className="article-toc">/);
  assert.match(source, /aria-labelledby="article-toc-title"/);
});

test("phone menu links have a 44px tap target", () => {
  assert.match(source, /<a[\s\S]*?className="[^"]*\bmin-h-11\b/);
});
