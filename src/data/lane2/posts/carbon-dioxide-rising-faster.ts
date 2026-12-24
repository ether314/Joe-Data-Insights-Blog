import type { Post } from "@/types/post";
import { ANNUAL, GLOBAL, GROWTH, MONTHLY, RETRIEVED } from "../co2.data";
import { claim, mdTable } from "./util";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const name = (m: { year: number; month: number }) => `${MONTHS[m.month - 1]} ${m.year}`;
const latest = MONTHLY[MONTHLY.length - 1];
const first = MONTHLY[0];
const YEAR = latest.year;
const thisYear = MONTHLY.filter((m) => m.year === YEAR);
const peak = thisYear.reduce((a, b) => (b.ppm > a.ppm ? b : a));
const trough = thisYear.reduce((a, b) => (b.ppm < a.ppm ? b : a));
const record = MONTHLY.reduce((a, b) => (b.ppm > a.ppm ? b : a));
const first430 = MONTHLY.find((m) => m.ppm >= 430)!;
const yearAgo = MONTHLY.find((m) => m.year === YEAR - 1 && m.month === latest.month)!;
const annual = (y: number) => ANNUAL.find((r) => r.year === y)!.ppm;
const lastAnnual = ANNUAL[ANNUAL.length - 1];
const lastGlobal = GLOBAL[GLOBAL.length - 1];
const DECADES = [1960, 1970, 1980, 1990, 2000, 2010, 2020];
const inDecade = (d: number) => GROWTH.filter((r) => r.year >= d && r.year < d + 10);
// Rounded the same way as the chart, so the table and the bars agree.
const rate = (d: number) => Math.round((100 * inDecade(d).reduce((s, r) => s + r.ppm, 0)) / inDecade(d).length) / 100;
const decadeName = (d: number) => (d === 2020 ? `2020–${GROWTH[GROWTH.length - 1].year}` : `${d}s`);
const times = rate(2020) / rate(1960);
const biggest = [...GROWTH].sort((a, b) => b.ppm - a.ppm).slice(0, 5);
const smallestRecent = Math.min(...GROWTH.filter((r) => r.year >= 2015).map((r) => r.ppm));

const decadeTable = mdTable(
  ["Years", "Average annual increase (ppm)", "Smallest year", "Largest year"],
  DECADES.map((d) => [decadeName(d), rate(d).toFixed(2), Math.min(...inDecade(d).map((r) => r.ppm)).toFixed(2), Math.max(...inDecade(d).map((r) => r.ppm)).toFixed(2)]),
);
const annualTable = mdTable(
  ["Year", "Annual average at Mauna Loa (ppm)", "Increase during the year (ppm)"],
  [1960, 1980, 2000, 2010, 2015, 2020, 2023, 2024, 2025].map((y) => [String(y), annual(y).toFixed(2), GROWTH.find((r) => r.year === y)!.ppm.toFixed(2)]),
);
const cycleTable = mdTable(
  ["Month", String(YEAR - 1), String(YEAR)],
  thisYear.map((m) => [MONTHS[m.month - 1], MONTHLY.find((p) => p.year === YEAR - 1 && p.month === m.month)!.ppm.toFixed(2), m.ppm.toFixed(2)]),
);
const recordTable = mdTable(
  ["Year", "Increase (ppm)"],
  biggest.map((r) => [String(r.year), r.ppm.toFixed(2)]),
);

claim(YEAR === 2026 && latest.month === 11, "series runs to November 2026");
claim(times > 2.7 && times < 3.05, "nearly three times the 1960s rate");
claim(record === peak && record.month === 5, "May 2026 is the highest month in the record");
claim(first430.year === 2025 && first430.month === 5, "first month above 430 ppm was May 2025");
claim(biggest[0].year === 2024 && biggest[1].year === 2023, "2024 and 2023 had the largest increases");
claim(thisYear.every((m) => m.ppm > MONTHLY.find((p) => p.year === YEAR - 1 && p.month === m.month)!.ppm), "every month above a year earlier");
claim(lastAnnual.year === 2025 && lastGlobal.year === 2025, "latest full year is 2025");
claim(ANNUAL.every((r, i) => !i || r.ppm > ANNUAL[i - 1].ppm), "annual average rose every year");

