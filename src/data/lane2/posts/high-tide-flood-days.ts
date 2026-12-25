import type { Post } from "@/types/post";
import { ANNUAL, DECADE_LABELS, EXCLUDED, HEADLINE, STATIONS } from "../flood-days.data";
import { claim, mdTable, num } from "./util";

const place = (s: (typeof STATIONS)[number]) => {
  const name = s.name.replace(/, Pacific Ocean$/, "").replace(/, Hilo Bay, Kuhio Bay$/, "").replace(/ \(Bar Pilots Dock\)$/, "");
  return s.state.length === 2 ? `${name}, ${s.state}` : name;
};
const days = (v: number) => (v < 10 ? v.toFixed(1) : String(Math.round(v)));
const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;
const first = (s: (typeof STATIONS)[number]) => s.decades[0]!;
const last = (s: (typeof STATIONS)[number]) => s.decades.at(-1)!;

const { longStations, allStations, firstMean, lastMean, decadeMeans, stationsUp } = HEADLINE;
const top = STATIONS.slice(0, 10);
const bottom = [...STATIONS].reverse().slice(0, 6);
const lowest = Math.min(...EXCLUDED.map((s) => -s.offsetMeters));
const highest = Math.max(...EXCLUDED.map((s) => -s.offsetMeters));
const y = (year: number) => ANNUAL.find((a) => a.year === year)!;
const recent = ANNUAL.filter((a) => a.year >= 2016);
const busiest = recent.reduce((a, b) => (b.total > a.total ? b : a));
const quietest = recent.reduce((a, b) => (b.total < a.total ? b : a));
const flat = STATIONS.filter((s) => !(last(s) > first(s)));
const sharesRecent = {
  total: mean(recent.map((a) => a.total)),
  minor: mean(recent.map((a) => a.minor)),
  moderate: mean(recent.map((a) => a.moderate)),
  major: mean(recent.map((a) => a.major)),
};

const coast = (s: (typeof STATIONS)[number]) =>
  ["CA", "OR", "WA"].includes(s.state) ? "West Coast" : s.state === "TX" || (s.state === "FL" && s.lng < -81.5) ? "Gulf coast and Florida Keys" : "Atlantic coast";
const COASTS = ["Atlantic coast", "Gulf coast and Florida Keys", "West Coast"];
const coasts = COASTS.map((name) => {
  const list = STATIONS.filter((s) => coast(s) === name);
  return { name, gauges: list.length, first: mean(list.map(first)), last: mean(list.map(last)) };
});
const west = coasts.find((c) => c.name === "West Coast")!;

claim(coasts.reduce((s, c) => s + c.gauges, 0) === longStations, "every gauge has one coast");
claim(coasts.every((c) => c.last > c.first), "every coast rose");
claim(coasts.filter((c) => c !== west).every((c) => c.last - c.first > west.last - west.first), "the West Coast rose least in days");

claim(longStations === STATIONS.length && STATIONS.every((s) => s.decades[0] !== null && s.decades.at(-1) !== null), "every long-record station has both decades");
claim(lastMean / firstMean > 6 && lastMean / firstMean < 7, "about six times");
claim(stationsUp === longStations - 1 && flat.length === 1 && flat[0].name.startsWith("San Francisco") && last(flat[0]) === 0, "only San Francisco did not rise, at zero");
claim(EXCLUDED.length === 5 && lowest > 0.15 && highest < 0.3, "five gauges have thresholds about 0.2 m below the formula");
claim(EXCLUDED.every((s) => s.state === "HI" || s.state.length > 2), "the excluded gauges are Pacific islands");
claim(busiest.year === 2024 && quietest.year === 2025, "2024 busiest and 2025 quietest of the last ten");
claim(sharesRecent.minor > 10 * sharesRecent.moderate, "most flood days stay minor");

const decadeTable = mdTable(
  ["Decade", "Average flood days per station per year"],
  DECADE_LABELS.map((label, i) => [label, decadeMeans[i].toFixed(1)]),
);
const stationTable = (list: typeof STATIONS) =>
  mdTable(
    ["Tide gauge", DECADE_LABELS[0], DECADE_LABELS.at(-1)!],
    list.map((s) => [place(s), days(first(s)), days(last(s))]),
  );
