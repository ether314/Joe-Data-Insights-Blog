import type { Post } from "@/types/post";
import { ANNUAL, DESIGNATIONS, EMPTY_OCTOBER, HEADLINE, MONTHLY, NEW_SITES, RETRIEVED, SINCE_2019, SINCE_2024, SINCE_FIRST, SITES, STONEWALL_JUNE } from "../park-visits.data";
import { claim, mdTable, num, share } from "./util";

const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const millions = (v: number) => `${(v / 1e6).toFixed(1)} million`;
const year = (y: number) => ANNUAL.find((a) => a.year === y)!;
const first = ANNUAL[0];
const latest = ANNUAL.at(-1)!;
const site = (name: string) => SITES.find((s) => s.name === name)!;

const half = HEADLINE.sitesForHalf;
const bottom = SITES.slice(Math.floor(SITES.length / 2));
const bottomVisits = bottom.reduce((s, x) => s + x.visits, 0);
const median = SITES[Math.floor(SITES.length / 2)].visits;
const top100 = SITES.slice(0, 100).reduce((s, x) => s + x.visits, 0);
const parks = DESIGNATIONS.find((d) => d.name === "National Park")!;
const [blue, golden, smoky] = SITES;
const yellowstone = site("Yellowstone NP");
const peak = (months: number[]) => MONTH[months.indexOf(Math.max(...months))];
const busiestMonth = MONTHLY.reduce((best, m) => (m.y2025 > best.y2025 ? m : best));
const quietestMonth = MONTHLY.reduce((best, m) => (m.y2025 < best.y2025 ? m : best));
const drop = (c: { then: number; now: number }) => ((100 * (c.then - c.now)) / c.then).toFixed(1);
const trail = NEW_SITES[0];
const juneGap = SINCE_2024.months[5].then - SINCE_2024.months[5].now;

const busy = SITES.filter((s) => s.visits2019 !== null && Math.max(s.visits, s.visits2019) > 2e6);
const change = (s: (typeof SITES)[number]) => s.visits - s.visits2019!;
const movers = [...busy].sort((a, b) => change(b) - change(a));
const gainers = movers.slice(0, 4);
const losers = movers.slice(-4).reverse();
const moverTable = mdTable(
  ["Site", "2019", "2025", "Change"],
  [...gainers, ...losers].map((s) => [s.name, millions(s.visits2019!), millions(s.visits), `${change(s) > 0 ? "+" : "−"}${millions(Math.abs(change(s)))}`]),
);

claim(change(gainers.at(-1)!) > 0 && change(losers.at(-1)!) < 0, "four gained and four lost");
claim(blue.name === "Blue Ridge PKWY" && golden.name === "Golden Gate NRA" && smoky.name === "Great Smoky Mountains NP", "the three busiest sites");
claim(half < SITES.length / 14, "half of visits at under a fourteenth of sites");
claim(bottomVisits / HEADLINE.visits < 0.04, "the less visited half gets under 4%");
claim(parks.visits / HEADLINE.visits < 0.3 && parks.visits / HEADLINE.visits > 0.28, "National Park designation is under 30%");
claim(latest.top10Share < first.top10Share - 5 && latest.sites > first.sites + 100, "more sites, less weight at the top");
claim(trail.name.startsWith("Appalachian") && NEW_SITES.slice(1).reduce((s, x) => s + x.visits, 0) < trail.visits / 1000, "the Appalachian Trail is nearly all of the newly counted visits");
claim(SINCE_2024.months.slice(1).every((m) => m.now < m.then), "like for like, every month from February was below 2024");
claim(SINCE_2019.now < SINCE_2019.then && SINCE_2024.now < SINCE_2024.then, "like for like, 2025 is below both years");
claim(EMPTY_OCTOBER.y2025 > 5 * EMPTY_OCTOBER.y2024, "far more sites empty in October 2025");
claim((STONEWALL_JUNE.y2024 - STONEWALL_JUNE.y2025) / juneGap > 0.5, "Stonewall is most of the June gap");
claim(latest.sitesForHalf / latest.sites < first.sitesForHalf / first.sites, "as a fraction of sites, concentration has not fallen");

