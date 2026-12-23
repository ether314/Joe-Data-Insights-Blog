import type { Post } from "@/types/post";
import { LAST_FULL_YEAR, LATEST_MONTHS, LATEST_YEAR, RETRIEVED, SECTORS, STATES, YEARS } from "../applications.data";
import { claim, mdTable, num } from "./util";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const at = (year: number) => YEARS.find((r) => r.year === year)!;
const first = YEARS[0];
const last = at(LAST_FULL_YEAR);
const now = at(LATEST_YEAR);
const prior = at(LATEST_YEAR - 1);
const through = `January through ${MONTHS[LATEST_MONTHS - 1]}`;
const millions = (v: number) => (v / 1_000_000).toFixed(2);
const thousands = (v: number) => num(Math.round(v / 1000) * 1000);
const change = (a: number, b: number) => Math.round(100 * (b / a - 1));
const signed = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}%`;
const likelyShare = (r: (typeof YEARS)[number]) => Math.round((100 * r.likely) / r.all);
const bySector = [...SECTORS].sort((a, b) => b.now - b.then - (a.now - a.then));
const sectorGrowth = SECTORS.reduce((a, s) => a + s.now - s.then, 0);
const tableGrowth = bySector.slice(0, 8).reduce((a, s) => a + s.now - s.then, 0);
const retail = SECTORS.find((s) => s.name === "Retail trade")!;
const totalGrowth = last.all - at(2019).all;
const byState = [...STATES].sort((a, b) => b.now / b.then - a.now / a.then);
const STATE_NAMES: Record<string, string> = { WY: "Wyoming", DE: "Delaware", NM: "New Mexico", MT: "Montana", WA: "Washington", KY: "Kentucky", HI: "Hawaii", MD: "Maryland", NY: "New York", ND: "North Dakota", AK: "Alaska", DC: "District of Columbia" };
const stateName = (code: string) => STATE_NAMES[code] ?? code;

const yearTable = mdTable(
  ["Year", "All applications", "High-propensity", "With planned wages"],
  [first.year, 2009, 2015, 2019, 2021, 2023, last.year].map((year) => {
    const r = at(year);
    return [String(year), thousands(r.all), thousands(r.likely), thousands(r.wages)];
  }),
);
const sameTable = mdTable(
  [`${through}`, "All applications", "High-propensity", "Planned wages"],
  [2019, 2023, 2024, prior.year, now.year].map((year) => {
    const r = at(year);
    return [String(year), thousands(r.sameMonths), thousands(r.sameLikely), thousands(r.sameWages)];
  }),
);
const sectorTable = mdTable(
  ["Sector", "2019", String(last.year), "Change"],
  bySector.slice(0, 8).map((s) => [s.name, thousands(s.then), thousands(s.now), signed(change(s.then, s.now))]),
);
const stateTable = mdTable(
  ["State", "Change, 2019 to " + last.year],
  [...byState.slice(0, 5), ...byState.slice(-3)].map((s) => [stateName(s.code), signed(change(s.then, s.now))]),
);

claim(first.year === 2005 && last.year === 2025 && now.year === 2026, "series runs 2005 to 2026");
claim(YEARS.filter((r) => r.year <= last.year).every((r) => r.year === last.year || r.all < last.all), "latest full year is a record");
claim(now.sameMonths > last.all, "the partial year has already passed the record full year");
claim(change(at(2019).all, last.all) > 50 && change(at(2019).wages, last.wages) < 10, "total surged, planned wages barely moved");
claim(YEARS.every((r) => r.year === now.year || r.sameWages > now.sameWages), "planned wages are the lowest for these months");
claim(now.sameWages < prior.sameWages, "planned wages fell this year");
claim(last.wages < first.wages * 0.65, "planned wages far below 2005");
claim(bySector[0].name === "Retail trade", "retail added the most");
claim(STATES.every((s) => s.now > s.then), "every state rose");
claim(last.likely < at(2021).likely, "high-propensity below 2021");
claim(Math.max(...YEARS.filter((r) => r.year <= 2012).map((r) => r.all)) < 2_700_000, "little change to 2012");
claim(byState.slice(0, 5).concat(byState.slice(-3)).every((s) => STATE_NAMES[s.code]), "state names");

const content = `
U.S. applicants filed ${millions(last.all)} million business applications in ${last.year}, the most of any full year in a series that goes back to mid-2004. ${now.year} has already passed it: ${millions(now.all)} million from ${through}.

A narrower measure tells a different story. Applications that list a date for first paying wages were ${thousands(last.wages)} in ${last.year}, little changed from ${thousands(at(2019).wages)} in 2019 and well below ${thousands(first.wages)} in ${first.year}. It has since fallen: from ${through} ${now.year} it was ${Math.abs(change(prior.sameWages, now.sameWages))}% lower than a year earlier, the lowest for those months in the series.

## What is being counted

The figures are applications for an employer identification number, the tax ID that businesses get from the Internal Revenue Service. The Census Bureau removes some, such as those for estates, trusts and tax liens, certain industries and addresses outside the 50 states and the District of Columbia, and publishes the rest as its Business Formation Statistics.

An application is not a business. Some applicants never start trading, many never hire, and an existing activity can apply for a number for legal, banking or tax reasons.

The Bureau therefore marks two narrower groups. High-propensity applications have traits associated with a higher chance of becoming an employer, such as being from a corporation or saying they are hiring, though most still do not become one. Applications with planned wages are the part of that group that gives a date for first paying them.

## The long view

${yearTable}

The total changed little from ${first.year} to 2012, at about 2.4 to 2.6 million, then began to climb, and jumped from 2020. The high-propensity group rose too, but far less: ${signed(change(at(2019).likely, last.likely))} from 2019 to ${last.year}, compared with ${signed(change(at(2019).all, last.all))} for all applications. It was higher in 2021 than in ${last.year}.

