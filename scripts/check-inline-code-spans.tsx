// Checks that inline backtick code spans render as <code> with literal text.
// Run: npx tsx scripts/check-inline-code-spans.tsx
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { renderInlineMarkdown, renderListItemContent } from "../src/lib/markdown";

const exact: Array<[string, string]> = [
  ["Count `TERMCBCCALLNS` rows.", "Count <code>TERMCBCCALLNS</code> rows."],
  ["Flag `refugees_mandate_only` and `a_b_c` now", "Flag <code>refugees_mandate_only</code> and <code>a_b_c</code> now"],
  ["Use `**not bold**` here", "Use <code>**not bold**</code> here"],
  ["Use `*not em*` and `_not em_` here", "Use <code>*not em*</code> and <code>_not em_</code> here"],
  ["Use `[x](y)` here", "Use <code>[x](y)</code> here"],
  ["*emph* and `code`", "<em>emph</em> and <code>code</code>"],
  ["**Bold `c` bold**", "<strong>Bold <code>c</code> bold</strong>"],
  ["_it_ then `a_b` then _x_", "<em>it</em> then <code>a_b</code> then <em>x</em>"],
  ["unpaired ` tick and _x_", "unpaired ` tick and <em>x</em>"],
  ["a `b` and `unclosed", "a <code>b</code> and `unclosed"],
  ["plain text with no code", "plain text with no code"],
];

const contains: Array<[string, string]> = [
  // A code span inside a link label stays code, and a backtick inside a span does not close the link.
  ["[see `x_y`](https://example.com/a)", "<code>x_y</code>"],
  ["[see `x_y`](https://example.com/a)", 'href="https://example.com/a"'],
];

// List items split "title — detail" on a dash; a dash or star inside a code span must not split.
const listItems: Array<[string, string]> = [
  ["`a — b` is a demo — detail", '<span class="block text-slate-900"><code>a — b</code> is a demo</span>'],
  ["`a — b` only", "<code>a — b</code> only"],
  ["Use `*x` and title — detail", '<span class="block text-slate-900">Use <code>*x</code> and title</span>'],
];

let failures = 0;
for (const [input, fragment] of listItems) {
  const got = renderToStaticMarkup(<>{renderListItemContent(input)}</>);
  if (!got.includes(fragment)) {
    failures += 1;
    console.error(`FAIL list item\n  input:    ${input}\n  fragment: ${fragment}\n  got:      ${got}`);
  }
}
for (const [input, expected] of exact) {
  const got = renderToStaticMarkup(<>{renderInlineMarkdown(input)}</>);
  if (got !== expected) {
    failures += 1;
    console.error(`FAIL exact\n  input:    ${input}\n  expected: ${expected}\n  got:      ${got}`);
  }
}
for (const [input, fragment] of contains) {
  const got = renderToStaticMarkup(<>{renderInlineMarkdown(input)}</>);
  if (!got.includes(fragment)) {
    failures += 1;
    console.error(`FAIL contains\n  input:    ${input}\n  fragment: ${fragment}\n  got:      ${got}`);
  }
}

const total = exact.length + contains.length + listItems.length;
if (failures > 0) {
  console.error(`${failures} of ${total} inline code span checks failed`);
  process.exitCode = 1;
} else {
  console.log(`inline code span checks passed (${total})`);
}
