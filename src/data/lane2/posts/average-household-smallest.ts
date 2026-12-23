import type { Post } from "@/types/post";
import { ADULTS, AVERAGE, RETRIEVED, SIZES, TYPES } from "../households.data";
import { claim, mdTable } from "./util";

const first = AVERAGE[0];
const last = AVERAGE.at(-1)!;
const avg = (year: number) => AVERAGE.find((r) => r.year === year)!;
const size = (year: number) => SIZES.find((r) => r.year === year)!;
const type = (year: number) => TYPES.find((r) => r.year === year)!;
const adult = (year: number) => ADULTS.find((r) => r.year === year)!;
const sizeFirst = SIZES[0];
const sizeLast = SIZES.at(-1)!;
const adultFirst = ADULTS[0];
const adultLast = ADULTS.at(-1)!;
const share = (part: number, whole: number) => `${((100 * part) / whole).toFixed(1)}%`;
const oneShare = (year: number) => (100 * size(year).one) / size(year).households;
const bigShare = (year: number) => (100 * (size(year).five + size(year).six + size(year).sevenPlus)) / size(year).households;
const two = (v: number) => v.toFixed(2);
const millions = (thousands: number) => (thousands / 1000).toFixed(1);
const childDrop = avg(1960).children! - last.children!;
const adultDrop = avg(1960).adults! - last.adults!;

const averageTable = mdTable(
  ["Year", "People per household", "Under 18", "18 and older"],
  [first.year, 1960, 1970, 1980, 1990, 2000, 2010, 2020, last.year].map((year) => {
    const r = avg(year);
    return [String(year), two(r.people), two(r.children!), two(r.adults!)];
  }),
);
const sizeTable = mdTable(
  ["Year", "One person", "Two", "Three", "Four", "Five or more"],
  [1960, 1980, 2000, 2020, sizeLast.year].map((year) => {
    const r = size(year);
    return [String(year), share(r.one, r.households), share(r.two, r.households), share(r.three, r.households), share(r.four, r.households), share(r.five + r.six + r.sevenPlus, r.households)];
  }),
);
const typeTable = mdTable(
  ["Year", "Married couples", "Other families", "Nonfamily, male householder", "Nonfamily, female householder"],
  [1940, 1960, 1980, 2000, last.year].map((year) => {
    const r = type(year);
    return [String(year), share(r.married, r.households), share(r.otherFamily, r.households), share(r.menNonfamily, r.households), share(r.womenNonfamily, r.households)];
  }),
);
const adultTable = mdTable(
  ["Year", "Living alone", "With a spouse", "Child of householder", "With a partner"],
  [adultFirst.year, 1980, 2000, 2010, adultLast.year].map((year) => {
    const r = adult(year);
    return [String(year), ...[r.alone, r.spouse, r.parent, r.partner].map((v) => `${v.toFixed(1)}%`)];
  }),
);

claim(first.year === 1940 && last.year === 2026, "series runs 1940 to 2026");
claim(AVERAGE.every((r) => r.year === last.year || r.people > last.people), "latest average is the lowest");
claim(childDrop > 3 * adultDrop, "most of the fall since 1960 is fewer children");
claim(sizeFirst.year === 1960 && oneShare(sizeLast.year) > 2 * oneShare(1960), "one-person share more than doubled");
claim(bigShare(sizeLast.year) < bigShare(1960) / 2, "large households more than halved");
claim(type(1960).married / type(1960).households > 0.7 && type(last.year).married / type(last.year).households < 0.5, "married couples went from most to under half");
claim(adultLast.year === 2023 && adultLast.alone < 20 && adultLast.alone > 1.8 * adultFirst.alone, "about 15 percent of adults live alone");
claim(avg(1970).people - avg(1980).people > avg(1980).people - avg(1990).people && avg(1970).people - avg(1980).people > avg(1960).people - avg(1970).people, "the 1970s fall was the steepest");
claim(adult(1980).alone - adultFirst.alone > adultLast.alone - adult(1980).alone, "living alone rose faster before 1980");
claim(sizeLast.households > 2 * sizeFirst.households, "households more than doubled");

