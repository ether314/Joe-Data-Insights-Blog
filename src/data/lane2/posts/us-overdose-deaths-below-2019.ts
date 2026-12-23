import type { Post } from "@/types/post";
import { DRUGS, HEADLINE, SERIES, STATES } from "../overdose-deaths.data";
import { claim, mdTable, num } from "./util";

const { latest, peak, y2019, fallPct } = HEADLINE;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const when = (month: string) => `${MONTHS[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`;
const at = (month: string) => SERIES.find((s) => s.month === month)!.predicted;
const pctChange = (from: number, to: number) => Math.round((100 * (to - from)) / from);
const signedPct = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}%`;

const atOrAbove = STATES.filter((s) => s.latest >= s.y2019);
const sinceStates = [...STATES].sort((a, b) => pctChange(b.y2019, b.latest) - pctChange(a.y2019, a.latest));
const rises = sinceStates.slice(0, 6);
const drops = [...sinceStates].reverse().slice(0, 6);
const atPeak = STATES.filter((s) => s.change === 0);
const WEST = ["AK", "AZ", "CA", "CO", "HI", "ID", "MT", "NV", "NM", "OR", "UT", "WA", "WY"];

const CLASSES = [
  ["synthetic", "Synthetic opioids, mainly fentanyl"],
  ["stimulants", "Psychostimulants, mainly methamphetamine"],
  ["cocaine", "Cocaine"],
  ["natural", "Natural and semi-synthetic opioids"],
  ["heroin", "Heroin"],
] as const;
const classRows = CLASSES.map(([key, label]) => {
  const rows = DRUGS.filter((d) => d[key] !== null);
  const top = rows.reduce((a, b) => (b[key]! > a[key]! ? b : a));
  const now = rows.at(-1)![key]!;
  return { key, label, peakMonth: top.month, peak: top[key]!, now, change: pctChange(top[key]!, now) };
});
const classNow = classRows.reduce((s, c) => s + c.now, 0);

const sumOf = (list: typeof STATES, key: "y2019" | "peak" | "latest") => list.reduce((s, x) => s + x[key], 0);
const west = STATES.filter((s) => WEST.includes(s.code));
const elsewhere = STATES.filter((s) => !WEST.includes(s.code));
const regionTable = mdTable(
  ["States", "2019", `12 months to ${when(latest.month)}`, "Change"],
  [
    ["13 western states", west],
    ["37 other states and D.C.", elsewhere],
  ].map(([label, list]) => {
    const l = list as typeof STATES;
    return [label as string, num(sumOf(l, "y2019")), num(sumOf(l, "latest")), signedPct(pctChange(sumOf(l, "y2019"), sumOf(l, "latest")))];
  }),
);
const biggest = [...STATES].sort((a, b) => b.latest - a.latest).slice(0, 8);
const biggestTable = mdTable(
  ["State", "2019", "Peak", "Latest", "From peak"],
  biggest.map((s) => [s.name, num(s.y2019), `${num(s.peak)} (${when(s.peakMonth)})`, num(s.latest), signedPct(Math.round(s.change))]),
);
const peakYears = [2021, 2022, 2023, 2024].map((y) => ({ y, n: STATES.filter((s) => s.peakMonth.startsWith(String(y))).length }));
const offCycle = STATES.filter((s) => !peakYears.some((p) => s.peakMonth.startsWith(String(p.y)))).sort((a, b) => a.peakMonth.localeCompare(b.peakMonth));
const offCycleText = offCycle.map((s) => `${s.name} (${when(s.peakMonth)})`).join(", ");

claim(west.length === 13 && elsewhere.length === 38, "region sizes");
claim(sumOf(west, "latest") > sumOf(west, "y2019") && sumOf(elsewhere, "latest") < sumOf(elsewhere, "y2019"), "west above 2019, the rest below");
claim(peakYears.every((p) => p.n > 0) && offCycle.length === 4, "four states peaked outside 2021-2024");

const oregon = STATES.find((s) => s.code === "OR")!;
const aboveByReported = STATES.filter((s) => s.reported >= s.y2019Reported).length;
const nearPeak = biggest.filter((s) => s.change > -10);

claim(oregon.pendingPct > 2 && oregon.pendingPct > 5 * HEADLINE.pendingPct, "Oregon has an unusually high pending share");
claim(oregon.latest >= oregon.y2019 && oregon.reported < oregon.y2019Reported, "Oregon is above 2019 only after adjustment");
claim(STATES.every((s) => s.change >= oregon.change), "Oregon shows the steepest fall from peak");
claim(nearPeak.length === 1 && nearPeak[0].code === "AZ" && biggest.length === 8, "seven of the eight are well down");

claim(HEADLINE.statesCurrent === STATES.length && STATES.length === 51, "all 50 states and D.C. are current");
claim(latest.predicted < y2019.predicted, "national total is below 2019");
claim(atOrAbove.length >= 25 && atOrAbove.length <= 27, "about half the states are at or above 2019");
claim(rises.every((s) => WEST.includes(s.code)), "the six largest rises since 2019 are all western states");
claim(atPeak.length === 1 && atPeak[0].code === "NM", "only New Mexico is at its peak");
claim(classRows.every((c) => c.change < 0), "every drug class is below its peak");
claim(classNow > latest.predicted, "drug classes overlap");

const yearTable = mdTable(
  ["12 months ending", "Deaths (CDC estimate)"],
  ["2015-12", "2017-12", "2019-12", "2021-12", peak.month, "2024-12", "2025-12", latest.month].map((m) => [when(m), num(at(m))]),
);
const drugTable = mdTable(
  ["Drugs involved", "Peak", "Latest", "Change"],
  classRows.map((c) => [c.label, `${num(c.peak)} (${when(c.peakMonth)})`, num(c.now), signedPct(c.change)]),
);
const stateTable = (list: typeof rises) =>
  mdTable(
    ["State", "2019", `12 months to ${when(latest.month)}`, "Change"],
    list.map((s) => [s.name, num(s.y2019), num(s.latest), signedPct(pctChange(s.y2019, s.latest))]),
  );

const content = `
In the 12 months ending ${when(latest.month)}, the Centers for Disease Control and Prevention (CDC) estimates that ${num(latest.predicted)} people in the United States died of a drug overdose. That is ${fallPct}% fewer than at the peak, ${num(peak.predicted)} in the 12 months ending ${when(peak.month)}. It is also below CDC's estimate of ${num(y2019.predicted)} for 2019.

