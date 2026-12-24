import type { Post } from "@/types/post";
import { EARLIER, LAST_PUBLISHED, LAST_SIGNED, LATEST, LISTED, MONTHS, OUTGOING, NUMBERS, RETRIEVED, TERMS, WINDOW_DAYS, YEARS } from "../executive-orders.data";
import { claim, mdTable, monthDay, num } from "./util";

const now = TERMS[TERMS.length - 1];
const earlier = TERMS.slice(0, -1);
const biden = earlier[earlier.length - 1];
const firstTrump = earlier[earlier.length - 2];
const thisYear = YEARS[YEARS.length - 1];
const lastYear = YEARS[YEARS.length - 2];
const before = YEARS.slice(0, -2);
const Y = thisYear.year;

const most = (f: (t: (typeof TERMS)[number]) => number) => earlier.reduce((a, b) => (f(b) > f(a) ? b : a));
const fullMax = most((t) => t.total);
const sameMax = most((t) => t.byNow);
const drop = Math.round(100 * (1 - thisYear.count / lastYear.sameDate));
const busier = before.filter((y) => y.count > thisYear.count);
const perMonth = (year: number) => MONTHS.filter((m) => m.month.startsWith(`${year}-`));
const peak = MONTHS.reduce((a, b) => (b.count > a.count ? b : a));
const monthName = (key: string) => new Date(`${key}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" });
const date = (iso: string) => `${monthDay(iso)}, ${iso.slice(0, 4)}`;

const rest = (t: (typeof TERMS)[number]) => t.byNow - t.firstYear;
const restMax = Math.max(...earlier.map(rest));
const restMin = Math.min(...earlier.map(rest));
claim(rest(now) > restMax, "this term's second stretch above every earlier one");
claim(now.byNow > 3 * firstTrump.byNow && firstTrump.president === now.president, "more than three times the first Trump term at the same point");
const between = Math.max(EARLIER.reaganFirst, EARLIER.bushFirst, EARLIER.clintonFirst, fullMax.total);
claim(now.total > between && EARLIER.carter > LISTED.total, "most for a term since Carter's");
const newAdmins = earlier.filter((t) => [2001, 2009, 2017, 2021].includes(t.start)).map((t) => t.byNow);
const extra = LISTED.last > NUMBERS.last;
claim(LISTED.total - now.total === LISTED.last - NUMBERS.last, "the two sources agree up to the newest orders");
claim(Y === 2026 && lastYear.year === 2025 && now.start === 2025, "current term");
claim(earlier.every((t) => now.total > t.total), "current term already above every full term");
claim(now.byNow > 2 * sameMax.byNow, "more than twice any term at the same point");
claim(before.every((y) => y.count < lastYear.count), "2025 busiest year in the data");
claim(busier.length === 1 && busier[0].year === 2021, "only 2021 above this year before 2025");
claim(drop >= 60, "2026 far below 2025");
claim(peak.month.startsWith("2025-"), "peak month in 2025");

const termTable = mdTable(
  ["Term began", "President", `First ${num(WINDOW_DAYS)} days`, "First year", "Whole term"],
  TERMS.map((t) => [String(t.start), t.president, num(t.byNow), num(t.firstYear), t === now ? "Not over" : num(t.total)]),
);
const restTable = mdTable(
  ["Term began", "First 365 days", `Days 366 to ${num(WINDOW_DAYS)}`],
  TERMS.map((t) => [String(t.start), num(t.firstYear), num(rest(t))]),
);
const yearTable = mdTable(
  ["Year", "Whole year", `Through ${monthDay(LAST_SIGNED)}`],
  YEARS.slice(-10).map((y) => [String(y.year), y === thisYear ? "Not over" : num(y.count), num(y.sameDate)]),
);
const monthTable = mdTable(
  ["Month", String(Y - 1), String(Y)],
  perMonth(Y - 1).map((m) => {
    const other = perMonth(Y).find((o) => o.month.slice(5) === m.month.slice(5));
    return [monthName(m.month), num(m.count), other ? num(other.count) : ""];
  }),
);

const content = `
Presidents signed ${num(lastYear.count)} executive orders in ${lastYear.year}. So far in ${Y}, counting orders signed through ${monthDay(LAST_SIGNED)}, the figure is ${num(thisYear.count)}.

Both facts matter. The pace has slowed sharply, yet the current term had signed ${num(now.total)} orders by ${monthDay(LAST_SIGNED)}. That is more than any whole four-year term since Jimmy Carter's, which began in 1977 and had ${num(EARLIER.carter)}.

The counts come from the Federal Register, the government's daily journal, where executive orders are published.${extra ? ` The American Presidency Project, at the University of California, Santa Barbara, already lists order ${LISTED.last}, which was not yet in that data.` : ""}

## The term so far

President Trump's second term reached day ${num(WINDOW_DAYS)} on ${monthDay(LAST_SIGNED)}. By the same day, no term since ${earlier[0].start} had signed more than ${num(sameMax.byNow)}, the figure for ${sameMax.president}'s term that began in ${sameMax.start}.

The largest whole term in that span was ${fullMax.president}'s term that began in ${fullMax.start}, with ${num(fullMax.total)}.

${termTable}

The day counts start on January 20, when each term began.

## The busiest year since at least ${YEARS[0].year}

The ${num(lastYear.count)} orders signed in ${lastYear.year} are the most for any calendar year since at least ${YEARS[0].year}. That figure includes orders signed by the outgoing president before January 20.

The busiest month of the past two years was ${monthName(peak.month)} ${peak.month.slice(0, 4)}, with ${num(peak.count)} orders. Of those, ${num(OUTGOING)} were signed by President Biden before January 20.

The current term's first year produced ${num(now.firstYear)}. The first year of the term that began in ${biden.start} produced ${num(biden.firstYear)}, and Trump's first year in ${firstTrump.start} produced ${num(firstTrump.firstYear)}.

## The slowdown in ${Y}

Through the same date, ${lastYear.year} had ${num(lastYear.sameDate)} orders and ${Y} had ${num(thisYear.count)}. That is a fall of ${drop}%.

Yet ${num(thisYear.count)} is still a lot by earlier standards. Among the years from ${YEARS[0].year} to ${before[before.length - 1].year}, only ${busier[0].year}, with ${num(busier[0].count)}, was higher.

${yearTable}

## Slower, but still above earlier terms

Each term can also be split at its first anniversary. The second column below covers the days from then to the same point the current term has reached.

${restTable}

Before this term, that stretch produced between ${num(restMin)} and ${num(restMax)} orders. This term's figure is ${num(rest(now))}.

So the slowdown is real, and the current pace is also high for this stage of a term. The two statements use different comparisons.

## The two Trump terms

At day ${num(WINDOW_DAYS)}, the term that began in ${firstTrump.start} had ${num(firstTrump.byNow)} orders. The term that began in ${now.start} has ${num(now.byNow)}, more than three times as many.

The first-year figures were ${num(firstTrump.firstYear)} and ${num(now.firstYear)}. The same president can use orders at very different rates.

## Month by month

${monthTable}

December ${Y} is incomplete.

## What an executive order is

Executive orders are official documents, numbered in sequence, through which a president manages the operations of the federal government.

They can set major policy. They can also handle routine business. The latest order counted here, number ${LATEST.number}, is titled "${LATEST.title}".

Each order counts once in these figures, whatever its subject or length.

## What a count does not tell you

A count measures how often a president signed, not how much changed. One broad order can matter more than twenty narrow ones.

It does not show which orders were later revoked, changed or blocked in court. Some new orders exist mainly to cancel older ones.

Proclamations and presidential memoranda are separate kinds of document. They are not counted here, although some carry large policies. Judging the reach of any order means reading it; the Federal Register publishes the text of each one.

## Comparing terms fairly

Second terms held by the same president in a row started more slowly here. George W. Bush and Barack Obama each signed fewer orders in the second term than in the first.

The current term did not follow directly on the president's first, and a new administration often reverses a predecessor's orders. Yet the new administrations of 2001, 2009, 2017 and 2021 had only ${num(Math.min(...newAdmins))} to ${num(Math.max(...newAdmins))} orders by this point.

This article does not test what explains the difference.

## Why the series starts where it does

The Federal Register's searchable data used here begins with order ${NUMBERS.first}, signed at the end of ${YEARS[0].year - 1}. The earliest whole term in the tables is the one that began in ${earlier[0].start}.

For earlier terms this article relies on the Presidency Project. It shows ${num(EARLIER.clintonFirst)} orders in Bill Clinton's first term, ${num(EARLIER.bushFirst)} under George H. W. Bush and ${num(EARLIER.reaganFirst)} in Ronald Reagan's first term.

Carter's term had more than the current one so far. Franklin Roosevelt averaged ${num(EARLIER.fdrPerYear)} orders a year, well above ${lastYear.year}.

## What could change

The newest order in the data was signed on ${date(LAST_SIGNED)} and published by ${date(LAST_PUBLISHED)}. Later orders will raise the ${Y} figure once they are published.${extra ? ` At least one, number ${LISTED.last}, already exists.` : ""}

The current term has about two years left to run.

## How this was built

A script downloads the executive orders in the Federal Register's data and keeps one entry for each order number. The few unnumbered documents filed in that category are not counted.

The numbers run from ${NUMBERS.first} to ${NUMBERS.last} without a gap, which indicates that none is missing within that range. Newer orders may not yet appear. Orders are grouped by signing date and by the president who signed them.

Data retrieved on ${date(RETRIEVED)}.

Sources:
[FR-API]: Office of the Federal Register — Federal Register API https://www.federalregister.gov/developers/documentation/api/v1
[APP-EO]: The American Presidency Project — Executive orders statistics https://www.presidency.ucsb.edu/statistics/data/executive-orders
[NARA-EO]: National Archives — About executive orders https://www.archives.gov/federal-register/executive-orders/about.html
`.trim();

export const post: Post = {
  id: "l2-orders",
  slug: "executive-orders-slowed-sharply-in-2026",
  title: "Executive Orders Slowed Sharply in 2026 After a 2025 Surge",
  excerpt: `Presidents signed ${num(lastYear.count)} executive orders in ${lastYear.year} and ${num(thisYear.count)} so far in ${Y}. This term's ${num(now.total)} already top any full term since Carter's.`,
  content,
  category: "Politics",
  themeId: "measurement-science",
  imageUrl: "/images/politics-executive-orders-slowed-sharply-in-2026-hero.png",
  imageAlt: `Running total of executive orders by day of each presidential term since ${earlier[0].start}`,
  publishedAt: "2026-12-24",
  visualization: "l2-orders",
  format: "data-story",
  tags: ["executive orders", "presidency", "Federal Register", "government"],
  keyPoints: [
    `The current term had signed ${num(now.total)} orders by ${monthDay(LAST_SIGNED)}, more than any whole term since Carter's.`,
    `${lastYear.year} had ${num(lastYear.count)} orders, the most for a year since at least ${YEARS[0].year}.`,
    `Orders fell ${drop}% in ${Y} compared with the same dates in ${lastYear.year}.`,
    `A count does not measure how much any order changed.`,
  ],
};
