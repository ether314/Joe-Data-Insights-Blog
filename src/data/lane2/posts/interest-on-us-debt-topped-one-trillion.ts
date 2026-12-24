import type { Post } from "@/types/post";
import { NET_INTEREST, RATES, RETRIEVED, TO_DATE, YEARS } from "../interest.data";
import { claim, mdTable } from "./util";

const year = (y: number) => YEARS.find((r) => r.year === y)!;
const last = YEARS[YEARS.length - 1];
const low = year(2021);
const first = YEARS[0];
const bn = (v: number) => (v >= 1000 ? `$${(v / 1000).toFixed(2)} trillion` : `$${Math.round(v)} billion`);
const tn = (v: number) => `$${(v / 1000).toFixed(1)} trillion`;
const pct = (v: number) => `${v.toFixed(2)}%`;
const share = (y: number) => Math.round((100 * year(y).publicInterest) / year(y).receipts!);
const marketable = RATES.filter((r) => r.marketable !== undefined);
const rateNow = marketable[marketable.length - 1];
const rateFirst = marketable[0];
const rateLow = marketable.reduce((a, b) => (b.marketable! < a.marketable! ? b : a));
const monthName = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const growth = Math.round((TO_DATE.publicInterest / TO_DATE.earlier - 1) * 100);

const yearTable = mdTable(
  ["Fiscal year", "Interest on public issues", "Interest to government accounts", "Total"],
  [...YEARS].reverse().slice(0, 8).map((r) => [String(r.year), bn(r.publicInterest), bn(r.accountInterest), bn(r.publicInterest + r.accountInterest)]),
);
const driverTable = mdTable(
  ["End of fiscal year", "Debt held by the public", "Average rate on marketable debt", "Federal receipts that year"],
  [2015, 2019, 2021, 2023, last.year].map((y) => [String(y), tn(year(y).debtPublic), pct(year(y).rate), tn(year(y).receipts!)]),
);
const steps = YEARS.slice(1).map((r, i) => ({ year: r.year, step: r.publicInterest - YEARS[i].publicInterest }));
const biggest = steps.reduce((a, b) => (b.step > a.step ? b : a));
const stepTable = mdTable(
  ["Fiscal year", "Change in interest on public issues"],
  steps.filter((s) => s.year > low.year).map((s) => [String(s.year), `+${bn(s.step)}`]),
);
const shareTable = mdTable(
  ["Fiscal year", "Interest on public issues per $100 of receipts, in dollars"],
  YEARS.filter((r) => r.receipts !== null).map((r) => [String(r.year), ((100 * r.publicInterest) / r.receipts!).toFixed(1)]),
);
const rateTable = mdTable(
  ["Security type", "Average rate, September 2021", `Average rate, ${monthName(rateNow.date)}`],
  ([["Bills", "bills"], ["Notes", "notes"], ["Bonds", "bonds"], ["All marketable, excluding TIPS and floating-rate notes", "marketable"]] as const).map(([name, key]) => [name, pct(RATES.find((r) => r.date === "2021-09-30")![key]!), pct(rateNow[key]!)]),
);

claim(last.year === 2026, "latest full fiscal year is 2026");
claim(NET_INTEREST.year === last.year && Math.abs(NET_INTEREST.value - last.publicInterest) < 30, "net interest close to public issues");
claim(last.publicInterest > 1000 && YEARS.slice(0, -1).every((r) => r.publicInterest < 1000), "first year above one trillion");
claim(last.publicInterest / low.publicInterest > 2.5 && last.publicInterest / low.publicInterest < 3, "nearly tripled since 2021");
claim(last.debtPublic / low.debtPublic < 1.6 && last.rate / low.rate > 2, "rate rose more than debt");
claim(steps.filter((s) => s.year > low.year).every((s) => s.step > 0), "higher every year since 2021");
claim(biggest.year === 2024, "biggest step in 2024");
claim(share(2026) === 20 && share(2015) === 8, "share of receipts");
claim(rateNow.marketable! < rateFirst.marketable!, "rate still below 2001");
claim(TO_DATE.year === 2027 && TO_DATE.through === "2026-11-30" && growth > 10, "first two months of the new fiscal year running higher");

