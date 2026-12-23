import type { Post } from "@/types/post";
import { FOCUS_PASSES, HEADLINE, PASSES_BY_YEAR, SURVEY_DATA_DATE, SURVEY_YEARS } from "../asteroid-passes.data";
import { claim, mdTable, monthDay, num, share } from "./util";

const year = (y: number) => PASSES_BY_YEAR.find((p) => p.year === y)!;
const survey = (y: number) => SURVEY_YEARS.find((p) => p.year === y)!;
const now = year(HEADLINE.focusYear);
const total = now.passes;
const moreThanWeek = now.eightToThirty + now.overThirty;
const late = now.after + now.sameDay + now.oneToTwo;
const oneDayOrMore = (y: number) => share(year(y).passes - year(y).after - year(y).sameDay, year(y).passes);
const afterShare = (y: number) => share(year(y).after, year(y).passes);
const sizes = FOCUS_PASSES.map((p) => p.sizeM);
const closest = [...FOCUS_PASSES].sort((a, b) => a.km - b.km).slice(0, 8);
const nearest = closest[0];
const longKnown = FOCUS_PASSES.filter((p) => p.lead > 365).sort((a, b) => b.lead - a.lead);
const largest = FOCUS_PASSES.reduce((a, b) => (b.sizeM > a.sizeM ? b : a));
const EARTH_RADIUS_KM = 6371;
const aboveSurface = Math.round((nearest.km - EARTH_RADIUS_KM) / 100) * 100;
const latest = survey(HEADLINE.focusYear);

claim(HEADLINE.passes === total && FOCUS_PASSES.length === total, "pass totals agree");
claim(HEADLINE.lateCount === late, "late count");
claim(longKnown.length === 2, "exactly two passes were on record more than a year ahead");
claim(HEADLINE.over25m === 1 && largest.sizeM > 25, "one object above 25 m");
claim(afterShare(2015) - afterShare(HEADLINE.focusYear) > 15, "after share fell since 2015");
claim(year(2025).passes >= total, "2026 has not passed 2025");
claim(oneDayOrMore(HEADLINE.focusYear) > oneDayOrMore(2015), "share seen a day ahead rose since 2015");
claim(Math.abs(oneDayOrMore(HEADLINE.focusYear) - 50) <= 3, "about half seen a day or more ahead");
claim(closest.filter((p) => p.sizeM < HEADLINE.medianSizeM).length >= 4, "several of the closest are small");

const trendYears = [2015, 2018, 2020, 2022, 2024, 2025, HEADLINE.focusYear];

const warningTable = mdTable(
  ["First observation on record", "Passes in 2026", "Share"],
  [
    ["After the day of closest approach", now.after, `${share(now.after, total)}%`],
    ["The same day", now.sameDay, `${share(now.sameDay, total)}%`],
    ["1 to 2 days before", now.oneToTwo, `${share(now.oneToTwo, total)}%`],
    ["3 to 7 days before", now.threeToSeven, `${share(now.threeToSeven, total)}%`],
    ["More than a week before", moreThanWeek, `${share(moreThanWeek, total)}%`],
  ],
);

const trendTable = mdTable(
  ["Year", "Recorded passes", "First seen after", "Seen at least a day before"],
  trendYears.map((y) => [y === HEADLINE.focusYear ? `${y} (to Dec 22)` : y, year(y).passes, `${afterShare(y)}%`, `${oneDayOrMore(y)}%`]),
);

const closestTable = mdTable(
  ["Object", "Date (2026)", "Distance from Earth's center", "Estimated size", "First observed"],
  closest.map((p) => [
    p.des,
    monthDay(p.date),
    `${num(p.km)} km`,
    `${p.sizeM} m`,
    p.lead < 0 ? `${-p.lead} day${p.lead === -1 ? "" : "s"} after` : p.lead === 0 ? "Same day" : `${p.lead} day${p.lead === 1 ? "" : "s"} before`,
  ]),
);

