import type { Post } from "@/types/post";
import { RETRIEVED, YEARS } from "../sea-ice.data";
import { claim, mdTable, monthDay, num } from "./util";

const at = (year: number) => YEARS.find((y) => y.year === year)!;
const first = YEARS[0];
const last = YEARS.at(-1)!;
const prev = YEARS.at(-2)!;
const byMin = [...YEARS].sort((a, b) => a.min - b.min);
const byMax = [...YEARS].sort((a, b) => a.max - b.max);
const span = (from: number, to: number) => YEARS.filter((y) => y.year >= from && y.year <= to);
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const m = (v: number) => v.toFixed(2);
const day = (year: number, d: string) => monthDay(`${year}-${d}`);
const DECADES = [[1979, 1988], [1989, 1998], [1999, 2008], [2009, 2018], [2019, 2026]] as const;
const early = DECADES[0];
const late = DECADES.at(-1)!;
const avg = (d: (typeof DECADES)[number], key: "min" | "max") => mean(span(d[0], d[1]).map((y) => y[key]));
const fall = (key: "min" | "max") => Math.round(100 * (1 - avg(late, key) / avg(early, key)));
const lowestEarlyMin = Math.min(...span(1979, 2006).map((y) => y.min));
const highestLateMin = Math.max(...span(2007, last.year).map((y) => y.min));

