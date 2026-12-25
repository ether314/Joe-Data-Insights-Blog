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

// Every rule is scoped to the dashboard frame, so other pages are untouched.
const selectorLines = charts
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .split("\n")
  .filter((l) => /\{\s*$/.test(l));
assert.ok(selectorLines.length >= 8, "expected the skin's rule set");
for (const line of selectorLines) {
  assert.match(line, /^\.site-viz-frame /, `rule not scoped to .site-viz-frame: ${line}`);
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

// No remote fonts, images or CDN, and nothing animated (reduced motion stays as it is).
assert.doesNotMatch(charts, /url\(\s*["']?https?:/i, "charts.css must not load remote URLs");
assert.doesNotMatch(charts, /@import\s+url|@import\s+["']http/i, "charts.css must not import remote CSS");
assert.doesNotMatch(charts, /\banimation\s*:|\btransition\s*:/, "charts.css must not animate");

console.log("chart-skin: all checks passed");
