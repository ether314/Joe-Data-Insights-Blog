import type { Post } from "@/types/post";
import { ADDRESSES, ANNUAL, BANDS, BY_BOROUGH, BY_CHANNEL, BY_TYPE, FOCUS_YEAR, TOP_ADDRESS, WEEK } from "../noise-complaints.data";
import { claim, mdTable, num, share } from "./util";

const year = (y: number) => ANNUAL.find((a) => a.year === y)!;
const rest = (y: number) => year(y).total - year(y).top1;
const now = year(FOCUS_YEAR);
const nextYear = FOCUS_YEAR + 1;
const pick = <T extends { year: number }>(rows: T[], y: number) => rows.find((r) => r.year === y)!;
const boroughAll = pick(BY_BOROUGH.all, FOCUS_YEAR);
const boroughRest = pick(BY_BOROUGH.withoutTop, FOCUS_YEAR);
const BOROUGHS = [["BRONX", "Bronx"], ["BROOKLYN", "Brooklyn"], ["MANHATTAN", "Manhattan"], ["QUEENS", "Queens"], ["STATEN ISLAND", "Staten Island"]] as const;
const rank = (row: Record<string, number>, key: string) => [...BOROUGHS].sort((a, b) => row[b[0]] - row[a[0]]).findIndex((b) => b[0] === key) + 1;
const phoneShare = (row: Record<string, number> & { year: number }) => share(row.PHONE, row.PHONE + row.ONLINE + row.MOBILE + row.Other);
const top1Complaints = share(ADDRESSES.top1.complaints, ADDRESSES.located);
const top1Without = share(ADDRESSES.top1.complaints - ADDRESSES.max, ADDRESSES.located - ADDRESSES.max);
const over1000 = BANDS.at(-1)!;
const week = WEEK.withoutTop;
const weekTotal = week.flat().reduce((a, b) => a + b, 0);
const byDay = week.map((d) => d.reduce((a, b) => a + b, 0));
const byHour = Array.from({ length: 24 }, (_, h) => week.reduce((s, d) => s + d[h], 0));
const night = share([22, 23, 0, 1, 2, 3].reduce((s, h) => s + byHour[h], 0), weekTotal);
const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const types = pick(BY_TYPE.withoutTop, FOCUS_YEAR);

const TYPE_LABELS = [["Noise - Residential", "Residential"], ["Noise - Street/Sidewalk", "Street or sidewalk"], ["Noise - Commercial", "Commercial"], ["Noise", "General"], ["Noise - Vehicle", "Vehicle"], ["Other", "Everything else"]] as const;
const typeTable = mdTable(
  ["Kind of complaint", "2010", "2019", `${FOCUS_YEAR}`],
  TYPE_LABELS.map(([key, label]) => [label, ...[2010, 2019, FOCUS_YEAR].map((y) => num(pick(BY_TYPE.withoutTop, y)[key]))]),
);
const growth = (from: number, to: number) => Math.round((100 * (to - from)) / from);
const topTenTable = mdTable(
  ["Year", "Ten busiest addresses", "Share of all noise complaints"],
  [2010, 2015, 2019, 2020, 2022, 2024, FOCUS_YEAR].map((y) => [y, num(year(y).top10), `${share(year(y).top10, year(y).total)}%`]),
);
const borough2019 = pick(BY_BOROUGH.withoutTop, 2019);
const growthTable = mdTable(
  ["Borough", "2019", `${FOCUS_YEAR}`, "Change"],
  BOROUGHS.map(([key, label]) => [label, num(borough2019[key]), num(boroughRest[key]), `+${growth(borough2019[key], boroughRest[key])}%`]),
);

const channel2010 = pick(BY_CHANNEL.all, 2010);
const online2010 = share(channel2010.ONLINE, year(2010).total);