const content = `
The average U.S. household held ${two(last.people)} people in ${last.year}. That is the lowest figure in a Census Bureau series that starts in ${first.year}, when the average was ${two(first.people)}.

The change shows up most clearly at the two ends. One-person households were ${share(sizeFirst.one, sizeFirst.households)} of the total in ${sizeFirst.year} and ${share(sizeLast.one, sizeLast.households)} in ${sizeLast.year}. Households of five or more went from ${bigShare(1960).toFixed(1)}% to ${bigShare(sizeLast.year).toFixed(1)}%.

## What counts as a household

A household is everyone who lives in one housing unit, whether or not they are related. A person living alone is a household, and so are four roommates. People in prisons, nursing homes and military barracks are not part of any household in these figures. College students in dormitories are an exception: the survey counts them as living in their parents' home.

Each household has a householder, usually a person who owns or rents the home. In a family household, at least one other person is related to the householder by birth, marriage or adoption. In a nonfamily household, the householder lives alone or only with people they are not related to.

## The average

${averageTable}

The last two columns split each household into children and adults. Since 1960 the average has fallen by ${two(avg(1960).people - last.people)} people. Fewer children account for ${two(childDrop)} of that, and fewer adults for ${two(adultDrop)}.

So a smaller household is mostly a household with fewer children in it. That can happen because families have fewer children, and also because a growing share of households have none, including older people whose children have left.

## The baby boom and after

The path from 1940 is different. The number of children per household was ${two(first.children!)} in ${first.year} and ${two(avg(1960).children!)} in 1960, during the baby boom. The number of adults fell over the same period, from ${two(first.adults!)} to ${two(avg(1960).adults!)}.

The steepest decline came in the 1970s, when the average dropped from ${two(avg(1970).people)} to ${two(avg(1980).people)}. It reached ${two(avg(1990).people)} in 1990, and since then it has moved much more slowly.

## Who is in each home

${sizeTable}

Two people is the most common size. Together, households of one or two now make up ${share(sizeLast.one + sizeLast.two, sizeLast.households)} of the total, compared with ${share(sizeFirst.one + sizeFirst.two, sizeFirst.households)} in ${sizeFirst.year}.

## Types of household

${typeTable}

Married couples ran ${share(type(1960).married, type(1960).households)} of households in 1960 and ${share(type(last.year).married, type(last.year).households)} in ${last.year}. They are still the largest single type.

Nonfamily households grew for both men and women. Women head more of them. Longer life expectancy and widowhood are likely reasons, but this table shows neither ages nor marital history.

## Living alone, counted two ways

${adultTable}

"Child of householder" means adult children living in a parent's home with no spouse or partner there, and "with a spouse" means the spouse is present.

Here is a point that is easy to miss. In ${adultLast.year}, ${oneShare(adultLast.year).toFixed(1)}% of households had one person, but that does not mean that share of adults lived alone. That year, ${adultLast.alone}% of adults did.

Both numbers are correct. A one-person household contains one adult, while a larger household contains several. Counted by home, people living alone loom larger than when counted by person.

The share of adults living alone was ${adultFirst.alone}% in ${adultFirst.year}. It rose quickly until about 1980 and much more slowly after that. The table of adults ends in ${adultLast.year}, earlier than the household tables. The columns do not add to 100% because adults living with other relatives or nonrelatives are not shown.

## More homes for the same people

The number of households went from ${millions(sizeFirst.households)} million in ${sizeFirst.year} to ${millions(sizeLast.households)} million in ${sizeLast.year}. Each household needs somewhere to live, so smaller households mean more homes are needed for a given number of people.

That is one input into housing demand, along with population growth, incomes, prices and where people want to live. These tables say nothing about whether enough homes have been built.

## What could explain it

Later marriage, fewer births, longer lives, more divorce than in the middle of the last century and higher incomes that let people afford their own place are all plausible contributors. The tables record living arrangements, not reasons, and cannot rank these causes.

Nor do they show whether people living alone are lonely. Living alone and feeling isolated are different things, measured by different surveys.

## Why the size of a household matters

Many things are bought, taxed or counted by the household rather than by the person. A home needs a refrigerator, a heating system and an internet connection whether one person lives there or five. When households shrink, the same population needs more of each.

It also affects how other statistics read. Median household income, for instance, describes a unit that holds fewer people than it once did, so comparing it across decades without adjusting for size can mislead.

## Cautions about the data

The figures after 1940 come from the Current Population Survey, a sample, so small year-to-year moves may be noise. The ${first.year} figure comes from that year's census.

The Census Bureau notes that changes in 2025 and 2026 reflect new population estimates and methods as well as real demographic change. The way unmarried partners are identified also changed, in the 1990s and again in 2007, so that column of the adult table is not comparable across the whole period.

## How this was built

A script downloads the Census Bureau's historical household and living arrangement tables, checks that the household counts by size and by type add up to their totals, and reads out each year. Every share shown is calculated from those counts, apart from the adult table, which uses the published percentages. The data were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Census-Households]: U.S. Census Bureau — Historical Households Tables (HH-1, HH-4, HH-6) https://www.census.gov/data/tables/time-series/demo/families/households.html
[Census-Adults]: U.S. Census Bureau — Living Arrangements of Adults (AD-3) https://www.census.gov/data/tables/time-series/demo/families/adults.html
`.trim();

export const post: Post = {
  id: "l2-households",
  slug: "average-us-household-smallest-since-1940",
  title: `The Average U.S. Household Is Down to ${two(last.people)} People`,
  excerpt: `That is the lowest in Census records going back to ${first.year}, and most of the fall since 1960 is fewer children.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-average-us-household-smallest-since-1940-hero.png",
  imageAlt: "Average U.S. household size falling from 1940 to 2026",
  publishedAt: "2026-12-23",
  visualization: "l2-households",
  format: "data-story",
  tags: ["households", "demographics", "Census", "living alone", "housing"],
  keyPoints: [
    `${two(last.people)} people per household in ${last.year}, from ${two(first.people)} in ${first.year}.`,
    `One-person households: ${share(sizeFirst.one, sizeFirst.households)} in ${sizeFirst.year}, ${share(sizeLast.one, sizeLast.households)} in ${sizeLast.year}.`,
    `Most of the fall since 1960 is fewer children.`,
    `${adultLast.alone}% of adults lived alone in ${adultLast.year}.`,
  ],
};