The national figure hides a split. In ${atOrAbove.length} of the 50 states and the District of Columbia, overdose deaths are still at or above their 2019 level.

## What is being counted

Each figure covers a rolling 12 months, so it moves slowly and smooths out seasons. All come from CDC's provisional series, and the most recent are the least complete. CDC explains that "provisional counts are often incomplete and causes of death may be pending investigation resulting in an underestimate relative to final counts."

To allow for that, CDC publishes a second, "predicted" count adjusted for reporting delays. We use the predicted figure throughout. For the latest period the reported count is ${num(latest.reported)} and the predicted one ${num(latest.predicted)}.

## A long climb, then a steep fall

${yearTable}

Deaths rose through 2017, leveled off, surged after 2019, stayed above 100,000 through 2023 and then fell quickly. The fall has continued into 2026, though the latest points are the ones most likely to be revised.

## Fewer deaths across the major drug groups

${drugTable}

These groups overlap. One death can involve fentanyl and methamphetamine and be counted in both, so the rows add up to more than the total. Read each line on its own.

The largest part of the decline is in synthetic opioids, the group that drove the surge. Heroin, once central, now appears in a small fraction of deaths. Stimulant and cocaine deaths have fallen too, by less.

## The national total hides a divide

These states have seen the largest increases since 2019.

${stateTable(rises)}

All six are in the West. These have fallen furthest below 2019.

${stateTable(drops)}

Some of these are small states, where a few dozen deaths move a percentage a long way. Still, the pattern is wide: ${atOrAbove.length} of 51 are not back to where they were before the surge.

## The West against the rest

Adding the states into two groups makes the divide plain. Here the western group is Alaska, Arizona, California, Colorado, Hawaii, Idaho, Montana, Nevada, New Mexico, Oregon, Utah, Washington and Wyoming.

${regionTable}

Taken together, the western states have not returned to their 2019 count, while the rest of the country has moved well below it. These are sums of CDC's state estimates, so they will not match the national figure to the last death.

## The states with the most deaths

Percentages can flatter or alarm when the base is small. These eight states have the most deaths in the latest period.

${biggestTable}

