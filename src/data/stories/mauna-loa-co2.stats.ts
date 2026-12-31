import type { Month } from "./mauna-loa-co2.data.ts";

export const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const monthName = ([year, month]: Month) => `${MONTH_NAMES[month - 1]} ${year}`;

export interface YearCycle {
  year: number;
  /** The highest and lowest monthly readings. */
  peak: Month;
  low: Month;
  /** Widest gap between two months once NOAA's trend is taken out, in ppm. */
  swing: number;
}

/** One entry per calendar year with all twelve months. Part years are left out. */
export function yearCycles(months: Month[]): YearCycle[] {
  const years = new Map<number, Month[]>();
  for (const month of months) {
    const list = years.get(month[0]);
    if (list) list.push(month);
    else years.set(month[0], [month]);
  }
  return [...years]
    .filter(([, list]) => list.length === 12)
    .map(([year, list]) => {
      const season = list.map((m) => m[2] - m[3]);
      return {
        year,
        peak: list.reduce((a, b) => (b[2] > a[2] ? b : a)),
        low: list.reduce((a, b) => (b[2] < a[2] ? b : a)),
        swing: Math.max(...season) - Math.min(...season),
      };
    });
}

/**
 * The latest earlier full year whose highest month is still below `ppm`, a later year's lowest
 * reading. null when no year in the record is that far behind.
 */
export function passedPeak(cycles: YearCycle[], year: number, ppm: number): YearCycle | null {
  let found: YearCycle | null = null;
  for (const cycle of cycles) if (cycle.year < year && cycle.peak[2] < ppm) found = cycle;
  return found;
}

/** Average distance from the trend for each calendar month, per decade, from full years only. */
export function seasonByDecade(months: Month[]): { decade: number; values: number[] }[] {
  const full = new Set(yearCycles(months).map((c) => c.year));
  const decades = new Map<number, number[][]>();
  for (const [year, month, ppm, trend] of months) {
    if (!full.has(year)) continue;
    const decade = year - (year % 10);
    if (!decades.has(decade)) decades.set(decade, Array.from({ length: 12 }, () => []));
    decades.get(decade)![month - 1].push(ppm - trend);
  }
  return [...decades].map(([decade, values]) => ({
    decade,
    values: values.map((list) => list.reduce((sum, v) => sum + v, 0) / list.length),
  }));
}

/** The level at the center of the spiral and at its outer ring. */
export const SPIRAL = { center: 280, edge: 440 };

/**
 * Where a reading sits on a spiral of radius 1: January at the top, months clockwise, farther out
 * means more carbon dioxide. `month` may be fractional, and 13 is the next January.
 */
export function spiralPoint(month: number, ppm: number): { x: number; y: number } {
  const angle = ((month - 1) / 12) * 2 * Math.PI;
  const radius = (ppm - SPIRAL.center) / (SPIRAL.edge - SPIRAL.center);
  return { x: radius * Math.sin(angle), y: -radius * Math.cos(angle) };
}

/**
 * SVG path through months[from..to], curving around the center instead of cutting straight
 * between months. `size` is the radius of the drawing, centered on 0,0.
 */
export function spiralPath(months: Month[], from: number, to: number, size: number): string {
  const STEPS = 3;
  const points: string[] = [];
  const add = (month: number, ppm: number) => {
    const { x, y } = spiralPoint(month, ppm);
    points.push(`${(x * size).toFixed(1)} ${(y * size).toFixed(1)}`);
  };
  for (let i = from; i <= to && i < months.length; i++) {
    const [, month, ppm] = months[i];
    add(month, ppm);
    const next = months[i + 1];
    if (next && i < to) for (let s = 1; s < STEPS; s++) add(month + s / STEPS, ppm + ((next[2] - ppm) * s) / STEPS);
  }
  return points.length ? `M${points.join("L")}` : "";
}
