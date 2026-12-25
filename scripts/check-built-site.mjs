#!/usr/bin/env node
/**
 * Checks on the built site in out/, run by `npm run deploy` before anything is published.
 * Fails on: internal links that are broken or go through a redirect, redirects that point
 * nowhere, link-preview images that were not built, any /ops/ page in the static export, and
 * headline or thumbnail overrides (src/data/clickbait/) that are wrong or not shown.
 * Warns on: Markdown that reached an article page as plain text (a guess, so it never fails).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkBuiltOverrides } from "./thumbs/overrides.mjs";

const out = path.join(process.cwd(), "out");
const { redirects } = JSON.parse(fs.readFileSync("firebase.json", "utf8")).hosting;
const redirected = new Set(redirects.map((r) => r.source));

const isFile = (file) => fs.existsSync(file) && fs.statSync(file).isFile();
/** Is this URL path served, with Firebase's cleanUrls? */
function exists(url) {
  const p = url.replace(/^\/+|\/+$/g, "");
  const candidates = p ? [p, `${p}.html`, path.join(p, "index.html")] : ["index.html"];
  return candidates.some((c) => isFile(path.join(out, c)));
}

const pages = fs
  .readdirSync(out, { recursive: true })
  .map((name) => name.split(path.sep).join("/"))
  .filter((name) => name.endsWith(".html") && !name.startsWith("_next/"));
if (!pages.length) {
  console.error("check-built-site: no pages in out/. Run `npm run build` first.");
  process.exit(1);
}

// The internal ops desk must never be published: only `next dev` serves it.
const opsPages = pages.filter((page) => page.startsWith("ops/"));

const badLinks = new Map();
const missingImages = new Map();
const rawMarkdown = new Map();
const markdown = {
  link: /\]\((?:https?:|\/)/,
  bold: /\*\*[^*\n]{1,80}/,
  heading: /^#{2,4} \S/m,
  table: /^\|.*\|\s*$/m,
};
let links = 0;

for (const page of pages) {
  const source = fs.readFileSync(path.join(out, page), "utf8");

  for (const [, href] of source.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    links++;
    if (redirected.has(href) || !exists(href)) badLinks.set(href, page);
  }

  for (const [, image] of source.matchAll(
    /<meta (?:property="og:image"|name="twitter:image") content="(?:https?:\/\/[^/"]+)?(\/[^"?]+)/g,
  )) {
    if (!isFile(path.join(out, image))) missingImages.set(image, page);
  }

  if (page.startsWith("blog/")) {
    const text = source.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, "\n");
    const found = Object.keys(markdown).filter((kind) => markdown[kind].test(text));
    if (found.length) rawMarkdown.set(page, found.join(", "));
  }
}

const badRedirects = redirects
  .map((r) => r.destination)
  .filter((to) => to.startsWith("/") && (redirected.has(to) || !exists(to)));

console.log(`check-built-site: ${pages.length} pages, ${links} internal links, ${redirects.length} redirects`);
for (const [page, kinds] of rawMarkdown) console.warn(`  warning: unrendered Markdown (${kinds}) in ${page}`);
for (const [href, page] of badLinks) console.error(`  broken or redirected link ${href} on ${page}`);
for (const to of badRedirects) console.error(`  redirect goes nowhere: ${to}`);
for (const [image, page] of missingImages) console.error(`  missing preview image ${image} for ${page}`);

const badOverrides = checkBuiltOverrides(process.cwd());
for (const problem of badOverrides) console.error(`  headline override: ${problem}`);
for (const page of opsPages) console.error(`  internal ops page published: ${page}`);

// The dark chart skin (src/app/charts.css) is checked here too, so a later edit cannot drop it unnoticed.
execFileSync(process.execPath, [fileURLToPath(new URL("./chart-skin.test.mjs", import.meta.url))], { stdio: "inherit" });

if (badLinks.size || badRedirects.length || missingImages.size || opsPages.length || badOverrides.length) process.exit(1);
