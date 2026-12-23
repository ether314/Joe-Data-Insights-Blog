/**
 * Drug shortages. Built December 23, 2026 from coverage of the USP annual report.
 */

export const FORMS = [
  {
    "form": "Sterile injectables",
    "share": 71
  },
  {
    "form": "Oral solids",
    "share": 16
  },
  {
    "form": "Everything else",
    "share": 13
  }
];

export const GEO = [
  {
    "where": "United States",
    "Share of injectable volume": 47,
    "Share of injectable volume in shortage": 57
  },
  {
    "where": "European Union",
    "Share of injectable volume": 20,
    "Share of injectable volume in shortage": 5
  },
  {
    "where": "India",
    "Share of injectable volume": 16,
    "Share of injectable volume in shortage": 26
  }
];

export const DISCONTINUED = [
  {
    "year": "2024",
    "Discontinued": 106
  },
  {
    "year": "2025",
    "Discontinued": 170
  }
];

export const LENGTH = [
  {
    "year": "2019",
    "Years": 2.0
  },
  {
    "year": "2024",
    "Years": 4.3
  },
  {
    "year": "2025",
    "Years": 5.3
  }
];

export const SOURCE_NOTE =
  "Source: U.S. Pharmacopeia annual drug shortages report (2025 data), as released and reported in 2026.";
