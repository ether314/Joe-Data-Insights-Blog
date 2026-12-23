import type { Post } from "@/types/post";
import { ALL, BY_AGENCY, RETRIEVED } from "../contract-months.data";
import { billions, claim, mdTable, num } from "./util";

const money = (dollars: number) => billions(dollars / 1e9);
const MONTHS = ["October", "November", "December", "January", "February", "March", "April", "May", "June", "July", "August", "September"];
const SEPTEMBER = 11;
type Year = (typeof ALL)[number];
const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
const share = (y: Year, m = SEPTEMBER) => (100 * y.months[m]) / sum(y.months);
const pct = (v: number) => Math.round(v);
const first = ALL[0];
const last = ALL.at(-1)!;
const low = ALL.reduce((a, b) => (share(b) < share(a) ? b : a));
const high = ALL.reduce((a, b) => (share(b) > share(a) ? b : a));
const average = Array.from({ length: 12 }, (_, m) => sum(ALL.map((y) => share(y, m))) / ALL.length);
const secondBiggest = (y: Year) => Math.max(...y.months.slice(0, SEPTEMBER));
const even = 100 / 12;
const q4 = (y: Year) => (100 * sum(y.months.slice(9))) / sum(y.months);
const agencies = BY_AGENCY.map((a) => {
  const recent = a.years.slice(-5);
  return {
    name: a.name,
    september: sum(recent.map((y) => share(y))) / recent.length,
    latest: a.years.at(-1)!,
  };
}).sort((a, b) => b.september - a.september);
const defense = BY_AGENCY.find((a) => a.name === "Department of Defense")!.years.at(-1)!;

/** Government-wide months minus the Defense Department's. */
const civilian: Year[] = ALL.map((y) => {
  const dod = BY_AGENCY.find((a) => a.name === "Department of Defense")!.years.find((d) => d.year === y.year)!;
  return { year: y.year, months: y.months.map((v, m) => v - dod.months[m]) };
});
const civilianTable = mdTable(
  ["Fiscal year", "Defense September share", "All other buyers"],
  [2008, 2013, 2018, 2023, 2025].map((year) => {
    const dod = BY_AGENCY.find((a) => a.name === "Department of Defense")!.years.find((d) => d.year === year)!;
    return [String(year), `${share(dod).toFixed(1)}%`, `${share(civilian.find((c) => c.year === year)!).toFixed(1)}%`];
  }),
);
const exceptions = civilian.filter((y) => y.months[SEPTEMBER] <= secondBiggest(y));
claim(exceptions.length === 1 && exceptions[0].year === 2010, "outside Defense, September trails only in 2010");
claim(exceptions[0].months.indexOf(secondBiggest(exceptions[0])) === 10, "August led that year");

const energyMonths = BY_AGENCY.find((a) => a.name === "Department of Energy")!.years.slice(-5);
const energyAverage = MONTHS.map((name, m) => ({ name, m, share: sum(energyMonths.map((y) => share(y, m))) / energyMonths.length }));
/** The Energy Department's three biggest months, in fiscal-year order. */
const energyPeaks = [...energyAverage].sort((a, b) => b.share - a.share).slice(0, 3).sort((a, b) => a.m - b.m).map((v) => v.name);
claim([...energyPeaks].sort().join() === "April,January,October", "Energy peaks in January, April and October");

const monthTable = mdTable(
  ["Month", `Average share, ${first.year}–${last.year}`, `${last.year} dollars`, `${last.year} share`],
  MONTHS.map((name, m) => [name, `${average[m].toFixed(1)}%`, money(last.months[m]), `${share(last, m).toFixed(1)}%`]),
);
const yearTable = mdTable(
  ["Fiscal year", "All contract dollars", "September", "September share"],
  [2008, 2011, 2014, 2017, 2020, 2023, 2024, 2025].map((year) => {
    const y = ALL.find((v) => v.year === year)!;
    return [String(year), money(sum(y.months)), money(y.months[SEPTEMBER]), `${share(y).toFixed(1)}%`];
  }),
);
const agencyTable = mdTable(
  ["Department or agency", `September share, average ${last.year - 4}–${last.year}`, `All contracts, ${last.year}`],
  agencies.map((a) => [a.name, `${pct(a.september)}%`, money(sum(a.latest.months))]),
);

claim(first.year === 2008 && last.year === 2025, "series runs 2008 to 2025");
claim(ALL.every((y) => y.months[SEPTEMBER] > secondBiggest(y)), "September is the biggest month every year");
claim(share(low) > 1.75 * even, "even the lowest September is well above an even month");
claim(average.indexOf(Math.max(...average)) === SEPTEMBER, "September leads on average");
claim(agencies.at(-1)!.name === "Department of Energy" && agencies.at(-1)!.september < even, "Energy is lowest and under an even month");
claim(q4(last) > 30, "July to September carries more than 30%");

