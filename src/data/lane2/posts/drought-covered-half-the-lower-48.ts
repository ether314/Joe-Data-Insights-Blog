import type { Post } from "@/types/post";
import { RETRIEVED, STATES, WEEKS } from "../drought.data";
import type { Week } from "../drought.data";
import { claim, mdTable, monthDay } from "./util";

const byYear = new Map<number, Week[]>();
for (const w of WEEKS) byYear.set(Number(w.date.slice(0, 4)), [...(byYear.get(Number(w.date.slice(0, 4))) ?? []), w]);
const mean = (year: number, key: "d0" | "d1" | "d2" | "d3") => {
  const v = byYear.get(year)!;
  return Math.round((v.reduce((s, w) => s + w[key], 0) / v.length) * 10) / 10;
};
const peakWeek = (year: number) => byYear.get(year)!.reduce((a, b) => (b.d1 > a.d1 ? b : a));
const lowWeek = (year: number) => byYear.get(year)!.reduce((a, b) => (b.d1 < a.d1 ? b : a));
const latest = WEEKS[WEEKS.length - 1];
const YEAR = Number(latest.date.slice(0, 4));
const first = byYear.get(YEAR)![0];
const peak = peakWeek(YEAR);
const ranked = [...byYear.keys()].sort((a, b) => mean(b, "d1") - mean(a, "d1"));
const rank = ranked.indexOf(YEAR) + 1;
const record = WEEKS.reduce((a, b) => (b.d1 > a.d1 ? b : a));
const NAMES: Record<string, string> = { AL: "Alabama", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming" };
const state = (code: string) => STATES.find((s) => s.state === code)!;
const endTable = () => mdTable(
  ["State", monthDay(latest.date), `${YEAR} average`, `${YEAR} highest week`],
  [...STATES].sort((a, b) => b.latest - a.latest).slice(0, 8).map((s) => [NAMES[s.state], pc(s.latest), pc(s.year), pc(s.peak)]),
);
const above = STATES.filter((s) => s.year > s.before).length;
const half = STATES.filter((s) => s.year > 50).length;
const halfNow = STATES.filter((s) => s.latest > 50).length;
const pc = (v: number) => `${(Math.round(v * 10) / 10).toFixed(1)}%`;
const between = (from: string, to: string) => byYear.get(YEAR)!.filter((w) => w.date.slice(5) >= from && w.date.slice(5) <= to);
const dip = between("06-01", "08-15").reduce((a, b) => (b.d1 < a.d1 ? b : a));
const rebound = between("09-01", "10-15").reduce((a, b) => (b.d1 > a.d1 ? b : a));
const flat = (byYear.get(YEAR)!.reduce((s, w) => s + w.d1, 0) + 2 * latest.d1) / (byYear.get(YEAR)!.length + 2);

const yearTable = mdTable(
  ["Year", "Average area in drought", "Highest week", "Lowest week"],
  ranked.slice(0, 6).map((y) => [y === YEAR ? `${y} (through ${monthDay(latest.date)})` : String(y), pc(mean(y, "d1")), pc(peakWeek(y).d1), pc(lowWeek(y).d1)]),
);
const classTable = mdTable(
  ["Share of the lower 48", monthDay(first.date), monthDay(peak.date), monthDay(latest.date)],
  ([["Abnormally dry or worse", "d0"], ["Moderate drought or worse", "d1"], ["Severe or worse", "d2"], ["Extreme or worse", "d3"], ["Exceptional", "d4"]] as const).map(([name, key]) => [name, pc(first[key]), pc(peak[key]), pc(latest[key])]),
);
const stateTable = mdTable(
  ["State", `${YEAR} average`, "2000–2025 average", monthDay(latest.date)],
  [...STATES.slice(0, 6), ...STATES.slice(-4)].map((s) => [NAMES[s.state], pc(s.year), pc(s.before), pc(s.latest)]),
);

claim(YEAR === 2026 && latest.date === "2026-12-15", "series ends with the December 15 map");
claim(rank === 2 && ranked[0] === 2022 && ranked[2] === 2012, "second behind 2022, ahead of 2012");
claim(mean(YEAR, "d1") > 50, "about half");
claim(latest.d1 < peak.d1 * 0.55, "area nearly halved from the peak");
claim(record.date.startsWith("2012"), "record week in 2012");
claim(above === 44 && STATES.length === 48, "states above their own average");
claim(STATES[0].state === "UT" && STATES[1].state === "AR", "Utah and Arkansas lead");
claim(state("CA").year < 10 && state("CA").before > 40, "California contrast");
claim(["OR", "NV", "AZ"].every((c) => state(c).year > 55), "other western states dry");
claim(dip.d1 < 46 && rebound.d1 > 59 && monthDay(dip.date).startsWith("July") && rebound.date.slice(5, 7) === "09", "midsummer dip and September rebound");
claim(Math.floor(state("AR").year) === 90 && Math.floor(state("UT").year) === 90, "both just over 90");
claim(flat > mean(2012, "d1"), "still second if the last maps are flat");
claim(state("AR").latest > 99, "Arkansas still in drought");

const content = `
Drought covered an average of ${pc(mean(YEAR, "d1"))} of the contiguous United States in ${YEAR}. Since the U.S. Drought Monitor began in 2000, only ${ranked[0]} averaged more.

That figure is the share of land in moderate drought or worse, averaged over the ${byYear.get(YEAR)!.length} weekly maps through ${monthDay(latest.date)}. The year is not quite finished. If the last two maps resemble the one for ${monthDay(latest.date)}, the full-year average would be about ${pc(flat)}, still second.

## The year in three maps

${classTable}

The year began with ${pc(first.d1)} of the area in drought. It peaked at ${pc(peak.d1)} on ${monthDay(peak.date)} and stood at ${pc(latest.d1)} on ${monthDay(latest.date)}.

It eased to ${pc(dip.d1)} in ${monthDay(dip.date).split(" ")[0]}, climbed back to ${pc(rebound.d1)} in late September, then fell sharply. It has not gone: about a third of the lower 48 was still in it on ${monthDay(latest.date)}.

## How ${YEAR} compares

${yearTable}

The widest single week since 2000 is still in ${record.date.slice(0, 4)}, when ${pc(record.d1)} of the area was in drought on ${monthDay(record.date)}. In ${YEAR}, drought stayed above half the area for long stretches, in spring and again in late summer.

Its lowest week, at ${pc(lowWeek(YEAR).d1)}, was above the entire-year average of many earlier years. In 2019 the average was just ${pc(mean(2019, "d1"))}.

## Intensity was lower than in the worst years

Breadth and depth are different things. Extreme or exceptional drought averaged ${pc(mean(YEAR, "d3"))} of the area in ${YEAR}, compared with ${pc(mean(2021, "d3"))} in 2021 and ${pc(mean(2022, "d3"))} in 2022.

A year can therefore rank high for the amount of land affected and lower for the amount in the most damaging classes.

## Where it was concentrated

${stateTable}

${above} of the ${STATES.length} contiguous states spent ${YEAR} above their own 2000–2025 average. In ${half} of them, drought covered more than half the state on an average week.

Utah and Arkansas led, each averaging just over ${Math.floor(state("AR").year)}% of its area. Their paths then split: by ${monthDay(latest.date)} Utah was down to ${pc(state("UT").latest)}, while Arkansas was at ${pc(state("AR").latest)}.

## California was the exception in the West

California averaged ${pc(state("CA").year)} in drought, against ${pc(state("CA").before)} over 2000 to 2025. Oregon averaged ${pc(state("OR").year)}, far above its usual ${pc(state("OR").before)}. Nevada (${pc(state("NV").year)}) and Arizona (${pc(state("AZ").year)}) were much drier than California but closer to their own long-run averages of ${pc(state("NV").before)} and ${pc(state("AZ").before)}.

This is a reminder that a national or regional figure can hide large differences. Any one reader's conditions may have been far from the average.

## Where drought stood in mid-December

Here are the states with the widest drought on ${monthDay(latest.date)}, beside their average for the year and their worst week.

${endTable()}

A state can have a mild average and a bad finish, or the reverse. Anyone using these figures to judge present conditions should look at the latest map, not the annual average.

## How to read a drought share

"${pc(mean(YEAR, "d1"))} of the lower 48" does not mean that about half the country was in drought all year. It is an average: the figure was higher in spring and early fall, and lower in midsummer and by December.

Nor does it mean the same half each week. Drought moved, leaving some places and reaching others, which is why the state figures range from single digits to more than 90%.

And "moderate or worse" is a broad group. It runs from moderate drought, where some damage to crops and water supplies begins, up to the exceptional class. The severity table above shows how the total divides.

## Still dry going into winter

On ${monthDay(latest.date)}, drought covered more than half of ${halfNow} states. Winter precipitation and mountain snow matter for what happens next, and this article makes no forecast.

## What the categories mean

Besides normal conditions, the Drought Monitor uses five classes. Abnormally dry is a warning level for places going into or coming out of drought, and is not counted as drought here. The four drought classes are moderate, severe, extreme and exceptional.

The map is not a single measurement. Its authors blend precipitation, streamflow, reservoir levels, temperature, soil moisture, vegetation and local reports, using judgment where the signals disagree.

The U.S. Drought Monitor is jointly produced by the National Drought Mitigation Center at the University of Nebraska-Lincoln, the U.S. Department of Agriculture, the National Oceanic and Atmospheric Administration and NASA. Data courtesy of NDMC, via https://droughtmonitor.unl.edu.

## What the numbers do not show

These are shares of land area. They are not shares of people, cropland or water supply. A large, thinly populated area counts for more than a small, crowded one.

They also do not measure damage. The same class can have very different effects on a ranch, an irrigated farm and a city with stored water.

## A short record

Twenty-seven years is short for climate. There were severe droughts before 2000 that this series cannot show, so "since 2000" should not be read as "ever".

For the same reason, the chart of years is not by itself evidence of a long-term trend. It shows wide swings from one year to the next.

## How this was built

A script downloads weekly statistics for the contiguous United States and for each of the 48 states from the Drought Monitor's data service. It checks that no weeks are missing and that the class figures are consistent with one another. The data was retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

State averages are the average, across weeks, of the share of each state's area in moderate drought or worse.

Sources:
[USDM-Data]: U.S. Drought Monitor — Data download https://droughtmonitor.unl.edu/DmData/DataDownload.aspx
[USDM-Permission]: U.S. Drought Monitor — Permission and required credit https://droughtmonitor.unl.edu/About/Permission.aspx
[USDM-About]: U.S. Drought Monitor — What is the USDM? https://droughtmonitor.unl.edu/About/WhatistheUSDM.aspx
`.trim();

export const post: Post = {
  id: "l2-drought",
  slug: "drought-covered-half-the-lower-48-in-2026",
  title: "Drought Covered Half the Lower 48 in 2026. Only 2022 Averaged More.",
  excerpt: `An average of ${pc(mean(YEAR, "d1"))} of the contiguous U.S. was in drought, the second-highest since 2000. The area peaked in April and had fallen to ${pc(latest.d1)} by mid-December.`,
  content,
  category: "Food & Agriculture",
  themeId: "measurement-science",
  imageUrl: "/images/food-agriculture-drought-covered-half-the-lower-48-in-2026-hero.png",
  imageAlt: "Weekly share of the contiguous United States in drought since 2000",
  publishedAt: "2026-12-24",
  visualization: "l2-drought",
  format: "data-story",
  tags: ["drought", "water", "agriculture", "climate", "Drought Monitor"],
  keyPoints: [
    `${YEAR} average: ${pc(mean(YEAR, "d1"))} of the lower 48 in moderate drought or worse.`,
    `Peak of ${pc(peak.d1)} on ${monthDay(peak.date)}; ${pc(latest.d1)} on ${monthDay(latest.date)}.`,
    `${above} of ${STATES.length} states were above their own 2000–2025 average.`,
    `California averaged ${pc(state("CA").year)}, far below its usual ${pc(state("CA").before)}.`,
  ],
};
