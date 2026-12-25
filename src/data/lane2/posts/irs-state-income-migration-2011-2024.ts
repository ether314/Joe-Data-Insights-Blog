import type { Post } from "@/types/post";
import { HEADLINE, NATIONAL, STATES, TOP_FLOWS, YEARS } from "../irs-migration.data";
import { billions, claim, mdTable, num } from "./util";

const codes = Object.keys(STATES);
const last = YEARS.length - 1;
const households = (s: string, i: number) => STATES[s][i][0] - STATES[s][i][1];
const income = (s: string, i: number) => (STATES[s][i][2] - STATES[s][i][3]) / 1e6;
const rank = (s: string, i: number, f: (s: string, i: number) => number) => [...codes].sort((a, b) => f(b, i) - f(a, i)).indexOf(s) + 1;
const avgIn = (s: string) => (STATES[s][last][2] * 1000) / STATES[s][last][0];
const avgOut = (s: string) => (STATES[s][last][3] * 1000) / STATES[s][last][1];
const cumulative = (s: string) => YEARS.reduce((sum, _, i) => sum + income(s, i), 0);
const byCumulative = [...codes].sort((a, b) => cumulative(b) - cumulative(a));
const gainersByYear = YEARS.map((_, i) => codes.filter((s) => households(s, i) > 0).length);
const richerArrivals = codes.filter((s) => avgIn(s) > avgOut(s)).length;
const national = (year: string) => NATIONAL.find((y) => y.year === year)!;
const { latest, flPeak, gainersReturns, losersReturns, gainersAgi, losersAgi, latestYear } = HEADLINE;
const dollars = (v: number) => `$${num(v)}`;
const flFromHouseholds = (households("FL", last) * avgIn("FL")) / 1e9;
claim(flFromHouseholds < latest.FL.netAgiBn / 2, "most of Florida's net income comes from the gap in averages");

claim(YEARS.every((_, i) => rank("FL", i, income) === 1), "Florida led in net income in every year");
claim(YEARS.slice(3, 11).every((_, k) => rank("FL", k + 3, households) === 1) && YEARS[3] === "2014–15" && YEARS[10] === "2021–22", "Florida led in households 2014–15 to 2021–22");
claim(rank("FL", last, households) === 5 && rank("NC", last, households) === 1, "North Carolina first, Florida fifth");
claim(flPeak.year === "2020–21", "Florida peak year");
claim(YEARS.slice(1, last).every((_, k) => households("FL", k + 1) > households("FL", last)), "Florida's smallest gain since 2011–12");
claim(losersReturns[0].state === "CA" && [9, 10, 11, 12].every((i) => rank("CA", i, households) === codes.length), "California last since 2020–21");
claim(Math.abs(losersReturns[0].value) > Math.abs(losersReturns[1].value + losersReturns[2].value), "California lost more than the next two combined");
claim(gainersByYear[last] === Math.max(...gainersByYear), "most gaining states in the latest year");
claim(byCumulative[0] === "FL" && byCumulative.at(-1) === "NY", "cumulative leaders");
claim(national("2014–15").returns < national("2013–14").returns * 0.85, "2014–15 dip");
claim(national("2016–17").returns > national("2015–16").returns * 1.25, "2016–17 jump");

const gainRows = (list: typeof gainersReturns, f: (v: number) => string) => list.map((s) => [s.name, f(s.value)]);
const signed = (v: number) => `${v < 0 ? "−" : "+"}${num(Math.abs(v))}`;
const signedBn = (v: number) => `${v < 0 ? "−" : "+"}${billions(v)}`;

const householdTable = mdTable(
  ["State", `Net households, ${latestYear}`],
  [...gainRows(gainersReturns, signed), ...gainRows([...losersReturns].reverse(), signed)],
);

const flTable = mdTable(
  ["Filing years", "Florida net households", "Florida net income", "Rank by households"],
  YEARS.map((y, i) => [y, signed(households("FL", i)), signedBn(income("FL", i)), rank("FL", i, households)]),
);

const flowTable = mdTable(
  ["From", "To", "Households", "Income"],
  TOP_FLOWS.slice(0, 8).map((f) => [f.from, f.to, num(f.returns), billions(f.agiBn)]),
);

