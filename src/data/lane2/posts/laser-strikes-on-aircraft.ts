import type { Post } from "@/types/post";
import { GAP_2025, RETRIEVED, STATES_2025, YEARS } from "../laser-strikes.data";
import { claim, mdTable, num } from "./util";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
type Year = (typeof YEARS)[number];
const at = (year: number) => YEARS.find((y) => y.year === year)!;
const first = YEARS[0];
const full = YEARS.filter((y) => y.year <= 2025);
const peak = full.reduce((a, b) => (b.reports > a.reports ? b : a));
const last = at(2025);
const now = at(2026);
const toNovember = (y: Year) => y.months.slice(0, 11).reduce((a, b) => a + b, 0);
const fall = (a: number, b: number) => Math.round(100 * (1 - b / a));
const pct = (part: number, whole: number) => Math.round((100 * part) / whole);
const monthTotals = MONTHS.map((_, m) => full.reduce((a, y) => a + y.months[m], 0));
const monthOrder = MONTHS.map((name, m) => ({ name, total: monthTotals[m] })).sort((a, b) => b.total - a.total);
const knownAltitude = (y: Year) => y.low + y.mid + y.high;
const injuryYears = YEARS.filter((y) => y.year >= 2015);
const injuries = injuryYears.reduce((a, y) => a + y.injuryYes, 0);
const injuryReports = injuryYears.reduce((a, y) => a + y.reports, 0);

const yearTable = mdTable(
  ["Year", "Reports", "January to November"],
  [2010, 2012, 2015, 2018, 2021, 2023, 2024, 2025, 2026].map((year) => [String(year), year === 2026 ? "year not finished" : num(at(year).reports), num(toNovember(at(year)))]),
);
const colorTable = mdTable(
  ["Year", "Green", "Blue", "Not recorded"],
  [2010, 2015, 2020, 2023, 2025, 2026].map((year) => {
    const y = at(year);
    return [year === 2026 ? "2026 (to November)" : String(year), `${pct(y.green, y.reports)}%`, `${pct(y.blue, y.reports)}%`, `${pct(y.unknown, y.reports)}%`];
  }),
);
const altitudeTable = mdTable(
  ["Year", "Up to 3,000 feet", "3,001 to 10,000 feet", "Above 10,000 feet"],
  [2010, 2015, 2020, 2023, 2026].map((year) => {
    const y = at(year);
    return [year === 2026 ? "2026 (to November)" : String(year), `${pct(y.low, knownAltitude(y))}%`, `${pct(y.mid, knownAltitude(y))}%`, `${pct(y.high, knownAltitude(y))}%`];
  }),
);
const stateTable = mdTable(["State", "Reports in 2025"], STATES_2025.slice(0, 8).map((s) => [s.state, num(s.reports)]));

claim(first.year === 2010 && now.year === 2026, "series runs 2010 to 2026");
claim(peak.year === 2023, "2023 is the peak year");
claim(at(2024).reports < peak.reports && last.reports < at(2024).reports, "reports fell in 2024 and 2025");
claim(toNovember(now) < toNovember(last), "2026 is running below 2025");
claim(last.unknown / last.reports > 0.35, "many 2025 reports lack a color");
claim(["October", "November"].includes(monthOrder[0].name) && ["October", "November"].includes(monthOrder[1].name), "October and November lead");
claim(at(2010).green / at(2010).reports > 0.9 && now.blue / now.reports > at(2010).blue / at(2010).reports * 5, "blue has grown from a tiny share");
claim(YEARS.filter((y) => y.year < 2015).every((y) => y.injuryYes === 0), "no injuries recorded before 2015");

const prior = at(2023);
const lowerMonths = MONTHS.slice(0, 11).filter((_, m) => now.months[m] < last.months[m]).length;
const monthTable = mdTable(
  ["Month", "2023", "2025", "2026"],
  MONTHS.slice(0, 11).map((name, m) => [name, num(prior.months[m]), num(last.months[m]), num(now.months[m])]),
);
claim(lowerMonths >= 8, "2026 is lower than 2025 in most months");
claim(GAP_2025.sepDec.unknown / GAP_2025.sepDec.reports > 0.9 && GAP_2025.janAug.unknown / GAP_2025.janAug.reports < 0.15, "the 2025 color gap is in September to December");
claim([6, 7, 8, 9, 10].every((i) => prior.months[i] > last.months[i] && prior.months[i] > now.months[i]), "July to November 2023 is above later years");
claim(["California", "Texas", "Florida", "Illinois"].every((s) => STATES_2025.slice(0, 4).some((x) => x.state === s)), "the four leading states");

