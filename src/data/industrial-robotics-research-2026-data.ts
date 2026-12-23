/**
 * Industrial robots. Built December 23, 2026.
 * REGIONS: annual installations, thousand units (World Robotics 2026, Figure 2.2).
 * INDUSTRIES: 2025 installations by customer industry, thousand units.
 * DENSITY: robots per 10,000 manufacturing employees, 2025 (IFR, November 12, 2026).
 */

export const REGIONS = [
  {
    "year": "2015",
    "Asia": 160,
    "Europe": 50,
    "Americas": 38
  },
  {
    "year": "2016",
    "Asia": 199,
    "Europe": 56,
    "Americas": 41
  },
  {
    "year": "2017",
    "Asia": 280,
    "Europe": 67,
    "Americas": 46
  },
  {
    "year": "2018",
    "Asia": 284,
    "Europe": 76,
    "Americas": 55
  },
  {
    "year": "2019",
    "Asia": 254,
    "Europe": 74,
    "Americas": 47
  },
  {
    "year": "2020",
    "Asia": 273,
    "Europe": 66,
    "Americas": 39
  },
  {
    "year": "2021",
    "Asia": 384,
    "Europe": 82,
    "Americas": 52
  },
  {
    "year": "2022",
    "Asia": 404,
    "Europe": 85,
    "Americas": 56
  },
  {
    "year": "2023",
    "Asia": 381,
    "Europe": 92,
    "Americas": 55
  },
  {
    "year": "2024",
    "Asia": 401,
    "Europe": 85,
    "Americas": 50
  },
  {
    "year": "2025",
    "Asia": 457,
    "Europe": 73,
    "Americas": 57
  }
];

export const INDUSTRIES = [
  {
    "industry": "Electrical/electronics",
    "thousands": 142.2
  },
  {
    "industry": "Automotive",
    "thousands": 138.4
  },
  {
    "industry": "Metal and machinery",
    "thousands": 108.6
  },
  {
    "industry": "All other and unspecified",
    "thousands": 214.1
  }
];

export const DENSITY = [
  {
    "country": "South Korea",
    "robots": 1066
  },
  {
    "country": "Singapore",
    "robots": 873
  },
  {
    "country": "Germany",
    "robots": 469
  },
  {
    "country": "Japan",
    "robots": 452
  },
  {
    "country": "United States",
    "robots": 323
  },
  {
    "country": "Canada",
    "robots": 242
  },
  {
    "country": "China",
    "robots": 193
  },
  {
    "country": "World average",
    "robots": 152
  },
  {
    "country": "Mexico",
    "robots": 64
  }
];

export const HEADLINE = { installations2025: 603307, chinaSharePct: 59 };

export const SOURCE_NOTE =
  "Sources: International Federation of Robotics, World Robotics 2026 executive summary and robot density release (November 12, 2026).";
