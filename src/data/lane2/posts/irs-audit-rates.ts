import type { Post } from "@/types/post";
import { FY2025, RETRIEVED, REVISION, YEARS, type AuditYear } from "../irs-audits.data";
import { claim, mdTable, monthDay, num } from "./util";

type Key = keyof AuditYear["classes"];
const year = (y: number) => YEARS.find((r) => r.year === y)!;
const rate = (r: AuditYear, k: Key = "all") => (100 * r.classes[k].examined) / r.classes[k].filed;
const first = year(2010);
// The latest tax year that was past the usual three-year window well before the data were cut.
const settled = year(2019);
const pct = (v: number) => `${v.toFixed(v < 1 ? 2 : 1)}%`;
const oneIn = (v: number) => num(100 / v);
const fall = (k: Key) => Math.round(100 * (1 - rate(settled, k) / rate(first, k)));
const top = (r: AuditYear) => r.classes.top;
const open = YEARS.filter((r) => r.year >= 2022);
const share = (c: { filed: number; examined: number }) => (100 * c.examined) / c.filed;
const early = share(REVISION.all);
const examined = (r: AuditYear) => r.classes.all.examined;
const millions = (r: AuditYear) => `${(r.classes.all.filed / 1e6).toFixed(1)} million`;

claim(rate(first) > 0.95 && rate(first) < 1.05 && oneIn(rate(settled)) === "309", "about 1 in 100, then about 1 in 300");
claim((["all", "u25", "u50", "u75", "u100", "u200", "u500", "u1m", "u5m", "u10m", "top", "eitc"] as Key[]).every((k) => rate(settled, k) < rate(first, k)), "every group fell");
claim(rate(settled, "top") > rate(year(2017), "top"), "the top group rose again for 2019");
claim(rate(settled, "eitc") > 2 * rate(settled), "credit claimants examined more than twice as often");
claim(settled.classes.all.filed > first.classes.all.filed && examined(settled) < 0.4 * examined(first), "more returns, far fewer exams");
claim(Math.abs(top(settled).examined / top(first).examined - 1) < 0.05 && top(settled).filed > 1.7 * top(first).filed, "top group: same exams, more returns");
claim(share(REVISION.u5m) < rate(year(REVISION.year), "u5m"), "the bracket rose later");
claim(rate(settled, "none") < rate(first, "none"), "no-income group fell too");
claim(FY2025.underreporter > FY2025.exams, "more underreporter cases than exams");
claim(early < rate(year(REVISION.year)) && rate(year(REVISION.year)) - early < 0.05, "a small later rise");
claim(rate(year(2013)) < 0.7 * rate(first) && rate(year(2016)) > 0.8 * rate(year(2013)) && rate(settled) < 0.65 * rate(year(2016)), "fall early and late in the decade");
claim(rate(year(2020)) < 0.35 && rate(year(2021)) < 0.35, "2020 and 2021 stayed low");

const yearTable = mdTable(
  ["Tax year", "Individual returns", "Examined or in process", "Share"],
  YEARS.map((r) => [r.year >= 2022 ? `${r.year} (still open)` : String(r.year), `${(r.classes.all.filed / 1e6).toFixed(1)} million`, num(r.classes.all.examined), pct(rate(r))]),
);
const GROUPS: [string, Key][] = [
  ["No positive income", "none"],
  ["$1 to $25,000", "u25"],
  ["$25,000 to $50,000", "u50"],
  ["$50,000 to $75,000", "u75"],
  ["$75,000 to $100,000", "u100"],
  ["$100,000 to $200,000", "u200"],
  ["$200,000 to $500,000", "u500"],
  ["$500,000 to $1 million", "u1m"],
  ["$1 million to $5 million", "u5m"],
  ["$5 million to $10 million", "u10m"],
  ["$10 million or more", "top"],
];
const groupTable = mdTable(
  ["Total positive income", `Tax year ${first.year}`, `Tax year ${settled.year}`, "Change"],
  GROUPS.map(([name, k]) => [name, pct(rate(first, k)), pct(rate(settled, k)), `${fall(k)}% lower`]),
);

