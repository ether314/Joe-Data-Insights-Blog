import type { Post } from "@/types/post";
import { AGE, AGE_GROUPS, HELD, ISSUED, RETRIEVED, WOMEN } from "../pilots.data";
import { claim, mdTable, num } from "./util";

const at = <T extends { year: number }>(rows: T[], year: number) => rows.find((r) => r.year === year)!;
const last = HELD[HELD.length - 1];
const base = at(HELD, 2016);
const nonStudent = (year: number) => at(HELD, year).all - at(HELD, year).student;
const change = (a: number, b: number) => Math.round(100 * (b / a - 1));
const signed = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}%`;
const studentShare = Math.round((100 * (last.student - base.student)) / (last.all - base.all));
const womenShare = (year: number) => (100 * at(WOMEN, year).all) / at(HELD, year).all;
const womenNonStudent = (year: number) => (100 * (at(WOMEN, year).all - at(WOMEN, year).student)) / nonStudent(year);
const pct = (v: number) => `${v.toFixed(1)}%`;
const issued = (year: number) => at(ISSUED, year);
const issuedNow = issued(last.year);
const peakAirline = ISSUED.reduce((a, b) => (b.airline > a.airline ? b : a));
const firstAge = AGE[0];
const lastAge = AGE[AGE.length - 1];
const young = AGE_GROUPS.filter((g) => ["14-15", "16-19", "20-24", "25-29"].includes(g.age)).reduce((a, g) => a + g.all, 0);
const older = AGE_GROUPS.filter((g) => ["60-64", "65-69", "70-74", "75-79", "80 and over"].includes(g.age)).reduce((a, g) => a + g.all, 0);

const heldTable = mdTable(
  ["End of year", "All pilot certificates", "Student", "Everyone else"],
  [2016, 2018, 2019, 2021, 2023, last.year].map((y) => [String(y), num(at(HELD, y).all), num(at(HELD, y).student), num(nonStudent(y))]),
);
const classTable = mdTable(
  ["Certificate", "Held, 2016", `Held, ${last.year}`, "Change"],
  ([["Student", "student"], ["Private", "private"], ["Commercial", "commercial"], ["Airline transport", "airline"]] as const).map(([label, k]) => [label, num(base[k]), num(last[k]), signed(change(base[k], last[k]))]),
);
const issuedTable = mdTable(
  ["First-time certificates issued", "2017", "2019", "2023", String(last.year)],
  ([["Student", "student"], ["Private", "private"], ["Commercial", "commercial"], ["Airline transport", "airline"]] as const).map(([label, k]) => [label, ...[2017, 2019, 2023, last.year].map((y) => num(issued(y)[k]))]),
);

claim(HELD[0].year === 2016 && last.year === 2025, "held runs 2016 to 2025");
claim(studentShare > 75, "students are most of the growth");
claim(change(nonStudent(2016), nonStudent(last.year)) < 20, "non-students grew slowly");
claim(issuedNow.private > issued(2017).private * 1.8 && issuedNow.commercial > issued(2017).commercial * 1.8, "private and commercial issuances nearly doubled");
claim(peakAirline.year === 2023 && issuedNow.airline < peakAirline.airline, "airline transport issuances fell from the peak");
claim(womenShare(last.year) > womenShare(2016) && womenNonStudent(last.year) > womenNonStudent(2016), "women's share rose both ways");
claim(lastAge.student > firstAge.student && lastAge.all < firstAge.all, "ages");

const content = `
The Federal Aviation Administration counted ${num(last.all)} active pilot certificate holders at the end of ${last.year}. In 2016 it counted ${num(base.all)}. That is ${change(base.all, last.all)}% more.

About ${studentShare}% of the increase is student pilots. Without them the total rose ${change(nonStudent(2016), nonStudent(last.year))}%, from ${num(nonStudent(2016))} to ${num(nonStudent(last.year))}.

## Why 2016 matters

Since April 2016, new student pilot certificates have had no expiration date. The FAA notes that this produces a cumulative increase in the number of students.

The agency counts someone as active if they hold a certificate and a valid medical certificate, with exceptions such as glider pilots. A student certificate that never lapses stays in the count for as long as that test is met, whether or not the person is still taking lessons. The medical certificate does expire: the workbook gives 60 months for students under 40 and 24 months for those 40 or older.

Since 2017, some pilots have also been able to fly under a program called BasicMed without a current FAA medical certificate. The workbook's definition of active does not mention it, so these totals may leave out some people who can legally fly.

So the student figure is not a measure of how many people are learning to fly today. Comparisons of the total across 2016 mix a change in rules with a change in interest.

## Two versions of the total

${heldTable}

The estimate without students grew much more slowly. It is less affected by the 2016 change, so it is the steadier guide to how the number of certificated pilots has moved.

## Held and issued are different questions

It helps to picture the certificates held as the water in a tank and the certificates issued as the water flowing in. The level can rise because more is flowing in, because less is draining out, or both. Ending the expiry of student certificates closed one of the drains.

That is why this article looks at both. The number held answers how many people currently meet the FAA's test for being active. The number issued answers how many people reached a new step in a given year. Neither alone says how many people will go on to fly for a living.

The same issue arises with many kinds of licenses and registrations. When the rules for leaving a list change, the size of the list changes too, even if nobody behaves differently. A sudden or steady rise in a register is a good reason to check how names come off it.

