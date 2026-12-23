/**
 * Food dollar. Built December 23, 2026 from USDA ERS.
 */

export const SPLIT = [
  {
    "share": "Farm",
    "Cents": 12.6
  },
  {
    "share": "Everything after the farm",
    "Cents": 87.4
  }
];

export const FARM = [
  {
    "spending": "Food at home",
    "2024": 18.5,
    "2025": 18.9
  },
  {
    "spending": "All food",
    "2024": 12.4,
    "2025": 12.6
  },
  {
    "spending": "Food away from home",
    "2024": 7.5,
    "2025": 7.5
  }
];

export const FACTORS = [
  {
    "part": "Pay and benefits",
    "2024": 51.4,
    "2025": 51.9
  },
  {
    "part": "Property income",
    "2024": 34.7,
    "2025": 34.5
  },
  {
    "part": "Output taxes",
    "2024": 7.8,
    "2025": 7.3
  },
  {
    "part": "Imported inputs (remainder)",
    "2024": 6.1,
    "2025": 6.3
  }
];

export const SOURCE_NOTE =
  "Source: USDA Economic Research Service, Food Dollar, 2024 (revised) and 2025. Cents per dollar of domestically produced food.";
