import type { Post } from "@/types/post";
import { ABROAD, LIFESPANS, RETRIEVED, YEARS } from "../banknotes.data";
import { claim, mdTable, num } from "./util";

const first = YEARS[0];
const last = YEARS[YEARS.length - 1];
const at = (year: number) => YEARS.find((r) => r.year === year)!;
const pct = (part: number, whole: number) => Math.round((100 * part) / whole);
const times = (a: number, b: number) => (b / a).toFixed(1);
const trillion = (billions: number) => (billions / 1000).toFixed(2);
const crossed = YEARS.find((r, i) => r.count.d100 > r.count.d1 && YEARS.slice(i).every((s) => s.count.d100 > s.count.d1))!.year;
const average = (r: (typeof YEARS)[number]) => Math.round(r.value.total / r.count.total);
const life = (note: string) => LIFESPANS.find((l) => l.note === note)!.years;
const KEYS = [["d1", "$1"], ["d2", "$2"], ["d5", "$5"], ["d10", "$10"], ["d20", "$20"], ["d50", "$50"], ["d100", "$100"]] as const;

const latestTable = mdTable(
  ["Note", `Notes, end of ${last.year} (billions)`, "Value ($ billions)", "Share of value"],
  KEYS.map(([k, label]) => [label, last.count[k].toFixed(1), num(last.value[k]), `${((100 * last.value[k]) / last.value.total).toFixed(1)}%`]),
);
const yearTable = mdTable(
  ["End of year", "All notes (billions)", "Value ($ trillions)", "$100 share of value", "$20 notes (billions)"],
  [first.year, 2010, 2015, 2019, 2021, last.year].map((year) => {
    const r = at(year);
    return [String(year), r.count.total.toFixed(1), trillion(r.value.total), `${pct(r.value.d100, r.value.total)}%`, r.count.d20.toFixed(1)];
  }),
);

claim(first.year === 2005 && last.year === 2025, "tables run 2005 to 2025");
claim(crossed === 2017, "hundreds passed ones in 2017");
claim(pct(last.value.d100, last.value.total) > 75, "hundreds are most of the value");
claim(YEARS.every((r, i) => i === 0 || r.value.total > YEARS[i - 1].value.total), "value rose every year");
claim(KEYS.every(([k]) => k === "d100" || last.count.d100 > last.count[k]), "hundred is the most numerous note");
claim(last.count.d20 < at(2021).count.d20, "twenties fell from 2021");
claim(at(2020).count.total - at(2019).count.total > Math.max(...YEARS.filter((r) => r.year < 2020).map((r, i, a) => (i ? r.count.total - a[i - 1].count.total : 0))), "2020 jump was the largest to then");
claim(life("$100") > life("$20") && life("$20") > life("$1") && life("$1") > life("$5") && life("$1") > life("$10"), "lifespans");

