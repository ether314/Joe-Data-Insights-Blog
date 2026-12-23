import type { Post } from "@/types/post";
import { FIRST_CLASS, HISTORY, RETRIEVED } from "../mail-volume.data";
import { billions, claim, mdTable, num } from "./util";

/** Years with a first-class figure; the source has none for 1943. */
const LETTERS = FIRST_CLASS.filter((v): v is { year: number; millions: number } => v.millions !== null);
const first = LETTERS[0];
const last = LETTERS.at(-1)!;
const fcAt = (year: number) => LETTERS.find((v) => v.year === year)!.millions;
const at = (year: number) => HISTORY.find((v) => v.year === year)!;
const peak = LETTERS.reduce((a, b) => (b.millions > a.millions ? b : a));
const since = [...LETTERS].reverse().find((v) => v.year < peak.year && v.millions <= last.millions)!;
const allPeak = HISTORY.reduce((a, b) => ((b.pieces ?? 0) > (a.pieces ?? 0) ? b : a));
const officePeak = HISTORY.reduce((a, b) => ((b.offices ?? 0) > (a.offices ?? 0) ? b : a));
const latest = at(last.year);
const fall = (a: number, b: number) => Math.round(100 * (1 - b / a));
/** Pieces in billions, from the source's millions. */
/** A count in billions, one decimal. */
const bn = (v: number) => `${v.toFixed(1)} billion`;
const fc = (year: number) => bn(fcAt(year) / 1e3);
const fcShare = (year: number) => Math.round((100 * fcAt(year) * 1e6) / at(year).pieces!);
const money = HISTORY.filter((v) => v.income !== null && v.expenses !== null);
const shortYears = money.filter((v) => v.expenses! > v.income!).length;
const lastSurplus = [...money].reverse().find((v) => v.income! >= v.expenses!)!.year;
const streak = last.year - lastSurplus;
const gap = (year: number) => (at(year).income! - at(year).expenses!) / 1e9;
const signed = (v: number) => `${v < 0 ? "−" : "+"}$${Math.abs(v).toFixed(1)} billion`;

const fcTable = mdTable(
  ["Fiscal year", "First-class pieces", "All mail pieces", "First-class share"],
  [1970, 1980, 1990, 2001, 2006, 2010, 2020, 2025].map((year) => [String(year), fc(year), bn(at(year).pieces! / 1e9), `${fcShare(year)}%`]),
);
const officeTable = mdTable(
  ["Year", "Post offices"],
  [1789, 1850, officePeak.year, 1930, 1970, 2000, last.year].map((year) => [String(year), num(at(year).offices!)]),
);
const moneyTable = mdTable(
  ["Fiscal year", "Income", "Expenses", "Income minus expenses"],
  [1983, 1990, 2000, 2006, 2012, 2020, 2022, 2025].map((year) => [String(year), billions(at(year).income! / 1e9), billions(at(year).expenses! / 1e9), signed(gap(year))]),
);

claim(first.year === 1926 && last.year === 2025 && latest.year === 2025, "series end in 2025");
claim(peak.year === 2001, "first-class mail peaked in 2001");
claim(LETTERS.every((v) => v.year <= since.year || v.year === last.year || v.millions > last.millions), "lowest since that year");
claim(allPeak.year === 2006, "all mail peaked in 2006");
claim(officePeak.year === 1901, "post offices peaked in 1901");
claim(lastSurplus === 2006 && streak === last.year - 2006, "last surplus year");
claim(shortYears > money.length / 2, "expenses usually exceeded income");

const STEPS = [[2001, 2005], [2005, 2010], [2010, 2015], [2015, 2020], [2020, 2025]] as const;
/** Average yearly percent change in first-class pieces between two years. */
const rate = (from: number, to: number) => (100 * ((fcAt(to) / fcAt(from)) ** (1 / (to - from)) - 1));
const rateTable = mdTable(
  ["Period", "First-class pieces at start", "At end", "Average change per year"],
  STEPS.map(([from, to]) => [`${from}–${to}`, fc(from), fc(to), `−${Math.abs(rate(from, to)).toFixed(1)}%`]),
);
const steepest = STEPS.reduce((a, b) => (rate(b[0], b[1]) < rate(a[0], a[1]) ? b : a));
claim(STEPS.every(([from, to]) => rate(from, to) < 0), "first-class fell in every period");
claim(steepest[0] === 2005, "the steepest fall was 2005 to 2010");

