import type { Post } from "@/types/post";
import { HISTORY, HISTORY_NOTES, OVERSEAS, PROJECTION, RETRIEVED, STATES, US } from "../population.data";
import { claim, mdTable, num } from "./util";

const now = US[US.length - 1];
const before = US[US.length - 2];
const YEAR = now.year;
const us = (y: number) => US.find((r) => r.year === y)!;
const rate = (r: { change: number; previous: number }) => (100 * r.change) / r.previous;
const signed = (v: number) => (v < 0 ? `−${num(-v)}` : `+${num(v)}`);
const thousands = (v: number) => `${num(Math.round(v / 1000) * 1000)}`;
const millions = (v: number) => `${(Math.round(v / 1e5) / 10).toFixed(1)} million`;
const state = (s: (typeof STATES)[number], y = YEAR) => s.years.find((r) => r.year === y)!;
const isDc = (s: { name: string }) => s.name === "District of Columbia";
const losers = (y: number) => STATES.filter((s) => state(s, y).change < 0);
const lost = losers(YEAR);
const lostStates = lost.filter((s) => !isDc(s)).length;
const naturalDecrease = STATES.filter((s) => !isDc(s) && state(s).natural < 0).length;
const by = (key: "change" | "domestic" | "international") => [...STATES].sort((a, b) => state(a)[key] - state(b)[key]);
const growthPct = (s: (typeof STATES)[number]) => (100 * state(s).change) / s.previous;
const fastest = [...STATES].sort((a, b) => growthPct(b) - growthPct(a));
const intlLoss = STATES.filter((s) => !isDc(s) && state(s).international < 0).length;
const hist = (y: number) => HISTORY.find((r) => r.year === y)!.population;
const abroad = (y: number) => OVERSEAS.find((r) => r.year === y)!.population;
const growthAbroad = (y: number) => (100 * (abroad(y) - abroad(y - 1))) / abroad(y - 1);
const historyRates = HISTORY.slice(1).map((r, i) => ({ year: r.year, pct: (100 * (r.population - HISTORY[i].population)) / HISTORY[i].population }));
const slowest = historyRates.filter((r) => r.year !== 1918).reduce((a, b) => (b.pct < a.pct ? b : a));

const componentTable = mdTable(
  ["Year to July 1", "Births", "Deaths", "Births minus deaths", "Net international migration", "Population change"],
  US.map((r) => [String(r.year), num(r.births), num(r.deaths), signed(r.natural), signed(r.international), signed(r.change)]),
);
const rateTable = mdTable(
  ["Year to July 1", "Population on July 1", "Growth"],
  US.map((r) => [String(r.year), millions(r.population), `${rate(r).toFixed(2)}%`]),
);
const lossTable = mdTable(
  ["State", `Change in ${YEAR}`, "of which international", "of which domestic moves"],
  by("change").slice(0, 8).map((s) => [s.name, signed(state(s).change), signed(state(s).international), signed(state(s).domestic)]),
);
const gainTable = mdTable(
  ["State", `People added in ${YEAR}`, "Growth"],
  by("change").slice(-8).reverse().map((s) => [s.name, signed(state(s).change), `${growthPct(s).toFixed(1)}%`]),
);
const domesticTable = mdTable(
  ["State", "Net moves from other states"],
  [...by("domestic").slice(-4).reverse(), ...by("domestic").slice(0, 4).reverse()].map((s) => [s.name, signed(state(s).domestic)]),
);
const countTable = mdTable(
  ["Year to July 1", "States that lost population", "District of Columbia"],
  US.map((r) => [String(r.year), String(losers(r.year).filter((s) => !isDc(s)).length), losers(r.year).some(isDc) ? "lost" : "gained"]),
);

