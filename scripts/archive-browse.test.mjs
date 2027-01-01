/**
 * The archive (/blog) and desk pages: banner in the desk's color, desk chips,
 * publishing by month and a dense thumbnail grid. Needs the built site in out/:
 *
 *   npm run build && node --test scripts/archive-browse.test.mjs
 */
import assert from "node:assert/strict";
import path from "node:path";
import test, { after, before } from "node:test";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

let site;
let browser;
/** Every published story: search-index.json lists them newest first. */
let stories;

const inDesk = (name) => stories.filter((story) => story.category === name);

before(async () => {
  site = await startStaticServerBound(path.join(process.cwd(), "out"), 4185);
  browser = await chromium.launch();
  stories = await (await fetch(`${site.url}/search-index.json`)).json();
});

after(async () => {
  await browser?.close();
  if (site) await stopStaticServer(site.server);
});

async function open(route, width = 1440) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(15_000);
  // Only the site itself: no ads or analytics from a test run.
  await page.route("**/*", (r) => (r.request().url().startsWith(site.url) ? r.continue() : r.abort()));
  await page.goto(`${site.url}${route}`, { waitUntil: "networkidle" });
  return page;
}

const chip = (page, name) => page.locator(".desk-chip", { hasText: new RegExp(`^${name} \\d+$`) });
const title = (page) => page.locator("main h1").textContent();
const tiles = (page) =>
  page.$$eval(".archive-grid a", (links) =>
    links.map((link) => ({
      slug: link.getAttribute("href").split("/").pop(),
      text: link.textContent,
    })),
  );
const months = (page) =>
  page.$$eval(".month-button", (buttons) =>
    buttons.map((button) => ({
      month: button.dataset.month,
      count: Number(button.querySelector(".month-count").textContent),
      height: button.querySelector(".month-bar").getBoundingClientRect().height,
      disabled: button.disabled,
    })),
  );
const sum = (list) => list.reduce((total, { count }) => total + count, 0);
const busiest = (list) => [...list].sort((a, b) => b.count - a.count)[0];
const loadAll = async (page) => {
  const more = page.getByRole("button", { name: /^Load more/ });
  while (await more.count()) await more.click();
};
/** The banner's top edge and a category token, both as the browser computes them. */
const colors = (page, token) =>
  page.evaluate((name) => {
    const probe = document.body.appendChild(document.createElement("i"));
    probe.style.color = `var(${name})`;
    const want = getComputedStyle(probe).color;
    probe.remove();
    return [getComputedStyle(document.querySelector(".desk-banner")).borderTopColor, want];
  }, token);

test("a desk chip filters the archive and colors the banner", async () => {
  const page = await open("/blog");
  const energy = inDesk("Energy");
  assert.equal((await tiles(page)).length, 24);
  assert.equal(await chip(page, "All desks").getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("button.desk-chip").count(), new Set(stories.map((s) => s.category)).size + 1);

  await chip(page, "Energy").click();
  assert.equal(await title(page), "Energy");
  const [edge, token] = await colors(page, "--cat-energy");
  assert.equal(edge, token);
  assert.equal(new URL(page.url()).search, "?desk=energy");
  await loadAll(page);
  assert.deepEqual((await tiles(page)).map((t) => t.slug), energy.map((s) => s.slug));
  assert.equal(sum(await months(page)), energy.length, "the timeline does not follow the desk");

  // The address restores the view.
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await title(page), "Energy");
  assert.equal(await chip(page, "Energy").getAttribute("aria-pressed"), "true");

  await page.close();
});

test("a filtered view is still there after opening a story and going back", async () => {
  const page = await open("/blog");
  await chip(page, "Energy").click();
  await page.locator(".archive-grid a").first().click();
  await page.waitForURL(`**/blog/${inDesk("Energy")[0].slug}`);
  await page.goBack();
  await page.waitForURL(`${site.url}/blog?desk=energy`);
  await page.locator("main h1", { hasText: "Energy" }).waitFor();
  assert.equal(await chip(page, "Energy").getAttribute("aria-pressed"), "true");
  await page.close();
});

test("the timeline counts every story by month and filters to one", async () => {
  const page = await open("/blog");
  const all = await months(page);
  assert.equal(sum(all), stories.length);
  for (const [i, { month }] of all.entries()) {
    if (i === 0) continue;
    const next = new Date(`${all[i - 1].month}-01T00:00:00Z`);
    next.setUTCMonth(next.getUTCMonth() + 1);
    assert.equal(month, next.toISOString().slice(0, 7), "a month is missing from the timeline");
  }
  const top = busiest(all);
  for (const month of all) {
    assert.equal(month.disabled, month.count === 0, month.month);
    assert.ok(month.count === 0 ? month.height === 0 : month.height >= 3, `${month.month}: ${month.height}px`);
    assert.ok(month.height <= top.height, `${month.month} is taller than the busiest month`);
  }

  const button = page.locator(`.month-button[data-month="${top.month}"]`);
  await button.click();
  assert.equal(await button.getAttribute("aria-pressed"), "true");
  await loadAll(page);
  const found = await tiles(page);
  assert.equal(found.length, top.count);
  const label = new Date(`${top.month}-15T00:00:00Z`).toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  const inMonth = new RegExp(`${label} \\d{1,2}, ${top.month.slice(0, 4)}$`);
  for (const tile of found) assert.match(tile.text, inMonth);

  // Another filter starts at the first batch again, and a second click clears the month.
  await button.click();
  assert.equal(new URL(page.url()).search, "");
  assert.equal((await tiles(page)).length, 24);
  await page.close();
});

