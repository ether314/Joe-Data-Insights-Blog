import type { Post } from "@/types/post";
import { DEDUCTIONS, PAYMENTS, RETRIEVED } from "../refunds.data";
import { change, FIRST, LATEST, real, refundRate, series, week } from "../refunds";
import { claim, mdTable, monthDay, num } from "./util";

const dollars = (v: number) => `$${num(v)}`;
const millions = (v: number) => `${(v / 1e6).toFixed(1)} million`;
const billions = (v: number) => `$${(v / 1e9).toFixed(1)} billion`;
const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(1)}%`;
const about = (v: number) => `${v / 1e6} million`;
const day = (iso: string) => `${monthDay(iso)}, ${iso.slice(0, 4)}`;

const spring = week(LATEST, "spring");
const autumn = week(LATEST, "autumn");
const rise = change(autumn.average, autumn.averageBefore);
const springRise = change(spring.average, spring.averageBefore);
const realBefore = real(week(LATEST - 1, "autumn").average, LATEST - 1);
const realRise = change(autumn.average, realBefore);
const realThen = real(week(FIRST, "autumn").average, FIRST);
const gapToThen = -change(autumn.average, realThen);
const autumns = series("autumn");
// Within 1% counts as level: the choice of price index could tip it either way.
const against = (w: { year: number; average: number }) => change(real(w.average, w.year), autumn.average);
const beaten = autumns.filter((w) => w.year < LATEST && against(w) > 1).map((w) => w.year);
const level = autumns.filter((w) => w.year < LATEST && Math.abs(against(w)) <= 1).map((w) => w.year);
const rate = refundRate(autumn);
const y2020 = week(2020, "autumn");
const rateBefore = refundRate(week(LATEST - 1, "autumn"));

const autumnTable = mdTable(
  ["Year", "Week ending", "Average refund", `In April ${LATEST} dollars`, "Refunds"],
  autumns.map((w) => [String(w.year), monthDay(w.date), dollars(w.average), dollars(Math.round(real(w.average, w.year))), millions(w.refunds)]),
);
const compareTable = mdTable(
  ["Through mid-October", String(LATEST - 1), String(LATEST), "Change"],
  [
    ["Returns received", millions(autumn.receivedBefore), millions(autumn.received), signed(change(autumn.received, autumn.receivedBefore))],
    ["Refunds", millions(autumn.refundsBefore), millions(autumn.refunds), signed(change(autumn.refunds, autumn.refundsBefore))],
    ["Total refunded", billions(autumn.amountBefore), billions(autumn.amount), signed(change(autumn.amount, autumn.amountBefore))],
    ["Average refund", dollars(autumn.averageBefore), dollars(autumn.average), signed(rise)],
  ],
);
const springTable = mdTable(
  ["Year", "Week ending", "Average refund", `In April ${LATEST} dollars`],
  series("spring").map((w) => [String(w.year), monthDay(w.date), dollars(w.average), dollars(Math.round(real(w.average, w.year)))]),
);
const deductionTable = mdTable(
  ["New deduction", "Claimed by, more than", "Average deduction, more than"],
  DEDUCTIONS.map((d) => [d.name, `${about(d.filers)}${/seniors/i.test(d.name) ? " seniors" : " filers"}`, dollars(d.average)]),
);

claim(LATEST === 2026 && autumn.date === "2026-10-16", "latest week is October 16, 2026");
claim(autumns.every((w) => w.average <= autumn.average) && series("spring").every((w) => w.average <= spring.average), "highest average in dollars");
claim(rise > 9.5 && rise < 11 && springRise > rise, "up about 10%, more in spring");
claim(real(week(FIRST, "spring").average, FIRST) > spring.average && realThen > autumn.average, "below the first year after inflation");
claim([2015, 2016, 2018, 2019, 2020, 2022].every((y) => beaten.includes(y)) && level.join() === "2021" && ![2023, 2024, 2025].some((y) => beaten.includes(y)), "which years were higher or level after inflation");
claim(autumns.every((w) => w.date.slice(5, 7) === "10"), "every autumn week is in October");
claim(!!y2020.published && week(2021, "autumn").refunds > autumn.refunds, "2020 interest payments removed; 2021 had more refunds");
claim(rate > rateBefore, "a larger share got a refund");
claim(!autumns.some((w) => w.year === 2017), "no autumn week for 2017");

const content = `
The average federal income tax refund was ${dollars(autumn.average)} through ${day(autumn.date)}, according to the Internal Revenue Service. That is ${rise.toFixed(1)}% more than at the same point of ${LATEST - 1}.

