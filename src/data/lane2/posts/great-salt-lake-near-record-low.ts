import type { Post } from "@/types/post";
import { ANNUAL, MONTHLY, NOW, PLAN, RETRIEVED, SEASONS } from "../salt-lake.data";
import { claim, mdTable, monthDay, num } from "./util";

// Elevations keep one decimal; num() would round them to whole feet.
const feet = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const gap = (a: number, b: number) => (Math.round((a - b) * 10) / 10).toFixed(1);
const day = (iso: string) => `${monthDay(iso)}, ${iso.slice(0, 4)}`;
const year = (y: number) => ANNUAL.find((r) => r.year === y)!;
const season = SEASONS[SEASONS.length - 1];
const YEAR = season.year;
const bigFalls = SEASONS.filter((s) => s.fall >= season.fall && s.year !== YEAR);
const rise = SEASONS.find((s) => s.year === 2023)!;
const deficit = gap(PLAN.healthyLow, NOW.south);
const share = (v: number) => Math.round((100 * v) / PLAN.totalDepletion);
const thousands = (v: number) => num(Math.round(v / 1000) * 1000);

const planMonth = MONTHLY.find((m) => m.month === "2024-01")!.south!;
const yearTable = mdTable(
  ["Year", "Highest reading (ft)", "Lowest reading (ft)"],
  [1873, 1963, 1987, 2011, 2019, 2022, 2024, 2025, YEAR].map((y) => [String(y), feet(year(y).high), feet(year(y).low)]),
);
const seasonTable = mdTable(
  ["Year", "Rise to spring peak (ft)", "Fall to autumn low (ft)"],
  SEASONS.filter((s) => s.year >= 2016).map((s) => [String(s.year), s.rise.toFixed(1), s.fall.toFixed(1)]),
);
const before = SEASONS.find((s) => s.year === 2022)!;
const compareTable = mdTable(
  ["Measure", "2022", String(YEAR)],
  [
    ["Spring peak (ft)", feet(before.peak), feet(season.peak)],
    ["Autumn low (ft)", feet(before.low), feet(season.low)],
    ["Rise to the peak (ft)", before.rise.toFixed(1), season.rise.toFixed(1)],
    ["Fall to the low (ft)", before.fall.toFixed(1), season.fall.toFixed(1)],
  ],
);
const slideTable = mdTable(
  ["Year", "Highest reading (ft)", "Lowest reading (ft)"],
  [2000, 2005, 2011, 2015, 2021, 2023, YEAR].map((y) => [String(y), feet(year(y).high), feet(year(y).low)]),
);
const useTable = mdTable(
  ["Use", "Acre-feet a year, 2017–2021", "Share"],
  ([["Agriculture", PLAN.agriculture], ["Cities and industry", PLAN.cities], ["Managed wetlands", PLAN.wetlands], ["Mineral extraction", PLAN.minerals], ["Reservoir evaporation", PLAN.reservoirs]] as const)
    .map(([name, v]) => [name, num(v), `${share(v)}%`]),
);

claim(year(2000).high > PLAN.healthyLow, "above the healthy minimum in 2000");
claim(season.peak > before.peak && season.low > before.low, "2026 started higher than 2022 and ended above it");
claim(YEAR === 2026 && NOW.low2026.date === "2026-10-10", "2026 low on October 10");
claim(NOW.low2026.feet - NOW.record.feet < 1 && NOW.record.date.startsWith("2022-11"), "within a foot of the 2022 record");
claim(NOW.near.min > NOW.low2026.feet && NOW.near.min - NOW.record.feet < 1.5, "the low was a brief dip near the record");
claim(NOW.asLow.length === 2 && NOW.asLow.includes(2022) && NOW.asLow.includes(2023), "only 2022-23 readings as low");
claim(NOW.first.startsWith("1847"), "record starts 1847");
claim([1872, 1873, 1986].every((y) => year(y).high === NOW.peak.feet), "record high in 1872, 1873 and 1986");
claim(planMonth > NOW.south, "lower now than in January 2024");
claim(bigFalls.length === 1 && bigFalls[0].year === 2018 && bigFalls[0].fall === season.fall, "tied with 2018 for the largest fall");
claim(SEASONS.every((s) => s.rise <= rise.rise), "2023 had the largest rise since 1991");
claim(NOW.south > NOW.low2026.feet && NOW.south < PLAN.healthyLow, "recovering but below the healthy range");
claim(NOW.north < NOW.south, "north arm lower");
claim(Math.abs([PLAN.agriculture, PLAN.cities, PLAN.wetlands, PLAN.minerals, PLAN.reservoirs].reduce((a, b) => a + b, 0) / PLAN.totalDepletion - 1) < 0.02, "uses add to the total");

