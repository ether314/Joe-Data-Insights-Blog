import type { Post } from "@/types/post";
import { MONTHS, RETRIEVED, YEARS } from "../corporate-tax.data";
import { claim, mdTable, num } from "./util";

const year = (fy: number) => YEARS.find((y) => y.fy === fy)!;
const now = YEARS[YEARS.length - 1];
const Y = now.fy;
const last = year(Y - 1);
const first = YEARS[0];

const change = (a: number, b: number) => 100 * (a / b - 1);
const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(1)}%`;
const usd = (v: number) => `$${v.toFixed(1)} billion`;
const pc = (v: number) => `${Math.abs(v).toFixed(1)}%`;
const b = (v: number) => `$${v.toFixed(1)}`;
const pct = (a: number, c: number) => `${(100 * (a / c)).toFixed(1)}%`;
const gdpShare = (y: (typeof YEARS)[number]) => (100 * y.net) / y.gdp;

const monthsOf = (fy: number) => MONTHS.filter((m) => m.fy === fy);
const sum = (fy: number, from: number, to: number) => monthsOf(fy).filter((m) => m.n >= from && m.n <= to).reduce((s, m) => s + m.net, 0);
const month = (fy: number, n: number) => monthsOf(fy).find((m) => m.n === n)!;
const BIG = [
  { name: "December", n: 3 },
  { name: "April", n: 7 },
  { name: "June", n: 9 },
  { name: "September", n: 12 },
];

const fall = last.net - now.net;
const lowerPayments = last.gross - now.gross;
const moreRefunds = now.refunds - last.refunds;
const early = change(sum(Y, 1, 11), sum(Y - 1, 1, 11));
const september = change(month(Y, 12).net, month(Y - 1, 12).net);
const nextMonths = monthsOf(Y + 1).length;
const lowerShare = YEARS.filter((y) => y.fy < Y && gdpShare(y) < gdpShare(now));

claim(Y === 2026 && first.fy === 2015, "fiscal 2015 to 2026");
claim(now.net < last.net && now.profits > last.profits && now.accrued > last.accrued, "cash fell while BEA profits and tax payable rose");
claim(lowerPayments > 0 && moreRefunds > 0, "both lower payments and more refunds");
claim(Math.abs(lowerPayments + moreRefunds - fall) < 0.01, "the two parts add to the fall");
claim(lowerShare.length > 0 && Math.max(...lowerShare.map((y) => y.fy)) === 2020, "lowest share of GDP since fiscal 2020");
claim(early < 0 && september > 0, "fell through August, rose in September");
claim(nextMonths === 2 && month(Y + 1, 2).net < 0, "two months of the next year, the second negative");
claim(now.adjusted > last.adjusted && change(now.adjusted, last.adjusted) < change(now.profits, last.profits), "the adjusted measure rose by less");
claim(change(now.individual, last.individual) > 0 && now.receipts > last.receipts, "individual and total receipts rose");

const changeTable = mdTable(
  ["Billions of dollars", `FY${Y - 1}`, `FY${Y}`, "Change"],
  [
    ["Payments received", b(last.gross), b(now.gross), signed(change(now.gross, last.gross))],
    ["Refunds paid", b(last.refunds), b(now.refunds), signed(change(now.refunds, last.refunds))],
    ["Net receipts", b(last.net), b(now.net), signed(change(now.net, last.net))],
  ],
);
const longTable = mdTable(
  ["Fiscal year", "Net receipts, billions", "Share of GDP", "Share of federal receipts"],
  YEARS.map((y) => [String(y.fy), b(y.net), `${gdpShare(y).toFixed(2)}%`, pct(y.net, y.receipts)]),
);
const bigTable = mdTable(
  ["Month", `Net in FY${Y - 1}, billions`, `Net in FY${Y}, billions`],
  BIG.map((m) => [m.name, b(month(Y - 1, m.n).net), b(month(Y, m.n).net)]),
);
const beaTable = mdTable(
  ["Billions of dollars", `FY${Y - 1}`, `FY${Y}`, "Change"],
  [
    ["Treasury net receipts (cash)", b(last.net), b(now.net), signed(change(now.net, last.net))],
    ["BEA federal corporate tax payable (estimate)", b(last.accrued), b(now.accrued), signed(change(now.accrued, last.accrued))],
    ["BEA corporate profits before tax (estimate)", `$${num(last.profits)}`, `$${num(now.profits)}`, signed(change(now.profits, last.profits))],
  ],
);

const content = `
The federal government collected ${usd(now.net)} in corporate income tax, after refunds, in fiscal ${Y}. The year before it collected ${usd(last.net)}. That is a fall of ${pct(fall, last.net)}.

