import type { Post } from "@/types/post";
import { DISTRIBUTION, FEATURES, RETRIEVED, SIZES, type Region } from "../home-size.data";
import { claim, mdTable, num } from "./util";

const first = SIZES[0];
const last = SIZES[SIZES.length - 1];
const at = (year: number) => SIZES.find((r) => r.year === year)!;
const feat = (year: number) => FEATURES.find((r) => r.year === year)!;
const peak = SIZES.reduce((a, b) => (b.median.us > a.median.us ? b : a));
const fall = Math.round(100 * (1 - last.median.us / peak.median.us));
const rise = Math.round(100 * (last.median.us / first.median.us - 1));
const band = (year: number) => DISTRIBUTION.us.find((r) => r.year === year)!;
const dist = (year: number) => band(year).shares;
/** Share of two size bands, computed from the published counts. */
const combined = (year: number, a: number, b: number) => {
  const { thousands } = band(year);
  return Math.round((100 * (thousands[a] + thousands[b])) / thousands.reduce((s, v) => s + v, 0));
};
const under1800 = (year: number) => combined(year, 0, 1);
const over3000 = (year: number) => combined(year, 4, 5);
const regionPeak = (k: Region) => SIZES.reduce((a, b) => (b.median[k] > a.median[k] ? b : a)).year;
const REGIONS: [Region, string][] = [["northeast", "Northeast"], ["midwest", "Midwest"], ["south", "South"], ["west", "West"]];

const longTable = mdTable(
  ["Year completed", "Median square feet", "Average square feet"],
  [first.year, 1982, 1990, 2000, 2007, 2009, peak.year, 2019, 2023, last.year].map((year) => [String(year), num(at(year).median.us), num(at(year).average.us)]),
);
const regionTable = mdTable(
  ["Region", `Median, ${peak.year}`, `Median, ${last.year}`, "Change"],
  REGIONS.map(([k, label]) => {
    const change = Math.round(100 * (last.median[k] / peak.median[k] - 1));
    return [label, num(peak.median[k]), num(last.median[k]), `${change < 0 ? "−" : "+"}${Math.abs(change)}%`];
  }),
);
const distTable = mdTable(
  ["Floor area (square feet)", "1999", String(peak.year), String(last.year)],
  ["Under 1,400", "1,400 to 1,799", "1,800 to 2,399", "2,400 to 2,999", "3,000 to 3,999", "4,000 or more"].map((label, i) => [label, `${dist(1999)[i]}%`, `${dist(peak.year)[i]}%`, `${dist(last.year)[i]}%`]),
);
const featureTable = mdTable(
  ["Share of new homes with", String(peak.year), String(last.year)],
  [
    ["Four or more bedrooms", `${feat(peak.year).fourBedrooms}%`, `${feat(last.year).fourBedrooms}%`],
    ["Three or more bathrooms", `${feat(peak.year).threeBaths}%`, `${feat(last.year).threeBaths}%`],
    ["Garage for three or more cars", `${feat(peak.year).threeCarGarage}%`, `${feat(last.year).threeCarGarage}%`],
    ["Air conditioning", `${feat(peak.year).cooling}%`, `${feat(last.year).cooling}%`],
  ],
);

claim(first.year === 1973 && last.year === 2025 && peak.year === 2015, "series and peak years");
claim(peak.average.us === Math.max(...SIZES.map((r) => r.average.us)), "average peaked the same year");
claim(last.median.us < at(2010).median.us && last.median.us > at(2000).median.us, "between 2000 and 2010 levels");
claim(last.median.northeast > peak.median.northeast * 0.97, "Northeast barely changed");
claim((["midwest", "south", "west"] as const).every((k) => last.median[k] < peak.median[k] * 0.9), "other regions fell more than 10%");
claim(under1800(last.year) > under1800(peak.year) && over3000(last.year) < over3000(peak.year), "mix shifted smaller");
claim(feat(last.year).fourBedrooms! < feat(peak.year).fourBedrooms! && feat(last.year).threeBaths! < feat(peak.year).threeBaths! && feat(last.year).threeCarGarage! < feat(peak.year).threeCarGarage!, "fewer large features");
claim(at(2009).median.us < at(2007).median.us, "fell in the 2007-2009 downturn");
claim(at(1986).median.us > at(1978).median.us && SIZES.every((r) => r.year <= 1978 || r.year >= 1986 || r.median.us <= at(1978).median.us), "1978 level passed in 1986");
claim(at(2012).median.us > at(2007).median.us && [2008, 2009, 2010, 2011].every((y) => at(y).median.us <= at(2007).median.us), "2007 level passed in 2012");
claim(peak.median.us - at(2020).median.us > (peak.median.us - last.median.us) / 2, "over half the drop by 2020");