const decadeTable = mdTable(
  ["Years", "Average winter maximum", "Average September minimum"],
  DECADES.map((d) => [`${d[0]}–${d[1]}`, m(avg(d, "max")), m(avg(d, "min"))]),
);
const lowMaxTable = mdTable(
  ["Year", "Winter maximum", "Date of peak"],
  byMax.slice(0, 5).map((y) => [String(y.year), m(y.max), day(y.year, y.maxDay)]),
);
const lowMinTable = mdTable(
  ["Year", "September minimum", "Date of low"],
  byMin.slice(0, 5).map((y) => [String(y.year), m(y.min), day(y.year, y.minDay)]),
);
const recentTable = mdTable(
  ["Year", "Winter maximum", "September minimum", "Seasonal loss"],
  [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((year) => [String(year), m(at(year).max), m(at(year).min), m(at(year).max - at(year).min)]),
);

claim(first.year === 1979 && last.year === 2026, "series runs 1979 to 2026");
claim(byMax[0].year === 2026 && byMax[1].year === 2025, "the two lowest maxima are the latest two years");
claim(byMin[0].year === 2012, "2012 holds the minimum record");
claim(highestLateMin < lowestEarlyMin, "every minimum from 2007 is below every earlier one");
claim(DECADES.every((d, i) => i === 0 || (avg(d, "min") < avg(DECADES[i - 1], "min") && avg(d, "max") < avg(DECADES[i - 1], "max"))), "both fell in every period");
claim(fall("min") > fall("max"), "the September fall is larger");

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthly = (from: number, to: number, i: number) => mean(span(from, to).flatMap((y) => (y.months[i] === null ? [] : [y.months[i]!])));
const seasons = MONTHS.map((name, i) => ({ name, then: monthly(1979, 1988, i), now: monthly(2016, 2025, i) }));
const monthTable = mdTable(
  ["Month", "1979–1988", "2016–2025", "Difference"],
  seasons.map((s) => [s.name, m(s.then), m(s.now), m(s.then - s.now)]),
);
const biggest = seasons.reduce((a, b) => (b.then - b.now > a.then - a.now ? b : a));
claim(seasons.every((s) => s.now < s.then), "every month has less ice");
claim(["September", "October"].includes(biggest.name), "the largest loss is in early autumn");
claim(Math.abs(last.max - prev.max) < 0.04, "the two lowest peaks are within the tie margin");
claim(YEARS.filter((y) => y.min < last.min - 0.04).length === 9, "tied for tenth lowest September");

const content = `
Arctic sea ice reaches its greatest extent late each winter. In ${last.year} that peak was ${m(last.max)} million square kilometers, on ${day(last.year, last.maxDay)}. That is just below the ${m(prev.max)} million of ${prev.year}, a gap so small that the National Snow and Ice Data Center counts the two years as tied for the lowest winter peak in a record that starts with ${first.year}.

The September low, which gets more attention, was ${m(last.min)} million square kilometers in ${last.year}. The center ranks that as tied with 2008, 2010 and 2025 for tenth lowest, well above the record low of ${m(byMin[0].min)} million set in ${byMin[0].year}.

## What extent means

Extent is the area of ocean where satellites detect at least 15% ice cover. It is not the area of solid ice, because gaps inside that region still count, and it says nothing about thickness.

One million square kilometers is about 386,000 square miles. The figures here come from the daily Sea Ice Index of the National Snow and Ice Data Center. The maximum and minimum are five-day averages, which smooth out short swings from wind and storms.

## The winter peak

${lowMaxTable}

The two most recent winter peaks are tied, in the center's ranking, as the lowest. A low peak means less ocean froze over during the cold season. It does not by itself settle how low the ice will fall the following September, because summer weather matters a great deal.

## The September low

${lowMinTable}

Every September minimum from 2007 onward has been lower than every one before 2007. The lowest before then was ${m(lowestEarlyMin)} million, and the highest since has been ${m(highestLateMin)} million.

The record has not been broken since ${byMin[0].year}. A flat stretch in the low values is not a recovery: the ice has stayed far below where it was in the early decades.

## Five periods

${decadeTable}

All figures are in millions of square kilometers. Both measures fell in every period. Comparing ${early[0]}–${early[1]} with ${late[0]}–${late[1]}, the average September minimum fell ${fall("min")}% and the average winter maximum ${fall("max")}%. The last period is eight years, not ten.

The summer change is much larger in proportion. Thin ice that forms over one winter melts more readily than the older, thicker ice it has replaced.

## The last eight years

${recentTable}

The last column is the difference between the winter peak and the following September low: the net loss of extent over that year's melt season.

Single years move in both directions. Weather can spread ice out or pile it up, and a cold, cloudy summer can preserve more of it. That is why the period averages are a better guide than any one year.

## Every month has less ice

${monthTable}

These are averages of daily extent values, in millions of square kilometers, for two ten-year periods. They can differ from the center's own monthly figures. A gap in the satellite record means the earlier December average covers nine years, and January 1988 is a partial month. All twelve months have lost ice. The largest difference is in ${biggest.name}, at ${m(biggest.then - biggest.now)} million square kilometers.

So the change is not confined to the late-summer low that makes headlines. It runs through the whole year, including the months of darkness when the ocean is freezing again.

## Why scientists watch it

Bright ice reflects most sunlight, while dark open water absorbs it. Less ice therefore means more heat taken up by the ocean, which in turn can delay freezing. The Intergovernmental Panel on Climate Change has concluded that human influence is very likely the main driver of the decrease in Arctic sea ice area between 1979–1988 and 2010–2019.

Sea ice already floats, so its melting adds very little to sea level directly. Its effects are felt more through heat, weather, wildlife, shipping and coastal communities that rely on stable ice.

## Cautions about the record

The series is built from a sequence of satellite instruments. Sensors are calibrated against one another, but a change of instrument can introduce small differences, and the newest values may be revised. Before mid-1987 there is a reading only every other day.

Differences this small do not affect the long decline. The center treats values within 40,000 square kilometers (0.04 million) as tied, which covers the two lowest winter peaks. Values here are computed from the current daily file and can differ from announced figures by about 0.01 million.

## What to watch next

The next winter peak is expected in late February or March ${last.year + 1}. Another peak at or below this level would extend the pattern in the table above, while a higher value would not by itself reverse a decline measured over decades.

The center reduced or suspended some of its sea ice services in 2025 after funding was not renewed. Monthly analysis posts restarted in September 2026, but mid-month posts and some tools remain suspended. Anyone relying on daily updates should check the current status with the source.

## How this was built

A script reads the center's daily file, computes the five-day maximum and minimum for each year and averages the years into periods. Every extent figure and chart is computed from that file, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}. The record covers ${num(YEARS.length)} full years of minimums.

Sources:
[NSIDC-Index]: National Snow and Ice Data Center — Sea Ice Index, daily extent https://nsidc.org/data/g02135
[NSIDC-News]: National Snow and Ice Data Center — sea ice analysis https://nsidc.org/sea-ice-today
[IPCC-AR6]: Intergovernmental Panel on Climate Change — Sixth Assessment Report, The Physical Science Basis https://www.ipcc.ch/report/ar6/wg1/
`.trim();

export const post: Post = {
  id: "l2-arctic-sea-ice",
  slug: "arctic-winter-sea-ice-ties-record-low",
  title: `Arctic Winter Sea Ice Tied Its Record Low in ${last.year}`,
  excerpt: `The ${last.year} winter peak matched ${prev.year} as the lowest in a satellite record that begins with ${first.year}.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-arctic-winter-sea-ice-ties-record-low-hero.png",
  imageAlt: "Arctic winter sea ice peak declining from 1979 to 2026",
  publishedAt: "2026-12-23",
  visualization: "l2-sea-ice",
  format: "data-story",
  tags: ["Arctic", "sea ice", "climate", "satellites", "oceans"],
  keyPoints: [
    `${last.year} winter peak: ${m(last.max)} million square kilometers, tied with ${prev.year} for the lowest.`,
    `September low: ${m(last.min)} million, against a record ${m(byMin[0].min)} million in ${byMin[0].year}.`,
    `Every September low since 2007 is below every earlier one.`,
    `Extent measures coverage, not thickness.`,
  ],
};
