/**
 * Transit ridership. Built December 23, 2026 from FTA data.
 */

export const MODES = [
  {
    "year": "2019",
    "All modes": 100.0,
    "Bus": 100.0,
    "Rail": 100.0
  },
  {
    "year": "2020",
    "All modes": 46.5,
    "Bus": 54.4,
    "Rail": 39.0
  },
  {
    "year": "2021",
    "All modes": 48.3,
    "Bus": 53.7,
    "Rail": 42.9
  },
  {
    "year": "2022",
    "All modes": 62.5,
    "Bus": 64.9,
    "Rail": 60.0
  },
  {
    "year": "2023",
    "All modes": 72.0,
    "Bus": 75.4,
    "Rail": 68.5
  },
  {
    "year": "2024",
    "All modes": 78.6,
    "Bus": 82.7,
    "Rail": 74.8
  },
  {
    "year": "2025",
    "All modes": 81.3,
    "Bus": 83.5,
    "Rail": 79.2
  }
];

export const BANDS = [
  {
    "size": "Under 10 million trips",
    "Agencies": 396,
    "Median": 80.8
  },
  {
    "size": "10 to 50 million",
    "Agencies": 60,
    "Median": 80.3
  },
  {
    "size": "50 to 500 million",
    "Agencies": 27,
    "Median": 75.2
  }
];

export const TOP = [
  {
    "agency": "New York City Transit",
    "2019 trips, millions": 3463,
    "2025 index": 87.1
  },
  {
    "agency": "Chicago Transit Authority",
    "2019 trips, millions": 456,
    "2025 index": 74.2
  },
  {
    "agency": "Los Angeles County Metropolitan Transportation Authority ",
    "2019 trips, millions": 374,
    "2025 index": 82.6
  },
  {
    "agency": "Massachusetts Bay Transportation Authority",
    "2019 trips, millions": 366,
    "2025 index": 76.5
  },
  {
    "agency": "Washington Metropolitan Area Transit Authority",
    "2019 trips, millions": 365,
    "2025 index": 84.6
  },
  {
    "agency": "Southeastern Pennsylvania Transportation Authority",
    "2019 trips, millions": 310,
    "2025 index": 70.5
  },
  {
    "agency": "New Jersey Transit Corporation",
    "2019 trips, millions": 268,
    "2025 index": 83.8
  },
  {
    "agency": "City and County of San Francisco",
    "2019 trips, millions": 219,
    "2025 index": 78.1
  },
  {
    "agency": "MTA Bus Company",
    "2019 trips, millions": 135,
    "2025 index": 99.4
  },
  {
    "agency": "King County",
    "2019 trips, millions": 129,
    "2025 index": 73.4
  }
];

export const SOURCE_NOTE =
  "Source: FTA National Transit Database monthly ridership. 2019 = 100.";
