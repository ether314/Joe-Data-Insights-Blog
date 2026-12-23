/**
 * Dam emergency plans. Built December 23, 2026 from the National Inventory of Dams.
 */

export const STATUS = [
  {
    "status": "Has a plan",
    "dams": 11492,
    "share": 84.0
  },
  {
    "status": "No plan",
    "dams": 1977,
    "share": 14.4
  },
  {
    "status": "Plan not required",
    "dams": 205,
    "share": 1.5
  },
  {
    "status": "Not recorded",
    "dams": 14,
    "share": 0.1
  }
];

export const CONDITION = [
  {
    "condition": "Satisfactory",
    "dams": 4786,
    "share": 4.6
  },
  {
    "condition": "Fair",
    "dams": 4998,
    "share": 16.2
  },
  {
    "condition": "Poor",
    "dams": 2171,
    "share": 22.0
  },
  {
    "condition": "Unsatisfactory",
    "dams": 437,
    "share": 25.9
  },
  {
    "condition": "Not Rated",
    "dams": 777,
    "share": 36.7
  }
];

export const STATES = [
  {
    "state": "North Carolina",
    "lacking": 469,
    "dams": 1435,
    "share": 32.7
  },
  {
    "state": "Texas",
    "lacking": 328,
    "dams": 1598,
    "share": 20.5
  },
  {
    "state": "South Carolina",
    "lacking": 168,
    "dams": 625,
    "share": 26.9
  },
  {
    "state": "Indiana",
    "lacking": 108,
    "dams": 244,
    "share": 44.3
  },
  {
    "state": "New Mexico",
    "lacking": 105,
    "dams": 205,
    "share": 51.2
  },
  {
    "state": "West Virginia",
    "lacking": 94,
    "dams": 369,
    "share": 25.5
  },
  {
    "state": "Ohio",
    "lacking": 81,
    "dams": 363,
    "share": 22.3
  },
  {
    "state": "Maryland",
    "lacking": 61,
    "dams": 97,
    "share": 62.9
  },
  {
    "state": "Georgia",
    "lacking": 56,
    "dams": 502,
    "share": 11.2
  },
  {
    "state": "Florida",
    "lacking": 53,
    "dams": 104,
    "share": 51.0
  }
];

export const SOURCE_NOTE =
  "Source: U.S. Army Corps of Engineers, National Inventory of Dams, December 17, 2026. State-regulated dams only.";
