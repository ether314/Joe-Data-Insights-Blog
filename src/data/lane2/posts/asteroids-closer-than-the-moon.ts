import type { Post } from "@/types/post";
import { FOCUS_PASSES, HEADLINE, NOT_OBSERVED, PASSES_BY_YEAR, SURVEY_DATA_DATE, SURVEY_YEARS } from "../asteroid-passes.data";
import { claim, mdTable, monthDay, num, share } from "./util";

const year = (y: number) => PASSES_BY_YEAR.find((p) => p.year === y)!;
const survey = (y: number) => SURVEY_YEARS.find((p) => p.year === y)!;
const now = year(HEADLINE.focusYear);
const total = now.passes;
const moreThanWeek = now.eightToThirty + now.overThirty;
const late = now.after + now.sameDay + now.oneToTwo;
const afterShare = (y: number) => share(year(y).after, year(y).passes);
const sizes = FOCUS_PASSES.map((p) => p.sizeM);
const closest = [...FOCUS_PASSES].sort((a, b) => a.km - b.km).slice(0, 8);
const nearest = closest[0];
const [oldOrbit, newerOrbit] = NOT_OBSERVED;
const largest = FOCUS_PASSES.reduce((a, b) => (b.sizeM > a.sizeM ? b : a));
const EARTH_RADIUS_KM = 6371;
const aboveSurface = Math.round((nearest.km - EARTH_RADIUS_KM) / 100) * 100;
const latest = survey(HEADLINE.focusYear);

claim(HEADLINE.passes === total && FOCUS_PASSES.length === total, "pass totals agree");
claim(HEADLINE.lateCount === late, "late count");
claim(NOT_OBSERVED.length === 2 && NOT_OBSERVED.every((o) => o.highLd > 1), "two passes rest on old observations and may be beyond 1 LD");
claim(HEADLINE.over25m === 1 && largest.sizeM > 25, "one object above 25 m");
claim(year(2025).passes >= total, "2026 has not passed 2025");
claim(closest.filter((p) => p.sizeM < HEADLINE.medianSizeM).length >= 4, "several of the closest are small");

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

const periods = [[2004, 2014], [2015, 2019], [2020, 2023], [2024, HEADLINE.focusYear]].map(([from, to]) => {
  const rows = PASSES_BY_YEAR.filter((p) => p.year >= from && p.year <= to);
  const sum = (key: "passes" | "after" | "sameDay") => rows.reduce((total, row) => total + row[key], 0);
  const all = sum("passes");
  return { from, to, all, after: share(sum("after"), all), sameDay: share(sum("sameDay"), all), earlier: share(all - sum("after") - sum("sameDay"), all) };
});
const [oldest, middle, ...recentPeriods] = periods;
claim(recentPeriods.every((p) => p.after < oldest.after && p.after < middle.after), "fewer first seen afterwards since 2020");
claim(recentPeriods.every((p) => p.earlier <= oldest.earlier), "no gain over 2004–2014 in the share seen on an earlier date");

