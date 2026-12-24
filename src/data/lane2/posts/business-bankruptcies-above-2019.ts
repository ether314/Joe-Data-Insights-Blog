import type { Post } from "@/types/post";
import { RETRIEVED, STATES, YEARLY } from "../bankruptcy.data";
import { claim, mdTable, num } from "./util";

const at = (year: number) => YEARLY.find((r) => r.year === year)!;
const first = YEARLY[0];
const last = YEARLY[YEARLY.length - 1];
const prior = at(last.year - 1);
const base = at(2019);
const peak = YEARLY.reduce((a, b) => (b.all > a.all ? b : a));
const low = YEARLY.reduce((a, b) => (b.all < a.all ? b : a));
const businessPeak = YEARLY.reduce((a, b) => (b.business > a.business ? b : a));
const highestSince = Math.max(...YEARLY.filter((r) => r.year < last.year && r.business >= last.business).map((r) => r.year));
const change = (a: number, b: number) => `${b >= a ? "+" : "−"}${Math.abs(100 * (b / a - 1)).toFixed(1)}%`;
const up = (a: number, b: number) => Math.abs(Math.round(100 * (b / a - 1)));
const pct = (part: number, whole: number) => `${((100 * part) / whole).toFixed(1)}%`;
const places = STATES.filter((s) => !["PR", "GU", "VI", "MP"].includes(s.code));
const share13 = (s: (typeof STATES)[number]) => s.ch13 / s.nonbusiness;
const by13 = [...places].sort((a, b) => share13(b) - share13(a));
const above = places.filter((s) => s.nonbusiness > s.nonbusiness2019).map((s) => s.name);
const list = (names: string[]) => `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

const yearTable = mdTable(
  ["12 months to September 30", "All cases", "Business", "Nonbusiness"],
  [first.year, peak.year, 2019, low.year, prior.year, last.year].map((y) => [String(y), num(at(y).all), num(at(y).business), num(at(y).nonbusiness)]),
);
const chapterTable = mdTable(
  ["Nonbusiness cases", "2019", String(last.year), "Change"],
  ([["Chapter 7", "ch7"], ["Chapter 11", "ch11"], ["Chapter 13", "ch13"]] as const).map(([label, k]) => [label, num(base[k]), num(last[k]), change(base[k], last[k])]),
);
const stateTable = mdTable(
  ["State", `Nonbusiness cases, ${last.year}`, "Share under chapter 13"],
  [...by13.slice(0, 5), ...by13.slice(-5)].map((s) => [s.name, num(s.nonbusiness), pct(s.ch13, s.nonbusiness)]),
);

claim(last.year === 2026 && first.year === 2007, "covers 2007 to 2026");
claim(last.all > prior.all && last.all < base.all, "rose again, still below 2019");
claim(last.business > base.business && last.nonbusiness < base.nonbusiness, "business above 2019, nonbusiness below");
claim(last.businessCh11 > base.businessCh11, "business chapter 11 above 2019");
claim(peak.year === 2010 && low.year === 2022, "peak and low");
claim(above.length === 4, "four states above 2019");
claim(businessPeak.business > 2 * last.business, "business peak more than twice the latest");
claim(YEARLY.filter((r) => r.year >= 2008 && r.year <= highestSince).every((r) => r.business > last.business), "latest business count below 2008 onward");
claim(last.ch7 / prior.ch7 > last.ch13 / prior.ch13, "chapter 7 rose faster");
claim(at(low.year).business < last.business, "business cases rose from the low");

const content = `
Federal courts took in ${num(last.all)} bankruptcy cases in the 12 months to September 30, ${last.year}. That was ${up(prior.all, last.all)}% more than a year earlier. It was still ${up(base.all, last.all)}% fewer than in ${base.year}.

The total hides a split. Business cases, at ${num(last.business)}, were ${up(base.business, last.business)}% above their ${base.year} level. Nonbusiness cases, at ${num(last.nonbusiness)}, were ${up(base.nonbusiness, last.nonbusiness)}% below it.

Nonbusiness filings make up ${pct(last.nonbusiness, last.all)} of all cases, so the headline total mostly follows households.

## What makes a case "business"

The courts sort each case by the predominant nature of the debt. In their words, the nature of debt is business "if the debtor is a corporation or partnership, or if debt related to the operation of a business predominates."

Nonbusiness debt covers consumer debt, plus other debt that the debtor says is neither consumer nor business debt. A person who runs a small firm can therefore appear in either column, depending on where most of the debt came from.

## The long view

${yearTable}

Filings climbed steeply during and after the 2007–2009 recession and reached ${num(peak.all)} in the year to September ${peak.year}. They then declined for years, dropped further during the pandemic and bottomed at ${num(low.all)} in ${low.year}. They have risen in each year since.

The first year in the chart, ${first.year}, is not a normal baseline. A 2005 law changed the rules for filing, and many people filed before it took effect, which left the period just afterwards unusually quiet.

## Business cases in a longer frame

Being above ${base.year} is not the same as being high. Business cases were ${num(businessPeak.business)} in the year to September ${businessPeak.year}, more than twice the ${last.year} figure. The ${last.year} count of ${num(last.business)} is the highest since ${highestSince}, and it is below every year from 2008 through ${highestSince}.

Both statements are accurate. Which one a story leads with depends on whether it treats the years just before the pandemic or the years after the 2007–2009 recession.

## What changed in the latest year