const content = `
Great Salt Lake fell to ${feet(NOW.low2026.feet)} feet above sea level on ${day(NOW.low2026.date)}. That was the lowest daily reading of ${YEAR}, ${gap(NOW.low2026.feet, NOW.record.feet)} feet above the record low set in November ${NOW.record.date.slice(0, 4)}.

It was a brief dip. In the three days on either side, the gauge read ${feet(NOW.near.min)} to ${feet(NOW.near.max)} feet, ${gap(NOW.near.min, NOW.record.feet)} to ${gap(NOW.near.max, NOW.record.feet)} feet above the record.

The U.S. Geological Survey's record of the lake starts in ${NOW.first.slice(0, 4)}. Apart from ${YEAR}, the only years with a reading that low are 2022 and 2023.

By ${day(NOW.date)} the lake had recovered to ${feet(NOW.south)} feet. It is still ${deficit} feet below the bottom of the range the state considers healthy.

## The long record

${yearTable}

The highest reading is ${feet(NOW.peak.feet)} feet, recorded in 1872, in 1873 and again in June 1986. In between and since, the lake has swung widely.

The early record is thin. Older years have a handful of readings, and daily values begin only in late 1989, so earlier extremes may have been missed. The Geological Survey marks the 1872 and 1873 highs, and the 2022 record low, as estimated values.

## This year's fall was deep

${seasonTable}

The lake rises with spring runoff and falls through summer and autumn. In ${YEAR} it rose ${season.rise.toFixed(1)} feet from the previous autumn to its peak on ${monthDay(season.peakDate)}.

It then fell ${season.fall.toFixed(1)} feet. That ties 2018 for the largest spring-to-autumn drop since 1991.

These are measured between single daily readings, which can sit a few tenths of a foot from the days around them.

The lake also began low, at ${feet(SEASONS[SEASONS.length - 2].low)} feet in autumn ${YEAR - 1}. A modest ${season.rise.toFixed(1)}-foot rise and a deep ${season.fall.toFixed(1)}-foot fall then left it at ${feet(season.low)}.

## 2026 beside 2022

${compareTable}

The two low points are close, but the years began differently. The ${YEAR} spring peak was ${gap(season.peak, before.peak)} feet higher than the 2022 peak.

A slightly larger fall, ${season.fall.toFixed(1)} feet against ${before.fall.toFixed(1)}, used up only part of that head start. The autumn low ended ${gap(season.low, before.low)} feet above the 2022 record.

## The slide since 2000

${slideTable}

In 2000 the lake's highest reading was ${feet(year(2000).high)} feet, above the bottom of today's healthy range. The highest reading of ${YEAR} was ${gap(year(2000).high, year(YEAR).high)} feet lower.

The path was not straight. A very wet 2011 and a large 2023 runoff lifted the lake for a time, and both gains were later lost.

## A record-low snowpack

Utah's Division of Water Resources reported on March 19 that the state's snowpack was the lowest on record and had peaked three weeks early. It also said the winter was the warmest on record for the state.

By April 1, every major basin in Utah had record-low snowpack, according to the division's account of federal snow measurements. Some basins had almost completely melted out.

Snow matters because mountain runoff is the lake's main supply. The state says the Bear, Jordan and Weber rivers together provide nearly 70% of its water.

## October rain helped

In a November 12 update, the state reported that soil moisture broke records in October and November. It said the lake had risen about four inches since early October.

The gauge shows ${gap(NOW.south, NOW.low2026.feet)} feet of recovery from the October low to ${monthDay(NOW.date)}. Some of that is normal, since the lake usually rises again after its autumn low.

The state's water resources director cautioned that a single storm event does not end a drought, and that steady winter storms are needed to build the snowpack. How far the lake rises this spring will depend heavily on that snow.

## Where the water goes

${useTable}

These are depletions: water used up and not returned to the system. The figures come from the Great Salt Lake Commissioner's January 2024 strategic plan, which puts the total at about ${num(PLAN.totalDepletion)} acre-feet a year.

Agriculture is the largest share. Shares are of the plan's rounded ${num(PLAN.totalDepletion)} total. The table does not include water that evaporates from the lake itself, which is how a lake with no outlet loses water.

An acre-foot is the water that would cover one acre to a depth of one foot.

## How far from healthy

The plan gives a healthy range of ${num(PLAN.healthyLow)} to ${num(PLAN.healthyHigh)} feet, for both people and wildlife. It was drawn from a 2013 state management plan.

To reach the low end within 30 years, the 2024 plan estimated a need for ${thousands(PLAN.addLow)} to ${thousands(PLAN.addHigh)} added acre-feet a year. The lake is lower now than when the plan was written: it averaged about ${feet(planMonth)} feet in January 2024 and stood at ${feet(NOW.south)} on ${monthDay(NOW.date)}.

## Why a few feet matter

The plan links low water to higher salinity, less biological productivity and more dust from exposed lakebed. It describes sharp declines in brine flies and lower brine shrimp reproduction around the 2022 low.

It also notes lost boating access at state parks. The lake supports millions of migratory birds and a brine shrimp industry.

## Two arms, two levels

A rock causeway splits the lake. The north arm gets little direct inflow, so it is usually lower and much saltier.

On ${day(NOW.date)} the south arm stood at ${feet(NOW.south)} feet and the north arm at ${feet(NOW.north)}. This article uses the south arm unless it says otherwise.

## How to read a lake level

The number is the height of the water surface above an older sea-level reference (NGVD 1929), not the depth of the lake.

Compare the same season across years. A rise in December is normal and is not by itself a sign of recovery. Recent readings are provisional and can be revised.

## How this was built

A script downloads daily elevations for the Geological Survey's south and north arm gauges and reads the water-use figures from the state plan. Data retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[USGS-South]: U.S. Geological Survey — Great Salt Lake at Saltair Boat Harbor (10010000) https://waterdata.usgs.gov/monitoring-location/USGS-10010000/
[USGS-North]: U.S. Geological Survey — Great Salt Lake near Saline (10010100) https://waterdata.usgs.gov/monitoring-location/USGS-10010100/
[UT-Plan]: Great Salt Lake Commissioner — Strategic Plan, January 2024 https://greatsaltlake.utah.gov/wp-content/uploads/Great-Salt-Lake-Strategic-Plan.pdf
[UT-March]: Utah Division of Water Resources — Utah Water Conditions Update, March 2026 https://water.utah.gov/utah-water-conditions-update-march-2026/
[UT-April]: Utah Division of Water Resources — Drought Update, April 23, 2026 https://water.utah.gov/drought-update-04-23-26/
[UT-November]: Utah Division of Water Resources — Drought Update, November 12, 2026 https://water.utah.gov/drought-update-11-12-26/
[UT-Conditions]: Great Salt Lake — Current Conditions https://greatsaltlake.utah.gov/current-conditions/
`.trim();

