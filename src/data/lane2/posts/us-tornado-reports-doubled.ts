import type { Post } from "@/types/post";
import { ANNUAL, DEATHS_BY_RATING, DECADES, HEADLINE, RETRIEVED, STATES } from "../tornadoes.data";
import { claim, mdTable, num, share } from "./util";

const first = DECADES[0];
const latest = DECADES.at(-1)!;
const weak = (d: (typeof DECADES)[number]) => d.ef0 + d.ef1;
const netGrowth = latest.total - first.total;
const weakGrowth = weak(latest) - weak(first);
const sinceRadar = DECADES.slice(3);
const radarLow = Math.min(...sinceRadar.map((d) => d.ef2plus));
const radarHigh = Math.max(...sinceRadar.map((d) => d.ef2plus));
const n = (v: number) => num(Math.round(v));

const strong = DEATHS_BY_RATING.filter((r) => r.key === "ef3" || r.key === "ef45");
const strongTornadoes = strong.reduce((s, r) => s + r.tornadoes, 0);
const strongDeaths = strong.reduce((s, r) => s + r.deaths, 0);
const allTornadoes = DEATHS_BY_RATING.reduce((s, r) => s + r.tornadoes, 0);
const allDeaths = DEATHS_BY_RATING.reduce((s, r) => s + r.deaths, 0);

