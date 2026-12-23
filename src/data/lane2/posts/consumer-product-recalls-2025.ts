import type { Post } from "@/types/post";
import { HAZARD_LABELS, RETRIEVED, YEARS } from "../product-recalls.data";
import { claim, mdTable, num } from "./util";

const first = YEARS[0];
const last = YEARS.at(-1)!;
const at = (year: number) => YEARS.find((y) => y.year === year)!;
const prev = at(last.year - 1);
const y2007 = at(2007);
const pct = (part: number, whole: number) => Math.round((100 * part) / whole);
const hazard = (y: (typeof YEARS)[number], label: string) => y.hazards[HAZARD_LABELS.indexOf(label)];
const since = [...YEARS].reverse().find((y) => y.year < last.year && y.total >= last.total)!;
/** Manufacturing country is missing from many early notices, so China comparisons start here. */
const COUNTRY_FROM = 2007;

const yearTable = mdTable(
  ["Year", "Recalls", "Made in China", "Median units"],
  [2000, 2007, 2010, 2015, 2020, 2023, 2024, 2025].map((year) => [String(year), num(at(year).total), year >= COUNTRY_FROM ? `${pct(at(year).china, at(year).total)}%` : "too often not listed", num(at(year).medianUnits)]),
);
const hazardRows = HAZARD_LABELS.map((label, i) => ({ label, now: last.hazards[i], before: prev.hazards[i] }))
  .filter((h) => h.now >= 25)
  .sort((a, b) => b.now - a.now);
const biggestRise = hazardRows.reduce((a, b) => (b.now - b.before > a.now - a.before ? b : a));
const hazardTable = mdTable(
  ["Hazard named in the notice", `${prev.year}`, `${last.year}`],
  hazardRows.map((h) => [h.label, num(h.before), num(h.now)]),
);

claim(since.year === 2007, "the latest year has the most recalls since 2007");
claim(last.china === y2007.china && YEARS.every((y) => y.year === last.year || y.china <= last.china), "no year had more China-made recalls");
claim(last.medianUnits < y2007.medianUnits && y2007.medianUnits < first.medianUnits, "the typical recall shrank");
claim(YEARS.filter((y) => y.year >= COUNTRY_FROM).every((y) => y.noCountry <= 4), "country is nearly always listed from 2007");
claim(first.noCountry > first.total / 2, "country is mostly missing in 2000");
claim(last.unitsKnown === last.total, "every recall in the latest year has a unit count");

const PERIODS = [[2000, 2006], [2007, 2012], [2013, 2018], [2019, 2024]] as const;
const periodAverage = (from: number, to: number) => {
  const rows = YEARS.filter((y) => y.year >= from && y.year <= to);
  return Math.round(rows.reduce((sum, y) => sum + y.total, 0) / rows.length);
};
const periodTable = mdTable(
  ["Years", "Recalls per year"],
  [...PERIODS.map(([from, to]) => [`${from}–${to}`, num(periodAverage(from, to))]), [String(last.year), num(last.total)]],
);
const sizeTable = mdTable(
  ["Year", "Under 10,000 units", "100,000 units or more"],
  [2000, 2007, 2015, 2024, 2025].map((year) => {
    const y = at(year);
    return [String(year), `${pct(y.under10k, y.unitsKnown)}%`, `${pct(y.over100k, y.unitsKnown)}%`];
  }),
);
const busiest = YEARS.reduce((a, b) => (b.total > a.total ? b : a));
claim(busiest.year === 2007, "2007 is the busiest year");
claim(last.under10k / last.unitsKnown > y2007.under10k / y2007.unitsKnown, "small recalls are more common now");
claim(last.over100k / last.unitsKnown < y2007.over100k / y2007.unitsKnown, "very large recalls are rarer now");
claim(last.hazards[HAZARD_LABELS.indexOf("Fire or burn")] === Math.max(...last.hazards), "fire is the largest group");
claim(last.amazon > prev.amazon, "Amazon mentions rose");
claim(y2007.hazards[HAZARD_LABELS.indexOf("Fire or burn")] === Math.max(...y2007.hazards), "fire was also the largest group in 2007");
claim(hazard(y2007, "Lead") > 4 * hazard(last, "Lead"), "lead drove far more notices in 2007");

