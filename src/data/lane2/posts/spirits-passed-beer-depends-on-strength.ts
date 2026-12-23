import type { Post } from "@/types/post";
import { NINE_MONTHS, PER_PERSON, RETRIEVED, SHIPMENTS, SIZES, STRENGTH } from "../beer.data";
import { claim, mdTable, num } from "./util";

const at = <T extends { year: number }>(rows: T[], year: number) => rows.find((r) => r.year === year)!;
const last = PER_PERSON[PER_PERSON.length - 1];
const lastStrength = STRENGTH[STRENGTH.length - 1];
const spiritsAhead = PER_PERSON.filter((r) => r.spirits > r.beer).map((r) => r.year);
const recentRun = spiritsAhead.filter((y) => y > 2000);
const earlierLead = Math.max(...spiritsAhead.filter((y) => y < 2000));
const beerPeak = PER_PERSON.reduce((a, b) => (b.beer > a.beer ? b : a));
const lowestSince = Math.max(...PER_PERSON.filter((r) => r.year < last.year && r.beer <= last.beer).map((r) => r.year));
const gal = (v: number) => v.toFixed(2);
const drinks = (gallons: number) => Math.round((gallons * 128) / 0.6);
const millions = (v: number) => `${(v / 1e6).toFixed(1)} million`;
const change = (a: number, b: number) => (100 * (b / a - 1)).toFixed(1).replace("-", "−");
const first = SHIPMENTS[0];
const latest = SHIPMENTS[SHIPMENTS.length - 1];
const size = (year: number, band: string) => SIZES.find((s) => s.year === year && s.band === band)!;
const barrels = (year: number) => SIZES.filter((s) => s.year === year).reduce((a, s) => a + s.barrels, 0);
const share = (year: number, band: string) => Math.round((100 * size(year, band).barrels) / barrels(year));
const big = size(latest.year, "Over 1 million");

const personTable = mdTable(
  ["Year", "Beer", "Wine", "Spirits", "All"],
  [1969, beerPeak.year, 2000, 2012, 2021, 2022, last.year].map((y) => {
    const r = at(PER_PERSON, y);
    return [String(y), gal(r.beer), gal(r.wine), gal(r.spirits), gal(r.all)];
  }),
);
const methodTable = mdTable(
  ["Year", "Beer, fixed", "Spirits, fixed", "Beer, year-by-year", "Spirits, year-by-year"],
  [1977, 2000, 2021, 2022, lastStrength.year].map((y) => {
    const r = at(STRENGTH, y);
    return [String(y), gal(r.beerFixed), gal(r.spiritsFixed), gal(r.beerVarying), gal(r.spiritsVarying)];
  }),
);
const sizeTable = mdTable(
  [`Barrels produced in ${latest.year}`, "Breweries", "Total barrels"],
  SIZES.filter((s) => s.year === latest.year).map((s) => [s.band, num(s.breweries), s.barrels ? num(s.barrels) : "0"]),
);

claim(recentRun.length === 3 && recentRun[0] === 2022 && last.year === 2024, "spirits ahead 2022 to 2024");
claim(earlierLead === 1969, "previous time was 1969");
claim(STRENGTH.every((r) => r.beerVarying > r.spiritsVarying), "beer ahead in every year with year-by-year strengths");
claim(lastStrength.year === last.year && Math.abs(lastStrength.spiritsFixed - last.spirits) < 0.006 && Math.abs(lastStrength.beerFixed - last.beer) < 0.006, "data file matches the report");
claim(lastStrength.spiritsFixed > at(STRENGTH, 2021).spiritsFixed && lastStrength.spiritsVarying < at(STRENGTH, 2021).spiritsVarying, "methods split since 2021");
claim(NINE_MONTHS.filers < NINE_MONTHS.previousFilers * 0.9, "fewer filers so far");
claim(beerPeak.year === 1981 && lowestSince === 1942, "beer peak and low");
claim(latest.year === 2025 && latest.shipped < first.shipped && NINE_MONTHS.current < NINE_MONTHS.previous, "shipments fell");
claim(share(latest.year, "Over 1 million") < share(2015, "Over 1 million"), "largest breweries' share fell");

