import type { Post } from "@/types/post";
import { ADJUSTED, BY_KIND, RETRIEVED, UNADJUSTED, type Group } from "../ecommerce.data";
import { claim, mdTable, num } from "./util";

const share = (r: { total: number; online: number }) => (100 * r.online) / r.total;
const pct = (v: number) => `${v.toFixed(1)}%`;
const ORDINAL = ["first", "second", "third", "fourth"];
const when = (r: { year: number; quarter: number }) => `the ${ORDINAL[r.quarter - 1]} quarter of ${r.year}`;
const at = (year: number, quarter: number) => ADJUSTED.find((r) => r.year === year && r.quarter === quarter)!;
const first = ADJUSTED[0];
const latest = ADJUSTED[ADJUSTED.length - 1];
const spike = at(2020, 2);
const after = ADJUSTED.filter((r) => r.year > 2020 || (r.year === 2020 && r.quarter > 2));
const low = after.filter((r) => r.year <= 2022).reduce((a, b) => (share(b) < share(a) ? b : a));
const regained = after.find((r) => share(r) > share(spike))!;

const sum = <T,>(rows: T[], f: (r: T) => number) => rows.reduce((a, r) => a + f(r), 0);
const year = (y: number) => {
  const rows = UNADJUSTED.filter((r) => r.year === y);
  return { year: y, quarters: rows.length, total: sum(rows, (r) => r.total), online: sum(rows, (r) => r.online) };
};
const last = year(2025);
const before = year(2019);
const billions = (millions: number) => `$${num(Math.round(millions / 1000))} billion`;
const growth = (a: number, b: number) => Math.round(100 * (b / a - 1));

const kind = (y: number, g: Group) => {
  const rows = BY_KIND.filter((r) => r.year === y);
  return { total: sum(rows, (r) => r.groups[g].total), online: sum(rows, (r) => r.groups[g].online) };
};
const GROUP_NAMES: [Group, string][] = [
  ["nonstore", "Nonstore retailers"],
  ["general", "Clothing and general merchandise"],
  ["home", "Furniture, building materials and electronics"],
  ["other", "Food, health, gasoline, sporting goods and other"],
  ["motor", "Motor vehicles and parts"],
];
const exMotor = (y: number) => {
  const all = year(y);
  const motor = kind(y, "motor");
  return share({ total: all.total - motor.total, online: all.online - motor.online });
};
const q4 = UNADJUSTED.find((r) => r.year === 2025 && r.quarter === 4)!;
const q3 = UNADJUSTED.find((r) => r.year === 2025 && r.quarter === 3)!;

const yearTable = mdTable(
  ["Year", "Online sales", "All retail sales", "Online share"],
  [2000, 2005, 2010, 2015, 2019, 2020, 2022, 2025].map((y) => {
    const r = year(y);
    return [String(y), billions(r.online), billions(r.total), pct(share(r))];
  }),
);
const kindTable = mdTable(
  ["Kind of business", "Online share of its sales, 2019", "2025", "Share of all online sales, 2025"],
  GROUP_NAMES.map(([g, label]) => [label, pct(share(kind(2019, g))), pct(share(kind(2025, g))), pct((100 * kind(2025, g).online) / last.online)]),
);

claim(first.year === 1999 && first.quarter === 4 && latest.year === 2026 && latest.quarter === 3, "series runs from late 1999 to Q3 2026");
claim(share(latest) === Math.max(...ADJUSTED.map(share)), "latest share is the highest");
claim(share(latest) > 17.5 && share(latest) < 18, "nearly 18%");
claim(share(low) < share(spike) && low.year === 2022, "share fell back after 2020");
claim(last.quarters === 4 && year(2000).quarters === 4, "full years");
claim(year(2022).online > year(2021).online && share(year(2022)) < share(year(2020)), "dollars rose while share was below 2020");
claim(share(q4) > share(q3), "fourth quarter is higher");
claim(Array.from({ length: 19 }, (_, i) => 2001 + i).every((y) => share(year(y)) > share(year(y - 1)) && share(year(y)) - share(year(y - 1)) < 1), "share rose every year to 2019 by under a point");
claim(exMotor(2025) > share(last), "share is higher without motor vehicles");

