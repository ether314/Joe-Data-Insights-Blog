/**
 * Heavy industrial capacity. Built December 23, 2026 from published data.
 * SHIP_HISTORY: share of gross tonnage of merchant ships delivered, UNCTADstat (percent).
 * BUILD_OWN: share of ships built in 2025 and of fleet deadweight beneficially owned in 2026, UNCTADstat.
 * STEEL: 2025 crude steel output, World Steel in Figures 2026.
 */

export const SHIP_HISTORY = [
  {
    "year": 2014,
    "China": 35.9,
    "South Korea": 34.4,
    "Japan": 21.0,
    "Everyone else": 8.7
  },
  {
    "year": 2015,
    "China": 37.2,
    "South Korea": 35.0,
    "Japan": 19.0,
    "Everyone else": 8.8
  },
  {
    "year": 2016,
    "China": 33.5,
    "South Korea": 38.1,
    "Japan": 20.0,
    "Everyone else": 8.4
  },
  {
    "year": 2017,
    "China": 36.0,
    "South Korea": 34.4,
    "Japan": 20.0,
    "Everyone else": 9.6
  },
  {
    "year": 2018,
    "China": 40.1,
    "South Korea": 25.2,
    "Japan": 24.9,
    "Everyone else": 9.8
  },
  {
    "year": 2019,
    "China": 35.0,
    "South Korea": 32.9,
    "Japan": 24.6,
    "Everyone else": 7.5
  },
  {
    "year": 2020,
    "China": 40.3,
    "South Korea": 31.5,
    "Japan": 22.2,
    "Everyone else": 6.1
  },
  {
    "year": 2021,
    "China": 44.2,
    "South Korea": 32.4,
    "Japan": 17.6,
    "Everyone else": 5.8
  },
  {
    "year": 2022,
    "China": 46.6,
    "South Korea": 29.2,
    "Japan": 17.2,
    "Everyone else": 6.9
  },
  {
    "year": 2023,
    "China": 50.7,
    "South Korea": 28.3,
    "Japan": 15.4,
    "Everyone else": 5.6
  },
  {
    "year": 2024,
    "China": 54.6,
    "South Korea": 28.0,
    "Japan": 12.6,
    "Everyone else": 4.9
  },
  {
    "year": 2025,
    "China": 53.8,
    "South Korea": 27.3,
    "Japan": 13.1,
    "Everyone else": 5.7
  }
];

export const BUILD_OWN = [
  {
    "economy": "China",
    "built": 53.8,
    "owned": 15.0
  },
  {
    "economy": "South Korea",
    "built": 27.3,
    "owned": 4.0
  },
  {
    "economy": "Japan",
    "built": 13.1,
    "owned": 9.7
  },
  {
    "economy": "Greece",
    "built": 0.0,
    "owned": 15.8
  },
  {
    "economy": "United States",
    "built": 0.0,
    "owned": 1.8
  }
];

export const STEEL = [
  {
    "country": "China",
    "mt": 960.8,
    "share": 52.0
  },
  {
    "country": "India",
    "mt": 164.9,
    "share": 8.9
  },
  {
    "country": "United States",
    "mt": 81.9,
    "share": 4.4
  },
  {
    "country": "Japan",
    "mt": 80.7,
    "share": 4.4
  },
  {
    "country": "Russia",
    "mt": 67.9,
    "share": 3.7
  },
  {
    "country": "South Korea",
    "mt": 62.2,
    "share": 3.4
  }
];

export const SOURCE_NOTE =
  "Sources: UNCTADstat (ships delivered, fleet ownership) and World Steel Association, World Steel in Figures 2026.";
