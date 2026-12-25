import type { Post } from "@/types/post";
import { MONTHS, ODD, RATES, RETRIEVED } from "../savings-bonds.data";
import { claim, mdTable, monthDay, num } from "./util";

type Month = (typeof MONTHS)[number];
const last = MONTHS[MONTHS.length - 1];
const previous = MONTHS[MONTHS.length - 2];
const Y = Number(last.month.slice(0, 4));
const rate = RATES[RATES.length - 1];
const priorRate = RATES[RATES.length - 2];

const monthName = (key: string) => new Date(`${key}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" });
const label = (key: string) => `${monthName(key)} ${key.slice(0, 4)}`;
const m = (v: number) => `$${num(v / 1e6)} million`;
const bn = (v: number) => `$${(v / 1e9).toFixed(v >= 1e10 ? 1 : 2)} billion`;
const pct = (v: number) => `${v.toFixed(2)}%`;
const total = (list: Month[]) => list.reduce((s, x) => s + x.i, 0);
const inYear = (year: number) => MONTHS.filter((x) => x.month.startsWith(`${year}-`));
const at = (key: string) => MONTHS.find((x) => x.month === key)!;
const average = (x: Month) => x.i / x.iCount;

const years = [...new Set(MONTHS.map((x) => Number(x.month.slice(0, 4))))];
const peakYear = years.reduce((a, b) => (total(inYear(b)) > total(inYear(a)) ? b : a));
const peakMonth = MONTHS.reduce((a, b) => (b.i > a.i ? b : a));
const bigger = [...MONTHS].slice(0, -1).reverse().find((x) => x.i >= last.i)!;
const fixedSince = [...RATES].slice(0, -1).reverse().find((r) => r.fixed >= rate.fixed)!;
const top = RATES.reduce((a, b) => (b.composite > a.composite ? b : a));
const times = last.i / previous.i;
const soFar = total(inYear(Y));
const lastYearFull = total(inYear(Y - 1));
const toOctober = (year: number) => total(inYear(year).filter((x) => Number(x.month.slice(5)) <= 10));

claim(last.month === "2026-11" && rate.start === "2026-11", "latest month is the month the latest rate took effect");
claim(times >= 7 && times < 8, "sevenfold");
claim(rate.fixed > priorRate.fixed && fixedSince.start < "2007-06", "fixed rate highest since 2006 or 2007");
claim(soFar > lastYearFull && Math.abs(toOctober(Y) / toOctober(Y - 1) - 1) < 0.05, "this year above last only because of November");
claim(peakYear === 2022 && top.start === "2022-05", "2022 boom at the top rate");

const yearTable = mdTable(
  ["Year", "I bonds bought", "Purchases"],
  years.map((y) => [y === Y ? `${y} (to ${monthName(last.month)})` : String(y), bn(total(inYear(y))), num(inYear(y).reduce((s, x) => s + x.iCount, 0))]),
);
const windowLabel = (start: string) => (start.endsWith("-05") ? `May–Oct ${start.slice(0, 4)}` : `Nov ${start.slice(0, 4)}–Apr ${Number(start.slice(0, 4)) + 1}`);
const windowMonths = (start: string) => {
  const from = Number(start.slice(0, 4)) * 12 + Number(start.slice(5));
  return MONTHS.filter((x) => {
    const at = Number(x.month.slice(0, 4)) * 12 + Number(x.month.slice(5));
    return at >= from && at < from + 6;
  });
};
const rateTable = mdTable(
  ["Buying window", "Fixed rate", "First six months' rate", "Average bought per month"],
  RATES.filter((r) => r.start >= "2020-11").map((r) => {
    const list = windowMonths(r.start);
    const mean = total(list) / list.length;
    return [list.length < 6 ? `${windowLabel(r.start)} (${list.length === 1 ? "one month" : `${list.length} months`})` : windowLabel(r.start), pct(r.fixed), pct(r.composite), m(mean)];
  }),
);

const before = (key: string) => MONTHS[MONTHS.findIndex((x) => x.month === key) - 1];
const changes = RATES.filter((r) => r.start >= "2021-11").map((r) => ({ r, prior: RATES[RATES.indexOf(r) - 1], first: at(r.start), month: before(r.start) }));
const changeTable = mdTable(
  ["New rate takes effect", "Fixed rate", "Combined rate", "Month before", "First month"],
  changes.map((c) => [label(c.r.start), `${pct(c.prior.fixed)} to ${pct(c.r.fixed)}`, `${pct(c.prior.composite)} to ${pct(c.r.composite)}`, m(c.month.i), m(c.first.i)]),
);
const lastNovember = at(`${Y - 1}-11`);
const deadline = at("2022-10");
claim(deadline.i > 5 * at("2022-11").i, "buying collapsed after the top rate ended");
claim(lastNovember.i < before(`${Y - 1}-11`).i, "last November fell");
claim(at(`${Y - 1}-10`).i > 2 * before(`${Y - 1}-10`).i, "buyers rushed the October before last November");
claim(last.ee < last.i / 20, "EE bonds are a small share");

const content = `
Buyers put ${m(last.i)} into Series I savings bonds through TreasuryDirect in ${label(last.month)}. In ${monthName(previous.month)} the figure was ${m(previous.i)}.

That is about ${times.toFixed(1)} times as much in one month. ${monthName(last.month)} was also the month a new fixed rate took effect: ${pct(rate.fixed)}, up from ${pct(priorRate.fixed)}.

It was the biggest month for I bonds since ${label(bigger.month)}. It was still small beside the rush of ${peakYear}.

## What an I bond pays

An I bond is a U.S. savings bond whose rate has two parts. The fixed part is set when you buy and stays for the life of the bond.

The inflation part changes every six months. Treasury sets both each May and November.

For bonds bought from ${label(rate.start)} through April ${Y + 1}, the combined rate for the first six months is ${pct(rate.composite)}. The fixed part is the highest Treasury has set since ${label(fixedSince.start)}.

## Month by month

The jump stands out against the rest of the year. Purchases ran at ${m(at(`${Y}-07`).i)} in July and ${m(at(`${Y}-09`).i)} in September.

January was high too, at ${m(at(`${Y}-01`).i)}. The yearly purchase limit starts again each January, which may be part of the reason.

The average ${monthName(last.month)} purchase was about $${num(average(last))}, against $${num(average(previous))} in ${monthName(previous.month)}. So there were more purchases, and they were larger.

## The year so far

From January to ${monthName(last.month)}, buyers put ${bn(soFar)} into I bonds. That already exceeds the ${bn(lastYearFull)} of all ${Y - 1}.

The gain comes from ${monthName(last.month)}. From January through October, ${Y} was about level with ${Y - 1}: ${bn(toOctober(Y))} against ${bn(toOctober(Y - 1))}.

## The boom of ${peakYear}

${yearTable}

In ${peakYear}, purchases reached ${bn(total(inYear(peakYear)))}. The largest single month was ${label(peakMonth.month)}, at ${bn(peakMonth.i)}.

That was the last month to buy at the ${pct(top.composite)} rate, the highest for new buyers since at least ${label(RATES[0].start)}.

This year's total so far is about ${num((100 * soFar) / total(inYear(peakYear)))}% of the ${peakYear} figure.

## Rates and buying, window by window

${rateTable}

Each row is one of Treasury's six-month rate windows. November to April windows include January, when yearly limits reset, and the last row is one month only, so the rows are not strictly comparable.

High rates and heavy buying often arrive together, though not in a fixed ratio.

The fixed part matters to long-term holders, because it lasts. A high combined rate driven by inflation can fade within six months.

The data do not say why anyone bought. The timing of the ${monthName(last.month)} jump matches the new rates: the fixed part rose from ${pct(priorRate.fixed)} to ${pct(rate.fixed)}, and the combined rate from ${pct(priorRate.composite)} to ${pct(rate.composite)}. The data cannot show how much either mattered, or how many purchases were gifts.

## A new rate does not always bring a rush

${changeTable}

The table compares the first month of each rate window with the month before it. The response varies a great deal.

In ${label(lastNovember.month)}, purchases fell from ${m(before(lastNovember.month).i)} to ${m(lastNovember.i)}. That followed what looks like a rush in October to lock in the outgoing fixed rate, up from ${m(before(`${Y - 1}-10`).i)} in September.

## Buying ahead of a deadline

Buyers can also move before a rate ends. In ${label(deadline.month)}, the last chance at ${pct(top.composite)}, they bought ${bn(deadline.i)}.

The next month the figure was ${m(at("2022-11").i)}. A monthly total can therefore reflect timing as much as a change in how much people want to save.

## The other savings bond

Treasury also sells Series EE bonds, which have a different rate design. Buyers put ${m(last.ee)} into them in ${monthName(last.month)}, a small fraction of the I bond figure.

This article does not compare the two as investments. They suit different aims, and TreasuryDirect describes the terms of each.

## Limits worth knowing

Each Social Security Number or Employer Identification Number is limited to $10,000 in electronic I bonds a calendar year. Bonds bought as gifts, or for children, count toward the recipient's limit, so one buyer can spend more than that.

An I bond cannot be cashed in during its first 12 months.

Cashing in before five years costs the last three months of interest.

This article reports sales. It is not advice to buy or sell.

## What the figures cover

These are sales through TreasuryDirect, Treasury's online system, after returned purchases are taken out. Paper I bonds are not included. Some could be bought with tax refunds until January 1, 2025, so totals before then miss part of all I bond buying.

The purchase count is a count of bonds sold, not of people. A single buyer can buy several, so the counts do not say how many people bought.

The figures are purchases, not money still held. Redemptions of older bonds are a separate matter and are not counted here.

## Why the series starts in ${years[0]}

The monthly file goes back further. It shows ${bn(ODD.i)} of I bonds in ${label(ODD.month)}, at an average of $${num(ODD.average)} per purchase.

That average is far above the yearly limit, and the file does not explain it. So this article starts with ${years[0]}, the first full year afterward.

## How this was built

A script downloads monthly savings bond sales from Treasury's Fiscal Data service and the rate history from TreasuryDirect. It leaves out the current, unfinished month.

The combined rate is computed from the two parts with Treasury's published formula, and checked against its table for the current window.

Data retrieved on ${monthDay(RETRIEVED)}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FD-Sales]: Treasury Fiscal Data — Securities Issued in TreasuryDirect, sales https://fiscaldata.treasury.gov/datasets/securities-sales/
[TD-Rates]: TreasuryDirect — I bonds interest rates https://www.treasurydirect.gov/savings-bonds/i-bonds/i-bonds-interest-rates/
[TD-IBonds]: TreasuryDirect — I bonds https://www.treasurydirect.gov/savings-bonds/i-bonds/
`.trim();

export const post: Post = {
  id: "l2-ibonds",
  slug: "i-bond-sales-jumped-sevenfold-in-november-2026",
  title: "I Bond Sales Jumped Sevenfold in November 2026",
  excerpt: `TreasuryDirect buyers took ${m(last.i)} of I bonds in ${monthName(last.month)}, as the fixed rate rose to ${pct(rate.fixed)}, the highest set since ${fixedSince.start.slice(0, 4)}.`,
  content,
  category: "Finance",
  themeId: "measurement-science",
  imageUrl: "/images/finance-i-bond-sales-jumped-sevenfold-in-november-2026-hero.png",
  imageAlt: `Monthly I bond purchases through TreasuryDirect, ${years[0]} to ${label(last.month)}`,
  publishedAt: "2026-12-24",
  visualization: "l2-ibonds",
  format: "data-story",
  tags: ["savings bonds", "I bonds", "Treasury", "interest rates", "personal finance"],
  keyPoints: [
    `I bond purchases rose from ${m(previous.i)} in ${monthName(previous.month)} to ${m(last.i)} in ${monthName(last.month)}.`,
    `The fixed rate rose to ${pct(rate.fixed)}, the highest set since ${label(fixedSince.start)}.`,
    `${Y} already exceeds ${Y - 1}, almost entirely because of ${monthName(last.month)}.`,
    `Purchases remain a small fraction of the ${peakYear} total of ${bn(total(inYear(peakYear)))}.`,
  ],
};