Both kinds of filing rose. Business cases increased ${up(prior.business, last.business)}% and nonbusiness cases ${up(prior.nonbusiness, last.nonbusiness)}%. Within nonbusiness filings, chapter 7 rose from ${num(prior.ch7)} to ${num(last.ch7)}, a rise of ${up(prior.ch7, last.ch7)}%, and chapter 13 from ${num(prior.ch13)} to ${num(last.ch13)}, a rise of ${up(prior.ch13, last.ch13)}%.

So the most recent rise was faster in liquidations than in repayment plans. One year of movement is not enough to say what is driving it.

## The chapters

A chapter is the part of the Bankruptcy Code a case is filed under, and it decides how the case works.

Chapter 7 is liquidation: property that is not exempt can be sold and the proceeds paid to creditors. Chapter 13 lets a person with regular income keep property and repay over time, usually three to five years. Chapter 11 is mainly used to reorganize, often by corporations.

${chapterTable}

Most nonbusiness cases are under chapter 7 or chapter 13. Chapter 11 is rare for households, so a large percentage change in that row involves few cases.

## Business reorganizations

Business cases under chapter 11 numbered ${num(last.businessCh11)} in ${last.year}, against ${num(base.businessCh11)} in ${base.year}.

This counts cases, not companies. A corporate group can file a separate case for each subsidiary, so one large collapse can add many cases. A jump in this figure is a reason to look at who filed, not proof that many more firms failed.

The rules also changed between these two years. A simpler route through chapter 11 for small businesses, known as subchapter V, was created by a 2019 law, so some of the difference may reflect which chapter firms choose.

## Where households file under chapter 13

${stateTable}

The share of nonbusiness cases filed under chapter 13 runs from ${pct(by13[by13.length - 1].ch13, by13[by13.length - 1].nonbusiness)} in ${by13[by13.length - 1].name} to ${pct(by13[0].ch13, by13[0].nonbusiness)} in ${by13[0].name}. The table shows the five highest and five lowest shares among the 50 states and the District of Columbia. Territories are left out.

The law is federal, but filing habits differ a great deal from place to place. These counts alone do not say why. State rules on which property is exempt, local court practice and how lawyers are paid are possible factors that this data cannot separate.

## Why the chapter matters to a filer

The two common routes for households work differently. Under chapter 7 the case is about what a person owns now, apart from exempt property. Under chapter 13 it is about what they can pay out of income over the next several years.

The courts point out that chapter 13 can let people keep their homes by stopping foreclosure proceedings and catching up on missed payments over time. It requires regular income. A shift between the two chapters can therefore reflect who is filing and what they are trying to protect, as well as how many.

## Against 2019, state by state

Among the 50 states and the District of Columbia, nonbusiness filings in ${last.year} were above their ${base.year} level in only ${above.length}: ${list(above)}. The rest remained lower.

These are counts, not rates. A large state will have more cases than a small one, and population changed over the period. The dashboard compares each place with itself.

## How to read the next headline

"Bankruptcies are surging" can be true of the rate of change while the level is still low by the standards of the past two decades. Ask which year the comparison starts from.

Also ask whose bankruptcies. A story about company failures and a story about household debt use different columns of the same table, and in ${last.year} those columns sit on opposite sides of their ${base.year} levels.

## Cautions about the data

A filing is a case, not a person. A married couple can file jointly in one case, and the same person can file more than once, so the case count is not a count of people.

Filing is not the same as financial distress. Many people in trouble never file, and costs, legal changes and relief programs can all move the count.

The courts update their database continually, so figures in a table can differ from those published earlier. Years here end on September 30, matching the courts' fiscal year, and will not match calendar-year totals.

## How this was built

A script downloads table F-2 for each year from ${first.year} to ${last.year} from the federal courts' website and checks that chapters and debt types add up. The figures were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[US-Courts]: Administrative Office of the U.S. Courts — Bankruptcy filings statistics https://www.uscourts.gov/data-news/reports/statistical-reports/bankruptcy-filings-statistics
[US-Courts-F2]: Administrative Office of the U.S. Courts — Table F-2, 12 months ending September 30, ${last.year} https://www.uscourts.gov/data-news/data-tables/${last.year}/09/30/bankruptcy-filings/f-2
[US-Courts-Ch7]: U.S. Courts — Chapter 7 bankruptcy basics https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-7-bankruptcy-basics
[US-Courts-Ch13]: U.S. Courts — Chapter 13 bankruptcy basics https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-13-bankruptcy-basics
`.trim();

export const post: Post = {
  id: "l2-bankruptcy",
  slug: "business-bankruptcies-above-2019-personal-filings-are-not",
  title: "Business Bankruptcies Are Above Their 2019 Level. Nonbusiness Ones Are Not.",
  excerpt: `Business cases were ${up(base.business, last.business)}% higher than in ${base.year}, while nonbusiness cases were ${up(base.nonbusiness, last.nonbusiness)}% lower.`,
  content,
  category: "Finance",
  themeId: "measurement-science",
  imageUrl: "/images/finance-business-bankruptcies-above-2019-personal-filings-are-not-hero.png",
  imageAlt: "U.S. bankruptcy cases filed each year from 2007 to 2026",
  publishedAt: "2026-12-23",
  visualization: "l2-bankruptcy",
  format: "data-story",
  tags: ["bankruptcy", "courts", "household debt", "business", "chapter 13"],
  keyPoints: [
    `${num(last.all)} cases in the year to September ${last.year}, ${change(prior.all, last.all)} on a year earlier.`,
    `Business cases ${change(base.business, last.business)} against ${base.year}; nonbusiness ${change(base.nonbusiness, last.nonbusiness)}.`,
    `Chapter 13's share of nonbusiness cases varies widely by state.`,
    `${list(above)} are the only states above ${base.year} for nonbusiness filings.`,
  ],
};
