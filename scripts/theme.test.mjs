// Checks on the dark theme's source. Run: node --test scripts/theme.test.mjs
// The rendered pages are checked by scripts/check-dark-theme.mjs after a build.
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const css = read("src/app/globals.css");
const root = css.match(/^:root \{([\s\S]*?)^\}/m)[1];
const tokens = Object.fromEntries(
  [...root.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)].map(([, name, hex]) => [name, hex]),
);

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function assertReadable(text, surface) {
  assert.ok(tokens[surface], `missing token --${surface}`);
  const ratio = contrast(text, tokens[surface]);
  assert.ok(ratio >= 4.5, `${text} on --${surface} is ${ratio.toFixed(2)}:1`);
}

const SURFACES = ["background", "band", "surface-1", "surface-2", "surface-3"];
const TEXT = ["foreground", "text-strong", "text", "text-soft", "text-body", "text-muted", "accent", "accent-strong"];

test("every surface is dark and every text token reads on it at 4.5:1 or better", () => {
  for (const surface of [...SURFACES, "surface-4"]) {
    assert.ok(luminance(tokens[surface] ?? "#ffffff") < 0.05, `--${surface} is not a dark color`);
  }
  for (const name of TEXT) {
    assert.ok(tokens[name], `missing token --${name}`);
    for (const surface of SURFACES) assertReadable(tokens[name], surface);
  }
  assertReadable("#ffffff", "surface-active");
});

test("each category accent is its own readable token", () => {
  const source = read("src/lib/category-themes.ts");
  const names = [...source.matchAll(/accent: "var\(--(cat-[a-z-]+)\)"/g)].map((m) => m[1]);
  const categories = [...source.matchAll(/^ {4}tagline: /gm)].length;
  assert.equal(names.length, categories, "a category accent is not a token");
  assert.equal(new Set(names.map((name) => tokens[name])).size, categories, "two categories share a color");
  for (const name of names) assertReadable(tokens[name], "surface-1");
});

