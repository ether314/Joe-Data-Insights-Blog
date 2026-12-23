import { LAKES, type Lake } from "./lake-levels.data";

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const FEET = 3.28084;

export const lake = (id: string) => LAKES.find((l) => l.id === id)!;
export const readings = (l: Lake) =>
  l.years.flatMap((y) => y.months.flatMap((level, month) => (level === null ? [] : [{ year: y.year, month, level }])));
export const lowest = (l: Lake) => readings(l).reduce((a, b) => (b.level < a.level ? b : a));
export const highest = (l: Lake) => readings(l).reduce((a, b) => (b.level > a.level ? b : a));
/** Every month that reached a given level, so that ties are all named. */
export const monthsAt = (l: Lake, level: number) =>
  readings(l)
    .filter((r) => r.level === level)
    .map((r) => `${MONTHS[r.month]} ${r.year}`)
    .join(" and ");
export const latest = (l: Lake) => readings(l).at(-1)!;
/** Years with all twelve months. */
export const fullYears = (l: Lake) => l.years.filter((y) => y.months.every((v) => v !== null));
export const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
/** One calendar month across all complete years. */
export const monthStats = (l: Lake, month: number) => {
  const v = fullYears(l).map((y) => y.months[month]!);
  return { low: Math.min(...v), high: Math.max(...v), mean: mean(v) };
};
/** Average departure of each month from its own year's mean. */
export const season = (l: Lake) => MONTHS.map((_, m) => mean(fullYears(l).map((y) => y.months[m]! - mean(y.months as number[]))));