const spanTable = mdTable(
  ["Twenty years", "Rise in the annual average (ppm)"],
  [[1965, 1985], [1985, 2005], [2005, 2025]].map(([a, b]) => [`${a} to ${b}`, (annual(b) - annual(a)).toFixed(1)]),
);

claim(annual(2025) - annual(2005) > 1.5 * (annual(1985) - annual(1965)), "recent twenty years added far more");

const content = `
At Mauna Loa, Hawaii, carbon dioxide rose by an average of about ${rate(2020).toFixed(1)} parts per million a year from 2020 through ${lastAnnual.year}, nearly three times the ${rate(1960).toFixed(1)} of the 1960s. The level there reached ${peak.ppm.toFixed(2)} ppm in ${name(peak)}, the highest month in a record that starts in ${first.year}.

A part per million means one molecule in every million molecules of dry air. These are direct measurements, published by the National Oceanic and Atmospheric Administration.

## The level and the speed

${annualTable}

The increase is NOAA's annual growth rate: the change from the start of January to the end of December with the seasonal cycle removed, estimated from the months around each New Year. It is not the difference between two annual averages.

The annual average was ${annual(1960).toFixed(0)} ppm in 1960 and ${lastAnnual.ppm.toFixed(0)} in ${lastAnnual.year}. It has risen in every year of the annual table and in every year between them.

The speed has risen too, which is a separate point. A level can climb at a steady rate, and this one has not: each year now tends to add more than a year did a few decades ago.

## Decade by decade

${decadeTable}

The averages climbed in most decades. The one exception in this table is the ${decadeName(1990)}, a little below the ${decadeName(1980)}. The current period covers only ${inDecade(2020).length} years.

Single years vary widely around those averages, which is why decades are more useful than any one year.

## The biggest single years

${recordTable}

The two largest increases in the whole record came in ${biggest[1].year} and ${biggest[0].year}. The increase in ${lastAnnual.year} was smaller, at ${GROWTH[GROWTH.length - 1].ppm.toFixed(2)} ppm.

A smaller increase is still an increase. Even the mildest year since 2015 added ${smallestRecent.toFixed(2)} ppm, which is more than the average year of the 1960s or 1970s.

## Totals added over each span

${spanTable}

Another way to see the speed is to compare equal stretches of time. The annual average rose ${(annual(1985) - annual(1965)).toFixed(1)} ppm between 1965 and 1985, and ${(annual(2025) - annual(2005)).toFixed(1)} ppm between 2005 and 2025.

Both spans are twenty years long. The later one added more than the earlier one did, by a wide margin.

## Why the line zigzags

${cycleTable}

The level rises and falls within every year. In ${YEAR} it peaked in ${MONTHS[peak.month - 1]} and reached its low so far in ${MONTHS[trough.month - 1]}, at ${trough.ppm.toFixed(2)} ppm.

The cycle mainly reflects plants and soils in the Northern Hemisphere. Plants take up more carbon dioxide than is released during spring and summer. In fall and winter, respiration and decay release more than plants take up.

So a monthly figure should be compared with the same month in other years. Every month of ${YEAR} so far was higher than that month in ${YEAR - 1}, and ${name(latest)} was ${(latest.ppm - yearAgo.ppm).toFixed(2)} ppm above ${name(yearAgo)}.

## Crossing 430

The monthly figure first topped 430 ppm in ${name(first430)}. It dropped back with the season, then passed that mark again in ${YEAR}.

Round numbers have no special physical meaning. They are useful only as markers of how quickly the level moves.

The annual average is the steadier gauge. It was ${lastAnnual.ppm.toFixed(2)} ppm in ${lastAnnual.year}, and the seasonal peaks sit a few ppm above it.

## Mauna Loa and the whole globe

Mauna Loa is one place. It is high, remote and far from most sources, which makes it a good sample of well-mixed air, but NOAA also publishes a global average from a network of marine sites.

That global average was ${lastGlobal.ppm.toFixed(2)} ppm in ${lastGlobal.year}, compared with ${annual(lastGlobal.year).toFixed(2)} at Mauna Loa. The two differ a little and move together.

## What this measures, and what it does not

This is the amount of carbon dioxide that stays in the air. It is not the same as emissions: the oceans and land absorb a large share of what people release, and that share varies from year to year.

A year with a smaller rise is therefore not proof that emissions fell, and a large one is not proof that they jumped. Weather and fire affect how much the land takes up.

It also covers carbon dioxide only. Methane, nitrous oxide and other gases that trap heat are measured separately.

## Cautions about the data

The most recent values are preliminary and can change as reference gases are recalibrated and data are checked. NOAA says such changes are usually minor.

After an eruption of the Mauna Loa volcano, measurements from December 2022 to early July 2023 were made at a site on nearby Maunakea.

Readings from 1958 to April 1974 come from the Scripps Institution of Oceanography, where Charles David Keeling began the series. Missing months have been filled in by interpolation.

## How to read a carbon dioxide headline

First, ask whether the number is a single day, a month or a full year. Daily and monthly records arrive most springs because of the season, on top of the long rise.

Second, ask whether it is a level or a rate. "Record high concentration" describes the level, while "record increase" describes how much one year added.

Third, check the place. Mauna Loa and the global average are both valid and are not the same number.

## How this was built

A script downloads NOAA's monthly, annual and growth-rate files and checks that no months or years are missing. The data was retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Mauna Loa data: Dr. Xin Lan, NOAA/GML (gml.noaa.gov/ccgg/trends/) and Dr. Ralph Keeling, Scripps Institution of Oceanography (scrippsco2.ucsd.edu/).

Global data: Lan, X., Tans, P. and K.W. Thoning, Trends in globally-averaged CO2 determined from NOAA Global Monitoring Laboratory measurements, version of December 16, 2026, https://doi.org/10.15138/9N0H-ZH07

Sources:
[NOAA-Trends]: NOAA Global Monitoring Laboratory — Trends in atmospheric carbon dioxide https://gml.noaa.gov/ccgg/trends/
[NOAA-Monthly]: NOAA GML — Mauna Loa monthly mean data https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv
[NOAA-Annual]: NOAA GML — Mauna Loa annual mean data https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_mlo.csv
[NOAA-Growth]: NOAA GML — Mauna Loa annual growth rate https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_gr_mlo.csv
[NOAA-Global]: NOAA GML — Global annual mean data https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_gl.csv
`.trim();