test("desk and month combine, and Clear filters undoes both", async () => {
  const page = await open("/blog");
  await chip(page, "Economics").click();
  const top = busiest(await months(page));
  await page.locator(`.month-button[data-month="${top.month}"]`).click();
  await loadAll(page);
  const found = await tiles(page);
  assert.equal(found.length, top.count);
  for (const tile of found) assert.match(tile.text, /^Economics/);
  await page.getByRole("button", { name: "Clear filters" }).click();
  assert.equal(new URL(page.url()).search, "");
  assert.equal((await tiles(page)).length, 24);
  await page.close();
});

test("an address the archive cannot answer is ignored or says so", async () => {
  const unknown = await open("/blog?desk=nope&month=1999-01");
  assert.equal((await tiles(unknown)).length, 24);
  assert.equal(await chip(unknown, "All desks").getAttribute("aria-pressed"), "true");
  const quiet = (await months(unknown)).find((m) => m.count === 0);
  await unknown.close();

  if (!quiet) return;
  const empty = await open(`/blog?month=${quiet.month}`);
  await empty.getByText("No stories match these filters.").waitFor();
  await empty.getByRole("button", { name: "Clear filters" }).click();
  assert.equal((await tiles(empty)).length, 24);
  await empty.close();
});

test("a desk page has its color, every story, desk links and its own timeline", async () => {
  const energy = inDesk("Energy");
  // Without scripts, as a crawler reads it.
  const html = await (await fetch(`${site.url}/category/energy`)).text();
  for (const story of energy) assert.ok(html.includes(`href="/blog/${story.slug}"`), story.slug);

  const page = await open("/category/energy");
  assert.equal(await title(page), "Energy");
  const [edge, token] = await colors(page, "--cat-energy");
  assert.equal(edge, token);
  assert.equal((await tiles(page)).length, energy.length);
  assert.equal(await page.locator('a.desk-chip[aria-current="page"]').textContent(), `Energy ${energy.length}`);
  assert.equal(sum(await months(page)), energy.length);

  const top = busiest(await months(page));
  await page.locator(`.month-button[data-month="${top.month}"]`).click();
  assert.equal((await tiles(page)).length, top.count);
  assert.equal(new URL(page.url()).search, `?month=${top.month}`);

  await chip(page, "Politics").click();
  await page.waitForURL(`${site.url}/category/politics`);
  await page.locator("main h1", { hasText: "Politics" }).waitFor();
  assert.equal((await tiles(page)).length, inDesk("Politics").length);
  await page.close();
});

test("the cards in the built page stay when its scripts start", async () => {
  for (const route of ["/blog", "/category/energy"]) {
    const page = await browser.newPage();
    await page.route("**/*", (r) => (r.request().url().startsWith(site.url) ? r.continue() : r.abort()));
    // Holds on to the first card the HTML parser puts in the page.
    await page.addInitScript(() => {
      new MutationObserver(() => {
        window.firstCard ??= document.querySelector(".archive-grid a");
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto(`${site.url}${route}`, { waitUntil: "networkidle" });
    assert.equal(await page.evaluate(() => window.firstCard?.isConnected), true, `${route} redrew its cards`);
    await page.close();
  }
});

test("the grid is dense, no headline is cut off, and nothing scrolls sideways", async () => {
  for (const [width, columns] of [[1440, 6], [1024, 4], [768, 3], [390, 2]]) {
    for (const route of ["/blog", "/category/transport-and-logistics", "/categories"]) {
      const page = await open(route, width);
      const sideways = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(sideways <= 0, `${route} at ${width}px: scrolls sideways by ${sideways}px`);
      if (route !== "/categories") {
        await loadAll(page);
        const clipped = await page.$$eval(".archive-grid a h3", (headlines) =>
          headlines
            .filter((h) => h.scrollHeight > h.clientHeight + 1 || h.scrollWidth > h.clientWidth + 1)
            .map((h) => h.textContent),
        );
        assert.deepEqual(clipped, [], `${route} at ${width}px: headlines cut off`);
        const lefts = await page.$$eval(".archive-grid a", (links) =>
          links.map((link) => Math.round(link.getBoundingClientRect().left)),
        );
        assert.equal(new Set(lefts).size, columns, `${route} at ${width}px`);
      }
      await page.close();
    }
  }
});

test("the topics page has the banner and a chip to each desk", async () => {
  const page = await open("/categories");
  assert.equal(await title(page), "Topics");
  assert.equal(await page.locator(".desk-banner").count(), 1);
  assert.equal(await chip(page, "Energy").getAttribute("href"), "/category/energy");
  assert.equal(await chip(page, "All desks").getAttribute("href"), "/blog");
  await page.close();
});