It is the highest autumn figure in these tables back to ${FIRST}. After adjusting for prices it is ${gapToThen.toFixed(0)}% below ${FIRST}.

## What changed in one year

${compareTable}

Almost the same number of returns arrived. Far more refunds were issued, and each was larger on average.

That combination lifted the total refunded by ${billions(autumn.amount - autumn.amountBefore)}. There were ${rate.toFixed(0)} refunds for every 100 returns received, up from ${rateBefore.toFixed(0)}.

The IRS notes on its spring ${LATEST} tables that the refund count covers current-year returns only. The October table carries no such note.

## Why refunds probably jumped

A tax law signed in July 2025 cut 2025 taxes in several ways, including new deductions and a larger child tax credit.

In August 2025 the IRS announced that federal withholding tables would not be updated for those provisions that year. Unless workers adjusted their own withholding, the savings would show up when they filed.

That is a likely reason for larger refunds. These sources do not measure how much of the increase it explains.

## The new deductions

${deductionTable}

These counts come from a Treasury Department analysis published in June ${LATEST}, after the April deadline. One filer can claim more than one.

Treasury does not say whether these averages are per person or per return.

A deduction is not a refund. It lowers the income that is taxed, so the cash value is a fraction of the figure shown.

## The autumn series

${autumnTable}

The IRS index lists no October table for 2017. The weeks used end between October 16 and October 30.

## Why 2020 and 2021 stand out

The October 2020 table includes about ${millions(y2020.interestOnly!)} interest-only payments to people who had already received a refund. This post takes them out.

Left in, they would put that year's average at ${dollars(y2020.published!.average)} instead of ${dollars(y2020.average)}. The 2020 count of returns also includes millions filed only to claim stimulus payments.

Through late October 2021 the IRS counted ${millions(week(2021, "autumn").refunds)} refunds, well above the ${millions(autumn.refunds)} of ${LATEST}. Both 2020 and 2021 were pandemic years, and a poor yardstick for an ordinary season.

## After inflation

Prices rose a good deal over this period. Restated in April ${LATEST} dollars, the ${FIRST} refund was worth ${dollars(Math.round(realThen))}.

The ${LATEST} average is ${signed(realRise)} on ${LATEST - 1} in the same terms. So most of this year's rise survives the adjustment.

Over the longer run it looks different. Average refunds in ${beaten.join(", ")} were all larger than ${LATEST}'s after inflation. The ${level.join()} average was about level with it.

## The spring picture

${springTable}

The spring weeks show the same shape. In ${LATEST} the average was ${dollars(spring.average)} in the week ending ${monthDay(spring.date)}, up ${springRise.toFixed(1)}% on a year earlier.

Spring figures for 2020 and 2021 are hard to compare, because filing deadlines were moved in both years.

## Fewer paper checks

The way refunds arrive also changed. The IRS issued ${millions(PAYMENTS.paperNow)} paper check refunds from January 1 to May 26, ${LATEST}, against ${millions(PAYMENTS.paperBefore)} a year before.

Direct deposit reached about ${PAYMENTS.depositShare}% of those receiving refunds, up from ${PAYMENTS.depositBefore}%. These figures come from the National Taxpayer Advocate's review of the season.

## What a refund is and is not

