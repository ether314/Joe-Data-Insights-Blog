#!/usr/bin/env node
/**
 * Fails when a visualization button looks like a toggle (its className switches between a
 * "selected" style and an unselected one) but has no aria-pressed, so screen readers cannot
 * tell which view or option is on. Run with `npm run check:viz-toggles`.
 *
 * Exempt: action buttons (no selected/unselected class switch), buttons inside a table header
 * (sortable headers carry aria-sort on the <th> instead), and buttons that already set
 * aria-pressed or aria-sort.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const dir = join(root, "src", "components", "visualizations");

// `${cond ? "selected classes" : "other classes"}` or `className={cond ? "..." : "..."}`
const TERN =
  /(?:\$\{|className=\{)\s*([A-Za-z_][\w.[\]()]*(?:\s*(?:===|!==|==|!=|&&)\s*[\w."[\]()']+)?)\s*\?\s*(?:"|`)([^"`]*)(?:"|`)\s*:/g;
const SELECTED_CLASS = /\bbg-|\btext-|\bborder-/;
const NOT_A_TOGGLE = /disabled|loading|busy|hover:/i;

function isToggleBlock(block) {
  for (const m of block.matchAll(TERN)) {
    const [, cond, trueBranch] = m;
    if (SELECTED_CLASS.test(trueBranch) && !NOT_A_TOGGLE.test(cond)) return true;
  }
  return false;
}

const problems = [];
for (const name of readdirSync(dir).filter((f) => f.endsWith(".tsx")).sort()) {
  const file = join(dir, name);
  const src = readFileSync(file, "utf8");
  for (const m of src.matchAll(/<button\b/g)) {
    const start = m.index;
    const end = src.indexOf("</button>", start);
    if (end < 0) continue;
    const block = src.slice(start, end);
    if (/aria-pressed|aria-sort/.test(block)) continue;
    if (src.lastIndexOf("<th", start) > src.lastIndexOf("</th>", start)) continue;
    if (!isToggleBlock(block)) continue;
    const line = src.slice(0, start).split("\n").length;
    problems.push(`${relative(root, file)}:${line}`);
  }
}

if (problems.length > 0) {
  console.error("Toggle buttons without aria-pressed:");
  for (const p of problems) console.error(`  ${p}`);
  console.error(`${problems.length} found. Add aria-pressed={<the same condition as the selected style>}.`);
  process.exit(1);
}
console.log("check-viz-toggle-aria: every visualization toggle sets aria-pressed.");
