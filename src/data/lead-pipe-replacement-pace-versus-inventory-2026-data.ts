/**
 * Lead service lines. Built December 23, 2026.
 * PACE: arithmetic on EPA's projection of 4 million lead and galvanized lines
 * (lines in thousands a year; years to clear at a constant number).
 * CITY: utility reports. years = remaining divided by the latest year's count.
 */

export const PACE = [
  {
    "rate": "2% a year",
    "lines": 80,
    "years": 50
  },
  {
    "rate": "5% a year",
    "lines": 200,
    "years": 20
  },
  {
    "rate": "10% a year",
    "lines": 400,
    "years": 10
  }
];

export const CITY = [
  {
    "city": "Denver",
    "replaced": 7973,
    "period": "2024",
    "remaining": 29139,
    "years": 3.7
  },
  {
    "city": "Washington, DC",
    "replaced": 2199,
    "period": "FY2024",
    "remaining": 34196,
    "years": 15.6
  }
];

export const SOURCE_NOTE =
  "Sources: EPA 2025 update to the 7th Drinking Water Infrastructure Needs Survey; Denver Water 2024 annual report; DC Water fiscal 2024 summary.";
