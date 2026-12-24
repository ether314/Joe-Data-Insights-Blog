import type { Post } from "@/types/post";
import { CURRENT_HAS_NOTE, RETRIEVED } from "../screenings.data";
import { ANNOUNCED, BUSIEST, change, inYear, LAST, MONTHS, sameWeekday, thanksgiving, toDate, total, WEEKDAYS, weekdayAverage, YEAR, YEARS } from "../screenings";
import { claim, mdTable, monthDay, num } from "./util";

const NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const millions = (v: number) => `${(v / 1e6).toFixed(1)} million`;
const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(1)}%`;
const day = (iso: string) => `${monthDay(iso)}, ${iso.slice(0, 4)}`;
const weekdayName = (iso: string) => WEEKDAYS[(new Date(`${iso}T00:00:00Z`).getUTCDay() + 6) % 7];

const nowTotal = toDate(YEAR);
const before = toDate(YEAR - 1);
const drop = change(nowTotal, before);
const daysLeft = (Date.parse(`${YEAR}-12-31`) - Date.parse(LAST)) / 86400000;
const neededPerDay = (total(YEAR - 1) - nowTotal) / daysLeft;
const lastStretch = (total(YEAR - 1) - before) / daysLeft;
const record = BUSIEST[0];
const ownBest = inYear(YEAR).reduce((a, b) => (b[1] > a[1] ? b : a));
const rankOfBest = 1 + BUSIEST.findIndex(([d]) => d === ownBest[0]);
const over3 = (y: number) => inYear(y).filter(([, v]) => v >= 3e6).length;
const matched = sameWeekday(`${YEAR}-01-01`, LAST);
const thanks = YEARS.map(thanksgiving);
const lowerMonths = MONTHS.filter((m) => m.month >= 5 && m.month <= 10 && m.now < m.before).length;
const worst = [...MONTHS].filter((m) => m.month < 12).sort((a, b) => change(a.now, a.before) - change(b.now, b.before))[0];

const revision = Math.max(...ANNOUNCED.map((a) => change(a.archived, a.announced)));
// The 2026 update that would bring the needed daily figure down to the record.
const closing = change(total(YEAR - 1) - daysLeft * record[1], nowTotal);
const withoutLeapDay = change(toDate(YEAR - 1), toDate(YEAR - 2) - inYear(YEAR - 2).find(([d]) => d.endsWith("-02-29"))![1]);
const announcedTable = mdTable(
  ["Day", "Announced at the time", "In the archive now", "Difference"],
  ANNOUNCED.map((a) => [day(a.date), num(a.announced), num(a.archived), `+${change(a.archived, a.announced).toFixed(3)}%`]),
);
const yearTable = mdTable(
  ["Year", `January 1 to ${monthDay(LAST)}`, "Change", "Full year"],
  YEARS.map((y) => [String(y), millions(toDate(y)), y === YEARS[0] ? "–" : signed(change(toDate(y), toDate(y - 1))), y === YEAR ? "not complete" : millions(total(y))]),
);
const monthTable = mdTable(
  ["Month", String(YEAR - 1), String(YEAR), "Change"],
  MONTHS.map((m) => [m.month === 12 ? `${NAMES[11]} 1–${Number(LAST.slice(8))}` : NAMES[m.month - 1], millions(m.before), millions(m.now), signed(change(m.now, m.before))]),
);
const spans: [string, string, string][] = [
  ["January to April", `${YEAR}-01-01`, `${YEAR}-04-30`],
  ["May to October", `${YEAR}-05-01`, `${YEAR}-10-31`],
  [`November 1 to ${monthDay(LAST)}`, `${YEAR}-11-01`, LAST],
  ["Whole period", `${YEAR}-01-01`, LAST],
];
const matchedTable = mdTable(["Period", `Change against the same weekdays of ${YEAR - 1}`], spans.map(([name, a, b]) => [name, signed(sameWeekday(a, b))]));
const busyTable = mdTable(["Date", "Day", "Screened"], BUSIEST.slice(0, 8).map(([d, v]) => [day(d), weekdayName(d), num(v)]));
const thanksTable = mdTable(
  ["Year", "Wednesday before", "Thanksgiving Day", "Sunday after"],
  thanks.map((t) => [String(t.year), millions(t.wednesday), millions(t.thursday), millions(t.sunday)]),
);
const weekTable = mdTable(
  ["Day of week", "2019 average", `${YEAR - 1} average`, `${YEAR} average`],
  WEEKDAYS.map((name, i) => [name, ...[2019, YEAR - 1, YEAR].map((y) => millions(weekdayAverage(y, i)))]),
);

claim(YEAR === 2026 && LAST >= "2026-12-22", "2026 readings through at least December 22");
claim(drop < 0 && YEARS.slice(2, -1).every((y) => total(y) > total(y - 1)) && total(2020) < total(2019), "first annual drop since 2020");
claim(neededPerDay > record[1], "gap cannot close without unprecedented days");
claim(matched < 0, "drop holds on matching weekdays");
claim(lowerMonths === 6, "every month May to October was lower");
claim(worst.month === 8, "August fell the most among complete months");
claim(rankOfBest > 1 && record[0] === `${YEAR - 1}-11-30`, "record day was in 2025");
claim(nowTotal > toDate(2019), "still above 2019");
claim(!CURRENT_HAS_NOTE, "current-year page still lacks the archive note");
claim(ANNOUNCED.every((a) => a.archived > a.announced) && revision < 0.03 && closing > 10 * revision, "archive updates are far smaller than the gap");

const content = `
Transportation Security Administration checkpoints screened ${millions(nowTotal)} people from January 1 to ${day(LAST)}. That is ${Math.abs(drop).toFixed(1)}% fewer than over the same dates of ${YEAR - 1}.

