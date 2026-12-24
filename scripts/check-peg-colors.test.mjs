// Checks the currency-peg dashboard colors and the country table's sortable headers.
// Run: node scripts/check-peg-colors.test.mjs  (exits 1 on the first failed check)
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { imfBucket } from "../src/components/visualizations/world-currency-pegs-buckets.mjs";

const dataSrc = readFileSync(new URL("../src/data/world-currency-pegs-2026-data.ts", import.meta.url), "utf8");
const dashSrc = readFileSync(
  new URL("../src/components/visualizations/WorldCurrencyPegs2026Dashboard.tsx", import.meta.url),
  "utf8",
);

// MAP_EXTRAS is a JSON literal inside a template string in the data module.
const extrasMatch = dataSrc.match(/export const MAP_EXTRAS[^=]*=\s*JSON\.parse\(`([\s\S]*?)`\)/);
assert.ok(extrasMatch, "MAP_EXTRAS literal not found in the data module");
const MAP_EXTRAS = JSON.parse(extrasMatch[1]);

const checks = [];
function check(name, fn) {
  checks.push({ name, fn });
}

// 1. The nine territories with no peg row must not paint as floaters.
const NINE = [
  "Puerto Rico",
  "Guam",
  "U.S. Virgin Is.",
  "American Samoa",
  "N. Mariana Is.",
  "Greenland",
  "Guernsey",
  "Jersey",
  "Isle of Man",
];
check("nine map extras are present in the data module", () => {
  for (const n of NINE) assert.ok(MAP_EXTRAS[n], `${n} missing from MAP_EXTRAS`);
});
check("hard map extras bucket as no-tender, not floating", () => {
  for (const n of ["Puerto Rico", "Guam", "U.S. Virgin Is.", "American Samoa", "N. Mariana Is.", "Greenland"]) {
    assert.equal(MAP_EXTRAS[n].kind, "Hard", `${n} expected Hard`);
    assert.equal(imfBucket(null, MAP_EXTRAS[n]), "no-tender", n);
  }
});
check("soft map extras bucket as conventional, not floating", () => {
  for (const n of ["Guernsey", "Jersey", "Isle of Man"]) {
    assert.equal(MAP_EXTRAS[n].kind, "Soft", `${n} expected Soft`);
    assert.equal(imfBucket(null, MAP_EXTRAS[n]), "conventional", n);
  }
});

// 2. Territories without an extra or a peg row stay floating (euro area, floaters).
check("no peg row and no extra is a floating bloc", () => {
  assert.equal(imfBucket(null, undefined), "float");
  assert.equal(imfBucket(null), "float");
});

// 3. Peg rows keep their own class.
check("peg rows keep their IMF class", () => {
  assert.equal(imfBucket({ imf: "Currency board", kind: "Hard" }), "board");
  assert.equal(imfBucket({ imf: "Conventional peg", kind: "Soft" }), "conventional");
  assert.equal(imfBucket({ imf: "No separate legal tender", kind: "Hard" }), "no-tender");
  assert.equal(imfBucket({ imf: "Crawling peg", kind: "Crawl" }), "crawl");
  assert.equal(imfBucket({ imf: "Free floating", kind: "Other" }), "float");
  assert.equal(imfBucket({ imf: "", kind: "Dirty" }), "dirty");
});

// 4. The dashboard calls the shared bucket with the extra, and the Map 1 euro swatch matches the map.
check("dashboard passes the MAP_EXTRAS entry to imfBucket", () => {
  assert.doesNotMatch(dashSrc, /imfBucket\(paint\.peg, [fp]\.n\)/, "old two-argument call still present");
  assert.match(dashSrc, /imfBucket\(paint\.peg, MAP_EXTRAS\[f\.n\]\)/);
  assert.match(dashSrc, /imfBucket\(paint\.peg, MAP_EXTRAS\[p\.n\]\)/);
});
check("Map 2 floating-union legend swatch is the faded fill the map paints", () => {
  assert.match(dashSrc, /c: COL_FLOAT, l: "Floating union \(euro area, USD\)", o: 0\.55/);
  assert.match(dashSrc, /c: COL_FLOAT, l: "Floating", o: 0\.95/);
  assert.doesNotMatch(dashSrc, /c: COL_FLOAT, l: "Floating \/ floating union"/);
});
check("Map 1 euro legend swatch is the faded EUR fill the map paints", () => {
  assert.doesNotMatch(dashSrc, /c: COL_FLOAT, l: "Euro-area \(floating bloc\)"/);
  assert.match(dashSrc, /c: COL_EUR, l: "Euro-area \(floating bloc\)", o: 0\.55/);
  assert.match(dashSrc, /opacity: i\.o \?\? 0\.95/);
});
check("Map 1 United States swatch is the faded USD fill the map paints", () => {
  // paintFor marks the US as a floating union, so the map paints COL_USD at 0.55 in anchor mode too.
  assert.match(dashSrc, /status: "Floating union", rate: "Issuer of USD/);
  assert.match(dashSrc, /c: COL_USD, l: "United States \(floating union\)", o: 0\.55/);
});

// 5. Sortable headers are keyboard reachable and announce the sort state.
check("sortable header labels are buttons and the th carries aria-sort", () => {
  const start = dashSrc.indexOf("function header(");
  const headerFn = dashSrc.slice(start, dashSrc.indexOf("\n  return (", start));
  assert.ok(headerFn.length > 200, "header() body not located");
  assert.match(headerFn, /<th\s[\s\S]*aria-sort=\{/, "th has no aria-sort");
  assert.match(headerFn, /<button\s+type="button"/, "label is not a button");
  assert.doesNotMatch(headerFn, /<th[^>]*onClick/, "onClick still on the th");
  assert.match(headerFn, /focus-visible:outline/, "no visible focus ring");
});

let failed = 0;
for (const c of checks) {
  try {
    c.fn();
    console.log(`ok   ${c.name}`);
  } catch (err) {
    failed += 1;
    console.log(`FAIL ${c.name}\n     ${String(err.message).split("\n")[0]}`);
  }
}
console.log(`${checks.length - failed}/${checks.length} checks passed`);
process.exit(failed ? 1 : 0);