export const post: Post = {
  id: "l2-co2",
  slug: "carbon-dioxide-rising-nearly-three-times-as-fast-as-1960s",
  title: "Carbon Dioxide Is Rising Nearly Three Times as Fast as in the 1960s",
  excerpt: `About ${rate(2020).toFixed(1)} ppm a year in 2020–${lastAnnual.year} against ${rate(1960).toFixed(1)} in the 1960s. Mauna Loa's monthly reading peaked at ${peak.ppm.toFixed(0)} ppm in ${name(peak)}.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-carbon-dioxide-rising-nearly-three-times-as-fast-as-1960s-hero.png",
  imageAlt: "Monthly carbon dioxide at Mauna Loa since 1958",
  publishedAt: "2026-12-24",
  visualization: "l2-co2",
  format: "data-story",
  tags: ["carbon dioxide", "climate", "atmosphere", "NOAA", "Mauna Loa"],
  keyPoints: [
    `Average annual rise: ${rate(1960).toFixed(2)} ppm in the 1960s, ${rate(2020).toFixed(2)} ppm in ${decadeName(2020)}.`,
    `${name(peak)}: ${peak.ppm.toFixed(2)} ppm, the highest month on record.`,
    `The largest annual increases were in ${biggest[0].year} and ${biggest[1].year}.`,
    `Global average in ${lastGlobal.year}: ${lastGlobal.ppm.toFixed(2)} ppm.`,
  ],
};
