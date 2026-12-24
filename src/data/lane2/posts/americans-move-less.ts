import type { Post } from "@/types/post";
import { RETRIEVED, YEARS } from "../moving.data";
import { claim, mdTable, num } from "./util";

type Row = (typeof YEARS)[number];
type Key = "movers" | "sameCounty" | "otherCounty" | "otherState" | "abroad";
const at = (year: number) => YEARS.find((r) => r.year === year)!;
const rate = (r: Row, key: Key = "movers") => (100 * r[key]) / r.population;
const pct = (r: Row, key: Key = "movers") => `${rate(r, key).toFixed(1)}%`;
const first = YEARS[0];
const last = YEARS.at(-1)!;
const top = YEARS.reduce((a, b) => (rate(b) > rate(a) ? b : a));
const early = YEARS.filter((r) => r.year <= 1971);
const earlyLow = Math.min(...early.map((r) => rate(r)));
const millions = (thousands: number) => (thousands / 1000).toFixed(1);
const drop = rate(first) - rate(last);
const localDrop = rate(first, "sameCounty") - rate(last, "sameCounty");
const DECADES = [1950, 1960, 1980, 1990, 2000, 2010] as const;
const decadeRate = (from: number, to: number) => {
  const rows = YEARS.filter((r) => r.year >= from && r.year <= to);
  return rows.reduce((a, r) => a + rate(r), 0) / rows.length;
};

const rateTable = mdTable(
  ["Survey year", "People who moved", "Share of population"],
  [1948, 1951, 1965, 1990, 2000, 2010, 2019, 2023].map((year) => [String(year), `${millions(at(year).movers)} million`, pct(at(year))]),
);
const distanceTable = mdTable(
  ["Survey year", "Within a county", "To another county, same state", "To another state", "From abroad"],
  [first.year, 1990, 2000, 2010, last.year].map((year) => {
    const r = at(year);
    return [String(year), pct(r, "sameCounty"), pct(r, "otherCounty"), pct(r, "otherState"), pct(r, "abroad")];
  }),
);
const decadeTable = mdTable(
  ["Decade", "Average share who moved"],
  DECADES.map((d) => [`${d}s`, `${decadeRate(d, d + 9).toFixed(1)}%`]),
);

claim(first.year === 1948 && last.year === 2023, "series runs 1948 to 2023");
claim(YEARS.every((r) => r.year === last.year || rate(r) > rate(last)), "latest rate is the lowest");
claim(top.year === 1951, "1951 is the high");
claim(localDrop / drop > 0.7 && localDrop / drop < 0.8, "about three quarters of the fall is local moves");
claim(earlyLow > 17.5, "the rate stayed high through 1971");
claim(!YEARS.some((r) => (r.year >= 1972 && r.year <= 1975) || (r.year >= 1977 && r.year <= 1980)), "1970s gaps");
claim(rate(at(1985)) > rate(at(1984)) + 1 && rate(at(1985)) > rate(at(1986)) + 1, "1985 stands out from its neighbors");
claim(YEARS.filter((r) => r.year > 1990).every((r) => rate(r) < rate(at(1990))), "every year after 1990 is lower");
claim(DECADES.every((d, i) => i === 0 || decadeRate(d, d + 9) < decadeRate(DECADES[i - 1], DECADES[i - 1] + 9)), "each listed decade is lower than the one before");

