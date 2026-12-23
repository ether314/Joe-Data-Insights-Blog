import { FIRST_YEAR, LAST_YEAR, STORMS, type Storm } from "./hurricane-season.data";

export type Level = "named" | "hurricane" | "major";
export const LEVELS: { id: Level; label: string }[] = [
  { id: "named", label: "Named storms" },
  { id: "hurricane", label: "Hurricanes" },
  { id: "major", label: "Major hurricanes" },
];
export const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const YEARS = LAST_YEAR - FIRST_YEAR + 1;
/** Month-day strings on which storms first reached a level. */
export const days = (level: Level, storms: Storm[] = STORMS) => storms.flatMap((s) => (s[level] ? [s[level] as string] : []));
export const between = (level: Level, from: string, to: string, storms: Storm[] = STORMS) => days(level, storms).filter((d) => d >= from && d <= to).length;
export const pct = (part: number, whole: number) => Math.round((100 * part) / whole);
export const median = (level: Level) => {
  const v = days(level).sort();
  return v[Math.floor(v.length / 2)];
};
export const dateText = (d: string) => `${MONTH_NAMES[Number(d.slice(0, 2)) - 1]} ${Number(d.slice(3))}`;
