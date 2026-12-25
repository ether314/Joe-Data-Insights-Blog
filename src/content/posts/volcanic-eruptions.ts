import type { Post } from "@/types/post";
import json from "../../data/stories/volcanic-eruptions.data.json";
import { GIANT, summary, yearLabel, type EruptionData } from "../../data/stories/volcanic-eruptions";

// Every figure in the text is read from the fetched data.
const data: EruptionData = json;
const facts = summary(data);
const count = (value: number) => value.toLocaleString("en-US");
const linked = (quake: boolean, tsunami: boolean) =>
  [quake && "earthquake", tsunami && "tsunami"].filter(Boolean).join(" and ") || "none";
const topTenTable = [
  "| Volcano | Year | VEI | Recorded deaths | Linked event |",
  "| --- | ---: | ---: | ---: | --- |",
  ...facts.topTen.map(
    (row) =>
      `| ${row.name}, ${row.country} | ${yearLabel(row.year)} | ${row.vei ?? "not rated"} | ${count(row.deaths!)} | ${linked(row.quake, row.tsunami)} |`,
  ),
].join("\n");
const ruiz = data.eruptions.find((row) => row.year === 1985 && row.name.startsWith("Ruiz"))!;
const countries = facts.topCountries.map(([name, total]) => `${name} (${total})`).join(", ");

export const post: Post = {
  id: "volcanic-eruptions",
  slug: "volcanic-eruptions",
  title: `With Quakes and Tsunamis, ${facts.topTenGiants} of 10 Deadliest Recorded Eruptions Rate ${GIANT}+`,
  excerpt: `${count(facts.total)} significant eruptions from NOAA's database on one map. Ten of them account for ${facts.topTenSharePct}% of the recorded deaths, linked tsunamis and earthquakes included.`,
  category: "Global Systems",
  themeId: "volcanic-eruptions",
  imageUrl: "/images/volcanic-eruptions-hero.jpg",
  imageAlt: `Photo: a volcanic crater above a bank of clouds, with the figure ${facts.topTenGiants} of 10, the deadliest eruptions on NOAA's list rated ${GIANT} or higher for size, linked quakes and tsunamis counted`,
  publishedAt: "2026-12-25T12:00:00Z",
  featured: false,
  visualization: "lane-volcanic-eruptions",
  format: "data-story",
  tags: ["volcanoes", "volcanic eruptions", "VEI", "natural hazards", "NOAA"],
  keyPoints: [
    `The database holds ${count(facts.total)} significant eruptions, and ${facts.giant} of them rate ${GIANT} or higher on the Volcanic Explosivity Index`,
    `The ten deadliest account for ${facts.topTenSharePct}% of ${count(facts.deaths)} recorded deaths, linked tsunamis and earthquakes included`,
    `${count(facts.since1801)} of the listed eruptions date from 1801 or later, a tilt that better record keeping helps explain`,
  ],
  content: `Rank the eruptions in NOAA's database by recorded deaths, linked tsunamis and earthquakes included, and only **${facts.topTenGiants} of the top ten** rate ${GIANT} or higher for explosive size. The rest rate lower, or carry no rating at all.

## The ten deadliest on record

${topTenTable}

NOAA's death total counts the eruption and any tsunami or earthquake linked to it, so the last column matters: not every death in this table was caused by lava, ash or gas. Together these ten account for **${facts.topTenSharePct}%** of the ${count(facts.deaths)} deaths recorded across ${facts.fatal} eruptions with a death toll.

## Size is one danger among several

The Volcanic Explosivity Index, or VEI, runs from 0 to 8 and is based mainly on how much material an eruption throws out. It measures the blast, not the harm. Nevado del Ruiz in Colombia rated ${ruiz.vei} in ${ruiz.year}, yet ${count(ruiz.deaths!)} deaths are recorded for it, which NOAA attributes to mudflows.

The index also has gaps. NOAA gives no rating for ${facts.unrated} of the ${count(facts.total)} eruptions, and historic eruptions known to be explosive but described no further are given a default of 2.

## Where the list points

The countries with the most listed eruptions are ${countries}. On the map, choose an era to see which points remain, then tap one to read its year, rating and death toll.

## Why the early centuries look so quiet

The database lists ${facts.firstMillennium} eruptions for the years 1 to 1000, against ${facts.nineteenth} for 1801 to 1900 and ${facts.twentieth} for 1901 to 2000. Do not read that as volcanoes waking up. Old eruptions are known only where someone wrote them down or scientists have since reconstructed them, and recent ones are far more completely reported.

It is also a list of **significant** eruptions, not of every eruption. To qualify, an event must have caused deaths, caused about $1 million or more in damage, rated ${GIANT} or higher, produced a tsunami or been tied to a significant earthquake. A large eruption in an empty place in an unrecorded century can easily be missing.

## How to read these figures

Data comes from NOAA's Significant Volcanic Eruptions Database, retrieved ${data.retrieved}; its latest entry is from ${facts.latest} and its earliest from ${yearLabel(facts.first)}. This story keeps the records NOAA flags as eruptions and leaves out the other ${data.excluded}. A blank death toll or rating stays blank rather than counting as zero. Early dates and death tolls are estimates and may be revised.

Sources:
[NOAA NCEI]: NCEI/WDS Global Significant Volcanic Eruptions Database, retrieved ${data.retrieved}. https://doi.org/10.7289/V5JW8BSH`,
};