export const post: Post = {
  id: "l2-salt-lake",
  slug: "great-salt-lake-fell-within-a-foot-of-record-low-in-2026",
  title: "Great Salt Lake Fell to Within a Foot of Its Record Low in 2026",
  excerpt: `The lake bottomed at ${feet(NOW.low2026.feet)} feet on ${monthDay(NOW.low2026.date)}, ${gap(NOW.low2026.feet, NOW.record.feet)} feet above its 2022 record, after Utah's poorest snowpack on record.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-great-salt-lake-fell-within-a-foot-of-record-low-in-2026-hero.png",
  imageAlt: "Great Salt Lake elevation each year from 1847 to 2026",
  publishedAt: "2026-12-24",
  visualization: "l2-salt-lake",
  format: "data-story",
  tags: ["Great Salt Lake", "water", "drought", "Utah", "snowpack"],
  keyPoints: [
    `${day(NOW.low2026.date)}: ${feet(NOW.low2026.feet)} feet, against a record low of ${feet(NOW.record.feet)}.`,
    `A ${season.fall.toFixed(1)}-foot fall from the spring peak, tied for the largest since 1991.`,
    `${deficit} feet below the healthy range on ${monthDay(NOW.date)}.`,
    `Agriculture accounted for ${share(PLAN.agriculture)}% of water depletions in 2017–2021.`,
  ],
};
