import type { Post } from "@/types/post";
import { RETRIEVED, YEARS } from "../lightning-deaths.data";
import { claim, mdTable, num } from "./util";

type Hazard = "lightning" | "tornado" | "flood" | "hurricane";
const HAZARDS: Hazard[] = ["lightning", "tornado", "flood", "hurricane"];
const DECADES = [[1940, 1949], [1950, 1959], [1960, 1969], [1970, 1979], [1980, 1989], [1990, 1999], [2000, 2009], [2010, 2019], [2020, 2025]] as const;
const first = YEARS[0];
const last = YEARS.at(-1)!;
const at = (year: number) => YEARS.find((y) => y.year === year)!;
const span = (from: number, to: number) => YEARS.filter((y) => y.year >= from && y.year <= to);
const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
const average = (from: number, to: number, h: Hazard) => mean(span(from, to).map((y) => y[h]));
/** Deaths per million people. */
const rate = (y: (typeof YEARS)[number]) => (1e6 * y.lightning) / y.population;
const meanRate = (from: number, to: number) => mean(span(from, to).map(rate));
const label = ([from, to]: (typeof DECADES)[number]) => `${from}–${to}`;
const forties = meanRate(1940, 1949);
const recent = meanRate(2020, 2025);
const atFortiesRate = Math.round((forties * last.population) / 1e6);
const worst = YEARS.reduce((a, b) => (b.lightning > a.lightning ? b : a));
const best = YEARS.reduce((a, b) => (b.lightning < a.lightning ? b : a));
const lastOver100 = [...YEARS].reverse().find((y) => y.lightning > 100)!;
const lastOver50 = [...YEARS].reverse().find((y) => y.lightning > 50)!;

const rateTable = mdTable(
  ["Years", "Lightning deaths per year", "Per million people"],
  DECADES.map((d) => [label(d), num(Math.round(average(d[0], d[1], "lightning"))), meanRate(d[0], d[1]).toFixed(2)]),
);
const hazardTable = mdTable(
  ["Years", "Lightning", "Tornado", "Flood", "Hurricane"],
  DECADES.map((d) => [label(d), ...HAZARDS.map((h) => num(Math.round(average(d[0], d[1], h))))]),
);

claim(first.year === 1940 && last.year === 2025, "series runs 1940 to 2025");
claim(HAZARDS.every((h) => h === "lightning" || average(1940, 1949, "lightning") > average(1940, 1949, h)), "lightning led in the 1940s");
claim(HAZARDS.every((h) => h === "lightning" || average(2010, 2019, "lightning") < average(2010, 2019, h) || h === "hurricane"), "lightning trails tornado and flood in the 2010s");
claim(HAZARDS.every((h) => h === "lightning" || average(2020, 2025, "lightning") < average(2020, 2025, h)), "lightning is lowest of the four in the 2020s");
claim(DECADES.every((d, i) => i === 0 || meanRate(d[0], d[1]) < meanRate(DECADES[i - 1][0], DECADES[i - 1][1])), "the rate fell every period");
claim(last.population > 2 * first.population, "population more than doubled");

const totals = HAZARDS.map((h) => ({ h, deaths: YEARS.reduce((a, y) => a + y[h], 0) })).sort((a, b) => b.deaths - a.deaths);
const NAMES: Record<Hazard, string> = { lightning: "Lightning", tornado: "Tornado", flood: "Flood", hurricane: "Hurricane" };
const totalTable = mdTable(["Hazard", `Deaths, ${first.year}–${last.year}`], totals.map((v) => [NAMES[v.h], num(v.deaths)]));
const rangeTable = mdTable(
  ["Years", "Lowest year", "Highest year"],
  DECADES.map((d) => {
    const values = span(d[0], d[1]).map((y) => y.lightning);
    return [label(d), num(Math.min(...values)), num(Math.max(...values))];
  }),
);
/** First year from which the count never again reached the given level. */
const neverAgain = (level: number) => [...YEARS].reverse().find((y) => y.lightning >= level)!.year + 1;
claim(totals[0].h === "lightning", "lightning has the largest total of the four");

