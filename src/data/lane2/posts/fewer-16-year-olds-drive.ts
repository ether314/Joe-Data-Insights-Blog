import type { Post } from "@/types/post";
import { CORRECTED, COUNTS, MISSING_YEARS, RATES, RETRIEVED } from "../drivers.data";
import { claim, mdTable, num } from "./util";

const first = RATES[0];
const last = RATES[RATES.length - 1];
const rate = (year: number) => RATES.find((r) => r.year === year)!;
const count = (year: number) => COUNTS.find((r) => r.year === year)!;
const low = RATES.reduce((a, b) => (b.total["16"] < a.total["16"] ? b : a));
const peak16 = COUNTS.reduce((a, b) => (b.age16 > a.age16 ? b : a));
const pct = (v: number) => `${v.toFixed(1)}%`;
const millions = (thousands: number) => (thousands / 1000).toFixed(2);
const AGES: [string, string][] = [["16", "16"], ["17", "17"], ["18", "18"], ["19", "19"], ["20-24", "20 to 24"], ["25-29", "25 to 29"], ["40-44", "40 to 44"], ["60-64", "60 to 64"], ["70-74", "70 to 74"], ["80-84", "80 to 84"]];
const fall = (k: string) => (first.total[k] - last.total[k]).toFixed(1);
const gap = `${MISSING_YEARS[0]} to ${MISSING_YEARS[MISSING_YEARS.length - 1]}`;

const ageTable = mdTable(
  ["Age", String(first.year), "2011", String(last.year)],
  AGES.map(([key, label]) => [label, pct(first.total[key]), pct(rate(2011).total[key]), pct(last.total[key])]),
);
const teenTable = mdTable(
  ["Year", "Age 16", "Age 17", "Age 18", "Age 19"],
  [first.year, 2008, 2011, low.year, 2019, 2021, last.year].map((year) => [String(year), ...["16", "17", "18", "19"].map((k) => pct(rate(year).total[k]))]),
);
const countTable = mdTable(
  ["Year", "Licensed 16-year-olds (millions)", "Licensed drivers of all ages (millions)"],
  [COUNTS[0].year, peak16.year, 1990, 2000, low.year, last.year].map((year) => [String(year), millions(count(year).age16), num(Math.round(count(year).all / 1000))]),
);

claim(first.year === 2000 && last.year === 2024, "rates run 2000 to 2024");
claim(MISSING_YEARS.join() === "2002,2003,2004,2005,2006", "gap years");
claim(low.year === 2014, "low point for 16-year-olds");
claim(CORRECTED.map((c) => `${c.year}:${c.age}`).join() === "2001:18,2007:18", "the two mistyped totals");
claim(["16", "18", "19"].every((k) => Number(fall("17")) > Number(fall(k))) && Number(fall("16")) > Number(fall("19")), "largest fall at 17");
claim(Math.abs(last.male["16"] - last.female["16"]) < 1 && last.male["19"] > last.female["19"] && last.female["40-44"] >= last.male["40-44"] && last.male["80-84"] - last.female["80-84"] > 10, "gap by sex");
claim(["16", "17", "18", "19"].every((k) => last.total[k] < first.total[k]), "all teen ages fell");
claim(last.total["70-74"] > first.total["70-74"] && last.total["80-84"] > first.total["80-84"], "older ages rose");
claim(peak16.year === 1978, "peak count of 16-year-old drivers");
claim(count(last.year).all > count(2000).all && count(last.year).age16 < count(2000).age16, "all drivers up, 16-year-olds down");
claim(rate(low.year).total["16"] < last.total["16"], "some recovery since the low");

