/**
 * Cropland and farm income. Built December 23, 2026 from USDA NASS and ERS files.
 */

export const LAND = [
  {
    "year": "2021",
    "Cropland": 4350
  },
  {
    "year": "2022",
    "Cropland": 4940
  },
  {
    "year": "2023",
    "Cropland": 5320
  },
  {
    "year": "2024",
    "Cropland": 5570
  },
  {
    "year": "2025",
    "Cropland": 5830
  },
  {
    "year": "2026",
    "Cropland": 6020
  }
];

export const INCOME = [
  {
    "year": "2019",
    "Net farm income": 82.0
  },
  {
    "year": "2020",
    "Net farm income": 98.9
  },
  {
    "year": "2021",
    "Net farm income": 146.4
  },
  {
    "year": "2022",
    "Net farm income": 182.0
  },
  {
    "year": "2023",
    "Net farm income": 146.7
  },
  {
    "year": "2024",
    "Net farm income": 128.1
  },
  {
    "year": "2025",
    "Net farm income": 162.8
  },
  {
    "year": "2026F",
    "Net farm income": 143.6
  }
];

export const GAP = [
  {
    "region": "Corn Belt",
    "Cropland value": 32.8,
    "Net farm income": -17.4
  },
  {
    "region": "Lake States",
    "Cropland value": 39.6,
    "Net farm income": -6.7
  },
  {
    "region": "Appalachian",
    "Cropland value": 35.8,
    "Net farm income": -8.6
  },
  {
    "region": "Northern Plains",
    "Cropland value": 46.0,
    "Net farm income": 4.8
  },
  {
    "region": "Northeast",
    "Cropland value": 20.9,
    "Net farm income": -8.3
  },
  {
    "region": "Delta States",
    "Cropland value": 19.4,
    "Net farm income": -0.0
  },
  {
    "region": "Southeast",
    "Cropland value": 33.5,
    "Net farm income": 42.7
  },
  {
    "region": "Pacific",
    "Cropland value": 21.5,
    "Net farm income": 34.6
  },
  {
    "region": "Southern Plains",
    "Cropland value": 34.7,
    "Net farm income": 67.4
  },
  {
    "region": "Mountain",
    "Cropland value": 27.1,
    "Net farm income": 71.5
  }
];

export const SOURCE_NOTE =
  "Sources: USDA NASS Land Values (August 2026 and 2025); USDA ERS farm income, December 2, 2026. Regional income is our sum of states.";
