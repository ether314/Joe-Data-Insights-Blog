import type { Post } from "@/types/post";
import { AIRPORTS, CARRIERS, CAUSE_NAMES, HOURS, MONTH_HOUR, RETRIEVED, TOTAL, WEEKDAYS, YEAR } from "../flight-delays.data";
import { CARRIER_NAMES } from "../carrier-names";
import { claim, mdTable, num } from "./util";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hour = (h: number) => HOURS.find((x) => x.hour === h)!;
const clock = (h: number) => `${h % 12 || 12} ${h < 12 ? "a.m." : "p.m."}`;
const busy = HOURS.filter((h) => h.hour >= 5);
const best = busy.reduce((a, b) => (b.latePct! < a.latePct! ? b : a));
const worst = busy.reduce((a, b) => (b.latePct! > a.latePct! ? b : a));
const ratio = TOTAL.evening.latePct! / TOTAL.morning.latePct!;
const share = (h: number) => Math.round(hour(h).lateAircraftShare!);
const whole = (v: number | null) => Math.round(v!);

const bestDay = WEEKDAYS.reduce((a, b) => (b.latePct! < a.latePct! ? b : a));
const worstDay = WEEKDAYS.reduce((a, b) => (b.latePct! > a.latePct! ? b : a));
const eveningHour = 18;
const byMonth = MONTH_HOUR.map((row, i) => ({ month: MONTHS[i], evening: row[eveningHour]!, morning: row[6]! }));
const worstEvening = byMonth.reduce((a, b) => (b.evening > a.evening ? b : a));
const bestEvening = byMonth.reduce((a, b) => (b.evening < a.evening ? b : a));

const top = AIRPORTS.slice(0, 10);
const smallestGap = AIRPORTS.reduce((a, b) => (b.eveningPct! - b.morningPct! < a.eveningPct! - a.morningPct! ? b : a));
const widestGap = AIRPORTS.reduce((a, b) => (b.eveningPct! - b.morningPct! > a.eveningPct! - a.morningPct! ? b : a));
const city = (a: (typeof AIRPORTS)[number]) => `${a.city!.split(",")[0]} (${a.code})`;

claim(ratio > 2.5 && ratio < 2.8, "evening late share is more than two and a half times the morning share");
claim(AIRPORTS.length === 40 && AIRPORTS.every((a) => a.eveningPct! > a.morningPct!), "evening is worse at all forty busiest airports");
claim(CARRIERS.every((c) => c.eveningPct! > c.morningPct!), "evening is worse at every reporting airline");
claim(best.hour === 5 && worst.hour === 19, "5 a.m. is the best busy hour and 7 p.m. the worst");
claim(share(5) < 20 && share(20) > 45, "late-arriving aircraft grows from a small to about half of delay minutes");
claim(TOTAL.evening.cancelledPct! > TOTAL.morning.cancelledPct!, "evening flights were cancelled more often");
claim(TOTAL.evening.late60Pct! > 3 * TOTAL.morning.late60Pct!, "hour-long delays are more than three times as common");
claim([...byMonth].sort((a, b) => b.evening - a.evening).slice(0, 2).map((m) => m.month).sort().join() === "July,June", "June and July had the worst evenings");
claim(hour(23).latePct! < hour(21).latePct! && hour(21).latePct! < worst.latePct!, "the late share eases at night");
claim(worstEvening.month === "July" && byMonth.every((m) => m.evening > m.morning), "July evenings worst; every month worse in the evening");