const remedyShare = (year: number, key: "refund" | "repair" | "replace") => pct(at(year)[key], at(year).remedyListed);
const REMEDY_YEARS = [2012, 2015, 2020, 2024, 2025];
const remedyTable = mdTable(
  ["Year", "Refund", "Repair", "Replacement"],
  REMEDY_YEARS.map((year) => [String(year), `${remedyShare(year, "refund")}%`, `${remedyShare(year, "repair")}%`, `${remedyShare(year, "replace")}%`]),
);
claim(REMEDY_YEARS.every((year) => at(year).remedyListed > 0.95 * at(year).total), "remedy field is nearly complete in the years shown");
claim(YEARS.every((y) => y.year < 2012 || y.year === last.year || remedyShare(y.year, "refund") < remedyShare(last.year, "refund")), "refunds were offered most often in the latest year since 2012");

const content = `
The U.S. Consumer Product Safety Commission announced ${num(last.total)} recalls in ${last.year}, more than in any year since ${since.year}. The typical one was far smaller than those of ${since.year}. The middle recall covered about ${num(last.medianUnits)} units, against ${num(y2007.medianUnits)} then.

## What is being counted

The commission oversees thousands of kinds of household goods, from dressers to toys to space heaters. Cars and food are handled by other agencies. Drugs and cosmetics mostly are too, though the commission can recall them for packaging that is not child-resistant.

Each recall counts once, whether it covers a hundred items or millions. The count comes from the commission's public recall database for ${first.year} through ${last.year}. These are calendar-year counts of recalls only, so they can differ from agency totals that use fiscal years or add in warnings.

## More recalls, smaller batches

${yearTable}

The number of recalls rose ${pct(last.total - prev.total, prev.total)}% in one year, from ${num(prev.total)} to ${num(last.total)}. Meanwhile the median size fell from ${num(prev.medianUnits)} units to ${num(last.medianUnits)}.

A median is the middle value: half of recalls were bigger and half smaller. It is not thrown off by one very large recall. These are units announced as sold or recalled, not units actually returned or repaired.

## Small recalls and very large ones

${sizeTable}

In ${last.year}, ${pct(last.under10k, last.unitsKnown)}% of recalls covered fewer than 10,000 units, against ${pct(y2007.under10k, y2007.unitsKnown)}% in ${y2007.year}. Recalls of 100,000 units or more fell from ${pct(y2007.over100k, y2007.unitsKnown)}% of the total to ${pct(last.over100k, last.unitsKnown)}%.

This changes how to read the headline count. A year with many small recalls can involve fewer products in homes than a year with a handful of huge ones. The count measures how often the agency acts, not how many items are affected.

## The longer view

${periodTable}

The average year from 2013 to 2024 stayed well below the busy stretch that began in ${y2007.year}. That year still holds the record, with ${num(y2007.total)} recalls. So ${last.year} is a sharp break from the recent past, but not an all-time high.

## A different kind of surge from ${y2007.year}

The ${y2007.year} peak is remembered for lead, especially in children's goods. The notices bear that out: ${num(hazard(y2007, "Lead"))} mentioned lead that year, against ${num(hazard(last, "Lead"))} in ${last.year}. Fire and burns remain the most common hazard in ${last.year}, as they were in ${y2007.year}. Lead has given way to growth in strangling and entrapment, falls, swallowing and tip-overs.

## Where the products were made

In ${last.year}, ${num(last.china)} recalls, ${pct(last.china, last.total)}% of the total, listed China as a country of manufacture. That ties ${y2007.year} for the highest number in any year of the series. Compared with ${prev.year}, recalls listing China rose by ${num(last.china - prev.china)}, while all recalls rose by ${num(last.total - prev.total)}.

This is not a measure of how risky goods from one country are. That would require knowing how many products from each country are on sale, which the recall database does not say. Early notices often left the country out, ${num(first.noCountry)} of ${num(first.total)} in ${first.year}, so comparisons here start in ${COUNTRY_FROM}.

## Which hazards grew

${hazardTable}

One notice can name several hazards, so the rows overlap and should not be added. The biggest increase was in the ${biggestRise.label.toLowerCase()} group, up ${num(biggestRise.now - biggestRise.before)}. Tip-over notices went from ${num(hazard(prev, "Tip-over"))} to ${num(hazard(last, "Tip-over"))}.

The groups come from searching each notice's hazard text for key words. They describe what the notice warns about, not how many people were hurt.

## Rules behind the recalls

Many notices say a product broke a mandatory safety standard, as opposed to reporting a defect found in use. In ${last.year}, ${num(last.violation)} recalls used that kind of language, ${pct(last.violation, last.total)}% of the total. In ${prev.year} the figure was ${pct(prev.violation, prev.total)}%.

Newer requirements, such as those for button batteries and for clothing storage furniture, give the commission more specific lines to enforce. These counts alone cannot show how much of the rise comes from new rules.

## What owners are offered

Each notice says what the company will do. The three common offers are a refund, a repair or a replacement, and one notice can offer more than one.

${remedyTable}

A refund was offered in ${remedyShare(last.year, "refund")}% of ${last.year} recalls, up from ${remedyShare(2012, "refund")}% in 2012 and higher than in any year between. Repairs and replacements became relatively less common. The database field for remedies is largely empty for some earlier years, so this comparison starts in 2012.

A refund can be the simplest answer for a low-priced item that is hard to fix. The records do not say why companies chose one remedy over another, or how many owners took it up.

## Where they were sold

Notices also say where a product was sold. In ${last.year}, ${num(last.amazon)} of ${num(last.total)} mentioned Amazon, ${pct(last.amazon, last.total)}%, up from ${num(at(2015).amazon)} of ${num(at(2015).total)} in 2015. That includes goods sold by outside merchants through the site.

Notices mentioning Amazon rose by ${num(last.amazon - prev.amazon)} in one year, from ${num(prev.amazon)} to ${num(last.amazon)}, while all recalls rose by ${num(last.total - prev.total)}. The records do not show why, and without sales figures they cannot show that any one seller is more or less safe than another.

## What a rising count means

More recalls can mean more unsafe products. It can also mean closer checking, new standards, more sellers reaching U.S. buyers, or a change in how the agency announces problems. The database cannot separate these.

For a household, the practical step is the same either way. Check the commission's recall list for items you own, especially children's products and furniture, and follow the remedy the notice gives.

## What the figures leave out

Not every safety problem becomes a recall. The commission also issues warnings, for example when a company will not or cannot recall a product, and those are not counted here. Injuries and deaths are not counted either. A notice with no reported injury can still describe a serious risk, and many recalls happen before anyone is hurt.

The figures are also not adjusted for how much people buy. More goods on the market would be expected to bring more problems, all else being equal.

## How this was built

A script reads every recall from the commission's public programming interface and tallies it by year. Unit counts are the first figure in each notice's first product entry. Every number and chart comes from those records, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[CPSC-API]: U.S. Consumer Product Safety Commission — recall data web services https://www.cpsc.gov/Recalls/CPSC-Recalls-Application-Program-Interface-API-Information
[CPSC-Recalls]: U.S. Consumer Product Safety Commission — recall list https://www.cpsc.gov/Recalls
`.trim();

export const post: Post = {
  id: "l2-consumer-product-recalls",
  slug: "consumer-product-recalls-most-since-2007",
  title: `Consumer Product Recalls Hit Their Highest Count Since ${since.year}`,
  excerpt: `The safety commission announced ${num(last.total)} recalls in ${last.year}, but the typical one covered far fewer units than in ${since.year}.`,
  content,
  category: "Industry",
  themeId: "measurement-science",
  imageUrl: "/images/industry-consumer-product-recalls-most-since-2007-hero.png",
  imageAlt: "Consumer product recalls per year from 2000 to 2025",
  publishedAt: "2026-12-23",
  visualization: "l2-product-recalls",
  format: "data-story",
  tags: ["product recalls", "consumer safety", "CPSC", "manufacturing", "online shopping"],
  keyPoints: [
    `${num(last.total)} recalls in ${last.year}, the most since ${since.year}.`,
    `The median recall covered about ${num(last.medianUnits)} units, down from ${num(y2007.medianUnits)} in ${y2007.year}.`,
    `${pct(last.china, last.total)}% listed China as a country of manufacture.`,
    `A recall count alone does not show whether products became more dangerous.`,
  ],
};
