/** Numbers derived from the fireball list, shared by the article, its chart and its art. */
import type { Fireball } from "./fireballs.data.ts";

export const yearOf = (fireball: Fireball) => Number(fireball[0].slice(0, 4));
export const dayOf = (fireball: Fireball) => fireball[0].slice(0, 10);
export const isLocated = (fireball: Fireball) => fireball[1] !== null && fireball[2] !== null;

export const totalKt = (list: Fireball[]) => list.reduce((sum, fireball) => sum + fireball[3], 0);

/** A total for the header: small ones keep decimals, so fireballs in view never read as 0 kt. */
export const formatTotalKt = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: value < 10 ? 2 : 0 });

/** Most energetic first; equal energies keep date order. */
export const largest = (list: Fireball[], count: number) =>
  [...list].sort((a, b) => b[3] - a[3] || a[0].localeCompare(b[0])).slice(0, count);

/** Share (0 to 1) of all the estimated energy that the `count` biggest fireballs hold. */
export const energyShare = (list: Fireball[], count: number) => totalKt(largest(list, count)) / totalKt(list);

export type YearCount = { year: number; count: number };

/** One entry for every year from the first record to the last, empty years included. */
export function yearCounts(list: Fireball[]): YearCount[] {
  if (!list.length) return [];
  const years = list.map(yearOf);
  const first = Math.min(...years);
  const counts = Array.from({ length: Math.max(...years) - first + 1 }, (_, i) => ({ year: first + i, count: 0 }));
  for (const year of years) counts[year - first].count++;
  return counts;
}

/** What the map shows for a year on the scrubber: that year alone, or everything up to it. */
export const fireballsInView = (list: Fireball[], year: number, onlyYear: boolean) =>
  list.filter((fireball) => (onlyYear ? yearOf(fireball) === year : yearOf(fireball) <= year));

export function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

/** Entries that repeat an earlier one's clock time, position and energy on another date. */
export function repeats(list: Fireball[]): number {
  const keys = list.filter(isLocated).map((f) => [f[0].slice(11), f[1], f[2], f[3]].join());
  return keys.length - new Set(keys).size;
}

/** 54.8, 61.1 → "54.8°N, 61.1°E" */
export function coordinates(fireball: Fireball): string {
  const [, lat, lon] = fireball;
  if (lat === null || lon === null) return "not reported";
  return `${Math.abs(lat).toFixed(1)}°${lat < 0 ? "S" : "N"}, ${Math.abs(lon).toFixed(1)}°${lon < 0 ? "W" : "E"}`;
}

/** Place on a flat 360 × 180 world map whose left edge is at longitude `west`. */
export const mapPoint = (lat: number, lon: number, west: number) => ({
  x: (((lon - west) % 360) + 360) % 360,
  y: 90 - lat,
});

/** Core radius of a point, before scaling to the map: grows with energy, far slower than in proportion. */
export const pointRadius = (impactKt: number) => 1.2 + 2 * impactKt ** 0.4;
