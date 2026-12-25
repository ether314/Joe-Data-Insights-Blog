import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { ISC_GEM, QUAKES, RETRIEVED } from "../great-earthquakes.data.ts";
import { GREAT, decadeCounts, energyShare, largest, longDate, yearOf } from "../great-earthquakes.stats.ts";

const num = (value: number) => Math.round(value).toLocaleString("en-US");
const percent = (part: number) => Math.round(100 * part);

const total = QUAKES.length;
const great = QUAKES.filter((q) => q[4] >= GREAT).length;
const top = largest(QUAKES, 10);
const biggest = top[0];
const topThree = percent(energyShare(QUAKES, 3));
const topTen = percent(energyShare(QUAKES, 10));
const noDepth = QUAKES.filter((q) => q[3] === null);
const withDepth = total - noDepth.length;
const shallow = QUAKES.filter((q) => q[3] !== null && q[3] < 70).length;
const deep = QUAKES.filter((q) => q[3] !== null && q[3] >= 300).length;
/** East of 90°E or west of 65°W: the stretch of longitude that holds the Pacific. */
const pacific = QUAKES.filter((q) => q[2] >= 90 || q[2] <= -65).length;
const decades = decadeCounts(QUAKES);
const full = decades.filter((d) => d.decade + 9 < yearOf(QUAKES[total - 1]));
const fewest = full.reduce((a, b) => (b.total < a.total ? b : a));
const most = full.reduce((a, b) => (b.total > a.total ? b : a));

claim(topTen >= 48 && topTen <= 53, "ten quakes released about half of the energy");
claim(yearOf(QUAKES[0]) === 1900, "the catalog starts in 1900");

const decadeRows = decades
  .map((d) => `| ${d.decade}s${full.includes(d) ? "" : " (so far)"} | ${num(d.major)} | ${num(d.great)} | ${num(d.total)} |`)
  .join("\n");
const topRows = top
  .map((q) => `| ${longDate(q[0])} | ${q[5]} | ${q[4].toFixed(1)} | ${q[3] === null ? "not recorded" : `${q[3]} km`} |`)
  .join("\n");

const content = `
The U.S. Geological Survey's catalog holds **${num(total)} earthquakes of magnitude 7 or higher** from 1900 to the day we retrieved it, ${longDate(RETRIEVED)}. ${num(great)} of them reached magnitude 8, the class seismologists call "great". Press play above to watch them appear year by year, or tap a point to see what it was.

## A few giants carry most of the energy

The magnitude scale is not a ruler. Each whole step up means about 32 times as much energy, so a magnitude 9 is worth about a thousand magnitude 7s. Estimated that way, the **three biggest quakes released ${topThree}%** of all the energy in this list, and the **ten biggest released ${topTen}%**. The other ${num(total - 10)} share the rest.

The biggest of all struck on ${longDate(biggest[0])}: the ${biggest[5]}, at magnitude ${biggest[4].toFixed(1)}.

| Date | Place, as USGS names it | Magnitude | Depth |
| --- | --- | ---: | ---: |
${topRows}

## Where they strike

The points do not scatter evenly. Most trace narrow arcs around the edges of the Pacific, a looser band runs from the Mediterranean across Asia, and large parts of the map have almost none. **${percent(pacific / total)}%** of these quakes struck between 90°E and 65°W going east, the stretch of longitude that takes in the Pacific and its rim.

Most were shallow. Of the ${num(withDepth)} with a recorded depth, **${percent(shallow / withDepth)}%** started less than 70 km down, while ${percent(deep / withDepth)}% started 300 km down or deeper.

## Decade by decade

| Decade | Magnitude 7 to 7.9 | Magnitude 8 and up | All |
| --- | ---: | ---: | ---: |
${decadeRows}

Among complete decades, the ${most.decade}s had the most (${num(most.total)}) and the ${fewest.decade}s the fewest (${num(fewest.total)}). These swings are not a forecast, and a count by decade cannot say what comes next. Whether earthquakes are becoming more frequent is a separate question, which we took up in [a look at what the catalog can and cannot show](/blog/are-earthquakes-getting-more-frequent).

## Read the early years with care

Detection in the early twentieth century was far sparser than it is now. There were few seismographs, and they were unevenly spread. ${num(ISC_GEM.events)} of the events here, dated ${ISC_GEM.firstYear} to ${ISC_GEM.lastYear}, come from the ISC-GEM project, which recalculated old instrument records long after the fact. All ${num(noDepth.length)} events with no depth at all date from ${yearOf(noDepth[0])} to ${yearOf(noDepth[noDepth.length - 1])}. Some early quakes may be missing, and the magnitudes and locations of others are rougher than modern ones. Do not compare an early decade with a recent one as if both were measured the same way.

## Method and limits

We asked the USGS event service for every event typed as an earthquake, magnitude 7 and up, from January 1, 1900. That leaves out nuclear tests and other blasts. Magnitudes are rounded to one decimal before counting. The energy shares apply the standard relation (energy rises with 10 to the power of 1.5 times the magnitude) to the catalog's preferred magnitude, which is not measured the same way for every event, so read them as estimates. The last year is incomplete. USGS revises the catalog, so a later download can differ. The map outline is from Natural Earth.

Sources:

[USGS]: U.S. Geological Survey, ANSS Comprehensive Earthquake Catalog (ComCat) event service https://earthquake.usgs.gov/fdsnws/event/1/
[ISC-GEM]: International Seismological Centre, ISC-GEM Global Instrumental Earthquake Catalogue https://www.isc.ac.uk/iscgem/
[Natural Earth]: 1:110m land polygons, public domain https://www.naturalearthdata.com/
`;

export const post: Post = {
  id: "major-earthquakes-since-1900",
  slug: "major-earthquakes-since-1900",
  title: "Mapped: Ten Earthquakes Released Half the Energy of All Major Quakes Since 1900",
  excerpt: `${num(total)} earthquakes of magnitude 7 or higher on one glowing map, year by year. A handful of giants dwarf all the rest.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-major-earthquakes-since-1900-hero.png",
  imageAlt: "Dark world map centered on the Pacific, with glowing points marking every earthquake of magnitude 7 or higher since 1900",
  publishedAt: "2026-12-24T12:00:00Z",
  visualization: "story-great-earthquakes",
  format: "data-story",
  tags: ["earthquakes", "USGS", "seismology", "world map"],
  keyPoints: [
    `${num(total)} earthquakes of magnitude 7 or higher are in the USGS catalog since 1900, ${num(great)} of them magnitude 8 or higher.`,
    `The ten biggest released an estimated ${topTen}% of all their energy.`,
    `${percent(pacific / total)}% struck between 90°E and 65°W, the stretch of longitude that holds the Pacific.`,
  ],
};
