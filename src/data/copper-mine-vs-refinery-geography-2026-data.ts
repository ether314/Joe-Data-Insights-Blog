/**
 * Copper mine vs refinery geography — USGS Mineral Commodity Summaries 2026.
 * Units: thousand metric tons (kt) copper content unless noted.
 * World refinery > world mine because secondary (scrap) refining is included.
 */

export const SOURCE_NOTE =
  "Mine production, refinery production, and reserves from USGS Mineral Commodity Summaries 2026 (February 2026), Copper chapter. 2025 figures are USGS estimates (e). Shares use USGS rounded world totals (mine 23,000 kt; refinery 27,000 kt; reserves 980,000 kt). Refinery totals include primary and secondary refined copper. US import-source shares are USGS 2020–23 averages for refined copper.";

export const USGS_MCS_URL =
  "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-copper.pdf";

export type Confidence = "disclosed" | "estimated";

export type CopperCountry = {
  country: string;
  shortLabel: string;
  iso: string;
  mine2024Kt: number;
  mine2025Kt: number;
  refine2024Kt: number;
  refine2025Kt: number;
  reservesKt: number | null;
  confidence: Confidence;
  note?: string;
};

/** USGS MCS 2026 world mine and refinery production table (copper) */
export const COUNTRIES: CopperCountry[] = [
  {
    country: "Chile",
    shortLabel: "Chile",
    iso: "CL",
    mine2024Kt: 5_510,
    mine2025Kt: 5_300,
    refine2024Kt: 1_940,
    refine2025Kt: 1_700,
    reservesKt: 180_000,
    confidence: "estimated",
    note: "World’s largest miner; refined output far below mine tons",
  },
  {
    country: "Congo (Kinshasa)",
    shortLabel: "DRC",
    iso: "CD",
    mine2024Kt: 2_990,
    mine2025Kt: 3_200,
    refine2024Kt: 2_560,
    refine2025Kt: 2_800,
    reservesKt: 80_000,
    confidence: "estimated",
    note: "Second-largest mine gain in 2025, after Russia",
  },
  {
    country: "Peru",
    shortLabel: "Peru",
    iso: "PE",
    mine2024Kt: 2_740,
    mine2025Kt: 2_700,
    refine2024Kt: 385,
    refine2025Kt: 340,
    reservesKt: 85_000,
    confidence: "estimated",
    note: "Classic concentrate-export miner",
  },
  {
    country: "China",
    shortLabel: "China",
    iso: "CN",
    mine2024Kt: 1_840,
    mine2025Kt: 1_800,
    refine2024Kt: 12_400,
    refine2025Kt: 14_000,
    reservesKt: 41_000,
    confidence: "estimated",
    note: "Refinery giant; imports concentrates and scrap",
  },
  {
    country: "United States",
    shortLabel: "United States",
    iso: "US",
    mine2024Kt: 1_050,
    mine2025Kt: 1_000,
    refine2024Kt: 921,
    refine2025Kt: 850,
    reservesKt: 47_000,
    confidence: "estimated",
  },
  {
    country: "Indonesia",
    shortLabel: "Indonesia",
    iso: "ID",
    mine2024Kt: 1_010,
    mine2025Kt: 710,
    refine2024Kt: 349,
    refine2025Kt: 400,
    reservesKt: 21_000,
    confidence: "estimated",
    note: "Mine output fell in 2025 while refining rose",
  },
  {
    country: "Russia",
    shortLabel: "Russia",
    iso: "RU",
    mine2024Kt: 1_020,
    mine2025Kt: 1_300,
    refine2024Kt: 896,
    refine2025Kt: 950,
    reservesKt: 80_000,
    confidence: "estimated",
  },
  {
    country: "Australia",
    shortLabel: "Australia",
    iso: "AU",
    mine2024Kt: 765,
    mine2025Kt: 730,
    refine2024Kt: 434,
    refine2025Kt: 460,
    reservesKt: 100_000,
    confidence: "estimated",
  },
  {
    country: "Kazakhstan",
    shortLabel: "Kazakhstan",
    iso: "KZ",
    mine2024Kt: 724,
    mine2025Kt: 710,
    refine2024Kt: 498,
    refine2025Kt: 500,
    reservesKt: 20_000,
    confidence: "estimated",
  },
  {
    country: "Mexico",
    shortLabel: "Mexico",
    iso: "MX",
    mine2024Kt: 717,
    mine2025Kt: 690,
    refine2024Kt: 489,
    refine2025Kt: 480,
    reservesKt: 53_000,
    confidence: "estimated",
    note: "Mine and refinery output both slipped in 2025",
  },
  {
    country: "Zambia",
    shortLabel: "Zambia",
    iso: "ZM",
    mine2024Kt: 823,
    mine2025Kt: 940,
    refine2024Kt: 189,
    refine2025Kt: 270,
    reservesKt: 21_000,
    confidence: "estimated",
  },
  {
    country: "Canada",
    shortLabel: "Canada",
    iso: "CA",
    mine2024Kt: 515,
    mine2025Kt: 500,
    refine2024Kt: 324,
    refine2025Kt: 320,
    reservesKt: 7_000,
    confidence: "estimated",
  },
  {
    country: "Poland",
    shortLabel: "Poland",
    iso: "PL",
    mine2024Kt: 400,
    mine2025Kt: 410,
    refine2024Kt: 589,
    refine2025Kt: 560,
    reservesKt: 33_000,
    confidence: "estimated",
  },
  {
    country: "India",
    shortLabel: "India",
    iso: "IN",
    mine2024Kt: 27,
    mine2025Kt: 23,
    refine2024Kt: 545,
    refine2025Kt: 620,
    reservesKt: 2_200,
    confidence: "estimated",
    note: "Tiny mine, mid-tier refiner",
  },
  {
    country: "Japan",
    shortLabel: "Japan",
    iso: "JP",
    mine2024Kt: 0,
    mine2025Kt: 0,
    refine2024Kt: 1_570,
    refine2025Kt: 1_400,
    reservesKt: null,
    confidence: "estimated",
    note: "Zero mine; imports concentrates for smelting",
  },
  {
    country: "Germany",
    shortLabel: "Germany",
    iso: "DE",
    mine2024Kt: 0,
    mine2025Kt: 0,
    refine2024Kt: 597,
    refine2025Kt: 610,
    reservesKt: null,
    confidence: "estimated",
  },
  {
    country: "Korea, Republic of",
    shortLabel: "S. Korea",
    iso: "KR",
    mine2024Kt: 0,
    mine2025Kt: 0,
    refine2024Kt: 604,
    refine2025Kt: 610,
    reservesKt: null,
    confidence: "estimated",
  },
];