const content = `
The median new single-family home completed in the United States in ${last.year} had ${num(last.median.us)} square feet of floor area. In ${peak.year} it had ${num(peak.median.us)}. That is ${fall}% less, or ${num(peak.median.us - last.median.us)} square feet.

The fall follows four decades of mostly rising size. Even after it, the typical new home is ${rise}% larger than in ${first.year}, when the median was ${num(first.median.us)} square feet.

## Fifty years of new homes

${longTable}

The median is the middle home: half were larger and half smaller. The average is higher because a small number of very large houses pull it up. Both peaked in ${peak.year}.

Size has dipped before. It fell in the early 1980s and again around the 2007 to 2009 downturn. Both declines were eventually reversed: the median passed its 1978 level in 1986 and its 2007 level in 2012. The current level is below that of 2010, though still above that of 2000.

The decline has not been a straight line. A few years after ${peak.year} show small increases, but none returned to the peak.

## Median or average

The gap between the two measures is informative. In ${peak.year} the average was ${num(peak.average.us - peak.median.us)} square feet above the median, and in ${last.year} it was ${num(last.average.us - last.median.us)} above. Both measures fell, so the change is not just a matter of fewer very large houses dragging the average down. The middle of the market moved as well.

Headlines often quote whichever figure is handy. When comparing two years, check that both use the same one. Setting the ${peak.year} average against the ${last.year} median would make the decline look far larger than it was.

The dashboard above switches between the two for the United States and each region.

## Where homes shrank

${regionTable}

The table compares each region with ${peak.year}, the national peak. The Midwest and West medians had peaked in ${regionPeak("midwest")} and the Northeast's came later, in ${regionPeak("northeast")}.

The South, West and Midwest each recorded a fall of more than a tenth. The Northeast's ${last.year} median was close to its ${peak.year} level, but only after a jump from ${num(at(last.year - 1).median.northeast)} square feet in ${last.year - 1}, so it is too early to call it an exception.

The Northeast builds far fewer houses than the South, so its figure rests on a smaller sample and moves more from year to year. Its ${last.year} estimate should be read with more caution than the national one.

## A shift across the whole range

${distTable}

Homes under 1,800 square feet made up ${under1800(peak.year)}% of completions in ${peak.year} and ${under1800(last.year)}% in ${last.year}. Homes of 3,000 square feet or more went from ${over3000(peak.year)}% to ${over3000(last.year)}%.

The table's shares are rounded, so the combined figures here are computed from the published counts.

So the change is not only that the largest houses became rarer. More of the new supply is at the small end too. The distribution series shown here begins in 1999.

## Fewer extra rooms

${featureTable}

Bedrooms, bathrooms and garage bays all moved in the same direction as floor area. Air conditioning is the exception, because it is now close to universal. In ${first.year} only ${feat(first.year).cooling}% of new single-family homes had it.

## What might explain it

The figures record what was built, not why. Several explanations are commonly offered: higher prices and mortgage rates that push builders toward cheaper homes; more townhouses and other smaller designs; higher land and construction costs; and smaller households.

Any of these could matter, and more than one probably does. This article does not test them. The timing is a useful caution: more than half of the drop since ${peak.year} had already happened by 2020, so anything that changed after that cannot explain all of it.

## What it means for buyers

A smaller new home is not necessarily a cheaper one. Price depends on land, location, materials and finish as well as floor area, and price per square foot can rise while size falls.

New homes are also a small part of what is for sale. Most transactions involve existing houses, whose size reflects decades of earlier building. A change in new construction works through the total stock slowly.

For anyone comparing listings, the national median is a rough guide at best. Regional medians differ by hundreds of square feet, and local markets differ more.

## Questions this leaves open

Three comparisons would help explain the change, and none is made here. One is between detached houses and townhouses, to see how much comes from a shift in type and how much from each type getting smaller. Another is between homes built to sell and homes built by or for their owners, which the Census Bureau tabulates separately; houses built to rent are included in the totals but not shown on their own. A third is lot size, since a smaller house on a smaller lot is a different product from a smaller house on a large one.

Completions also lag decisions. A house finished in ${last.year} was typically designed and permitted earlier, so the figures reflect choices made under the conditions of that earlier period.

## Cautions about the data

These are estimates from a sample survey of construction, so each has sampling error. The Census Bureau publishes relative standard errors with the tables; for the ${last.year} median it is 2% nationally, 2% in the Midwest and South, 3% in the West and 5% in the Northeast.

The figures cover single-family houses completed in the year, including those built to be rented. They exclude apartments and condominiums in multifamily buildings, so they do not describe all new housing. Estimates before 1999 are rounded to the nearest five square feet.

Single-family houses include townhouses and row houses as well as detached homes, but not manufactured (mobile) homes. Floor area means completely finished space, including finished basements and attics; garages, porches, carports and unfinished areas are left out.

## How this was built

A script downloads the Census workbooks for floor area, bedrooms, bathrooms, air conditioning and parking, and reads the national and regional rows. Every housing figure and chart comes from those files, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Census-Chars]: U.S. Census Bureau — Characteristics of New Housing https://www.census.gov/construction/chars/index.html
[Census-Defs]: U.S. Census Bureau — New residential construction definitions https://www.census.gov/construction/soc/definitions.html
[Census-SqFt]: U.S. Census Bureau — Floor area of new single-family houses completed (workbook) https://www.census.gov/construction/chars/xls/squarefeet_cust.xls
[Census-Beds]: U.S. Census Bureau — Number of bedrooms (workbook) https://www.census.gov/construction/chars/xls/bedrooms_cust.xls
[Census-Baths]: U.S. Census Bureau — Number of bathrooms (workbook) https://www.census.gov/construction/chars/xls/bathrooms_cust.xls
[Census-Parking]: U.S. Census Bureau — Type of parking facility (workbook) https://www.census.gov/construction/chars/xls/parking_cust.xls
[Census-AC]: U.S. Census Bureau — Presence of air conditioning (workbook) https://www.census.gov/construction/chars/xls/aircond_cust.xls
`.trim();

export const post: Post = {
  id: "l2-home-size",
  slug: "new-homes-are-smaller-than-in-2015",
  title: `New U.S. Homes Are ${fall}% Smaller Than in ${peak.year}`,
  excerpt: `The median new single-family home went from ${num(peak.median.us)} square feet to ${num(last.median.us)}, with fewer large homes and more small ones.`,
  content,
  category: "Real Estate",
  themeId: "measurement-science",
  imageUrl: "/images/real-estate-new-homes-are-smaller-than-in-2015-hero.png",
  imageAlt: "Median floor area of new U.S. single-family homes rising to 2015 and falling to 2025",
  publishedAt: "2026-12-23",
  visualization: "l2-home-size",
  format: "data-story",
  tags: ["housing", "new homes", "square footage", "construction", "Census"],
  keyPoints: [
    `Median floor area: ${num(peak.median.us)} square feet in ${peak.year}, ${num(last.median.us)} in ${last.year}.`,
    `Homes under 1,800 square feet: ${under1800(peak.year)}% to ${under1800(last.year)}% of completions.`,
    `Still ${rise}% larger than in ${first.year}.`,
    `Midwest, South and West medians are all more than 10% below ${peak.year}.`,
  ],
};