const content = `
Lightning killed ${num(first.lightning)} people in the United States in ${first.year}. In ${last.year} it killed ${num(last.lightning)}. Over the same years the population more than doubled, so the risk for each person fell even more than the count.

## What is counted

The figures come from a National Weather Service table of deaths from weather hazards. This article uses four columns that are filled in for every year from ${first.year} through ${last.year}: lightning, tornado, flood and hurricane.

These are deaths recorded as caused by the hazard, and the figures for ${last.year} are preliminary. Recent statistics come from Weather Service offices in the 50 states, Puerto Rico, Guam and the Virgin Islands. People injured and survivors with lasting harm are not in the count, and injuries from lightning can be serious and long-lasting.

## The fall, period by period

${rateTable}

Population figures are the Census Bureau's estimates for July 1 of each year. They leave out the territories that the death counts include, which very slightly raises recent rates. The rate is the average of the yearly rates in each period, and the last period covers six years, not ten.

The rate fell in every period. It went from ${forties.toFixed(2)} deaths per million people a year in the 1940s to ${recent.toFixed(2)} in ${label(DECADES.at(-1)!)}. Had the 1940s rate applied to the population of ${last.year}, about ${num(atFortiesRate)} people would have died that year instead of ${num(last.lightning)}.

That is a comparison, not a prediction of what would have happened. Much about where and how people live has changed.

## From the front of the list to the back

${hazardTable}

In the 1940s, lightning killed more people in an average year than tornadoes, floods or hurricanes did. In the 2020s so far it kills the fewest of the four.

Lightning usually strikes few people at once, while a single tornado outbreak, flood or hurricane can kill many.

## Good years and bad

The deadliest year for lightning in this record was ${worst.year}, with ${num(worst.lightning)} deaths. The lowest was ${best.year}, with ${num(best.lightning)}. The last year with more than 100 was ${lastOver100.year}, and the last with more than 50 was ${lastOver50.year}.

## Over the whole record, lightning still leads

${totalTable}

Add up all ${num(YEARS.length)} years and lightning has killed more people than any of the other three. That total is weighted toward the early decades, when its yearly toll was far higher. It is a reminder that a hazard's long-run cost and its present risk can rank very differently.

## The bad years got better too

${rangeTable}

The change is not only in the average. The worst years also shrank. There has been no year with 100 or more deaths since ${neverAgain(100) - 1}, and none with 50 or more since ${neverAgain(50) - 1}. A recent bad year would have been an unusually good one in the middle of the last century.

Single years still vary, because a toll measured in tens can move a lot with a few incidents. One year's rise or fall says little about the trend.

## Why the rate matters

A count alone understates progress when a population grows. The country had about ${num(Math.round(first.population / 1e6))} million people in ${first.year} and ${num(Math.round(last.population / 1e6))} million in ${last.year}. Dividing by population puts the years on the same footing.

The rate still does not measure exposure. It treats an office worker and a fisher alike, although their chances of being caught outside in a storm differ greatly. People whose work or recreation keeps them outdoors face more than the national average suggests.

## What probably changed

Several changes are commonly offered to explain a fall like this. Far fewer people now work outdoors on farms. Most homes, workplaces and vehicles offer good shelter. Emergency care, including resuscitation, has improved. Forecasts and warnings reach people quickly, and public campaigns urge them to go indoors when they hear thunder.

This table cannot say how much each of these matters. It counts deaths, not the number of people exposed or the number of strikes. A study of causes would need both.

## Other hazards did not follow

Flood deaths show no steady decline across the periods in the table. Tornado deaths fell through the 1980s, leveled off, and then rose in the 2010s, a period that included the severe outbreaks of 2011. Hurricane totals swing with individual disasters, most visibly Hurricane Katrina in 2005.

So a general rise in safety does not explain everything. Hazards that arrive with little water or wind damage, and from which a building protects well, may be easier to avoid than rising water or a destroyed house.

## Limits of the record

Methods of collecting these reports have changed over eight decades. Early years may miss deaths, and geographic coverage may differ from today's. The Weather Service also notes that the Centers for Disease Control and Prevention, working from death certificates, is the official source for cause of death, so counts there can differ from these. Small differences between old and new figures should not carry much weight, though the size of the lightning decline is far larger than such effects.

The Weather Service says its current database counts only wind deaths as hurricane deaths. Drownings from storm surge or rain flooding, and deaths in tornadoes spawned by hurricanes, are listed under those hazards. The ${num(at(2005).hurricane)} hurricane deaths shown for 2005 were evidently not split that way, so the hurricane and flood columns have not been compiled the same way throughout. Deaths from power failures or disrupted medical care are generally not included.

## Staying safe today

The remaining deaths are still largely avoidable. The National Weather Service advice is simple: no place outside is safe when thunderstorms are near. Go into a substantial building or a hard-topped metal vehicle when you hear thunder, and wait 30 minutes after the last rumble before going back out.

## How this was built

A script reads the Weather Service's ${num(YEARS.length)}-year table and the Census Bureau's population files, checks that the yearly rows add to the table's printed totals, and computes the rates. It was run on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[NWS-Table]: National Weather Service — 81-year list of severe weather fatalities https://www.weather.gov/media/hazstat/81year_2025.pdf
[NWS-Hazstat]: National Weather Service — weather related fatality statistics https://www.weather.gov/hazstat/
[NWS-Lightning]: National Weather Service — lightning safety https://www.weather.gov/safety/lightning
[Census-Pop]: U.S. Census Bureau — population estimates https://www.census.gov/programs-surveys/popest.html
`.trim();

export const post: Post = {
  id: "l2-us-lightning-deaths",
  slug: "us-lightning-deaths-down-since-1940",
  title: `Lightning Killed ${num(first.lightning)} Americans in ${first.year}. In ${last.year} It Killed ${num(last.lightning)}.`,
  excerpt: `Lightning once killed more people in a typical year than tornadoes, floods or hurricanes. Now it kills the fewest of the four.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-us-lightning-deaths-down-since-1940-hero.png",
  imageAlt: "U.S. lightning deaths per year falling from 1940 to 2025",
  publishedAt: "2026-12-23",
  visualization: "l2-lightning",
  format: "data-story",
  tags: ["lightning", "weather safety", "mortality", "National Weather Service", "history"],
  keyPoints: [
    `${num(first.lightning)} lightning deaths in ${first.year}, ${num(last.lightning)} in ${last.year}.`,
    `The death rate fell from ${forties.toFixed(2)} per million in the 1940s to ${recent.toFixed(2)} in the 2020s.`,
    `Lightning went from the deadliest of four storm hazards to the least.`,
    `The counts do not show how much each cause of the decline contributed.`,
  ],
};