const content = `
Spirits now supply more of Americans' alcohol than beer does, according to the main federal measure. In ${last.year} it put spirits at ${gal(last.spirits)} gallons of pure alcohol per person and beer at ${gal(last.beer)}. Spirits have been ahead since ${recentRun[0]}. The previous time was ${earlierLead}.

There is a catch. The same research program also publishes a second estimate that lets the strength of drinks change from year to year. On that basis spirits had not passed beer as of ${lastStrength.year}: it puts beer at ${gal(lastStrength.beerVarying)} gallons and spirits at ${gal(lastStrength.spiritsVarying)}.

## What the measure counts

The figures come from the National Institute on Alcohol Abuse and Alcoholism, part of the National Institutes of Health. It calls them apparent consumption. It starts with the volume of drinks sold or shipped in each state, converts that to gallons of pure alcohol, and divides by the population aged 14 and older.

It is not a survey of what people drink. Everyone in that age group is in the denominator, including people who never drink.

In ${last.year} the total was ${gal(last.all)} gallons per person, which the institute says is about ${drinks(last.all)} standard drinks a year.

## The standard series

${personTable}

Beer's highest point since Prohibition was ${beerPeak.year}, at ${gal(beerPeak.beer)} gallons. The ${last.year} figure of ${gal(last.beer)} was the lowest since ${lowestSince}. Spirits fell for years after the 1970s and then climbed again.

The table uses a fixed strength for each kind of drink across all years: 4.5% alcohol for beer, 12.9% for wine and 41.1% for spirits. A gallon of spirits sold is counted the same way in every year.

## What changes when strength can vary

Drinks on shelves do not all stay the same strength. The institute's data file also estimates the average strength of each type year by year from 1977, using the market shares and alcohol content of leading brands.

${methodTable}

In ${lastStrength.year}, the year-by-year estimate put the average strength of spirits at ${lastStrength.spiritsAbv}% and of beer at ${lastStrength.beerAbv}%. Weaker spirits and slightly stronger beer than the fixed values assume are enough to put beer well ahead.

The latest report says the average strength for spirits fell from ${at(STRENGTH, 2021).spiritsAbv}% in 2021 to ${lastStrength.spiritsAbv}% in ${lastStrength.year}. The report presents its main series with the fixed values and offers the year-by-year figures for comparison.

## Where the methods agree and where they split

Over the long run the two methods track closely. The report gives correlations above 0.98 for the total and above 0.94 for each type of drink. It also flags a notable recent drop in the estimated strength of spirits, which it says it will keep watching.

Since 2021 the two have pointed different ways for spirits. On fixed strengths spirits rose from ${gal(at(STRENGTH, 2021).spiritsFixed)} to ${gal(lastStrength.spiritsFixed)} gallons. On year-by-year strengths they fell from ${gal(at(STRENGTH, 2021).spiritsVarying)} to ${gal(lastStrength.spiritsVarying)}.

Over the past two decades, both show beer's share shrinking and spirits' share growing. That is why the sentence "spirits passed beer" needs a qualifier, while "spirits have gained on beer over the past two decades" holds up either way.

## Turning gallons into drinks

A standard drink in the United States contains 0.6 fluid ounces of pure alcohol. On the fixed-strength series, beer in ${last.year} works out to about ${drinks(last.beer)} standard drinks per person aged 14 and older, and spirits to about ${drinks(last.spirits)}.

These averages hide a very uneven spread. Some people drink nothing and some drink far more than the average. Nothing here says how many people drink, or how much the typical drinker has.

## What American brewers ship

A second federal source measures beer from the producer's side. The Alcohol and Tobacco Tax and Trade Bureau collects reports from breweries. Taxable removals are the barrels that leave on which excise tax is due, which is close to beer sent into the domestic market by U.S. brewers. A barrel is 31 gallons.

Those removals were ${millions(first.shipped)} barrels in ${first.year} and ${millions(latest.shipped)} in ${latest.year}, a change of ${change(first.shipped, latest.shipped)}%. In the first nine months of ${NINE_MONTHS.year} they were ${millions(NINE_MONTHS.current)} (preliminary), against ${millions(NINE_MONTHS.previous)} a year earlier, a change of ${change(NINE_MONTHS.previous, NINE_MONTHS.current)}%.

The series leaves out imported beer, so it cannot say on its own how much beer Americans drink. It also follows tax categories: some hard seltzers and flavored malt drinks are taxed as beer and can be included.

## Who brews it

${sizeTable}

In ${latest.year}, ${num(big.breweries)} breweries that produced more than 1 million barrels each made ${share(latest.year, "Over 1 million")}% of the barrels reported by size. In 2015 the breweries in that group made ${share(2015, "Over 1 million")}%.

Small brewers are far more numerous. Those producing up to 7,500 barrels made ${share(latest.year, "Up to 7,500")}% of the barrels, compared with ${share(2015, "Up to 7,500")}% in 2015.

The counts are of brewery permits that filed reports, so a company with several breweries can appear more than once, and these shares do not measure how concentrated the beer companies are. Some permits reported no production.

## How to read the next headline

When a story says one drink has overtaken another, check what it is counting. Sales in dollars, volume of liquid, standard drinks and pure alcohol give different rankings. Beer is far ahead of spirits by volume of liquid, because it is much weaker.

Then check what strength was assumed. Two careful estimates from the same program can disagree about which line is on top.

## Cautions about the data

The institute lists limits on its own estimates: unrecorded home production and illicit sales are left out, purchases across state lines and by visitors distort some state figures, and reporting practices vary. Figures before 1970 use the population aged 15 and older.

The ${NINE_MONTHS.year} brewery figures are preliminary. So far they include noticeably fewer filers than the same months of ${latest.year}, ${num(NINE_MONTHS.filers)} industry members in September against ${num(NINE_MONTHS.previousFilers)}, so the decline may shrink as late reports arrive. Many small brewers file quarterly, which is why the comparison uses whole quarters.

## How this was built

A script downloads the institute's report and data file and the bureau's beer statistics, and builds the figures from those files. They were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[NIAAA-124]: National Institute on Alcohol Abuse and Alcoholism — Surveillance Report #124, Apparent Per Capita Alcohol Consumption, 1977–2024 https://www.niaaa.nih.gov/sites/default/files/surveillance-report124-capita-consumption.pdf
[NIAAA-data]: National Institute on Alcohol Abuse and Alcoholism — Per capita consumption data file, 1970–2024 https://www.niaaa.nih.gov/sites/default/files/pcyr1970-2024_final.txt
[TTB-beer]: Alcohol and Tobacco Tax and Trade Bureau — Beer statistics https://www.ttb.gov/regulated-commodities/beverage-alcohol/beer/statistics
`.trim();

