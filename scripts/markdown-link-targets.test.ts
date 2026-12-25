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

// Emphasis that really wraps a link still renders, and the label keeps its own emphasis.
const wrapped = html(renderInlineMarkdown("*a [*b*](https://x.com/c) d*"));
assert.ok(wrapped.includes("<em>a <a "), wrapped);
assert.ok(wrapped.includes("<em>b</em></a> d</em>"), wrapped);

// Code spans still stay literal, and emphasis outside them still renders.
const code = html(renderInlineMarkdown("`a*b` and *x*"));
assert.ok(code.includes("<code>a*b</code>"), code);
assert.ok(code.includes("<em>x</em>"), code);

// A dash inside a link target does not split a list item; the real dash after the link does.
const item = html(renderListItemContent("[x](https://a.test/ — b) — detail"));
assert.ok(item.includes('text-slate-900"><a href="https://a.test/ — b"'), item);
assert.ok(item.includes(">detail</span>"), item);

console.log("markdown link-target tests passed");
