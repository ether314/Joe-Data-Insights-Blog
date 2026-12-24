import type { Post } from "@/types/post";
import { ANNUAL, AVERAGE, CAUSES, RETRIEVED, TO_DATE } from "../wildfire.data";
import { claim, mdTable } from "./util";

const now = TO_DATE[TO_DATE.length - 1];
const earlier = TO_DATE.slice(0, -1);
const [month, dayOfMonth] = now.through.split("/").map(Number);
const THROUGH = `${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][month - 1]} ${dayOfMonth}`;
const millions = (v: number) => (v / 1e6).toFixed(1);
const count = (v: number) => v.toLocaleString("en-US");
const average = (from: number, to: number, key: "fires" | "acres") => {
  const v = ANNUAL.filter((r) => r.year >= from && r.year <= to);
  return v.reduce((s, r) => s + r[key], 0) / v.length;
};
const perFire = (from: number, to: number) => Math.round(average(from, to, "acres") / average(from, to, "fires"));
// Four ten-year blocks with no gap, ending in the last complete year.
const PERIODS: [number, number][] = [[1986, 1995], [1996, 2005], [2006, 2015], [2016, 2025]];
const bigger = ANNUAL.filter((r) => r.acres > now.acres).sort((a, b) => b.acres - a.acres);
const acresAbove = Math.round((now.acres / AVERAGE.acres - 1) * 100);
const firesAbove = Math.round((now.fires / AVERAGE.fires - 1) * 100);
const recentCauses = CAUSES.filter((c) => c.year >= 2016);
const humanShare = Math.round((100 * recentCauses.reduce((s, c) => s + c.human, 0)) / recentCauses.reduce((s, c) => s + c.human + c.lightning, 0));
const low = recentCauses.length ? Math.min(...ANNUAL.slice(-10).map((r) => r.acres)) : 0;
const high = Math.max(...ANNUAL.slice(-10).map((r) => r.acres));

const prior = TO_DATE[TO_DATE.length - 2];
const decadeTable = () => mdTable(
  ["Year", "Acres burned", "Fires", "Acres per fire"],
  ANNUAL.slice(-10).reverse().map((r) => [String(r.year), count(r.acres), count(r.fires), String(Math.round(r.acres / r.fires))]),
);
const priorFull = ANNUAL.find((r) => r.year === prior.year)!;
const meanOf = (key: "fires" | "acres") => earlier.filter((r) => r.year >= AVERAGE.from).reduce((s, r) => s + r[key], 0) / (AVERAGE.to - AVERAGE.from + 1);
const meanFires = meanOf("fires");
const meanAcres = meanOf("acres");
const finals = earlier.map((r) => ({ toDate: r, full: ANNUAL.find((a) => a.year === r.year)! }));
const gapFires = finals.map((f) => f.full.fires - f.toDate.fires);
const gapAcres = finals.map((f) => f.full.acres - f.toDate.acres);
const toDateTable = mdTable(
  [`January 1 to ${THROUGH}`, "Fires", "Acres burned"],
  [...[...TO_DATE].reverse().map((r) => [String(r.year), count(r.fires), count(r.acres)]), [`Center's stated ${AVERAGE.from}–${AVERAGE.to} average`, count(AVERAGE.fires), count(AVERAGE.acres)]],
);
const periodTable = mdTable(
  ["Years", "Average fires a year", "Average acres a year", "Acres per fire"],
  PERIODS.map(([a, b]) => [`${a}–${b}`, count(Math.round(average(a, b, "fires"))), `${millions(average(a, b, "acres"))} million`, String(perFire(a, b))]),
);
const topTable = mdTable(
  ["Full year", "Acres burned", "Fires"],
  bigger.map((r) => [String(r.year), count(r.acres), count(r.fires)]),
);
const causeTable = mdTable(
  ["Year", "Human-caused fires", "Lightning fires", "Human share"],
  [...CAUSES].reverse().slice(0, 6).map((c) => [String(c.year), count(c.human), count(c.lightning), `${Math.round((100 * c.human) / (c.human + c.lightning))}%`]),
);

