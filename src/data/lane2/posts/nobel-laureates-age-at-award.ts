import type { Post } from "@/types/post";
import { AWARDS, RETRIEVED } from "../nobel-ages.data";
import { claim, mdTable, num } from "./util";

export const SCIENCES = ["Physics", "Chemistry", "Physiology or Medicine"];
const decade = (year: number) => Math.floor(year / 10) * 10;
const median = (values: number[]) => {
  const v = [...values].sort((a, b) => a - b);
  return v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2;
};
const FIRST = Math.min(...AWARDS.map((a) => a.year));
const LAST = Math.max(...AWARDS.map((a) => a.year));
const DECADES = [...new Set(AWARDS.map((a) => decade(a.year)))].sort((a, b) => a - b);
const label = (d: number) => (d === decade(LAST) ? `${d}–${String(LAST).slice(2)}` : `${d}s`);
const ages = (categories: string[], d?: number) =>
  AWARDS.filter((a) => a.age !== null && categories.includes(a.category) && (d === undefined || decade(a.year) === d)).map((a) => a.age!);
const med = (categories: string[], d: number) => median(ages(categories, d));

const now = decade(LAST);
const sci = (d: number) => med(SCIENCES, d);
const people = (d: number, categories?: string[]) => AWARDS.filter((a) => decade(a.year) === d && a.sex !== "organization" && (!categories || categories.includes(a.category)));
const women = (d: number, categories?: string[]) => people(d, categories).filter((a) => a.sex === "female").length;

/** Number of laureates for each science prize awarded in a decade. */
const sizes = (d: number) => {
  const prizes = new Map<string, number>();
  for (const a of AWARDS) if (decade(a.year) === d && SCIENCES.includes(a.category)) prizes.set(`${a.year}|${a.category}`, (prizes.get(`${a.year}|${a.category}`) ?? 0) + 1);
  return [...prizes.values()];
};
const threeWay = (d: number) => sizes(d).filter((n) => n === 3).length;

const withAge = AWARDS.filter((a) => a.age !== null);
const youngest = withAge.reduce((a, b) => (b.age! < a.age! ? b : a));
const oldest = withAge.reduce((a, b) => (b.age! > a.age! ? b : a));
const youngestSci = withAge.filter((a) => SCIENCES.includes(a.category)).reduce((a, b) => (b.age! < a.age! ? b : a));
const under40 = (d: number) => AWARDS.filter((a) => decade(a.year) === d && SCIENCES.includes(a.category) && a.age !== null && a.age < 40).length;
const over70share = (d: number) => {
  const v = ages(SCIENCES, d);
  return Math.round((100 * v.filter((x) => x >= 70).length) / v.length);
};
const organizations = AWARDS.filter((a) => a.sex === "organization").length;
const yearOnly = AWARDS.filter((a) => a.yearOnlyBirth).length;

const ageTable = mdTable(
  ["Decade", "Physics", "Chemistry", "Medicine", "Literature", "Peace", "Economics"],
  DECADES.map((d) => [
    label(d),
    ...[...SCIENCES, "Literature", "Peace", "Economic Sciences"].map((c) => (ages([c], d).length ? String(med([c], d)) : "–")),
  ]),
);
const shareTable = mdTable(
  ["Decade", "Science prizes", "One laureate", "Two", "Three"],
  [1900, 1930, 1960, 1990, 2000, 2010, now].map((d) => [label(d), num(sizes(d).length), ...[1, 2, 3].map((n) => num(sizes(d).filter((x) => x === n).length))]),
);

claim(DECADES.filter((d) => d > 1950).every((d) => sci(d) >= sci(d - 10)), "the science median rose or held in every decade after the 1950s");
claim(sci(now) - sci(1950) >= 15, "science median up at least fifteen years since the 1950s");
claim(Math.max(...[1900, 1910, 1920, 1930, 1940, 1950].map(sci)) < 56 && Math.min(...[1900, 1910, 1920, 1930, 1940, 1950].map(sci)) > 45, "no clear trend before the 1960s");
claim(med(["Physics"], now) > med(["Chemistry"], now) && med(["Physics"], now) > med(["Physiology or Medicine"], now), "physics is now the oldest science prize");
claim(med(["Physics"], now) === Math.max(...DECADES.map((d) => med(["Physics"], d))), "physics median is at its high");
const recentUnder40 = withAge.filter((a) => decade(a.year) === now && SCIENCES.includes(a.category) && a.age! < 40);
claim(recentUnder40.length === 1 && under40(1930) > 1, "one science laureate under forty this decade, several in the 1930s");
claim(threeWay(1900) <= 1 && threeWay(now) > sizes(now).length / 2, "most science prizes now have three laureates");
claim(med(["Peace"], now) < sci(now), "peace laureates are younger than science laureates now");
claim(women(now) / people(now).length > women(1900) / people(1900).length, "women's share is higher now");

