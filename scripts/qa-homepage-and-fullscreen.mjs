#!/usr/bin/env node
/**
 * QA: homepage sort, fullscreen prose, and page scroll (Playwright).
 * Usage: node scripts/qa-homepage-and-fullscreen.mjs [--live]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";
import { findUnresolvedMarkdownMarkers } from "./lib/markdown-formatting-qa.mjs";
import { auditPageScroll } from "./lib/viz-interaction-qa.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const live = process.argv.includes("--live");
// Prefer dedicated QA port so smoke + homepage can never collide if overlapped.
let baseUrl = live
  ? process.env.SMOKE_BASE_URL || "https://ether-data-insights-blog.web.app"
  : `http://127.0.0.1:${process.env.SMOKE_QA_PORT || process.env.SMOKE_PORT || 4174}`;

/** Cards the homepage shows before anyone clicks "Load more". */
const NEWEST_ON_HOMEPAGE = 6;
/** Listing pages only carry card fields; article bodies once made these 4 MB. */
const MAX_LISTING_BYTES = 1_000_000;

const SCROLL_POSTS = [
  {
    slug: "migration-humanitarian-research-2026",
    proseMarker: "displaced",
    layout: "default",
  },
  {
    slug: "fiscal-industrial-policy-research-2026",
    proseMarker: "Industrial policy",
    layout: "default",
  },
  {
    slug: "ai-power-grid-research-2026",
    proseMarker: "data centre",
    layout: "default",
  },
  {
    slug: "ai-financing-research-2026",
    proseMarker: "balance-sheet",
    layout: "default",
  },
  {
    slug: "ai-compute-demand-research-2026",
    proseMarker: "compute",
    layout: "default",
  },
];

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
}

function ok(msg) {
  console.log(`OK: ${msg}`);
}

let server = null;