const yearTable = mdTable(
  ["Year", "Average flood days", "Gauges counted"],
  [2016, 2019, 2020, 2023, 2024, 2025].map((yr) => [yr, y(yr).total.toFixed(1), y(yr).stations]),
);

const content = `
At ${longStations} U.S. tide gauges with long records, water topped NOAA's minor flood threshold on an average of ${firstMean.toFixed(1)} days a year from 1956 to 1965. From 2016 to 2025 the average was ${lastMean.toFixed(1)} days, about six times as many.

## What counts as a flood day

The counts come from the National Oceanic and Atmospheric Administration (NOAA). In its words, they "represent the number of days where observed water levels exceed the NOS minor flood threshold." NOS is NOAA's National Ocean Service.

A NOAA technical report describes how such thresholds are derived from the tide range at each place, meaning the gap between the average higher high tide and the average lower low tide. For most gauges the threshold is 1.04 times that range plus 0.50 meters, measured up from the average lower low water, which puts it a little more than half a meter above the average higher high tide. The report calls this minor level high tide flooding, "also known as ‘nuisance’, ‘sunny day’ and ‘recurrent tidal’ flooding."

So a flood day here does not mean a disaster. It means the sea reached a fixed height at the gauge. The same height is used for every year at that gauge, which is what makes the counts comparable over time.

## Which gauges

NOAA's file holds ${allStations} stations, but many have short or broken records, and adding new gauges would distort a trend. We started with stations that have at least eight years that are at least 90% complete in both 1956–1965 and 2016–2025, then set aside five whose thresholds are not comparable, described below. That leaves ${longStations}. An incomplete year is left out of every average.

## Decade by decade

${decadeTable}

The first four decades sit between one and two days. The rise becomes clear from the late 1990s and is steepest in the latest decade. Each station has equal weight, so a gauge in a small harbor counts as much as one in a large city.

## Where the days have piled up

These ten gauges had the most flood days a year in the latest decade.

${stationTable(top)}

## The five gauges we left out

NOAA notes that "Pacific Island flood thresholds were adjusted in 2023 to better match on-the-ground reports of flooding." At the five long-record Pacific island gauges, the threshold now sits ${lowest.toFixed(2)} to ${highest.toFixed(2)} meters below what the standard formula gives, based on NOAA's own station data.

${mdTable(
  ["Pacific island gauge", DECADE_LABELS[0], DECADE_LABELS.at(-1)!],
  EXCLUDED.map((s) => [place(s), days(first(s)), days(last(s))]),
)}

Against their lower lines these gauges show large increases, and their water has been reaching that level far more often. But ranking them beside gauges measured against a higher line would mostly compare the lines. So they appear here and nowhere else: not in the average, the ranking or the charts.

## Coast by coast

${mdTable(
  ["Coast", "Gauges", DECADE_LABELS[0], DECADE_LABELS.at(-1)!],
  coasts.map((c) => [c.name, c.gauges, c.first.toFixed(1), c.last.toFixed(1)]),
)}

All three groups rose. The West Coast gained the fewest days. These are simple averages of the gauges in each group, and a few groups are small, so one station can move its row a good deal. Florida's gauges are split between the Atlantic group and the Gulf group by which side of the peninsula they sit on.

## Where little has changed

${stationTable(bottom)}

${stationsUp} of the ${longStations} gauges had more flood days in the latest decade than in the first. The exception is San Francisco, which recorded none in either. A gauge's count depends on how high its threshold sits relative to its tides, so a low number does not mean a coast is safe from flooding.

## Why the water reaches the line more often

A threshold that does not move is crossed more often when the sea beneath the tides is higher, relative to the land. NOAA's annual outlook says that, along with El Niño conditions, "increases in high tide flooding are driven by ongoing regional factors like land subsidence, and global factors like global long-term sea level rise." Of the Northeast it says that "the persistent regional increase in high tide flooding is largely driven by sea level rise."

This file cannot divide a gauge's increase among those causes. Sinking land matters a great deal in some places, and NOAA names it for the western Gulf coast. Storms and weather patterns add to the count in particular years.

**Correction, December 24, 2026:** an earlier version quoted a sentence NOAA wrote about the Pacific Islands, whose gauges are not in this article's average. The quote above is NOAA's national one.

## Single years swing widely

${yearTable}

Among the last ten full years, ${busiest.year} averaged ${busiest.total.toFixed(1)} days, the most, and ${quietest.year}, the latest, averaged ${quietest.total.toFixed(1)}, the fewest. A quiet year is not evidence that the trend has turned, and a busy one is not a new normal by itself. Decade averages are the fairer comparison.

## Mostly shallow, not severe

NOAA also counts how many of those days reached the higher moderate and major thresholds. From 2016 to 2025, an average gauge had ${sharesRecent.total.toFixed(1)} flood days a year. Of those, ${sharesRecent.minor.toFixed(1)} stayed at the minor level, ${sharesRecent.moderate.toFixed(1)} reached moderate but not major and ${sharesRecent.major.toFixed(2)} reached major.

Minor flooding is easy to overlook, and these data count the days without saying anything about the disruption or damage they caused.

## What the counts leave out

They are measurements at gauges, not of streets. A neighborhood a few miles away can be higher, lower or protected. Waves can raise water above what a gauge records. Rain flooding is not counted. The ${longStations} gauges are those with long, comparable records, and they are not an even sample of the coastline.

Counts for 2026 are excluded from every comparison because the year was not complete.

## How to use a flood-day figure

Check three things. Is it one gauge or an average of several? Is it one year or many? And which threshold is it measured against? Weather services set their own local flood levels, which differ from the level used here, so two accurate counts for the same town can disagree.

## How this was built

A script downloads NOAA's annual high tide flood counts for every station and station names from NOAA's tides service. It selects the long-record gauges and computes the averages. The article's figures and charts are generated from that file, retrieved on December 23, 2026.

Sources:
[NOAA-HTF]: NOAA Center for Operational Oceanographic Products and Services — Derived Product API, annual flood counts https://api.tidesandcurrents.noaa.gov/dpapi/prod/
[NOAA-Outlook]: NOAA — Annual High Tide Flooding Outlook https://tidesandcurrents.noaa.gov/high-tide-flooding/annual-outlook.html
[NOAA-TR86]: NOAA Technical Report NOS CO-OPS 086 — Patterns and Projections of High Tide Flooding https://tidesandcurrents.noaa.gov/publications/techrpt86_PaP_of_HTFlooding.pdf
`.trim();