const content = `
In ${first.year}, ${pct(first.total["16"])} of 16-year-olds in the United States held a driver's license. In ${last.year} the figure was ${pct(last.total["16"])}. That is roughly one in four, down from more than one in three.

Older Americans moved the other way. Among people aged 70 to 74, the share rose from ${pct(first.total["70-74"])} to ${pct(last.total["70-74"])}.

## The teenage years

${teenTable}

All four ages have a lower share than at the start of the century. The share for 16-year-olds had hit its low, ${pct(low.total["16"])}, by ${low.year}. Since then it has recovered a little.

The fall was largest at 17, at ${fall("17")} points, followed by 16, at ${fall("16")}. It was smaller at 19, where ${pct(last.total["19"])} held a license in ${last.year}, compared with ${pct(first.total["19"])} in ${first.year}.

The tables used here are missing the years ${gap}, so the charts show a break there and nothing is filled in.

## Selected age groups

${ageTable}

By the late twenties most people have a license: ${pct(last.total["25-29"])} of those aged 25 to 29 in ${last.year}. So a lower teenage figure does not mean that most young people never learn to drive. It suggests that many start later, although these yearly snapshots do not follow the same people over time.

At the other end of life, license holding has grown. More people in their seventies and eighties are licensed than at the start of the century, as a share of their age group.

## Men and women

In ${last.year} the shares at age 16 were close: ${pct(last.male["16"])} for males and ${pct(last.female["16"])} for females. By 19, males were ahead, ${pct(last.male["19"])} to ${pct(last.female["19"])}. The gap mostly closes in middle age and opens again among older people, where men are much more likely to hold a license. The dashboard lets you compare the two at each age.

## The long count

${countTable}

The number of licensed 16-year-olds peaked in ${peak16.year}, at ${millions(peak16.age16)} million. In ${last.year} it was ${millions(count(last.year).age16)} million, while the number of licensed drivers of all ages had grown to ${num(Math.round(count(last.year).all / 1000))} million.

A count depends on how many young people there are as well as on how many get licenses, so it cannot by itself show a change in behavior. The percentages above are the better test, but the table used for them starts later.

## What might explain it

Several explanations are often offered. Graduated licensing rules add waiting periods, supervised hours and limits for new drivers, which makes a license at 16 harder to get. Cars, insurance and driving lessons cost money. Phones and online life may reduce the need to travel to see friends. Ride services give another way to get around. Where parents drive children more, there is less urgency.

Each is plausible. None is tested by these tables, and they are likely to work together in ways that differ from place to place.

## What it does not show

A license is not the same as driving. Some license holders rarely drive, and some young people drive with a learner permit while supervised. Under the current federal reporting rule, permit holders are not counted as licensed drivers. The figures say nothing about miles traveled, car ownership or crashes.

Nor do they show that teenagers have turned against cars. A later license can reflect rules, money or convenience as much as taste.

## Reading a headline about young drivers

Ask which age is meant. A figure for 16-year-olds can look very different from one for everyone under 20, because the drop is larger at 16 and 17 than at 19. Ask whether it is a count or a share, since the number of teenagers changes over time. And check the starting year. A comparison with a high or low point can make the same series look like a collapse or a rebound.

In these tables, for example, comparing ${last.year} with ${first.year} shows a clear fall for 16-year-olds, while comparing it with ${low.year} shows a small rise. Both statements are accurate, and neither is complete on its own.

It also helps to know the source. Surveys that ask young people whether they can drive, and administrative counts of licenses issued, measure related but different things.

## Why it matters

The age at which people start driving affects families, schools and employers. A teenager without a license needs rides to a job or activity, or a place where transit, walking or cycling will do. For places with few alternatives, that can limit choices.

It also matters for reading safety figures. A change in the number of young drivers changes how many are exposed to the risks of driving, so crash totals for teenagers should be compared with that in mind.

## Cautions about the data

States report their licensed drivers to the Federal Highway Administration, and reporting practices differ, including how restricted licenses are recorded. Some year-to-year jumps in the tables probably reflect reporting rather than behavior.

Reporting rules have changed. The Federal Highway Administration notes, in connection with drivers under 16, that states were required to include provisional licenses from 2006 and to exclude learner permits from 2012. Comparisons of teenage shares before and after these changes may not be exactly like for like.

The percentages divide license counts by Census population figures chosen for each year's table, which are not always for the same year: the 2010 table used 2009 figures. The published percentages are not recalculated here. Small changes from one year to the next should not be given much weight.

In the long-run table, the published totals for 18-year-olds in ${CORRECTED.map((c) => c.year).join(" and ")} do not match the male and female figures. This article uses the sum of the two.

## How this was built

A script reads the Highway Statistics table of drivers by age since ${COUNTS[0].year} and each year's table of license shares from ${first.year}. Every number and chart comes from those pages, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FHWA-DL220]: Federal Highway Administration — Table DL-220, licensed drivers by age since 1963 https://www.fhwa.dot.gov/policyinformation/statistics/2024/dl220.cfm
[FHWA-DL20]: Federal Highway Administration — Table DL-20, licensed drivers by sex and age, 2024 https://www.fhwa.dot.gov/policyinformation/statistics/2024/dl20.cfm
[FHWA-DL20-2000]: Federal Highway Administration — Table DL-20 for 2000 https://www.fhwa.dot.gov/policyinformation/statistics/2000/dl20.cfm
`.trim();

export const post: Post = {
  id: "l2-drivers",
  slug: "fewer-16-year-olds-hold-drivers-licenses",
  title: "About One in Four 16-Year-Olds Has a Driver's License",
  excerpt: `The share fell from ${pct(first.total["16"])} in ${first.year} to ${pct(last.total["16"])} in ${last.year}, while license holding rose among people in their seventies.`,
  content,
  category: "Transport & Logistics",
  themeId: "measurement-science",
  imageUrl: "/images/transport-logistics-fewer-16-year-olds-hold-drivers-licenses-hero.png",
  imageAlt: "Share of 16 to 19 year olds with a driver's license, 2000 to 2024",
  publishedAt: "2026-12-23",
  visualization: "l2-drivers",
  format: "data-story",
  tags: ["driving", "teenagers", "driver's license", "transportation", "aging"],
  keyPoints: [
    `16-year-olds with a license: ${pct(first.total["16"])} in ${first.year}, ${pct(last.total["16"])} in ${last.year}.`,
    `The low point in these tables was ${pct(low.total["16"])} in ${low.year}.`,
    `Ages 70 to 74: ${pct(first.total["70-74"])} to ${pct(last.total["70-74"])}.`,
    `Licensed 16-year-olds peaked in number in ${peak16.year}.`,
  ],
};
