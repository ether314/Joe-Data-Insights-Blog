/**
 * Pins which dashboard filter controls render on which views. A control that
 * the current view never reads is hidden, so a reader never sees a filter that
 * does nothing. No build needed:
 *
 *   node --test scripts/check-filter-scope.test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "src/components/visualizations");
const read = (name) => fs.readFileSync(path.join(dir, name), "utf8");

// The control (or caption) must follow its gate within a short distance, so the
// gate wraps it and not some other element.
function assertGated(src, gate, marker, label) {
  const found = src.indexOf(marker);
  assert.ok(found >= 0, `${label}: missing ${marker}`);
  const at = src.lastIndexOf(gate, found);
  assert.ok(at >= 0, `${label}: missing gate ${gate}`);
  // The gate must open this element: no earlier element closes between them.
  assert.ok(!src.slice(at, found).includes(")}"), `${label}: ${marker} is not inside ${gate}`);
}

test("Colorado River: Window stays reachable on every panel and says what it drives", () => {
  const src = read("ColoradoRiverCompactVsActualFlows2026Dashboard.tsx");
  const windowAt = src.indexOf('label="Window"');
  assert.ok(windowAt >= 0);
  assert.ok(!src.slice(windowAt - 120, windowAt).includes("&& ("), "Window must not be gated");
  assertGated(src, 'view !== "flows" && (', "Window changes the header tiles and the Flows panel", "Colorado caption");
});

test("Card delinquency: Range is hidden on the products panel", () => {
  const src = read("CreditCard90DayDelinquencyVersusRevolvingBalances2026Dashboard.tsx");
  assertGated(src, 'view !== "products" && (', 'ml-auto flex items-center gap-2', "Delinquency Range");
});

test("Card APR: APR series shows on the path panel only", () => {
  const src = read("CreditCardInterestRatesVersusNewAccountOpenings2026Dashboard.tsx");
  assertGated(src, 'view === "path" && (', "APR series", "APR series");
});

test("Card APR: From year is hidden on the rate regimes panel", () => {
  const src = read("CreditCardInterestRatesVersusNewAccountOpenings2026Dashboard.tsx");
  assertGated(src, 'view !== "regimes" && (', "From year", "APR From year");
});

test("Firefighting: era filter shows only where the views read it", () => {
  const src = read("FederalFirefightingContractAviationHours2026Dashboard.tsx");
  assertGated(
    src,
    '(view === "stack" || view === "share" || view === "scatter") && (',
    "value={eraFilter}",
    "Firefighting era",
  );
});

test("FEMA: From FY is hidden on the jurisdictions and spike panels", () => {
  const src = read("FemaMajorDisasterDeclarationsVersusPublicAssistanceDollars2026Dashboard.tsx");
  assertGated(src, 'view !== "states" && view !== "spike" && (', "From FY", "FEMA From FY");
});

test("FEMA: the biological checkbox is hidden on the jurisdictions and spike panels", () => {
  const src = read("FemaMajorDisasterDeclarationsVersusPublicAssistanceDollars2026Dashboard.tsx");
  assertGated(
    src,
    'view !== "states" && view !== "spike" && (',
    "checked={includeBio}",
    "FEMA biological checkbox",
  );
});

test("Forest Service: era filter is hidden on the era and mix panels", () => {
  const src = read("ForestServiceSuppressionSpendVersusFuelsAcresTreated2026Dashboard.tsx");
  assertGated(
    src,
    'view !== "eras" && view !== "mix" && (',
    "value={eraFilter}",
    "Forest Service era",
  );
});

test("State pensions: Region shows on distribution and scatter only", () => {
  const src = read("UsStatePensionFundedRatios2026Dashboard.tsx");
  assertGated(
    src,
    '(view === "distribution" || view === "scatter") && (',
    'label="Region"',
    "Pension Region",
  );
});

test("State pensions: Rank by shows on distribution only", () => {
  const src = read("UsStatePensionFundedRatios2026Dashboard.tsx");
  assertGated(src, 'view === "distribution" && (', 'label="Rank by"', "Pension Rank by");
  assert.ok(
    !src.includes('(view === "distribution" || view === "concentration") && ('),
    "Rank by must not show on concentration",
  );
});

test("Work stoppages: Metric and Band show on scatter and rank only", () => {
  const src = read("UsWorkStoppageIdlenessVersusUnionDensity2026Dashboard.tsx");
  const gate = '(view === "scatter" || view === "rank") && (';
  assertGated(src, gate, 'label="Metric"', "Work stoppage Metric");
  assertGated(src, gate, 'label="Band"', "Work stoppage Band");
});
