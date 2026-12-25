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
  assert.equal(parts.description, "Eurostat");
});

test("a URL ending a sentence leaves no stray punctuation in the description", () => {
  const parts = splitSourceEntry("OECD — Social housing review https://www.oecd.org/report.html.");
  assert.equal(parts.description, "OECD — Social housing review");
  assert.equal(parts.url, "https://www.oecd.org/report.html");
});

test("a URL in parentheses leaves no empty or dangling parentheses", () => {
  const parts = splitSourceEntry("Census (see https://www.census.gov/a) for tables");
  assert.equal(parts.description, "Census for tables");
  assert.equal(parts.url, "https://www.census.gov/a");
});

test("a markdown link keeps its label as the description and its URL as the link", () => {
  const parts = splitSourceEntry("Census Bureau — [household tables](https://www.census.gov/data/tables.html)");
  assert.equal(parts.description, "Census Bureau — household tables");
  assert.equal(parts.url, "https://www.census.gov/data/tables.html");
  assert.equal(parts.label, "census.gov");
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

const wiki = "https://en.wikipedia.org/wiki/Mercury_(planet)";

for (const [form, text, description] of [
  ["bare", `Wiki — article ${wiki}`, "Wiki — article"],
  ["bare with a period", `Wiki — article ${wiki}.`, "Wiki — article"],
  ["bare in parentheses", `Wiki — article (see ${wiki}).`, "Wiki — article"],
  ["markdown", `Wiki — [Mercury](${wiki})`, "Wiki — Mercury"],
]) {
  test(`a URL keeps its own closing parenthesis: ${form}`, () => {
    const parts = splitSourceEntry(text);
    assert.equal(parts.url, wiki);
    assert.equal(parts.description, description);
  });
}

test("a PDF URL with parentheses in its file name is still marked PDF", () => {
  const parts = splitSourceEntry("[Report](https://a.org/x_(1).pdf)");
  assert.equal(parts.url, "https://a.org/x_(1).pdf");
  assert.equal(parts.label, "a.org · PDF");
  assert.equal(parts.description, "Report");
});
