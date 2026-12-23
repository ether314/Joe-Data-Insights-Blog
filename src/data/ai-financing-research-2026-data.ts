/**
 * How the AI build-out is paid for. Built December 23, 2026.
 * YEARS / COMPANIES: SEC XBRL cash-flow statements, calendar periods, US$ billions
 * (Oracle's quarters end a month earlier and are assigned by midpoint). Capital
 * spending is total company spending, not only AI.
 * BONDS: SEC-registered deals, Yield Theory count updated December 15, 2026.
 */

export const YEARS = [
  {
    "period": "2023",
    "Operating cash flow": 377.5,
    "Capital spending": 154.2,
    "pct": 41
  },
  {
    "period": "2024",
    "Operating cash flow": 478.4,
    "Capital spending": 239.1,
    "pct": 50
  },
  {
    "period": "2025",
    "Operating cash flow": 602.8,
    "Capital spending": 411.5,
    "pct": 68
  },
  {
    "period": "2026 Q1-Q3",
    "Operating cash flow": 542.9,
    "Capital spending": 560.4,
    "pct": 103
  }
];

export const COMPANIES = [
  {
    "company": "Amazon",
    "ocf": 113.8,
    "capex": 175.7,
    "pct": 154
  },
  {
    "company": "Microsoft",
    "ocf": 160.1,
    "capex": 106.0,
    "pct": 66
  },
  {
    "company": "Alphabet",
    "ocf": 127.1,
    "capex": 132.0,
    "pct": 104
  },
  {
    "company": "Meta",
    "ocf": 96.9,
    "capex": 83.1,
    "pct": 86
  },
  {
    "company": "Oracle",
    "ocf": 44.9,
    "capex": 63.6,
    "pct": 142
  }
];

export const BONDS = [
  {
    "company": "Amazon",
    "2025": 15.0,
    "2026 to 15 Dec": 94.6
  },
  {
    "company": "Alphabet",
    "2025": 37.7,
    "2026 to 15 Dec": 83.8
  },
  {
    "company": "Meta",
    "2025": 30.0,
    "2026 to 15 Dec": 50.1
  },
  {
    "company": "Oracle",
    "2025": 25.8,
    "2026 to 15 Dec": 35.0
  },
  {
    "company": "Microsoft",
    "2025": 0,
    "2026 to 15 Dec": 25.0
  }
];

export const HEADLINE = { pct2026: 103 };

export const SOURCE_NOTE =
  "Sources: SEC EDGAR cash-flow data for Amazon, Microsoft, Alphabet, Meta and Oracle (retrieved December 23, 2026); Yield Theory count of SEC-registered bond deals (December 15, 2026).";
