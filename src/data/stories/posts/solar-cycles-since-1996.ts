import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { CYCLE_STARTS, MONTHLY, RETRIEVED, SOURCE_URL } from "../sunspots.data.ts";
import {
  averageBetween,
  lastT,
  longMonth,
  monthsAhead,
  monthsBetween,
  recentPoints,
  sharedFrom,
  smoothedPeak,
  splitCycles,
} from "../sunspots.stats.ts";
import { longDate } from "../great-earthquakes.stats.ts";

const one = (value: number) => value.toFixed(1);
const percent = (ratio: number) => Math.round(100 * ratio);

const cycles = splitCycles(MONTHLY, CYCLE_STARTS);
const [c23, c24, c25] = cycles;
const [peak23, peak24, peak25] = cycles.map(smoothedPeak);
const from = sharedFrom(cycles);
const age = lastT(c25);
const [avg23, avg24, avg25] = cycles.map((c) => averageBetween(c, from, age) as number);
const over24 = percent(peak25.smoothed / peak24.smoothed - 1);
const under23 = percent(1 - peak25.smoothed / peak23.smoothed);
const lead = monthsAhead(c25, c24, from);
const latest = c25.points[c25.points.length - 1];
const lastSmoothed = c25.points[c25.points.length - 1 - recentPoints(c25).length];
const offPeak = percent(1 - (lastSmoothed.smoothed as number) / peak25.smoothed);
const swing = c25.points
  .slice(1)
  .map((p, i) => ({ before: c25.points[i], after: p }))
  .reduce((a, b) => (Math.abs(b.after.observed - b.before.observed) > Math.abs(a.after.observed - a.before.observed) ? b : a));

claim(cycles.length === 3 && c25.number === 25, "the file covers cycles 23, 24 and 25");
claim(peak25.smoothed > peak24.smoothed && peak25.smoothed < peak23.smoothed, "cycle 25 peaked between cycles 24 and 23");
claim(peak23.t === peak24.t && peak25.t < peak23.t, "cycle 25 peaked sooner than the two before, which took equally long");
claim(avg25 > avg24 && avg25 < avg23, "cycle 25 has averaged between cycles 24 and 23 at the same age");
claim(lead.ahead > lead.compared / 2, "cycle 25 was ahead of cycle 24 in most months");
claim(offPeak > 10, "the current cycle is well off its smoothed peak");

const peakRows = cycles
  .map((c) => {
    const peak = smoothedPeak(c);
    return `| ${c.number}${c === c25 ? " (so far)" : ""} | ${longMonth(c.start)} | ${one(peak.smoothed)} | ${longMonth(peak.month)} |`;
  })
  .join("\n");

const content = `
The Sun's spots come and go on a cycle of roughly 11 years. We took the monthly sunspot number that NOAA's Space Weather Prediction Center counts itself, from ${longMonth(MONTHLY[0][0])} to ${longMonth(latest.month)}, and wound the cycles around one dial. The verdict so far: **Cycle 25, the current one, peaked ${over24}% higher than Cycle 24**, yet **${under23}% lower than Cycle 23**.

Drag the slider above to stop all three cycles at the same age.

## Three cycles, three very different peaks

A single month is noisy, so the usual measure of a cycle's peak is a 13-month average of the monthly counts. NOAA publishes that average alongside its counts.

| Cycle | Began | Peak average | Reached |
| --- | --- | ---: | --- |
${peakRows}

Cycle 25 got to its peak ${peak25.t} months after it began, sooner than the ${peak23.t} months that Cycles 23 and 24 each took.

## The same age, side by side

The fair comparison is at the same age. Cycle 25 is ${age} months past its start. Over months ${from} to ${age}, the average monthly sunspot number was:

| Cycle | Average monthly number at the same age |
| --- | ---: |
| 23 | ${one(avg23)} |
| 24 | ${one(avg24)} |
| 25 | ${one(avg25)} |

That puts the current cycle **${percent(avg25 / avg24 - 1)}% above Cycle 24** and ${percent(1 - avg25 / avg23)}% below Cycle 23 over the same stretch. Month for month, it counted more than Cycle 24 did at that age in **${lead.ahead} of ${lead.compared} months**. The comparison starts at month ${from} because NOAA's own count in this file begins ${monthsBetween(c23.start, MONTHLY[0][0])} months after Cycle 23 did.

## Where the Sun stands now

The 13-month average of Cycle 25 topped out at ${one(peak25.smoothed)} in ${longMonth(peak25.month)}. By ${longMonth(lastSmoothed.month)}, the latest month with an average, it had fallen to ${one(lastSmoothed.smoothed as number)}, down ${offPeak}%. The raw count for ${longMonth(latest.month)} was ${one(latest.observed)}.

Do not read much into any one month. The sharpest swing of this cycle took the count from ${one(swing.before.observed)} in ${longMonth(swing.before.month)} to ${one(swing.after.observed)} in ${longMonth(swing.after.month)}. A past peak also does not mean a quiet Sun: these counts say nothing about the timing or strength of any particular flare.

## Method and limits

A sunspot number is not a simple head count: each group of spots adds 10 and each spot adds 1. We use only the number NOAA's forecasters compute from their own daily reports. The official international sunspot number is a different series, kept by the World Data Center SILSO in Belgium, and it runs back to 1749. SILSO licenses it for non-commercial use only, and this site carries ads, so it is not used here. That is why this story covers three cycles rather than all of them. Do not compare the numbers on this page with international ones.

NOAA dates Cycle 24 from ${longMonth(c24.start)} and Cycle 25 from ${longMonth(c25.start)}. Cycle 23's start, ${longMonth(c23.start)}, is converted from the decimal year in NOAA's table of cycle minima, so treat it as approximate. The 13-month average needs six months on either side, so the latest six months have none. We retrieved the data on ${longDate(RETRIEVED)}; the month then in progress is left out.

Sources:

[NOAA SWPC]: Space Weather Prediction Center, observed solar cycle indices ${SOURCE_URL}
[NOAA SWPC]: Sunspots and the solar cycle https://www.swpc.noaa.gov/phenomena/sunspotssolar-cycle
[NOAA NCEI]: Table of sunspot cycle minima and maxima https://www.ngdc.noaa.gov/stp/space-weather/solar-data/solar-indices/sunspot-numbers/cycle-data/table_cycle-dates_maximum-minimum.txt
`;

export const post: Post = {
  id: "solar-cycles-since-1996",
  slug: "solar-cycles-since-1996",
  title: `Charted: The Sun's Current Cycle Peaked ${over24}% Higher Than the One Before`,
  excerpt: `Three solar cycles of NOAA sunspot counts wound around one dial. Cycle 25 beat its predecessor but stayed well short of Cycle 23.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-solar-cycles-since-1996-hero.png",
  imageAlt: "Glowing round chart on a dark background comparing sunspot numbers over solar cycles 23, 24 and 25",
  publishedAt: "2026-12-24T18:00:00Z",
  visualization: "story-sunspot-cycles",
  format: "data-story",
  tags: ["sunspots", "solar cycle", "NOAA", "space weather"],
  keyPoints: [
    `Cycle 25's 13-month average peaked at ${one(peak25.smoothed)} in ${longMonth(peak25.month)}, in NOAA's own count.`,
    `That is ${over24}% above Cycle 24's peak and ${under23}% below Cycle 23's.`,
    `Over months ${from} to ${age}, Cycle 25 averaged ${percent(avg25 / avg24 - 1)}% more than Cycle 24.`,
  ],
};
