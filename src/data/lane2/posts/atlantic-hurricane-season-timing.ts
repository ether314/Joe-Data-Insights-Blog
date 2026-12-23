import type { Post } from "@/types/post";
import { FIRST_YEAR, LAST_YEAR, RETRIEVED, STORMS } from "../hurricane-season.data";
import { between, dateText, days, LEVELS, median, MONTH_NAMES, pct, YEARS, type Level } from "../hurricane-stats";
import { claim, mdTable, num } from "./util";

const total = (l: Level) => days(l).length;
const WINDOW = ["08-20", "09-30"] as const;
const inWindow = (l: Level) => between(l, ...WINDOW);
const windowDays = 42;
const month = (l: Level, m: number) => {
  const mm = String(m).padStart(2, "0");
  return between(l, `${mm}-01`, `${mm}-31`);
};
const augOct = (l: Level) => between(l, "08-01", "10-31");
const outside = (l: Level) => days(l).filter((d) => d < "06-01" || d > "11-30").length;

const MAIN_MONTHS = [5, 6, 7, 8, 9, 10, 11];
const monthTable = mdTable(
  ["Month strength was first reached", "Named storms", "Hurricanes", "Major hurricanes"],
  [
    ...MAIN_MONTHS.map((m) => [MONTH_NAMES[m - 1], ...LEVELS.map((l) => num(month(l.id, m)))]),
    ["December to April", ...LEVELS.map((l) => num(total(l.id) - MAIN_MONTHS.reduce((sum, m) => sum + month(l.id, m), 0)))],
  ],
);
const PERIODS = [[1966, 1985], [1986, 2005], [2006, 2025]] as const;
const period = ([from, to]: readonly [number, number]) => STORMS.filter((s) => s.year >= from && s.year <= to);
const perSeason = (l: Level, p: readonly [number, number]) => (days(l, period(p)).length / (p[1] - p[0] + 1)).toFixed(1);
const periodTable = mdTable(
  ["Seasons", "Named storms a year", "Hurricanes a year", "Major hurricanes a year"],
  PERIODS.map((p) => [`${p[0]}–${p[1]}`, ...LEVELS.map((l) => perSeason(l.id, p))]),
);
const windowShare = (l: Level, p: readonly [number, number]) => pct(between(l, ...WINDOW, period(p)), days(l, period(p)).length);
const byYear = Array.from({ length: YEARS }, (_, i) => ({ year: FIRST_YEAR + i, storms: STORMS.filter((s) => s.year === FIRST_YEAR + i) }));
const most = byYear.reduce((a, b) => (b.storms.length > a.storms.length ? b : a));
const fewest = byYear.reduce((a, b) => (b.storms.length < a.storms.length ? b : a));
const noMajor = byYear.filter((y) => !y.storms.some((s) => s.major)).length;
const earlyNamed = (p: readonly [number, number]) => days("named", period(p)).filter((d) => d < "06-01").length;

claim(PERIODS[0][0] === FIRST_YEAR && PERIODS[2][1] === LAST_YEAR, "periods cover the data");
claim(inWindow("major") / total("major") > 0.6 && inWindow("major") / total("major") < 0.72, "about two thirds of major hurricanes in the window");
claim(inWindow("major") / total("major") > inWindow("hurricane") / total("hurricane") && inWindow("hurricane") / total("hurricane") > inWindow("named") / total("named"), "the stronger the class, the more concentrated");
claim(outside("major") === 0, "no major hurricane outside June to November");
claim(PERIODS.every((p) => Number(perSeason("named", p)) > 0) && Number(perSeason("named", PERIODS[2])) > Number(perSeason("named", PERIODS[0])), "more named storms in the latest period");
claim(LEVELS.every((l) => month(l.id, 9) >= Math.max(...[1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12].map((m) => month(l.id, m)))), "September leads every class");