Profits went the other way. By the Bureau of Economic Analysis (BEA) measure, corporate profits before tax were ${pc(change(now.profits, last.profits))} higher over the same twelve months.

Fiscal ${Y} ran from October 1, ${Y - 1}, to September 30, ${Y}. Treasury figures here are cash: what arrived, less what was paid back.

## What fell

${changeTable}

Of the ${usd(fall)} drop, ${usd(lowerPayments)} came from smaller payments and ${usd(moreRefunds)} from larger refunds.

Refunds rose much faster in percentage terms, but smaller payments account for more of the drop in dollars. The statement records how much was paid back, not why each company was owed it.

## The record since fiscal ${first.fy}

${longTable}

Measured against the size of the economy, fiscal ${Y} was the lowest since fiscal 2020.

An earlier low stretch began in fiscal 2018, when receipts fell ${pct(year(2017).net - year(2018).net, year(2017).net)}. A 2017 tax law had replaced a graduated schedule, under which the largest corporations paid 35 percent, with a flat 21 percent, among other changes.

Receipts recovered strongly from fiscal 2021. The IRS also postpones tax deadlines after some disasters, which can move payments from one fiscal year into another.

## When the money came in

Corporate payments arrive in lumps. Four months with large scheduled payments carry much of the year.

${bigTable}

From October through August, net receipts were ${pc(early)} below the same months a year earlier. September alone was ${pc(september)} higher.

So the year ended stronger than it had run. One month is not enough to call that a turn.

## A change to deductions

A law enacted on July 4, 2025, changed when companies may deduct two large kinds of spending.

It restored a 100 percent first-year depreciation deduction, often called bonus depreciation. That rate had been phasing down and stood at 40 percent for 2025.

The law made the full deduction permanent for qualifying property acquired after January 19, 2025.

It also restored immediate deduction of domestic research and experimental costs, beginning in 2025. Those costs had recently had to be spread over several years.

Companies may also deduct what remained of their 2022 to 2024 domestic research costs over one or two years. Some small businesses may apply the change to earlier years.

A larger deduction today lowers taxable income today. It can leave less to deduct later, so part of the effect is timing.

## A worked example

Suppose a company buys $100 million of qualifying equipment after January 19, 2025, places it in service that year and has ample taxable income. At a 21 percent rate, deducting the whole cost is worth $21 million in tax.

With full first-year expensing, all of it comes in year one. Under the earlier 40 percent rate, the bonus deduction would have delivered $8.4 million at once.

The rest would have come through regular depreciation, starting that year. So the law changes the timing by less than the full $21 million.

The example is arithmetic, not a measure of what companies did in fiscal ${Y}.

## The end of an older tax bill

The 2017 law placed a one-time tax on earnings that companies had accumulated abroad. Those electing to pay over time had eight annual installments.

The schedule was back-loaded: 8 percent in each of the first five years, then 15, 20 and 25 percent.

The income could first be reported in tax years from 2017 into 2019. For a calendar-year company that reported it for 2017, the last installment fell due in April 2025, inside fiscal ${Y - 1}.

Companies that reported it later, or use other tax years, had later dates, some in fiscal ${Y}.

That leaves less of this money to arrive in fiscal ${Y}. These figures do not show how much of the fall came from it, or from the deductions.

## BEA estimates of profits and tax point up

BEA measures something different from the Treasury, and its figures for the year moved in the opposite direction.

${beaTable}

The BEA figures here are fiscal-year averages of its quarterly annual rates. The tax figure estimates what is payable on profits as they are earned.

The profit line shown is not adjusted for inventory price gains or tax depreciation rules. BEA's adjusted measure rose ${pc(change(now.adjusted, last.adjusted))}.

The Treasury figure records payments as they arrive, including amounts for earlier years, and subtracts refunds. The two can diverge for a year or more.

The gap in fiscal ${Y} is unusually wide, and this article does not reconcile it. BEA's recent quarters are estimates that will be revised.

The profit total also is not the tax base. It includes businesses that do not pay the corporate income tax themselves, so dividing tax by it does not give a tax rate.

