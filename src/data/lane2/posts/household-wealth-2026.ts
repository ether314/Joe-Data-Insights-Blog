import type { Post } from "@/types/post";
import { CUTOFFS, GROUPS, QUARTERS, RETRIEVED } from "../wealth.data";
import { claim, mdTable, num } from "./util";

const last = QUARTERS[QUARTERS.length - 1];
const first = QUARTERS[0];
const previous = QUARTERS[QUARTERS.length - 2];
const at = (q: string) => QUARTERS.find((r) => r.q === q)!;
const [top1, next9, next40, bottom50] = GROUPS;

const one = (v: number) => `${v.toFixed(1)}%`;
const top10 = (r: (typeof QUARTERS)[number], k: "wealth" | "stocks" | "homes") => r[k][0] + r[k][1];
const households = GROUPS.reduce((s, g) => s + g.households, 0);
const gain = GROUPS.reduce((s, g) => s + g.gain, 0);
const gain10 = top1.gain + next9.gain;
const before = last.netWorth - gain;
const millions = (v: number) => `$${(v / 1e6).toFixed(1)} million`;
const dollars = (v: number) => (v >= 1e6 ? millions(v) : `$${num(Math.round(v / 1000) * 1000)}`);
const trillions = (v: number) => `$${v.toFixed(1)} trillion`;

const peak10 = QUARTERS.reduce((a, b) => (top10(b, "wealth") > top10(a, "wealth") ? b : a));
const low10 = QUARTERS.reduce((a, b) => (top10(b, "wealth") < top10(a, "wealth") ? b : a));
const gapOf = (r: (typeof QUARTERS)[number]) => r.stocksOfAssets - r.homesOfAssets;
const widerGap = QUARTERS.filter((r) => gapOf(r) > gapOf(last));
const stockPeak = Math.max(...QUARTERS.map((r) => top10(r, "stocks")));

// A 10% price fall as a share of each group's net worth, holding debts fixed.
const hit = (assetShare: number, debt: number) => (10 * assetShare) / (100 - debt);
const shock = GROUPS.map((g) => ({ label: g.label, stocks: hit(g.mix.stocks, g.debt), homes: hit(g.mix.homes, g.debt) }));
const shockTable = mdTable(
  ["Group", "Stocks and funds fall 10%", "Home values fall 10%"],
  shock.map((s) => [s.label, `−${one(s.stocks)}`, `−${one(s.homes)}`]),
);

claim(shock[0].stocks > shock[3].stocks && shock[3].homes > shock[0].homes, "stocks hit the top, homes hit the bottom half");
claim(shock[3].homes > 10, "home falls are magnified by debt for the bottom half");
claim(previous.q === "2026 Q2" && previous.netWorth > last.netWorth, "net worth fell in the latest quarter");
claim(first.q === "1989 Q3" && last.q === "2026 Q3", "1989 to the third quarter of 2026");
claim(Math.round(top10(last, "wealth")) >= 65 && Math.round(top10(last, "wealth")) <= 68, "about two-thirds");
claim(top10(last, "wealth") < top10(peak10, "wealth") && top10(last, "wealth") > top10(first, "wealth"), "below the peak, above 1989");
claim(widerGap.length === 1 && widerGap[0].q === "2026 Q2", "second widest stock lead over homes");
claim(stockPeak - top10(last, "stocks") < 0.5, "top tenth's stock share near its high");
claim(gain10 / gain > 0.75 && gain > 0, "most of the year's gain went to the top tenth");
claim(bottom50.mix.homes > 50 && top1.mix.stocks > 50, "homes for the bottom half, stocks for the top");

const groupTable = mdTable(
  ["Group, ranked by net worth", "Households", "Share of net worth", "Average net worth"],
  GROUPS.map((g, i) => [g.label, `${(g.households / 1e6).toFixed(1)} million`, one(last.wealth[i]), dollars(g.average)]),
);
const longTable = mdTable(
  ["Third quarter of", ...GROUPS.map((g) => g.label)],
  ["1989", "2000", "2007", "2010", "2019", "2026"].map((y) => [y, ...at(`${y} Q3`).wealth.map(one)]),
);
const mixTable = mdTable(
  ["Share of the group's assets", ...GROUPS.map((g) => g.label)],
  (
    [
      ["Homes", "homes"],
      ["Stocks and funds", "stocks"],
      ["Pensions, including 401(k)s", "pensions"],
      ["Deposits and money funds", "deposits"],
      ["Unincorporated businesses", "business"],
      ["Bonds, cars, goods and other", "other"],
    ] as const
  ).map(([name, k]) => [name, ...GROUPS.map((g) => one(g.mix[k]))]),
);

