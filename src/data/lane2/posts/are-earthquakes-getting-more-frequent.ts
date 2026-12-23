import type { Post } from "@/types/post";
import { ANNUAL, CLUSTER, HEADLINE, HISTORY_M7 } from "../earthquake-counts.data";
import { claim, mdTable, monthDay, num } from "./util";

const { early, recent, earlyTypes, recentTypes, stationsBaseline, stationsLatest, stationsPeak } = HEADLINE;
const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
const decade = (from: number, to: number, key: "m25" | "m4" | "m5" | "m6" | "m7") =>
  mean(ANNUAL.filter((y) => y.year >= from && y.year <= to).map((y) => y[key]));
const historyMean = (from: number, to: number) => mean(HISTORY_M7.filter((y) => y.year >= from && y.year <= to).map((y) => y.m7));
const ratio = (key: "m25" | "m4" | "m5") => recent[key] / early[key];
const times = (key: "m25" | "m4") => `${ratio(key).toFixed(1)}×`;
const rise = (key: "m5" | "m6" | "m7") => `+${Math.round(100 * (decade(2016, 2025, key) / decade(1973, 1982, key) - 1))}%`;
const laterDecades = [decade(1983, 1992, "m6"), decade(1993, 2002, "m6"), decade(2003, 2012, "m6"), decade(2013, 2022, "m6")];
const m7Recent = decade(2016, 2025, "m7");
const firstStations = ANNUAL[0].year;

const upperRatios = (["m5", "m6", "m7"] as const).map((key) => decade(2016, 2025, key) / decade(1973, 1982, key));
claim(Math.min(ratio("m25"), ratio("m4")) > 3 && upperRatios.every((r) => r < 1.5), "the rise is concentrated in small quakes");
const m25 = (year: number) => ANNUAL.find((y) => y.year === year)!.m25;
claim(m25(2009) < 0.6 * m25(2008) && m25(2018) > 1.5 * m25(2017), "2009 drop and 2018 spike");
claim(ratio("m25") > 3.5 && ratio("m25") < 4, "nearly four times as many");
claim(laterDecades.every((v) => v > decade(2016, 2025, "m6")), "latest M6 decade is below every block since 1983");
claim(Math.abs(m7Recent - HEADLINE.historyM7Mean) < 1, "recent M7 rate near the catalog long-run mean");
claim(m7Recent < 16, "recent M7 rate below the USGS expectation");
claim(historyMean(2000, 2025) > historyMean(1900, 1999) + 2, "this century has run above the last");
claim(CLUSTER.year === HEADLINE.busiestM6.year, "cluster year is the busiest M6 year");

const thresholdTable = mdTable(
  ["Magnitude", `${HEADLINE.earlyLabel}, per year`, `${HEADLINE.recentLabel}, per year`, "Change"],
  [
    ["2.5 and up", num(early.m25), num(recent.m25), times("m25")],
    ["4 and up", num(early.m4), num(recent.m4), times("m4")],
    ["5 and up", num(early.m5), num(recent.m5), rise("m5")],
    ["6 and up", num(early.m6), num(recent.m6), rise("m6")],
    ["7 and up", decade(1973, 1982, "m7").toFixed(1), decade(2016, 2025, "m7").toFixed(1), rise("m7")],
  ],
);

const decadeTable = mdTable(
  ["Ten years", "Magnitude 5+", "Magnitude 6+", "Magnitude 7+"],
  [[1973, 1982], [1983, 1992], [1993, 2002], [2003, 2012], [2013, 2022], [2016, 2025]].map(([a, b]) => [
    `${a}–${b}`,
    num(decade(a, b, "m5")),
    num(decade(a, b, "m6")),
    decade(a, b, "m7").toFixed(1),
  ]),
);