A refund is the gap between what was paid during the year and what was owed. A bigger one can mean a lower tax bill, or simply more withheld in advance.

So the average refund is not a measure of anyone's tax cut. Two households with the same tax can get very different refunds.

An average also hides the spread. These weekly pages give no median and no breakdown by income.

## What to watch next year

For ${LATEST}, Form W-4 already lets workers account for tips, overtime, car loan interest and the senior deduction, so that less is withheld from each paycheck.

Those who do should see more take-home pay and, other things equal, a smaller refund. These statistics do not show how many have done so.

## How this was built

A script reads the IRS weekly tables, taking the week nearest May 10 and the last October week of each year. It removes the interest-only payments from October 2020. It checks that each total divided by its count matches the stated average.

Prices are the Bureau of Economic Analysis index for personal consumption spending, taken for April of each year. Refunds issued at other times of year are adjusted with the same April figure, and another price measure would give a somewhat different gap. Data retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[IRS-Weekly]: Internal Revenue Service — Filing season statistics by year https://www.irs.gov/newsroom/filing-season-statistics-by-year
[IRS-October]: Internal Revenue Service — Filing season statistics for week ending Oct. 16, ${LATEST} ${autumn.url}
[IRS-May]: Internal Revenue Service — Filing season statistics for week ending May 8, ${LATEST} ${spring.url}
[IRS-2020]: Internal Revenue Service — Filing season statistics for week ending Oct. 16, 2020 ${y2020.url}
[IRS-Withholding]: Internal Revenue Service — IRS announces no changes to individual information returns or withholding tables for 2025 under the One, Big, Beautiful Bill Act (IR-2025-82) https://www.irs.gov/newsroom/irs-announces-no-changes-to-individual-information-returns-or-withholding-tables-for-2025-under-the-one-big-beautiful-bill-act
[IRS-Pub505]: Internal Revenue Service — Publication 505 (${LATEST}), Tax Withholding and Estimated Tax https://www.irs.gov/publications/p505
[Treasury]: U.S. Department of the Treasury — New Analysis: The Working Families Tax Cuts Delivers the Largest Share of Tax Relief to American Families and Workers, June 2, ${LATEST} https://home.treasury.gov/news/press-releases/sb0517
[TAS]: Taxpayer Advocate Service — Review of the ${LATEST} filing season https://www.taxpayeradvocate.irs.gov/reports/2027-objectives-report-to-congress/filing-season-review-27
[BEA]: Bureau of Economic Analysis — National Income and Product Accounts, monthly data (series DPCERG) https://apps.bea.gov/national/Release/TXT/NipaDataM.txt
`.trim();

export const post: Post = {
  id: "l2-refunds",
  slug: "average-tax-refund-rose-in-2026-still-buys-less-than-2015",
  title: "The Average Tax Refund Rose 10% in 2026 but Still Buys Less Than in 2015",
  excerpt: `The average refund reached ${dollars(autumn.average)}, up ${rise.toFixed(1)}% and the highest in dollars since at least ${FIRST}. After inflation, ${FIRST} refunds were larger.`,
  content,
  category: "Finance",
  themeId: "measurement-science",
  imageUrl: "/images/finance-average-tax-refund-rose-in-2026-still-buys-less-than-2015-hero.png",
  imageAlt: "Average federal tax refund by year, in dollars and adjusted for inflation",
  publishedAt: "2026-12-24",
  visualization: "l2-refunds",
  format: "data-story",
  tags: ["taxes", "IRS", "refunds", "inflation", "household finance"],
  keyPoints: [
    `${dollars(autumn.average)} average through ${day(autumn.date)}, ${signed(rise)} on ${LATEST - 1}.`,
    `${millions(autumn.refunds)} refunds, ${signed(change(autumn.refunds, autumn.refundsBefore))}.`,
    `In April ${LATEST} dollars the ${FIRST} average was ${dollars(Math.round(realThen))}.`,
    "Withholding tables for 2025 were not updated for the new law.",
  ],
};