const content = `
For tax year ${first.year}, the Internal Revenue Service examined about one in ${oneIn(rate(first))} individual income tax returns. For tax year ${settled.year}, it was about one in ${oneIn(rate(settled))}.

That is a drop from ${pct(rate(first))} to ${pct(rate(settled))}. The figures come from the IRS Data Book, the agency's annual statistical report.

An examination is what most people call an audit. The rates here count returns already examined plus those still under examination.

## A tax year is not an audit year

Each figure is tied to the year of the income, not the year the audit happened. A ${settled.year} return was filed in ${settled.year + 1}, and it could be examined for years afterward.

The usual window is three years from when the return was due. It is six years for large understatements of income, and fraud has no limit.

That is why the newest years look low: many of their audits have not been opened yet.

## The long slide

${yearTable}

Among years past the normal window, the biggest one-year drop came between ${2012} and ${2013}, from ${pct(rate(year(2012)))} to ${pct(rate(year(2013)))}.

Years 2020 and 2021 sit close to 2019, at ${pct(rate(year(2020)))} and ${pct(rate(year(2021)))}. The IRS describes 2021 as the newest year past the normal window, though any figure can still change.

The ${open.map((r) => r.year).join(" and ")} rows are different. Treat them as unfinished rather than as a further decline.

## More returns, far fewer exams

The IRS received ${millions(first)} individual returns for ${first.year} and ${millions(settled)} for ${settled.year}. Over the same span, the number examined fell from ${num(examined(first))} to ${num(examined(settled))}.

So the lower rate is not only a matter of dividing by a larger number. The count of exams itself fell by ${num(100 * (1 - examined(settled) / examined(first)))}%.

## How much can a year still change?

Each new Data Book updates the nine most recent tax years it shows. Older years are no longer revised.

Comparing editions shows how much a figure can move.

For tax year ${REVISION.year}, the ${REVISION.edition} edition showed ${pct(early)} of individual returns examined or in process. The 2025 edition shows ${pct(rate(year(REVISION.year)))}.

That is a small change next to the fall over the decade. Some groups move more: for returns with $1 million to $5 million, the ${REVISION.year} rate went from ${pct(share(REVISION.u5m))} to ${pct(rate(year(REVISION.year), "u5m"))}.

## By income

${groupTable}

Every income group was examined less often for ${settled.year} than for ${first.year}. The groups are not adjusted for inflation, so their membership changes over time.

The IRS sorts returns by total positive income. That adds up the positive sources of income on a return and leaves out losses, so it differs from taxable income.

## The very highest incomes

Among returns with positive income, those with ${"$"}10 million or more were examined most often for both ${first.year} and ${settled.year}. For ${first.year}, ${pct(rate(first, "top"))} were, or more than one in five.

The share fell to ${pct(rate(year(2017), "top"))} for 2017, then rose to ${pct(rate(settled, "top"))} for ${settled.year}. For ${2021} it stands at ${pct(rate(year(2021), "top"))}.

The number of exams here barely changed: ${num(top(first).examined)} for ${first.year} and ${num(top(settled).examined)} for ${settled.year}. The rate fell because such returns rose from ${num(top(first).filed)} to ${num(top(settled).filed)}.

For ${2021} there were ${num(top(year(2021)).examined)} exams among ${num(top(year(2021)).filed)} returns. In a group this small, a few hundred exams move the rate by a full point.

## The earned income tax credit

The earned income tax credit goes mainly to lower-earning workers. The IRS reports exams picked because of a claim for this credit.

For ${settled.year}, those exams equaled ${pct(rate(settled, "eitc"))} of returns claiming it, against ${pct(rate(settled))} for all individual returns. So claimants were examined at least ${(rate(settled, "eitc") / rate(settled)).toFixed(1)} times as often as average.

The rate still fell, from ${pct(rate(first, "eitc"))} for ${first.year}.

## Most audits arrive by mail

In fiscal year 2025, the IRS closed ${num(FY2025.exams)} examinations of individual income tax returns. ${num(FY2025.mail)} of them, or ${num((100 * FY2025.mail) / FY2025.exams)}%, were done by correspondence.

The other ${num(FY2025.field)} were field examinations, the more involved kind. A rate that counts both treats a mailed question and a detailed review alike.

## A letter is not always an audit

The IRS also checks returns without examining them. Its Automated Underreporter program compares returns with forms from employers, banks and others.

That program closed ${num(FY2025.underreporter)} cases in fiscal year 2025, more than twice the number of individual exams. The IRS also sent ${num(FY2025.mathNotices)} math error notices on individual returns.

So the chance of hearing from the IRS about a return is higher than the audit rate alone suggests.

## How to read a rate like this

A rate of ${pct(rate(settled))} means about one return in ${oneIn(rate(settled))}. It describes a whole year of returns after the fact.

It is not a forecast for a return filed today. The newest complete year is several years old, and enforcement plans can change in either direction.

Comparisons work best between years of similar age. Setting a finished year against one still open would exaggerate any fall.

## What the rates do not say

These are averages, not personal odds. Returns are chosen for reasons, so two people with the same income can face very different chances.

The tables do not explain why rates fell. Budgets, staffing, priorities and the pandemic are all discussed elsewhere, and none can be measured from these figures.

A lower rate also does not show how much tax goes unpaid, or how much an audit would collect.

## How this was built

A script reads the examination coverage table from four Data Book editions, fiscal years 2020, 2022, 2024 and 2025. Each tax year comes from the newest of those that shows it.

Figures for ${first.year} and ${first.year + 1} are therefore as of the 2020 edition. Later audits could have nudged them.

The share is examined and in-process returns divided by returns filed. Where the IRS withholds a very small count of open cases to protect taxpayers, the script counts none.

Data retrieved on ${monthDay(RETRIEVED)}, ${RETRIEVED.slice(0, 4)}.

Sources:
[IRS-2025]: IRS Data Book 2025 — Table 3-1, examination coverage https://www.irs.gov/pub/irs-soi/25db-3-01-ex.xlsx
[IRS-2024]: IRS Data Book 2024 — Table 17, examination coverage https://www.irs.gov/pub/irs-soi/24dbs03t17ex.xlsx
[IRS-2022]: IRS Data Book 2022 — Table 17, examination coverage https://www.irs.gov/pub/irs-soi/22dbs03t17ex.xlsx
[IRS-2020]: IRS Data Book 2020 — Table 17, examination coverage https://www.irs.gov/pub/irs-soi/20dbs03t17ex.xlsx
[IRS-Fig4]: IRS Data Book 2025 — Figure 4, compliance activities https://www.irs.gov/pub/irs-soi/25dbfigure04.xlsx
[IRS-Types]: IRS Data Book 2025 — Table 3-2, examinations by type https://www.irs.gov/pub/irs-soi/25db-3-02-ex.xlsx
[IRS-Math]: IRS Data Book 2025 — Table 3-9, math errors https://www.irs.gov/pub/irs-soi/25db-3-09-nm.xlsx
`.trim();

export const post: Post = {
  id: "l2-audits",
  slug: "irs-audit-rate-fell-from-1-in-100-to-1-in-300",
  title: "IRS Audit Rates Fell From 1 in 100 to 1 in 300",
  excerpt: `The IRS examined ${pct(rate(first))} of individual returns for ${first.year} and ${pct(rate(settled))} for ${settled.year}. Every income group fell. See the rates by income.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-irs-audit-rate-fell-from-1-in-100-to-1-in-300-hero.png",
  imageAlt: "Share of individual income tax returns the IRS examined, tax years 2010 to 2021",
  publishedAt: "2026-12-24",
  visualization: "l2-audits",
  format: "data-story",
  tags: ["IRS", "audits", "taxes", "income", "earned income tax credit"],
  keyPoints: [
    `Individual returns examined: ${pct(rate(first))} for ${first.year}, ${pct(rate(settled))} for ${settled.year}.`,
    `For $10 million or more the rate went from ${pct(rate(first, "top"))} to ${pct(rate(settled, "top"))}.`,
    `Earned income tax credit claimants were examined at least twice as often as average for ${settled.year}.`,
    `${num((100 * FY2025.mail) / FY2025.exams)}% of individual exams closed in fiscal 2025 were done by mail.`,
  ],
};
