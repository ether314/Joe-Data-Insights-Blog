import type { Post } from "@/types/post";
import { FIRST_BASE, LAST_YEAR, RETRIEVED, STATES, YEARS } from "../bank-counts.data";
import { claim, mdTable, num } from "./util";

const at = (year: number) => YEARS.find((y) => y.year === year)!;
const base = at(FIRST_BASE);
const last = at(LAST_YEAR);
const span = YEARS.filter((y) => y.year > FIRST_BASE);
const total = (key: "newCharters" | "conversions" | "voluntaryMergers" | "failureMergers" | "payoffs" | "other", from = FIRST_BASE + 1, to = LAST_YEAR) =>
  YEARS.filter((y) => y.year >= from && y.year <= to).reduce((sum, y) => sum + y[key], 0);

const fall = base.banks - last.banks;
const fallPct = Math.round((100 * fall) / base.banks);
const merged = total("voluntaryMergers");
const failed = total("failureMergers") + total("payoffs");
const charters = total("newCharters");
const netOther = total("conversions") - total("other");
const gap = -fall - (charters + netOther - merged - failed);

const peakBranches = span.reduce((a, b) => (b.allBranches! > a.allBranches! ? b : a));
const branchFall = Math.round((100 * (peakBranches.allBranches! - last.allBranches!)) / peakBranches.allBranches!);
const peakBanks = YEARS.reduce((a, b) => (b.banks > a.banks ? b : a));
const perBank = (y: (typeof YEARS)[number]) => y.commercialBranches / y.banks;

const chartersBefore = total("newCharters", 1998, 2007);
const chartersAfter = total("newCharters", 2011, 2020);
const stateTable = mdTable(
  ["State", `${FIRST_BASE}`, `${LAST_YEAR}`, "Change"],
  STATES.slice(0, 10).map((s) => [s.name, num(s.then), num(s.now), `down ${Math.round(100 * (1 - s.now / s.then))}%`]),
);
const yearTable = mdTable(
  ["Year-end", "Commercial banks", "Branches, commercial banks", "Branches per bank"],
  [1950, 1970, 1984, 1995, 2008, 2015, LAST_YEAR].map((year) => [String(year), num(at(year).banks), num(at(year).commercialBranches), perBank(at(year)).toFixed(1)]),
);

claim(peakBanks.year === FIRST_BASE, "the commercial bank count peaked in 1984");
claim(last.banks === Math.min(...YEARS.map((y) => y.banks)), "the latest count is the lowest in the series");
claim(fallPct >= 70, "the count fell by about three quarters");
claim(merged > 5 * failed, "voluntary mergers outnumber failures more than five to one");
claim(Math.abs(gap) < 0.05 * fall, "published flows reconcile to within five percent");
claim(peakBranches.year === 2008, "branches peaked in 2008");
claim(at(2015).allBranches! < peakBranches.allBranches! && at(2020).allBranches! < at(2015).allBranches! && last.allBranches! < at(2020).allBranches!, "branches declined after the peak");
claim(last.newCharters < 10, "fewer than ten new charters in the latest year");
claim(chartersAfter < chartersBefore / 10, "new charters fell by more than nine tenths");
claim(STATES.slice(0, 10).every((s) => s.now < s.then), "all ten leading states lost banks");

const PERIODS: [number, number][] = [[1985, 1994], [1995, 2007], [2008, 2013], [2014, LAST_YEAR]];
const perYear = (v: number, [from, to]: [number, number]) => Math.round(v / (to - from + 1));
const periodTable = mdTable(
  ["Years", "Voluntary mergers a year", "Failures a year", "New charters a year", "Change in bank count"],
  PERIODS.map((p) => [
    `${p[0]}–${p[1]}`,
    num(perYear(total("voluntaryMergers", ...p), p)),
    num(perYear(total("failureMergers", ...p) + total("payoffs", ...p), p)),
    num(perYear(total("newCharters", ...p), p)),
    `down ${num(at(p[0] - 1).banks - at(p[1]).banks)}`,
  ]),
);
const failuresIn = (y: (typeof YEARS)[number]) => y.failureMergers + y.payoffs;
const [peakA, peakB] = [...span].sort((a, b) => failuresIn(b) - failuresIn(a)).slice(0, 2).sort((a, b) => a.year - b.year);
claim(peakA.year === 1988 && peakB.year === 1989 && [peakA, peakB].every((y) => failuresIn(y) > 185 && failuresIn(y) < 215), "failures peaked at about 200 a year in 1988 and 1989");
const oneShare = (y: (typeof YEARS)[number]) => Math.round((100 * y.oneOfficeBanks) / y.banks);
const plateau = YEARS.filter((y) => y.year <= FIRST_BASE).map((y) => y.banks);
const chartersSorted = span.filter((y) => y.year <= 2007).map((y) => y.newCharters).sort((a, b) => a - b);

