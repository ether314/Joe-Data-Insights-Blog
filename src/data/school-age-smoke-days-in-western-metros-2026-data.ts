/**
 * Particle pollution days. Built December 23, 2026 from EPA AirData.
 */

export const DAYS = [
  {
    "metro": "Boise",
    "2023-24": 5,
    "2024-25": 24
  },
  {
    "metro": "Los Angeles",
    "2023-24": 3,
    "2024-25": 17
  },
  {
    "metro": "Bakersfield",
    "2023-24": 11,
    "2024-25": 16
  },
  {
    "metro": "Fresno",
    "2023-24": 14,
    "2024-25": 15
  },
  {
    "metro": "Phoenix",
    "2023-24": 4,
    "2024-25": 9
  },
  {
    "metro": "San Diego",
    "2023-24": 0,
    "2024-25": 9
  },
  {
    "metro": "Salt Lake City",
    "2023-24": 1,
    "2024-25": 6
  },
  {
    "metro": "Las Vegas",
    "2023-24": 3,
    "2024-25": 3
  },
  {
    "metro": "Portland",
    "2023-24": 0,
    "2024-25": 2
  },
  {
    "metro": "Sacramento",
    "2023-24": 1,
    "2024-25": 1
  },
  {
    "metro": "Spokane",
    "2023-24": 1,
    "2024-25": 1
  },
  {
    "metro": "Albuquerque",
    "2023-24": 0,
    "2024-25": 1
  },
  {
    "metro": "Denver",
    "2023-24": 0,
    "2024-25": 0
  },
  {
    "metro": "Reno",
    "2023-24": 0,
    "2024-25": 0
  },
  {
    "metro": "Seattle",
    "2023-24": 0,
    "2024-25": 0
  }
];

export const MONTHS = [
  {
    "month": "Sep",
    "Boise": 11,
    "Los Angeles": 1,
    "Bakersfield": 0,
    "Fresno": 1
  },
  {
    "month": "Oct",
    "Boise": 11,
    "Los Angeles": 0,
    "Bakersfield": 0,
    "Fresno": 0
  },
  {
    "month": "Nov",
    "Boise": 1,
    "Los Angeles": 1,
    "Bakersfield": 1,
    "Fresno": 0
  },
  {
    "month": "Dec",
    "Boise": 1,
    "Los Angeles": 9,
    "Bakersfield": 13,
    "Fresno": 9
  },
  {
    "month": "Jan",
    "Boise": 0,
    "Los Angeles": 5,
    "Bakersfield": 2,
    "Fresno": 5
  },
  {
    "month": "Feb",
    "Boise": 0,
    "Los Angeles": 1,
    "Bakersfield": 0,
    "Fresno": 0
  }
];

export const SOURCE_NOTE =
  "Source: U.S. EPA AirData daily AQI by metro area. Days from September to May with PM2.5 as the main pollutant and AQI of 101 or higher.";