const content = `
The U.S. Geological Survey's earthquake catalog lists far more earthquakes now than it did half a century ago. For magnitude 2.5 and up, the yearly average went from ${num(early.m25)} in ${HEADLINE.earlyLabel} to ${num(recent.m25)} in ${HEADLINE.recentLabel}, nearly four times as many. Read only that line and the planet looks to be shaking itself apart. The rest of the record says something much quieter.

## Count everything and the rise looks dramatic

Here are yearly averages from the U.S. Geological Survey's catalog for the first ten full years in our series and the latest ten.

${thresholdTable}

The pattern in the last column is the clue. The increase is far larger for small earthquakes: ${times("m25")} and ${times("m4")} at magnitude 2.5 and 4 and up, against ${rise("m5")} to ${rise("m6")} above that. A real speed-up in the forces that move tectonic plates would have no reason to favor small quakes so heavily. A network that has become much better at hearing faint signals would.

The small-quake series also has sharp single-year swings, such as a drop in 2009 and a spike in 2018. We have not traced their causes, and they are one more reason to compare ten-year averages rather than single years.

## The instruments multiplied

A magnitude 3 under a remote stretch of ocean floor appears in a catalog only if enough sensors pick it up and someone can locate it. The number of sensors able to do that has grown enormously.

EarthScope, which runs one large public archive of seismic data, lists ${stationsBaseline.stations} stations with a broadband vertical channel operating in the middle of ${stationsBaseline.year}. By ${stationsPeak.year} the figure was ${num(stationsPeak.stations)}, and in ${stationsLatest.year} it was ${num(stationsLatest.stations)}. This is one archive and one kind of channel, not a census of every seismometer on Earth, and its figures for ${firstStations} and the years just after reflect what a digital archive holds rather than how many instruments were then in use. The direction is still plain.

USGS says the same about its own catalog. It contains more earthquakes in recent years "not because there are more earthquakes, but because there are more seismic instruments and they are able to record more earthquakes."

## Large earthquakes, measured with a different ruler

Big quakes are harder to miss, so they should make a better test. Magnitude 6 and up averaged ${early.m6} a year in ${HEADLINE.earlyLabel} and ${recent.m6} in ${HEADLINE.recentLabel}. That is a real difference in the catalog, but the two numbers were not measured the same way.

"Magnitude" is a family of scales. Of the ${num(earlyTypes.events)} events of magnitude 6 or more in the early period, ${earlyTypes.surfaceWavePct}% carry a surface-wave magnitude (Ms), ${earlyTypes.bodyWavePct}% a body-wave magnitude (mb) and only ${earlyTypes.momentPct}% a moment magnitude (Mw). Of the ${num(recentTypes.events)} in the recent period, ${recentTypes.momentPct}% are moment magnitudes.

The scales do not agree at the top end. USGS notes that mb "tends to saturate at about M 6.5 or larger," meaning it stops rising as quakes get bigger, and that the surface-wave scale saturates at about magnitude 8.3. A threshold of 6 drawn through a mix of scales is not the same line as a threshold of 6 drawn in moment magnitude. These counts cannot tell us how much of the ${rise("m6")} is the ruler and how much is the Earth.

What the later data can show is that there has been no steady climb since the change began to take hold.

${decadeTable}

From 1983 onward, the ten-year averages for magnitude 6 and up sit between about ${Math.round(decade(2016, 2025, "m6"))} and ${Math.round(Math.max(...laterDecades))}, and the most recent ten years are the lowest of them.

## One great quake can reshape a year

Earthquakes arrive in clusters. A very large one is followed by aftershocks, some of them large in their own right.

The busiest year for magnitude 6 and up in this series is ${CLUSTER.year}, with ${HEADLINE.busiestM6.count}. On ${monthDay(CLUSTER.date)} that year, a magnitude ${CLUSTER.magnitude} earthquake struck off Tohoku, Japan. From that moment to the end of the year, ${CLUSTER.m6Nearby} events of magnitude 6 or more, including the mainshock, occurred within ${num(CLUSTER.radiusKm)} kilometers of it.

A single great earthquake and its aftershocks can add dozens of large events to one year. USGS puts it simply: "A temporary increase or decrease in seismicity is part of the normal fluctuation of earthquake rates."

## Magnitude 7 and up: the long view

For the largest earthquakes the catalog reaches back to 1900. Over 1900–2025 it averages ${HEADLINE.historyM7Mean} events of magnitude 7 or more a year. The most recent ten years averaged ${m7Recent.toFixed(1)}.

The line is not flat. The first half of the 20th century averaged ${historyMean(1900, 1949).toFixed(1)} a year, the second half ${historyMean(1950, 1999).toFixed(1)}, and 2000–2025 ${historyMean(2000, 2025).toFixed(1)}. The single busiest year was ${HEADLINE.historyM7Busiest.year}, with ${HEADLINE.historyM7Busiest.m7}. This century has so far been more active than the last, and the past decade has come back toward the long-run figure.

USGS states its own expectation a little higher than our catalog count: "According to long-term records (since about 1900), we expect about 16 major earthquakes in any given year." By neither measure is the past decade unusually high.

## What these records can and cannot settle

They can show that most of the growth in recorded earthquakes is growth in small ones, and USGS attributes that to better monitoring. They can show that magnitude 7 and larger events have not surged in the past decade.

They cannot prove that the true rate of magnitude 6 quakes is identical to what it was in the 1970s, because the measuring scale changed underneath the count. They say nothing about the hazard in any particular place: a global total can sit still while one region has a very bad decade. And they count every event the catalog types as an earthquake, without separating out any that human activity helped trigger.

So, are earthquakes getting more frequent? The list of them is. For the large ones that reshape lives, these records give no good evidence of a lasting increase, and they come with a clear warning against reading one from the raw totals.

## How this was built

A script asks the USGS earthquake catalog for yearly counts at several magnitude thresholds for ${HEADLINE.firstYear}–${HEADLINE.lastYear}, for magnitude 7 and up back to 1900, and for the magnitude type of each event of 6 or more in the two comparison periods. Station counts come from EarthScope's station service. ${HEADLINE.lastYear} is the last full year. The article's figures and charts are generated from those responses, retrieved on December 23, 2026. Catalogs are revised over time, so a later query may differ slightly.

Sources:
[USGS-Catalog]: USGS — ANSS Comprehensive Earthquake Catalog, event web service https://earthquake.usgs.gov/fdsnws/event/1/
[USGS-FAQ]: USGS — Why are we having so many (or so few) earthquakes? https://www.usgs.gov/faqs/why-are-we-having-so-many-earthquakes-has-naturally-occurring-earthquake-activity-been
[USGS-Scales]: USGS — Magnitude types https://www.usgs.gov/programs/earthquake-hazards/magnitude-types
[EarthScope]: EarthScope — Station web service https://service.earthscope.org/fdsnws/station/1/
`.trim();

