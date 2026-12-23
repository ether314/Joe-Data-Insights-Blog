/**
 * Adaptation finance. Published values only, retrieved December 23, 2026.
 * NEED_VS_FLOWS: UNEP Adaptation Gap Report 2026 (developing countries, US$ billions a year).
 * BY_SOURCE: CPI Global Landscape of Climate Finance 2026, figure 4.2 (US$ billions;
 * excludes finance with no specified source).
 * COVERAGE: Swiss Re Institute natural catastrophe insurance resilience index, 2025, percent.
 */

export const NEED_VS_FLOWS = [
  {
    "name": "Flows in 2024 (upper estimate)",
    "billions": 31.7,
    "kind": "actual"
  },
  {
    "name": "Glasgow goal for 2025",
    "billions": 40,
    "kind": "goal"
  },
  {
    "name": "COP30 tripling aim, 2035 (upper)",
    "billions": 120,
    "kind": "goal"
  },
  {
    "name": "Estimated need by 2035",
    "billions": 305,
    "kind": "need"
  }
];

export const BY_SOURCE = [
  {
    "year": 2019,
    "International public": 26,
    "Domestic public": 19,
    "Private": 3
  },
  {
    "year": 2020,
    "International public": 36,
    "Domestic public": 18,
    "Private": 2
  },
  {
    "year": 2021,
    "International public": 31,
    "Domestic public": 44,
    "Private": 2
  },
  {
    "year": 2022,
    "International public": 39,
    "Domestic public": 35,
    "Private": 7
  },
  {
    "year": 2023,
    "International public": 40,
    "Domestic public": 14,
    "Private": 9
  },
  {
    "year": 2024,
    "International public": 41,
    "Domestic public": 19,
    "Private": 4
  }
];

export const COVERAGE = [
  {
    "region": "Advanced Europe, Middle East and Africa",
    "pct": 41.3,
    "label": "41.3%"
  },
  {
    "region": "North America",
    "pct": 41,
    "label": "40-42%"
  },
  {
    "region": "Advanced Asia-Pacific",
    "pct": 29.1,
    "label": "29.1%"
  },
  {
    "region": "World",
    "pct": 27.3,
    "label": "27.3%"
  },
  {
    "region": "Latin America and emerging EMEA",
    "pct": 8.5,
    "label": "8-9%"
  },
  {
    "region": "Emerging Asia",
    "pct": 5,
    "label": "5%"
  }
];

export const SOURCE_NOTE =
  "Sources: UNEP Adaptation Gap Report 2026; Climate Policy Initiative, Global Landscape of Climate Finance 2026; Swiss Re Institute, 2025 protection gap estimates.";
