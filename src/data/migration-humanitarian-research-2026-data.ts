/**
 * Displacement and humanitarian funding. Built December 23, 2026.
 * HISTORY: UNHCR population API, millions at year end (excludes Palestine refugees
 * under UNRWA; categories do not add to the Global Trends headline total).
 * HOSTS: refugees plus others in need of international protection, end 2025, millions.
 * APPEALS: 2025 plans in the Global Humanitarian Overview, OCHA Financial Tracking
 * Service, retrieved December 23, 2026 (US$ billions).
 */

export const HISTORY = [
  {
    "year": 2019,
    "Internally displaced": 43.5,
    "Refugees": 20.4,
    "Asylum seekers": 4.1,
    "Others needing protection": 3.6
  },
  {
    "year": 2020,
    "Internally displaced": 48.6,
    "Refugees": 20.7,
    "Asylum seekers": 4.2,
    "Others needing protection": 3.9
  },
  {
    "year": 2021,
    "Internally displaced": 51.3,
    "Refugees": 21.3,
    "Asylum seekers": 4.6,
    "Others needing protection": 4.4
  },
  {
    "year": 2022,
    "Internally displaced": 57.3,
    "Refugees": 29.4,
    "Asylum seekers": 5.4,
    "Others needing protection": 5.2
  },
  {
    "year": 2023,
    "Internally displaced": 63.3,
    "Refugees": 31.6,
    "Asylum seekers": 6.9,
    "Others needing protection": 5.8
  },
  {
    "year": 2024,
    "Internally displaced": 68.1,
    "Refugees": 31.0,
    "Asylum seekers": 8.4,
    "Others needing protection": 5.9
  },
  {
    "year": 2025,
    "Internally displaced": 64.2,
    "Refugees": 28.5,
    "Asylum seekers": 9.0,
    "Others needing protection": 7.2
  }
];

export const HOSTS = [
  {
    "country": "Colombia",
    "millions": 2.81
  },
  {
    "country": "Germany",
    "millions": 2.66
  },
  {
    "country": "Türkiye",
    "millions": 2.39
  },
  {
    "country": "Uganda",
    "millions": 1.94
  },
  {
    "country": "Iran",
    "millions": 1.65
  },
  {
    "country": "Chad",
    "millions": 1.5
  },
  {
    "country": "Pakistan",
    "millions": 1.3
  },
  {
    "country": "Bangladesh",
    "millions": 1.18
  },
  {
    "country": "Peru",
    "millions": 1.1
  },
  {
    "country": "Ethiopia",
    "millions": 1.01
  }
];

export const APPEALS = [
  {
    "appeal": "Syria region refugees",
    "required": 4.7,
    "funded": 0.59,
    "pct": 13
  },
  {
    "appeal": "Sudan",
    "required": 4.16,
    "funded": 1.66,
    "pct": 40
  },
  {
    "appeal": "Occupied Palestinian Territory",
    "required": 4.07,
    "funded": 2.74,
    "pct": 67
  },
  {
    "appeal": "Syria",
    "required": 3.19,
    "funded": 1.37,
    "pct": 43
  },
  {
    "appeal": "Ukraine",
    "required": 2.63,
    "funded": 1.66,
    "pct": 63
  },
  {
    "appeal": "DR Congo",
    "required": 2.54,
    "funded": 0.68,
    "pct": 27
  },
  {
    "appeal": "Yemen",
    "required": 2.48,
    "funded": 0.7,
    "pct": 28
  },
  {
    "appeal": "Afghanistan",
    "required": 2.42,
    "funded": 1.01,
    "pct": 42
  },
  {
    "appeal": "South Sudan",
    "required": 1.69,
    "funded": 0.79,
    "pct": 46
  },
  {
    "appeal": "Chad",
    "required": 1.45,
    "funded": 0.45,
    "pct": 31
  },
  {
    "appeal": "Somalia",
    "required": 1.42,
    "funded": 0.42,
    "pct": 29
  },
  {
    "appeal": "Venezuela region",
    "required": 1.4,
    "funded": 0.14,
    "pct": 10
  }
];

export const HEADLINE = { displacedMillions2025: 117.8, appealFundedPct2025: 35 };

export const SOURCE_NOTE =
  "Sources: UNHCR population data and Global Trends 2025; OCHA Financial Tracking Service (retrieved December 23, 2026).";