const namedIn = (m: number) => STORMS.filter((s) => Number(s.named.slice(0, 2)) === m);
const rate = (part: number, whole: number) => pct(part, whole);
const progression = (label: string, s: typeof STORMS) => [label, num(s.length), `${rate(s.filter((x) => x.hurricane).length, s.length)}%`, `${rate(s.filter((x) => x.major).length, s.length)}%`];
const progressionTable = mdTable(
  ["Month first reaching storm strength", "Named storms", "Became hurricanes", "Became major"],
  [
    ...MAIN_MONTHS.map((m) => progression(MONTH_NAMES[m - 1], namedIn(m))),
    progression("December to April", STORMS.filter((s) => !MAIN_MONTHS.includes(Number(s.named.slice(0, 2))))),
  ],
);
const majorShare = (m: number) => namedIn(m).filter((s) => s.major).length / namedIn(m).length;
const unnamed = STORMS.filter((s) => s.name === "UNNAMED").length;
const gaps = STORMS.flatMap((s) => (s.gapHours === null ? [] : [s.gapHours])).sort((a, b) => a - b);
const gapMedian = Math.round((gaps[Math.floor((gaps.length - 1) / 2)] + gaps[Math.ceil((gaps.length - 1) / 2)]) / 2 / 24);
const gapWithin = (hours: number) => gaps.filter((g) => g <= hours).length;
claim(gaps.length === total("major") && gaps[0] >= 0, "every major hurricane has an elapsed time");
claim([6, 7, 10, 11].every((m) => majorShare(m) < Math.min(majorShare(8), majorShare(9))), "August and September storms most often become major");

const checkpoints = [["July 1", "07-01"], ["August 1", "08-01"], ["September 1", "09-01"], ["October 1", "10-01"], ["November 1", "11-01"]] as const;
const remaining = (l: Level, from: string) => pct(between(l, from, "12-31"), total(l));
const remainingTable = mdTable(
  ["Still to come on", "Named storms", "Hurricanes", "Major hurricanes"],
  checkpoints.map(([label, from]) => [label, ...LEVELS.map((l) => `${remaining(l.id, from)}%`)]),
);
claim(remaining("major", "08-01") > 90, "over nine tenths of major hurricanes come on or after August 1");