const content = `
U.S. pilots and others filed ${num(last.reports)} reports of lasers pointed at aircraft in ${last.year}. That is ${fall(peak.reports, last.reports)}% fewer than the ${num(peak.reports)} of ${peak.year}, the highest year on record since ${first.year}. So far ${now.year} is lower still: ${num(toNovember(now))} reports from January through November, against ${num(toNovember(last))} in the same months of ${last.year}.

The decline is real in the reports, but the level remains far above where it was when these files begin.

## What is being counted

The Federal Aviation Administration publishes a spreadsheet of laser incident reports for each year. Each row is one report, with the date, aircraft type, altitude, nearest airport, beam color, whether an injury was recorded, and the city and state.

A report is not the same thing as an incident. A beam that nobody reports does not appear, and several aircraft can report the same source. Changes in how readily crews report could move the totals without any change in behavior on the ground.

This article counts rows with a readable date, so its ${last.year} figure differs by one from the FAA's stated total.

## Fifteen years of reports

${yearTable}

Reports rose sharply between 2014 and 2015, from ${num(at(2014).reports)} to ${num(at(2015).reports)}, climbed again after 2020, and peaked in ${peak.year}. They fell in 2024 and again in ${last.year}.

The ${now.year} file runs through November, so the fair comparison is the right-hand column. December is usually a busy month, so the final ${now.year} total will be noticeably higher than its January to November figure.

## Month by month

${monthTable}

The ${now.year} total is not the product of one unusual month. It is below ${last.year} in ${num(lowerMonths)} of the 11 months compared. The ${prior.year} column shows the peak year, when reports from July through November ran well above those in ${last.year} and ${now.year}.

Monthly counts still bounce around. A single busy weekend near a large airport, or one persistent source reported by many crews, can lift a month. Reading several months together is safer than reacting to any one of them.

## A seasonal pattern

Adding all years from ${first.year} through ${last.year}, ${monthOrder[0].name} and ${monthOrder[1].name} have the most reports, and ${monthOrder.at(-1)!.name} the fewest. Longer nights may play a part, since a beam is far more visible after dark and more flights then operate in darkness. The files do not test that explanation.

## Green beams, and more blue ones

${colorTable}

Green has been by far the most reported color throughout. Blue has grown from a very small share to a noticeable one. Rows do not add to 100% because other colors are not shown.

The last column matters. In ${last.year}, ${pct(last.unknown, last.reports)}% of reports have no usable color, because the field is marked unknown in nearly every report from September through December. For January to August the figure is ${pct(GAP_2025.janAug.unknown, GAP_2025.janAug.reports)}%. The full-year ${last.year} color shares should not be compared with other years.

**Correction, December 24, 2026:** an earlier version's "Not recorded" color column and chart line showed reports with no altitude, not reports with no color. The figures above are now the color figures.

## How high the aircraft were

${altitudeTable}

These shares include only reports that give an altitude. ${last.year} is left out because altitude is also missing for most reports from September through December. A rising share above 10,000 feet means more reports come from aircraft well into climb or descent than in the early files. Stronger or more common lasers are one possible reason, and changes in reporting are another.

## Injuries

The files record ${num(injuries)} reports with an injury from 2015 onward, out of ${num(injuryReports)} reports, fewer than 1 in ${num(Math.floor(injuryReports / injuries))}. The files before 2015 show none at all, which suggests injuries were not captured then. That is why this count starts in 2015.

A recorded injury rate that low does not make the problem minor. A beam in the cockpit can distract or briefly dazzle a crew during takeoff or landing, when attention matters most.

## Where reports came from

${stateTable}

${STATES_2025.slice(0, 3).map((s) => s.state).join(", ")} and ${STATES_2025[3].state} lead. These counts are not adjusted for the number of flights or residents, so they do not show which state has the highest rate.

## The law

Pointing a laser at an aircraft is a federal crime, and the FAA can impose civil fines for each violation. Anyone who sees it happening can report it to the FAA and to local police. Handheld lasers should never be aimed toward the sky where aircraft fly.

The files do not record how many people were caught or charged, so they cannot show whether enforcement is behind the recent decline.

## What could explain the decline

Public education, enforcement, rules on laser sales and simple changes in fashion could all play a part. So could shifts in reporting practice. A spreadsheet of reports cannot separate these, and a few years of decline may not last.

## Reading future figures

Three checks are worth making when the next files appear. Compare the same months, not a partial year against a full one. Look at the share of rows with missing color or altitude before comparing those fields. And remember that a change in reporting tools or habits can move totals as much as a change on the ground.

The FAA updates these spreadsheets, so a later download may differ slightly from the one used here.

## How this was built

A script downloads each yearly spreadsheet from the FAA and counts the rows by month, color, altitude, injury field and state. Every number and chart comes from those files, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FAA-Data]: Federal Aviation Administration — laser incident data by year https://www.faa.gov/about/initiatives/lasers/laws
[FAA-Lasers]: Federal Aviation Administration — laser safety https://www.faa.gov/about/initiatives/lasers
`.trim();

export const post: Post = {
  id: "l2-laser-strikes",
  slug: "laser-strikes-on-aircraft-fall-from-peak",
  title: `Laser Strikes on Aircraft Have Fallen From Their ${peak.year} Peak`,
  excerpt: `Reports dropped to ${num(last.reports)} in ${last.year} and are running lower again in ${now.year}, though they remain far above 2010 levels.`,
  content,
  category: "Transport & Logistics",
  themeId: "measurement-science",
  imageUrl: "/images/transport-logistics-laser-strikes-on-aircraft-fall-from-peak-hero.png",
  imageAlt: "Reports of lasers aimed at aircraft per year from 2010 to 2025",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-24",
  visualization: "l2-laser-strikes",
  format: "data-story",
  tags: ["aviation safety", "lasers", "FAA", "pilots", "air travel"],
  keyPoints: [
    `${num(last.reports)} reports in ${last.year}, down ${fall(peak.reports, last.reports)}% from ${peak.year}.`,
    `January to November ${now.year} is ${fall(toNovember(last), toNovember(now))}% below the same months of ${last.year}.`,
    `${monthOrder[0].name} and ${monthOrder[1].name} are the busiest months.`,
    `Reports are not the same as incidents, and recording has changed.`,
  ],
};
