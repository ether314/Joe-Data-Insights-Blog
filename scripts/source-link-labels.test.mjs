// node --test scripts/source-link-labels.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { splitSourceEntry } from "../src/lib/source-link.mjs";

test("a long PDF URL becomes a host label marked PDF, with the full URL kept", () => {
  const url =
    "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/social-housing-a-comparative-review-of-policies-and-outcomes-across-member-countries.pdf";
  const parts = splitSourceEntry(`OECD — Social housing: a comparative review ${url}`);
  assert.equal(parts.url, url);
  assert.equal(parts.label, "oecd.org · PDF");
  assert.equal(parts.isPdf, true);
  assert.equal(parts.description, "OECD — Social housing: a comparative review");
});

test("a web page URL is labeled with its host and is not marked PDF", () => {
  const parts = splitSourceEntry("Census Bureau — household tables https://www.census.gov/data/tables.html");
  assert.equal(parts.label, "census.gov");
  assert.equal(parts.isPdf, false);
  assert.equal(parts.url, "https://www.census.gov/data/tables.html");
  assert.equal(parts.description, "Census Bureau — household tables");
});

test("trailing sentence punctuation is not part of the URL", () => {
  const parts = splitSourceEntry("Eurostat, see https://ec.europa.eu/eurostat/data.");
  assert.equal(parts.url, "https://ec.europa.eu/eurostat/data");
  assert.equal(parts.label, "ec.europa.eu");
});

test("an entry without a URL has no link and keeps its text", () => {
  const parts = splitSourceEntry("Internal memo, 2019");
  assert.equal(parts.url, null);
  assert.equal(parts.label, null);
  assert.equal(parts.description, "Internal memo, 2019");
});

test("a URL-only entry leaves an empty description", () => {
  const parts = splitSourceEntry("https://example.org/report.pdf");
  assert.equal(parts.description, "");
  assert.equal(parts.label, "example.org · PDF");
});