const content = `
The richest tenth of U.S. households held ${one(top10(last, "wealth"))} of household net worth in the third quarter of 2026. That is about two-thirds. The bottom half held ${one(last.wealth[3])}.

The figures come from the Federal Reserve's Distributional Financial Accounts, released on December 18, 2026. Households here are ranked by net worth, meaning what they own minus what they owe.

## The split

${groupTable}

Total household net worth was ${trillions(last.netWorth)}, spread over ${(households / 1e6).toFixed(1)} million households.

The averages describe each group as a whole. A typical household within a group, especially a top group, can sit well below its average.

## What it took to get into each group

In the third quarter of 2025, the latest quarter tied to a household survey, the entry point for the top half was ${dollars(CUTOFFS.top50)} of net worth.

The top tenth began at ${millions(CUTOFFS.top10)}, and the top 1% at ${millions(CUTOFFS.top1)}. These are net worth, not income.

## The long view

${longTable}

The top tenth's share was ${one(top10(first, "wealth"))} when the series began in ${first.q.slice(0, 4)}. It was lowest at ${one(top10(low10, "wealth"))} in ${low10.q.slice(0, 4)} and highest at ${one(top10(peak10, "wealth"))} in ${peak10.q.slice(0, 4)}.

So today's share is high by the standard of this series, but it is not a record.

## The groups own different things

${mixTable}

For the bottom half, a home is the largest asset by far. For the top 1%, it is stocks and mutual funds.

Debt differs as much as assets do. Liabilities equal ${one(bottom50.debt)} of the bottom half's assets and ${one(top1.debt)} of the top 1%'s.

## Stocks are highly concentrated

The top tenth held ${one(top10(last, "stocks"))} of household stocks and mutual funds. The bottom half held ${one(last.stocks[3])}.

That share is close to the highest in the series. It leaves out shares held inside 401(k)s and similar workplace plans, which the accounts count as pensions. IRAs are included.

The category is also wider than the stock market. It includes shares of privately held corporations, and at present hedge fund and private debt fund holdings.

## Homes are spread more widely

The top tenth held ${one(top10(last, "homes"))} of owner-occupied real estate. The other nine-tenths held the rest.

This covers homes people live in, plus vacant land and mobile homes. Rental property is counted with unincorporated businesses.

The middle group, between the median and the top tenth, held ${one(last.homes[2])} on its own. Homes are also a much larger part of what this group and the bottom half own.

## Stocks now outweigh homes

Across all households, stocks and funds made up ${one(last.stocksOfAssets)} of assets. Owner-occupied real estate made up ${one(last.homesOfAssets)}.

The gap was wider only once since ${first.q.slice(0, 4)}, in the previous quarter. In ${first.q.slice(0, 4)}, homes were ${one(first.homesOfAssets)} of assets and stocks and funds ${one(first.stocksOfAssets)}.

That makes household wealth more exposed to share prices than it was.

## What a price fall would do

The same mix explains who is exposed to what. This is what a 10% fall would take from each group's net worth, with debts unchanged.

${shockTable}

A stock fall would matter most to the top 1%. A fall in home values would matter most to the bottom half.

Two things drive this. Homes are a much larger share of what the bottom half owns, and its debts more than double the effect.

A mortgage does not shrink when a house loses value, so the whole loss comes out of the owner's share.

This is arithmetic on group totals. It ignores stock held in 401(k)s and similar workplace plans, though stock in IRAs is included.

Households within a group also differ widely.

## Wealth is not income

Net worth is a snapshot of what a household owns, minus what it owes, at one moment. It says nothing directly about what it earns in a year.

A retired couple with a paid-off home can rank high on wealth and low on income. A young high earner with student loans can do the reverse.

## Who gained over the past year

Net worth rose from ${trillions(before)} to ${trillions(last.netWorth)} between the third quarters of 2025 and 2026. These figures are not adjusted for inflation.

The latest quarter alone was a slight step down, from ${trillions(previous.netWorth)} in the second quarter.

Of the ${trillions(gain)} gain, ${trillions(gain10)} is assigned to the top tenth and ${trillions(bottom50.gain)} to the bottom half.

Treat this split with care. Quarters after the third quarter of 2025 are model estimates, built without a new household survey.

## What is new in this release

This release is the first to use the Federal Reserve's 2025 Survey of Consumer Finances. That survey is taken every three years.

Earlier releases had projected every quarter after the third quarter of 2022. Those quarters are now filled in between the 2022 and 2025 surveys, so figures published before may differ.

## What these figures leave out

Social Security benefits are not counted. Including them would likely make wealth look less concentrated.

The survey cannot sample the families on the Forbes 400 list. The Federal Reserve adds an adjustment to account for them.

The groups are not the same households from year to year. These are snapshots of the ranking, not a record of any family's path.

## How this was built

A script downloads the Federal Reserve's data file and adds its top two groups together to form the top 1%. Shares are computed from dollar levels.

It also checks that key wording in the Federal Reserve's notes, definitions and methods paper has not changed. Data retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Fed-DFA]: Federal Reserve Board — Distributional Financial Accounts https://www.federalreserve.gov/releases/z1/dataviz/dfa/
[Fed-DFA-Notes]: Federal Reserve Board — Distributional Financial Accounts announcements https://www.federalreserve.gov/releases/z1/dataviz/dfa/announcements/
[Fed-FEDS]: Batty and others — Introducing the Distributional Financial Accounts of the United States, FEDS 2019-017 https://www.federalreserve.gov/econres/feds/files/2019017pap.pdf
`.trim();

export const post: Post = {
  id: "l2-wealth",
  slug: "richest-10-percent-hold-two-thirds-of-us-household-wealth",
  title: "The Richest 10% Hold Two-Thirds of U.S. Household Wealth",
  excerpt: `New Federal Reserve data put the top tenth's share of net worth at ${one(top10(last, "wealth"))} and the bottom half's at ${one(last.wealth[3])} in the third quarter of 2026.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-richest-10-percent-hold-two-thirds-of-us-household-wealth-hero.png",
  imageAlt: "Share of U.S. households compared with share of household net worth, by wealth group",
  publishedAt: "2026-12-24",
  visualization: "l2-wealth",
  format: "data-story",
  tags: ["wealth", "Federal Reserve", "households", "inequality", "stocks"],
  keyPoints: [
    `The top 10% held ${one(top10(last, "wealth"))} of household net worth; the bottom half held ${one(last.wealth[3])}.`,
    `The top 10% held ${one(top10(last, "stocks"))} of stocks and mutual funds held outside 401(k)-type plans.`,
    `Stocks and funds were ${one(last.stocksOfAssets)} of household assets, homes ${one(last.homesOfAssets)}.`,
    `It took ${millions(CUTOFFS.top10)} of net worth to be in the top tenth in 2025.`,
  ],
};