const hourTable = mdTable(
  ["Scheduled departure", "Flights", "Late 15+ minutes", "Late 60+ minutes", "Cancelled"],
  [5, 7, 9, 11, 13, 15, 17, 19, 21].map((h) => [clock(h), num(hour(h).flights), `${hour(h).latePct}%`, `${hour(h).late60Pct}%`, `${hour(h).cancelledPct}%`]),
);
const airportTable = mdTable(
  ["Airport", "All day", "Morning", "Evening"],
  top.map((a) => [city(a), `${a.latePct}%`, `${a.morningPct}%`, `${a.eveningPct}%`]),
);
const causeTable = mdTable(
  ["Reported cause", "5 a.m.", "12 p.m.", "7 p.m."],
  CAUSE_NAMES.map((name, i) => [name, hour(5).causes[i].toFixed(1), hour(12).causes[i].toFixed(1), hour(19).causes[i].toFixed(1)]),
);

claim(CARRIERS.every((c) => CARRIER_NAMES[c.code]), "every airline code has a name");
const airlineTable = mdTable(
  ["Airline", "Flights", "All day", "Morning", "Evening"],
  CARRIERS.map((c) => [CARRIER_NAMES[c.code], num(c.flights), `${c.latePct}%`, `${c.morningPct}%`, `${c.eveningPct}%`]),
);

const content = `
In ${YEAR}, U.S. domestic flights scheduled to leave between 5 and 9 a.m. arrived late ${TOTAL.morning.latePct}% of the time. For flights scheduled between 5 and 9 p.m. the figure was ${TOTAL.evening.latePct}%. The data cover ${num(TOTAL.flights)} scheduled flights from the ${num(CARRIERS.length)} airlines in the Bureau of Transportation Statistics' Reporting Carrier on-time file.

## What counts as late

The Bureau of Transportation Statistics considers a flight delayed when it arrives 15 or more minutes after its scheduled time. This article uses that line. Cancelled and diverted flights have no arrival delay, so they are counted separately and are not in the late share.

The hour is the scheduled departure time at the origin airport, in local time. A flight listed for 6 p.m. counts as a 6 p.m. flight even if it left at 9.

## The climb through the day

${hourTable}

From 5 a.m. on, the best hour was ${clock(best.hour)}, at ${best.latePct}% late, and the worst was ${clock(worst.hour)}, at ${worst.latePct}%. Long delays grew even faster. A morning flight arrived an hour or more late ${TOTAL.morning.late60Pct}% of the time, and an evening flight ${TOTAL.evening.late60Pct}%.

Cancellations were also more common later: ${TOTAL.evening.cancelledPct}% of evening departures against ${TOTAL.morning.cancelledPct}% of morning ones.

The share eased late at night, to ${hour(21).latePct}% for ${clock(21)} departures and ${hour(23).latePct}% for ${clock(23)} departures.

## Delays that travel with the plane

For late flights, airlines report how many minutes belong to each of five causes. The table shows those minutes averaged over all completed flights at three departure times.

${causeTable}

One cause changes the most. "Late-arriving aircraft" means delay carried over from an earlier flight by the same plane. It made up ${share(5)}% of reported delay minutes for 5 a.m. departures and ${share(20)}% for 8 p.m. departures. A plane often flies several trips in a day, so a problem in the morning can still be there at night.

The causes are what airlines report, and the labels need care. The weather category does not hold every weather problem. Some weather delay is counted under the national aviation system, which also covers things such as heavy traffic and closed runways.

## Every one of the busiest airports

${airportTable}

At all ${num(AIRPORTS.length)} of the busiest departure airports, evening flights were late more often than morning flights. The gap was widest at ${city(widestGap)}, from ${widestGap.morningPct}% to ${widestGap.eveningPct}%, and narrowest at ${city(smallestGap)}, from ${smallestGap.morningPct}% to ${smallestGap.eveningPct}%.

## Airlines differ, but each runs later at night

${airlineTable}

The airline here is the one that operated the flight. Several of these are regional carriers that fly under a larger airline's name, so the name on a ticket may not be the name in this table. The Delta, American, United and Alaska rows do not include all the flights that regional partners flew under their names.

Do not read the all-day column as a simple ranking of quality. Airlines serve different airports, fly at different hours and build their schedules differently. An airline concentrated at crowded hubs faces conditions that another may not. What the table does show is that the gap between morning and evening appears in every row.

## June and July evenings were the hardest

For 6 p.m. departures, ${worstEvening.month} was the worst month, with ${worstEvening.evening}% arriving late, and ${bestEvening.month} the best, with ${bestEvening.evening}%. In every month, 6 p.m. departures were late more often than 6 a.m. departures.

The day of the week matters less than the hour. ${DAYS[bestDay.day - 1]} was the best day, at ${bestDay.latePct}% late, and ${DAYS[worstDay.day - 1]} the worst, at ${worstDay.latePct}%.

## What a traveler can do with this

If a trip allows a choice, an early departure has been much more likely to arrive on time. That matters most before something that cannot wait, such as a cruise departure or a wedding, and when a missed connection would strand you.

It is a tendency, not a promise. About ${whole(TOTAL.morning.latePct)} in 100 morning flights still arrived late, and most completed evening flights, about ${100 - whole(TOTAL.evening.latePct)} in 100, were not late. Check the record of the specific route where you can.

## What these figures cannot tell us

They describe one year. ${YEAR} included a 43-day federal government shutdown in the autumn, and any single year has its own weather.

They also do not prove that moving a particular flight earlier would make it punctual. Routes, airports and airlines differ between morning and evening. The pattern holding at every large airport and airline makes the mix an unlikely whole explanation, but this analysis does not separate the effects.

The figures cover domestic flights in the Reporting Carrier file only. International flights are absent. So are flights by some regional operators, such as Endeavor and Horizon, which appear in the Bureau's separate Marketing Carrier file. Totals there, and in the Bureau's published summaries, will differ.

Lateness here is measured against the schedule, and the figures do not show how much spare time each schedule builds in.

## How this was built

A script downloads the Bureau's monthly on-time files for ${YEAR}, reads every flight, and groups them by scheduled departure hour, month, weekday, airport and airline. Morning means scheduled departures from 5:00 to 8:59 and evening from 17:00 to 20:59. The article's figures and charts are generated from that result, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[BTS-Data]: Bureau of Transportation Statistics — Reporting Carrier On-Time Performance https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD
[BTS-Causes]: Bureau of Transportation Statistics — Airline On-Time Statistics and Delay Causes https://www.transtats.bts.gov/ot_delay/ot_delaycause1.asp
`.trim();

