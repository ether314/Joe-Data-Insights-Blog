// Checks the helpers behind the article page. Run: node --test scripts/article-reading.test.mjs
// The rendered page is checked by scripts/check-article-reading.mjs after a build.
import assert from "node:assert/strict";
import test from "node:test";
import {
  activeHeadingIndex,
  cellAlign,
  headingId,
  isPullNumber,
  plainText,
  readingProgress,
} from "../src/lib/article.ts";

test("heading text loses its Markdown", () => {
  assert.equal(plainText("The **last** [ten](https://x.test) `fiscal_years`"), "The last ten fiscal_years");
  assert.equal(plainText("An _odd_ snake_case_name"), "An odd snake_case_name");
});

test("heading ids are readable, unique and never the page's #main", () => {
  const taken = new Set();
  assert.equal(headingId("A record, then a sharp fall", taken), "a-record-then-a-sharp-fall");
  assert.equal(headingId("HUD's count", taken), "huds-count");
  assert.equal(headingId("HUD’s count", taken), "huds-count-2");
  assert.equal(headingId("Main", taken), "main-2");
  assert.equal(headingId("—", taken), "section");
});

test("only a bold figure is a pull number", () => {
  for (const figure of ["$3.92 trillion", "$325.0 billion", "26%", "125,683", "−4.5 percent", "88"]) {
    assert.ok(isPullNumber(figure), figure);
  }
  for (const text of ["Israel", "2026", "2025 figures are USGS estimates.", "Corrected December 23, 2026:"]) {
    assert.ok(!isPullNumber(text), text);
  }
});

test("table columns follow the separator row", () => {
  assert.equal(cellAlign("---:"), "right");
  assert.equal(cellAlign("--:"), "right");
  assert.equal(cellAlign(":---:"), "center");
  assert.equal(cellAlign(":---"), undefined);
  assert.equal(cellAlign("---"), undefined);
});

test("reading progress runs from 0 at the top to 1 at the end of the story", () => {
  assert.equal(readingProgress(64, 3000, 1000), 0);
  assert.equal(readingProgress(-1000, 3000, 1000), 0.5);
  assert.equal(readingProgress(-5000, 3000, 1000), 1);
  assert.equal(readingProgress(64, 500, 1000), 0);
});

test("the current section is the last heading above the reading line", () => {
  assert.equal(activeHeadingIndex([400, 900], 120), -1);
  assert.equal(activeHeadingIndex([-300, 80, 700], 120), 1);
  assert.equal(activeHeadingIndex([-900, -300], 120), 1);
});
