/**
 * Story cards and the featured row. Heroes carry their own headline, so a card
 * must show the whole image and print nothing over it. Needs the built site in out/:
 *
 *   npm run build && node --test scripts/story-cards.test.mjs
 */
import assert from "node:assert/strict";
import path from "node:path";
import test, { after, before } from "node:test";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

const ROUTES = ["/", "/blog", "/categories", "/category/economics", "/blog/world-currency-pegs"];
const WIDTHS = [1440, 1024, 768, 390];

let site;
let browser;

before(async () => {
  site = await startStaticServerBound(path.join(process.cwd(), "out"), 4183);
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  if (site) await stopStaticServer(site.server);
});

async function open(route, width, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, ...options });
  // Only the site itself: no ads or analytics from a test run.
  await page.route("**/*", (r) => (r.request().url().startsWith(site.url) ? r.continue() : r.abort()));
  await page.goto(`${site.url}${route}`, { waitUntil: "load" });
  return page;
}

/** Every story link that holds a hero: how the hero is framed and what text covers it. */
const cards = (page) =>
  page.$$eval('main a[href^="/blog/"]', (links) =>
    links
      .filter((link) => link.querySelector("img"))
      .map((link) => {
        const img = link.querySelector("img");
        const box = img.getBoundingClientRect();
        const covered = [...link.querySelectorAll("h2, h3, p, span")]
          .filter((el) => el.textContent.trim())
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.left < box.right - 1 && r.right > box.left + 1 && r.top < box.bottom - 1 && r.bottom > box.top + 1;
          })
          .map((el) => el.textContent.trim().slice(0, 40));
        return {
          slug: link.getAttribute("href").split("/").pop(),
          fit: getComputedStyle(img).objectFit,
          shape: box.width / box.height,
          covered,
        };
      }),
  );

for (const width of WIDTHS) {
  test(`cards at ${width}px show the whole hero with no text over it`, async () => {
    for (const route of ROUTES) {
      const page = await open(route, width);
      const found = await cards(page);
      assert.ok(found.length > 0, `${route}: no story cards`);
      for (const card of found) {
        assert.equal(card.fit, "contain", `${route} ${card.slug}: the hero is cropped (${card.fit})`);
        assert.ok(Math.abs(card.shape - 16 / 9) < 0.03, `${route} ${card.slug}: frame is ${card.shape.toFixed(2)}`);
        assert.deepEqual(card.covered, [], `${route} ${card.slug}: text over the hero`);
      }
      const sideways = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(sideways <= 0, `${route}: scrolls sideways by ${sideways}px`);
      await page.close();
    }
  });
}

const featured = (page) =>
  page.$$eval(".featured-bento a", (links) =>
    links.map((link) => {
      const r = link.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, bottom: r.bottom };
    }),
  );

test("the featured row is one large story beside two stacked ones", async () => {
  for (const width of [1440, 1024]) {
    const page = await open("/", width);
    const [lead, top, under, ...rest] = await featured(page);
    assert.equal(rest.length, 0);
    assert.ok(lead.width > 1.8 * top.width, `${width}px: the first card is not the large one`);
    assert.ok(top.x > lead.x + lead.width, `${width}px: the others are not beside it`);
    assert.ok(Math.abs(under.x - top.x) < 1 && under.y > top.bottom, `${width}px: the others are not stacked`);
    assert.ok(Math.abs(lead.y - top.y) < 1 && Math.abs(lead.bottom - under.bottom) < 1, `${width}px: uneven edges`);
    await page.close();
  }
  const phone = await open("/", 390);
  const [lead, top, under] = await featured(phone);
  assert.ok(top.y > lead.bottom && under.y > top.bottom, "390px: the cards are not one column");
  await phone.close();
});

test("each card has its category's color on the top edge", async () => {
  const page = await open("/blog", 1440);
  const edges = await page.$$eval(".story-card", (els) =>
    els.map((el) => {
      const label = el.querySelector("h3").previousElementSibling;
      return [getComputedStyle(el).borderTopColor, getComputedStyle(label).color, getComputedStyle(el).borderTopWidth];
    }),
  );
  assert.ok(edges.length >= 6);
  for (const [edge, label, size] of edges) {
    assert.equal(edge, label);
    assert.equal(size, "3px");
  }
  await page.close();
});

test("the small cards on the topics page show the whole title", async () => {
  for (const width of [1440, 390]) {
    const page = await open("/categories", width);
    const titles = await page.$$eval('main a[href^="/blog/"] h3', (els) =>
      els.map((el) => ({ text: el.textContent.slice(0, 40), hidden: el.scrollHeight - el.clientHeight })),
    );
    assert.ok(titles.length > 0, `${width}px: no small cards`);
    // A pixel or two is a font's descenders; a clamped line is far more.
    assert.deepEqual(titles.filter((t) => t.hidden > 4).map((t) => t.text), [], `${width}px: titles cut off`);
    await page.close();
  }
});

test("hover lifts a card and zooms its hero, unless motion is reduced", async () => {
  for (const reducedMotion of ["no-preference", "reduce"]) {
    const page = await open("/blog", 1440, { reducedMotion });
    const card = page.locator(".story-card").first();
    await card.hover();
    await page.waitForTimeout(500);
    const moved = await card.evaluate((el) => [getComputedStyle(el).translate, getComputedStyle(el.querySelector("img")).scale]);
    assert.deepEqual(moved, reducedMotion === "reduce" ? ["none", "none"] : ["0px -4px", "1.025"], reducedMotion);
    await page.close();
  }
});