const content = `
The interest expense on Treasury securities issued to the public reached ${bn(last.publicInterest)} in fiscal year ${last.year}, which ended on September 30, ${last.year}. It is the first fiscal year in which this measure topped $1 trillion in Treasury's monthly series.

This is an expense recorded as it builds up, including discounts and inflation adjustments, not only cash paid during the year.

Five years earlier, in fiscal ${low.year}, the figure was ${bn(low.publicInterest)}. It has nearly tripled since.

## Two kinds of interest

${yearTable}

The government pays interest to outside holders, and it also credits interest to its own accounts, such as trust funds that hold Treasury securities. Most of the second kind is money one part of the government owes another.

This article leads with the first, interest on public issues. Adding both gives ${bn(last.publicInterest + last.accountInterest)} for fiscal ${last.year}, a larger figure that is sometimes quoted. The two are not measured quite alike: Treasury records most interest to government accounts when paid, and interest on marketable public issues as it builds up.

Neither is the same as "net interest" in the federal budget, which also subtracts interest the government receives and is measured differently.

## Why it rose: rate and debt together

${driverTable}

Treasury's average for marketable debt leaves out inflation-protected securities and floating-rate notes.

Debt held by the public rose from ${tn(low.debtPublic)} at the end of fiscal ${low.year} to ${tn(last.debtPublic)} at the end of fiscal ${last.year}. That is an increase of ${Math.round((last.debtPublic / low.debtPublic - 1) * 100)}%.

The average rate on marketable debt rose far more in proportion, from ${pct(low.rate)} to ${pct(last.rate)}. A larger balance and a higher rate multiply each other.

## The climb came in steps

${stepTable}

The largest yearly increase was in fiscal ${biggest.year}, at ${bn(biggest.step)}. The rise then continued at a slower pace, adding ${bn(last.publicInterest - year(last.year - 1).publicInterest)} in fiscal ${last.year}.

A slower pace of increase is not a fall. Each year since ${low.year} has been higher than the one before.

## Interest has outgrown revenue

Federal receipts rose ${Math.round((last.receipts! / low.receipts! - 1) * 100)}% between fiscal ${low.year} and fiscal ${last.year}. Interest on public issues rose ${Math.round((last.publicInterest / low.publicInterest - 1) * 100)}% over the same years.

When interest grows faster than revenue, it takes up a larger part of each dollar collected. That leaves less of that dollar for everything else, or means borrowing more to cover the same spending.

The data here cannot say which of those has happened, since it does not show spending choices.

## The rate is not high by every standard

The average rate on marketable debt was ${pct(rateFirst.marketable!)} in ${monthName(rateFirst.date)}, above the ${pct(rateNow.marketable!)} of ${monthName(rateNow.date)}. It then fell, over many years and unevenly, to a low of ${pct(rateLow.marketable!)} in ${monthName(rateLow.date)}.

What differs now is the size of the balance that the rate applies to. The same rate costs far more on a debt several times larger.

## Why the average moves slowly

${rateTable}

The average covers securities sold at many different times. Bills mature within a year and are soon replaced at current rates, while notes and bonds keep the rate set when they were sold.

So the average follows market rates with a delay. As older, cheaper notes mature and are refinanced, the average can keep rising even when new borrowing costs are flat, or keep falling after rates have turned. This article does not forecast which.

## Interest against revenue

${shareTable}

For every $100 the government took in during fiscal ${last.year}, interest on public issues came to about $${share(last.year)}. In fiscal 2015 it was about $${share(2015)}.

Treat this as a rough gauge. The interest figure is an accounting expense that builds up as it is owed, while receipts are cash, so the two are not measured the same way.

Receipts also swing from year to year, which moves the ratio even if interest is steady.

## The new fiscal year

In October and November ${TO_DATE.year - 1}, the first two months of fiscal ${TO_DATE.year}, interest on public issues was ${bn(TO_DATE.publicInterest)}. In the same two months a year earlier it was ${bn(TO_DATE.earlier)}, so it is running ${growth}% higher.

Two months are a weak basis for a full-year estimate. Some interest charges are uneven across the calendar.

## Inflation is part of the bill

Some Treasury securities are inflation-protected: their principal rises with consumer prices. That increase is counted as interest expense as it happens.

High inflation therefore raises the expense directly, apart from any change in interest rates, and low inflation reduces it.

## Who receives the money

"Public issues" means Treasury securities other than the Government Account Series, the special securities used mainly by federal trust funds. Holders include households, funds, banks, foreign holders and the Federal Reserve. It is close to, but not the same as, "debt held by the public", which also counts some government account securities.

These tables do not divide the interest among them. Some of what is paid to the Federal Reserve can return to the Treasury, depending on the central bank's own earnings.

## How to read a debt headline

Check which interest figure is used: public issues, the total including government accounts, or net interest in the budget. Adding government accounts puts about ${bn(last.accountInterest)} on top of public issues. Net interest in the budget, ${bn(NET_INTEREST.value)} in fiscal ${NET_INTEREST.year}, happens to land close to the public-issues figure.

Then check the year. Fiscal years run from October to September, so "${last.year}" here ends three months before the calendar year does.

## How this was built

A script downloads Treasury's monthly interest expense, average interest rates, debt outstanding and monthly statement of receipts from the Fiscal Data service. It checks that every fiscal year has twelve months. The data was retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

The series used here starts with fiscal ${first.year}, the first full year in the interest expense file.

Sources:
[Treasury-Interest]: U.S. Treasury, Fiscal Data — Interest expense on the public debt outstanding https://fiscaldata.treasury.gov/datasets/interest-expense-debt-outstanding/
[Treasury-Rates]: U.S. Treasury, Fiscal Data — Average interest rates on U.S. Treasury securities https://fiscaldata.treasury.gov/datasets/average-interest-rates-treasury-securities/
[Treasury-Debt]: U.S. Treasury, Fiscal Data — Debt to the penny https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/
[Treasury-MTS]: U.S. Treasury, Fiscal Data — Monthly Treasury Statement https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/
`.trim();