It would be the first annual fall since 2020. The 2026 counts are the agency's current figures, which may not yet include everything the archived years do, as explained below. To match ${YEAR - 1}, checkpoints would need about ${millions(neededPerDay)} people a day for the rest of December, more than on any day in this data.

## Year by year

${yearTable}

2020 and 2024 include February 29, so their totals cover one more day. Without it, ${YEAR - 1} was ${withoutLeapDay.toFixed(1)}% above ${YEAR - 2} over the same dates.

Screening collapsed in 2020, then rose every year through ${YEAR - 1}. The ${YEAR} total to date is still ${change(nowTotal, toDate(2019)).toFixed(1)}% above the same dates of 2019.

So this is a small step back from a high level, not a return to pandemic conditions.

## Could the year still finish higher?

The last ${daysLeft} days of ${YEAR - 1} averaged ${millions(lastStretch)} screenings a day. If the same days of ${YEAR} matched that, the year would end below ${YEAR - 1}.

To draw level they would have to average ${millions(neededPerDay)}. The busiest single day in the data reached ${millions(record[1])}.

## When it turned

${monthTable}

The year began ahead of ${YEAR - 1}. Every month from May through October came in lower.

${NAMES[worst.month - 1]} had the largest fall among complete months, at ${signed(change(worst.now, worst.before))}.

## A calendar check

${matchedTable}

Air travel differs sharply by day of the week, so two Januaries with different numbers of Sundays are not quite comparable. This table compares each day with the day 52 weeks earlier.

On that basis the period is down ${Math.abs(matched).toFixed(1)}%. The broad pattern is the same: ahead from January to April taken together, behind from May.

## The busiest days

${busyTable}

The busiest day in the data is ${day(record[0])}, with ${num(record[1])} people. The busiest day of ${YEAR} so far was ${monthDay(ownBest[0])}, with ${num(ownBest[1])}.

Days of three million or more numbered ${over3(YEAR - 1)} in ${YEAR - 1} and ${over3(YEAR)} so far in ${YEAR}.

## Thanksgiving

${thanksTable}

The Sunday after Thanksgiving is often among the busiest days of a year, while Thanksgiving Day itself is quiet. ${YEAR}'s Sunday fell short of the ${YEAR - 1} figure.