export const post: Post = {
  id: "l2-beer",
  slug: "did-spirits-pass-beer-depends-on-assumed-strength",
  title: "Did Spirits Pass Beer? It Depends on the Strength You Assume",
  excerpt: `The main federal series shows spirits ahead of beer since ${recentRun[0]}. An estimate that lets drink strength change shows beer still ahead in ${lastStrength.year}.`,
  content,
  category: "Food & Agriculture",
  themeId: "measurement-science",
  imageUrl: "/images/food-agriculture-did-spirits-pass-beer-depends-on-assumed-strength-hero.png",
  imageAlt: "Alcohol per person from beer and from spirits in the United States since 1977",
  publishedAt: "2026-12-23",
  visualization: "l2-beer",
  format: "data-story",
  tags: ["beer", "spirits", "alcohol", "measurement", "breweries"],
  keyPoints: [
    `${last.year}: spirits ${gal(last.spirits)} gallons of pure alcohol per person, beer ${gal(last.beer)}.`,
    `With year-by-year strengths, beer led spirits in every year from 1977 to ${lastStrength.year}.`,
    `U.S. brewers' taxable shipments changed ${change(first.shipped, latest.shipped)}% from ${first.year} to ${latest.year}.`,
    `Breweries over 1 million barrels made ${share(latest.year, "Over 1 million")}% of production in ${latest.year}.`,
  ],
};