claim(now.year === 2026 && THROUGH === "December 11", "year to date runs to December 11");
claim(AVERAGE.from === 2016 && AVERAGE.to === 2025, "ten-year average window");
claim(acresAbove >= 39 && acresAbove <= 41, "about 40% more acres than average");
claim(earlier.filter((r) => r.acres >= now.acres).map((r) => r.year).join() === "2020", "only 2020 had burned more by this date");
claim(earlier.every((r) => r.fires < now.fires), "most fires to this date in the eleven years");
claim(Math.abs(meanAcres / AVERAGE.acres - 1) < 0.01 && Math.abs(meanFires / AVERAGE.fires - 1) < 0.01, "stated average within 1% of the rows");
claim(Math.min(...gapFires) > 1500 && Math.max(...gapFires) < 15000 && Math.min(...gapAcres) < 0 && Math.min(...gapAcres) > -100000, "year to date against final");
claim(priorFull.fires > now.fires && prior.fires > AVERAGE.fires && prior.acres < AVERAGE.acres, "2025 contrast");
claim(PERIODS.every(([a, b], i) => b - a === 9 && (i === 0 || a === PERIODS[i - 1][1] + 1)) && PERIODS[3][1] === ANNUAL[ANNUAL.length - 1].year, "four ten-year blocks with no gap");
claim(PERIODS.every(([a, b], i) => i === 0 || perFire(a, b) > perFire(...PERIODS[i - 1])), "acres per fire rose each block");
claim(bigger.length === 4, "only four full years burned more");
claim(perFire(2016, 2025) > 2 * perFire(1986, 1995), "acres per fire more than doubled");
claim(average(2016, 2025, "fires") < average(1986, 1995, "fires"), "fewer fires than in the first period");
claim(humanShare > 80, "people start most fires");
claim(prior.year === 2025 && now.fires / prior.fires < 1.15 && now.acres / prior.acres > 1.8, "similar fire count, far more land than 2025");

