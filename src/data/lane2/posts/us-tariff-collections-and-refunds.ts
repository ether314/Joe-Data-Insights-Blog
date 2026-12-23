import type { Post } from "@/types/post";
import { HEADLINE, MONTHS, YEARS } from "../customs-duties.data";
import { claim, mdTable } from "./util";

const NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const when = (month: string) => `${NAMES[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`;
const figure = (v: number) => Math.abs(v).toFixed(Math.abs(v) < 0.1 ? 2 : 1);
const money = (v: number) => `${v < 0 ? "−" : ""}$${figure(v)} billion`;
const cell = (v: number) => `${v < 0 ? "−" : ""}$${figure(v)}bn`;
const month = (m: string) => MONTHS.find((x) => x.month === m)!;
const year = (fy: number) => YEARS.find((y) => y.fy === fy)!;
const shareOfReceipts = (fy: number) => `${((100 * year(fy).net) / year(fy).receipts).toFixed(1)}%`;
const { latest, peakGross, average2024Gross, refundWave, negativeMonths } = HEADLINE;
const average2024Refunds = MONTHS.filter((m) => m.month.startsWith("2024")).reduce((s, m) => s + m.refunds, 0) / 12;

const monthsInWave = MONTHS.filter((m) => m.month >= refundWave.from).length;
const excessRefunds = refundWave.refunds - monthsInWave * average2024Refunds;
const grossGrowth = Math.round((100 * (year(2026).gross - year(2025).gross)) / year(2025).gross);

const earlier = MONTHS.filter((m) => m.month >= "2024-01" && m.month <= "2025-03").map((m) => m.gross);
const earlierLow = Math.min(...earlier);
const earlierHigh = Math.max(...earlier);

claim(earlierLow > 6 && earlierHigh < 9, "gross duties between 6 and 9 billion before April 2025");
claim(monthsInWave === 7, "seven months in the refund wave");
claim(excessRefunds > 100 && excessRefunds < 166, "excess refunds are large but below the IEEPA estimate");
claim(year(2026).gross > year(2025).gross && year(2026).net < year(2025).net, "gross up, net down in fiscal 2026");
claim(peakGross.gross / average2024Gross > 4, "collections more than quadrupled");
claim(negativeMonths.join() === "2026-05,2026-06,2026-07", "net receipts negative in May, June and July 2026");
claim(average2024Refunds < 1, "refunds were under $1 billion a month in 2024");
claim(MONTHS.filter((m) => m.month > "2026-02").every((m) => m.gross > 2.5 * average2024Gross), "gross collections stayed high after the ruling");
claim(latest.month === "2026-11", "latest month");

const monthTable = mdTable(
  ["Month", "Collected", "Refunded", "Net"],
  MONTHS.filter((m) => m.month >= "2026-01").map((m) => [when(m.month), cell(m.gross), cell(m.refunds), cell(m.net)]),
);
const yearTable = mdTable(
  ["Fiscal year", "Collected", "Refunded", "Net", "Share of all federal receipts"],
  [2019, 2022, 2024, 2025, 2026].map((fy) => [fy, cell(year(fy).gross), cell(year(fy).refunds), cell(year(fy).net), shareOfReceipts(fy)]),
);