export const post: Post = {
  id: "l2-are-earthquakes-getting-more-frequent",
  slug: "are-earthquakes-getting-more-frequent",
  title: "Are Earthquakes Getting More Frequent? What 53 Years of Records Can and Cannot Show",
  excerpt: `The catalog lists nearly four times as many magnitude 2.5+ earthquakes as in the 1970s. The rise is concentrated in small quakes, and the yardstick for large ones changed.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-are-earthquakes-getting-more-frequent-hero.png",
  imageAlt: `Chart of recorded earthquakes per year from ${HEADLINE.firstYear} to ${HEADLINE.lastYear}, with small quakes rising far faster than large ones`,
  publishedAt: "2026-12-23",
  visualization: "l2-earthquake-records",
  format: "explainer",
  tags: ["earthquakes", "USGS", "seismology", "measurement"],
  keyPoints: [
    `Recorded earthquakes of magnitude 2.5 and up went from ${num(early.m25)} a year in ${HEADLINE.earlyLabel} to ${num(recent.m25)} in ${HEADLINE.recentLabel}.`,
    `The rise is concentrated in small quakes: ${times("m25")} at magnitude 2.5 and up, but ${rise("m5")} at 5 and up.`,
    `Magnitude 6+ counts are not like for like: ${earlyTypes.momentPct}% of early values were moment magnitudes, against ${recentTypes.momentPct}% now.`,
    `Magnitude 7+ averaged ${m7Recent.toFixed(1)} a year in the last decade, against ${HEADLINE.historyM7Mean} since 1900.`,
  ],
};