const ALL = [...SCIENCES, "Literature", "Peace", "Economic Sciences"];
const extremes = ALL.map((c) => {
  const list = withAge.filter((a) => a.category === c);
  return { category: c, awards: list.length, middle: median(list.map((a) => a.age!)), young: list.reduce((a, b) => (b.age! < a.age! ? b : a)), old: list.reduce((a, b) => (b.age! > a.age! ? b : a)) };
});
const extremesTable = mdTable(
  ["Prize", "Awards to people", "Median age, all years", "Youngest", "Oldest"],
  extremes.map((e) => [e.category, num(e.awards), String(e.middle), `${e.young.name}, ${e.young.age} (${e.young.year})`, `${e.old.name}, ${e.old.age} (${e.old.year})`]),
);
const physics = extremes.find((e) => e.category === "Physics")!;
const peace = extremes.find((e) => e.category === "Peace")!;
const range = (e: (typeof extremes)[number]) => e.old.age! - e.young.age!;
claim([physics, peace].every((e) => extremes.filter((x) => range(x) > range(e)).length < 2), "physics and peace have the two widest age ranges");
claim(peace.young.age! === Math.min(...extremes.map((e) => e.young.age!)), "peace has the youngest laureate");

claim(threeWay(2000) / sizes(2000).length >= Math.max(...DECADES.map((d) => threeWay(d) / sizes(d).length)), "three-way share peaked in the 2000s");
claim(med(["Chemistry"], now) < med(["Chemistry"], 2010) && med(["Physiology or Medicine"], now) < med(["Physiology or Medicine"], 2010) && med(["Physics"], now) > med(["Physics"], 2010), "latest step: physics up, others down");