The federal corporate rate is 21 percent. Neither the 2025 deduction changes nor the end of the installments changes that rate.

## Within all federal receipts

Total federal receipts rose ${pc(change(now.receipts, last.receipts))} to $${num(now.receipts)} billion. Individual income taxes rose ${pc(change(now.individual, last.individual))}.

The corporate share slipped from ${pct(last.net, last.receipts)} of all receipts to ${pct(now.net, now.receipts)}.

## The first two months of fiscal ${Y + 1}

October and November ${Y} brought in ${usd(sum(Y + 1, 1, nextMonths))} net, against ${usd(sum(Y, 1, nextMonths))} in the same months of ${Y - 1}.

Refunds exceeded payments in November. These are small months, and they say little about the full year.

## What these figures cannot show

They do not say which industries or companies paid less. The statement reports one total for all corporations.

Nor do they say how much of the fall is permanent. Faster deductions shift tax between years, while other changes can lower it for good.

A fiscal year also mixes tax years. Payments and refunds during fiscal ${Y} relate to more than one year of company profits.

## What to keep in mind

Cash receipts are not the same as tax owed for a year. A fall can reflect timing as well as a lasting change.

Monthly figures are as first reported in each statement and may differ slightly from later revisions. Annual figures come from each September statement.

## How this was built

A script reads the Monthly Treasury Statement's tables on receipts by source, and four quarterly BEA series: GDP, two measures of profits and federal corporate tax payable. It checks that payments less refunds equal net receipts.

The statements about the law and the installment schedule come from IRS pages. Data retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Treasury-MTS]: U.S. Treasury Fiscal Data — Monthly Treasury Statement https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/
[BEA-NIPA]: Bureau of Economic Analysis — National income and product accounts, data files https://apps.bea.gov/national/Release/TXT/NipaDataQ.txt
[IRS-168k]: Internal Revenue Service — Notice 2026-11, additional first year depreciation https://www.irs.gov/pub/irs-drop/n-26-11.pdf
[IRS-RP]: Internal Revenue Service — Revenue Procedure 2025-28, research expenditures https://www.irs.gov/pub/irs-drop/rp-25-28.pdf
[IRS-542-2016]: Internal Revenue Service — Publication 542 for 2016, rates before 2018 https://www.irs.gov/pub/irs-prior/p542--2016.pdf
[IRS-174]: Internal Revenue Service — Business tax provisions, webinar text https://www.irs.gov/newsroom/understanding-the-working-families-tax-cuts-business-tax-provisions-youtube-video-text-script
[IRS-965]: Internal Revenue Service — IRC 965 transition tax procedures https://www.irs.gov/irm/part21/irm_21-005-013
[IRS-Disaster]: Internal Revenue Service — Tax relief in disaster situations https://www.irs.gov/newsroom/tax-relief-in-disaster-situations
[IRS-542]: Internal Revenue Service — Publication 542, Corporations https://www.irs.gov/publications/p542
`.trim();

export const post: Post = {
  id: "l2-corporate-tax",
  slug: "corporate-tax-receipts-fell-16-percent-in-fiscal-2026",
  title: "Corporate Income Tax Receipts Fell 16% as Profits Rose",
  excerpt: `Treasury collected $${Math.round(now.net)} billion in corporate income tax in fiscal ${Y}, down from $${Math.round(last.net)} billion, while BEA's pretax profits rose ${change(now.profits, last.profits).toFixed(0)}%.`,
  content,
  category: "Finance",
  themeId: "measurement-science",
  imageUrl: "/images/finance-corporate-tax-receipts-fell-16-percent-in-fiscal-2026-hero.png",
  imageAlt: "Federal corporate income tax receipts after refunds, fiscal years 2015 to 2026",
  publishedAt: "2026-12-24",
  visualization: "l2-corporate-tax",
  format: "data-story",
  tags: ["corporate tax", "federal budget", "Treasury", "profits", "tax law"],
  keyPoints: [
    `Net corporate income tax receipts fell ${pct(fall, last.net)} to ${usd(now.net)}.`,
    `Refunds rose from ${usd(last.refunds)} to ${usd(now.refunds)}.`,
    `BEA's pretax profits rose ${pc(change(now.profits, last.profits))}, and its estimate of tax payable rose too.`,
    `As a share of GDP, receipts were the lowest since fiscal 2020.`,
  ],
};
