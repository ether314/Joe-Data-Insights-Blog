import type { Post } from "@/types/post";
import json from "../../data/stories/global-balance-sheets.data.json";
import {
  comparedDebt,
  debtSummary,
  rankedDebt,
  rankedPositions,
  type BalanceSheetData,
  type Ranked,
} from "../../data/stories/global-balance-sheets";

// Every figure in the text is read from the fetched data.
const data: BalanceSheetData = json;
const summary = debtSummary(data);
const compared = comparedDebt(data);
const government = rankedDebt(data, "government");
const households = rankedDebt(data, "households");
const companies = rankedDebt(data, "companies");
const total = rankedDebt(data, "total");
const position = rankedPositions(data.netPosition.countries);
const wealth = rankedPositions(data.householdWealth.countries);

const pct = (value: number) => `${Math.round(value)}%`;
const debtOf = (code: string) => compared.find((row) => row.code === code)!;
const pick = (rows: Ranked[], code: string) => rows.find((row) => row.code === code)!;
const trillion = (value: number) => `$${Math.abs(value).toFixed(1)} trillion`;
const table = (heading: string, rows: Ranked[]) =>
  [
    `| ${heading} | End-2020 | End-2025 |`,
    "| --- | ---: | ---: |",
    ...rows.map(
      (row) => `| ${row.name} | ${row.previous === null ? "" : pct(row.previous)} | ${pct(row.value)} |`,
    ),
  ].join("\n");

const us = debtOf("US");
const china = debtOf("CN");
const japan = debtOf("JP");
const ireland = debtOf("IE");

