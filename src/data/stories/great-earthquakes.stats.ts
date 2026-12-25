/** Numbers derived from the earthquake catalog, shared by the article, its chart and its hero image. */
import type { Quake } from "./great-earthquakes.data.ts";

/** Magnitude 8 and above is what seismologists call "great"; 7 to 7.9 is "major". */
export const GREAT = 8;

export const yearOf = (quake: Quake) => Number(quake[0].slice(0, 4));

/** Energy of one quake relative to others: it grows by 10^1.5 (about 32×) per whole magnitude. */
export const relativeEnergy = (magnitude: number) => 10 ** (1.5 * magnitude);

/** Biggest first; equal magnitudes keep date order. */
export const largest = (quakes: Quake[], count: number) =>
  [...quakes].sort((a, b) => b[4] - a[4] || a[0].localeCompare(b[0])).slice(0, count);

/** Share (0 to 1) of all the energy that the `count` biggest quakes released. */
export function energyShare(quakes: Quake[], count: number): number {
  const sum = (list: Quake[]) => list.reduce((total, quake) => total + relativeEnergy(quake[4]), 0);
  return sum(largest(quakes, count)) / sum(quakes);
}

export type Decade = { decade: number; major: number; great: number; total: number };

export function decadeCounts(quakes: Quake[]): Decade[] {
  const decades = new Map<number, Decade>();
  for (const quake of quakes) {
    const decade = Math.floor(yearOf(quake) / 10) * 10;
    const entry = decades.get(decade) ?? { decade, major: 0, great: 0, total: 0 };
    entry[quake[4] >= GREAT ? "great" : "major"]++;
    entry.total++;
    decades.set(decade, entry);
  }
  return [...decades.values()].sort((a, b) => a.decade - b.decade);
}

/** What the map shows for a year on the scrubber: that year alone, or everything up to it. */
export const quakesInView = (quakes: Quake[], year: number, onlyYear: boolean) =>
  quakes.filter((quake) => (onlyYear ? yearOf(quake) === year : yearOf(quake) <= year));

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "1960-05-22" → "May 22, 1960" */
export function longDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}