Seven of the eight are well down from their own peaks. Arizona is only ${Math.abs(Math.round(nearPeak[0].change))}% below its ${when(nearPeak[0].peakMonth)} high. They also differ in where that leaves them relative to 2019, because their surges started from different places and ran to different heights.

## The states did not turn together

A single national peak date suggests one turning point. The state figures show many. Counting by the year of each state's highest 12-month total, ${peakYears.map((p) => `${p.n} peaked in ${p.y}`).join(", ")}. The other four fall outside those years: ${offCycleText}.

That spread matters for anyone trying to credit a fall to one policy or event. A measure adopted nationwide in a given month would have met some states still climbing and others already on the way down. Comparing a state with itself over the same dates is a fairer test than comparing it with the national line.

## Below the peak almost everywhere

Measured from each state's own worst point, the picture is more uniform. Every state but one is now below its peak. The exception is ${atPeak[0].name}, where the latest figure, ${num(atPeak[0].latest)}, is the highest in the series.

A state can have fallen a long way and still be above 2019, because it climbed so high first. That is why the two comparisons can point in different directions, and why it is worth asking "down from when?" of any claim about overdose trends.

## Treat Oregon's fall with caution

On paper Oregon has fallen further from its peak than any other state. Its recent data are also unusually unfinished: ${oregon.pendingPct}% of its deaths were still pending investigation, against ${HEADLINE.pendingPct}% nationally. The reported count is ${num(oregon.reported)} and CDC's adjusted one ${num(oregon.latest)}, a wide gap, so the fall is likely overstated. Oregon also sits above its 2019 level only after the adjustment. Comparing reported counts for both periods, ${aboveByReported} states and D.C. would be at or above 2019, not ${atOrAbove.length}.

## What these figures cannot tell us

They do not say why deaths fell. Treatment, naloxone, changes in the drug supply and changes in who is using have all been discussed, and this file cannot separate them.

They are counts, not rates, so they do not adjust for population growth. They can be revised. And CDC cautions that drug reporting varies by place, so that "comparisons of death rates involving specific drugs across selected jurisdictions should not be made."

## How to read the next headline

Three questions sort most overdose claims. What is the starting point: the peak, 2019 or last year? Is the figure reported or predicted, and for which 12 months? And is it about all overdose deaths or one drug group? A statement that deaths have fallen sharply and another that they remain above their pre-2020 level can both be true of the same state.

CDC updates this file monthly, and recent months change as death investigations finish. In the latest national period, ${HEADLINE.pendingPct}% of all deaths on file were still pending investigation.

A fall of ${fallPct}% is large, and ${num(latest.predicted)} deaths in a year is still a very large number of people.

## How this was built

A script downloads CDC's provisional overdose counts for the country and each state from the agency's open data portal. CDC reports New York City separately from the rest of New York, and we add the two together. The article's figures and charts are generated from that file, retrieved on December 23, 2026.

Sources:
[CDC-VSRR]: CDC, National Center for Health Statistics — VSRR Provisional Drug Overdose Death Counts https://data.cdc.gov/d/xkb8-kh2a
`.trim();

export const post: Post = {
  id: "l2-us-overdose-deaths-below-2019",
  slug: "us-overdose-deaths-below-2019-not-in-every-state",
  title: "U.S. Overdose Deaths Are Below 2019. In Half the States, They Aren't.",
  excerpt: `CDC estimates ${num(latest.predicted)} overdose deaths in the year to ${when(latest.month)}, ${fallPct}% below the peak. But ${atOrAbove.length} of the 50 states and D.C. are still at or above 2019.`,
  content,
  category: "Health Economics",
  themeId: "measurement-science",
  imageUrl: "/images/health-economics-us-overdose-deaths-below-2019-hero.png",
  imageAlt: "Line chart of U.S. drug overdose deaths rising to a 2023 peak and falling below the 2019 level by 2026",
  publishedAt: "2026-12-23",
  visualization: "l2-overdose-deaths",
  format: "data-story",
  tags: ["overdose deaths", "CDC", "fentanyl", "public health", "states"],
  keyPoints: [
    `${num(latest.predicted)} overdose deaths in the year to ${when(latest.month)}, ${fallPct}% below the peak.`,
    `The national total is below 2019, but ${atOrAbove.length} of 51 states and D.C. are still at or above it.`,
    "The six largest increases since 2019 are all in western states.",
    "Synthetic opioid deaths have more than halved from their peak.",
  ],
};