const content = `
Americans and their businesses sent ${fc(last.year)} pieces of first-class mail in fiscal ${last.year}. The last year with so few was ${since.year}. Since its peak of ${fc(peak.year)} in ${peak.year}, the volume has fallen ${fall(peak.millions, last.millions)}%.

That decline is well known in outline. The long record puts it in proportion, and shows that two other postal measures turned at very different times.

## What counts here

First-class mail is the class used for letters, cards, bills and statements. Figures are for fiscal years, which now end on September 30. They come from tables kept by the Postal Service's historian, which draw on the annual reports of the Post Office Department and its successor.

One change matters. From 2008 the first-class figures leave out first-class parcels and international pieces, which earlier years include. There is also no figure for 1943. Part of any comparison across 2008 therefore reflects a narrower definition. The historian's table does not say how large the excluded categories were.

## A century of letters

First-class mail grew from ${fc(first.year)} pieces in ${first.year} to ${fc(1970)} in 1970 and ${fc(peak.year)} in ${peak.year}. Growth was not steady: volume fell ${fall(fcAt(1929), fcAt(1933))}% between 1929 and 1933, during the Depression. Over three quarters of a century, though, the direction was upward.

The turn since then has been long. It took ${num(peak.year - since.year)} years to climb from roughly today's level to the peak, and ${num(last.year - peak.year)} years to come back down.

## The pace of the decline

${rateTable}

The fall has not been even. The steepest stretch was ${steepest[0]}–${steepest[1]}, when first-class volume shrank by an average of ${Math.abs(rate(steepest[0], steepest[1])).toFixed(1)}% a year. That span includes the recession of 2007–2009 and the change of definition in 2008, so both may contribute.

A steady percentage fall removes fewer letters each year as the base gets smaller. Even so, a decline of a few percent a year compounds quickly over two decades.

## First-class against all mail

${fcTable}

All mail, including advertising and periodicals, peaked later, at ${bn(allPeak.pieces! / 1e9)} pieces in ${allPeak.year}. By ${last.year} it was ${bn(latest.pieces! / 1e9)}, ${fall(allPeak.pieces!, latest.pieces!)}% lower.

First-class mail has shrunk faster than the rest. It made up ${fcShare(peak.year)}% of all pieces in ${peak.year} and ${fcShare(last.year)}% in ${last.year}. A mailbox today is therefore more likely than before to hold something other than a letter or a bill.

## The post office count peaked long ago

${officeTable}

The number of post offices peaked in ${officePeak.year}, at ${num(officePeak.offices!)}, a full century before letters did. By ${last.year} there were ${num(latest.offices!)}.

Part of the early fall had little to do with how much people wrote. Rural free delivery began bringing mail to farms around the turn of the century, which contributed to the closing of many small country post offices. Mail volume rose many times over while the number of offices fell.

The count is of post offices. It is not a count of every place where mail services are sold.

## Money in and money out

Across the ${num(money.length)} years with both figures, expenses were higher than income in ${num(shortYears)}. Shortfalls were common long before letter volume began to fall.

The Postal Reorganization Act of 1970 turned the Post Office Department into the United States Postal Service and set it up to rely mainly on its own revenue. Taxpayer subsidies did not stop at once. The last public service subsidy came in 1982, so the table starts the year after.

${moneyTable}

Expenses have exceeded income in every year after ${lastSurplus}, a run of ${num(streak)} years. In fiscal ${last.year} they did so by ${billions(Math.abs(gap(last.year)))}. This describes the historian's totals, which need two qualifications.

First, from 2007 a 2006 law required the Postal Service to set aside billions of dollars a year in advance for retiree health care. Those charges weigh on several years in the run.

Second, a 2022 law ended that requirement and canceled the overdue payments. The Postal Service recorded a one-time, non-cash gain of $57.0 billion, which the historian's totals leave out. Counting it, the service reported a large profit for fiscal 2022.

The figures are in the dollars of each year. They should not be read as the cost of delivering mail.

## What the record does not say

It does not say why each letter stopped being sent. Online billing, electronic payments, email and messaging are the obvious candidates, but piece counts cannot divide the decline among them.

Pieces are not weight, distance or effort. A shrinking letter stream can coexist with more parcels, and a carrier must still visit an address whether it receives one letter or five.

Nor does the fall in volume settle what the service should do. How often to deliver, what to charge and what to subsidize are public choices that these counts inform but cannot answer.

## Reading long series with care

Records that run for more than two centuries change as institutions change. Definitions, accounting years and reporting rules were all revised along the way, and the historian notes that some figures were updated later. Early income and expense values are best read as broad indications.

Comparisons within a few decades of one another are firmer than comparisons between, say, the eighteenth century and today.

## How this was built

A script reads two tables published by the Postal Service's historian and calculates the changes. Every count and dollar figure in the tables and charts comes from those two tables; the 2022 gain comes from the service's results announcement. All were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[USPS-FirstClass]: United States Postal Service — First-Class Mail Volume Since 1926 https://about.usps.com/who/profile/history/first-class-mail-since-1926.htm
[USPS-2022]: United States Postal Service — fiscal year 2022 results https://about.usps.com/newsroom/national-releases/2022/1110-usps-reports-fiscal-year-2022-results.htm
[USPS-History]: United States Postal Service — Pieces of Mail Handled, Number of Post Offices, Income, and Expenses Since 1789 https://about.usps.com/who/profile/history/pieces-of-mail-since-1789.htm
`.trim();

export const post: Post = {
  id: "l2-us-mail-volume",
  slug: "first-class-mail-lowest-since-1960s",
  title: `First-Class Mail Is Back to a Level Last Seen in ${since.year}`,
  excerpt: `Volume has fallen ${fall(peak.millions, last.millions)}% since ${peak.year}. The number of post offices peaked a century before letters did.`,
  content,
  category: "Transport & Logistics",
  themeId: "measurement-science",
  imageUrl: "/images/transport-logistics-first-class-mail-lowest-since-1960s-hero.png",
  imageAlt: "First-class mail volume rising from 1926 to 2001 and then falling",
  publishedAt: "2026-12-23",
  visualization: "l2-mail-volume",
  format: "data-story",
  tags: ["mail", "Postal Service", "post offices", "communication", "history"],
  keyPoints: [
    `${fc(last.year)} first-class pieces in fiscal ${last.year}, down ${fall(peak.millions, last.millions)}% from ${peak.year}.`,
    `All mail peaked in ${allPeak.year}, five years after first-class.`,
    `Post offices peaked at ${num(officePeak.offices!)} in ${officePeak.year}.`,
    `Expenses exceeded income in ${shortYears} of ${money.length} years on record.`,
  ],
};