const content = `
At the end of ${last.year} there were ${last.count.d100.toFixed(1)} billion $100 bills in circulation and ${last.count.d1.toFixed(1)} billion $1 bills. The $100 has outnumbered the $1 at every year end since ${crossed}, and it is now the most numerous U.S. note.

By value the lead is far larger. The $100 accounts for ${pct(last.value.d100, last.value.total)}% of the $${trillion(last.value.total)} trillion of paper money in circulation.

## What counts as in circulation

The Federal Reserve's tables give the number and value of notes outstanding on December 31 of each year. A note in circulation is one that has been issued and has not come back to the Federal Reserve. It may be in a wallet, a till, a bank vault, a safe at home or a suitcase in another country.

So the figures do not show how often cash is used to pay for things. A note that has not moved in ten years counts the same as one that changes hands daily.

The totals cover Federal Reserve notes and some older kinds of paper money that are no longer issued, including a very small amount of notes of $500 and more. Coins are not included.

## The mix today

${latestTable}

The $20, the note most people get from a cash machine, is far behind the $100 both in number and in value.

## Two decades of growth

${yearTable}

The number of notes went from ${first.count.total.toFixed(1)} billion in ${first.year} to ${last.count.total.toFixed(1)} billion in ${last.year}, ${times(first.count.total, last.count.total)} times as many. The value rose ${times(first.value.total, last.value.total)} times, from $${num(first.value.total)} billion to $${num(last.value.total)} billion, and rose in every year of the series.

Value grew faster than the count because the mix shifted toward the $100. The average note was worth about $${average(first)} in ${first.year} and about $${average(last)} in ${last.year}.

These are dollars of the day, not adjusted for inflation. Part of the rise in value reflects higher prices and a larger economy, and this article does not separate those out.

## The jump around 2020

The count rose from ${at(2019).count.total.toFixed(1)} billion at the end of 2019 to ${at(2020).count.total.toFixed(1)} billion a year later, the largest one-year rise in the series up to then. That was the first year of the COVID-19 pandemic, and Judson's paper ties the surge in cash demand to that crisis.

More cash outstanding does not mean more cash was being spent, since people may hold notes as a precaution. The counts show the rise but not the motive.

Since then the mix has changed again. The number of $20 notes fell from ${at(2021).count.d20.toFixed(1)} billion at the end of 2021 to ${last.count.d20.toFixed(1)} billion at the end of ${last.year}, while $100 notes rose from ${at(2021).count.d100.toFixed(1)} billion to ${last.count.d100.toFixed(1)} billion.

## Where the $100s are

Many are outside the United States. Ruth Judson, a Federal Reserve economist, reviewed several indirect ways of estimating the share held abroad in a 2024 discussion paper. The estimates varied widely but centered around ${ABROAD.low} to ${ABROAD.high}% of all currency, and around ${ABROAD.hundreds}% of $100 notes, with data running to the end of ${ABROAD.asOf}.

These are estimates with wide uncertainty, and they are the author's, not an official position of the Federal Reserve. Nobody can count the notes directly. The paper's explanation is that people abroad hold dollars as a store of value and a means of payment when local money or bank deposits are less trusted.

## How long a note lasts

The Federal Reserve also estimates how long each note lasts before it is replaced. As of May 2025 the figure was ${life("$100")} years for a $100, ${life("$20")} years for a $20 and ${life("$1")} years for a $1.

The Fed says lifespan depends on several factors, including how a note is used. A $100 is often kept as a store of value, so it changes hands less often than a note such as the $5, which is used more for purchases. The pattern is not strictly by size: the $1, at ${life("$1")} years, lasts longer than the $5 (${life("$5")}) or the $10 (${life("$10")}). No estimate is published for the $2, which does not circulate widely.

## What this does and does not show

Growing currency in circulation does not mean cash is winning as a way to pay. Surveys of payment habits are the place to look for that, and they are a separate kind of evidence.

Nor does a large number of $100 bills say anything on its own about what they are used for. Saving at home, holding dollars abroad and unreported or illegal activity would all look the same in these tables.

What the tables do show is that demand for the notes themselves has kept growing through two decades of cards, apps and online banking.

## Two ways to count cash

The same table can tell two different stories, so it helps to ask which one a headline is using. By number of notes, small bills still matter a great deal: the $1 alone was ${pct(last.count.d1, last.count.total)}% of all notes at the end of ${last.year}, against ${pct(last.count.d100, last.count.total)}% for the $100. By value, the $1 is less than ${Math.ceil((100 * last.value.d1) / last.value.total)}% of the total.

The dashboard above lets you switch between the two. The count is the better guide to how much printed paper is outstanding. The value is the better guide to how much money people are holding as cash.

Neither is a measure of spending. A $1 bill that passes through many hands in a year and a $100 bill that sits in a safe each appear once.

## Cautions about the data

Counts for the $1 to $100 notes are published in billions to one decimal place, so small denominations are rounded coarsely and parts may not add exactly to totals. Year-end figures can be affected by seasonal demand for cash around the holidays. Notes destroyed in fires or lost forever may still be counted as outstanding.

The series shown here starts in ${first.year}, which is where the Federal Reserve's web table begins.

## How this was built

A script reads the Federal Reserve's volume and value tables, its note lifespan page and the discussion paper. Every number and chart comes from those files, retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FRB-Volume]: Federal Reserve Board — Currency in circulation: volume https://www.federalreserve.gov/paymentsystems/coin_currcircvolume.htm
[FRB-Value]: Federal Reserve Board — Currency in circulation: value https://www.federalreserve.gov/paymentsystems/coin_currcircvalue.htm
[FRB-Life]: Federal Reserve Board — How long is the lifespan of U.S. paper money? https://www.federalreserve.gov/faqs/how-long-is-the-life-span-of-us-paper-money.htm
[Judson-2024]: Ruth Judson — Demand for U.S. Banknotes at Home and Abroad: A Post-Covid Update https://www.federalreserve.gov/econres/ifdp/demand-for-us-banknotes-at-home-and-abroad-a-post-covid-update.htm
`.trim();

export const post: Post = {
  id: "l2-banknotes",
  slug: "more-100-dollar-bills-than-1-dollar-bills",
  title: "There Are More $100 Bills in Circulation Than $1 Bills",
  excerpt: `The $100 is ${pct(last.value.d100, last.value.total)}% of the value of U.S. paper money, and many of those notes are thought to be abroad.`,
  content,
  category: "Finance",
  themeId: "measurement-science",
  imageUrl: "/images/finance-more-100-dollar-bills-than-1-dollar-bills-hero.png",
  imageAlt: "Number of $100 bills overtaking $1 bills, 2005 to 2025",
  publishedAt: "2026-12-23",
  visualization: "l2-banknotes",
  format: "data-story",
  tags: ["cash", "Federal Reserve", "currency", "payments", "dollar"],
  keyPoints: [
    `${last.count.d100.toFixed(1)} billion $100 notes against ${last.count.d1.toFixed(1)} billion $1 notes.`,
    `The $100 is ${pct(last.value.d100, last.value.total)}% of paper money by value.`,
    `Value in circulation rose ${times(first.value.total, last.value.total)} times from ${first.year} to ${last.year}.`,
    `Circulation counts notes held, not how often cash is spent.`,
  ],
};
