import type { Post } from "@/types/post";
import { ANNUAL, BIG_BATCHES, FACILITIES, HEADLINE, METHODS, RETRIEVED } from "../exoplanets.data";
import { claim, mdTable, num, share } from "./util";

const LIGHT_YEARS = 3.2616;
const method = (name: string) => METHODS.find((m) => m.name === name)!;
const transit = method("Transit");
const rv = method("Radial Velocity");
const lensing = method("Microlensing");
const imaging = method("Imaging");
const LABEL: Record<string, string> = { Transit: "Transit", "Radial Velocity": "Radial velocity", Microlensing: "Microlensing", Imaging: "Direct imaging", Other: "All others" };
const period = (days: number | null) => (days === null ? "n/a" : days < 1000 ? `${days.toFixed(days < 20 ? 1 : 0)} days` : `${(days / 365.25).toFixed(0)} years`);
const distance = (parsecs: number | null) => (parsecs === null ? "n/a" : `${num(Math.round(parsecs * LIGHT_YEARS))} light-years`);
const total = HEADLINE.planets;
const year = (y: number) => ANNUAL.find((a) => a.year === y)!;
const [b2014, b2016] = BIG_BATCHES;
const kepler = FACILITIES.find((f) => f.name === "Kepler")!;
const k2 = FACILITIES.find((f) => f.name === "K2")!;
const tess = FACILITIES.find((f) => f.name.includes("TESS"))!;
const thisYear = Number(RETRIEVED.slice(0, 4));

const through = (last: number, key: "total" | "Transit" | "Radial Velocity") => ANNUAL.filter((a) => a.year <= last).reduce((s, a) => s + a[key], 0);
const early = 2009;

claim(imaging.periodMax! > 365.25 * 1000 && imaging.periodMin! > 365.25, "imaged periods run from years to thousands of years");
claim(through(early, "Radial Velocity") > 3 * through(early, "Transit"), "radial velocity led before 2010");
claim(through(early, "total") < total / 10, "fewer than a tenth were found by 2009");

claim(transit.planets / total > 0.72 && transit.planets / total < 0.76, "about three quarters by transit");
claim(transit.periodDays! < 10 && rv.periodDays! > 30 * transit.periodDays!, "transit planets have far shorter periods");
claim(transit.distanceParsecs! > 8 * rv.distanceParsecs!, "transit planets are much farther than radial velocity planets");
claim(lensing.distanceParsecs! > transit.distanceParsecs! * 5, "microlensing reaches farthest");
claim(rv.radiusKnown / rv.planets < 0.05, "few radial velocity planets have measured radii");
claim(b2014.largestRefPlanets / b2014.planets > 0.8 && b2016.largestRefPlanets / b2016.planets > 0.8, "one paper dominates 2014 and 2016");
claim((kepler.planets + k2.planets + tess.planets) / total > 0.6, "three missions found most");
claim(thisYear === 2026 && year(2026).total > year(2025).total, "2026 has already passed 2025");

const methodTable = mdTable(
  ["Method", "Planets", "Median orbit", "Median distance"],
  METHODS.map((m) => [LABEL[m.name], num(m.planets), period(m.periodDays), distance(m.distanceParsecs)]),
);
const yearTable = mdTable(
  ["Year", "All", "Transit", "Radial velocity", "Other methods"],
  [2010, 2014, 2016, 2018, 2021, 2023, 2024, 2025, 2026].map((y) => [y === thisYear ? `${y} (to date)` : y, num(year(y).total), num(year(y).Transit), num(year(y)["Radial Velocity"]), num(year(y).total - year(y).Transit - year(y)["Radial Velocity"])]),
);
const facilityTable = mdTable(
  ["Observatory or mission", "Planets"],
  FACILITIES.slice(0, 8).map((f) => [f.name.replace("Transiting Exoplanet Survey Satellite (TESS)", "TESS"), num(f.planets)]),
);

