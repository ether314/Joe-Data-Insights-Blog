/**
 * Police and fire pensions. Built December 23, 2026 from the Public Plans Database and Equable.
 */

export const BINS = [
  {
    "funded": "Under 40%",
    "Police and fire": 9,
    "Teachers": 0
  },
  {
    "funded": "40% to 60%",
    "Police and fire": 6,
    "Teachers": 14
  },
  {
    "funded": "60% to 80%",
    "Police and fire": 40,
    "Teachers": 56
  },
  {
    "funded": "80% to 100%",
    "Police and fire": 34,
    "Teachers": 30
  },
  {
    "funded": "100% or more",
    "Police and fire": 12,
    "Teachers": 0
  }
];

export const TYPES = [
  {
    "type": "Statewide police and fire",
    "2023": 75.3,
    "2024": 82.1
  },
  {
    "type": "Local police and fire",
    "2023": 75.3,
    "2024": 76.7
  },
  {
    "type": "Teachers",
    "2023": 73.1,
    "2024": 76.4
  },
  {
    "type": "State employees",
    "2023": 63.3,
    "2024": 65.7
  }
];

export const SOURCE_NOTE =
  "Sources: Public Plans Database, fiscal 2024; Equable Institute, State of Pensions 2024 and 2025.";
