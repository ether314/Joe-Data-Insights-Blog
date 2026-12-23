/**
 * Chipmaking equipment. Built December 23, 2026. US$ billions.
 * FORECAST: SEMI year-end forecast, December 9, 2026. Some segment values are
 * computed from SEMI's published growth rates.
 * REGIONS: SEMI billings, released April 2026 (2024 values follow from the stated changes).
 * GROWTH: SEMI forecast change for 2026, percent.
 */

export const FORECAST = [
  {
    "year": "2025",
    "Wafer fab": 116.9,
    "Test": 11.7,
    "Assembly and packaging": 6.1
  },
  {
    "year": "2026 forecast",
    "Wafer fab": 156.7,
    "Test": 17.7,
    "Assembly and packaging": 7.7
  },
  {
    "year": "2027 forecast",
    "Wafer fab": 206.8,
    "Test": 23.5,
    "Assembly and packaging": 9.6
  },
  {
    "year": "2028 forecast",
    "Wafer fab": 239.6,
    "Test": 27.9,
    "Assembly and packaging": 11.2
  }
];

export const REGIONS = [
  {
    "region": "China",
    "2024": 49.5,
    "2025": 49.3
  },
  {
    "region": "Taiwan",
    "2024": 16.6,
    "2025": 31.5
  },
  {
    "region": "Korea",
    "2024": 20.5,
    "2025": 25.8
  },
  {
    "region": "North America",
    "2024": 13.7,
    "2025": 10.9
  },
  {
    "region": "Japan",
    "2024": 7.8,
    "2025": 9.5
  },
  {
    "region": "Rest of world",
    "2024": 4.2,
    "2025": 5.2
  },
  {
    "region": "Europe",
    "2024": 4.9,
    "2025": 2.9
  }
];

export const GROWTH = [
  {
    "segment": "DRAM equipment",
    "pct": 65.0
  },
  {
    "segment": "NAND equipment",
    "pct": 56.3
  },
  {
    "segment": "Test",
    "pct": 50.8
  },
  {
    "segment": "All equipment",
    "pct": 35.1
  },
  {
    "segment": "Wafer fab",
    "pct": 34.1
  },
  {
    "segment": "Assembly and packaging",
    "pct": 25.8
  }
];

export const SOURCE_NOTE =
  "Sources: SEMI year-end equipment forecast (December 9, 2026) and 2025 billings release (April 2026). Some segment values are computed from SEMI's growth rates.";
