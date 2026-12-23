/**
 * Real wage growth. Built December 23, 2026 from the Atlanta Fed tracker and CPI.
 */

export const REAL = [
  {
    "year": "2020",
    "Lowest paid": 2.9,
    "Second": 2.0,
    "Third": 1.9,
    "Highest paid": 1.6
  },
  {
    "year": "2021",
    "Lowest paid": 2.0,
    "Second": 1.0,
    "Third": 1.0,
    "Highest paid": 0.6
  },
  {
    "year": "2022",
    "Lowest paid": 0.2,
    "Second": -0.8,
    "Third": -2.4,
    "Highest paid": -3.1
  },
  {
    "year": "2023",
    "Lowest paid": 0.2,
    "Second": 0.3,
    "Third": -0.5,
    "Highest paid": -0.7
  },
  {
    "year": "2024",
    "Lowest paid": 1.9,
    "Second": 1.7,
    "Third": 1.8,
    "Highest paid": 1.4
  },
  {
    "year": "2025",
    "Lowest paid": 0.9,
    "Second": 1.7,
    "Third": 1.7,
    "Highest paid": 2.1
  },
  {
    "year": "2026",
    "Lowest paid": 0.5,
    "Second": 0.9,
    "Third": 0.8,
    "Highest paid": 0.7
  }
];

export const NOW = [
  {
    "group": "Lowest paid quarter",
    "Pay raise": 3.6,
    "After inflation": 0.5
  },
  {
    "group": "Second quarter",
    "Pay raise": 4,
    "After inflation": 0.9
  },
  {
    "group": "Third quarter",
    "Pay raise": 3.9,
    "After inflation": 0.8
  },
  {
    "group": "Highest paid quarter",
    "Pay raise": 3.8,
    "After inflation": 0.7
  }
];

export const INFLATION = [
  {
    "year": "2020",
    "Inflation": 1.57
  },
  {
    "year": "2021",
    "Inflation": 2.3
  },
  {
    "year": "2022",
    "Inflation": 7.16
  },
  {
    "year": "2023",
    "Inflation": 6.31
  },
  {
    "year": "2024",
    "Inflation": 3.3
  },
  {
    "year": "2025",
    "Inflation": 2.64
  },
  {
    "year": "2026",
    "Inflation": 3.07
  }
];

export const SOURCE_NOTE =
  "Sources: Federal Reserve Bank of Atlanta Wage Growth Tracker; CPI-U via Treasury reference index. Inflation adjustment is our calculation.";
