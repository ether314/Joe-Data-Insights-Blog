/** Numbers and chart geometry shared by the sunspot article, its chart and its hero image. */
import type { MonthRow } from "./sunspots.data.ts";

export type CycleStart = { number: number; start: string };
export type Point = { t: number; month: string; observed: number; smoothed: number | null };
export type Cycle = { number: number; start: string; points: Point[] };

export const CYCLE_COLORS: Record<number, string> = { 23: "#a78bfa", 24: "#fbbf24", 25: "#22d3ee" };

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Months from `start` to `month`, both "YYYY-MM". */
export function monthsBetween(start: string, month: string): number {
  const index = (iso: string) => Number(iso.slice(0, 4)) * 12 + Number(iso.slice(5, 7)) - 1;
  return index(month) - index(start);
}

/** The month `t` months after `start`. */
export function monthAt(start: string, t: number): string {
  const index = Number(start.slice(0, 4)) * 12 + Number(start.slice(5, 7)) - 1 + t;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, "0")}`;
}

/** "2024-10" → "October 2024" */
export const longMonth = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

/** Each month goes to the latest cycle that had started by then; `t` counts from that start. */
export function splitCycles(rows: MonthRow[], starts: CycleStart[]): Cycle[] {
  return starts.map(({ number, start }, i) => {
    const end = starts[i + 1]?.start;
    const points = rows
      .filter(([month]) => month >= start && (!end || month < end))
      .map(([month, observed, smoothed]) => ({ t: monthsBetween(start, month), month, observed, smoothed }));
    return { number, start, points };
  });
}

/** The first month of a cycle that every cycle has data for. */
export const sharedFrom = (cycles: Cycle[]) => Math.max(...cycles.map((c) => c.points[0].t));

export const lastT = (cycle: Cycle) => cycle.points[cycle.points.length - 1].t;

export const pointAt = (cycle: Cycle, t: number) => cycle.points.find((p) => p.t === t) ?? null;

/** Highest 13-month average of a cycle. */
export function smoothedPeak(cycle: Cycle): Point & { smoothed: number } {
  const known = cycle.points.filter((p): p is Point & { smoothed: number } => p.smoothed !== null);
  return known.reduce((best, p) => (p.smoothed > best.smoothed ? p : best));
}

export const highestMonth = (cycle: Cycle) =>
  cycle.points.reduce((best, p) => (p.observed > best.observed ? p : best));

/** Mean monthly count from month `from` through month `to`; null if the cycle has not got that far. */
export function averageBetween(cycle: Cycle, from: number, to: number): number | null {
  if (to < from || lastT(cycle) < to) return null;
  const inside = cycle.points.filter((p) => p.t >= from && p.t <= to);
  return inside.reduce((sum, p) => sum + p.observed, 0) / inside.length;
}

/** Months, at the same age, in which `cycle` counted more spots than `other`. */
export function monthsAhead(cycle: Cycle, other: Cycle, from: number) {
  let ahead = 0;
  let compared = 0;
  for (const p of cycle.points) {
    const match = p.t >= from ? pointAt(other, p.t) : null;
    if (!match) continue;
    compared++;
    if (p.observed > match.observed) ahead++;
  }
  return { ahead, compared };
}

/** A round dial: the angle is the age of the cycle, the radius the sunspot number. */
export type Dial = { cx: number; cy: number; inner: number; outer: number; months: number; max: number };

export function dialXY(dial: Dial, t: number, value: number): [number, number] {
  const angle = (t / dial.months) * 2 * Math.PI - Math.PI / 2;
  const radius = dial.inner + (value / dial.max) * (dial.outer - dial.inner);
  return [dial.cx + radius * Math.cos(angle), dial.cy + radius * Math.sin(angle)];
}

/** Whole years around the dial, with room for the longest cycle. */
export const dialMonths = (cycles: Cycle[]) => Math.ceil((Math.max(...cycles.map(lastT)) + 2) / 12) * 12;

/** SVG path of the 13-month average, up to month `upTo`. */
export function smoothedPath(cycle: Cycle, xy: (t: number, value: number) => [number, number], upTo = Infinity): string {
  return cycle.points
    .filter((p) => p.smoothed !== null && p.t <= upTo)
    .map((p, i) => {
      const [x, y] = xy(p.t, p.smoothed as number);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join("");
}

/** The latest months, which are too recent to have a 13-month average yet. */
export function recentPoints(cycle: Cycle): Point[] {
  let i = cycle.points.length;
  while (i > 0 && cycle.points[i - 1].smoothed === null) i--;
  return cycle.points.slice(i);
}
