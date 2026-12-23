import type { Post } from "@/types/post";
import { COMPUTING_YEARS, FIELDS, LONG, RECENT, RETRIEVED, CHECK } from "../degrees.data";
import { claim, mdTable, num } from "./util";

const first = RECENT[0];
const last = RECENT.at(-1)!;
type Key = (typeof FIELDS)[number]["key"];
const label = (key: Key) => FIELDS.find((f) => f.key === key)!.label;
const change = (key: Key) => Math.round(100 * (last[key] / first[key] - 1));
const signed = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}%`;
const share = (row: (typeof RECENT)[number], key: Key) => `${((100 * row[key]) / row.total).toFixed(1)}%`;
const school = (year: number) => `${year - 1}–${String(year).slice(2)}`;
const peak = (key: "total" | Key) => RECENT.reduce((a, b) => (b[key] > a[key] ? b : a));
const byChange = [...FIELDS].sort((a, b) => change(b.key) - change(a.key));
const grew = byChange.filter((f) => change(f.key) > 0);
const shrank = byChange.filter((f) => change(f.key) < 0).reverse();
const yearAgo = RECENT.at(-2)!;
const worst = Math.max(...CHECK.map((c) => c.worst));

const changeTable = mdTable(
  ["Field", school(first.year), school(last.year), "Change"],
  byChange.map((f) => [f.label, num(first[f.key]), num(last[f.key]), signed(change(f.key))]),
);
const shareTable = mdTable(
  ["Field", `Share in ${school(first.year)}`, `Share in ${school(last.year)}`],
  (["business", "health", "computing", "engineering", "social", "education", "english"] as Key[]).map((k) => [label(k), share(first, k), share(last, k)]),
);
const comp = (year: number) => COMPUTING_YEARS.find((r) => r.year === year)!.degrees;
const longYears = [...LONG, first, last];
const longTable = mdTable(
  ["School year", "All degrees", "Computer and information sciences", "English", "Education"],
  longYears.map((r) => [school(r.year), num(r.total), num(r.computing), num(r.english), num(r.education)]),
);
const pathTable = mdTable(
  ["School year", "Computing", "Engineering", "Health", "English"],
  RECENT.filter((r) => r.year % 2 === 0).map((r) => [school(r.year), num(r.computing), num(r.engineering), num(r.health), num(r.english)]),
);

claim(first.year === 2012 && last.year === 2024, "series runs 2011-12 to 2023-24");
claim(change("computing") > 100 && byChange[0].key === "computing", "computing more than doubled and grew fastest");
claim(change("english") < -35, "English fell by more than a third");
claim(peak("total").year === 2021 && last.total < peak("total").total, "total degrees peaked in 2020-21");
claim(peak("computing").year === last.year, "computing is at its high");
claim(Math.abs(change("business")) <= 2, "business was flat");
claim(worst < 0.01, "matches the Digest within 1%");
claim(last.health - first.health > last.computing - first.computing, "health added more degrees than computing");
claim(["health", "biology", "engineering"].every((k) => peak(k as Key).year < last.year), "health, biology and engineering are off their highs");
claim(comp(1996) < comp(1986) && comp(2004) > comp(1986) && comp(2009) < comp(2004), "computing has had two booms and two busts");

const content = `
U.S. colleges awarded ${num(last.computing)} bachelor's degrees in computer and information sciences in ${school(last.year)}. Twelve years earlier the figure was ${num(first.computing)}. That is a rise of ${change("computing")}%, the fastest of any major field compared here.

Over the same years, degrees in English fell ${Math.abs(change("english"))}%, from ${num(first.english)} to ${num(last.english)}. The number of degrees overall grew ${Math.round(100 * (last.total / first.total - 1))}%, so these are shifts in what students choose, not just in how many graduate.

## Winners and losers

${changeTable}

The table ranks ${num(FIELDS.length)} selected fields by their change from ${school(first.year)} to ${school(last.year)}. ${num(grew.length)} grew and ${num(shrank.length)} shrank. The fields do not add up to the total, because other areas, including some sizable ones such as multidisciplinary studies and homeland security, are left out.

After computing, the largest percentage gains were in ${byChange[1].label.toLowerCase()} and ${byChange[2].label.toLowerCase()}. The steepest drops were in ${shrank[0].label === "English" ? "English" : shrank[0].label.toLowerCase()} and ${shrank[1].label === "English" ? "English" : shrank[1].label.toLowerCase()}.

## The health and engineering boom

Computing was not the only technical field to grow. Health professions rose ${change("health")}%, from ${num(first.health)} degrees to ${num(last.health)}, adding more degrees than computing did. Engineering rose ${change("engineering")}%, biology ${change("biology")}% and psychology ${change("psychology")}%.

