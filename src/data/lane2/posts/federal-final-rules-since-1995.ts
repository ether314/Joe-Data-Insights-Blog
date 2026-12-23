import type { Post } from "@/types/post";
import { AGENCIES, DETAIL, RETRIEVED, YEARS } from "../federal-rules.data";
import { claim, mdTable, num } from "./util";

const first = YEARS[0];
const last = YEARS.at(-1)!;
const at = (year: number) => YEARS.find((y) => y.year === year)!;
const fall = (a: number, b: number) => Math.round(100 * (1 - b / a));
const three = (y: (typeof YEARS)[number]) => y.faa + y.coastGuard + y.epa;
const threeShare = (y: (typeof YEARS)[number]) => Math.round((100 * three(y)) / y.rules);
/** Agency tags are visibly incomplete in the first years, so comparisons start here. */
const AGENCY_FROM = 2000;
const tagged = YEARS.filter((y) => y.year >= AGENCY_FROM);
const shares = tagged.map(threeShare);
const [faa, coast, epa] = DETAIL;
const named = DETAIL.flatMap((d) => d.kinds.slice(0, -1)).reduce((sum, k) => sum + k.count, 0);
const kind = (d: (typeof DETAIL)[number], i: number) => d.kinds[i].count;
const previousLow = YEARS.slice(0, -1).reduce((a, b) => (b.rules < a.rules ? b : a));

const yearTable = mdTable(
  ["Year", "Final rules", "Proposed rules", "Notices"],
  [1995, 2000, 2005, 2010, 2015, 2020, 2024, last.year].map((year) => [String(year), num(at(year).rules), num(at(year).proposed), num(at(year).notices)]),
);
const writerTable = mdTable(
  ["Year", "Aviation (FAA)", "Coast Guard", "Environment (EPA)", "Share of all final rules"],
  [2000, 2005, 2010, 2015, 2020, last.year].map((year) => [String(year), num(at(year).faa), num(at(year).coastGuard), num(at(year).epa), `${threeShare(at(year))}%`]),
);
const detailTable = (d: (typeof DETAIL)[number], heading: string) =>
  mdTable([heading, `Final rules, ${last.year}`], d.kinds.map((k) => [k.label, num(k.count)]));
const leaders = AGENCIES.slice(0, 8);
claim(coast.enforcement > coast.total / 3, "over a third of Coast Guard documents are enforcement notices");

claim(last.year === 2025 && first.year === 1995, "series runs 1995 to 2025");
claim(YEARS.every((y) => y.year === last.year || y.rules > last.rules), "the latest year has the fewest final rules");
claim(YEARS.every((y) => y.year === last.year || y.proposed > last.proposed), "the latest year has the fewest proposed rules");
claim(at(1996).faa < 300 && at(AGENCY_FROM).faa > 900, "early aviation tags are incomplete");
claim(Math.min(...shares) >= 40 && Math.max(...shares) <= 56, "three writers hold a steady large share");
claim(DETAIL.map((d) => d.slug).join() === "federal-aviation-administration,coast-guard,environmental-protection-agency", "detail order");
claim(kind(faa, 0) > faa.total / 2, "most aviation rules are airworthiness directives");

const PERIODS = [[1995, 2004], [2005, 2014], [2015, 2024]] as const;
const average = (from: number, to: number, key: "rules" | "proposed" | "notices") => {
  const rows = YEARS.filter((y) => y.year >= from && y.year <= to);
  return Math.round(rows.reduce((sum, y) => sum + y[key], 0) / rows.length);
};
const periodTable = mdTable(
  ["Years", "Final rules per year", "Proposed rules per year", "Notices per year"],
  PERIODS.map(([from, to]) => [`${from}–${to}`, num(average(from, to, "rules")), num(average(from, to, "proposed")), num(average(from, to, "notices"))]),
);
const lastPeriod = average(2015, 2024, "rules");
const before = at(last.year - 1);
claim(average(1995, 2004, "rules") > average(2005, 2014, "rules") && average(2005, 2014, "rules") > lastPeriod, "each ten-year average is lower than the one before");
claim(before.rules > last.rules && before.notices > last.notices, "both fell in the latest year");