export const post: Post = {
  id: "global-balance-sheets",
  slug: "global-balance-sheets",
  title: `Debt 'Fell' in ${summary.ratioDown} of ${summary.economies} Economies. Only ${summary.owesLess.join(" and ")} Owes Less Than in 2020`,
  excerpt: `Debt-to-GDP ratios, financial firms aside, dropped almost everywhere. Counted in money, ${summary.ratioDownButOwesMore} of those ${summary.ratioDown} economies owe more than at the end of 2020. Here is who owes, who owns and who the world owes.`,
  category: "Economics",
  themeId: "global-balance-sheets",
  imageUrl: "/images/thumbs/global-balance-sheets.jpg",
  imageAlt: `Illustration: tall stacks of gold coins next to the figure ${summary.ratioDownButOwesMore} of ${summary.ratioDown}, the economies with a lower debt ratio that still owe more money than in 2020`,
  publishedAt: "2026-12-24T12:00:00Z",
  featured: false,
  visualization: "lane-global-balance-sheets",
  format: "data-story",
  tags: ["global debt", "debt to GDP", "household wealth", "net international investment position", "BIS", "OECD"],
  keyPoints: [
    `Total non-financial debt fell as a share of GDP in ${summary.ratioDown} of ${summary.economies} economies from end-2020 to end-2025, but only ${summary.owesLess.join(" and ")} owes less money`,
    `Against end-2019, before the pandemic spike, only ${summary.ratioDownSince2019} of ${summary.economies} ratios are lower`,
    `Among the ${wealth.length} OECD members with data, US households hold the most financial wealth for the size of their economy, while the United States is a net debtor to the world by ${trillion(data.netPosition.usTrillionUsd!)}`,
  ],
  content: `Since the end of 2020, total non-financial debt (what households, non-financial companies and government owe) has **fallen as a share of GDP in ${summary.ratioDown} of ${summary.economies} economies**. That sounds like the world paid down its pandemic borrowing. It mostly did not. In ${summary.ratioDownButOwesMore} of those ${summary.ratioDown}, those borrowers together owe more money than they did before. Only **${summary.owesLess.join(" and ")}** owes less.

## A smaller ratio, a bigger bill

A debt ratio divides what is owed by the size of the economy, both counted in money. The ratio falls when GDP in money terms grows faster than the debt, whether that growth comes from more output or from higher prices.

In the United States, debt went from ${pct(us.from)} to ${pct(us.to)} of GDP while the amount owed rose ${pct(us.moneyChangePct)}. In Japan the ratio went from ${pct(japan.from)} to ${pct(japan.to)} and the amount rose ${pct(japan.moneyChangePct)}. Ireland is the exception: its ratio dropped from ${pct(ireland.from)} to ${pct(ireland.to)}, and the amount owed fell ${pct(Math.abs(ireland.moneyChangePct))}. Irish figures are heavily shaped by multinational companies, so they say little about a typical Irish borrower.

The starting point matters. The pandemic had pushed ratios up: ${summary.ratioUpIn2020} of the ${summary.economies} were higher at the end of 2020 than a year earlier, after a year of heavy borrowing and weak output. Measured from the end of 2019, only ${summary.ratioDownSince2019} of the ${summary.economies} ratios are lower today.

China moved the other way. Its debt went from ${pct(china.from)} to ${pct(china.to)} of GDP, the largest rise in the group, and the amount owed grew ${pct(china.moneyChangePct)}.

## Who carries the most debt

For households, non-financial companies and government together, ${total[0].name} stands at ${pct(total[0].value)} of GDP, ${total[1].name} at ${pct(total[1].value)} and ${total[2].name} at ${pct(total[2].value)}. The leaders differ by who is borrowing.

${table("Government debt, % of GDP", government.slice(0, 6))}

${table("Household debt, % of GDP", households.slice(0, 6))}

${table("Non-financial company debt, % of GDP", companies.slice(0, 6))}

Government debt here is gross: what a government owns is not subtracted. Company debt is far higher in places such as ${companies[0].name}, where many multinationals and holding companies are registered.

## Who the world owes, and who owes the world

A country's net international investment position is everything its residents own abroad minus everything foreigners own in it. Among OECD members, ${position[0].name} is the largest net creditor for its size at ${pct(position[0].value)} of GDP, followed by ${position[1].name} (${pct(position[1].value)}), ${position[2].name} (${pct(position[2].value)}), ${position[3].name} (${pct(position[3].value)}) and ${position[4].name} (${pct(position[4].value)}).

At the other end, ${position[position.length - 1].name} is a net debtor by ${pct(Math.abs(position[position.length - 1].value))} of GDP. The United States is next, with a gap of ${pct(Math.abs(pick(position, "USA").value))} of GDP, or **${trillion(data.netPosition.usTrillionUsd!)}**, up from ${pct(Math.abs(pick(position, "USA").previous!))} of GDP at the end of 2020. These positions move with share prices and exchange rates as well as with new lending and borrowing.

## Who holds the most wealth

Yet among the ${wealth.length} OECD members with data, American households hold the most financial wealth for the size of their economy. Their financial assets minus their debts came to ${trillion(data.householdWealth.usTrillionUsd!)} at the end of 2025, or ${pct(wealth[0].value)} of GDP, ahead of ${wealth[1].name}, ${wealth[2].name} and ${wealth[3].name}.

${table("Household net financial wealth, % of GDP", [...wealth.slice(0, 6), ...wealth.slice(-3)])}

The table shows the top six and the bottom three. Norway is near the bottom for households even though the country is the largest net creditor for its size among the ${position.length} OECD members with data: much of its foreign wealth is not on household balance sheets.

## How to read these figures

Debt comes from the BIS total credit statistics, which cover non-financial borrowers: the debt of banks and other financial firms is not counted. The total here adds household and non-financial company debt, at market value, to government debt at nominal (face) value, so that falling bond prices do not count as debt repaid. ${data.debt.length - summary.economies === 1 ? "One economy" : `${data.debt.length - summary.economies} economies`} without a nominal government figure is left out of the totals. Money amounts are in national currency and are not adjusted for inflation, which is why high-inflation economies show very large increases.

Net positions and household balance sheets come from the OECD and cover only OECD members that publish the figures in national currency. Household figures, for debt and for wealth, include the non-profit institutions that serve households. Household wealth counts deposits, shares, funds, insurance and pension claims and other financial assets, minus debts. It leaves out homes and land, and countries with large funded pension systems look richer on this measure than countries that pay pensions from taxes. A missing figure is left blank rather than counted as zero.

Sources:
[BIS]: Bank for International Settlements, total credit statistics, 2019 to 2025, retrieved ${data.retrieved}. https://data.bis.org/topics/TOTAL_CREDIT
[OECD IIP]: OECD, international investment position, end-2020 and end-2025, retrieved ${data.retrieved}. https://data-explorer.oecd.org
[OECD balance sheets]: OECD, annual financial balance sheets of households, 2020 and 2025, retrieved ${data.retrieved}. https://data-explorer.oecd.org
[OECD GDP]: OECD, annual national accounts, GDP at current prices, 2020 and 2025, retrieved ${data.retrieved}. https://data-explorer.oecd.org`,
};