const content = `
Between January 1 and December 22, 2026, ${total} known asteroids came closer to Earth than the Moon is. For ${now.after} of them, the first observation on record is dated after the day of closest approach. They were found on the way out.

That sounds alarming, and it deserves a careful reading. Most of these objects are small. The figures come from NASA's Jet Propulsion Laboratory, which computes close approaches for every catalogued near-Earth object, and they say more about how well we see than about how often Earth is in danger.

## What counts as closer than the Moon

The yardstick is one lunar distance, or 1 LD: 384,400 kilometers, about 238,855 miles. JPL lists close-approach distances to the center of the Earth, so every distance here is measured that way.

The passes are spread through that radius. ${HEADLINE.insideGeo} of the 2026 objects came inside the geostationary ring, about 42,164 kilometers from Earth's center, where many weather and communications satellites sit. The closest, ${nearest.des} on ${monthDay(nearest.date)}, passed ${num(nearest.km)} kilometers from the center, roughly ${num(aboveSurface)} kilometers above the ground. It is estimated at about ${nearest.sizeM} meters across. None of the ${total} objects in this list reached the surface.

The distances themselves are well constrained. For ${HEADLINE.certainWithinLd} of the ${total} passes, even the far end of JPL's uncertainty range stays within about one lunar distance.

## Most are seen late, or only as they leave

For each object, we compared the date of closest approach with the date of the earliest observation used to compute its orbit.

${warningTable}

Add the first three rows and ${late} of the ${total}, or ${share(late, total)}%, had no record more than two days before they arrived. Only ${moreThanWeek} were on record more than a week ahead.

Two of those are not short-notice finds at all. ${longKnown[0].des} had first been observed about ${Math.round(longKnown[0].lead / 365.25)} years before this pass, and ${longKnown[1].des} about ${num(longKnown[1].lead)} days before. Once an object has a good orbit, later visits can be predicted well in advance. The hard one is the first.

Two cautions apply to the table. The "same day" group can fall on either side of closest approach, because we compare calendar dates rather than hours. And the earliest observation is not always the moment of discovery: astronomers sometimes find an object in older images after it has been reported. That can only make the warning look longer than it was, so the late share is best read as a floor.

## These are mostly small objects

Nobody measured most of these rocks directly. Size is inferred from absolute magnitude, a measure of brightness, together with an assumed reflectivity called albedo. We use an albedo of 0.14 as a middle assumption. On that basis the median object in the 2026 list is about ${HEADLINE.medianSizeM} meters across. If the surfaces were dark, with an albedo of 0.05, the median would be about ${HEADLINE.medianSizeHighM} meters; if bright, at 0.25, about ${HEADLINE.medianSizeLowM} meters. NASA's Center for Near Earth Object Studies (CNEOS) also notes that the brightness figure itself is typically uncertain by about half a magnitude.

${sizes.filter((s) => s >= 10).length} of the ${total} are estimated at 10 meters or more. Only one, ${largest.des}, is estimated above 25 meters, at about ${Math.round(largest.sizeM)} meters. Under the dark-surface assumption, ${HEADLINE.over25mDark} would cross that line.

The 25-meter line is NASA's rule of thumb. Space rocks smaller than that "will most likely burn up as they enter the Earth's atmosphere and cause little or no damage." It is not a promise. The object that exploded over Chelyabinsk, Russia, in 2013 was estimated at 17 to 20 meters, and its shock wave blew out windows and injured more than 1,600 people.

## Why the yearly count keeps climbing

The same database lists ${year(2000).passes} pass within one lunar distance in 2000, ${year(2010).passes} in 2010, ${year(2020).passes} in 2020 and ${year(2025).passes} in 2025. The 2026 count through December 22 is ${total}.

Nothing in these files suggests that more asteroids are arriving. What demonstrably changed is the search. CNEOS counts ${num(survey(2000).total)} near-Earth objects discovered in 2000 and ${num(survey(2025).total)} in 2025. In 2026, through its ${SURVEY_DATA_DATE.replace("2026-Dec-", "December ")} update, the largest contributors were the Catalina Sky Survey (${num(latest.Catalina)}) and Pan-STARRS (${num(latest["Pan-STARRS"])}), followed by the Bok survey (${num(latest["Bok NEO Survey"])}) and ATLAS (${num(latest.ATLAS)}).

## Is warning improving?

Slowly, and unevenly. The share of recorded passes first observed only afterwards has fallen since 2015, while the share seen at least a day ahead has risen.

${trendTable}

The early years rest on few objects, so single percentages should not be pushed too far. The direction is clear enough: a larger share is now caught on the way in. It is also clear that a large share still is not. In 2026, ${afterShare(HEADLINE.focusYear)}% of recorded passes were first observed after the day of closest approach, and about half were seen a full day or more ahead.

## The closest calls of 2026

${closestTable}

Several of the closest were also the smallest, which is part of why they were seen so late. A rock a few meters wide reflects very little light until it is nearly on top of us.

## What this does not tell you

This is a count of what was observed, not of what passed by. Small objects can cross inside the Moon's distance without anyone recording them, and ground-based telescopes cannot search the daytime sky, so anything arriving from the direction of the Sun can slip through.

It is not a risk estimate either. A recorded pass is a measured miss. Sizes are estimates with wide ranges. And 2026 is not finished: these figures stop at December 22, and observations still being processed can change the most recent weeks.

## How this was built

A script queries JPL's close-approach database for every approach within one lunar distance from 2000 through December 22, 2026, and JPL's small-body database for the first observation date of each near-Earth object. Discovery totals by survey come from CNEOS. The article's figures and charts are generated from those files, retrieved on December 23, 2026. Warning time means the number of calendar days from first observation to closest approach.

Sources:
[JPL-CAD]: NASA/JPL — SBDB Close-Approach Data API https://ssd-api.jpl.nasa.gov/doc/cad.html
[JPL-SBDB]: NASA/JPL — Small-Body Database Query API, first observation dates https://ssd-api.jpl.nasa.gov/doc/sbdb_query.html
[CNEOS-Surveys]: CNEOS — Near-Earth object discovery statistics by survey https://cneos.jpl.nasa.gov/stats/site_all.html
[CNEOS-Size]: CNEOS — Asteroid size estimator and its limitations https://cneos.jpl.nasa.gov/tools/ast_size_est.html
[NASA-Facts]: NASA Science — Asteroid fast facts https://www.nasa.gov/solar-system/asteroids/asteroid-fast-facts/
[NASA-2013]: NASA — Five years after the Chelyabinsk meteor https://www.nasa.gov/solar-system/five-years-after-the-chelyabinsk-meteor-nasa-leads-efforts-in-planetary-defense/
`.trim();