const content = `
The NASA Exoplanet Archive listed ${num(total)} confirmed planets around other stars when we retrieved it. ${num(transit.planets)} of them, ${share(transit.planets, total)}%, were found by watching a star dim as a planet passed in front of it. That one technique shapes much of what the list appears to say about other worlds.

## Ways of finding a planet

The **transit** method looks for tiny dips in a star's light caused by a planet crossing in front of it. It can only work when the planet passes between the star and us.

The **radial velocity** method watches a star wobble. A planet's gravity tugs the star back and forth, and the motion shows up in its light.

**Microlensing** uses the way gravity bends light: a star and its planet briefly magnify a more distant star. **Direct imaging** takes a picture of the planet itself.

## The order has flipped

Of the planets dated ${early} or earlier, ${num(through(early, "Radial Velocity"))} were found by radial velocity and ${num(through(early, "Transit"))} by transit, out of ${num(through(early, "total"))} in all. Fewer than one in ten of today's confirmed planets had been announced by then. The picture of a typical known planet has changed as the leading method changed, which is worth remembering when an older book or article describes what planets are usually like.

## Each method finds its own kind of planet

${methodTable}

The middle planet found by transit goes round its star in ${period(transit.periodDays)}. For radial velocity the middle figure is ${period(rv.periodDays)}. Planets found by imaging are slower still: those with a known period take from about ${Math.round(imaging.periodMin! / 365.25)} years to many thousands of years.

These gaps do not mean the galaxy contains distinct families sorted this way. A planet on a short orbit crosses its star often, so a survey sees several dips quickly. A planet on a long orbit crosses rarely. A planet close to its star is also more likely to line up with our view in the first place. Imaging works best for large planets far from the glare of their stars.

The medians for orbit use only planets with a known period. For microlensing that is ${num(lensing.periodKnown)} of ${num(lensing.planets)}, and for imaging ${num(imaging.periodKnown)} of ${num(imaging.planets)}, so those two figures are weak. Imaged planets without a listed period are likely to include many very distant ones with very long orbits, so the imaging figure may well be too low.

## Near and far

Distance differs just as much. The median radial velocity planet is ${distance(rv.distanceParsecs)} away, the median transit planet ${distance(transit.distanceParsecs)}, and the median microlensing planet ${distance(lensing.distanceParsecs)}. A map of known planets is partly a map of where each kind of survey looked and how far it could see.

## Three missions found most of them

${facilityTable}

Kepler, its follow-on mission K2 and the Transiting Exoplanet Survey Satellite, known as TESS, together account for ${num(kepler.planets + k2.planets + tess.planets)} planets. All three used the transit method. NASA describes Kepler as staring at one small patch of sky holding 150,000 stars for four years.

## The spikes are announcements, not events

${yearTable}

The totals for 2014 and 2016 stand far above their neighbors. In the archive, ${num(b2014.largestRefPlanets)} of the ${num(b2014.planets)} planets dated 2014 cite one paper, ${b2014.largestRef}. For 2016, ${num(b2016.largestRefPlanets)} of ${num(b2016.planets)} cite ${b2016.largestRef}. The discovery year records when a planet was announced as confirmed, and confirmations can arrive in large batches from data collected earlier.

The same caution applies to the current year. The ${thisYear} count of ${num(year(thisYear).total)} has already passed ${num(year(2025).total)} for 2025, but it reflects what had entered the archive by ${RETRIEVED}.

## Sizes are not always measured

A transit shows how much of a star's light is blocked, which gives the planet's size relative to the star. Radial velocity gives an estimate of mass, not size.

The archive's combined table fills some missing sizes by calculating them from mass. We left those ${num(HEADLINE.radiusCalculated)} calculated values out, and counted a size only for planets seen to transit. Of ${num(rv.planets)} radial velocity planets, only ${num(rv.radiusKnown)} have a size measured that way. Any chart of planet sizes is therefore mostly a chart of transiting planets.

Among planets with a size measured from a transit, ${num(HEADLINE.earthSize)} are no more than a quarter wider than Earth. Size alone says nothing about temperature, air or water.

## Reading a planet chart

Before drawing a conclusion from a plot of exoplanets, look for the method behind the points. A cluster of small planets on tight orbits is what a transit survey is good at finding. An empty region is often a place no method can yet reach: a small planet on an orbit of many years is hard to catch, and among these methods microlensing is the one that reaches it at all often. Blank space on such a chart is not evidence of blank space in the galaxy.

Then check what was measured. A size from a transit, a mass from a wobble and a size estimated from mass or brightness are three different things, and charts do not always mark which is which.

## What the list is good for

It is a record of detections. It is not a sample of all planets. To estimate how common a kind of planet is, astronomers have to correct for the chance that a survey would have missed it, which depends on the method, the star and how long anyone watched.

So a sentence such as "most known planets orbit closer to their star than Earth does" can be true and still say more about telescopes than about planets. The phrase to watch for is "known".

## What these figures cannot tell us

They do not give the number of planets in the galaxy, or the share of stars with a planet like Earth. Medians hide a wide spread within each method. The archive is updated as new papers appear and as earlier claims are revised, so counts change.

## How this was built

A script queries the archive's composite planet table for the discovery year, method, observatory, orbit, size and distance of every confirmed planet. Distances are converted at 3.26 light-years to the parsec. The article's figures and charts are generated from that file, retrieved on December 23, 2026.

Sources:
[NASA-Archive]: NASA Exoplanet Archive — Planetary Systems Composite Parameters https://exoplanetarchive.ipac.caltech.edu/docs/pscp_about.html
[NASA-Methods]: NASA Science — How We Find and Classify Exoplanets https://science.nasa.gov/exoplanets/how-we-find-and-characterize/
`.trim();

export const post: Post = {
  id: "l2-how-exoplanets-were-found",
  slug: "how-exoplanets-were-found",
  title: `${num(total)} Exoplanets, Mostly Found One Way`,
  excerpt: `${share(transit.planets, total)}% of confirmed planets were found by the transit method, and that shapes what the list seems to say: short orbits, distant stars and batch announcements.`,
  content,
  category: "Technology",
  themeId: "measurement-science",
  imageUrl: "/images/technology-how-exoplanets-were-found-hero.png",
  imageAlt: "Confirmed exoplanets per year by discovery method, dominated by transit detections",
  publishedAt: "2026-12-23",
  visualization: "l2-exoplanets",
  format: "data-story",
  tags: ["exoplanets", "astronomy", "NASA", "selection bias", "space"],
  keyPoints: [
    `${num(transit.planets)} of ${num(total)} confirmed planets were found by transit.`,
    `The median transit orbit is ${period(transit.periodDays)}; for radial velocity it is ${period(rv.periodDays)}.`,
    "The 2014 and 2016 spikes come largely from one paper each.",
    "Many listed planet sizes are calculated, not measured.",
  ],
};
