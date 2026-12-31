import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { MONTHS, RETRIEVED } from "../mauna-loa-co2.data.ts";
import { MONTH_NAMES, monthName, passedPeak, yearCycles } from "../mauna-loa-co2.stats.ts";

const first = MONTHS[0];
const latest = MONTHS[MONTHS.length - 1];
const cycles = yearCycles(MONTHS);
const firstFull = cycles[0].year;
const lastFull = cycles[cycles.length - 1];
const cycle = (year: number) => cycles.find((c) => c.year === year)!;
const passed = (year: number) => passedPeak(cycles, year, cycle(year).low[2])!;
const gap = (year: number) => year - passed(year).year;
const before = passed(lastFull.year);

const peakIn = (month: number) => cycles.filter((c) => c.peak[1] === month).length;
const lowIn = (month: number) => cycles.filter((c) => c.low[1] === month).length;
const decadeSwing = (from: number, to: number) => {
  const list = cycles.filter((c) => c.year >= from && c.year <= to);
  return list.reduce((sum, c) => sum + c.swing, 0) / list.length;
};
const DECADES: [string, number, number][] = [
  ["1960s", 1960, 1969],
  ["1970s", 1970, 1979],
  ["1980s", 1980, 1989],
  ["1990s", 1990, 1999],
  ["2000s", 2000, 2009],
  ["2010s", 2010, 2019],
  [`2020 to ${lastFull.year}`, 2020, lastFull.year],
];
const SAMPLE = [1967, 1975, 1985, 1995, 2005, 2015, 2025];
const year = latest[0];
const lowSoFar = MONTHS.filter((m) => m[0] === year).reduce((a, b) => (b[2] < a[2] ? b : a));
const passedSoFar = passedPeak(cycles, year, lowSoFar[2])!;

claim(lastFull.year === 2025 && before.year === 2023, "the 2025 low topped the 2023 peak");
claim(gap(1967) === 8, "in 1967 the peak left behind was eight years old");
claim(cycles.filter((c) => c.year >= 2000).every((c) => gap(c.year) >= 2 && gap(c.year) <= 4), "two to four years since 2000");
claim(cycles.filter((c) => c.year >= 1967).every((c) => passedPeak(cycles, c.year, c.low[2])), "every low since 1967 topped an earlier peak");
claim(cycles.every((c) => c.peak[1] >= 4 && c.peak[1] <= 6), "the peak always falls in April to June");
claim(cycles.every((c) => c.low[1] === 9 || c.low[1] === 10), "the low always falls in September or October");
claim(decadeSwing(2010, 2019) - decadeSwing(1960, 1969) > 0.5 && decadeSwing(2020, lastFull.year) > decadeSwing(1960, 1969), "the swing is wider than in the 1960s");
claim(passedSoFar.year === 2023 && lowSoFar[1] === 9 && latest[1] === 11, "the 2026 low so far");

const gapRows = SAMPLE.map((y) => {
  const { low } = cycle(y);
  const old = passed(y);
  return `| ${y} | ${MONTH_NAMES[low[1] - 1]}, ${low[2].toFixed(2)} | ${old.year}, ${old.peak[2].toFixed(2)} | ${gap(y)} |`;
}).join("\n");
const swingRows = DECADES.map(([label, from, to]) => `| ${label} | ${decadeSwing(from, to).toFixed(1)} |`).join("\n");