claim(Math.min(...plateau) > 13000 && Math.max(...plateau) < 14600, "the count stayed between 13,000 and 14,600 until 1984");
claim(chartersSorted[Math.floor(chartersSorted.length / 2)] > 100, "a typical year before 2008 had more than a hundred new charters");
claim(oneShare(last) < oneShare(base), "one-office banks are a smaller share than before");
claim(PERIODS.every((p) => total("voluntaryMergers", ...p) > total("failureMergers", ...p) + total("payoffs", ...p)), "voluntary mergers exceed failures in every period");
claim(PERIODS.every((p) => at(p[1]).banks < at(p[0] - 1).banks), "the count fell in every period");

const offices = (y: (typeof YEARS)[number]) => y.allBranches! + y.banks + y.savingsInstitutions!;
claim(offices(last) < offices(base) && offices(last) > 0.95 * offices(base), "total offices are slightly below 1984");

const content = `
At the end of ${FIRST_BASE} there were ${num(base.banks)} insured commercial banks in the United States and its territories. At the end of ${LAST_YEAR} there were ${num(last.banks)}, a fall of ${fallPct}%. Banks left mostly by merging, and new charters have nearly stopped since the financial crisis.

## A long plateau, then a long fall

The figures come from the Federal Deposit Insurance Corporation, which insures deposits and keeps year-end counts back to ${YEARS[0].year}. There were ${num(YEARS[0].banks)} commercial banks that year and ${num(at(1970).banks)} in 1970. The number stayed in a fairly narrow range for half a century, reached its high in ${peakBanks.year}, and then fell.

${yearTable}

"Commercial bank" is a specific legal grouping. It leaves out savings institutions (${num(base.savingsInstitutions!)} at the end of ${FIRST_BASE} and ${num(last.savingsInstitutions!)} at the end of ${LAST_YEAR}) and credit unions, which the FDIC does not insure.

## Where the banks went

Between ${FIRST_BASE + 1} and ${LAST_YEAR} the FDIC records ${num(merged)} voluntary mergers or consolidations of commercial banks. It records ${num(total("failureMergers"))} commercial banks absorbed through supervisory action and ${num(total("payoffs"))} closed with insured depositors paid off. The FDIC's own merger-after-failure column is larger, because it also counts failed savings institutions that commercial banks took over. Those are removed here.

So for every bank that disappeared through failure in these records, more than ${Math.floor(merged / failed)} disappeared through a voluntary merger. A voluntary merger can still involve a weak bank, and the counts do not say why owners chose to sell.

The other side of the ledger is new charters: ${num(charters)} over the same years. The FDIC also records other arrivals and departures, such as conversions between charter types, moves between states and withdrawals from deposit insurance. On balance these added ${num(netOther)} banks.

These categories do not add up exactly. Taken together they imply a fall of ${num(fall + gap)}, which is ${num(Math.abs(gap))} ${gap > 0 ? "larger" : "smaller"} than the ${num(fall)} actually counted.

## The fall came at different speeds

${periodTable}

Voluntary mergers outnumbered failures in every one of these periods. Commercial bank failures peaked in the late 1980s, at about 200 a year in ${peakA.year} and ${peakB.year}. That leaves out savings institutions, many of which also failed around that time.

The count did not need a crisis to fall. It dropped in years with almost no failures, because mergers continued and new charters did not fully offset them.

## The new banks nearly stopped

From 1998 through 2007, ${num(chartersBefore)} new commercial bank charters were issued. From 2011 through 2020 there were ${num(chartersAfter)}. In ${LAST_YEAR} there were ${num(last.newCharters)}.

This count includes charters created to take over a failing bank, so it is not purely a count of start-ups. Either way, a pipeline that once added well over a hundred banks in a typical year has not returned to that pace.

## Fewer banks, but not fewer places at first

A merger removes a bank from the count without necessarily closing a single office. Commercial banks had ${num(base.commercialBranches)} branches in ${FIRST_BASE} and ${num(last.commercialBranches)} in ${LAST_YEAR}. The average bank had ${perBank(base).toFixed(1)} branches then and ${perBank(last).toFixed(1)} now.

To follow branches fairly, it helps to add savings institutions, because their offices often moved into commercial banks. Across both types, branches peaked at ${num(peakBranches.allBranches!)} in ${peakBranches.year} and stood at ${num(last.allBranches!)} in ${LAST_YEAR}, down ${branchFall}%. That is still more than the ${num(base.allBranches!)} of ${FIRST_BASE}, but a branch count excludes each bank's main office. Counting main offices too, there were ${num(offices(last))} offices in ${LAST_YEAR}, slightly fewer than the ${num(offices(base))} of ${FIRST_BASE}.

The fall in branches came later and has been much gentler than the fall in banks. The total was ${num(at(2015).allBranches!)} at the end of 2015 and ${num(at(2020).allBranches!)} at the end of 2020. So the two declines are different things: the first is mostly about who owns the offices, and the second is about offices closing on balance.

A national total can hide large local differences. Branches can open in a growing suburb while the only one in a small town closes, and the total does not change. Anyone concerned about a particular place needs branch-level data, which these summary figures are not.

## The one-office bank is rarer

In ${FIRST_BASE}, ${num(base.oneOfficeBanks)} commercial banks had a single office, ${oneShare(base)}% of the total. In ${LAST_YEAR} there were ${num(last.oneOfficeBanks)}, or ${oneShare(last)}%. These are banks with no branches at all.

A one-office bank can leave that group by opening a branch, or by disappearing through a merger, failure, liquidation or conversion. The yearly counts do not separate these.

## State by state

${stateTable}

These are the ten states with the most commercial banks in ${FIRST_BASE}. A bank is counted in the state where it is headquartered, so a fall does not mean residents lost the same share of places to bank. An out-of-state bank with local branches adds nothing to these figures.

## What these figures cannot tell us

The merger counts are as the FDIC records them, and its categories matter here. A "merger" in this data is the disappearance of a charter. Two banks owned by the same parent company that combine into one count as a merger, even though ownership did not change. Some of the fall is that kind of tidying up, and these totals do not show how much.

A count says nothing about size. It cannot show how deposits or lending are divided among the banks that remain, or whether a town has more or less choice than before.

Branches are only one way to reach a bank, and these figures say nothing about online or mobile banking. Nor do they explain the decline. Changes in banking law, technology, interest rates and costs have all been discussed as causes, and counting banks cannot sort them out.

## How this was built

A script reads the FDIC's published year-end summary figures, keeps the national totals for each year and the ${FIRST_BASE} and ${LAST_YEAR} counts by state, and builds every number and chart here. The data were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[FDIC-Summary]: Federal Deposit Insurance Corporation — BankFind Suite annual summary data https://api.fdic.gov/banks/docs/
[FDIC-BankFind]: Federal Deposit Insurance Corporation — BankFind Suite https://banks.data.fdic.gov/bankfind-suite/bankfind
`.trim();