const trendTable = mdTable(
  ["Years", "Recorded passes", "First seen after", "Same day", "On an earlier date"],
  periods.map((p) => [p.to === HEADLINE.focusYear ? `${p.from}–${p.to} (to Dec 22)` : `${p.from}–${p.to}`, num(p.all), `${p.after}%`, `${p.sameDay}%`, `${p.earlier}%`]),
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
NASA's close-approach records list ${total} known asteroids passing closer to Earth than the Moon between January 1 and December 22, 2026. For ${now.after} of them, the first observation on record is dated after the day of closest approach. They were found on the way out.

That sounds alarming, and it deserves a careful reading. Most of these objects are small. The figures come from NASA's Jet Propulsion Laboratory, which computes close approaches for every catalogued near-Earth object, and they say more about how well we see than about how often Earth is in danger.

## What counts as closer than the Moon

The yardstick is one lunar distance, or 1 LD: 384,400 kilometers, about 238,855 miles. JPL lists close-approach distances to the center of the Earth, so every distance here is measured that way.

The passes are spread through that radius. ${HEADLINE.insideGeo} of the 2026 objects came inside the geostationary ring, about 42,164 kilometers from Earth's center, where many weather and communications satellites sit. The closest, ${nearest.des} on ${monthDay(nearest.date)}, passed ${num(nearest.km)} kilometers from the center, roughly ${num(aboveSurface)} kilometers above the ground. It is estimated at about ${nearest.sizeM} meters across. None of the ${total} objects in this list reached the surface.

Most of the distances are well constrained. For ${HEADLINE.certainWithinLd} of the ${total} passes, even the far end of JPL's uncertainty range stays within about one lunar distance. The exceptions include two computed from old observations, described below.

## Most are seen late, or only as they leave

For each object, we compared the date of closest approach with the date of the earliest observation used to compute its orbit.

${warningTable}

Add the first three rows and ${late} of the ${total}, or ${share(late, total)}%, had no record more than two days before they arrived. Only ${moreThanWeek} were on record more than a week ahead.

Two of those are a special case. ${oldOrbit.des} and ${newerOrbit.des} were not observed on this visit. Their 2026 passes are calculated from short runs of observations that ended in ${oldOrbit.lastObserved.slice(0, 4)} and ${newerOrbit.lastObserved.slice(0, 4)}, and the uncertainty is large: ${oldOrbit.lowLd} to ${oldOrbit.highLd} lunar distances for the first, ${newerOrbit.lowLd} to ${newerOrbit.highLd} for the second. Either may in fact have gone by farther out than the Moon.

Two cautions apply to the table. The "same day" group can fall on either side of closest approach, because we compare calendar dates rather than hours. And the earliest observation is not always the moment of discovery: astronomers sometimes find an object in older images after it has been reported. That can only make the warning look longer than it was, so the late share is best read as a floor.

## These are mostly small objects

Nobody measured most of these rocks directly. Size is inferred from absolute magnitude, a measure of brightness, together with an assumed reflectivity called albedo. We use an albedo of 0.14 as a middle assumption. On that basis the median object in the 2026 list is about ${HEADLINE.medianSizeM} meters across. If the surfaces were dark, with an albedo of 0.05, the median would be about ${HEADLINE.medianSizeHighM} meters; if bright, at 0.25, about ${HEADLINE.medianSizeLowM} meters. NASA's Center for Near Earth Object Studies (CNEOS) also notes that the brightness figure itself is typically uncertain by about half a magnitude.

${sizes.filter((s) => s >= 10).length} of the ${total} are estimated at 10 meters or more. Only one, ${largest.des}, is estimated above 25 meters, at about ${Math.round(largest.sizeM)} meters. Under the dark-surface assumption, ${HEADLINE.over25mDark} would cross that line.

The 25-meter line is NASA's rule of thumb. Space rocks smaller than that "will most likely burn up as they enter the Earth's atmosphere and cause little or no damage." It is not a promise. The object that exploded over Chelyabinsk, Russia, in 2013 was estimated at 17 to 20 meters, and its shock wave blew out windows and injured more than 1,600 people.

## Why the yearly count keeps climbing

The same database lists ${year(2000).passes} pass within one lunar distance in 2000, ${year(2010).passes} in 2010, ${year(2020).passes} in 2020 and ${year(2025).passes} in 2025. The 2026 count through December 22 is ${total}.

Nothing in these files suggests that more asteroids are arriving. What demonstrably changed is the search. CNEOS counts ${num(survey(2000).total)} near-Earth objects discovered in 2000 and ${num(survey(2025).total)} in 2025. In 2026, through its ${SURVEY_DATA_DATE.replace("2026-Dec-", "December ")} update, the largest contributors were the Catalina Sky Survey (${num(latest.Catalina)}) and Pan-STARRS (${num(latest["Pan-STARRS"])}), followed by the Bok survey (${num(latest["Bok NEO Survey"])}) and ATLAS (${num(latest.ATLAS)}).

## Is warning improving?

In one respect. Grouping years together, to steady the small counts of the early period, fewer passes are now first observed only after the fact.

${trendTable}

Much of that gain went into the same-day group, which can mean only hours of notice, or none. The share first observed on an earlier calendar date is no higher than it was in ${oldest.from}–${oldest.to}. In 2026, ${afterShare(HEADLINE.focusYear)}% of recorded passes were still first observed after the day of closest approach.

## The closest calls of 2026

${closestTable}

Several of the closest were also the smallest, which is part of why they were seen so late. A rock a few meters wide reflects very little light until it is nearly on top of us.

## What this does not tell you

This is a count of what was observed, not of what passed by. Small objects can cross inside the Moon's distance without anyone recording them, and objects approaching from the direction of the Sun are typically lost in its glare, a gap NASA's planned NEO Surveyor mission is designed to help close.

It is not a risk estimate either. A recorded pass is a miss, not a hit, although for a few, computed from old observations, the distance is much less certain than a single figure suggests. Sizes are estimates with wide ranges. And 2026 is not finished: these figures stop at December 22, and observations still being processed can change the most recent weeks.

## How this was built

A script queries JPL's close-approach database for every approach within one lunar distance from 2000 through December 22, 2026, and JPL's small-body database for the first observation date of each near-Earth object. Discovery totals by survey come from CNEOS. The article's figures and charts are generated from those files, retrieved on December 23, 2026. Warning time means the number of calendar days from first observation to closest approach.

Sources:
[JPL-CAD]: NASA/JPL — SBDB Close-Approach Data API https://ssd-api.jpl.nasa.gov/doc/cad.html
[JPL-SBDB]: NASA/JPL — Small-Body Database Query API, first observation dates https://ssd-api.jpl.nasa.gov/doc/sbdb_query.html
[CNEOS-Surveys]: CNEOS — Near-Earth object discovery statistics by survey https://cneos.jpl.nasa.gov/stats/site_all.html
[CNEOS-Size]: CNEOS — Asteroid size estimator and its limitations https://cneos.jpl.nasa.gov/tools/ast_size_est.html
[NASA-Facts]: NASA Science — Asteroid fast facts https://www.nasa.gov/solar-system/asteroids/asteroid-fast-facts/
[NASA-2013]: NASA — Five years after the Chelyabinsk meteor https://www.nasa.gov/solar-system/five-years-after-the-chelyabinsk-meteor-nasa-leads-efforts-in-planetary-defense/
[CNEOS-2013]: CNEOS — Additional details on the Chelyabinsk fireball, including its size https://cneos.jpl.nasa.gov/news/fireball_130301.html
[NASA-NEOS]: NASA Science — NEO Surveyor mission https://science.nasa.gov/mission/neo-surveyor/
`.trim();

export const post: Post = {
  id: "l2-asteroids-closer-than-the-moon",
  slug: "asteroids-closer-than-the-moon",
  title: "Asteroids Closer Than the Moon: 2026's Passes, and How Many We Saw Coming",
  excerpt: `NASA lists ${total} known asteroids passing inside the Moon's distance in 2026 through December 22. For ${now.after} of them, the first observation on record came only after closest approach.`,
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
