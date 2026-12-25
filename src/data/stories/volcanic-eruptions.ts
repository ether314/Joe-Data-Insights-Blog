/** Numbers derived from the eruption database, shared by the article and its charts. */

export interface Eruption {
  id: number;
  /** Negative years are BCE. */
  year: number;
  month: number | null;
  day: number | null;
  name: string;
  country: string | null;
  lat: number;
  lon: number;
  /** Volcanic Explosivity Index; null where NOAA gives no rating. */
  vei: number | null;
  /** Total recorded deaths, linked tsunamis and earthquakes included; null where no number is recorded. */
  deaths: number | null;
  tsunami: boolean;
  quake: boolean;
}

export interface EruptionData {
  retrieved: string;
  /** Database records NOAA does not flag as eruptions, left out here. */
  excluded: number;
  eruptions: Eruption[];
}

/** The rating from which this story calls an eruption a giant. */
export const GIANT = 6;

/**
 * Radius of a point's core on a map `width` pixels wide, for the map and its legend alike. It grows
 * faster than the rating so the giants stand out. An unrated eruption is drawn as small as a VEI 1.
 */
export const pointRadius = (vei: number | null, width: number) =>
  (1.6 + (vei ?? 1) ** 1.7 * 0.45) * Math.min(1.3, Math.max(0.42, width / 900));

export const isGiant = (eruption: Eruption) => eruption.vei !== null && eruption.vei >= GIANT;

/** Eras end on century boundaries, so each one is a whole number of bars in the century chart. */
export const ERAS = [
  { key: "all", label: "All years", from: -Infinity, to: Infinity },
  { key: "early", label: "To 1500", from: -Infinity, to: 1500 },
  { key: "1501", label: "1501–1800", from: 1501, to: 1800 },
  { key: "1801", label: "1801–1900", from: 1801, to: 1900 },
  { key: "1901", label: "1901–2000", from: 1901, to: 2000 },
  { key: "2001", label: "Since 2001", from: 2001, to: Infinity },
] as const;

export type Era = (typeof ERAS)[number];

export const inEra = (eruptions: Eruption[], era: Era) =>
  eruptions.filter((eruption) => eruption.year >= era.from && eruption.year <= era.to);

export const yearLabel = (year: number) => (year < 0 ? `${-year} BCE` : String(year));

/** Most recorded deaths first. An eruption with no recorded number is not ranked. */
export const deadliest = (eruptions: Eruption[], count: number) =>
  eruptions
    .filter((eruption) => (eruption.deaths ?? 0) > 0)
    .sort((a, b) => b.deaths! - a.deaths! || a.year - b.year)
    .slice(0, count);

export interface Century {
  /** 0 stands for every year BCE; 1 is the years 1 to 100. */
  century: number;
  from: number;
  to: number;
  total: number;
  giant: number;
}

/** One row for all BCE years, then one per century up to the latest, empty ones included. */
export function centuryCounts(eruptions: Eruption[]): Century[] {
  const of = (year: number) => (year < 0 ? 0 : Math.ceil(year / 100));
  const last = Math.max(...eruptions.map((eruption) => of(eruption.year)));
  const rows = Array.from({ length: last + 1 }, (_, century) => ({
    century,
    from: century === 0 ? -Infinity : (century - 1) * 100 + 1,
    to: century === 0 ? -1 : century * 100,
    total: 0,
    giant: 0,
  }));
  for (const eruption of eruptions) {
    const row = rows[of(eruption.year)];
    row.total++;
    if (isGiant(eruption)) row.giant++;
  }
  return rows;
}

export function summary({ eruptions }: EruptionData) {
  const between = (from: number, to: number) =>
    eruptions.filter((eruption) => eruption.year >= from && eruption.year <= to).length;
  const fatal = eruptions.filter((eruption) => (eruption.deaths ?? 0) > 0);
  const deaths = fatal.reduce((sum, eruption) => sum + eruption.deaths!, 0);
  const topTen = deadliest(eruptions, 10);
  const countries = new Map<string, number>();
  for (const { country } of eruptions) {
    if (country) countries.set(country, (countries.get(country) ?? 0) + 1);
  }
  const latest = eruptions[eruptions.length - 1];
  return {
    total: eruptions.length,
    first: eruptions[0].year,
    latest: latest.year,
    unrated: eruptions.filter((eruption) => eruption.vei === null).length,
    giant: eruptions.filter(isGiant).length,
    fatal: fatal.length,
    deaths,
    topTen,
    topTenGiants: topTen.filter(isGiant).length,
    topTenSharePct: Math.round((100 * topTen.reduce((sum, eruption) => sum + eruption.deaths!, 0)) / deaths),
    firstMillennium: between(1, 1000),
    nineteenth: between(1801, 1900),
    twentieth: between(1901, 2000),
    since1801: between(1801, Infinity),
    topCountries: [...countries].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5),
  };
}
