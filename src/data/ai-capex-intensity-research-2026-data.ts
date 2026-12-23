/**
 * Capital spending against revenue. Built December 23, 2026.
 * Intensity: purchases of property and equipment divided by revenue, percent.
 * fcf: (operating cash flow minus that spending) divided by revenue, percent.
 * LATEST: twelve months to September 30, 2026 (Oracle: to November 30, 2026).
 * HISTORY: each company's own fiscal year. SEC XBRL data; Oracle revenue from
 * stockanalysis.com.
 */

export const LATEST = [
  {
    "company": "Oracle",
    "intensity": 121.4,
    "fcf": -55.5,
    "capex": 94.5,
    "revenue": 77.8,
    "fy2020": 4.0
  },
  {
    "company": "Meta",
    "intensity": 43.2,
    "fcf": 11.9,
    "capex": 104.4,
    "revenue": 241.6,
    "fy2020": 17.6
  },
  {
    "company": "Microsoft",
    "intensity": 39.2,
    "fcf": 17.3,
    "capex": 135.9,
    "revenue": 346.4,
    "fy2020": 10.8
  },
  {
    "company": "Alphabet",
    "intensity": 33.9,
    "fcf": 4.2,
    "capex": 159.8,
    "revenue": 471.1,
    "fy2020": 12.2
  },
  {
    "company": "Amazon",
    "intensity": 27.0,
    "fcf": -5.9,
    "capex": 215.2,
    "revenue": 797.5,
    "fy2020": 10.4
  }
];

export const HISTORY = [
  {
    "year": "FY2020",
    "Microsoft": 10.8,
    "Alphabet": 12.2,
    "Amazon": 10.4,
    "Meta": 17.6,
    "Oracle": 4.0
  },
  {
    "year": "FY2021",
    "Microsoft": 12.3,
    "Alphabet": 9.6,
    "Amazon": 13.0,
    "Meta": 15.8,
    "Oracle": 5.3
  },
  {
    "year": "FY2022",
    "Microsoft": 12.0,
    "Alphabet": 11.1,
    "Amazon": 12.4,
    "Meta": 26.7,
    "Oracle": 10.6
  },
  {
    "year": "FY2023",
    "Microsoft": 13.3,
    "Alphabet": 10.5,
    "Amazon": 9.2,
    "Meta": 20.0,
    "Oracle": 17.4
  },
  {
    "year": "FY2024",
    "Microsoft": 18.1,
    "Alphabet": 15.0,
    "Amazon": 13.0,
    "Meta": 22.6,
    "Oracle": 13.0
  },
  {
    "year": "FY2025",
    "Microsoft": 22.9,
    "Alphabet": 22.7,
    "Amazon": 18.4,
    "Meta": 34.7,
    "Oracle": 37.0
  },
  {
    "year": "FY2026",
    "Microsoft": 34.9,
    "Oracle": 82.6
  }
];

export const SOURCE_NOTE =
  "Sources: SEC EDGAR XBRL data for Microsoft, Alphabet, Amazon, Meta and Oracle; Oracle revenue from stockanalysis.com. Retrieved December 23, 2026.";