const content = `
In 2024 the federal government collected an average of ${money(average2024Gross)} a month in customs duties, before refunds. By ${when(peakGross.month)} the figure was ${money(peakGross.gross)}. Then money began flowing the other way. In May, June and July 2026, the Treasury refunded more in duties than it collected.

## What the Treasury counts

The Monthly Treasury Statement reports three figures for customs duties: gross receipts, refunds, and net receipts, which is the first minus the second. It is a record of cash moving through the government's accounts, month by month. The federal fiscal year runs from October through September, so fiscal 2026 ended on September 30, 2026.

## The climb

From January 2024 through March 2025, gross duties ran between ${money(earlierLow)} and ${money(earlierHigh)} a month. They reached ${money(month("2025-04").gross)} in April 2025, ${money(month("2025-05").gross)} in May and ${money(month("2025-07").gross)} in July, and peaked in ${when(peakGross.month)}. At that point collections were more than four times their 2024 average.

## A ruling changes the picture

Many of the new tariffs rested on the International Emergency Economic Powers Act, known as IEEPA. On February 20, 2026, the Supreme Court held that "IEEPA does not authorize the President to impose tariffs."

That left the question of money already paid. A U.S. Customs and Border Protection (CBP) notice in the Federal Register estimates that tariffs assessed under IEEPA from February 3, 2025 to February 24, 2026 total $166 billion, spread across more than 53 million entry summaries, the filings importers make for goods brought in. On April 20, 2026, CBP launched a system to process refunds, called CAPE.

## The refunds arrive

${monthTable}

Refunds in 2024 ran below $1 billion a month. In June 2026 they were ${money(month("2026-06").refunds)}. From May through November 2026, refunds of all kinds totaled ${money(refundWave.refunds)}, against ${money(refundWave.gross)} collected, leaving ${money(refundWave.net)} net over seven months.

The refund line covers every customs refund, not only those tied to the ruling, so the total should not be read as a precise count of IEEPA repayments.

## How a refund reaches an importer

Refunds do not go out automatically on the day of a ruling. CBP describes CAPE as a way to consolidate IEEPA refunds, including interest, instead of processing them entry by entry. An importer or customs broker files a list of entries through CBP's online portal and needs bank details on file there.

CBP is adding cases in phases. It describes the first phase as covering "certain unliquidated entries and certain entries within 80 days of liquidation", liquidation being the point at which customs finalizes the duty on an entry. Its guidance, updated in May 2026, says valid refunds are generally issued 60 to 90 days after a filing is accepted. That is one reason the money appears in the Treasury's figures over many months and not all at once.

## A rough yardstick, not a tally

How far along are the repayments? The Treasury figures cannot say exactly, but they allow a rough comparison. Customs refunds averaged ${money(average2024Refunds)} a month in 2024. Had they carried on at that pace, the seven months from May to November 2026 would have seen far less than the ${money(refundWave.refunds)} actually paid. The difference is about ${money(excessRefunds)}.

Set that against the $166 billion estimate with care. The difference is not a measure of IEEPA repayments. Refunds include interest, which the estimate of duties does not; ordinary refunds have probably grown because far more duty is being collected; and this file does not identify which payments belong to which law.

## Collections did not collapse

The ruling concerned one statute. Duties collected under other laws were not part of it, and gross collections stayed far above their old level. In ${when(latest.month)} the Treasury collected ${money(latest.gross)}, about ${(latest.gross / average2024Gross).toFixed(1)} times the 2024 monthly average, and kept ${money(latest.net)} after ${money(latest.refunds)} in refunds.

## What it means for the budget

${yearTable}

Customs duties were a small source of federal revenue before 2025 and, even at their height, remain a modest one. Net duties of ${money(year(2025).net)} in fiscal 2025 were ${shareOfReceipts(2025)} of all federal receipts. Fiscal 2026 shows both halves of the story: ${money(year(2026).gross)} collected, ${money(year(2026).refunds)} returned and ${money(year(2026).net)} kept.

That matters for anyone who forecast revenue from the 2025 numbers. A year of collections can be partly undone by a later court decision, and a budget built on gross receipts would have overstated what stayed in the Treasury.

## Gross and net now tell different stories

In most years the two lines move together, because refunds are small. Fiscal 2026 broke that. Gross duties were ${grossGrowth}% higher than in fiscal 2025, yet net duties were lower, ${money(year(2026).net)} against ${money(year(2025).net)}. Both statements are accurate, and a headline built on either one alone would mislead.

The same applies to monthly comparisons. ${when(latest.month)} net duties of ${money(latest.net)} are well below the ${when(peakGross.month)} figure of ${money(peakGross.net)}, but part of that gap is refunds still being paid. Gross duties, the better guide to what is being charged at the border now, fell by less.

## What to watch

The Treasury publishes a new statement each month. The refund column shows whether repayments are still running above their old level, and the gross column shows what current tariffs are raising. Fiscal 2027 began with ${money(year(2027).gross)} collected and ${money(year(2027).refunds)} refunded in October and November.

## What these figures cannot tell us

They do not show who bore the cost of the tariffs, whether importers, foreign sellers or customers, or what the tariffs did to prices and trade. They do not show how much of the estimated $166 billion has still to be repaid, and they do not separate interest from principal. Monthly figures can also swing with the calendar, so single months deserve less weight than the run of them.

## How this was built

A script downloads the customs duty and total receipt lines from the Monthly Treasury Statement, through ${when(latest.month)}, using the Treasury's Fiscal Data service. The article's figures and charts are generated from that file, retrieved on December 23, 2026. Statements about the ruling and refund process come from the documents listed below.

Sources:
[Treasury-MTS]: U.S. Treasury — Monthly Treasury Statement, receipts table https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/
[Supreme-Court]: Supreme Court of the United States — Learning Resources, Inc. v. Trump, decided February 20, 2026 https://www.supremecourt.gov/opinions/25pdf/24-1287_4gcj.pdf
[Federal-Register]: CBP notice on IEEPA refunds, July 8, 2026 https://www.govinfo.gov/content/pkg/FR-2026-07-08/html/2026-13771.htm
[CBP]: U.S. Customs and Border Protection — IEEPA duty refunds https://www.cbp.gov/trade/programs-administration/trade-remedies/ieepa-duty-refunds
`.trim();

export const post: Post = {
  id: "l2-us-tariff-collections-and-refunds",
  slug: "us-tariff-collections-and-refunds-2025-2026",
  title: "Tariff Collections Quadrupled. Then the Refunds Arrived.",
  excerpt: `Monthly customs duties went from ${money(average2024Gross)} in 2024 to ${money(peakGross.gross)} in ${when(peakGross.month)}. In May, June and July 2026 the Treasury refunded more than it collected.`,
  content,
  category: "Economics",
  themeId: "fiscal-plumbing",
  imageUrl: "/images/economics-us-tariff-collections-and-refunds-2025-2026-hero.png",
  imageAlt: "Monthly customs duties collected and refunded from 2024 to 2026, with a wave of refunds in mid-2026",
  publishedAt: "2026-12-23",
  visualization: "l2-customs-duties",
  format: "data-story",
  tags: ["tariffs", "customs duties", "Treasury", "federal revenue", "IEEPA"],
  keyPoints: [
    `Gross customs duties rose from an average ${money(average2024Gross)} a month in 2024 to ${money(peakGross.gross)} in ${when(peakGross.month)}.`,
    "Refunds exceeded collections in May, June and July 2026.",
    `From May through November 2026, ${money(refundWave.refunds)} was refunded against ${money(refundWave.gross)} collected.`,
    `Collections remain high: ${money(latest.gross)} in ${when(latest.month)}.`,
  ],
};