## The weekly rhythm

${weekTable}

Friday, Sunday and Thursday are usually heavy days, and Tuesday, Wednesday and Saturday lighter ones. ${YEAR} keeps that shape. The 2019 and ${YEAR - 1} averages cover full years, while ${YEAR} runs through ${monthDay(LAST)}.

## What the number counts

Each figure is a count of screenings at checkpoints that day. The archived years include crew members who pass through as Known Crewmembers, so the totals are not travelers only.

It is also not the number of different people: someone who flies out and back is usually counted twice.

It is also not the number of flights or seats. A passenger connecting between two domestic flights generally stays inside security and is not screened again.

## Are ${YEAR} and ${YEAR - 1} counted the same way?

The agency's archive pages say they were updated to include Known Crewmembers and travelers on later flights. The ${YEAR} page carries no such note, so its figures may still rise.

To see how much an update has mattered before, compare record counts reported at the time with the archive.

${announcedTable}

Both differences are tiny beside a fall of ${Math.abs(drop).toFixed(1)}%. Suppose all ${daysLeft} remaining days equaled the record. The year would still draw level only if the ${YEAR} count so far were revised up by ${closing.toFixed(1)}%.

Two record days do not prove that every day is revised this little. It is the main reason to read the ${YEAR} figures as current rather than final.

## What the data does not say

These counts do not show why screening fell. Ticket prices, the number of seats airlines offered, weather and disruptions in either year could all matter.

Testing those would need other data. A comparison with a single unusual month in the earlier year can also flatter or hurt the later one.

## How to read a travel record

A record day and a record year are different things. A single holiday Sunday can set a high while the year as a whole runs behind.

Check the comparison dates too. A year-to-date figure should be set against the same stretch of the earlier year, not its full total.

## What would change this account

A much larger update to the ${YEAR} counts than those above would change the picture. A small one could still reorder days that are close together.

The full-year figure will be known once December's last days are posted. Until then, every ${YEAR} number here runs through ${monthDay(LAST)}.

## How this was built

A script downloads the daily counts for each year from 2019 and checks that no day is missing. All totals and changes are calculated from those counts. The two announced figures come from the news reports listed below. Data retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[TSA-Volumes]: Transportation Security Administration — TSA checkpoint travel numbers https://www.tsa.gov/travel/passenger-volumes
${YEARS.slice(0, -1).map((y) => `[TSA-${y}]: Transportation Security Administration — ${y} TSA checkpoint travel numbers https://www.tsa.gov/travel/passenger-volumes/${y}`).join("\n")}
${ANNOUNCED.map((a) => `[NEWS-${a.date.slice(0, 4)}]: ${a.outlet} — ${a.title} ${a.url}`).join("\n")}
`.trim();

export const post: Post = {
  id: "l2-screenings",
  slug: "us-airport-screenings-fell-in-2026-first-drop-since-2020",
  title: "U.S. Airport Screenings Are Set to Fall in 2026, a First Since 2020",
  excerpt: `${millions(nowTotal)} screenings through ${monthDay(LAST)}, down ${Math.abs(drop).toFixed(1)}% from the same dates of ${YEAR - 1}. The gap is too large to close by year-end.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-us-airport-screenings-fell-in-2026-first-drop-since-2020-hero.png",
  imageAlt: "Monthly change in U.S. airport checkpoint screenings, 2026 against 2025",
  publishedAt: "2026-12-24",
  visualization: "l2-screenings",
  format: "data-story",
  tags: ["air travel", "TSA", "airports", "holidays", "transportation"],
  keyPoints: [
    `${millions(nowTotal)} screened through ${monthDay(LAST)}, ${signed(drop)} on ${YEAR - 1}.`,
    "Every month from May through October was lower than a year earlier.",
    `Busiest day in the data: ${day(record[0])}.`,
    `Still ${change(nowTotal, toDate(2019)).toFixed(1)}% above 2019 for the same dates.`,
  ],
};