claim(YEAR === 2026 && now.international < 0, "net international migration negative in 2026");
claim(US.every((r) => r === now || rate(r) > rate(now)), "2026 is the slowest of the six years");
claim(rate(now) < slowest.pct && hist(1918) < hist(1917), "only 1918 was slower in the 1900-1999 resident series");
claim(abroad(1918) > abroad(1917), "with troops overseas, 1918 grew");
claim(growthAbroad(1919) > rate(now) && growthAbroad(1919) < slowest.pct, "with troops overseas, 1919 was slower than 1933 but faster than 2026");
claim(now.natural > before.natural && now.deaths < before.deaths && now.births < before.births, "births and deaths both fell, natural increase rose");
claim(lostStates === 17 && lost.length === 18, "17 states and D.C. lost population");
claim(state(by("change")[0]).change < 0 && by("change")[0].name === "California", "California lost the most");
claim(by("change")[STATES.length - 1].name === "Texas", "Texas added the most");
claim(fastest[0].name === "Idaho", "Idaho grew fastest");
claim(HISTORY_NOTES.lastNegative === 1954, "last negative year 1954");

const content = `
The United States added ${num(now.change)} people in the year to July 1, ${YEAR}, growth of ${rate(now).toFixed(2)}%. The Census Bureau calls it a record low.

The reason is migration. More people moved out of the country than into it, by ${num(-now.international)}. Births minus deaths supplied all of the growth, and part of it was offset.

## Where the growth went

${componentTable}

National growth has two parts: births minus deaths, and net international migration. Moves between states cancel out for the country as a whole.

In ${before.year} migration added ${thousands(before.international)} people. In ${YEAR} it subtracted ${thousands(-now.international)}. That swing is larger than the entire growth of ${YEAR}.

## Births and deaths barely moved

Births fell from ${num(before.births)} to ${num(now.births)}, and deaths fell from ${num(before.deaths)} to ${num(now.deaths)}. Deaths fell by more, so births minus deaths rose slightly.

So the slowdown from ${before.year} to ${YEAR} did not come from a change in births or deaths. It came from migration.

## A record low, with one footnote

${rateTable}

The closest rival in this decade is 2021, at ${rate(us(2021)).toFixed(2)}%, during the pandemic. The gap is small, and every new release revises the whole series back to 2020.

Census's older table for 1900 to 1999 appears to show one worse year: 1918, when the population falls. That table leaves out troops stationed overseas in 1918.

With them counted, the population rose about ${growthAbroad(1918).toFixed(1)}%, from ${millions(abroad(1917))} to ${millions(abroad(1918))}. In the table's main column, the slowest year apart from 1918 is ${slowest.year}, at ${slowest.pct.toFixed(2)}%. Counting troops overseas, 1919 was slower still, at about ${growthAbroad(1919).toFixed(1)}%. All of these are well above ${rate(now).toFixed(2)}%.

The older table uses different methods and, before 1950, leaves out Alaska and Hawaii, so treat long comparisons as approximate.

## The first negative migration since ${HISTORY_NOTES.lastNegative}

Census counts ${HISTORY_NOTES.negativeTimes} years of negative net international migration from ${HISTORY_NOTES.since} to ${YEAR}, including this one. The last time before this one was ${HISTORY_NOTES.lastNegative}, during a federal deportation campaign.

That comparison includes removals by the government. Without them, the last negative year before this one was ${HISTORY_NOTES.lastWithoutRemovals}, in the Great Depression. The ${YEAR} estimate does include removals.

"Net" matters here. The figure is arrivals minus departures, of both foreign-born and U.S.-born people. It does not say how many arrived or how many left, and it is an estimate rather than a count at the border.

## A year earlier, the projection was positive

When Census released its previous estimates in January ${YEAR}, it said that if trends continued, net international migration would be about ${num(PROJECTION.earlierInternational)} by July ${YEAR}. The estimate now is ${signed(now.international)}.

That earlier figure was a projection with a stated condition, not a forecast of policy. The gap may reflect both changes in migration and changes in how Census measures it, since the new estimates use updated methods and more data.

## More states shrank

${countTable}

${lostStates} states and the District of Columbia lost population in ${YEAR}, against ${losers(before.year).length} states the year before. Census says it is the most since 1945.

These eight states had the largest losses by number of people.

${lossTable}

The two migration columns do not add to the total change, which also includes births, deaths and a small statistical residual.

## Where growth continued

${gainTable}

${by("change")[STATES.length - 1].name} added the most people. ${fastest[0].name} grew fastest, at ${growthPct(fastest[0]).toFixed(1)}%.

Slower is the common thread. Florida added ${num(state(STATES.find((s) => s.name === "Florida")!).change)} people, against ${num(state(STATES.find((s) => s.name === "Florida")!, before.year).change)} the year before.

## Moves between states

The four largest net gains and four largest net losses:

${domesticTable}

Domestic migration reshuffles people without changing the national total. It was enough to keep several states growing while international migration shrank.

${intlLoss} states had net international migration below zero in ${YEAR}. In ${naturalDecrease} states, deaths outnumbered births.

## What Census expects next

For 2027, Census projects the population rising from ${millions(PROJECTION.start)} on January 1 to only ${millions(PROJECTION.end)} a year later. It projects declines in five of the months.

These are short-term projections, built on assumptions about births, deaths and migration. As last year's figure shows, the estimate can end up far from the projection.

## How to read a population headline

Check the dates: these years run July to July, not January to December. Check whether a change is a number or a percentage, since large states can add many people while growing slowly.

And check the release. Each year's estimates replace the last ones, so compare years only within the same release.

## How this was built

A script downloads the Census Bureau's Vintage ${YEAR} state file and its 1900 to 1999 national table, and checks that the parts add up to each change. It reads the historical counts and projections from Census articles. Data retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Census-Estimates]: U.S. Census Bureau — Vintage 2026 national and state totals and components of change https://www2.census.gov/programs-surveys/popest/datasets/2020-2026/state/totals/NST-EST2026-ALLDATA.csv
[Census-Release]: U.S. Census Bureau — Nation's Net International Migration Hits Historic Low https://www.census.gov/newsroom/press-releases/2026/net-international-migration-historic-low.html
[Census-History]: U.S. Census Bureau — Net international migration is negative for first time in 72 years https://www.census.gov/library/stories/2026/12/historic-net-international-migration.html
[Census-Slowdown]: U.S. Census Bureau — What's driving U.S. population slowdown in a volatile decade? https://www.census.gov/library/stories/2026/12/whats-driving-population.html
[Census-Previous]: U.S. Census Bureau — U.S. Population Growth Slows Due to Historic Decline in Net International Migration (January ${YEAR}) https://www.census.gov/newsroom/press-releases/2026/population-growth-slows.html
[Census-1900s]: U.S. Census Bureau — Historical national population estimates, 1900 to 1999 https://www2.census.gov/programs-surveys/popest/tables/1900-1980/national/totals/popclockest.txt
`.trim();

export const post: Post = {
  id: "l2-population",
  slug: "us-population-grew-record-low-as-net-migration-turned-negative",
  title: "U.S. Population Growth Hit a Record Low as Net Migration Turned Negative",
  excerpt: `The U.S. added ${thousands(now.change)} people in the year to July ${YEAR}. ${lostStates} states and D.C. lost population, Census estimates show.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-us-population-grew-record-low-as-net-migration-turned-negative-hero.png",
  imageAlt: "U.S. population change by year, 2021 to 2026, split into births minus deaths and net international migration",
  publishedAt: "2026-12-24",
  visualization: "l2-population",
  format: "data-story",
  tags: ["population", "Census", "migration", "states", "demographics"],
  keyPoints: [
    `Growth of ${num(now.change)} people, ${rate(now).toFixed(2)}%, in the year to July ${YEAR}.`,
    `Net international migration: ${signed(now.international)}, after ${signed(before.international)} a year earlier.`,
    `${lostStates} states and D.C. lost population.`,
    `${by("change")[STATES.length - 1].name} added the most people; ${fastest[0].name} grew fastest.`,
  ],
};