const content = `
Wildfires in the United States had burned ${millions(now.acres)} million acres in ${now.year} through ${THROUGH}. That is ${acresAbove}% more than the average for the same dates over ${AVERAGE.from} to ${AVERAGE.to}.

The figures come from the National Interagency Fire Center, which counted ${count(now.fires)} fires over the same period, ${firesAbove}% above the ten-year average. The year is not over, so these are year-to-date numbers.

## The same dates, eleven years

${toDateTable}

The average is the Center's published figure. It differs slightly from a simple mean of the ten rows for ${AVERAGE.from} to ${AVERAGE.to}, which is about ${count(Math.round(meanFires / 100) * 100)} fires and ${(meanAcres / 1e6).toFixed(2)} million acres, and the page does not say why.

Of the years since ${TO_DATE[0].year}, only 2020 had burned more by ${THROUGH}, and none had recorded as many fires by that date. That is a same-date comparison: the ${prior.year} count later rose to ${count(priorFull.fires)} in the full-year table.

${prior.year} is a useful contrast: more fires than average by ${THROUGH}, but far less land.

Comparing to the same date matters, because year-to-date and full-year figures are not interchangeable. In the ten years from 2016 to 2025 the final fire count ran about ${count(Math.round(Math.min(...gapFires) / 100) * 100)} to ${count(Math.round(Math.max(...gapFires) / 100) * 100)} higher than the ${THROUGH} count, and final acreage ranged from slightly below to about ${count(Math.round(Math.max(...gapAcres) / 1e4) * 1e4)} acres above it. The pages do not say how much of that is late-season fire and how much is later revision.

## More fires as well as more land

By ${THROUGH}, ${now.year} had recorded ${count(now.fires)} fires, against ${count(prior.fires)} a year earlier. The acreage gap was far larger: ${millions(now.acres)} million against ${millions(prior.acres)} million.

So ${now.year} had about ${Math.round((now.fires / prior.fires - 1) * 100)}% more fires to date than ${prior.year}, but nearly twice the acreage. The average ${now.year} fire to date covered ${Math.round(now.acres / now.fires)} acres, and the average ${prior.year} fire ${Math.round(prior.acres / prior.fires)}.

This is why a count of fires is a weak guide to how bad a season was. It says how often fires started and were recorded, not how far they spread.

## Where ${now.year} sits among full years

Only ${bigger.length} complete years since 1983 burned more than ${now.year} had by ${THROUGH}.

${topTable}

Those years are all recent: the earliest is ${Math.min(...bigger.map((r) => r.year))}. The annual series starts in 1983, and the Center says it posts no official data from before then.

## Fewer fires than in the 1980s and 1990s, much more land

${periodTable}

The average fire in ${PERIODS[3][0]} to ${PERIODS[3][1]} burned ${perFire(2016, 2025)} acres, compared with ${perFire(1986, 1995)} in ${PERIODS[0][0]} to ${PERIODS[0][1]}. The number of fires did not rise between those periods. The acres did.

An average like this can be moved by a small number of very large fires, so it should not be read as the size of a typical fire. These tables do not show how fire sizes are distributed.

The early years deserve caution. The counts for 1983 and 1984 are far below the years around them. The table uses four ten-year blocks ending in ${PERIODS[3][1]}, which start in ${PERIODS[0][0]} and so leave those two years out.

## The year-to-year swings are large

Over the last ten complete years, annual acres ran from ${millions(low)} million to ${millions(high)} million. A single bad or mild year says little by itself.

That is why the averages above use ten years at a time, and why ${now.year} alone should not be read as a new normal.

## The last ten complete years

${decadeTable()}

The table shows how uneven the recent record is. A heavy year can follow a light one, and the reverse, with no steady step from one to the next.

It also shows why the choice of comparison years matters. Drop one or two of the largest and the average falls noticeably; drop the smallest and it rises.

## People start most fires

${causeTable}

Across ${recentCauses[0].year} to ${recentCauses[recentCauses.length - 1].year}, people caused ${humanShare}% of the fires in these records and lightning the rest.

The tables have no separate category for unknown causes, so the human share may include fires whose cause was not determined.

It is also a share of fires, not of land burned. Fires that start in remote places can grow large before crews reach them, so the two shares need not match.

The Center also publishes acres by cause, but in some years those figures do not add up to its own national totals. This article does not use them.

## What the numbers do not show

Acres burned is not a measure of damage. A large fire on remote range can cost little in property, while a small one at the edge of a town can destroy many homes. These tables record neither homes lost nor lives.

They also do not say why a year was severe. Drought, wind, heat, fuel on the ground, where people live and how fires are fought can all matter, and this article does not separate them.

And they are not a measure of intensity. Two fires of the same size can leave very different ground behind.

## What ${now.year} does not settle

The final total will differ from the figure here. Fires can still burn before the year closes, and agencies revise records after the season.

One large year also cannot show a trend on its own. The longer record, with its higher acreage in recent decades, is a better guide than any single season, and even it covers only about four decades, over which reporting may not be fully consistent.

Finally, a national total hides where the fires were. A season can be severe in grassland states and mild in forests, or the reverse, and these tables do not say which.

## How to read a wildfire headline

Check whether a figure counts fires or acres, since they can move in opposite directions. Check the dates, too, and whether a partial year is being set against full ones.

Then check the comparison period. A ten-year average of recent years is already high for acreage by the standard of the 1980s and 1990s, though not for the number of fires, so "above average" acreage means above a raised bar.

## How this was built

A script reads the Center's annual table, its year-to-date comparison and its counts of fires by cause. It checks that the annual series has no gaps and that the cause counts come within 0.2% of the annual totals. The data was retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

The figures are the Center's wildfire totals and do not show prescribed burns. The annual figures for 2004 leave out state lands in North Carolina.

Sources:
[NIFC-News]: National Interagency Fire Center — National Fire News, year-to-date statistics https://www.nifc.gov/fire-information/nfn
[NIFC-Annual]: National Interagency Fire Center — Total wildland fires and acres https://www.nifc.gov/fire-information/statistics/wildfires
[NIFC-Human]: National Interagency Fire Center — Human-caused wildfires https://www.nifc.gov/fire-information/statistics/human-caused
[NIFC-Lightning]: National Interagency Fire Center — Lightning-caused wildfires https://www.nifc.gov/fire-information/statistics/lightning-caused
`.trim();

export const post: Post = {
  id: "l2-wildfire",
  slug: "wildfires-burned-9-5-million-acres-in-2026",
  title: "U.S. Wildfires Had Burned 9.5 Million Acres in 2026 by December 11",
  excerpt: `Through ${THROUGH}, ${acresAbove}% more land had burned than the ten-year average for the same dates, and more than in any of the previous ten years except 2020.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-wildfires-burned-9-5-million-acres-in-2026-hero.png",
  imageAlt: "U.S. acres burned by wildfire each year since 1985, with 2026 to December 11",
  publishedAt: "2026-12-24",
  visualization: "l2-wildfire",
  format: "data-story",
  tags: ["wildfire", "climate", "land", "public safety", "NIFC"],
  keyPoints: [
    `${millions(now.acres)} million acres burned through ${THROUGH}, ${acresAbove}% above the ${AVERAGE.from}–${AVERAGE.to} average.`,
    `Only ${bigger.length} complete years since 1983 burned more.`,
    `Acres per fire: ${perFire(1986, 1995)} in 1986–1995, ${perFire(2016, 2025)} in 2016–2025.`,
    `People caused ${humanShare}% of fires from 2016 to 2025.`,
  ],
};