const content = `
Carbon dioxide at Mauna Loa, Hawaii, falls every year from late spring to early autumn. The fall is real, but it does not hold. In ${lastFull.year} the **lowest month, ${lastFull.low[2].toFixed(2)} ppm in ${monthName(lastFull.low)}, was still higher than the highest month of ${before.year}**, which was ${before.peak[2].toFixed(2)} ppm.

The spiral above shows both motions at once. Each turn is one year, with January at the top and the months running clockwise. The farther a point is from the center, the more carbon dioxide was in the air. The center stands for 280 parts per million (ppm), not zero, so that the turns can be told apart. Press play to watch it grow from ${monthName(first)} to ${monthName(latest)}.

## The yearly breath

In each of the ${cycles.length} full years from ${firstFull} to ${lastFull.year}, the highest month was April, May or June, and May took it ${peakIn(5)} times. The lowest was always September (${lowIn(9)} years) or October (${lowIn(10)} years).

The cycle mainly reflects plants and soils in the Northern Hemisphere. In spring and summer, growing plants take up more carbon dioxide than is released. In autumn and winter, respiration and decay release more than plants take up. Switch the chart to "Seasonal cycle" to see that shape on its own.

## When the low catches an old peak

Think of the highest month of a year as a mark on the wall. This table asks how long it took until even the bottom of the yearly dip stayed above that mark.

| Year | Lowest month (ppm) | Latest year whose peak it topped (ppm) | Years between |
| ---: | --- | --- | ---: |
${gapRows}

In 1967 the mark left behind was ${gap(1967)} years old. In every year from 2000 through ${lastFull.year} it was two to four years old, and in ${lastFull.year} it was ${gap(lastFull.year)}. The highlighted ring on the spiral is that mark: the whole loop for the year lies outside it.

The pattern has not finished for ${year}. Its lowest reading so far, ${lowSoFar[2].toFixed(2)} ppm in ${monthName(lowSoFar)}, topped the peak of ${passedSoFar.year} but not that of ${passedSoFar.year + 1}.

## The breath has grown deeper

The size of the seasonal swing has changed too. Here it is measured as the gap between the months farthest above and farthest below NOAA's trend line, the value with the season removed, averaged over the years in each row.

| Years | Average seasonal swing (ppm) |
| --- | ---: |
${swingRows}

The swing is wider now than in the 1960s, though it has not grown in every decade. These figures show the change at one station. They do not say what caused it.

How fast the whole spiral is moving outward is a separate question, covered in [how the yearly rise has changed since the 1960s](/blog/carbon-dioxide-rising-nearly-three-times-as-fast-as-1960s).

## Read it with care

Mauna Loa is one place, high and remote, and not an average of the globe. The seasonal swing differs from one latitude to another, so do not read this one as the planet's.

Readings from ${monthName(first)} to April 1974 come from the Scripps Institution of Oceanography, where Charles David Keeling began the series. Missing months are filled in by interpolation. After the Mauna Loa volcano erupted, readings from December 2022 to early July 2023 were taken at a site on nearby Maunakea. NOAA can revise recent values.

We used NOAA's monthly means and its trend values as published, retrieved on ${MONTH_NAMES[Number(RETRIEVED.slice(5, 7)) - 1]} ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}. The yearly comparisons use full calendar years only, so ${first[0]} and ${year} are left out of the tables.

Mauna Loa data: Dr. Xin Lan, NOAA/GML (gml.noaa.gov/ccgg/trends/) and Dr. Ralph Keeling, Scripps Institution of Oceanography (scrippsco2.ucsd.edu/).

Sources:

[NOAA-Trends]: NOAA Global Monitoring Laboratory, Trends in atmospheric carbon dioxide https://gml.noaa.gov/ccgg/trends/
[NOAA-Monthly]: NOAA GML, Mauna Loa monthly mean data https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv
`;

export const post: Post = {
  id: "mauna-loa-co2-spiral",
  slug: "mauna-loa-co2-spiral",
  title: "CO2 Dips Every Summer. 2025's Low Still Topped the 2023 Peak",
  excerpt: `Every month of Mauna Loa carbon dioxide since ${first[0]} on one climbing spiral. The yearly dip is real, but in ${lastFull.year} it did not even get back down to the ${before.year} peak.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-mauna-loa-co2-spiral-hero.jpg",
  imageAlt: "Illustration: a glowing red and teal loop on black, with 424.37, the parts per million of carbon dioxide in the lowest month of 2025",
  publishedAt: "2026-12-24T13:00:00Z",
  visualization: "story-mauna-loa-co2",
  format: "data-story",
  tags: ["carbon dioxide", "Mauna Loa", "NOAA", "seasonal cycle", "climate"],
  keyPoints: [
    `The lowest month of ${lastFull.year} (${lastFull.low[2].toFixed(2)} ppm) was higher than the highest month of ${before.year}.`,
    `In every full year from ${firstFull} to ${lastFull.year}, the peak fell in April to June and the low in September or October.`,
    `The seasonal swing averaged ${decadeSwing(1960, 1969).toFixed(1)} ppm in the 1960s and ${decadeSwing(2010, 2019).toFixed(1)} ppm in the 2010s.`,
  ],
};