export const post: Post = {
  id: "l2-interest",
  slug: "interest-on-us-debt-topped-one-trillion-in-fiscal-2026",
  title: "Interest on Publicly Issued U.S. Debt Topped $1 Trillion in Fiscal 2026",
  excerpt: `${bn(last.publicInterest)} in fiscal ${last.year}, up from ${bn(low.publicInterest)} in ${low.year}. The average rate rose much faster than the debt did.`,
  content,
  category: "Finance",
  themeId: "measurement-science",
  imageUrl: "/images/finance-interest-on-us-debt-topped-one-trillion-in-fiscal-2026-hero.png",
  imageAlt: "Interest expense on U.S. Treasury securities issued to the public by fiscal year, 2011 to 2026",
  publishedAt: "2026-12-24",
  visualization: "l2-interest",
  format: "data-story",
  tags: ["federal debt", "interest", "Treasury", "budget", "rates"],
  keyPoints: [
    `Fiscal ${last.year}: ${bn(last.publicInterest)} of interest on public issues.`,
    `Debt held by the public ${tn(low.debtPublic)} → ${tn(last.debtPublic)}; average rate ${pct(low.rate)} → ${pct(last.rate)}.`,
    `About $${share(last.year)} per $100 of federal receipts, against $${share(2015)} in 2015.`,
    `Fiscal ${TO_DATE.year} is running ${growth}% higher so far.`,
  ],
};