As a result the share that is high-propensity has fallen, from ${likelyShare(first)}% in ${first.year} to ${likelyShare(at(2019))}% in 2019 and ${likelyShare(last)}% in ${last.year}.

Part of this follows from the definition. Since January 2026 the Census Bureau has excluded applications associated with internet sales from the high-propensity and corporation series, for all years. Planned-wage applications are defined as part of the high-propensity group, so they may be affected too, though the notice does not say.

## The current year

${sameTable}

Comparing the same months avoids setting a partial year against full ones. From ${through} ${now.year}, all applications were ${signed(change(prior.sameMonths, now.sameMonths))} against a year earlier. High-propensity applications were ${signed(change(prior.sameLikely, now.sameLikely))}, and those with planned wages ${signed(change(prior.sameWages, now.sameWages))}.

The planned-wage figure is the lowest for these months in the whole series. Much of the drop appears as a step down between July and September 2025 in the seasonally adjusted figures, and we have not found a Census explanation for it. Recent months can be revised.

## Which industries grew

${sectorTable}

Retail added the most, going from ${thousands(retail.then)} applications in 2019 to ${thousands(retail.now)} in ${last.year}. That is about ${Math.round((100 * (retail.now - retail.then)) / totalGrowth)}% of the whole increase in applications. The published figures do not say how many of these are online sellers. Internet-sales applications are left out of the high-propensity group.

The sector figures do not add up to the national total, because some applications have no industry code, and the table shows only the eight largest increases. Those eight account for ${Math.round((100 * tableGrowth) / totalGrowth)}% of the increase; the ${num(SECTORS.length)} sectors in the chart account for ${Math.round((100 * sectorGrowth) / totalGrowth)}%.

## Where they were filed

${stateTable}

Every state and the District of Columbia had more applications in ${last.year} than in 2019. The table shows the five largest percentage increases and the three smallest.

Very large rises in some small states deserve care. An application is assigned to a location from the address given, and states differ in how attractive they are for registering companies that operate elsewhere. These figures cannot show where the work is done.

## What might explain it

Several things are often mentioned: the disruption of 2020, which left many people looking for new sources of income; the growth of online selling and app-based work; easier online registration; and rules that lead platforms and banks to ask for a tax ID. None of these can be tested with application counts alone.

The gap between the total and the planned-wage group suggests that much of the growth is in ventures that do not expect to hire soon. That is a reasonable reading of the data, but it is not the same as knowing what each applicant intends.

## Why it matters

New employers have historically been an important source of jobs. A surge in applications is often reported as a surge in entrepreneurship. It may be, but the part most closely tied to future payrolls has not grown at anything like the same pace.

Solo businesses still count. They can provide income, flexibility and a first step toward something larger. They are just a different thing from firms that hire.

## Reading the next headline

When a report says new businesses are booming, three questions help. Which count is it: all applications, the high-propensity group or those with planned wages? Is a partial year being compared with the same months of earlier years? And is it seasonally adjusted, which matters for any comparison between one month and the next?

The monthly chart here is seasonally adjusted, while the yearly totals add up the unadjusted counts. Both come from the same file, but the two should not be mixed within one comparison. A single month can swing widely, as the spring and summer of 2020 show, so several months together are a safer guide.

## Cautions about the data

These are administrative records, not a survey, so there is no sampling error, but classification matters. The industry code depends on what applicants write. Changes in definitions, application forms or processing can shift the narrower groups without any change in behavior.

The Census Bureau also publishes estimates of how many applications become employers. Projections come with each monthly release, while actual counts run several years behind. Those formation series are the better guide to outcomes, and they are not used here.

The IRS online application was also unavailable for about a week around each of the last two New Years, which affected January 2025 and December 2025 data.

## How this was built

A script downloads the monthly Census file and adds up the unadjusted counts into calendar years. Each comparison of the current year uses the same ${num(LATEST_MONTHS)} months in earlier years. Every number and chart comes from that file, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Census-BFS]: U.S. Census Bureau — Business Formation Statistics, monthly data file https://www.census.gov/econ/bfs/csv/bfs_monthly.csv
[Census-BFS-Notices]: U.S. Census Bureau — Business Formation Statistics main page and notices https://www.census.gov/econ/bfs/index.html
[Census-BFS-Defs]: U.S. Census Bureau — Business Formation Statistics definitions https://www.census.gov/econ/bfs/definitions.html
`.trim();

export const post: Post = {
  id: "l2-applications",
  slug: "record-business-applications-fewer-planned-wages",
  title: "Business Applications Hit a Record. Plans to Pay Wages Did Not.",
  excerpt: `${millions(last.all)} million applications in ${last.year}, while those listing a date for first wages stayed near 2019 levels, then fell in ${now.year}.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-record-business-applications-fewer-planned-wages-hero.png",
  imageAlt: "Total business applications rising far above planned-wage applications, 2005 to 2025",
  publishedAt: "2026-12-23",
  visualization: "l2-applications",
  format: "data-story",
  tags: ["small business", "entrepreneurship", "Census", "jobs", "retail"],
  keyPoints: [
    `${millions(last.all)} million applications in ${last.year}, ${signed(change(at(2019).all, last.all))} from 2019.`,
    `Planned-wage applications: ${signed(change(at(2019).wages, last.wages))} over the same years.`,
    `${through} ${now.year} has already passed the ${last.year} total.`,
    `${through} ${now.year}: planned-wage applications ${signed(change(prior.sameWages, now.sameWages))} on a year earlier.`,
    `An application is not a business.`,
  ],
};
