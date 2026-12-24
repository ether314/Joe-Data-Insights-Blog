// Totals derived from the daily screening counts, shared by the post and charts.
import { DAYS } from "./screenings.data";

const COUNTS = new Map(DAYS);
export const LAST = DAYS[DAYS.length - 1][0];
export const YEAR = Number(LAST.slice(0, 4));
export const CUTOFF = LAST.slice(5);
export const YEARS = Array.from({ length: YEAR - 2019 + 1 }, (_, i) => 2019 + i);

const sum = (rows: [string, number][]) => rows.reduce((s, [, v]) => s + v, 0);
export const inYear = (y: number) => DAYS.filter(([d]) => d.startsWith(`${y}-`));
export const total = (y: number) => sum(inYear(y));
/** January 1 to the same calendar date as the latest reading. */
export const toDate = (y: number) => sum(inYear(y).filter(([d]) => d.slice(5) <= CUTOFF));
export const change = (now: number, then: number) => 100 * (now / then - 1);

const shift = (iso: string, days: number) => new Date(Date.parse(iso) + days * 86400000).toISOString().slice(0, 10);
/** Change against the same weekdays 52 weeks earlier, for days between two dates. */
export function sameWeekday(from: string, to: string) {
  const rows = DAYS.filter(([d]) => d >= from && d <= to);
  return change(sum(rows), rows.reduce((s, [d]) => s + COUNTS.get(shift(d, -364))!, 0));
}

export const MONTHS = Array.from({ length: Number(LAST.slice(5, 7)) }, (_, i) => {
  const month = String(i + 1).padStart(2, "0");
  const pick = (y: number) => sum(inYear(y).filter(([d]) => d.slice(5, 7) === month && d.slice(5) <= CUTOFF));
  return { month: i + 1, before: pick(YEAR - 1), now: pick(YEAR) };
});

/** Record counts as announced at the time, read from news reports of each day. */
export const ANNOUNCED = [
  { date: "2024-07-07", announced: 3013413, outlet: "CBS News", title: "Record 3 million passengers passed through TSA checkpoints Sunday after July 4th", url: "https://www.cbsnews.com/news/tsa-airport-security-screen-record-3-million" },
  { date: "2025-11-30", announced: 3133924, outlet: "FOX 5 DC", title: "TSA sets all time record for daily screenings", url: "https://www.fox5dc.com/news/tsa-sets-all-time-record-screenings" },
].map((a) => ({ ...a, archived: COUNTS.get(a.date)! }));

export const BUSIEST = [...DAYS].sort((a, b) => b[1] - a[1]).slice(0, 10);

export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const weekdayAverage = (y: number, i: number) => {
  const rows = inYear(y).filter(([d]) => (new Date(`${d}T00:00:00Z`).getUTCDay() + 6) % 7 === i);
  return sum(rows) / rows.length;
};

/** Wednesday before, Thanksgiving Day, and the Sunday after. */
export function thanksgiving(y: number) {
  const first = new Date(Date.UTC(y, 10, 1)).getUTCDay();
  const thursday = new Date(Date.UTC(y, 10, 1 + ((4 - first + 7) % 7) + 21)).toISOString().slice(0, 10);
  return { year: y, date: thursday, wednesday: COUNTS.get(shift(thursday, -1))!, thursday: COUNTS.get(thursday)!, sunday: COUNTS.get(shift(thursday, 3))! };
}