claim(BOROUGHS.every(([key]) => boroughRest[key] > borough2019[key] && boroughAll[key] > pick(BY_BOROUGH.all, 2019)[key]), "every borough grew from 2019, with or without");
claim(year(2019).topBorough === "QUEENS" && now.topBorough === "BRONX", "boroughs of the removed addresses");
claim(rest(2020) > rest(FOCUS_YEAR) && rest(2021) > rest(FOCUS_YEAR), "2020 and 2021 outrank the focus year without top addresses");
claim(channel2010.Other > 5 * channel2010.ONLINE && channel2010.MOBILE === 0, "2010 non-phone complaints mostly lack a channel");
claim(year(FOCUS_YEAR).top10 / year(FOCUS_YEAR).total > 0.15 && year(2010).top10 / year(2010).total < 0.03, "top ten share rose sharply");
claim(ANNUAL.every((a) => a.year === FOCUS_YEAR || a.total < now.total), "focus year has the most complaints");
claim(TOP_ADDRESS.borough === "BRONX" && TOP_ADDRESS.complaints === now.top1, "top address is in the Bronx");
claim(now.top1 / now.total > 1 / 8 && now.top1 / now.total < 1 / 7, "nearly one in seven");
claim(TOP_ADDRESS.laterYear === 0, "no complaints there the following year");
claim(rest(nextYear) > rest(FOCUS_YEAR), "without each year's top address, the next year has already passed the focus year");
claim(rank(boroughAll, "BRONX") === 1 && rank(boroughRest, "BRONX") === 3, "Bronx falls from first to third");
claim(Math.min(byDay[0], byDay[6]) > Math.max(...byDay.slice(1, 6)), "weekends outrank every weekday");
claim(byHour.indexOf(Math.max(...byHour)) === 22 && byHour.indexOf(Math.min(...byHour)) === 5, "peak and quietest hours");

const yearTable = mdTable(
  ["Year", "All noise complaints", "Biggest single address", "Without it"],
  [2010, 2015, 2019, 2020, 2021, 2022, 2024, FOCUS_YEAR, nextYear].map((y) => [y === nextYear ? `${y} (to early Dec 22)` : y, num(year(y).total), num(year(y).top1), num(rest(y))]),
);
const bandTable = mdTable(
  ["Complaints at an address", "Addresses", "Complaints"],
  BANDS.map((b) => [b.label, num(b.addresses), num(b.complaints)]),
);
const boroughTable = mdTable(
  ["Borough", "All complaints", "Without the biggest address"],
  BOROUGHS.map(([key, label]) => [label, num(boroughAll[key]), num(boroughRest[key])]),
);