const content = `
Science laureates of the ${label(now)} awards had a median age of ${sci(now)} in their prize year. In the 1950s it was ${sci(1950)}. "Science" here means the prizes in physics, chemistry and physiology or medicine.

## What is measured

The Nobel Foundation publishes a record of every laureate, including date of birth. Age here is each laureate's age on December 10, the usual ceremony date, of the year the prize is for. A few prizes were announced or handed over later. The median is the middle value: half the laureates were older and half younger.

The data run from ${FIRST} to ${LAST}, with ${num(AWARDS.length)} awards to people and organizations. Someone who won twice is counted twice. The ${num(organizations)} awards to organizations have no age and are left out of the age figures. For ${num(yearOnly)} awards only a birth year is recorded, so the age is approximate.

## Half a century of getting older

${ageTable}

For the first six decades there was no clear direction. The science median moved between ${Math.min(...[1900, 1910, 1920, 1930, 1940, 1950].map(sci))} and ${Math.max(...[1900, 1910, 1920, 1930, 1940, 1950].map(sci))}. From the 1960s it rose or held in every decade.

The latest step is small and uneven. Physics rose, while chemistry went from ${med(["Chemistry"], 2010)} to ${med(["Chemistry"], now)} and medicine from ${med(["Physiology or Medicine"], 2010)} to ${med(["Physiology or Medicine"], now)}, in a decade that is not over.

Physics changed the most. Its median was ${med(["Physics"], 1930)} in the 1930s, the youngest of any science prize in that decade, and ${med(["Physics"], now)} in ${label(now)}. It is now the oldest of the three.

## The young winner has become rare

In the 1930s, ${num(under40(1930))} science awards went to people under 40. In ${label(now)} so far, only one has: ${recentUnder40[0].name}, who was ${recentUnder40[0].age} in ${recentUnder40[0].year}. Over the same span the share of science laureates aged 70 or more went from ${over70share(1930)}% to ${over70share(now)}%.

The youngest science laureate in the record is ${youngestSci.name}, who was ${youngestSci.age} in ${youngestSci.year}, the year of the prize. Across all categories the youngest is ${youngest.name}, ${youngest.age}, who received the peace prize in ${youngest.year}, and the oldest is ${oldest.name}, ${oldest.age}, who received the ${oldest.category.toLowerCase()} prize in ${oldest.year}.

## The range within each prize

The medians sit inside a wide spread. This table covers every year together.

${extremesTable}

Physics and peace have the widest ranges of the six: physics from ${physics.young.age} to ${physics.old.age}, and peace from ${peace.young.age} to ${peace.old.age}.

An all-years median also hides the trend described above. It mixes the laureates of the early twentieth century with those of today, so it sits below the recent science figures.

## The other three prizes

Literature laureates were already older than the combined science median in the early decades, with medians in the 50s and 60s, and reached ${med(["Literature"], now)} in ${label(now)}. The peace prize shows no steady trend: its median was ${med(["Peace"], 1940)} in the 1940s, ${med(["Peace"], 2010)} in the 2010s and ${med(["Peace"], now)} in ${label(now)}.

Economic sciences was first awarded in ${Math.min(...AWARDS.filter((a) => a.category === "Economic Sciences").map((a) => a.year))}, so its record is shorter. It is often called a Nobel Prize but is not one of the five set up by Alfred Nobel's will. Its median has stayed in the 60s or around 70 throughout.

## More people share each science prize

A science prize can be divided among up to three people. That is far more common than a century ago, though the share of three-way prizes peaked in the 2000s.

${shareTable}

In the 1900s, ${num(threeWay(1900))} of ${num(sizes(1900).length)} science prizes had three laureates. In ${label(now)}, ${num(threeWay(now))} of ${num(sizes(now).length)} have so far. Sharing is how the number of science laureates can grow while there are still only three science prizes a year.

## More women, from a low base

Women received ${num(women(1900))} of the ${num(people(1900).length)} awards to individuals in the 1900s and ${num(women(now))} of ${num(people(now).length)} in ${label(now)}. In the science prizes alone, the ${label(now)} figure is ${num(women(now, SCIENCES))} of ${num(people(now, SCIENCES).length)}. The share is higher than it was, and still far from half.

## What these figures cannot tell us

The record says when a prize was given, not when the work was done. So it cannot show whether laureates now wait longer after their discovery, make their discoveries later in life, or both. Longer lives may matter too. Telling these apart needs a date for each piece of work.

One rule shapes the record. Since 1974 a Nobel Prize cannot be awarded posthumously, unless the laureate dies after the announcement. Before then it was possible in limited cases. When recognition takes decades, people who do not live that long are missing from the list.

The figures also cannot show that science itself has slowed or that young researchers do less important work. A prize is a committee's judgment, made with a delay.

The most recent decade is incomplete: ${label(now)} covers ${LAST - now + 1} years of awards. Small groups swing easily, especially the single annual literature prize, so read one decade's change in one category with care.

## How this was built

A script reads the Nobel Prize programming interface, computes each laureate's age and builds every number and chart here. The data were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Nobel-API]: Nobel Prize Outreach — Nobel Prize API, laureates https://api.nobelprize.org/2.1/laureates
[Nobel-FAQ]: The Nobel Prize — Frequently asked questions https://www.nobelprize.org/frequently-asked-questions/
[Nobel-Docs]: Nobel Prize Outreach — Developer zone https://www.nobelprize.org/about/developer-zone-2/
`.trim();

export const post: Post = {
  id: "l2-nobel-laureates-age-at-award",
  slug: "nobel-science-laureates-are-older",
  title: `The Median Nobel Science Laureate Is Now ${sci(now)}, Up From ${sci(1950)} in the 1950s`,
  excerpt: `Physics shows the biggest shift, from a median of ${med(["Physics"], 1930)} in the 1930s to ${med(["Physics"], now)} in ${label(now)}, and only one science laureate this decade has been under 40.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-nobel-science-laureates-are-older-hero.png",
  imageAlt: "The median age of Nobel science laureates by decade rising since the 1950s",
  publishedAt: "2026-12-23",
  visualization: "l2-nobel-ages",
  format: "data-story",
  tags: ["Nobel Prize", "science", "research careers", "age", "history"],
  keyPoints: [
    `The science median rose from ${sci(1950)} in the 1950s to ${sci(now)} in ${label(now)}.`,
    `Physics went from ${med(["Physics"], 1930)} in the 1930s to ${med(["Physics"], now)}.`,
    `${num(threeWay(now))} of ${num(sizes(now).length)} science prizes in ${label(now)} had three laureates.`,
    `The data do not show when the winning work was done.`,
  ],
};