export const post: Post = {
  id: "l2-asteroids-closer-than-the-moon",
  slug: "asteroids-closer-than-the-moon",
  title: "Asteroids Closer Than the Moon: 2026's Passes, and How Many We Saw Coming",
  excerpt: `${total} known asteroids passed inside the Moon's distance in 2026 through December 22. For ${now.after} of them, the first observation on record came only after closest approach.`,
  content,
  category: "Technology",
  themeId: "measurement-science",
  imageUrl: "/images/technology-asteroids-closer-than-the-moon-hero.png",
  imageAlt: `Chart of ${total} asteroid passes inside the Moon's distance in 2026, plotted by date and distance from Earth`,
  publishedAt: "2026-12-23",
  visualization: "l2-asteroid-passes",
  format: "data-story",
  tags: ["asteroids", "planetary defense", "NASA", "near-Earth objects"],
  keyPoints: [
    `${total} known asteroids passed within one lunar distance from January 1 to December 22, 2026.`,
    `${now.after} (${share(now.after, total)}%) were first observed after the day of closest approach; ${share(late, total)}% had no record more than two days before.`,
    `Most are small: the median is about ${HEADLINE.medianSizeM} meters, and only one is estimated above NASA's 25-meter rule of thumb.`,
    `Recorded passes rose from ${year(2010).passes} in 2010 to ${year(2025).passes} in 2025 as sky surveys expanded.`,
  ],
};