const content = `
New York City's 311 system logged ${num(now.total)} noise complaints in ${FOCUS_YEAR}, more than in any other year since at least 2010. ${num(now.top1)} of them, nearly one in seven, were logged against a single address in the Bronx.

## One address, one kind of complaint

At that address, ${num(TOP_ADDRESS.loudMusic)} of the ${num(TOP_ADDRESS.complaints)} complaints were recorded as "Loud Music/Party", and ${num(TOP_ADDRESS.mobile)} arrived through the mobile app. They were not spread evenly: ${num(TOP_ADDRESS.monthly[0])} came in January, ${num(TOP_ADDRESS.monthly[4])} in May and ${num(TOP_ADDRESS.monthly[11])} in December. The dataset shows none at the same address in ${nextYear}.

The records do not say who filed these complaints, how many people did, or what was happening there. We have not tried to find out, and we do not publish the address.

## The record depends on it

A single location this large can change what the city's total appears to say. The last column removes whichever address drew the most complaints that year.

${yearTable}

With everything included, ${FOCUS_YEAR} is the peak and ${nextYear} looks like a sharp retreat. Without each year's biggest address, ${nextYear} had already passed ${FOCUS_YEAR} with more than a week still to run: ${num(rest(nextYear))} against ${num(rest(FOCUS_YEAR))}.

Nor is ${FOCUS_YEAR} the record once those addresses are removed: 2020 and 2021 were both higher. The longer rise does not go away. Complaints were far higher in the 2020s than in the 2010s either way, with a large jump in 2020, the year the pandemic began.

## A few addresses, a large share

Noise complaints in ${FOCUS_YEAR} named ${num(ADDRESSES.total)} distinct addresses. The busiest 1% of them accounted for ${top1Complaints}% of all complaints that had an address, or ${top1Without}% if the biggest one is set aside.

${bandTable}

${num(ADDRESSES.once)} addresses appear exactly once. ${over1000.addresses} appear more than 1,000 times each, and together they drew ${num(over1000.complaints)} complaints.

## Concentration is new at this scale

The ten busiest addresses are a small fixed number, so their share shows how much a handful of places can move the total.

${topTenTable}

In 2010 the ten together hardly registered. In the 2020s they have at times carried a sizable slice of the city's figures. Comparing a recent year with one from the early 2010s therefore compares two differently shaped datasets.

## The borough ranking changes

${boroughTable}

On the raw count the Bronx is first by a wide margin. With one address removed it is third, behind Brooklyn and Manhattan.

Every borough logged more noise complaints in ${FOCUS_YEAR} than in 2019. The figures below leave out each year's single busiest address, which was in Queens in 2019 and in the Bronx in ${FOCUS_YEAR}.

${growthTable}

## Which kinds of noise grew

These counts also leave out each year's busiest address.

${typeTable}

Residential complaints remain the largest group, and several kinds have grown alongside them. The labels are the city's own and they shift in use over time, so a change in one category may partly reflect how complaints are sorted.

## When the city complains

Leaving that address out, Saturday and Sunday each drew more complaints than any weekday, with ${num(byDay[6])} on Saturdays and ${num(byDay[0])} on Sundays against ${num(byDay[2])} on Tuesdays over the year. The busiest hour of the day is the one beginning at 10 p.m. and the quietest begins at 5 a.m. The six hours from 10 p.m. to 4 a.m. hold ${night}% of all complaints. Days are counted by the calendar, so a late Saturday party that continues past midnight counts toward Sunday.

The largest category is residential noise, with ${num(types["Noise - Residential"])} complaints, followed by noise in the street or on the sidewalk with ${num(types["Noise - Street/Sidewalk"])}.

## From the telephone to the app

In 2010, ${phoneShare(pick(BY_CHANNEL.all, 2010))}% of noise complaints came by phone. Most of the rest have no channel recorded, and only ${online2010}% were filed online. In ${FOCUS_YEAR}, leaving out the biggest address, it was ${phoneShare(pick(BY_CHANNEL.withoutTop, FOCUS_YEAR))}%. Filing online or in the app takes less effort than a phone call, so part of the long rise may reflect how easy complaining has become. These data cannot say how large that part is.

## What a complaint count is not

It is a count of reports, not a measure of sound. A quiet block with one persistent caller can outrank a loud block where nobody bothers. Repeat reports of one event are counted separately. Addresses are grouped as they are recorded, so spelling differences could split one building into two. And nothing here shows what the police or city agencies did in response.

## Checking a claim built on 311 data

Before repeating that a place has become noisier, ask four things. How many complaints in the total come from its busiest few addresses? Does the trend survive when they are removed? Did the way of filing change over the same period? And is a count of complaints being presented as a count of incidents? Open data makes the first two easy to test: group the records by address and sort.

Anyone comparing neighborhoods, buildings or years with 311 data should check how much of the difference comes from a handful of addresses.

## How this was built

A script queries the 311 service request datasets on NYC Open Data for complaint types beginning with "Noise", from 2010 into the early hours of December 22, 2026. It counts complaints by year, type, channel, borough, hour and address. Address text is used only to group and count, and none is stored. The article's figures and charts are generated from those counts, retrieved on December 23, 2026.

Sources:
[NYC-311]: NYC Open Data — 311 Service Requests from 2020 to present https://data.cityofnewyork.us/d/erm2-nwe9
[NYC-311-2010]: NYC Open Data — 311 Service Requests from 2010 to 2019 https://data.cityofnewyork.us/d/76ig-c548
`.trim();

export const post: Post = {
  id: "l2-new-york-noise-complaints",
  slug: "new-york-noise-complaints-one-address",
  title: "One Address Drew Nearly One in Seven of New York's Noise Complaints",
  excerpt: `New York logged ${num(now.total)} noise complaints in ${FOCUS_YEAR}. ${num(now.top1)} were about a single Bronx address, enough to change the record, the trend and the borough ranking.`,
  content,
  category: "Real Estate",
  themeId: "measurement-science",
  imageUrl: "/images/real-estate-new-york-noise-complaints-one-address-hero.png",
  imageAlt: `Yearly New York noise complaints with the share from each year's single busiest address highlighted`,
  publishedAt: "2026-12-23",
  visualization: "l2-noise-complaints",
  format: "data-story",
  tags: ["New York City", "311", "noise", "open data", "measurement"],
  keyPoints: [
    `${num(now.top1)} of ${num(now.total)} noise complaints in ${FOCUS_YEAR} were about one Bronx address.`,
    `Without each year's biggest address, ${nextYear} had already passed ${FOCUS_YEAR} by December 22.`,
    `The busiest 1% of addresses drew ${top1Complaints}% of complaints.`,
    "Without that one address, the Bronx falls from first borough to third.",
  ],
};
