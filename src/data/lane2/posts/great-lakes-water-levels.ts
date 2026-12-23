import type { Post } from "@/types/post";
import { LAKES, RETRIEVED } from "../lake-levels.data";
import { FEET, fullYears, highest, lake, latest, lowest, mean, monthStats, MONTHS, monthsAt, readings, season } from "../lake-stats";
import { claim, mdTable, num } from "./util";

const mh = lake("miHuron");
const low = lowest(mh);
const high = highest(mh);
const recent = readings(mh).filter((r) => r.year >= low.year);
const peak = recent.reduce((a, b) => (b.level > a.level ? b : a));
const now = latest(mh);
const nowStats = monthStats(mh, now.month);
const when = (r: { year: number; month: number }) => `${MONTHS[r.month]} ${r.year}`;
const ft = (m: number) => (m * FEET).toFixed(1);
const inches = (m: number) => Math.round(m * FEET * 12);
const meters = (m: number) => m.toFixed(2);
const rise = peak.level - low.level;
const monthsBetween = (peak.year - low.year) * 12 + (peak.month - low.month);
const lastFull = fullYears(mh).at(-1)!.year;

const decades = [1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map((d) => {
  const v = readings(mh).filter((r) => Math.floor(r.year / 10) * 10 === d).map((r) => r.level);
  return { d, low: Math.min(...v), high: Math.max(...v) };
});
const decadeTable = mdTable(
  ["Decade", "Lowest month (m)", "Highest month (m)", "Swing (feet)"],
  decades.map((x) => [x.d === 2020 ? `2020–${String(now.year).slice(2)}` : `${x.d}s`, meters(x.low), meters(x.high), ft(x.high - x.low)]),
);
const recordTable = mdTable(
  ["Lake", "Record low month", "Record high month", "Range (feet)"],
  LAKES.map((l) => [l.name, monthsAt(l, lowest(l).level), monthsAt(l, highest(l).level), ft(highest(l).level - lowest(l).level)]),
);
const seasons = LAKES.map((l) => {
  const s = season(l);
  const top = s.indexOf(Math.max(...s));
  const bottom = s.indexOf(Math.min(...s));
  return { name: l.name, top, bottom, size: s[top] - s[bottom] };
});
const seasonTable = mdTable(
  ["Lake", "Highest month on average", "Lowest month on average", "Typical seasonal swing (inches)"],
  seasons.map((s) => [s.name, MONTHS[s.top], MONTHS[s.bottom], String(inches(s.size))]),
);
const biggestSeason = seasons.reduce((a, b) => (b.size > a.size ? b : a));
const latestRows = LAKES.map((l) => {
  const n = latest(l);
  const s = monthStats(l, n.month);
  return { name: l.name, diff: n.level - s.mean };
});
const latestTable = mdTable(
  ["Lake", `${MONTHS[now.month]} ${now.year} against the average ${MONTHS[now.month]}`],
  latestRows.map((r) => [r.name, `${Math.abs(inches(r.diff))} inches ${r.diff >= 0 ? "above" : "below"}`]),
);

claim(low.year === 2013 && low.month === 0, "Michigan-Huron's record low month is January 2013");
claim(peak.year === 2020, "its following peak came in 2020");
claim(high.year === 1986 && high.level - peak.level > 0 && high.level - peak.level < 0.1, "the 2020 peak fell just short of the 1986 record");
claim(rise * FEET > 6 && rise * FEET < 6.4, "the rise was about six feet");
claim(monthsBetween > 84 && monthsBetween < 96, "the rise took between seven and eight years");
claim(LAKES.every((l) => latest(l).year === now.year && latest(l).month === now.month), "all lakes end in the same month");
claim(LAKES.filter((l) => highest(l).year === 2019).length === 3, "three record highs date from 2019");
claim(LAKES.filter((l) => lowest(l).year >= 2000).length === 1, "only one record low is from this century");
claim(seasons.every((s) => s.top >= 5 && s.top <= 8 && (s.bottom >= 10 || s.bottom <= 2)), "summer highs and winter lows");
claim(readings(mh).every((r) => r.year === 2013 || r.level > low.level), "no other month was as low");

const annual = fullYears(mh).map((y) => ({ year: y.year, level: mean(y.months as number[]) }));
const ranked = [...annual].sort((a, b) => a.level - b.level);
const annualLow = ranked[0];
const annualHigh = ranked.at(-1)!;
const lowYear = annual.find((y) => y.year === low.year)!;
/** Longest unbroken stretch of months on one side of that month's long-run average. */
const longestRun = (below: boolean) => {
  const means = MONTHS.map((_, m) => monthStats(mh, m).mean);
  let best = { length: 0, from: readings(mh)[0], to: readings(mh)[0] };
  let start: ReturnType<typeof readings>[number] | null = null;
  let length = 0;
  for (const r of readings(mh)) {
    if (below ? r.level < means[r.month] : r.level > means[r.month]) {
      start ??= r;
      length += 1;
      if (length > best.length) best = { length, from: start, to: r };
    } else {
      start = null;
      length = 0;
    }
  }
  return best;
};
const dry = longestRun(true);
const wet = longestRun(false);
const allDecades = [...new Set(readings(mh).map((r) => Math.floor(r.year / 10) * 10))].map((d) => {
  const v = readings(mh).filter((r) => Math.floor(r.year / 10) * 10 === d).map((r) => r.level);
  return { d, swing: Math.max(...v) - Math.min(...v) };
});
claim(allDecades.reduce((a, b) => (b.swing > a.swing ? b : a)).d === 2010, "the 2010s had the largest swing of any decade");
claim(annualLow.year !== low.year, "the lowest full year is not the year of the lowest month");
claim(dry.length > 120 && dry.to.year >= 2013, "a below-average stretch of over ten years ended after 2013");
claim(annualHigh.year === 2020, "2020 had the highest annual average");

const content = `
In ${when(low)}, Lake Michigan-Huron stood at its lowest monthly level in records that start in 1918. In ${when(peak)}, it was ${ft(rise)} feet higher and only ${inches(high.level - peak.level)} inches below its record high. The climb took about ${Math.round(monthsBetween / 12)} and a half years.

## What the records are

The National Oceanic and Atmospheric Administration's Great Lakes laboratory publishes a monthly average level for each lake. Each figure combines readings from a set of gauges around the shore, chosen by an international committee of government agencies. The series begins in 1918 because there were too few gauges before then.

Levels are given in meters above a fixed reference called the International Great Lakes Datum of 1985. A level of ${meters(low.level)} does not mean the lake is that deep. It is a height, used to compare one month with another. Changes in level are what matter.

Lakes Michigan and Huron are joined at the Straits of Mackinac and reported as one system. Lake St. Clair is not counted among the five Great Lakes, but it sits between Huron and Erie and has its own record.

## From record low to near record high

The table starts with the 1920s, the first complete decade.

${decadeTable}

A swing within one decade is not new on its own. The 2010s had the largest swing of any decade in the record, and it came fast: the lowest month and a level close to the highest were only a few years apart.

After ${peak.year} the lake fell again. In ${when(now)}, it stood at ${meters(now.level)} meters. That is ${Math.abs(inches(now.level - nowStats.mean))} inches ${now.level >= nowStats.mean ? "above" : "below"} the average for ${MONTHS[now.month]} from 1918 to ${lastFull}.

## A record month is not a record year

The lowest single month and the lowest full year are different things here. Measured by annual average, Michigan-Huron's lowest year was ${annualLow.year}, at ${meters(annualLow.level)} meters. The average for ${low.year}, the year of the record month, was ${meters(lowYear.level)} meters. The highest annual average was ${annualHigh.year}, at ${meters(annualHigh.level)} meters, even though the highest single month was in ${high.year}.

So the answer to "when was the lake lowest?" depends on the question. A marina with too little water in one bad winter cares about the month. Someone asking how dry a whole period was should look at years.

## The long stretch below average

Before the rebound came a very long low spell. From ${when(dry.from)} to ${when(dry.to)}, every month was below the long-run average for that month. That is ${dry.length} months in a row, or about ${Math.round(dry.length / 12)} years. It is the longest such stretch in the record.

For comparison, the longest unbroken run above average lasted ${wet.length} months, from ${when(wet.from)} to ${when(wet.to)}.

A spell that long shapes expectations. People can come to treat a low lake as normal, and then meet water several feet higher within a few years. The record shows that both states have happened before and that neither lasted.

## Each lake has its own records

${recordTable}

The five records do not move in lockstep. Three of the record highs date from 2019, while Superior and Michigan-Huron set theirs in the 1980s. Four of the record lows are from the 1920s and 1930s. Michigan-Huron's, in ${low.year}, is the only one from this century.

The range column shows how far apart the best and worst months in more than a century have been. It is a few feet in each case, which can matter a great deal along a gently sloping shore.

## The yearly rise and fall

On top of the long swings, every lake has a season. NOAA attributes it to the timing of precipitation, snowmelt and evaporation.

${seasonTable}

Levels tend to be highest in summer or early autumn and lowest in winter or early spring. ${biggestSeason.name} has the largest typical swing, about ${inches(biggestSeason.size)} inches. The figure is the gap between the highest and lowest points of the average year, after each month is measured against its own year's mean. A single year usually swings somewhat more.

This matters when reading a single month. A June level is usually higher than the January level before it, so a fair comparison sets June against June.

## Where the lakes stood most recently

${latestTable}

These compare the latest month in the file with the same month across all complete years. A lake can be above its long-run average and still be well below where it was in 2019 or 2020.

## What these figures cannot tell us

The records show what the water did, not why. Rain and snow, evaporation and the flow from lake to lake all play a part, and this series does not separate them. It cannot say how much of the recent swing is linked to a changing climate.

The outflows of Lake Superior and Lake Ontario are regulated under arrangements overseen by the International Joint Commission. A comparison across many decades therefore mixes natural variation with human effects on the system, including that regulation.

A lake-wide monthly average also smooths away what happens on a particular beach. Wind can push water to one end of a lake for hours, and storms add waves on top of the level. Flood and erosion risk at one place cannot be read from this series.

Finally, the most recent months may be revised as agencies check gauge readings.

## How this was built

A script reads the five monthly files published by NOAA, checks that no year is missing and calculates every record, average and chart here. The data were retrieved on December ${num(Number(RETRIEVED.slice(8)))}, ${RETRIEVED.slice(0, 4)}. Feet and inches are converted from meters.

Sources:
[GLERL-Levels]: NOAA Great Lakes Environmental Research Laboratory — Great Lakes water levels https://www.glerl.noaa.gov/data/wlevels/
[IJC]: International Joint Commission — Lake Superior Board of Control https://www.ijc.org/en/lsbc
[IJC-Ontario]: International Joint Commission — Lake Ontario outflow regulation https://www.ijc.org/en/loslrb
[GLERL-Dashboard]: NOAA GLERL — Great Lakes water level dashboard https://www.glerl.noaa.gov/data/wlevels/dashboard/
`.trim();

export const post: Post = {
  id: "l2-great-lakes-water-levels",
  slug: "lake-michigan-huron-record-low-to-near-record-high",
  title: `Lake Michigan-Huron Rose ${Math.floor(rise * FEET)} Feet From a Record Low in ${low.year} to ${peak.year}`,
  excerpt: `The lake went from its lowest month since 1918 to within ${inches(high.level - peak.level)} inches of its highest in about seven and a half years.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-lake-michigan-huron-record-low-to-near-record-high-hero.png",
  imageAlt: "Annual water level of Lake Michigan-Huron since 1918, with a sharp climb after 2013",
  publishedAt: "2026-12-23",
  visualization: "l2-lake-levels",
  format: "data-story",
  tags: ["Great Lakes", "water levels", "freshwater", "NOAA", "Lake Michigan"],
  keyPoints: [
    `${when(low)} was the lowest month for Lake Michigan-Huron since records began in 1918.`,
    `By ${when(peak)} it was ${ft(rise)} feet higher.`,
    `Lakes St. Clair, Erie and Ontario set record highs in 2019.`,
    `In ${when(now)}, the lake was ${Math.abs(inches(now.level - nowStats.mean))} inches ${now.level >= nowStats.mean ? "above" : "below"} the average for that month.`,
  ],
};