const content = `
Of the ${num(total("major"))} Atlantic storms that became major hurricanes from ${FIRST_YEAR} to ${LAST_YEAR}, ${num(inWindow("major"))} first reached that strength between August 20 and September 30. That is ${pct(inWindow("major"), total("major"))}% of them in ${windowDays} days.

## How storms are counted

The figures come from HURDAT2, the National Hurricane Center's reviewed record of each Atlantic storm's position and wind, usually every six hours.

This article counts three nested groups. A named storm here is a tropical or subtropical storm whose winds reached at least 34 knots, whether or not it was ever given a name; ${num(unnamed)} were not. A hurricane reached at least 64 knots. A major hurricane reached at least 96 knots, which corresponds to Category 3 or higher. Every major hurricane is also counted as a hurricane and a named storm.

Each storm is placed on the date it first reached the strength in question, not the date it formed or peaked. A storm can be named in late August and become a major hurricane in September.

Dates are in Coordinated Universal Time (UTC).

The record starts in ${FIRST_YEAR} here because that is when satellites began to watch the basin regularly. Earlier storms far from land and shipping lanes could be missed.

## The stronger the storm, the narrower the season

The window from August 20 to September 30 holds ${pct(inWindow("named"), total("named"))}% of named storms, ${pct(inWindow("hurricane"), total("hurricane"))}% of hurricanes and ${pct(inWindow("major"), total("major"))}% of major hurricanes.

${monthTable}

We chose the six-week window after looking at the dates. It describes this record and is not an official definition of the peak.

September leads all three groups. August through October account for ${pct(augOct("named"), total("named"))}% of named storms and ${pct(augOct("major"), total("major"))}% of major hurricanes.

The middle date, with half of cases before it and half after, was ${dateText(median("named"))} for named storms, ${dateText(median("hurricane"))} for hurricanes and ${dateText(median("major"))} for major hurricanes.

## Which storms go on to become major

Of ${num(total("named"))} named storms, ${num(total("hurricane"))} became hurricanes (${rate(total("hurricane"), total("named"))}%) and ${num(total("major"))} became major hurricanes (${rate(total("major"), total("named"))}%). The odds depend heavily on when a storm first reaches storm strength.

${progressionTable}

Storms first reaching storm strength in August or September were the most likely to become major (${rate(namedIn(8).filter((s) => s.major).length, namedIn(8).length)}% and ${rate(namedIn(9).filter((s) => s.major).length, namedIn(9).length)}%). One from June or July rarely did. So the late-summer peak reflects two things at once: more storms form then, and more of those that form grow strong.

## How long the climb takes

Among the storms that became major hurricanes, the middle case reached that strength about ${gapMedian} days after first reaching storm strength. ${num(gapWithin(48))} of the ${num(gaps.length)} did so within 48 hours, and ${num(gapWithin(120))} within five days.

This shows why a newly named storm deserves attention early. Waiting until a storm is already strong can leave little time to prepare.

## What happens outside the official season

The official Atlantic season runs from June 1 to November 30. Storms do not always observe it. In these ${YEARS} years, ${num(outside("named"))} named storms first reached storm strength before June or after November, and ${num(outside("hurricane"))} hurricanes did. No major hurricane did.

Early storms have been more frequent recently. From ${PERIODS[0][0]} to ${PERIODS[0][1]}, ${num(earlyNamed(PERIODS[0]))} storms reached storm strength before June. From ${PERIODS[2][0]} to ${PERIODS[2][1]}, the figure was ${num(earlyNamed(PERIODS[2]))}. Changes in how short or weak storms are detected and classified may contribute, so that difference is not proof of a longer season.

## Seasons differ enormously

The busiest year in this span was ${most.year}, with ${num(most.storms.length)} named storms. The quietest was ${fewest.year}, with ${num(fewest.storms.length)}. ${num(noMajor)} of the ${YEARS} seasons had no major hurricane at all.

An average therefore says little about any particular year. A single season can be far above or below it.

## More named storms in recent decades

${periodTable}

All three rates are higher in the latest twenty years than in the first twenty. The counts alone do not say why. Better tools may detect brief or marginal storms that earlier went unrecorded, and ocean conditions in the Atlantic swing over decades. A warming climate is a further question that a count of storms cannot settle.

The share of major hurricanes falling in the late August and September window was ${windowShare("major", PERIODS[0])}% in the first period, ${windowShare("major", PERIODS[1])}% in the second and ${windowShare("major", PERIODS[2])}% in the third.

## How much of the season is left

The same record can be read forward. This table shows the share of each group that had yet to reach its strength on a given date, counting that day and everything after it.

${remainingTable}

On August 1, two months into the official season, ${remaining("major", "08-01")}% of major hurricanes were still to come. Even on October 1, ${remaining("major", "10-01")}% were. These shares add up all ${YEARS} seasons, so they describe the long run and are not a forecast for one year.

## What this means for planning

Being ready by June 1 is sensible, because a storm can arrive at any point in the season and before it. The record also shows that the strongest storms bunch up later. A quiet June and July are no guarantee of a quiet September.

For households, that argues for checking supplies, insurance and evacuation plans early and keeping them current through November 30.

## What these figures cannot tell us

They describe storms anywhere in the Atlantic basin, not landfalls. Many strong hurricanes never reach a coast, and weak storms can cause severe flooding. Timing at sea does not measure the risk to a particular town.

Wind speed is also only one hazard. Rain, storm surge and tornadoes do not follow the category scale closely.

Older entries carry more uncertainty than recent ones, since instruments have improved. The National Hurricane Center also revises past storms when new analysis warrants it.

## How this was built

A script reads the HURDAT2 Atlantic file covering 1851 to ${LAST_YEAR}, keeps storms from ${FIRST_YEAR}, and records the first time each reached 34, 64 and 96 knots while classed as a storm or hurricane. Every number and chart here comes from that list. The file was retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[HURDAT2]: National Hurricane Center — Atlantic hurricane database (HURDAT2) https://www.nhc.noaa.gov/data/
[NHC-Climo]: National Hurricane Center — Tropical cyclone climatology https://www.nhc.noaa.gov/climo/
`.trim();

export const post: Post = {
  id: "l2-atlantic-hurricane-season-timing",
  slug: "major-atlantic-hurricanes-cluster-in-six-weeks",
  title: "Two Thirds of Major Atlantic Hurricanes Reach That Strength in Six Weeks",
  excerpt: `From ${FIRST_YEAR} to ${LAST_YEAR}, ${pct(inWindow("major"), total("major"))}% of major hurricanes got there between August 20 and September 30.`,
  content,
  category: "Global Systems",
  themeId: "measurement-science",
  imageUrl: "/images/global-systems-major-atlantic-hurricanes-cluster-in-six-weeks-hero.png",
  imageAlt: "Atlantic storms through the year, rising to a sharp peak in late August and September",
  publishedAt: "2026-12-23",
  visualization: "l2-hurricane-season",
  format: "data-story",
  tags: ["hurricanes", "Atlantic", "NOAA", "weather", "preparedness"],
  keyPoints: [
    `${pct(inWindow("major"), total("major"))}% of major hurricanes first reached that strength between August 20 and September 30.`,
    `The same window holds ${pct(inWindow("named"), total("named"))}% of named storms.`,
    `No major hurricane since ${FIRST_YEAR} reached that strength outside June to November.`,
    `${num(noMajor)} of ${YEARS} seasons had no major hurricane.`,
  ],
};