async function main() {
  if (!live) {
    const outDir = path.join(REPO_ROOT, "out");
    if (!fs.existsSync(path.join(outDir, "index.html"))) {
      fail("missing out/index.html — run npm run build first");
    }
    const preferred = Number(
      process.env.SMOKE_QA_PORT || process.env.SMOKE_PORT || 4174,
    );
    const bound = await startStaticServerBound(outDir, preferred);
    server = bound.server;
    baseUrl = bound.url;
    console.log(`homepage QA static server: ${baseUrl} (preferred ${preferred})`);
  }

  const browser = await chromium.launch({
    executablePath: process.env.PW_EXECUTABLE_PATH || undefined,
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  try {
    // --- Homepage: newest posts ---
    // search-index.json is written newest first, so it names what the front must link.
    const indexResponse = await page.request.get(`${baseUrl}/search-index.json`);
    if (!indexResponse.ok()) fail(`search-index.json returned ${indexResponse.status()}`);
    const searchIndex = await indexResponse.json();

    let indexRequested = false;
    page.on("request", (request) => {
      if (request.url().endsWith("/search-index.json")) indexRequested = true;
    });
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 60_000 });
    const newest = searchIndex.slice(0, NEWEST_ON_HOMEPAGE).map((post) => post.slug);
    for (const slug of newest) {
      if ((await page.locator(`a[href="/blog/${slug}"]`).count()) === 0) {
        fail(`homepage does not link newest post ${slug}`);
      }
    }
    ok(`homepage links the ${newest.length} newest posts`);

    // Every image the homepage can ask for must exist, including each srcset size.
    const imageUrls = await page.evaluate(() =>
      Array.from(document.images)
        .flatMap((img) => [img.getAttribute("src"), ...img.srcset.split(",")])
        .map((candidate) => (candidate || "").trim().split(" ")[0])
        .filter(Boolean),
    );
    for (const url of new Set(imageUrls)) {
      const response = await page.request.get(new URL(url, `${baseUrl}/`).href);
      if (!response.ok()) fail(`homepage image ${url} returned ${response.status()}`);
    }
    ok(`homepage images resolve (${new Set(imageUrls).size} files)`);

    // --- RSS feed: well-formed XML, newest post first ---
    const feed = await page.request.get(`${baseUrl}/feed.xml`);
    if (!feed.ok()) fail(`feed.xml returned ${feed.status()}`);
    const firstLink = await page.evaluate((xml) => {
      const doc = new DOMParser().parseFromString(xml, "application/xml");
      return doc.querySelector("parsererror") ? null : doc.querySelector("item > link")?.textContent;
    }, await feed.text());
    if (!firstLink) fail("feed.xml is not well-formed RSS");
    if (!firstLink.endsWith(`/blog/${newest[0]}`)) fail(`feed.xml does not start with ${newest[0]}`);
    ok("RSS feed parses and starts with the newest post");

    // --- Page weight ---
    for (const route of ["/", "/blog"]) {
      const bytes = (await (await page.request.get(`${baseUrl}${route}`)).body()).length;
      if (bytes > MAX_LISTING_BYTES) fail(`${route} is ${bytes} bytes of HTML`);
      ok(`${route} HTML is ${Math.round(bytes / 1000)} KB`);
    }

    // --- Search: the index is fetched on first use, then finds any post ---
    if (indexRequested) fail("search index was downloaded before anyone searched");
    const oldest = searchIndex[searchIndex.length - 1];
    const searchBox = page.getByRole("combobox", { name: "Search articles" });
    await searchBox.click();
    await searchBox.fill(oldest.title);
    await page
      .locator(`[role="option"][href="/blog/${oldest.slug}"]`)
      .waitFor({ timeout: 15_000 })
      .catch(() => fail(`search did not find ${oldest.slug}`));
    ok("search loads on focus and finds the oldest post");

    // Enter right after typing opens the match for the text in the box, not the debounced one.
    const newestRecord = searchIndex[0];
    if (newestRecord.slug !== oldest.slug) {
      await searchBox.fill(newestRecord.title);
      await page
        .locator(`[role="option"][href="/blog/${newestRecord.slug}"]`)
        .waitFor({ timeout: 15_000 })
        .catch(() => fail(`search did not find ${newestRecord.slug}`));
      // Set the new text and send Enter inside one page task, with only microtasks
      // between them, so the 150 ms debounce timer cannot fire in between. The
      // box is then deterministically stale (query !== debounced) when Enter lands.
      await searchBox.evaluate(async (input, title) => {
        const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
        setValue.call(input, title);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        for (let i = 0; i < 10; i++) await Promise.resolve();
        input.dispatchEvent(
          new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }),
        );
      }, oldest.title);
      await page
        .waitForURL(`**/blog/${oldest.slug}`, { timeout: 15_000 })
        .catch(() => fail(`Enter after typing opened ${page.url()}, not ${oldest.slug}`));
      ok("Enter opens the match for the current query, not the debounced one");
      await page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 90_000 });
    }

    // --- Fullscreen/canvas post: viz present; prose when layout allows ---
    const fullscreenSlug = "commercial-aircraft-final-assembly-2025";
    await page.goto(`${baseUrl}/blog/${fullscreenSlug}`, {
      waitUntil: "networkidle",
      timeout: 90_000,
    });
    if ((await page.locator("[data-viz], [data-viz-dashboard]").count()) === 0) {
      fail(`post ${fullscreenSlug} missing visualization`);
    }
    const prose = page.locator(".prose-content").first();
    if ((await prose.count()) > 0) {
      const proseText = await prose.innerText();
      if (
        !proseText.toLowerCase().includes("airbus") &&
        !proseText.toLowerCase().includes("assembly")
      ) {
        fail(`post ${fullscreenSlug} missing article body`);
      }
    }
    ok(`post ${fullscreenSlug} has visualization`);

    // --- Scroll QA on newest posts ---
    for (const post of SCROLL_POSTS) {
      await page.goto(`${baseUrl}/blog/${post.slug}`, {
        waitUntil: "networkidle",
        timeout: 90_000,
      });
      await page.waitForSelector(".prose-content", { timeout: 30_000 }).catch(() => {});

      const result = await auditPageScroll(page, {
        slug: post.slug,
        minScrollPx: 300,
        bottomSelector: "text=Back to all posts",
      });

      for (const w of result.warnings) console.log(`  ⚠ ${w}`);
      if (!result.ok) {
        for (const i of result.issues) console.error(`  ✗ ${i}`);
        fail(`scroll QA failed for ${post.slug}`);
      }

      const proseLocator = page.locator(".prose-content").first();
      if ((await proseLocator.count()) > 0) {
        const text = await proseLocator.innerText();
        if (!text.toLowerCase().includes(post.proseMarker.toLowerCase().split(" ")[0])) {
          fail(`${post.slug}: prose marker "${post.proseMarker}" not found`);
        }
        const unresolved = await findUnresolvedMarkdownMarkers(page);
        if (unresolved.length) {
          fail(
            `${post.slug}: unresolved markdown markers (expected <em>/<strong>): ${unresolved.slice(0, 5).join("; ")}`,
          );
        }
      }

      ok(
        `${post.slug} scrolls (${Math.round(result.metrics.scrollMoved)}px moved, layout=${post.layout})`,
      );
    }

    // --- Lock file sanity (local only) — conveyor may be running/idle/paused ---
    const lockPath = path.join(REPO_ROOT, "artifacts", "blog-production-lock.json");
    if (fs.existsSync(lockPath)) {
      const raw = fs.readFileSync(lockPath, "utf8").replace(/^\uFEFF/, "");
      const lock = JSON.parse(raw);
      const allowed = new Set(["paused", "running", "idle"]);
      if (!allowed.has(lock.status)) {
        fail(`unexpected lock status=${lock.status}`);
      }
      ok(`automation lock status=${lock.status}`);
    }

    console.log("\nAll homepage + fullscreen + scroll QA checks passed.");
  } finally {
    await browser.close();
    await stopStaticServer(server);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