export const post: Post = {
  id: "l2-us-flight-delays-by-departure-hour",
  slug: "us-flight-delays-by-departure-hour-2025",
  title: `In ${YEAR}, Evening Flights Ran Late Over Two and a Half Times as Often as Morning Ones`,
  excerpt: `Arrivals were late for ${TOTAL.morning.latePct}% of 5 to 9 a.m. departures and ${TOTAL.evening.latePct}% of 5 to 9 p.m. departures, and the gap appeared at all ${AIRPORTS.length} of the busiest airports.`,
  content,
  category: "Transport & Logistics",
  themeId: "measurement-science",
  imageUrl: "/images/transport-logistics-us-flight-delays-by-departure-hour-2025-hero.png",
  imageAlt: "Share of U.S. domestic flights arriving late rising through the day by departure hour",
  publishedAt: "2026-12-23",
  visualization: "l2-flight-delays",
  format: "data-story",
  tags: ["flight delays", "airlines", "airports", "travel", "Bureau of Transportation Statistics"],
  keyPoints: [
    `${TOTAL.morning.latePct}% of morning departures arrived late, against ${TOTAL.evening.latePct}% of evening departures.`,
    `Delay carried over from earlier flights grew from ${share(5)}% of minutes at 5 a.m. to ${share(20)}% at 8 p.m.`,
    `The evening was worse at all ${AIRPORTS.length} of the busiest airports and at every reporting airline.`,
    `${worstEvening.month} evenings were the worst of ${YEAR}.`,
  ],
};
