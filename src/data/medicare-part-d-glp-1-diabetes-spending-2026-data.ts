/**
 * Diabetes GLP-1 drugs in Medicare Part D. Built December 23, 2026.
 * Gross drug spending before rebates, US$ billions. 2020-2024: CMS annual Part D
 * spending by drug. 2025: CMS quarterly file, full year (preliminary).
 * Diabetes brands only; weight-loss brands and insulin combinations are excluded.
 */

export const BY_YEAR = [
  {
    "year": "2020",
    "spend": 7.0,
    "share": 3.6,
    "total": 194.1
  },
  {
    "year": "2021",
    "spend": 10.0,
    "share": 4.7,
    "total": 213.5
  },
  {
    "year": "2022",
    "spend": 13.9,
    "share": 5.8,
    "total": 239.8
  },
  {
    "year": "2023",
    "spend": 22.2,
    "share": 8.1,
    "total": 275.8
  },
  {
    "year": "2024",
    "spend": 27.2,
    "share": 9.4,
    "total": 288.7
  },
  {
    "year": "2025",
    "spend": 37.2,
    "share": 10.6,
    "total": 350.7
  }
];

export const DRUGS_2025 = [
  {
    "drug": "Ozempic",
    "spend": 16.15
  },
  {
    "drug": "Mounjaro",
    "spend": 14.08
  },
  {
    "drug": "Trulicity",
    "spend": 4.83
  },
  {
    "drug": "Rybelsus",
    "spend": 2.03
  },
  {
    "drug": "Other",
    "spend": 0.14
  }
];

export const TOP_DRUGS_2025 = [
  {
    "drug": "Eliquis",
    "spend": 24.0
  },
  {
    "drug": "Ozempic",
    "spend": 16.2
  },
  {
    "drug": "Jardiance",
    "spend": 15.1
  },
  {
    "drug": "Mounjaro",
    "spend": 14.1
  },
  {
    "drug": "Farxiga",
    "spend": 6.7
  },
  {
    "drug": "Xarelto",
    "spend": 6.6
  },
  {
    "drug": "Trelegy Ellipta",
    "spend": 6.5
  },
  {
    "drug": "Xtandi",
    "spend": 5.1
  }
];

export const SOURCE_NOTE =
  "Source: CMS Medicare Part D spending by drug (annual 2020-2024; quarterly file for 2025). Gross spending before rebates.";