## By type of certificate

${classTable}

A private certificate is the usual one for flying for oneself. A commercial certificate allows pay for some kinds of flying. The airline transport certificate is the highest, and U.S. airlines require it of their pilots, including first officers, some of whom hold a restricted version.

The private, commercial and airline transport rows are the FAA's airplane categories. Sport, recreational, rotorcraft-only and glider-only certificates are not shown.

Each person is counted once, under the highest certificate they hold. A fall in one row can mean that people moved up.

## New certificates tell a different story

${issuedTable}

First-time certificates are a better sign of current activity than the number held. Private and commercial issuances nearly doubled from 2017 to ${last.year}. Those increases are not an effect of student certificates lasting longer.

Airline transport issuances moved differently. They peaked at ${num(peakAirline.airline)} in ${peakAirline.year} and fell to ${num(issuedNow.airline)} in ${last.year}. The table does not say why, and demand for new airline pilots, training costs and rules on required experience could all play a part.

Student issuances rose from ${num(issued(2017).student)} in 2017 to ${num(issuedNow.student)} in ${last.year}, although they were lower than in 2023. Earlier figures are not comparable: until April 2016 the FAA estimated them, and they included renewals.

## Women

Women held ${pct(womenShare(2016))} of all pilot certificates in 2016 and ${pct(womenShare(last.year))} in ${last.year}. Leaving students out of both, the share went from ${pct(womenNonStudent(2016))} to ${pct(womenNonStudent(last.year))}.

The difference between those two measures shows that women are a larger share of students than of certificated pilots. Both measures rose.

## A pipeline with several stages

Flight training usually moves in steps: a student certificate, then a private certificate, then, for those who want to be paid, a commercial certificate and eventually an airline transport certificate. Each step takes further training and testing.

The stages are not a single queue. Some people stop at a private certificate because flying is a pastime. Some arrive with military experience. Some take years between steps. So the number of students in one year cannot be turned into a forecast of airline captains later, and the tables do not follow individuals through the stages.

The dashboard shows each type of first-time certificate separately, which is the closest these tables come to showing movement through the pipeline.

## Age

The average age of all active pilots was ${firstAge.all.toFixed(1)} in ${firstAge.year} and ${lastAge.all.toFixed(1)} in ${lastAge.year}. The average student, by contrast, was older in ${lastAge.year}, at ${lastAge.student.toFixed(1)}, than in ${firstAge.year}, at ${firstAge.student.toFixed(1)}. Rule changes in 2010 and 2016 about how long student certificates last affect this comparison, and students who stay on the books longer may be one reason for the recent rise.

In ${last.year}, ${num(young)} certificate holders were under 30 and ${num(older)} were 60 or older.

## Reading the next headline

When a report says the number of pilots is at a record, ask whether it includes students. When it says interest in flying is surging, look for new certificates issued, not certificates held. And when it discusses an airline pilot shortage, note that the totals include many people who do not fly for a living.

None of these figures counts jobs, hours flown or aircraft. A person with an airline transport certificate and a current medical is counted whether or not they work for an airline.

## Cautions about the data

The FAA labels these figures estimates. They come from its certification records, and definitions have changed over time, including rules in 2016 about paper certificates for some non-pilot categories and the 2002 treatment of glider pilots.

Remote pilot certificates, used to fly drones commercially, are reported separately and are not part of the pilot totals here.

The workbook used here shows certificates held and first-time issuances for 2016 to ${last.year}, so longer comparisons need earlier editions.

## How this was built

A script downloads the FAA's ${last.year} workbook and reads the tables of certificates held, certificates issued and pilot ages. Every number and chart comes from that file, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FAA-Airmen]: Federal Aviation Administration — U.S. Civil Airmen Statistics https://www.faa.gov/data_research/aviation_data_statistics/civil_airmen_statistics
[FAA-Airmen-2025]: Federal Aviation Administration — 2025 Active Civil Airmen Statistics (workbook) https://www.faa.gov/data_research/aviation_data_statistics/civil_airmen_statistics/2025_Active_Civil_Airmen_Statistics_FINAL.xlsx
`.trim();

export const post: Post = {
  id: "l2-pilots",
  slug: "student-certificates-drive-us-pilot-growth",
  title: "Student Certificates Drive Most of the Growth in U.S. Pilot Numbers",
  excerpt: `Pilot certificates rose ${change(base.all, last.all)}% from 2016 to ${last.year}, but ${change(nonStudent(2016), nonStudent(last.year))}% without students, whose certificates stopped expiring.`,
  content,
  category: "Transport & Logistics",
  themeId: "measurement-science",
  imageUrl: "/images/transport-logistics-student-certificates-drive-us-pilot-growth-hero.png",
  imageAlt: "U.S. pilot certificates by year, split into students and all other pilots",
  publishedAt: "2026-12-23",
  visualization: "l2-pilots",
  format: "data-story",
  tags: ["pilots", "aviation", "FAA", "flight training", "labor"],
  keyPoints: [
    `${num(last.all)} active certificate holders at the end of ${last.year}.`,
    `About ${studentShare}% of the increase since 2016 is students.`,
    `First-time private and commercial certificates nearly doubled.`,
    `Women: ${pct(womenShare(last.year))} of all holders, ${pct(womenNonStudent(last.year))} excluding students.`,
  ],
};