Three of those have since turned down from their highs: health professions peaked in ${school(peak("health").year)}, biology in ${school(peak("biology").year)} and engineering in ${school(peak("engineering").year)}. Growth over twelve years does not mean growth in every one of them.

## Share of all degrees

${shareTable}

Shares show each field's place among all bachelor's degrees. Business remains by far the largest of these fields, though its count was nearly flat and its share slipped.

Computing went from a small field to a substantial one. It now awards more degrees than ${last.computing > last.education ? "education" : "several older fields"}, and about ${Math.round(last.computing / last.english)} for every one in English.

## The long view

${longTable}

Computing is a young discipline. In 1970-71 it produced ${num(LONG[0].computing)} degrees. It did not grow in a straight line. The count reached ${num(comp(1986))} in 1985-86 and fell to ${num(comp(1996))} by 1995-96. It then climbed to ${num(comp(2004))} in 2003-04, dropped to ${num(comp(2009))} in 2008-09, and has risen since.

English and education both stood far higher in 1970-71 than today. English recovered for a time after a low in the 1980s, then fell again.

## Every other year since 2011–12

${pathTable}

Computing rose in every one of these steps. The total number of bachelor's degrees peaked in ${school(peak("total").year)} and has since fallen to ${num(last.total)}. Engineering also peaked, in ${school(peak("engineering").year)}.

In the latest year, computing added ${num(last.computing - yearAgo.computing)} degrees while the overall total slipped. A degree awarded in ${school(last.year)} reflects a major chosen several years earlier, so the figures lag what students are picking now.

## What this does not tell us

The counts cover first majors only. A student who majors in economics and adds a second major in a language appears once, under the first. Fields often taken as second majors, including languages and English, are therefore understated.

Field boundaries follow a federal classification that is revised from time to time. Some newer programs, such as certain data science degrees, are filed under multidisciplinary studies rather than computing.

The figures count degrees, not jobs. They do not show whether graduates found work in their field, what they earn, or whether the supply of any skill matches demand.

## Why the mix might be changing

Pay and job prospects are one common explanation for the move toward computing, health and engineering. Student debt, parents' advice, new programs and limits on enrollment in popular majors may all matter too. These data cannot separate them.

Nor do they show that interest in reading or writing has collapsed. Many students study those subjects without majoring in them.

## What to watch next

The next files will cover students who chose their majors during a period of fast change in the technology job market. A slowdown in computing, if there is one, would appear in enrollment first and in degrees a few years later. These completion counts cannot forecast it. A single weaker year would also not be enough to call it a turn.

When comparing with other reports, check three things: whether second majors are counted, whether territories are included and which codes are grouped into each field. Any of them can move a total.

## How this was built

A script downloads the federal completions files for each year, keeps bachelor's degrees awarded as a first major at institutions in the 50 states and the District of Columbia, and adds them up by field code. Revised files are used where they exist. The ${school(last.year)} file is a provisional release, so its figures may change. Figures before ${school(first.year)} come from the Digest of Education Statistics.

As a check, the script compares its own totals with the Digest for three overlapping years. Every field shown matches within ${Math.max(1, Math.ceil(worst * 100))}%. Philosophy and religious studies did not match, because codes were regrouped, so it is left out. The data were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[IPEDS]: National Center for Education Statistics — IPEDS completions and institution files https://nces.ed.gov/ipeds/datacenter/DataFiles.aspx
[NCES-Digest]: National Center for Education Statistics — Digest of Education Statistics, Table 322.10 https://nces.ed.gov/programs/digest/d23/tables/dt23_322.10.asp
[NCES-Computing]: National Center for Education Statistics — Digest of Education Statistics, Table 325.35 https://nces.ed.gov/programs/digest/d23/tables/dt23_325.35.asp
`.trim();

export const post: Post = {
  id: "l2-degrees",
  slug: "computing-degrees-more-than-doubled",
  title: `Computing Degrees More Than Doubled as English Fell ${Math.abs(change("english"))}%`,
  excerpt: `Computing went from ${num(first.computing)} bachelor's degrees to ${num(last.computing)} in twelve years.`,
  content,
  category: "Labor & Skills",
  themeId: "measurement-science",
  imageUrl: "/images/labor-skills-computing-degrees-more-than-doubled-hero.png",
  imageAlt: "Computing bachelor's degrees rising while English degrees fall, 2012 to 2024",
  publishedAt: "2026-12-23",
  visualization: "l2-degrees",
  format: "data-story",
  tags: ["college", "majors", "computer science", "humanities", "education"],
  keyPoints: [
    `${num(last.computing)} computing degrees in ${school(last.year)}, up ${change("computing")}% from ${school(first.year)}.`,
    `English degrees fell ${Math.abs(change("english"))}% and foreign languages ${Math.abs(change("languages"))}%.`,
    `Total bachelor's degrees peaked in ${school(peak("total").year)}.`,
    `First majors only, so second majors are not counted.`,
  ],
};