const content = `
Florida's gain from interstate moves has shrunk fast. Comparing tax returns filed in 2020 and 2021, the state ended up ${num(flPeak.value)} households ahead of where it started. Comparing 2023 with 2024, the figure was ${num(latest.FL.netReturns)}, a drop of ${HEADLINE.flDropPct}% from the peak and the smallest gain since 2011–12. The IRS changed its matching method in between, as explained below.

And yet Florida still took in more income from movers, on net, than any other state: ${billions(latest.FL.netAgiBn)}. Households and money are telling two different stories.

## What the IRS measures

Every year the IRS matches tax returns filed in two consecutive calendar years. If the address on a return has moved to another state, that return counts as a migration. The number of returns approximates households, and each comes with an adjusted gross income, or AGI, taken from the second-year return. We call a pair of filing years by both, so "${latestYear}" compares returns filed in 2023 with returns filed in 2024.

"Net" means arrivals minus departures, counting only moves among the 50 states and the District of Columbia. Moves to or from abroad are left out. In ${latestYear}, ${num(HEADLINE.moversLatest)} returns moved from one of these to another.

## North Carolina now leads on households

${householdTable}

North Carolina had the largest net gain in households in ${latestYear}, ahead of Texas, South Carolina, Tennessee and then Florida. At the other end, California lost a net ${num(Math.abs(latest.CA.netReturns))} households, more than New York (${num(Math.abs(losersReturns[1].value))}) and Illinois (${num(Math.abs(losersReturns[2].value))}) combined. California has ranked last every year since 2020–21.

The gains are also spread more widely than before. ${gainersByYear[last]} of the 51 had more households arrive than leave, the most in any of the ${YEARS.length} year-pairs we loaded.

## Florida's long run at the top

${flTable}

For eight straight year-pairs, from 2014–15 through 2021–22, no state gained more households than Florida. It slipped to second behind Texas in 2022–23 and to fifth in ${latestYear}. On income it never gave up first place in any of the ${YEARS.length} year-pairs.

## Why the money and the households diverge

The households moving into Florida report far more income than those moving out. In ${latestYear} the average arriving return showed ${dollars(avgIn("FL"))} of AGI, against ${dollars(avgOut("FL"))} for the average departing one. Most of Florida's net income gain comes from that gap rather than from the extra households. At the arriving average, ${num(latest.FL.netReturns)} households would account for about ${billions(flFromHouseholds)} of the ${billions(latest.FL.netAgiBn)}. The rest reflects the difference between what arrivals and departures report.

California shows the reverse. Its average arrival reported ${dollars(avgIn("CA"))} and its average departure ${dollars(avgOut("CA"))}. More households left California than arrived, and those leaving reported more on average than those arriving, for a net ${billions(latest.CA.netAgiBn)} moving out in a single year-pair.

Across all 51, arrivals out-earned departures on average in ${richerArrivals} places. New York lost a net ${billions(losersAgi[1].value)} and Illinois ${billions(losersAgi[2].value)}. Behind Florida, the largest net gains in income went to ${gainersAgi[1].name}, ${gainersAgi[2].name} and ${gainersAgi[3].name}.

Adding up the net figure for every year-pair since 2011–12, Florida comes to ${billions(cumulative("FL"))} and New York to a loss of ${billions(cumulative("NY"))}. Read those totals as a sum of annual movements, not as a pile of money sitting in one state. Incomes change after people move, some movers move back, and the dollars are not adjusted for inflation.

## The biggest single routes

${flowTable}

Several of the largest routes connect neighbors, which is a reminder that crossing a state line is not always a long-distance move. Others, such as California to Texas and New York to Florida, span much longer distances.

**Correction, December 24, 2026:** an earlier version showed the California to Texas income as $4.3 billion. The IRS figure rounds to $4.2 billion; the number had been rounded twice.

## Two years to treat with care

Not every swing in these files is a change in behavior. The number of interstate movers was ${num(national("2013–14").returns)} in 2013–14, fell to ${num(national("2014–15").returns)} in 2014–15, returned to ${num(national("2015–16").returns)} and then jumped to ${num(national("2016–17").returns)} in 2016–17. The files themselves do not explain these swings. Beginning with 2014–15, the IRS documentation warns that changes in how it processes returns to combat identity theft "may have an impact on the migration data and should be taken into account when comparing the data across years."

There is also a known break later on. For 2022–23 the IRS updated its matching method, which raised the number of returns included by about 5 percent. Compare states within one year-pair with more confidence than one year with another.

## Who is missing

These are tax filers, not the whole population. The IRS states that the data "do not represent the full U.S. population because many individuals are not required to file an individual income tax return." That can leave out many people with low incomes. The address is a mailing address, which may not be where someone lives. And very small flows are withheld to protect taxpayers' privacy.

The files also do not say why anyone moved. Taxes, housing costs, jobs, family and retirement could each play a part, and nothing here separates them.

## How this was built

A script downloads the IRS state-to-state outflow files for ${YEARS[0]} through ${latestYear}, adds up every state-to-state pair, and checks those sums against the IRS's own total for each state. In this build the largest gap for any state in any year was ${HEADLINE.largestCheckGap} returns. The District of Columbia is counted alongside the states. The article's figures and charts are generated from those files, retrieved on December 23, 2026.

Sources:
[IRS-Data]: IRS Statistics of Income — U.S. population migration data https://www.irs.gov/statistics/soi-tax-stats-migration-data
[IRS-2223]: IRS Statistics of Income — 2022–2023 migration data documentation https://www.irs.gov/pub/irs-soi/2223inpublicmigdoc.pdf
[IRS-1415]: IRS Statistics of Income — 2014–2015 migration data documentation https://www.irs.gov/pub/irs-soi/1415inpublicmigdoc.pdf
`.trim();

export const post: Post = {
  id: "l2-irs-state-income-migration",
  slug: "irs-state-income-migration-2011-2024",
  title: "Florida's Net Gain in Households Fell 83%. Its Income Lead Held.",
  excerpt: `IRS tax-return data show Florida's net gain dropping from ${num(flPeak.value)} households to ${num(latest.FL.netReturns)}, while it still drew more income on net than any other state.`,
  content,
  category: "Economics",
  themeId: "demographic-cash-flows",
  imageUrl: "/images/economics-irs-state-income-migration-2011-2024-hero.png",
  imageAlt: `Chart of Florida's net household gain from interstate moves, ${YEARS[0]} to ${latestYear}`,
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-24",
  visualization: "l2-irs-migration",
  format: "data-story",
  tags: ["migration", "IRS", "states", "income", "Florida"],
  keyPoints: [
    `Florida's net gain in households fell from ${num(flPeak.value)} (${flPeak.year}) to ${num(latest.FL.netReturns)} (${latestYear}).`,
    `It still had the largest net income gain, ${billions(latest.FL.netAgiBn)}, as it has in every year-pair since ${YEARS[0]}.`,
    `North Carolina led on net households; California lost the most, ${num(Math.abs(latest.CA.netReturns))}.`,
    `${gainersByYear[last]} of the 50 states and D.C. gained households on net, the most in the series.`,
  ],
};