const topTable = mdTable(
  ["Site", "2025 visits", "2019 visits", "Busiest month"],
  SITES.slice(0, 10).map((s) => [s.name, millions(s.visits), s.visits2019 === null ? "first counted 2025" : millions(s.visits2019), peak(s.months)]),
);
const typeTable = mdTable(
  ["Type of site", "Sites with visits", "Visits", "Share"],
  DESIGNATIONS.map((d) => [d.name, num(d.sites), millions(d.visits), `${share(d.visits, HEADLINE.visits)}%`]),
);
const longTable = mdTable(
  ["Year", "Sites with visits", "Visits", "Sites holding half", "Share at ten busiest"],
  [1979, 1989, 1999, 2009, 2019, 2020, 2025].map((y) => [y, num(year(y).sites), millions(year(y).visits), num(year(y).sitesForHalf), `${year(y).top10Share.toFixed(0)}%`]),
);

const content = `
The National Park Service recorded ${millions(HEADLINE.visits)} recreation visits in ${HEADLINE.year}. Half of them were at ${num(half)} sites. The data returned visits for ${num(HEADLINE.sites)} sites in all, and the less visited half of those, ${num(bottom.length)} places, together had ${share(bottomVisits, HEADLINE.visits)}% of visits.

## What is being counted

The Park Service manages far more than the places called national parks: memorials, parkways, seashores, historic sites, recreation areas and more. It defines a recreation visit as "the entry of a person onto lands or waters administered by the NPS except for non-reportable and non-recreation visits."

That counts entries, not different people. Someone who visits three sites on one trip appears three times. Staff, contractors and, in the recreation figure, commuters passing through are left out.

## The busiest sites are not all national parks

${topTable}

The busiest site is a road. The Blue Ridge Parkway had ${millions(blue.visits)} visits, and Golden Gate National Recreation Area, around San Francisco Bay, had ${millions(golden.visits)}. Great Smoky Mountains is the first national park on the list, at ${millions(smoky.visits)}. Yellowstone, at ${millions(yellowstone.visits)}, does not make the top ten.

A parkway or an urban recreation area is used differently from a remote park. People may drive a stretch, walk a dog or go to a beach and return the next day. Each entry can count, which may be one reason these sites rank so high.

## National parks are under a third of visits

${typeTable}

Sites with National Park in their designation accounted for ${share(parks.visits, HEADLINE.visits)}% of visits. The names here follow the short designations in the Park Service data.

## A long tail of quiet places

The middle site in the ranking had about ${num(Math.round(median / 1000) * 1000)} visits in the year. The 100 busiest sites held ${share(top100, HEADLINE.visits)}% of the total. A figure for the whole system is therefore driven by a small group, and can rise or fall while most sites see something quite different.

## The ten busiest hold a smaller share

${longTable}

In ${first.year}, ${num(first.sitesForHalf)} of ${num(first.sites)} sites held half of all visits. In ${latest.year} it took ${num(latest.sitesForHalf)} of ${num(latest.sites)}. The share at the ten busiest fell from ${first.top10Share.toFixed(0)}% to ${latest.top10Share.toFixed(0)}%. That does not mean visits have spread out across the system. As a fraction of all sites, half of visits went to ${((100 * first.sitesForHalf) / first.sites).toFixed(1)}% of sites in ${first.year} and ${((100 * latest.sitesForHalf) / latest.sites).toFixed(1)}% in ${latest.year}. Among the ${num(SINCE_FIRST.sites)} sites counted in both years, it took ${num(SINCE_FIRST.halfThen)} to reach half in ${first.year} and ${num(SINCE_FIRST.halfNow)} in ${latest.year}.

In 2020, during the COVID-19 pandemic, total visits fell to ${millions(year(2020).visits)} and the ten busiest sites held a larger share than the year before.

## When people go

${MONTH[busiestMonth.month - 1]} was the busiest month of ${HEADLINE.year} across the system, with ${millions(busiestMonth.y2025)} visits, and ${MONTH[quietestMonth.month - 1]} the quietest, with ${millions(quietestMonth.y2025)}. Individual sites keep their own calendars: the Blue Ridge Parkway peaks in ${peak(blue.months)}, Yellowstone in ${peak(yellowstone.months)} and the Lincoln Memorial in ${peak(site("Lincoln MEM").months)}.

## A nearly flat total hides large swings

The system recorded ${millions(year(2019).visits)} recreation visits in 2019 and ${millions(latest.visits)} in ${latest.year}. That understates the fall, because the list of sites grew. Counting only the ${num(SINCE_2019.sites)} sites with visits in both years, the total went from ${millions(SINCE_2019.then)} to ${millions(SINCE_2019.now)}, down ${drop(SINCE_2019)}%. Individual sites moved far more. These are the largest gains and losses among sites with more than two million visits in either year.

${moverTable}

The data do not say why a given site moved. Road work, storm damage, fire, a change in how entries are counted and a real change in interest can all produce a swing, and telling them apart needs each park's own records.

## Read 2025 with care

The total was ${millions(year(2024).visits - latest.visits)} below 2024, which the Park Service called a record year. The real gap is larger. The ${trail.name.replace("NST", "National Scenic Trail")} entered the count in 2025, adding ${millions(trail.visits)}. Among sites counted in both years, visits fell ${millions(SINCE_2024.then - SINCE_2024.now)}, or ${drop(SINCE_2024)}%.

A 43-day partial federal government shutdown fell in late 2025. In the monthly data, ${num(EMPTY_OCTOBER.y2025)} sites show no visits for October 2025, against ${num(EMPTY_OCTOBER.y2024)} a year earlier. It would still be a mistake to blame the whole drop on the shutdown: among sites counted in both years, every month from February on was below 2024, including months long before it.

One site also weighs heavily. Stonewall National Monument reported ${millions(STONEWALL_JUNE.y2024)} visits in June 2024 and ${millions(STONEWALL_JUNE.y2025)} in June 2025, more than half of that month's gap. The data do not say why.

## Using these numbers to plan

A site's own monthly pattern is more useful to a visitor than the system total. A quiet month at one park is the peak at another. And a low count does not mean there is little to see.

## What these figures cannot tell us

They are not a count of people, and they do not measure how crowded a site feels, which depends on space, season and where people gather. The Park Service notes that parks change their counting methods from time to time and sometimes have to use estimates. The data service returned ${num(HEADLINE.sites)} sites with visits, while the Park Service summary says 406 units report visitor use.

## How this was built

A script requests monthly recreation visits for every site from the Park Service's statistics service for ${first.year} to ${latest.year}, then totals and ranks them. The article's figures and charts are generated from that file, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[NPS-Data]: National Park Service — Visitor Use Data https://www.nps.gov/subjects/socialscience/visitor-use-statistics-dashboard.htm
[NPS-Release]: National Park Service — 2025 Visitation News Release https://www.nps.gov/orgs/1207/03-13-26-2025-visitation-statsitics.htm
[NPS-Definitions]: National Park Service — Visitor Use Statistics Definitions https://www.nps.gov/subjects/socialscience/nps-visitor-use-statistics-definitions.htm
`.trim();

export const post: Post = {
  id: "l2-national-park-visits-half-at-few-sites",
  slug: "national-park-visits-half-at-few-sites",
  title: `Half of National Park Service Visits Go to ${num(half)} Sites`,
  excerpt: `The Park Service counted ${millions(HEADLINE.visits)} recreation visits in ${HEADLINE.year}. The less visited half of its sites had ${share(bottomVisits, HEADLINE.visits)}% of them.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-national-park-visits-half-at-few-sites-hero.png",
  imageAlt: "Curve of National Park Service visits rising steeply across the busiest sites",
  publishedAt: "2026-12-23",
  visualization: "l2-park-visits",
  format: "data-story",
  tags: ["national parks", "visitation", "travel", "National Park Service", "concentration"],
  keyPoints: [
    `${num(half)} sites received half of ${millions(HEADLINE.visits)} recreation visits.`,
    "The two busiest sites are a parkway and a recreation area.",
    `Sites designated National Park had ${share(parks.visits, HEADLINE.visits)}% of visits.`,
    `Among sites counted in both years, 2025 visits fell ${drop(SINCE_2024)}% from 2024.`,
  ],
};
