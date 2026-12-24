import type { Post } from "@/types/post";
import { COVERAGE, CYCLES, PRICE_MONTH, RETRIEVED } from "../campaign-money.data";
import { claim, mdTable, num } from "./util";

type Cycle = (typeof CYCLES)[number];
const at = (y: number) => CYCLES.find((c) => c.year === y)!;
const now = CYCLES[CYCLES.length - 1];
const Y = now.year;
const first = CYCLES[0];
const prior = CYCLES.slice(0, -1);
const mid = at(Y - 4);

const real = (c: Cycle, v: number) => v / c.price;
const share = (a: number, b: number) => (100 * a) / b;
const one = (v: number) => `${v.toFixed(1)}%`;
const change = (a: number, b: number) => 100 * (a / b - 1);
const moved = (v: number) => `${v < 0 ? "down" : "up"} ${Math.abs(v).toFixed(0)}%`;
const bn = (m: number) => `$${(m / 1000).toFixed(2)} billion`;
const mn = (m: number) => `$${num(m)} million`;

const ownShare = (c: Cycle) => share(c.own, c.receipts);
const netShare = (c: Cycle) => share(c.own - c.repaid, c.receipts);
const others = (c: Cycle) => real(c, c.receipts - c.own);
const demShare = (c: Cycle) => share(c.dem, c.dem + c.rep);
const average = (c: Cycle) => (1000 * real(c, c.receipts)) / c.candidates;
const thousands = (v: number) => `$${num(v)},000`;
const midterms = CYCLES.filter((c) => c.year % 4 === 2);
const higherReal = prior.filter((c) => real(c, c.receipts) > now.receipts);

claim(Math.abs(change(average(now), average(mid))) < 2 && now.candidates > mid.candidates, "about the same average, more campaigns");
claim(share(now.loans, now.own) > 50, "most self-funding is loans");
claim(Y === 2026 && first.year === 1998 && CYCLES.length === 15, "15 cycles, 1998 to 2026");
claim(prior.every((c) => c.receipts < now.receipts), "highest in dollars");
claim(higherReal.length === 1 && higherReal[0].year === 2020 && change(real(higherReal[0], higherReal[0].receipts), now.receipts) < 3, "only 2020 higher after inflation, and narrowly");
claim(midterms.every((c) => c.year === Y || real(c, c.receipts) < now.receipts), "midterm record after inflation");
claim(prior.every((c) => ownShare(c) < ownShare(now) && netShare(c) < netShare(now)), "highest own-money share, before and after repayments");
claim(prior.every((c) => c.bigSelf < now.bigSelf && c.bigSelfReal < now.bigSelf), "most candidates putting in $1 million, adjusted or not");
claim(others(now) < others(mid) && Math.abs(change(others(now), others(at(2018)))) < 2, "without own money, below 2022 and level with 2018");
claim(real(now, now.people) < real(mid, mid.people), "individual giving lower than 2022 after inflation");
claim(Math.abs(change(real(now, now.pacs), real(mid, mid.pacs))) < 5, "PAC money about flat after inflation");
claim(real(now, now.transfers) > real(mid, mid.transfers), "more arrived as one-way transfers");

const totalTable = mdTable(
  ["Cycle", "Election", "Receipts as reported", `In ${Y - 1}–${String(Y).slice(2)} prices`, "Candidates"],
  CYCLES.map((c) => [String(c.year), c.year % 4 === 2 ? "Midterm" : "Presidential", bn(c.receipts), bn(real(c, c.receipts)), num(c.candidates)]),
);
const ownTable = mdTable(
  ["Cycle", "Candidates' own money", "Share of receipts", "Share after repayments", "Put in $1 million or more"],
  [2000, 2010, 2018, 2022, 2024, Y].map((y) => [String(y), mn(at(y).own), one(ownShare(at(y))), one(netShare(at(y))), num(at(y).bigSelf)]),
);
const sourceTable = mdTable(
  [`In ${Y - 1}–${String(Y).slice(2)} prices`, String(mid.year), String(Y), "Change"],
  (
    [
      ["Individuals", (c: Cycle) => c.people],
      ["Political committees", (c: Cycle) => c.pacs],
      ["Candidates' own money", (c: Cycle) => c.own],
      ["Transfers from other committees", (c: Cycle) => c.transfers],
      ["All receipts", (c: Cycle) => c.receipts],
    ] as const
  ).map(([name, f]) => [name, mn(real(mid, f(mid))), mn(real(now, f(now))), moved(change(real(now, f(now)), real(mid, f(mid))))]),
);

