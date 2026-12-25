// Checks the dark chart skin in src/app/charts.css and its import in globals.css.
// Run: node scripts/chart-skin.test.mjs  (exits 1 on the first failed check)
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

const chartsUrl = new URL("../src/app/charts.css", import.meta.url);
const globalsUrl = new URL("../src/app/globals.css", import.meta.url);

assert.ok(existsSync(chartsUrl), "src/app/charts.css must exist");
const charts = readFileSync(chartsUrl, "utf8");
const globals = readFileSync(globalsUrl, "utf8");

// Imported by globals.css, and the import comes before any other rule.
assert.match(globals, /^@import "\.\/charts\.css";$/m, "globals.css must import ./charts.css");

// Parse a stylesheet into rules: every comma-separated selector and its declarations.
function parseRules(css, file) {
  const bare = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@[^;{}]*;/g, "");
  return [...bare.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    file,
    selectors: m[1].trim().split(/\s*,\s*/).map((s) => s.replace(/\s+/g, " ")),
    decls: Object.fromEntries(
      m[2]
        .split(";")
        .filter((d) => d.includes(":"))
        .map((d) => [d.slice(0, d.indexOf(":")).trim().toLowerCase(), d.slice(d.indexOf(":") + 1).trim()]),
    ),
  }));
}

const chartRules = parseRules(charts, "charts.css");
// globals.css loads charts.css first, so its own rules come later in the cascade and win on equal specificity.
const cascade = [...chartRules, ...parseRules(globals, "globals.css")];
/** The declaration that actually applies to an exact selector: the last matching rule in cascade order. */
function winner(selector, prop) {
  let found = null;
  for (const rule of cascade) {
    if (rule.selectors.includes(selector) && Object.hasOwn(rule.decls, prop)) {
      found = { file: rule.file, value: rule.decls[prop] };
    }
  }
  return found;
}

// Every rule is scoped to the dashboard frame, so other pages are untouched. Each selector in a list is checked.
assert.ok(chartRules.length >= 8, "expected the skin's rule set");
for (const rule of chartRules) {
  for (const selector of rule.selectors) {
    assert.match(selector, /^\.site-viz-frame /, `selector not scoped to .site-viz-frame: ${selector}`);
  }
}

// Axis and legend text: 12px, bright enough to read on navy.
assert.match(charts, /\.recharts-cartesian-axis-tick-value \{\s*font-size: 12px;/);
assert.match(charts, /\.recharts-legend-item-text \{[^}]*font-size: 12px;/);
assert.match(charts, /fill: var\(--text-soft\) !important;/);

// Dark glass tooltip overrides Recharts' inline contentStyle.
assert.match(charts, /\.recharts-default-tooltip \{[^}]*background-color: rgb\(13 21 38 \/ 0\.9\) !important;/s);
assert.match(charts, /\.recharts-default-tooltip \{[^}]*border: 1px solid rgb\(34 211 238 \/ 0\.35\) !important;/s);

// Glow on series.
assert.match(charts, /\.recharts-line-curve \{[^}]*drop-shadow/s);
assert.match(charts, /\.recharts-bar-rectangle path \{[^}]*drop-shadow/s);

// The cascade winner, not the source text: these declarations must be the ones charts.css sets.
for (const [selector, prop] of [
  [".site-viz-frame .recharts-line-curve", "filter"],
  [".site-viz-frame .recharts-default-tooltip", "background-color"],
  [".site-viz-frame .recharts-cartesian-axis-tick-value", "fill"],
  [".site-viz-frame .recharts-legend-item-text", "color"],
]) {
  const won = winner(selector, prop);
  assert.equal(won?.file, "charts.css", `${prop} on ${selector} is overridden by ${won?.file}`);
}
assert.match(winner(".site-viz-frame .recharts-line-curve", "filter").value, /^drop-shadow\(0 0 6px /);

// No rule in globals.css may redeclare a property that charts.css sets on the same selector.
const shadowed = [];
for (const rule of chartRules) {
  for (const selector of rule.selectors) {
    for (const prop of Object.keys(rule.decls)) {
      const won = winner(selector, prop);
      if (won && won.file !== "charts.css") shadowed.push(`${selector} { ${prop} }`);
    }
  }
}
assert.deepEqual(shadowed, [], `globals.css overrides charts.css: ${shadowed.join("; ")}`);

// No remote fonts, images or CDN, and nothing animated (reduced motion stays as it is).
assert.doesNotMatch(charts, /url\(\s*["']?https?:/i, "charts.css must not load remote URLs");
assert.doesNotMatch(charts, /@import\s+url|@import\s+["']http/i, "charts.css must not import remote CSS");
assert.doesNotMatch(charts, /\banimation\s*:|\btransition\s*:/, "charts.css must not animate");

console.log("chart-skin: all checks passed");
