import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { FIREBALLS, RETRIEVED } from "../fireballs.data.ts";
import {
  coordinates,
  dayOf,
  energyShare,
  isLocated,
  largest,
  median,
  repeats,
  totalKt,
  yearCounts,
  yearOf,
} from "../fireballs.stats.ts";
import { longDate } from "../great-earthquakes.stats.ts";

const num = (value: number) => Math.round(value).toLocaleString("en-US");
const percent = (part: number) => Math.round(100 * part);

const total = FIREBALLS.length;
const first = FIREBALLS[0];
const last = FIREBALLS[total - 1];
const top = largest(FIREBALLS, 10);
const [biggest, second] = top;
const ratio = Math.round(biggest[3] / second[3]);
const topShare = percent(energyShare(FIREBALLS, 1));
const topTen = percent(energyShare(FIREBALLS, 10));
const middle = median(FIREBALLS.map((f) => f[3]));
const tenUp = FIREBALLS.filter((f) => f[3] >= 10).length;

const located = FIREBALLS.filter(isLocated);
const unlocated = total - located.length;
const north = located.filter((f) => f[1]! > 0).length;
const south = located.filter((f) => f[1]! < 0).length;
const latitudes = located.map((f) => f[1]!);
const OLD = 2010;
const oldUnlocated = FIREBALLS.filter((f) => !isLocated(f) && yearOf(f) < OLD).length;

const altitudes = FIREBALLS.flatMap((f) => (f[4] === null ? [] : [f[4]]));
const speeds = FIREBALLS.flatMap((f) => (f[5] === null ? [] : [f[5]]));

const SETTLED = 1994;
const early = FIREBALLS.filter((f) => yearOf(f) < SETTLED).length;
const fullYears = yearCounts(FIREBALLS).filter((y) => y.year >= SETTLED && y.year < yearOf(last));
const fewest = Math.min(...fullYears.map((y) => y.count));
const most = Math.max(...fullYears.map((y) => y.count));
const twins = repeats(FIREBALLS);

claim(dayOf(biggest) === "2013-02-15" && Math.abs(biggest[1]! - 55) < 1 && Math.abs(biggest[2]! - 61) < 1, "the biggest is the 2013 Chelyabinsk fireball");
claim(ratio >= 5, "the biggest dwarfs every other");
claim(energyShare(FIREBALLS, 1) > 1 / 3, "the biggest holds more than a third of the energy");
claim(Math.abs(north - south) < 0.05 * located.length, "north and south are almost evenly split");
claim(oldUnlocated > 0.8 * unlocated, "the location gaps are mostly older");
claim(early < 10, "the first years have only a handful");

const topRows = top
  .map((f) => `| ${longDate(dayOf(f))} | ${coordinates(f)} | ${num(f[3])} | ${f[4] === null ? "not reported" : `${f[4].toFixed(1)} km`} |`)
  .join("\n");

const content = `
NASA's Center for Near Earth Object Studies (CNEOS) publishes a list of fireballs, the exceptionally bright meteors, recorded by US government sensors. When we downloaded it on ${longDate(RETRIEVED)}, it had **${num(total)} entries**, dated ${longDate(dayOf(first))} to ${longDate(dayOf(last))}. Press play above to watch them arrive year by year, or tap a point to read its record.

## One fireball stands alone

The list gives each event an estimated impact energy in kilotons (kt). One kiloton is the energy of a thousand tons of TNT. Half of the entries are ${middle} kt or less, and only ${tenUp} reach 10 kt.

Then there is ${longDate(dayOf(biggest))}. The fireball over Chelyabinsk, in Russia, is listed at **${num(biggest[3])} kt**, about **${ratio} times** the next largest. By itself it holds **${topShare}%** of all the estimated energy on the list, out of ${num(totalKt(FIREBALLS))} kt in total. The ten largest together hold ${topTen}%.

| Date (UTC) | Location | Impact energy (kt) | Altitude |
| --- | --- | ---: | ---: |
${topRows}

## Where they turn up

Of the ${num(total)} entries, ${num(located.length)} come with a location. Those split almost evenly between the hemispheres, **${num(north)} north of the equator and ${num(south)} south** of it, and reach from ${Math.abs(Math.min(...latitudes)).toFixed(0)}°S to ${Math.max(...latitudes).toFixed(0)}°N.

## How high and how fast

A record's position, altitude and speed describe the moment the fireball was brightest. The middle altitude, among the ${num(altitudes.length)} entries that give one, is ${median(altitudes)} km. The middle speed, among the ${num(speeds.length)} that give one, is ${median(speeds)} km per second.

## Read the map with care

**This is not every fireball.** CNEOS says the list is not meant to be complete and that only the brightest fireballs are noted. A blank patch of the map does not mean nothing happened there.

**${num(unlocated)} entries have no location.** They count in the totals and the yearly bars but cannot be drawn. The gaps are mostly older: ${num(oldUnlocated)} of them date from before ${OLD}.

**The bars are not a trend in the sky.** Only ${early} entries date from before ${SETTLED}. From ${SETTLED} through ${yearOf(last) - 1}, a year has had between ${fewest} and ${most}. A count can depend on what was detected and what was released, so it cannot show whether fireballs are becoming more or less common. The latest entry in our download is from ${longDate(dayOf(last))}, so ${yearOf(last)} is not a full year.

## Method and limits

We took every record from the CNEOS Fireball Data API. CNEOS calculates impact energy from the light each event gave off, using a formula from observations, so treat the figures as estimates. ${twins === 0 ? "" : `${twins === 1 ? "One entry repeats" : `${twins} entries repeat`} the clock time, position and energy of another on a different date; we have kept the list as published. `}The list is updated over time, so a later download can differ. The map outline is from Natural Earth.

Sources:

[CNEOS]: NASA/JPL Center for Near Earth Object Studies, Fireball and Bolide Data https://cneos.jpl.nasa.gov/fireballs/
[JPL API]: Jet Propulsion Laboratory, Fireball Data API https://ssd-api.jpl.nasa.gov/doc/fireball.html
[Natural Earth]: 1:110m land polygons, public domain https://www.naturalearthdata.com/
`;

export const post: Post = {
  id: "fireball-map-us-government-sensors",
  slug: "fireball-map-us-government-sensors",
  title: `${num(total)} Fireballs Lit Up the Sky. One Dwarfs Every Other on the List`,
  excerpt: `Every fireball on NASA's public list, on one glowing map. The 2013 blast over Russia is about ${ratio} times the next largest.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/thumbs/fireball-map-us-government-sensors.jpg",
  imageAlt: `Illustration: a dark globe scattered with glowing orange points and one huge flare over Russia, with "${ratio}X", how many times more energy the biggest fireball had than the next`,
  publishedAt: "2026-12-24T14:00:00Z",
  visualization: "story-fireballs",
  format: "data-story",
  tags: ["fireballs", "meteors", "NASA", "world map"],
  keyPoints: [
    `NASA's public list has ${num(total)} fireballs recorded by US government sensors; it is not complete.`,
    `The 2013 Chelyabinsk fireball holds ${topShare}% of all the estimated energy on the list.`,
    `${num(unlocated)} entries have no location and are missing from the map.`,
  ],
};