test("the shell draws from the tokens, not from light-theme or hard-coded colors", () => {
  const shell = [
    "src/app/layout.tsx",
    "src/app/not-found.tsx",
    "src/app/categories/page.tsx",
    "src/app/category/[slug]/page.tsx",
    "src/app/blog/[slug]/page.tsx",
    "src/components/Header.tsx",
    "src/components/HeaderShell.tsx",
    "src/components/Footer.tsx",
    "src/components/SitePageHeader.tsx",
  ];
  for (const file of shell) {
    assert.doesNotMatch(read(file), /bg-\[#0f1629\]|bg-slate-50 font-sans/, file);
  }
});

test("prose, tables and sources carry no light-theme hex colors", () => {
  const prose = css.slice(css.indexOf(".prose-content {"), css.indexOf('html[data-layout="fullscreen"]'));
  assert.doesNotMatch(prose, /#(f8fafc|ffffff|e2e8f0|ecfeff|0f172a|1e293b|475569)\b/i);
});

test("motion stops for people who ask for reduced motion", () => {
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*transition-duration/);
});

test("dashboards drawn dark keep their own shape colors, so maps match legends", () => {
  const rules = [...css.matchAll(/^[.:][^{}]*?svg :is\((?!text)[^{]*\{/gm)].map((m) => m[0]);
  const remaps = rules.filter((rule) => /\[(fill|stroke)="/.test(rule) && !rule.startsWith("html "));
  assert.ok(remaps.length >= 8, `found only ${remaps.length} shape remap rules`);
  for (const rule of remaps) assert.match(rule, /:not\(\[data-chart-raw\] \*\)/);
  for (const name of [
    "AirlineFaresCpiVersusJetFuelPrices2026",
    "StreamingVideoCpiVersusCableAndSatelliteTvCpi2026",
    "WorldCurrencyPegs2026",
  ]) {
    assert.match(read(`src/components/visualizations/${name}Dashboard.tsx`), /data-chart-raw/, name);
  }
});

test("navy series are remapped as areas and as lines", () => {
  for (const color of ["#1e3a5f", "#0f2744"]) {
    for (const property of ["fill", "stroke"]) {
      const rule = css.match(new RegExp(`svg :is\\((?!text)[^{}]*\\[${property}="${color}"\\][^{}]*\\{\\s*${property}: (#[0-9a-f]{6});`));
      assert.ok(rule, `no ${property} remap for ${color}`);
      const ratio = contrast(rule[1], tokens["surface-1"]);
      assert.ok(ratio >= 3, `${rule[1]} on --surface-1 is ${ratio.toFixed(2)}:1`);
    }
  }
});

test("the CCP org chart draws its boxes and labels from the tokens", () => {
  const source = read("src/components/visualizations/CcpNomenklaturaDashboard.tsx");
  const chart = source.slice(source.indexOf("function HierarchyDiagram"), source.indexOf("function countSubUnits"));
  assert.doesNotMatch(chart, /"#(ffffff|0f172a|64748b)"/);
});

test("lane2's light-theme data colors are overridden for marks and swatches alike", () => {
  for (const property of ["background", "background-color"]) {
    assert.ok(css.includes(`[style*="${property}:#f8fafc"]`), `empty cell set with ${property}`);
  }
  for (const color of ["#0f172a", "#101828", "#cbd5e1"]) {
    assert.ok(css.includes(`[style*="background:${color}"]`), `swatch ${color}`);
    assert.match(css, new RegExp(`path[^{]*\\[(fill|stroke)="${color}"\\]`), `mark ${color}`);
  }
});

test("the pressed-toggle color applies to buttons only, not to dark panels or links", () => {
  const selectors = [...css.matchAll(/^(\S*\.bg-slate-[89]00\.text-white)\b/gm)].map(([, s]) => s);
  assert.deepEqual(selectors, ["button.bg-slate-900.text-white", "button.bg-slate-800.text-white"]);
});

test("the assembly-site map draws ocean and land in different tokens", () => {
  const map = read("src/components/visualizations/CommercialAircraftFinalAssemblyGeography2026Dashboard.tsx");
  assert.match(map, /<rect width="100" height="56" fill="var\(--surface-1\)"/);
  assert.match(map, /fill="var\(--surface-4\)" stroke="var\(--line-strong\)"/);
});

// Supplement only: the behavior is checked by the rendered-audit tests below.
test("the dark-theme audit source opens collapsed panels and judges series marks", () => {
  const audit = read("scripts/check-dark-theme.mjs");
  assert.match(audit, /details:not\(\[open\]\) > summary/, "collapsed panels are not opened");
  assert.match(audit, /\.click\(/, "panels are not clicked");
  assert.match(audit, /\[data-chart-raw\]/, "data-chart-raw is not honored");
  assert.match(audit, /low mark contrast/, "series marks are not judged");
  assert.match(audit, /ratio < 3\)/, "series marks are not held to 3:1");
});

// Runs the real audit (Playwright) on a one-page static site made in a temp directory.
const AUDIT = fileURLToPath(new URL("./check-dark-theme.mjs", import.meta.url));
function auditSite(html, ...flags) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dark-theme-audit-"));
  try {
    fs.mkdirSync(path.join(dir, "out"));
    fs.writeFileSync(path.join(dir, "out", "index.html"), html);
    const run = spawnSync(process.execPath, [AUDIT, "/", ...flags], { cwd: dir, encoding: "utf8", timeout: 240000 });
    return { status: run.status, stdout: run.stdout, stderr: run.stderr };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test("the audit opens a closed panel, flags a light-on-card series line and skips a zero-width stroke", () => {
  // The series line is navy on the card (about 1.5:1). The zero-width line paints nothing, so it must not be judged.
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>fixture</title>
<style>body{background:#0b1020;color:#e5e7eb;font-family:sans-serif;margin:0}.card{background:#111827;padding:16px;margin:16px}</style>
</head><body><main><section class="card"><h1>Fixture</h1><details><summary>Show chart</summary>
<svg width="280" height="120" viewBox="0 0 280 120">
<line class="series" x1="10" y1="60" x2="270" y2="60" stroke="#1e3a5f" stroke-width="3"/>
<line class="hairline" x1="10" y1="100" x2="270" y2="100" stroke="#1e3a5f" stroke-width="0"/>
</svg></details></section></main></body></html>`;
  const run = auditSite(html);
  const marks = run.stderr.split("\n").filter((line) => line.includes("low mark contrast"));
  assert.equal(marks.length, 2, `expected one mark per width, got:\n${run.stderr}`);
  for (const mark of marks) {
    assert.match(mark, /stroke line\.series/);
    assert.doesNotMatch(mark, /hairline/, "a zero-width stroke was judged");
  }
  assert.equal(run.status, 1);
  assert.match(run.stdout, /, 2 collapsed panels opened, 2 problems/, run.stdout);
});

test("the audit reports collapsed panels past its cap instead of skipping them silently", () => {
  const panels = Array.from({ length: 41 }, (_, i) => `<details><summary>Panel ${i + 1}</summary><p>Body ${i + 1}</p></details>`);
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>fixture</title>
<style>body{background:#0b1020;color:#e5e7eb;font-family:sans-serif;margin:0}</style>
</head><body><main>${panels.join("")}</main></body></html>`;
  const run = auditSite(html);
  assert.match(run.stderr, /collapsed panel left closed, not judged: past the 40-panel cap/, run.stderr);
  assert.match(run.stdout, /, 80 collapsed panels opened, 2 problems/, run.stdout);
});

test("the audit skips a card-colored ring around a visible dot, not a faint dot or a lone card-colored line", () => {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>fixture</title>
<style>body{background:#0b1020;color:#e5e7eb;font-family:sans-serif;margin:0}.card{background:#111827;padding:16px;margin:16px}</style>
</head><body><main><section class="card"><h1>Fixture</h1>
<svg width="280" height="120" viewBox="0 0 280 120">
<circle class="ringed" cx="40" cy="60" r="8" fill="#22d3ee" stroke="#111827" stroke-width="2"/>
<circle class="faint" cx="100" cy="60" r="8" fill="#1e3a5f" stroke="#111827" stroke-width="2"/>
<line class="gap" x1="150" y1="60" x2="270" y2="60" stroke="#111827" stroke-width="3"/>
</svg></section></main></body></html>`;
  const run = auditSite(html, "--verbose");
  assert.doesNotMatch(run.stderr, /circle\.ringed/, "the ring around a visible dot was judged");
  assert.match(run.stderr, /fill circle\.faint/, run.stderr);
  assert.match(run.stderr, /stroke circle\.faint/, run.stderr);
  assert.match(run.stderr, /stroke line\.gap/, run.stderr);
});

// The hand-built article ships its charts as inline script and data, so it can be
// judged without a build: only the site stylesheet is swapped in for the linked one.
test("the price-vs-quality article's series marks stand 3:1 off their card", () => {
  const page = read("public/blog/ai-voice-video-music-price-vs-quality-2026.html");
  const sheet = css.replace(/^@import [^;]*;/gm, "");
  // A chart that fails to draw would pass unjudged, so a missing one adds a faint mark.
  const sentinel = `<script>if ([...document.querySelectorAll(".xfig:not([data-x=picks])")].some((f) => !f.querySelector(".xplot svg")))
document.body.insertAdjacentHTML("beforeend", '<svg width="40" height="9"><line class="undrawn" x1="0" y1="4" x2="40" y2="4" stroke="#111111" stroke-width="3"/></svg>');</script>`;
  const html = page
    .replace(/<link[^>]*rel="stylesheet"[^>]*>/g, "")
    .replace("</head>", () => `<style>${sheet}</style></head>`)
    .replace("</body>", () => `${sentinel}</body>`);
  const run = auditSite(html, "--verbose");
  assert.match(run.stdout, /check-dark-theme: 1 pages/, run.stderr);
  const marks = run.stderr.split("\n").filter((line) => line.includes("low mark contrast"));
  assert.deepEqual(marks, []);
});

test("lane2 ordinal ramps stay in order and read at 3:1 or better on the card surface", () => {
  // Each lane2 ramp is listed in the dashboard source, lightest to darkest; the override remaps every stop.
  const ramps = [
    ["src/components/visualizations/lane2/HouseholdsDashboard.tsx", /SIZE_KEYS = \[([\s\S]*?)\] as const/],
    ["src/components/visualizations/lane2/TornadoRatingsDashboard.tsx", /RATINGS = \[([\s\S]*?)\];/],
  ];
  for (const [file, block] of ramps) {
    const stops = [...read(file).match(block)[1].matchAll(/color: "(#[0-9a-f]{6})"/g)].map((m) => m[1]);
    assert.equal(stops.length, 5, `${file} ramp has ${stops.length} stops`);
    let previous = Infinity;
    for (const old of stops) {
      const rule = new RegExp(
        `path\\.recharts-rectangle\\[fill="${old}"\\] \\{\\s*fill: (#[0-9a-f]{6});`,
      ).exec(css);
      assert.ok(rule, `${file}: ${old} has no ramp override`);
      const remapped = rule[1];
      const ratio = contrast(remapped, tokens["surface-1"]);
      assert.ok(ratio >= 3, `${file}: ${old} -> ${remapped} is ${ratio.toFixed(2)}:1 on --surface-1`);
      const lightness = luminance(remapped);
      assert.ok(lightness < previous, `${file}: ${old} -> ${remapped} breaks the light-to-dark order`);
      previous = lightness;
    }
  }
});