const content = `
The Federal Register carried ${num(last.rules)} final rule documents in ${last.year}. That is the fewest in any year from ${first.year} on, and ${fall(first.rules, last.rules)}% below the ${num(first.rules)} of ${first.year}. Many of these documents are narrow items, such as a safety directive for one kind of aircraft.

## What is being counted

The Federal Register is the daily journal of the U.S. government. Its online system sorts documents into types. Three matter here: final rules, a category that mostly puts requirements into effect or changes them, but also holds corrections, date changes and notices that an existing rule will be enforced; proposed rules, which invite comment first; and notices, which announce other things.

The unit is a document. A one-paragraph correction and a rule of several hundred pages each count once. So these figures measure how often the government publishes, not how much it requires or what that costs.

The series starts in ${first.year}, the first year the online system covers fully.

## Three decades of publications

${yearTable}

Final rules declined unevenly, from ${num(first.rules)} to ${num(last.rules)}. The previous low was ${num(previousLow.rules)}, in ${previousLow.year}. Proposed rules also hit their lowest count in ${last.year}, at ${num(last.proposed)}.

The year ${last.year} was unusual. It brought a change of administration and a long federal government shutdown. One year's figure should not be read as a new normal, and this count cannot say how much either event mattered.

## Ten-year averages

Single years jump around, so averages give a steadier view.

${periodTable}

Each ten-year average of final rules is lower than the one before it. That slow drift matters when judging ${last.year}. Its ${num(last.rules)} documents were ${fall(lastPeriod, last.rules)}% below the ${num(lastPeriod)} a year of 2015–2024, a much smaller gap than the comparison with ${first.year} suggests.

The one-year change was large too. Final rules fell ${fall(before.rules, last.rules)}% from ${before.year}, and notices fell ${fall(before.notices, last.notices)}%, from ${num(before.notices)} to ${num(last.notices)}. Both types dropped together, so the lull was not confined to rulemaking.

## Who writes the most

${writerTable}

The Federal Aviation Administration, the Coast Guard and the Environmental Protection Agency together account for ${Math.min(...shares)}% to ${Math.max(...shares)}% of final rule documents in every year from ${AGENCY_FROM}. In ${last.year} it was ${threeShare(last)}%.

The agency comparison starts in ${AGENCY_FROM} on purpose. The system shows only ${num(at(1996).faa)} aviation rules for 1996 against ${num(at(AGENCY_FROM).faa)} for ${AGENCY_FROM}, which points to missing agency labels in the early years and not to a sudden burst of rulemaking.

The largest individual writers in ${last.year}, leaving out whole departments, were as follows.

${mdTable(["Agency", `Final rules, ${last.year}`], leaders.map((a) => [a.name, num(a.count)]))}

## Aircraft: mostly safety directives

${detailTable(faa, "Kind of aviation rule")}

An airworthiness directive requires owners of a particular aircraft, engine or part to inspect or fix an unsafe condition. Each is legally a rule, and each matters a great deal to those it covers. ${num(kind(faa, 0))} of the ${num(faa.total)} aviation rules were of this kind.

## The Coast Guard: local waters

${detailTable(coast, "Kind of Coast Guard rule")}

A safety zone can close a stretch of water for fireworks, construction or another event, sometimes for a few hours. Drawbridge rules set when a particular bridge opens for boats.

Not every document here creates something new. ${num(coast.enforcement)} of the Coast Guard's ${num(coast.total)} only announced when an existing rule would be enforced.

## The environment: state plans

${detailTable(epa, "Kind of environmental rule")}

Under the Clean Air Act, states draw up plans to meet air quality standards, and the federal agency approves them by rule. Those approvals made up ${num(kind(epa, 0))} of its ${num(epa.total)} final rules. The rest include national standards that can reach far more widely.

## Why the totals mislead on their own

Add up the named kinds above and they come to ${num(named)} documents, ${Math.round((100 * named) / last.rules)}% of all final rules in ${last.year}. The yearly total alone does not show how much of a change comes from items like these.

A single major rule, by contrast, can affect whole industries while adding one to the count. That is why neither a rise nor a fall in this number shows, by itself, whether regulation grew heavier or lighter.

## What these figures cannot tell us

They do not measure costs, benefits or the number of requirements. A rule that removes an earlier requirement also counts as a final rule, so some documents reduce obligations.

Titles were sorted by their opening words. A few documents may belong in a named kind and sit under "everything else". A document issued by two agencies counts under each, so adding up agency figures can overstate the total.

The figures also leave out guidance, enforcement and other ways that agencies shape behavior without publishing a rule.

## How this was built

A script asks the Federal Register's public programming interface for yearly counts by document type and agency, and for the titles of the three largest writers' rules in ${last.year}. Every number and chart here comes from those replies, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FR-API]: Office of the Federal Register — Federal Register API https://www.federalregister.gov/developers/documentation/api/v1
[FR-Site]: Federal Register — daily journal of the United States government https://www.federalregister.gov/
`.trim();

export const post: Post = {
  id: "l2-federal-final-rules-since-1995",
  slug: "federal-final-rules-fewest-since-1995",
  title: `${last.year} Had the Fewest Federal Final Rules Since at Least ${first.year}`,
  excerpt: `The Federal Register carried ${num(last.rules)} final rule documents, and many were narrow items such as aircraft safety directives and local boating restrictions.`,
  content,
  category: "Politics",
  themeId: "measurement-science",
  imageUrl: "/images/politics-federal-final-rules-fewest-since-1995-hero.png",
  imageAlt: "Federal final rule documents per year falling from 1995 to 2025",
  publishedAt: "2026-12-23",
  visualization: "l2-federal-rules",
  format: "data-story",
  tags: ["regulation", "Federal Register", "government", "aviation", "rulemaking"],
  keyPoints: [
    `${num(last.rules)} final rule documents in ${last.year}, down from ${num(first.rules)} in ${first.year}.`,
    `Aviation, Coast Guard and environmental rules were ${threeShare(last)}% of the total.`,
    `${num(kind(faa, 0))} of ${num(faa.total)} aviation rules were airworthiness directives.`,
    `A document count does not measure how heavy regulation is.`,
  ],
};
