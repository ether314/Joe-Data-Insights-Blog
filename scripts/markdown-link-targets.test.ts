// Checks that * and ** inside a link target cannot open or close emphasis or bold around the link.
// Run: npx tsx scripts/markdown-link-targets.test.ts
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { renderInlineMarkdown, renderListItemContent } from "../src/lib/markdown";

const html = (node: ReturnType<typeof renderInlineMarkdown>) => renderToStaticMarkup(createElement("p", null, node));

// A star inside the URL used to close the emphasis early, so the link broke apart.
const emphasis = html(renderInlineMarkdown("*see [site](https://x.com/a*b) now*"));
assert.ok(emphasis.includes('<em>see <a href="https://x.com/a*b"'), emphasis);
assert.ok(emphasis.includes(">site</a> now</em>"), emphasis);

// The same for a double star in the URL and the bold markers around the link.
const bold = html(renderInlineMarkdown("**Read [docs](https://x.com/a**b) now**"));
assert.ok(bold.includes('<strong>Read <a href="https://x.com/a**b"'), bold);
assert.ok(bold.includes(">docs</a> now</strong>"), bold);

// A label keeps its own emphasis, and emphasis after the link still renders.
const wrapped = html(renderInlineMarkdown("[*b*](https://x.com/c) and *d*"));
assert.ok(wrapped.includes("<em>b</em></a> and <em>d</em>"), wrapped);

// A label's own emphasis inside outer emphasis: the outer star must not close on the label's star.
const outerAroundLabel = html(renderInlineMarkdown("*a [*b*](https://x.test/c) d*"));
assert.ok(outerAroundLabel.includes('<em>a <a href="https://x.test/c"'), outerAroundLabel);
assert.ok(outerAroundLabel.includes("><em>b</em></a> d</em>"), outerAroundLabel);

// An unmatched star inside the label is label text, not a closer for the outer emphasis.
const strayLabelStar = html(renderInlineMarkdown("*see [a*](https://x.test/c) b*"));
assert.ok(strayLabelStar.includes('<em>see <a href="https://x.test/c"'), strayLabelStar);
assert.ok(strayLabelStar.includes(">a*</a> b</em>"), strayLabelStar);

// The same for a double star inside the label of a bold link.
const boldLabelStars = html(renderInlineMarkdown("**a [b**](https://x.test/c) d**"));
assert.ok(boldLabelStars.includes('<strong>a <a href="https://x.test/c"'), boldLabelStars);
assert.ok(boldLabelStars.includes("</a> d</strong>"), boldLabelStars);

// A stray "](" with no opening label is prose: its emphasis still renders, as it does on base.
const stray = html(renderInlineMarkdown("Smith](2020 *Nature* study)"));
assert.ok(stray.includes("<em>Nature</em>"), stray);
assert.ok(!stray.includes("*"), stray);

// Code spans still stay literal, and emphasis outside them still renders.
const code = html(renderInlineMarkdown("`a*b` and *x*"));
assert.ok(code.includes("<code>a*b</code>"), code);
assert.ok(code.includes("<em>x</em>"), code);

// A dash inside a link target does not split a list item; the real dash after the link does.
const item = html(renderListItemContent("[x](https://a.test/ — b) — detail"));
assert.ok(item.includes('text-slate-900"><a href="https://a.test/ — b"'), item);
assert.ok(item.includes(">detail</span>"), item);

console.log("markdown link-target tests passed");