const topStates = [...STATES].sort((a, b) => b.lastEf1 - a.lastEf1).slice(0, 8);
const leader = topStates[0];
const texas = STATES.find((s) => s.state === "TX")!;
const NAMES: Record<string, string> = { AL: "Alabama", AR: "Arkansas", FL: "Florida", GA: "Georgia", IA: "Iowa", IL: "Illinois", IN: "Indiana", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", MN: "Minnesota", MO: "Missouri", MS: "Mississippi", NC: "North Carolina", NE: "Nebraska", OH: "Ohio", OK: "Oklahoma", SD: "South Dakota", TN: "Tennessee", TX: "Texas", WI: "Wisconsin" };

const big = ANNUAL.filter((a) => a.year > HEADLINE.lastYear - 10).reduce((best, a) => (a.total > best.total ? a : best));

const lastTen = ANNUAL.filter((a) => a.year > HEADLINE.lastYear - 10);
const low = lastTen.reduce((best, a) => (a.total < best.total ? a : best));
const deadliest = lastTen.reduce((best, a) => (a.deaths > best.deaths ? a : best));

claim(deadliest.year !== big.year, "the busiest year was not the deadliest");
claim(latest.total / first.total > 1.9 && latest.total / first.total < 2.1, "reports about doubled");
claim(weakGrowth > netGrowth && latest.ef2plus < first.ef2plus, "all net growth is in the two weakest ratings");
claim(latest.ef1plus > first.ef1plus, "EF1 and stronger also rose");
claim(sinceRadar.every((d) => d.ef2plus > 120 && d.ef2plus < 150), "EF2 and stronger held in a band since 1986");
claim(latest.daysAny > first.daysAny && latest.daysEf1 < first.daysEf1 && latest.bigDayShare > 1.6 * first.bigDayShare, "fewer days, more clustering");
claim(strongTornadoes / allTornadoes < 0.04 && strongDeaths / allDeaths > 0.75, "rare strong tornadoes cause most deaths");
claim(leader.state === "MS" && leader.lastEf1 > 3 * leader.firstEf1 && texas.lastEf1 < texas.firstEf1, "Mississippi leads, Texas fell");

const decadeTable = mdTable(
  ["Decade", "All", "EF0 or unrated", "EF1", "EF2 and stronger"],
  DECADES.map((d) => [d.label, n(d.total), n(d.ef0), n(d.ef1), n(d.ef2plus)]),
);
const stateTable = mdTable(
  ["State", first.label, latest.label],
  topStates.map((s) => [NAMES[s.state] ?? s.state, n(s.firstEf1), n(s.lastEf1)]),
);
claim(topStates.every((s) => NAMES[s.state]), "every listed state has a name");

const content = `
From ${first.label}, the United States recorded an average of ${n(first.total)} tornadoes a year in the 48 contiguous states. From ${latest.label} the average was ${n(latest.total)}, about twice as many. All of the net growth is in the two weakest damage ratings. Tornadoes rated EF2 or stronger went from ${n(first.ef2plus)} a year to ${n(latest.ef2plus)}.

That does not prove tornadoes became weaker or that the weather did not change. It shows that a raw count of reports mixes what happened with what was noticed and how it was judged.

## How a tornado gets its rating

A tornado is rated from the damage it leaves, on a six-step scale from 0 to 5. The original Fujita scale gave ratings F0 to F5. The Enhanced Fujita scale, EF0 to EF5, replaced it in the United States on February 1, 2007. This article writes EF for both.

Some tornadoes are recorded as unrated. NOAA researchers describe the current EF-unknown entry as a substitute for what would earlier have been rated EF0, such as a tornado that damaged nothing that could be assessed. It came into practical use in 2016. We count it with EF0, although the study's authors set these entries aside because some may reflect unknown damage rather than none. It averaged ${n(latest.unrated)} a year in ${latest.label}, so leaving it out would make the recent fall in the weakest group look much steeper.

## Where the growth is

${decadeTable}

The EF0 group rose from ${n(first.ef0)} a year to ${n(latest.ef0)}. EF1 rose from ${n(first.ef1)} to ${n(latest.ef1)}. The stronger ratings fell, mostly between ${DECADES[1].label} and ${DECADES[3].label}, from ${n(DECADES[1].ef2plus)} a year to ${n(DECADES[3].ef2plus)}. In the four decades since 1986, EF2 and stronger has stayed between ${n(radarLow)} and ${n(radarHigh)} a year.

## Why more weak tornadoes get recorded

Two NOAA Storm Prediction Center authors, Daniel McCarthy and Joseph Schaefer, wrote that the rise in reported tornadoes in the early 1990s "corresponds to the operational implementation of Doppler weather radars." They also pointed to cellular telephones, the growth of storm spotter networks and population shifts.

Each of these changes the chance that a small, short tornado over open land is noticed and confirmed. A large tornado through a town was likely to be recorded in any era. A brief one in a field may once have left no report at all.

## Why old ratings are hard to compare

The National Weather Service began using the Fujita scale for official ratings in the mid-1970s. According to a 2021 study by Roger Edwards, Harold Brooks and Hannah Cohn, earlier tornadoes back to 1950 were then rated after the fact, "based largely on photographs, printed news accounts, and descriptions." The study cites research finding that this period has an excess of F2 ratings at the expense of F1. The Storm Prediction Center also filled in unknown ratings from before 1983 using property loss and path length; ${num(HEADLINE.filledRatings)} records in our set are marked that way.

So part of the apparent fall in strong tornadoes may reflect changes in how events were judged. The same study found that the 2007 change of scale also shifted ratings slightly. It also found a growing influence of factors other than the weather on EF1 counts, which it said "casts some doubt on the validity of continuing analyses" of EF1 and stronger tornadoes over long periods unless the data are adjusted. That matters here: EF1 reports rose from ${n(DECADES.at(-2)!.ef1)} a year in ${DECADES.at(-2)!.label} to ${n(latest.ef1)} in ${latest.label}. We do not know how much of that rise is real.

## Fewer days with EF1 or stronger tornadoes, more on each

The next two sections use unadjusted EF1 and stronger counts, so read them as descriptions of the record, not as measured changes in the weather. Count the days with at least one such tornado and a different pattern appears. There were ${n(first.daysEf1)} such days a year in ${first.label} and ${n(latest.daysEf1)} in ${latest.label}. Over the same span, the share of those tornadoes that came on days with ten or more of them rose from ${n(first.bigDayShare)}% to ${n(latest.bigDayShare)}%. Days with a tornado of any rating did not fall: they went from ${n(first.daysAny)} to ${n(latest.daysAny)} a year.

In the record, then, a larger part of these tornadoes now arrives in outbreaks. The busiest year of the last ten was ${big.year}, with ${num(big.total)} tornadoes of all ratings.

## The map of reports has moved

These are the eight states with the most EF1 or stronger tornadoes per year in the latest decade.

${stateTable}

${NAMES[leader.state]} now leads, with more than three times its earlier average, while Texas records fewer than it did. Several states in the Southeast and lower Mississippi Valley rose sharply. A tornado that crosses a state line is counted only where it touched down, and the cautions about old ratings apply here too.

## Deaths come from the rare strong ones

In the 30 years from ${HEADLINE.deathsFrom} to ${HEADLINE.lastYear}, tornadoes rated EF3 or stronger were ${share(strongTornadoes, allTornadoes)}% of all tornadoes and accounted for ${share(strongDeaths, allDeaths)}% of deaths, ${num(strongDeaths)} of ${num(allDeaths)}. A year with an unusually high total can be far less deadly than a quiet year with one violent tornado in a populated place.

## One year says little

Totals swing widely. In the ten years to ${HEADLINE.lastYear}, the annual count in the contiguous states ran from ${num(low.total)} in ${low.year} to ${num(big.total)} in ${big.year}. The deadliest year of those ten was ${deadliest.year}, with ${num(deadliest.deaths)} deaths, while ${big.year} had ${num(big.deaths)}. A single busy season is not a trend, and a single quiet one is not evidence that the risk has passed.

## How to read a tornado count

First, ask which ratings it includes. A total of all reports is the figure most affected by changes in detection.

Second, ask when the comparison starts. Setting a recent year against the 1950s compares two different ways of observing and rating.

Third, look at deaths and strong tornadoes separately from the total. They answer different questions, and neither is a full measure of risk for a particular place.

## What these figures cannot tell us

They do not say whether a warming climate has changed how often tornadoes form. Answering that requires separating changes in observation from changes in storms, which counting cannot do. They also say nothing about damage costs, warnings or how many people were in harm's way.

Ratings reflect the damage found. A powerful tornado that hits nothing sturdy may be rated low.

## How this was built

A script reads the Storm Prediction Center's file of tornadoes from 1950 to ${HEADLINE.lastYear}, keeps the ${num(HEADLINE.records)} that touched down in the 48 contiguous states or the District of Columbia, and groups them by year, rating, state and calendar day in Central Standard Time. The article's figures and charts are generated from that file, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[SPC-Data]: NOAA Storm Prediction Center — Severe Weather Database Files https://www.spc.noaa.gov/wcm/
[McCarthy-Schaefer]: McCarthy and Schaefer — Tornado Trends over the Past Thirty Years https://www.spc.noaa.gov/publications/mccarthy/tor30yrs.pdf
[SPC-Unknown]: NOAA Storm Prediction Center — Unknown F-scale Modifications https://www.spc.noaa.gov/wcm/OneTor_F-scale-modifications.pdf
[Edwards-2021]: Edwards, Brooks and Cohn — Changes in Tornado Climatology Accompanying the Enhanced Fujita Scale https://www.spc.noaa.gov/publications/edwards/f-ef.pdf
[SPC-EF]: NOAA Storm Prediction Center — Enhanced F Scale for Tornado Damage https://www.spc.noaa.gov/faq/tornado/ef-scale.html
`.trim();

export const post: Post = {
  id: "l2-us-tornado-reports-doubled",
  slug: "us-tornado-reports-doubled-weak-ratings",
  title: "U.S. Tornado Reports Doubled, and the Growth Is All in the Weakest Ratings",
  excerpt: `Reports averaged ${n(first.total)} a year in ${first.label} and ${n(latest.total)} in ${latest.label}. Tornadoes rated EF2 or stronger did not increase.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-us-tornado-reports-doubled-weak-ratings-hero.png",
  imageAlt: "U.S. tornadoes per year by damage rating, with growth concentrated in the weakest ratings",
  publishedAt: "2026-12-23",
  visualization: "l2-tornadoes",
  format: "data-story",
  tags: ["tornadoes", "weather records", "NOAA", "measurement", "severe weather"],
  keyPoints: [
    `Reports about doubled, from ${n(first.total)} to ${n(latest.total)} a year.`,
    `EF2 and stronger went from ${n(first.ef2plus)} to ${n(latest.ef2plus)} a year.`,
    "Radar, phones, spotters and population changes raise the chance a weak tornado is recorded.",
    `EF3 and stronger tornadoes caused ${share(strongDeaths, allDeaths)}% of deaths from ${HEADLINE.deathsFrom} to ${HEADLINE.lastYear}.`,
  ],
};