export const post: Post = {
  id: "l2-us-commercial-banks-since-1984",
  slug: "us-commercial-banks-fell-mostly-through-mergers",
  title: `The U.S. Lost ${fallPct}% of Its Commercial Banks Since ${FIRST_BASE}, Mostly to Mergers`,
  excerpt: `The count fell from ${num(base.banks)} to ${num(last.banks)}. Voluntary mergers far outnumbered failures, and only ${num(last.newCharters)} new commercial banks were chartered in ${LAST_YEAR}.`,
  content,
  category: "Economics",
  themeId: "measurement-science",
  imageUrl: "/images/economics-us-commercial-banks-fell-mostly-through-mergers-hero.png",
  imageAlt: "The number of U.S. commercial banks holding steady for decades and then falling after 1984",
  publishedAt: "2026-12-23",
  visualization: "l2-bank-counts",
  format: "data-story",
  tags: ["banks", "mergers", "FDIC", "bank branches", "financial history"],
  keyPoints: [
    `Insured commercial banks fell from ${num(base.banks)} in ${FIRST_BASE} to ${num(last.banks)} in ${LAST_YEAR}.`,
    `Voluntary mergers (${num(merged)}) far outnumbered failures (${num(failed)}).`,
    `New charters fell from ${num(chartersBefore)} in 1998–2007 to ${num(chartersAfter)} in 2011–2020.`,
    `Branches across insured banks and savings institutions are down ${branchFall}% from their ${peakBranches.year} peak.`,
  ],
};