export const post: Post = {
  id: "l2-high-tide-flood-days",
  slug: "high-tide-flood-days-us-tide-gauges",
  title: "High Tide Flooding at U.S. Gauges Is About Six Times as Common",
  excerpt: `At ${longStations} long-record U.S. tide gauges, days above the minor flood line averaged ${firstMean.toFixed(1)} a year in 1956–1965 and ${lastMean.toFixed(1)} in 2016–2025.`,
  content,
  category: "Global Systems",
  themeId: "adaptation-economics",
  imageUrl: "/images/global-systems-high-tide-flood-days-us-tide-gauges-hero.png",
  imageAlt: "Average yearly high tide flood days at long-record U.S. tide gauges rising since the 1950s",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-24",
  visualization: "l2-flood-days",
  format: "data-story",
  tags: ["flooding", "sea level", "NOAA", "coasts", "tide gauges"],
  keyPoints: [
    `Flood days at ${longStations} long-record gauges rose from ${num(Number(firstMean.toFixed(1)))} to ${num(Number(lastMean.toFixed(1)))} a year on average.`,
    `${stationsUp} of ${longStations} gauges had more flood days in 2016–2025 than in 1956–1965.`,
    "Most flood days are minor, not severe.",
    "Five Pacific island gauges are reported separately because their thresholds were lowered.",
  ],
};
