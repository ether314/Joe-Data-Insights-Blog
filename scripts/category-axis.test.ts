/**
 * The phone-width label column of an expanded figure: the width is narrowed, and labels wrap
 * without losing any text. Run with: npx tsx scripts/category-axis.test.ts
 */
import assert from "node:assert/strict";
import {
  labelCharsPerLine,
  labelColumnPx,
  labelsFitRows,
  narrowCategoryAxisWidth,
  NARROW_CATEGORY_AXIS_PX,
  PHONE_MEDIA_QUERY,
  wrapCategoryLabel,
} from "../src/lib/category-axis";

const cases: Array<[string, () => void]> = [
  ["a wide label column is narrowed to the phone width", () => {
    assert.equal(narrowCategoryAxisWidth(120), NARROW_CATEGORY_AXIS_PX);
    assert.equal(narrowCategoryAxisWidth(130), 96);
  }],
  ["a narrow label column is left as it is", () => {
    assert.equal(narrowCategoryAxisWidth(32), 32);
    assert.equal(narrowCategoryAxisWidth(80), 80);
  }],
  ["the phone query names the 600 px breakpoint", () => {
    assert.equal(PHONE_MEDIA_QUERY, "(max-width: 600px)");
  }],
  ["chars per line follow the axis width and font size", () => {
    assert.equal(labelCharsPerLine(96, 11), 14);
    assert.equal(labelCharsPerLine(96, 12), 13);
    assert.equal(labelCharsPerLine(8, 11), 4, "never fewer than 4 characters");
  }],
  ["a label breaks between words and stays within the limit", () => {
    assert.deepEqual(wrapCategoryLabel("Defense and national security", 14), ["Defense and", "national", "security"]);
    for (const line of wrapCategoryLabel("Defense and national security", 14)) {
      assert.ok(line.length <= 14, line);
    }
  }],
  ["a label that fits stays on one line", () => {
    assert.deepEqual(wrapCategoryLabel("Wyoming", 14), ["Wyoming"]);
  }],
  ["a word longer than a line is broken with a hyphen, not dropped", () => {
    assert.deepEqual(wrapCategoryLabel("Supercalifragilistic", 8), ["Superca-", "lifragi-", "listic"]);
  }],
  ["a break never leaves a single letter on the next line", () => {
    assert.deepEqual(wrapCategoryLabel("Transportation", 13), ["Transportat-", "ion"]);
  }],
  ["a long word that measures within the column keeps its own line", () => {
    const fits = (word: string) => word.length <= 14;
    assert.deepEqual(wrapCategoryLabel("Transportation", 13, fits), ["Transportation"]);
    assert.deepEqual(wrapCategoryLabel("US Administration office", 13, fits), ["US", "Administration", "office"]);
  }],
  ["a long word breaks at its own hyphen or slash, adding none", () => {
    assert.deepEqual(wrapCategoryLabel("Self-employment", 13), ["Self-", "employment"]);
    assert.deepEqual(wrapCategoryLabel("Electrician/plumber", 13), ["Electrician/", "plumber"]);
  }],
  ["the text column is the axis less the tick gap", () => {
    assert.equal(labelColumnPx(96), 88);
  }],
  ["wrapped labels fit only rows tall enough for the tallest one", () => {
    assert.equal(labelsFitRows([1, 2, 1], 90, 14.4), true);
    assert.equal(labelsFitRows([1, 2, 1], 80, 14.4), false);
    assert.equal(labelsFitRows([1, 3], 80, 14.4), false);
  }],
  ["one-line labels pass however tight the rows are", () => {
    assert.equal(labelsFitRows(new Array(51).fill(1), 480, 14.4), true);
  }],
  ["no word is lost or reordered", () => {
    const text = "a b c d e";
    const lines = wrapCategoryLabel(text, 3);
    assert.deepEqual(lines, ["a b", "c d", "e"]);
    assert.deepEqual(lines.join(" ").split(" "), text.split(" "));
  }],
  ["an empty label gives one empty line", () => {
    assert.deepEqual(wrapCategoryLabel("", 10), [""]);
    assert.deepEqual(wrapCategoryLabel("   ", 10), [""]);
  }],
];

let failed = 0;
for (const [name, run] of cases) {
  try {
    run();
    console.log(`OK: ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL: ${name}\n${error instanceof Error ? error.message : String(error)}`);
  }
}
if (failed) {
  console.error(`${failed} of ${cases.length} checks failed`);
  process.exit(1);
}
console.log(`all ${cases.length} checks passed`);
