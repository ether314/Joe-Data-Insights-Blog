/**
 * Kidney transplant access. Built December 23, 2026 from two published studies.
 */

export const WAITS = [
  {
    "group": "All centers",
    "Before": 61,
    "After": 58
  },
  {
    "group": "Long-wait centers",
    "Before": 74,
    "After": 69
  }
];

export const SPREAD = [
  {
    "level": "Between donation areas",
    "Before": 1.35,
    "After": 1.17
  },
  {
    "level": "Between centers in one area",
    "Before": 1.89,
    "After": 1.82
  }
];

export const SOURCE_NOTE =
  "Sources: Punjala et al., Transplantation Proceedings 2024 (waiting time); Liyanage et al., Clinical Transplantation 2026 (variation in transplant rates).";