const content = `
In fiscal ${last.year}, U.S. federal agencies committed ${money(last.months[SEPTEMBER])} to contracts in September alone. That was ${pct(share(last))}% of the year's ${money(sum(last.months))}. If the money were spread evenly, a month would carry about ${even.toFixed(1)}%.

September was the biggest month for contract dollars in every one of the ${num(ALL.length)} fiscal years from ${first.year} to ${last.year}.

## What the numbers measure

The government's fiscal year runs from October 1 to September 30, so September is its last month. The figures here are contract obligations: legal commitments to pay for goods and services. They are not the date money leaves the Treasury, and a contract signed in September may be for work done mostly in the following year.

The totals are net. When an agency cancels or reduces an earlier commitment, the amount counts as negative in the month the change is recorded. Grants, loans, benefit payments and federal salaries are not contracts and are not here.

## The shape of a year

${monthTable}

The climb starts before September. July through September held ${pct(q4(last))}% of contract dollars in ${last.year}, although they are one quarter of the calendar.

## Year after year

${yearTable}

The September share ran from ${share(low).toFixed(1)}% in ${low.year} to ${share(high).toFixed(1)}% in ${high.year}. It moved around from year to year but never came close to an ordinary month.

The period covers several changes of president and party control of Congress, the automatic spending cuts of 2013 and the emergency spending of the pandemic. The September peak appears in every year of it.

## Outside the Pentagon

The Department of Defense is so large that it could be driving the whole pattern. It is not. Taking its contracts out leaves September as the biggest month for the remaining buyers in ${civilian.length - exceptions.length} of ${civilian.length} years. The exception is ${exceptions[0].year}, when August was slightly ahead.

${civilianTable}

The September peak therefore appears both at Defense and among all other buyers taken together.

## Why the end of the year is busy

Much federal funding is available only for a limited time. Money appropriated for one year that is not obligated by September 30 generally cannot be used for new commitments afterward. A program office that waits may lose the chance to buy what it planned.

The timing of budgets matters as well. Congress often fails to pass full-year appropriations by October 1. Agencies then run on temporary funding, which limits new projects, and the full amounts arrive with fewer months left to use them.

Contracting itself takes time. Writing requirements, inviting bids and reviewing them can take months, so work started early in the year tends to finish late in it.

These are the usual explanations. The monthly totals cannot say how much each one contributes.

## Differences between agencies

${agencyTable}

The table shows five-year averages because single years can swing sharply for one agency. Of these ${BY_AGENCY.length === 8 ? "eight" : num(BY_AGENCY.length)}, the ${agencies[0].name} had the highest average September share, ${pct(agencies[0].september)}%, and the ${agencies.at(-1)!.name} the lowest, ${pct(agencies.at(-1)!.september)}%, which is below an even month. Its obligations peak in ${energyPeaks[0]}, ${energyPeaks[1]} and ${energyPeaks[2]} instead. Much of its contract money runs national laboratories and cleanup sites, and the pattern suggests those contracts are funded in installments.

The Department of Defense obligated ${money(sum(defense.months))} in ${last.year}, ${pct((100 * sum(defense.months)) / sum(last.months))}% of all contract dollars, so its habits shape the government-wide line.

Departments differ in what they buy and how their money is provided. Some have funds that stay available for several years, which eases the deadline. Others fund large contracts on schedules set by the contract itself.

## Is it waste?

A September peak does not by itself show that money was wasted. Much of it may be planned purchases that simply finish on the deadline. Exercising an option on an existing service contract is routine, and a fiscal-year deadline gives it a natural date.

The concern is narrower: purchases hurried through to avoid losing funds may get less competition or less review. Testing that requires looking at individual contracts, their competition and their results. Monthly totals cannot do it.

## What these figures leave out

The Defense Department publishes its contract actions about 90 days late, so fiscal ${last.year + 1} was not yet complete when these figures were retrieved. Records are also corrected over time, and a later download can differ slightly.

Amounts are in the dollars of each year, without adjustment for inflation. Growth in the totals therefore overstates growth in what was bought. The September share is not affected, because it compares months within the same year.

The search service used here starts in October 2007. It cannot show whether the pattern was stronger or weaker before then.

## How this was built

A script asks USAspending.gov, the government's official spending database, for monthly contract obligations, overall and for ${BY_AGENCY.length} large departments and agencies. It covers contract awards and the obligations recorded directly on umbrella agreements, known as indefinite delivery vehicles. Every number and chart comes from those replies, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[USAspending]: U.S. Department of the Treasury — USAspending.gov https://www.usaspending.gov/
[USAspending-API]: USAspending.gov — API documentation https://api.usaspending.gov/docs/endpoints
`.trim();

export const post: Post = {
  id: "l2-federal-contract-september",
  slug: "federal-contract-spending-september-rush",
  title: `September Is the Federal Government's Biggest Contract Month, Every Year Since ${first.year}`,
  excerpt: `Agencies committed ${money(last.months[SEPTEMBER])} to contracts in September ${last.year}, ${pct(share(last))}% of the fiscal year's total.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-federal-contract-spending-september-rush-hero.png",
  imageAlt: "Federal contract obligations by fiscal month, with September far above the rest",
  publishedAt: "2026-12-23",
  visualization: "l2-contract-months",
  format: "data-story",
  tags: ["federal contracts", "government spending", "procurement", "fiscal year", "defense"],
  keyPoints: [
    `September held ${pct(share(last))}% of fiscal ${last.year} contract dollars.`,
    `It was the biggest month in all ${ALL.length} years from ${first.year}.`,
    `${agencies[0].name} had the highest September share of the agencies shown.`,
    `A September peak alone does not show waste.`,
  ],
};
