import type { Post } from "@/types/post";
import { ALTITUDE, CITIES, EVASIVE, HOURS, MONTHS, RETRIEVED, STATES, TOTAL, YEARS } from "../drone-sightings.data";
import { claim, mdTable, monthDay, num } from "./util";

const year = (y: number) => YEARS.find((r) => r.year === y)!.count;
const last = year(2026);
const previous = year(2025);
const peak = YEARS.reduce((a, b) => (b.count > a.count ? b : a));
const change = Math.round(100 * (1 - last / previous));
const month = (key: string) => new Date(`${key}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const count = (key: string) => MONTHS.find((m) => m.month === key)!.count;
const busiest = MONTHS.reduce((a, b) => (b.count > a.count ? b : a));
const quietest = MONTHS.reduce((a, b) => (b.count < a.count ? b : a));
const percent = (part: number, whole: number) => Math.round((100 * part) / whole);
const timed = HOURS.reduce((s, h) => s + h.count, 0);
const hoursBetween = (from: number, to: number) => HOURS.filter((h) => h.hour >= from && h.hour < to).reduce((s, h) => s + h.count, 0);
const daytime = percent(hoursBetween(9, 21), timed);
const night = percent(hoursBetween(0, 6), timed);
const all = EVASIVE.none + EVASIVE.moved + EVASIVE.unstated;
const lowest = YEARS.reduce((a, b) => (b.count < a.count ? b : a));
const inLatest = MONTHS.filter((m) => m.month >= "2025-10");
const high = inLatest.reduce((a, b) => (b.count > a.count ? b : a));
const low = inLatest.reduce((a, b) => (b.count < a.count ? b : a));
const state = (name: string) => STATES.find((s) => s.state === name)!;

claim(change >= 5 && change <= 10, "a modest fall");
claim(YEARS.length === 7 && peak.year === 2021 && lowest.year === 2023 && last > year(2024) && last > year(2020), "below 2025 but above 2024, 2023 and 2020");
const under100 = MONTHS.filter((m) => m.count < 100).length;
claim(under100 < MONTHS.length / 5 && all === TOTAL.reports, "usually more than 100 a month");
claim(percent(EVASIVE.none, all) >= 90, "nine in ten say no evasive action");
claim(percent(ALTITUDE.above400, ALTITUDE.stated) > 90 && ALTITUDE.median > 2000, "most altitudes far above 400 feet");
claim(daytime > 70 && night < 5, "mostly daytime");
claim(percent(EVASIVE.moved, all) <= 3, "few maneuvers");
claim(state("Florida").fy2026 < state("Florida").fy2025 && state("California").fy2026 > state("California").fy2025, "Florida down, California up");

const quarter = (fy: number, q: number) => {
  const first = [`${fy - 1}-10`, `${fy}-01`, `${fy}-04`, `${fy}-07`][q];
  const from = MONTHS.findIndex((m) => m.month === first);
  return MONTHS.slice(from, from + 3).reduce((s, m) => s + m.count, 0);
};
claim(quarter(2026, 0) < quarter(2025, 0) && quarter(2026, 1) < quarter(2025, 1) && quarter(2026, 3) > quarter(2025, 3), "fall was in the first half");
const quarterTable = mdTable(
  ["Quarter", "Fiscal 2024", "Fiscal 2025", "Fiscal 2026"],
  ["October to December", "January to March", "April to June", "July to September"].map((name, q) => [name, num(quarter(2024, q)), num(quarter(2025, q)), num(quarter(2026, q))]),
);
const bandTable = mdTable(
  ["Reported aircraft altitude", "Reports", "Share"],
  ALTITUDE.bands.map((b) => [b.band, num(b.count), `${percent(b.count, ALTITUDE.stated)}%`]),
);
const dayParts: [string, number, number][] = [["Midnight to 6 a.m.", 0, 6], ["6 a.m. to noon", 6, 12], ["Noon to 6 p.m.", 12, 18], ["6 p.m. to midnight", 18, 24]];
const timeTable = mdTable(
  ["Local time", "Reports", "Share"],
  dayParts.map(([name, a, b]) => [name, num(hoursBetween(a, b)), `${percent(hoursBetween(a, b), timed)}%`]),
);
const yearTable = mdTable(
  ["Fiscal year", "Reports", "Average a month"],
  YEARS.map((r) => [String(r.year), num(r.count), num(r.count / 12)]),
);
const stateTable = mdTable(
  ["State", "Fiscal 2025", "Fiscal 2026"],
  STATES.slice(0, 10).map((s) => [s.state, num(s.fy2025), num(s.fy2026)]),
);
const cityTable = mdTable(
  ["City named in report", "Fiscal 2026 reports"],
  CITIES.map((c) => [`${c.city}, ${c.state}`, num(c.count)]),
);

const content = `
The Federal Aviation Administration's files for fiscal year 2026, which ran from October 2025 to September 2026, hold ${num(last)} drone sighting reports once repeats and follow-ups are removed. That is ${change}% fewer than the ${num(previous)} of fiscal 2025.

It is still more than in fiscal 2024, and far below the ${num(peak.count)} of fiscal ${peak.year}, the highest of the seven years counted.

These are reports, not confirmed drones. The FAA says sighting reports come from pilots, citizens and law enforcement. In many entries, an air traffic facility passes on what a pilot described.

## What gets reported

A typical entry names the air traffic facility, the aircraft type, where the object appeared and how high the aircraft was. Many end by saying which police department was told.

The FAA says it receives more than ${100} such reports near airports each month. The files used here include reports from away from airports too. Even so, the count fell below 100 in ${under100} of the ${MONTHS.length} months.

## Year by year

${yearTable}

Two quarterly files stop short of the quarter's end. The one for July to September 2022 ends on September 27, and the one for October to December 2022 ends on December 20.

The figures do not show a steady rise. The highest year counted was fiscal ${peak.year}, and the years since have ranged from ${num(lowest.count)} to ${num(year(2022))}.

## Quarter by quarter

${quarterTable}

The fall in fiscal 2026 was concentrated in its first half, from October 2025 to March 2026. The July to September quarter was higher than a year earlier.

A single quarter can swing with the weather or a burst of attention, so one year's change is weak evidence of a trend.

## A summer pattern

The busiest month in the files is ${month(busiest.month)}, with ${num(busiest.count)} reports. The quietest is ${month(quietest.month)}, with ${num(quietest.count)}.

In the latest year, ${month(high.month)} had ${num(high.count)} reports and ${month(low.month)} had ${num(low.count)}. Warm weather and long days mean more flying, both of drones and of the aircraft that report them.

That explanation is a reasonable reading, not something the files test.

## When in the day

Where an entry gives a local time, ${daytime}% fall between 9 a.m. and 9 p.m. Only ${night}% fall between midnight and 6 a.m.

${timeTable}

Daylight may matter in more than one way. Drones may fly more then, small objects are easier to see, and air traffic varies through the day.

## How high

${num(ALTITUDE.stated)} reports give the reporting aircraft's altitude in a form the script can read. The middle value is ${num(ALTITUDE.median)} feet.

${percent(ALTITUDE.above400, ALTITUDE.stated)}% are above 400 feet. The FAA tells recreational flyers to stay at or below 400 feet in uncontrolled airspace. In controlled airspace they need prior authorization and must stay at or below the authorized altitude.

The figures here are not a count of violations. The files do not say who flew the object, and they give the aircraft's height, which may differ from the object's.

${bandTable}

Most reports do not say whether the height is above sea level or above the ground, while the drone limit is above the ground.

Even so, a sighting several thousand feet up is hard to explain by terrain alone in most of the country. It could also be a balloon, a bird or something else seen briefly from a moving aircraft.

## Few reports describe evasive action

${percent(EVASIVE.none, all)}% of reports say that no evasive action was taken. Another ${percent(EVASIVE.unstated, all)}% do not say.

About ${num(EVASIVE.moved)}, or ${percent(EVASIVE.moved, all)}%, describe a turn, climb, descent or other evasive move. These are sorted by matching phrases, so treat the figure as approximate.

That does not make the other sightings harmless. A pilot may see an object only as it passes, with no time to react.

## Where the reports come from

${stateTable}

California rose to ${num(state("California").fy2026)} reports, while Florida fell from ${num(state("Florida").fy2025)} to ${num(state("Florida").fy2026)}.

${cityTable}

The city is the one written on the report, often the airport or control facility involved. It is not a measure of how many drones each resident owns or flies.

Busy airspace may produce more reports simply because more aircraft are there to see things.

## What the numbers cannot say

A fall in reports is not proof that fewer drones are flying where they should not. Reporting habits, air traffic and attention in the news can all change the count.

One drone can also be reported by several aircraft. The files do not link such entries, so this article counts reports rather than objects.

The FAA labels most entries as preliminary. Later investigation may change what an entry means, and most of those results are not in these files.

## How this was built

A script downloads the quarterly spreadsheets from the FAA. It counts ${num(TOTAL.rows)} rows from ${month(TOTAL.first)} to ${month(TOTAL.last)}.

It removes ${num(TOTAL.repeats)} word-for-word repeats and ${num(TOTAL.followUps)} follow-up or correction entries matched to a first report by date, city and time. That leaves ${num(TOTAL.reports)} reports, and some duplicates are likely to remain.

Altitude, time of day and evasive action are read from free text, so entries written in unusual ways can be missed or misread.

Data retrieved on ${monthDay(RETRIEVED)}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FAA-Reports]: Federal Aviation Administration — UAS sightings report https://www.faa.gov/uas/resources/public_records/uas_sightings_report
[FAA-Flyers]: Federal Aviation Administration — Recreational flyers https://www.faa.gov/uas/recreational_flyers
`.trim();

export const post: Post = {
  id: "l2-drones",
  slug: "drone-sighting-reports-fell-in-fiscal-2026",
  title: "Drone Sighting Reports Fell 8% in Fiscal 2026",
  excerpt: `The FAA published ${num(last)} drone sighting reports for fiscal 2026, ${change}% fewer than in 2025. See when, where and how high pilots report them.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-drone-sighting-reports-fell-in-fiscal-2026-hero.png",
  imageAlt: "FAA drone sighting reports by month, October 2019 to September 2026",
  publishedAt: "2026-12-24",
  visualization: "l2-drones",
  format: "data-story",
  tags: ["drones", "aviation safety", "FAA", "airports", "UAS"],
  keyPoints: [
    `${num(last)} reports in fiscal 2026, down from ${num(previous)} in fiscal 2025.`,
    `The peak year was fiscal ${peak.year}, with ${num(peak.count)}.`,
    `${percent(EVASIVE.none, all)}% of reports say no evasive action was taken.`,
    `The middle reported aircraft altitude is ${num(ALTITUDE.median)} feet, far above the 400-foot drone limit.`,
  ],
};