const content = `
In the ${last.year} Current Population Survey, ${pct(last)} of U.S. residents had lived somewhere else a year earlier. That is the lowest share in this Census Bureau series, which goes back to ${first.year}. In ${top.year} it was ${pct(top)}.

Put another way, about 1 person in ${Math.round(100 / rate(top))} moved in a typical year of the early 1950s. In the latest figures in this series it is about 1 in ${Math.round(100 / rate(last))}.

## What the survey asks

Each spring the Current Population Survey asks where people lived one year earlier. Anyone whose home was different counts as a mover, whether they went across the street or across the country. The figures cover people aged one and older. People in institutions such as prisons and nursing homes are left out, as are service members who do not live with a civilian adult. Moves from Puerto Rico and U.S. island areas count as from abroad.

The measure counts people, not moves. Someone who moved twice in a year counts once, and someone who left and came back counts as not having moved at all.

## The long decline

${rateTable}

The rate was not always falling. Through ${early.at(-1)!.year} it stayed above ${Math.floor(earlyLow)}%, and in 1990 it was still ${pct(at(1990))}. The steadier and deeper fall came after that. Single years can jump: 1985 reads ${pct(at(1985))}, well above the years on either side.

The number of movers fell too, not only the share. There were ${millions(at(1990).movers)} million in 1990 and ${millions(last.movers)} million in ${last.year}, even though the population covered had grown by about ${millions(last.population - at(1990).population)} million.

## Mostly fewer local moves

${distanceTable}

Moves within a county make up the largest group, and they have fallen the most: from ${pct(first, "sameCounty")} of the population to ${pct(last, "sameCounty")}. That accounts for about three quarters of the whole decline since ${first.year}.

Longer moves dropped too. The share who moved to another state went from ${pct(first, "otherState")} to ${pct(last, "otherState")}. In proportion that is a large fall, though it involves far fewer people than the local one.

The Census Bureau advises caution in comparing the 2000 split between local and longer moves with other years.

## Decade by decade

${decadeTable}

The 1970s are left out. The table has one-year figures for only three survey years in that decade, 1970, 1971 and 1976, so there is no full set of annual figures. The 1980s average covers 1981 to 1989. The 2020s have only a few years so far.

## What the table can and cannot say about reasons

Short moves and long moves are likely to be made for different mixes of reasons, such as housing, family and work. The historical table used here does not record any of them. It can show that local moves fell by the most, but not why.

## What could be behind it

Several explanations are often offered. The population has aged, and older people move less. Buying or selling a home has become more costly for many, and owners with low mortgage rates may stay put. Households with two earners find it harder to relocate. Remote work lets some people change jobs without changing homes, while letting others move farther.

These figures cannot separate any of these. Some are recent, while the decline has run for decades, so no recent change can explain most of it.

## Why it matters

Moving is one way people reach better jobs, schools or homes, and one way local economies adjust when work shifts from place to place. Fewer moves could mean people are more settled and content. It could also mean some are unable to go where they would like.

The same number cannot tell those two apart. It is a measure of movement, not of satisfaction or opportunity.

Businesses may feel this too. Moves often bring furniture purchases, truck rentals, utility switches and new leases or home purchases, so fewer movers likely means fewer of those occasions.

## What a lower rate does not mean

A falling move rate does not mean the country has stopped changing shape. Some places can still gain residents quickly while others lose them, because what changes a local population is the balance of arrivals, departures, births and deaths, not the total amount of moving.

Nor does it mean that each person moves only rarely over a lifetime. The figures are a snapshot of one year at a time. Young adults move far more often than people in later life, so a single national rate blends very different experiences.

It also does not show that moving has become impossible. Millions of people still change homes every year: ${millions(last.movers)} million in the ${last.year} survey. What changed is how large a part of the population they are.

## Cautions about the data

These are estimates from a sample, and small changes from one year to the next may be noise. The question wording changed in 2004, from asking about residence on March 1 of the previous year to residence one year ago.

The Census Bureau advises caution in comparing moves within a county and between counties for 2000 to 2005 with other periods. Where a year was published more than once, the first-listed version, which uses the newer population controls, is used here.

Survey years differ from calendar years. The ${last.year} figure describes moves made between the spring of ${last.year - 1} and the spring of ${last.year}. The historical table used here ends with that survey.

The Census Bureau's American Community Survey also measures moves and reports newer and higher rates. Its figures should not be mixed with this series.

## Reading the figures fairly

It is tempting to compare a single recent year with a single year long ago. The decade averages are a safer guide, since they smooth out sampling noise and one-off events. They point the same way: each decade shown had a lower average than the one shown before it.

The years around the pandemic are a reason for extra care. Arrivals from abroad were unusually low in 2021, at ${pct(at(2021), "abroad")} of the population, against ${pct(at(2019), "abroad")} in 2019.

## How this was built

A script downloads Census table A-1, reads the counts for each survey year, checks that movers and non-movers add up to the population and that the distance groups add up to all movers, and writes them out. Every rate shown is calculated from those counts. The data were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}. The series has ${num(YEARS.length)} survey years.

Sources:
[Census-A1]: U.S. Census Bureau — Table A-1, Annual Geographic Mobility Rates by Type of Movement https://www.census.gov/data/tables/time-series/demo/geographic-mobility/historic.html
`.trim();

export const post: Post = {
  id: "l2-moving",
  slug: "americans-moving-rate-record-low",
  title: `Only ${pct(last)} of Americans Had Moved, a Low in Data Back to ${first.year}`,
  excerpt: `In ${top.year} more than 1 in 5 moved in a year. In the ${last.year} survey it was about 1 in ${Math.round(100 / rate(last))}.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-americans-moving-rate-record-low-hero.png",
  imageAlt: "Share of Americans who moved in a year, falling from 1948 to 2023",
  publishedAt: "2026-12-23",
  visualization: "l2-moving",
  format: "data-story",
  tags: ["moving", "migration", "Census", "housing", "demographics"],
  keyPoints: [
    `${pct(last)} had moved in the ${last.year} Current Population Survey, against ${pct(top)} in ${top.year}.`,
    `About three quarters of the fall since ${first.year} is fewer moves within a county.`,
    `Interstate moves fell from ${pct(first, "otherState")} to ${pct(last, "otherState")}.`,
    `The table records moves, not reasons.`,
  ],
};
