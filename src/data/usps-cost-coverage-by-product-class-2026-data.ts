/**
 * Postal cost coverage. Built December 23, 2026 from PRC data.
 */

export const YEARS = [
  {
    "year": "2021",
    "First-Class Mail": 193.7,
    "Special Services": 141.0,
    "Marketing Mail": 130.53,
    "Package Services": 93.17,
    "Periodicals": 53.24
  },
  {
    "year": "2022",
    "First-Class Mail": 210.7,
    "Special Services": 155.5,
    "Marketing Mail": 143.48,
    "Package Services": 102.22,
    "Periodicals": 61.06
  },
  {
    "year": "2023",
    "First-Class Mail": 211.2,
    "Special Services": 163.0,
    "Marketing Mail": 136.32,
    "Package Services": 102.34,
    "Periodicals": 60.05
  },
  {
    "year": "2024",
    "First-Class Mail": 241.6,
    "Special Services": 230.7,
    "Marketing Mail": 169.76,
    "Package Services": 115.87,
    "Periodicals": 72.97
  },
  {
    "year": "2025",
    "First-Class Mail": 246.8,
    "Special Services": 244.3,
    "Marketing Mail": 174.34,
    "Package Services": 122.82,
    "Periodicals": 74.82
  }
];

export const NOW = [
  {
    "class": "First-Class Mail",
    "Coverage, %": 246.8
  },
  {
    "class": "Special Services",
    "Coverage, %": 244.3
  },
  {
    "class": "Marketing Mail",
    "Coverage, %": 174.34
  },
  {
    "class": "Package Services",
    "Coverage, %": 122.82
  },
  {
    "class": "Periodicals",
    "Coverage, %": 74.82
  }
];

export const PRODUCTS = [
  {
    "product": "Marketing Mail flats",
    "Coverage, %": 73.66
  },
  {
    "product": "Periodicals, outside county",
    "Coverage, %": 74.53
  },
  {
    "product": "Alaska Bypass Service",
    "Coverage, %": 78.43
  },
  {
    "product": "Periodicals, in county",
    "Coverage, %": 79.34
  }
];

export const SOURCE_NOTE =
  "Source: Postal Regulatory Commission Annual Compliance Determination, fiscal 2025.";
