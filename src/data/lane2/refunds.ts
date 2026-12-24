// Figures derived from the IRS weekly statistics, shared by the post and charts.
import { PRICES, WEEKS } from "./refunds.data";

export type Season = "spring" | "autumn";
export const LATEST = Math.max(...WEEKS.map((w) => w.year));
export const FIRST = Math.min(...WEEKS.map((w) => w.year));

export const series = (season: Season) => WEEKS.filter((w) => w.season === season);
export const week = (year: number, season: Season) => series(season).find((w) => w.year === year)!;

const price = new Map(PRICES);
/** A year's dollars restated at April prices of the latest year. */
export const real = (value: number, year: number) => (value * price.get(LATEST)!) / price.get(year)!;

export const change = (now: number, then: number) => 100 * (now / then - 1);
/** Refunds issued per 100 returns received. */
export const refundRate = (w: { refunds: number; received: number }) => (100 * w.refunds) / w.received;