const content = `
Online orders made up ${pct(share(latest))} of U.S. retail sales in ${when(latest)}, after adjusting for the season. In ${when(first)}, when the Census Bureau series begins, the figure was ${pct(share(first))}.

The latest number is preliminary. It is also the highest in the series.

## What counts as online

The Census Bureau counts a sale as e-commerce when the order is placed, or the price and terms are negotiated, over an online system such as the internet or a mobile device. Payment does not have to happen online. An order placed through a phone app or website and collected at a store counts.

The measure covers retail trade: businesses that mainly sell goods. Restaurants are not part of it, and neither are services such as air travel, hotels or streaming subscriptions. So this is not the share of all consumer spending that happens online.

The figures cover businesses with paid employees. Sales by people selling on their own with no employees are not included.

## A quarter century

${yearTable}

These are calendar-year sums of the unadjusted quarters, in dollars of each year, with no correction for price changes. Online sales went from ${billions(year(2000).online)} in 2000 to ${billions(last.online)} in ${last.year}.

The share rose every year through 2019, by less than one percentage point a year. It then moved sharply.

## The 2020 jump and what followed

The adjusted share was ${pct(share(at(2019, 4)))} at the end of 2019 and ${pct(share(spike))} in the second quarter of 2020, when the pandemic shut many stores or limited visits to them.

It then fell back, reaching a low of ${pct(share(low))} in ${when(low)}. It did not pass the 2020 level again until ${when(regained)}.

The fall in share did not mean online sales shrank over those years. In dollar terms they rose from ${billions(year(2020).online)} in 2020 to ${billions(year(2022).online)} in 2022. Sales that were not online grew faster over those two years, about ${growth(year(2020).total - year(2020).online, year(2022).total - year(2022).online)}% against ${growth(year(2020).online, year(2022).online)}%, in dollars that include price increases.

From ${before.year} to ${last.year} online sales grew ${growth(before.online, last.online)}%, while all retail sales, online included, grew ${growth(before.total, last.total)}%.

## What a share can and cannot say

A share is one number divided by another, so it can move for two reasons. It rises when online sales grow faster than retail as a whole, and it can also rise if store sales weaken. In the reverse case, a strong stretch for stores lowers the share even while online orders keep growing.

Price changes matter too. Retail sales are reported in the dollars of the time, so a period of high prices for goods that are mostly bought in person, such as fuel, would tend to lower the online share without anyone changing how they shop. This article does not adjust for that, and it does not measure how large the effect has been.

For the same reason, small moves from one quarter to the next are weak evidence of anything. The longer trend is the more reliable signal.

## Why the season matters

In the fourth quarter of 2025 the unadjusted share was ${pct(share(q4))}, compared with ${pct(share(q3))} in the third. Holiday shopping leans online, so a jump late in the year is normal.

For comparing one quarter with the next, use the adjusted series. For adding up what was actually spent in a year, use the unadjusted one. The dashboard above shows both.

## Who makes the online sales

${kindTable}

The Census Bureau sorts sales by the kind of business, not by the product. Nonstore retailers, companies whose main business is selling without physical shops, make more than half of all online sales.

The groups with stores have raised their online shares too. In this table, the Census Bureau counts the sales of a company's separate e-commerce operation under the company's main kind of business, so a store chain's website sales appear in its own group, not under nonstore retailers.

## Without cars

Motor vehicle and parts dealers are a large part of retail, and little of their business is recorded as online. Leaving that group out of both online and total sales raises the ${last.year} share from ${pct(share(last))} to ${pct(exMotor(2025))}.

Neither figure is the right one in every case. The first answers how much of retail as a whole is online. The second is closer to the question of how people buy goods other than vehicles.

## Reading the next headline

A few checks help. Is the figure adjusted for the season? Does it cover all retail, or does it leave out cars, fuel or groceries? Is it a share or a dollar total, and if a total, has inflation been considered? Figures from private firms may use different definitions and can differ from the Census estimate.

A record dollar total is not surprising on its own, since prices and the economy both tend to grow. The share is the better guide to whether shopping habits are shifting.

## What the figures leave out

The estimates do not say what was bought online, how it was delivered or whether it was later returned to a store. They measure sales by U.S. retail businesses, so they do not show how much U.S. shoppers buy directly from foreign sellers, and they give no detail by state or by the age or income of shoppers. Those questions need other sources.

They also describe sales by retailers, not purchases by households. Some customers of retail businesses are other businesses, and their orders are included.

## Cautions about the data

These are estimates from a sample survey, with sampling error, and they are revised as more information arrives. The Census Bureau publishes measures of that error with each release.

Data for individual kinds of business are shown here from 2018. Several of the five groups combine smaller categories, some of which are too uncertain to publish on their own.

Since its April 2025 benchmark, the Census Bureau has covered only businesses with employees, and it removed nonemployers from earlier years as well, so the long series is on the same footing in this respect. Past estimates are also revised from time to time, so figures published earlier may not match the ones here.

## How this was built

A script downloads three Census workbooks: the adjusted and unadjusted time series and the table by kind of business. Every number and chart comes from those files, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Census-Ecomm]: U.S. Census Bureau — Quarterly Retail E-Commerce Sales https://www.census.gov/retail/ecommerce.html
[Census-Ecomm-Method]: U.S. Census Bureau — How the e-commerce estimates are collected https://www.census.gov/retail/ecommerce/how_surveys_are_collected.html
[Census-Ecomm-SA]: U.S. Census Bureau — Adjusted time series (workbook) https://www.census.gov/retail/mrts/www/data/excel/tsadjustedsales.xlsx
[Census-Ecomm-NSA]: U.S. Census Bureau — Unadjusted time series (workbook) https://www.census.gov/retail/mrts/www/data/excel/tsnotadjustedsales.xlsx
[Census-Ecomm-Kind]: U.S. Census Bureau — Total and e-commerce sales by kind of business (workbook) https://www.census.gov/retail/mrts/www/data/excel/supptsnotadjustedsales.xlsx
`.trim();

export const post: Post = {
  id: "l2-ecommerce",
  slug: "online-share-of-us-retail-sales",
  title: "Online Orders Are Now Nearly 18% of U.S. Retail Sales",
  excerpt: `The share was ${pct(share(spike))} in the 2020 rush, fell back, and stood at ${pct(share(latest))} in ${when(latest)}.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-online-share-of-us-retail-sales-hero.png",
  imageAlt: "Online share of U.S. retail sales from 1999 to 2026, with a spike in 2020",
  publishedAt: "2026-12-23",
  visualization: "l2-ecommerce",
  format: "data-story",
  tags: ["e-commerce", "retail", "online shopping", "Census", "consumer spending"],
  keyPoints: [
    `${pct(share(latest))} of retail sales in ${when(latest)} (preliminary, seasonally adjusted).`,
    `The 2020 peak of ${pct(share(spike))} was not passed until ${when(regained)}.`,
    `Online sales: ${billions(last.online)} in ${last.year}.`,
    `Without motor vehicle dealers the ${last.year} share is ${pct(exMotor(2025))}.`,
  ],
};