export const WORLD_MINE_2024 = 23_000;
export const WORLD_MINE_2025 = 23_000;
export const WORLD_REFINE_2024 = 27_600;
export const WORLD_REFINE_2025 = 29_000;
export const WORLD_RESERVES = 980_000;

export const HEADLINE = {
  chinaMineSharePct: 7.8, // 1800/23000
  chinaRefineSharePct: 48.3, // 14000/29000
  chinaRefineOverMineRatio: 6.2,
  chinaRefineMinusMinePp: 40.4,
  chileMineSharePct: 23.0, // 5300/23000
  chileRefineSharePct: 5.9, // 1700/29000
  peruMineSharePct: 11.7,
  peruRefineSharePct: 1.2,
  worldMineKt: WORLD_MINE_2025,
  worldRefineKt: WORLD_REFINE_2025,
  top3MineSharePct: 48.7, // CL+CD+PE = 5300+3200+2700 = 11200 / 23000
  top3RefineSharePct: 63.8, // CN+CD+CL = 14000+2800+1700 = 18500 / 29000
};

export const US_SALIENT = {
  mine2025Kt: 1_000,
  refine2025Kt: 850,
  netImportReliancePct: 57,
  apparentConsumption2025Kt: 2_200,
  priceComex2025Cpl: 480,
};

/** USGS US refined copper import sources, 2021–24 average */
export const US_REFINED_IMPORT_SOURCES = [
  { source: "Chile", sharePct: 68 },
  { source: "Canada", sharePct: 16 },
  { source: "Peru", sharePct: 7 },
  { source: "Mexico", sharePct: 6 },
  { source: "Other", sharePct: 3 },
];

export const SOURCES = [
  {
    label: "USGS Mineral Commodity Summaries 2026 — Copper",
    url: USGS_MCS_URL,
  },
];

export function mineShare2025(c: CopperCountry): number {
  return (c.mine2025Kt / WORLD_MINE_2025) * 100;
}

export function refineShare2025(c: CopperCountry): number {
  return (c.refine2025Kt / WORLD_REFINE_2025) * 100;
}

export function mineShare2024(c: CopperCountry): number {
  return (c.mine2024Kt / WORLD_MINE_2024) * 100;
}

export function refineShare2024(c: CopperCountry): number {
  return (c.refine2024Kt / WORLD_REFINE_2024) * 100;
}

/** Refinery share minus mine share (pp). Positive = refine-heavy. */
export function gapPp2025(c: CopperCountry): number {
  return refineShare2025(c) - mineShare2025(c);
}

export function reservesShare(c: CopperCountry): number | null {
  if (c.reservesKt == null) return null;
  return (c.reservesKt / WORLD_RESERVES) * 100;
}

export function fmtKt(n: number): string {
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)} Mt`;
  return `${n.toLocaleString()} kt`;
}

export function fmtPct(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}

export function rankedMiners2025(): CopperCountry[] {
  return COUNTRIES.filter((c) => c.mine2025Kt > 0).sort(
    (a, b) => b.mine2025Kt - a.mine2025Kt,
  );
}

export function rankedRefiners2025(): CopperCountry[] {
  return COUNTRIES.filter((c) => c.refine2025Kt > 0).sort(
    (a, b) => b.refine2025Kt - a.refine2025Kt,
  );
}

/** Largest absolute refine−mine share gaps */
export function rankedGaps2025(): CopperCountry[] {
  return [...COUNTRIES]
    .filter((c) => c.mine2025Kt > 0 || c.refine2025Kt > 0)
    .sort((a, b) => Math.abs(gapPp2025(b)) - Math.abs(gapPp2025(a)));
}

export function mineMovers(): CopperCountry[] {
  return [...COUNTRIES]
    .filter((c) => c.mine2025Kt > 0 || c.mine2024Kt > 0)
    .sort(
      (a, b) =>
        Math.abs(b.mine2025Kt - b.mine2024Kt) -
        Math.abs(a.mine2025Kt - a.mine2024Kt),
    )
    .slice(0, 10);
}
