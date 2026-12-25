import type { Post } from "@/types/post";
import { ANNUAL, ILLEGAL_2017, MONTHS, RETRIEVED, type GamblingRow } from "../gambling.data";
import { claim, mdTable, monthDay, num } from "./util";

const last = ANNUAL[ANNUAL.length - 1];
const Y = Number(last.period);
const year = (y: number) => ANNUAL.find((r) => r.period === String(y))!;
const previous = year(Y - 1);
const share = (r: GamblingRow) => (100 * r.total) / r.pce;
const part = (r: GamblingRow, k: "casino" | "lottery" | "racing") => (100 * r[k]) / r.pce;
const peak = ANNUAL.reduce((a, b) => (share(b) > share(a) ? b : a));
const perPerson = (r: GamblingRow) => (r.total * 1000) / r.population;
// Restated in the latest year's dollars with BEA's price index for all consumer spending.
const real = (value: number, r: GamblingRow) => (value * last.pcePrice) / r.pcePrice;

const bn = (millions: number) => `$${(millions / 1000).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} billion`;
const pct = (v: number) => `${v.toFixed(2)}%`;
const growth = (a: number, b: number) => `${((b / a - 1) * 100).toFixed(1)}%`;

const monthKey = (period: string) => `${period.slice(0, 4)}-${period.slice(5)}`;
const lastMonth = MONTHS[MONTHS.length - 1];
const monthName = new Date(`${monthKey(lastMonth.period)}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" });
const count = Number(lastMonth.period.slice(5));
const average = (y: number, k: "total" | "casino" | "lottery" | "racing" | "pce") => MONTHS.filter((r) => r.period.startsWith(`${y}M`)).slice(0, count).reduce((s, r) => s + r[k], 0) / count;
const soFarShare = (100 * average(Y + 1, "total")) / average(Y + 1, "pce");
const yearBeforeShare = (100 * average(Y, "total")) / average(Y, "pce");
const heldLottery = (100 * (average(Y + 1, "casino") + average(Y + 1, "racing"))) / average(Y + 1, "pce") + (100 * average(Y, "lottery")) / average(Y, "pce");
const sinceYear = [...ANNUAL].slice(0, -1).reverse().find((r) => share(r) >= share(last))!.period;

claim(Y === 2025 && lastMonth.period === "2026M11", "latest year and month");
claim(peak.period === "2006", "share peaked in 2006");
claim(share(last) < share(peak) && soFarShare < share(peak), "still below the peak");
claim(part(last, "casino") + part(last, "racing") + part(previous, "lottery") < share(peak), "below the peak without the early lottery jump");
claim(real(peak.total, peak) < last.total && real(perPerson(peak), peak) < perPerson(last), "more money despite a smaller share");
claim(last.casino > 0.7 * last.total, "casinos are most of it");
claim(part(year(1959), "racing") > part(year(1959), "casino"), "racing led in 1959");
claim(part(peak, "casino") > 2.5 * part(year(1990), "casino") && part(peak, "lottery") < part(year(1990), "lottery") && part(peak, "racing") < part(year(1990), "racing"), "casinos drove the climb");
claim(year(2020).casino < year(2019).casino && year(2020).lottery > year(2019).lottery && year(2020).racing < year(2019).racing && year(2021).total > year(2019).total, "2020 by type");
claim(share(last) > share(previous) && Number(sinceYear) < 2020, "highest share in several years");
claim(soFarShare > yearBeforeShare && heldLottery < yearBeforeShare, "this year's rise rests on lotteries");
claim(average(Y + 1, "casino") / average(Y, "casino") < average(Y + 1, "pce") / average(Y, "pce"), "casinos grew more slowly than all spending");
claim(share(year(2020)) < share(year(2019)) - 0.1, "2020 fall");

const milestones = [1959, 1970, 1990, 2000, peak.period, 2019, 2020, previous.period, Y].map((y) => year(Number(y)));
const shareTable = mdTable(
  ["Year", "Gambling spending", "Share of consumer spending", `Per person, ${Y} dollars`],
  milestones.map((r) => [r.period, bn(r.total), pct(share(r)), `$${num(real(perPerson(r), r))}`]),
);
const typeTable = mdTable(
  ["Type", `${peak.period} share`, `${previous.period} share`, `${Y} share`, `${Y} spending`],
  ([["Casinos", "casino"], ["Lotteries", "lottery"], ["Race betting", "racing"]] as const).map(([name, k]) => [name, pct(part(peak, k)), pct(part(previous, k)), pct(part(last, k)), bn(last[k])]),
);
const yearSoFar = mdTable(
  ["Type", `January–${monthName} ${Y}`, `January–${monthName} ${Y + 1}`, "Change"],
  ([["All gambling", "total"], ["Casinos", "casino"], ["Lotteries", "lottery"], ["Race betting", "racing"], ["All consumer spending", "pce"]] as const).map(([name, k]) => [name, bn(average(Y, k)), bn(average(Y + 1, k)), growth(average(Y, k), average(Y + 1, k))]),
);

const content = `
Consumer spending on gambling in the United States came to ${bn(last.total)} in ${Y}. That is the estimate of the Bureau of Economic Analysis, or BEA, which compiles the national accounts.

It was ${growth(previous.total, last.total)} more than in ${previous.period}. Yet as a share of all consumer spending it was ${pct(share(last))}, below the ${pct(share(peak))} reached in ${peak.period}.

In other words, gambling takes about one dollar in ${num(100 / share(last))} that consumers spend. In ${peak.period} it took about one in ${num(100 / share(peak))}.

## What "spending" means here

This is not the amount bet. National accounts count the price of the gambling service, which is roughly what players lose.

A BEA research article puts it this way: a person who buys $100 of lottery tickets and wins $50 in prizes is recorded as receiving $50 of gambling services.

So a sportsbook or lottery can report sales far larger than anything shown here. Those totals include money paid back to players as prizes, including winnings that are then bet again.

## The long view

${shareTable}

The share was ${pct(share(year(1959)))} in 1959, when race betting was the largest of the three types BEA lists. It reached ${pct(share(year(2000)))} by ${2000}.

The steep climb came between 1990 and ${peak.period}. Spending per person, adjusted for inflation, went from $${num(real(perPerson(year(1990)), year(1990)))} to $${num(real(perPerson(peak), peak))}.

After ${peak.period} the share drifted down, then dropped to ${pct(share(year(2020)))} in 2020. It has been close to 1% of consumer spending since 2021.

## Where the climb came from

Casinos drove the rise between 1990 and ${peak.period}. Their share of consumer spending went from ${pct(part(year(1990), "casino"))} to ${pct(part(peak, "casino"))}.

The other two types did not add to it. Lotteries moved from ${pct(part(year(1990), "lottery"))} to ${pct(part(peak, "lottery"))}, and race betting from ${pct(part(year(1990), "racing"))} to ${pct(part(peak, "racing"))}.

The series shows when spending rose, not why. Changes in state law, new venues and incomes could all matter, and these files do not separate them. Illegal gambling is not counted, so some of the rise could be betting that moved to legal venues.

## The 2020 break

Gambling fell from ${bn(year(2019).total)} in 2019 to ${bn(year(2020).total)} in 2020, the year of pandemic closures. Casino spending went from ${bn(year(2019).casino)} to ${bn(year(2020).casino)}.

Lotteries moved the other way, from ${bn(year(2019).lottery)} to ${bn(year(2020).lottery)}. Race betting fell from ${bn(year(2019).racing)} to ${bn(year(2020).racing)}.

By 2021 the total was ${bn(year(2021).total)}, above its 2019 level. This article measures against ${peak.period}, the highest share in the series.

Against recent years the picture differs. The ${Y} share rose from ${pct(share(previous))} in ${previous.period} and was the highest since ${sinceYear}.

## More money, smaller slice

A falling share does not mean people spend less on gambling. In ${Y} dollars, the ${peak.period} total was ${bn(real(peak.total, peak))}, well under the ${bn(last.total)} of ${Y}.

Per person the figure rose from $${num(real(perPerson(peak), peak))} to $${num(perPerson(last))}. These are averages over everyone, including children and people who never gamble.

Consumer spending as a whole grew faster over those years. That is why the slice got smaller while the dollar amount got bigger.

## Casinos, lotteries and racing

${typeTable}

Casinos account for ${num((100 * last.casino) / last.total)}% of the ${Y} total. Their share of consumer spending was ${pct(part(peak, "casino"))} in ${peak.period} and ${pct(part(last, "casino"))} in ${Y}.

Race betting is now a sliver. BEA calls that line pari-mutuel net receipts, roughly what is left of pooled bets after winning bettors are paid.

The table has no separate line for sports or online betting. Any such betting in BEA's gambling total sits inside these three lines, so the casino line may not mean spending inside casino buildings only.

We found no BEA statement saying how sports betting is counted, so this article makes no claim about how much it adds.

## Read the lottery figure with care

Lottery spending rose ${growth(previous.lottery, last.lottery)} in ${Y}, far more than the other two types. That figure is an early estimate.

BEA's methods handbook says the latest year's lottery number is based on employment, hours, earnings and a judgmental trend. State government finance data replace it later.

The jump is therefore not a count of lottery ticket sales, and it may be revised a great deal.

The ${previous.period} figure also rests partly on a trend judgment, and the ${Y} casino figure comes from early sources too.

It does not change the main finding. Holding lotteries at their ${previous.period} share would leave the ${Y} total at ${pct(part(last, "casino") + part(last, "racing") + part(previous, "lottery"))}, still below ${peak.period}.

## ${Y + 1} so far

BEA also publishes monthly estimates, at seasonally adjusted annual rates. The table averages the first ${count} months of each year.

${yearSoFar}

For January through ${monthName}, gambling was ${pct(soFarShare)} of consumer spending, against ${pct(yearBeforeShare)} in the same months of ${Y}. It was still below ${peak.period}.

The rise depends on the early lottery estimate. With lotteries held at their year-earlier share, the figure would be about ${pct(heldLottery)}. Casino spending grew more slowly than consumer spending as a whole.

Monthly figures will be revised. BEA's handbook says early casino estimates use revenue data from state gaming regulators. Early lottery and race-betting estimates rely on employment and earnings data, with a trend judgment for lotteries.

## What is left out

Illegal gambling is not counted. A BEA research article estimated it at about $${num(ILLEGAL_2017 / 1e9)} billion in 2017, outside the official figures. That was an experimental estimate.

Spending by foreign visitors is included in these lines. BEA removes visitors' spending only from the consumer total. The shares and per-person figures are therefore not a pure measure of what U.S. residents spend at home, and probably overstate it somewhat.

The figures are national. They say nothing about which states or households gamble, and an average can hide heavy losses by a small group.

## Why this measure can differ from others

Industry and state reports often give gross gaming revenue for the businesses they cover. BEA builds its figure from surveys, census data and regulator reports, on its own definitions.

So the two need not match, and they should not be added together.

Revisions are normal. BEA restates earlier years as fuller data arrive, so a later download may not match these numbers exactly.

## How this was built

A script downloads BEA's annual and monthly national accounts files and picks out the gambling series, total consumer spending, its price index and population.

Shares divide gambling by total consumer spending in the same period. Inflation adjustment uses BEA's price index for all consumer spending, not the narrower index for gambling.

Data retrieved on ${monthDay(RETRIEVED)}, ${RETRIEVED.slice(0, 4)}.

Sources:
[BEA-Data]: Bureau of Economic Analysis — National Income and Product Accounts, annual data file https://apps.bea.gov/national/Release/TXT/NipaDataA.txt
[BEA-Monthly]: Bureau of Economic Analysis — National Income and Product Accounts, monthly data file https://apps.bea.gov/national/Release/TXT/NipaDataM.txt
[BEA-Method]: Bureau of Economic Analysis — NIPA Handbook, chapter 5 https://www.bea.gov/resources/methodologies/nipa-handbook/pdf/chapter-05.pdf
[BEA-Illegal]: Survey of Current Business — Including Illegal Market Activity in the U.S. National Economic Accounts https://apps.bea.gov/scb/issues/2021/02-february/0221-illegal-activity.htm
`.trim();

export const post: Post = {
  id: "l2-gambling",
  slug: "gambling-share-of-consumer-spending-below-2006-peak",
  title: "Gambling Takes a Smaller Share of Spending Than in 2006",
  excerpt: `U.S. gambling spending reached ${bn(last.total)} in ${Y}, but at ${pct(share(last))} of consumer spending it stayed below the ${peak.period} high of ${pct(share(peak))}.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-gambling-share-of-consumer-spending-below-2006-peak-hero.png",
  imageAlt: `Gambling as a share of U.S. consumer spending, 1959 to ${Y}`,
  publishedAt: "2026-12-24",
  visualization: "l2-gambling",
  format: "data-story",
  tags: ["gambling", "casinos", "lotteries", "consumer spending", "national accounts"],
  keyPoints: [
    `Gambling spending was ${bn(last.total)} in ${Y}, according to BEA.`,
    `It was ${pct(share(last))} of consumer spending, below ${pct(share(peak))} in ${peak.period}.`,
    `In ${Y} dollars, spending per person still rose, from $${num(real(perPerson(peak), peak))} to $${num(perPerson(last))}.`,
    `The ${Y} jump in lottery spending is an early estimate, not a sales count.`,
  ],
};