const content = `
Candidates for the U.S. House reported ${bn(now.receipts)} in receipts for the ${Y} election cycle. That is the most in any two-year cycle since at least ${first.year}.

More of it than usual was their own. Candidates gave or lent their campaigns ${mn(now.own)}, or ${one(ownShare(now))} of the total.

These figures come from the Federal Election Commission's summary files. They reflect reports on hand in late December ${Y}, so they are not final.

## The total

${totalTable}

Each cycle covers roughly two calendar years. The ${Y} total is ${moved(change(now.receipts, mid.receipts))} on ${mid.year} as reported.

## After inflation

Prices rose a good deal over these years. In today's money, ${Y} is still the highest for any midterm in the series.

For now it is not the highest of all. The ${higherReal[0].year} cycle, a presidential one, comes to ${bn(real(higherReal[0], higherReal[0].receipts))} in the same prices.

That gap is small enough that year-end reports could change the order.

After inflation, ${Y} is only ${moved(change(now.receipts, real(mid, mid.receipts)))} on ${mid.year}. Much of the increase in dollars is higher prices.

## The average campaign

Among candidates who reported any receipts, the average was about ${thousands(average(now))}. In ${mid.year} it was ${thousands(average(mid))} in the same prices.

So the higher total comes from more campaigns rather than larger ones. The average also hides a wide spread: the middle campaign reported about $${num(Math.round(COVERAGE.median / 1000))},000.

## Candidates' own money

${ownTable}

The ${one(ownShare(now))} share is the highest of the ${CYCLES.length} cycles. So is the number of candidates who put in $1 million or more.

The $1 million line in the table is not adjusted for inflation. ${Y} remains the highest either way.

The money is concentrated. The ten largest self-funders account for ${COVERAGE.topTenShareOfOwn}% of all candidates' own money.

## Loans can come back

Most self-funding arrives as loans, ${share(now.loans, now.own).toFixed(0)}% of it this cycle. A campaign can later repay a loan. Campaigns reported ${mn(now.repaid)} of loan repayments to candidates this cycle.

Subtracting repayments, own money was ${one(netShare(now))} of receipts. That is still higher than in any earlier cycle in the series.

Some repayments can relate to loans made in earlier cycles, so treat the after-repayment share as a rough check.

## What self-funding does and does not show

The files record how much candidates gave or lent. They do not record why, and this article does not match the money to election results.

A large personal loan can sit in a campaign's totals whether the candidate won, lost in a primary or withdrew.

## Where the rest came from

${sourceTable}

Money reported directly as gifts from individuals was ${Math.abs(change(real(now, now.people), real(mid, mid.people))).toFixed(0)}% lower than in ${mid.year} after inflation.

Part of the gap may reflect money that arrived through transfers from other committees, which that line does not count.

Money from political action committees and other committees changed little.

Without candidates' own money, receipts were ${bn(others(now))} in today's prices. That is below ${mid.year}'s ${bn(others(mid))} and about level with ${at(2018).year}'s ${bn(others(at(2018)))}.

The gap with ${mid.year} is small enough that late reports could close it.

The source rows do not add to the total. Receipts also include loans from others, party money and smaller items.

## By party

Democratic candidates reported ${bn(now.dem)} and Republicans ${bn(now.rep)}. Democrats had ${one(demShare(now))} of the two parties' combined receipts.

Their share was ${one(demShare(mid))} in ${mid.year} and ${one(demShare(at(2018)))} in ${at(2018).year}. Democrats here include Minnesota's Democratic-Farmer-Labor Party. These totals say nothing about who won, or why.

## More campaigns with money

The files show ${num(now.candidates)} House candidates with receipts this cycle, against ${num(mid.candidates)} in ${mid.year}. Of those, ${num(now.overMillion)} reported $1 million or more, against ${num(mid.overMillion)}.

Holding the line at $1 million in today's prices, the ${mid.year} figure is ${num(mid.overMillionReal)}.

More candidates does not mean more competitive races. A primary can draw many campaigns in a seat that one party is sure to win.

## What a receipts figure is

Receipts are money coming into a campaign, not money spent. They include gifts, loans and other income reported during the two years.

A dollar lent and later repaid appears in receipts when it arrives. That is one reason this article shows own money both ways.

## What is not counted

This is money reported by House candidates' own committees. It leaves out spending by super PACs and other outside groups, and by the parties on their own account.

Senate races are left out too. A different third of seats is up each time, so Senate totals do not compare cleanly from one cycle to the next.

Where a candidate's committees reported transfers in both directions, the transfers received are subtracted, as the Commission advises. A person listed twice in one state is counted once.

## Why these totals will change

About ${COVERAGE.afterElection}% of the ${Y} receipts come from campaigns whose latest report runs past Election Day. Year-end reports are due early in ${Y + 1}.

Earlier cycles are complete. Late reports should add to ${Y}, and amended reports can move figures either way.

## How this was built

A script downloads the Commission's file of all candidates for each cycle from ${first.year} to ${Y}. It removes double-counted transfers and keeps House candidates.

Inflation uses the Bureau of Economic Analysis price index for consumer spending, averaged over each cycle's two years. The latest month is ${new Date(`${PRICE_MONTH}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}.

Data retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FEC-Bulk]: Federal Election Commission — Bulk data, all candidates files https://www.fec.gov/data/browse-data/?tab=bulk-data
[FEC-Fields]: Federal Election Commission — All candidates file description https://www.fec.gov/campaign-finance-data/all-candidates-file-description/
[BEA-NIPA]: Bureau of Economic Analysis — National income and product accounts, data files https://apps.bea.gov/national/Release/TXT/NipaDataM.txt
`.trim();

export const post: Post = {
  id: "l2-campaign",
  slug: "candidates-own-money-hit-a-high-in-2026-house-races",
  title: "Candidates' Own Money Hit a High in 2026 House Races",
  excerpt: `House candidates gave or lent their campaigns ${mn(now.own)} for ${Y}: ${one(ownShare(now))} of receipts, the highest share since at least ${first.year}.`,
  content,
  category: "Politics",
  themeId: "measurement-science",
  imageUrl: "/images/politics-candidates-own-money-hit-a-high-in-2026-house-races-hero.png",
  imageAlt: "Money reported by U.S. House candidates in each election cycle, 1998 to 2026",
  publishedAt: "2026-12-24",
  visualization: "l2-campaign",
  format: "data-story",
  tags: ["elections", "campaign finance", "midterms", "Congress", "money"],
  keyPoints: [
    `House candidates reported ${bn(now.receipts)}, the most for a midterm since at least ${first.year}, even after inflation.`,
    `Candidates' own money was ${mn(now.own)}, ${one(ownShare(now))} of receipts.`,
    `${num(now.bigSelf)} candidates put in $1 million or more, against ${num(mid.bigSelf)} in ${mid.year}.`,
    `Direct gifts from individuals were lower than in ${mid.year} after inflation.`,
  ],
};
