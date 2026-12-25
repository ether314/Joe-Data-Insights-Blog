/**
 * The lower half of the home page: a topic map sized by story count, then one
 * compact standards band. Needs the built site in out/:
 *
 *   npm run build && node --test scripts/home-desks.test.mjs
 */
import assert from "node:assert/strict";
import path from "node:path";
import test, { after, before } from "node:test";
import { chromium } from "playwright";
import { startStaticServerBound, stopStaticServer } from "./lib/static-server.mjs";

let site;
let browser;
/** Story count and newest post per desk, as the /categories page lists them. */
let expected;

before(async () => {
  site = await startStaticServerBound(path.join(process.cwd(), "out"), 4181);
  browser = await chromium.launch();
  const page = await open("/categories", 1280);
  expected = await page.$$eval("article", (cards) =>
    cards.map((card) => ({
      desk: card.querySelector('a[href^="/category/"]').getAttribute("href").split("/").pop(),
      count: Number(card.querySelector("p.tabular-nums").textContent),
      latest: card.querySelector('a[href^="/blog/"]')?.getAttribute("href"),
    })),
  );
  await page.close();
});

after(async () => {
  await browser?.close();
  await stopStaticServer(site?.server);
});

async function open(route, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(new URL(route, site.url).href, { waitUntil: "load" });
  return page;
}

const readTiles = (page) =>
  page.$$eval("#categories [data-desk]", (tiles) =>
    tiles.map((tile) => {
      const box = tile.getBoundingClientRect();
      const headline = tile.querySelector('a[href^="/blog/"]');
      return {
        desk: tile.dataset.desk,
        count: Number(tile.querySelector(".desk-count")?.textContent),
        latest: headline?.getAttribute("href"),
        headlineWidth: headline?.getBoundingClientRect().width ?? 0,
        area: box.width * box.height,
        spills: tile.scrollWidth > tile.clientWidth || tile.scrollHeight > tile.clientHeight,
      };
    }),
  );

test("each desk shows its story count and latest headline", async () => {
  const page = await open("/", 1440);
  const tiles = await readTiles(page);
  const pick = ({ desk, count, latest }) => ({ desk, count, latest });
  const byDesk = (a, b) => a.desk.localeCompare(b.desk);
  assert.equal(expected.length, 14);
  assert.deepEqual(tiles.map(pick).sort(byDesk), [...expected].sort(byDesk));
  await page.close();
});

test("on a wide screen, tile area follows story count", async () => {
  for (const width of [1280, 1440, 1920]) {
    const page = await open("/", width);
    const tiles = (await readTiles(page)).sort((a, b) => b.count - a.count);
    for (const [i, tile] of tiles.entries()) {
      for (const smaller of tiles.slice(i + 1)) {
        if (smaller.count === tile.count) continue;
        assert.ok(
          tile.area >= smaller.area * 0.97,
          `${width}px: ${tile.desk} (${tile.count}) is smaller than ${smaller.desk} (${smaller.count})`,
        );
      }
    }
    assert.ok(tiles[0].area > tiles.at(-1).area * 2, `${width}px: the tiles are all about one size`);
    await page.close();
  }
});

test("the wide map does not grow with the story count", async () => {
  const page = await open("/", 1440);
  const map = page.locator("#categories .topic-map");
  const before = (await map.boundingBox()).height;
  await map.evaluate((element) => {
    for (const node of [element, ...element.querySelectorAll(".topic-map-row")]) {
      for (const name of ["--map-weight", "--row-weight"]) {
        const value = node.style.getPropertyValue(name);
        if (value) node.style.setProperty(name, String(Number(value) * 4));
      }
    }
  });
  assert.ok((await map.boundingBox()).height <= before + 1, "four times the stories made the map taller");
  await page.close();
});

test("nothing is clipped or scrolls sideways, from phone to desktop", async () => {
  for (const width of [390, 640, 1024, 1280, 1440]) {
    const page = await open("/", width);
    await page.locator("#desk-standards summary").click();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `${width}px: the page is ${overflow}px too wide`);
    for (const tile of await readTiles(page)) {
      assert.equal(tile.spills, false, `${width}px: ${tile.desk} spills out of its tile`);
      assert.ok(tile.headlineWidth >= 100, `${width}px: ${tile.desk} has no room for its headline`);
    }
    await page.close();
  }
});

test("the headline opens the story and the rest of the tile opens the desk", async () => {
  const page = await open("/", 1440);
  const { desk, latest } = expected[0];
  const tile = page.locator(`#categories [data-desk="${desk}"]`);

  await tile.locator(".desk-count").click({ force: true });
  await page.waitForURL(`**/category/${desk}`);

  await page.goto(site.url, { waitUntil: "load" });
  await tile.locator(".desk-headline").click();
  await page.waitForURL(`**${latest}`);
  await page.close();
});

test("one compact band replaces the three text sections", async () => {
  const page = await open("/", 1440);
  assert.equal(await page.locator("#categories ~ section").count(), 1);
  const band = page.locator("#desk-standards");
  for (const href of ["/about", "/methodology", "/blog"]) {
    assert.ok((await band.locator(`a[href="${href}"]`).count()) > 0, `no link to ${href}`);
  }
  assert.ok((await band.boundingBox()).height < 450, "the band is not compact");
  await band.locator("summary").click();
  assert.equal(await band.getByText("We do not publish").isVisible(), true);
  await page.close();
});
