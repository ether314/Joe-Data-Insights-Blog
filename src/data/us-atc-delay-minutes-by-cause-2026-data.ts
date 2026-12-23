/**
 * Air traffic delays. Built December 23, 2026 from FAA OPSNET and BTS data.
 */

export const CAUSES = [
  {
    "cause": "Weather",
    "millions": 14.07
  },
  {
    "cause": "Volume",
    "millions": 3.72
  },
  {
    "cause": "Other",
    "millions": 3.13
  },
  {
    "cause": "Runway",
    "millions": 1.78
  },
  {
    "cause": "Equipment",
    "millions": 0.22
  }
];

export const ANNUAL = [
  {
    "year": "2015",
    "Delays": 325381
  },
  {
    "year": "2016",
    "Delays": 345466
  },
  {
    "year": "2017",
    "Delays": 444928
  },
  {
    "year": "2018",
    "Delays": 443533
  },
  {
    "year": "2019",
    "Delays": 456011
  },
  {
    "year": "2020",
    "Delays": 92387
  },
  {
    "year": "2021",
    "Delays": 196386
  },
  {
    "year": "2022",
    "Delays": 266883
  },
  {
    "year": "2023",
    "Delays": 296844
  },
  {
    "year": "2024",
    "Delays": 357089
  },
  {
    "year": "2025",
    "Delays": 474835
  }
];

export const BY_CAUSE = [
  {
    "year": "2015",
    "Weather": 10.97,
    "Volume": 2.02,
    "Equipment": 0.05,
    "Runway": 0.86,
    "Other": 0.55
  },
  {
    "year": "2016",
    "Weather": 12.34,
    "Volume": 2.16,
    "Equipment": 0.07,
    "Runway": 0.79,
    "Other": 0.44
  },
  {
    "year": "2017",
    "Weather": 15.28,
    "Volume": 2.91,
    "Equipment": 0.06,
    "Runway": 2.36,
    "Other": 1.05
  },
  {
    "year": "2018",
    "Weather": 16.72,
    "Volume": 2.41,
    "Equipment": 0.05,
    "Runway": 0.98,
    "Other": 0.55
  },
  {
    "year": "2019",
    "Weather": 18.12,
    "Volume": 2.39,
    "Equipment": 0.14,
    "Runway": 1.29,
    "Other": 0.53
  },
  {
    "year": "2020",
    "Weather": 2.39,
    "Volume": 0.85,
    "Equipment": 0.03,
    "Runway": 0.13,
    "Other": 0.27
  },
  {
    "year": "2021",
    "Weather": 5.04,
    "Volume": 1.75,
    "Equipment": 0.01,
    "Runway": 0.69,
    "Other": 0.52
  },
  {
    "year": "2022",
    "Weather": 7.6,
    "Volume": 2.31,
    "Equipment": 0.07,
    "Runway": 0.49,
    "Other": 1.09
  },
  {
    "year": "2023",
    "Weather": 8.73,
    "Volume": 2.47,
    "Equipment": 0.24,
    "Runway": 0.87,
    "Other": 0.29
  },
  {
    "year": "2024",
    "Weather": 9.84,
    "Volume": 2.92,
    "Equipment": 0.32,
    "Runway": 1.65,
    "Other": 1.18
  },
  {
    "year": "2025",
    "Weather": 14.07,
    "Volume": 3.72,
    "Equipment": 0.22,
    "Runway": 1.78,
    "Other": 3.13
  }
];

export const AIRLINE = [
  {
    "cause": "Late-arriving aircraft",
    "2024": 40.8,
    "2025": 40.0
  },
  {
    "cause": "Airline",
    "2024": 34.1,
    "2025": 31.8
  },
  {
    "cause": "National Aviation System",
    "2024": 18.7,
    "2025": 21.6
  },
  {
    "cause": "Extreme weather",
    "2024": 6.2,
    "2025": 6.5
  },
  {
    "cause": "Security",
    "2024": 0.2,
    "2025": 0.1
  }
];

export const SOURCE_NOTE =
  "Sources: FAA OPSNET Delay by Cause, 2015 to 2025; BTS airline delay cause data, 2024 and 2025.";
