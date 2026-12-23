/**
 * US bank lending, from Federal Reserve series on FRED, retrieved December 23, 2026.
 * STANDARDS: Senior Loan Officer Opinion Survey, net percentage of domestic banks
 * tightening standards (positive = more banks tightened than eased), dated by the
 * quarter the survey was released. LATE: delinquency rate at all commercial banks,
 * percent. LOANS: loans outstanding at all commercial banks, billions of dollars.
 */

export const STANDARDS = [
  {
    "quarter": "2019 Q1",
    "BusinessLarge": 2.8,
    "BusinessSmall": 4.3,
    "Cards": 6.4,
    "Nonresidential": 7.0,
    "Construction": 13.0,
    "Multifamily": 16.9
  },
  {
    "quarter": "2019 Q2",
    "BusinessLarge": -4.2,
    "BusinessSmall": 0.0,
    "Cards": 15.2,
    "Nonresidential": 9.7,
    "Construction": 14.3,
    "Multifamily": 8.3
  },
  {
    "quarter": "2019 Q3",
    "BusinessLarge": -2.8,
    "BusinessSmall": -5.8,
    "Cards": 8.5,
    "Nonresidential": 5.5,
    "Construction": 5.6,
    "Multifamily": 6.8
  },
  {
    "quarter": "2019 Q4",
    "BusinessLarge": 5.4,
    "BusinessSmall": 5.6,
    "Cards": 10.4,
    "Nonresidential": 10.7,
    "Construction": 16.2,
    "Multifamily": 12.0
  },
  {
    "quarter": "2020 Q1",
    "BusinessLarge": 0.0,
    "BusinessSmall": -1.4,
    "Cards": 13.6,
    "Nonresidential": 1.4,
    "Construction": 7.4,
    "Multifamily": 0.0
  },
  {
    "quarter": "2020 Q2",
    "BusinessLarge": 41.5,
    "BusinessSmall": 39.7,
    "Cards": 38.5,
    "Nonresidential": 52.3,
    "Construction": 52.4,
    "Multifamily": 49.2
  },
  {
    "quarter": "2020 Q3",
    "BusinessLarge": 71.2,
    "BusinessSmall": 70.0,
    "Cards": 71.7,
    "Nonresidential": 77.5,
    "Construction": 80.9,
    "Multifamily": 64.3
  },
  {
    "quarter": "2020 Q4",
    "BusinessLarge": 37.7,
    "BusinessSmall": 31.3,
    "Cards": 26.7,
    "Nonresidential": 55.1,
    "Construction": 56.7,
    "Multifamily": 44.9
  },
  {
    "quarter": "2021 Q1",
    "BusinessLarge": 5.5,
    "BusinessSmall": 11.4,
    "Cards": -12.8,
    "Nonresidential": 29.2,
    "Construction": 26.1,
    "Multifamily": 20.8
  },
  {
    "quarter": "2021 Q2",
    "BusinessLarge": -15.1,
    "BusinessSmall": -12.9,
    "Cards": -27.1,
    "Nonresidential": 0.0,
    "Construction": 14.3,
    "Multifamily": -6.9
  },
  {
    "quarter": "2021 Q3",
    "BusinessLarge": -32.4,
    "BusinessSmall": -25.7,
    "Cards": -37.3,
    "Nonresidential": -4.1,
    "Construction": -7.0,
    "Multifamily": -18.1
  },
  {
    "quarter": "2021 Q4",
    "BusinessLarge": -18.2,
    "BusinessSmall": -11.1,
    "Cards": -31.1,
    "Nonresidential": -9.1,
    "Construction": -9.4,
    "Multifamily": -21.2
  },
  {
    "quarter": "2022 Q1",
    "BusinessLarge": -14.5,
    "BusinessSmall": -9.4,
    "Cards": -17.0,
    "Nonresidential": -14.5,
    "Construction": -10.3,
    "Multifamily": -23.2
  },
  {
    "quarter": "2022 Q2",
    "BusinessLarge": -1.5,
    "BusinessSmall": 0.0,
    "Cards": -10.4,
    "Nonresidential": 0.0,
    "Construction": 4.7,
    "Multifamily": -9.2
  },
  {
    "quarter": "2022 Q3",
    "BusinessLarge": 24.2,
    "BusinessSmall": 22.2,
    "Cards": 0.0,
    "Nonresidential": 41.5,
    "Construction": 48.4,
    "Multifamily": 30.3
  },
  {
    "quarter": "2022 Q4",
    "BusinessLarge": 39.1,
    "BusinessSmall": 31.8,
    "Cards": 18.8,
    "Nonresidential": 52.9,
    "Construction": 57.6,
    "Multifamily": 39.7
  },
  {
    "quarter": "2023 Q1",
    "BusinessLarge": 44.8,
    "BusinessSmall": 43.8,
    "Cards": 28.3,
    "Nonresidential": 57.6,
    "Construction": 69.2,
    "Multifamily": 56.7
  },
  {
    "quarter": "2023 Q2",
    "BusinessLarge": 46.0,
    "BusinessSmall": 46.7,
    "Cards": 30.4,
    "Nonresidential": 66.7,
    "Construction": 73.8,
    "Multifamily": 64.5
  },
  {
    "quarter": "2023 Q3",
    "BusinessLarge": 50.8,
    "BusinessSmall": 49.2,
    "Cards": 36.4,
    "Nonresidential": 68.3,
    "Construction": 71.7,
    "Multifamily": 63.3
  },
  {
    "quarter": "2023 Q4",
    "BusinessLarge": 33.9,
    "BusinessSmall": 30.4,
    "Cards": 28.9,
    "Nonresidential": 67.2,
    "Construction": 64.9,
    "Multifamily": 65.5
  },
  {
    "quarter": "2024 Q1",
    "BusinessLarge": 14.5,
    "BusinessSmall": 18.6,
    "Cards": 22.9,
    "Nonresidential": 42.4,
    "Construction": 39.7,
    "Multifamily": 40.7
  },
  {
    "quarter": "2024 Q2",
    "BusinessLarge": 15.6,
    "BusinessSmall": 19.7,
    "Cards": 21.2,
    "Nonresidential": 30.6,
    "Construction": 24.6,
    "Multifamily": 33.9
  },
  {
    "quarter": "2024 Q3",
    "BusinessLarge": 7.9,
    "BusinessSmall": 8.2,
    "Cards": 20.0,
    "Nonresidential": 20.6,
    "Construction": 23.8,
    "Multifamily": 22.2
  },
  {
    "quarter": "2024 Q4",
    "BusinessLarge": 0.0,
    "BusinessSmall": 13.3,
    "Cards": 18.4,
    "Nonresidential": 16.4,
    "Construction": 14.8,
    "Multifamily": 19.7
  },
  {
    "quarter": "2025 Q1",
    "BusinessLarge": 6.2,
    "BusinessSmall": 11.1,
    "Cards": 9.4,
    "Nonresidential": 8.1,
    "Construction": 9.5,
    "Multifamily": 3.2
  },
  {
    "quarter": "2025 Q2",
    "BusinessLarge": 18.5,
    "BusinessSmall": 15.9,
    "Cards": 5.6,
    "Nonresidential": 10.9,
    "Construction": 11.1,
    "Multifamily": 1.6
  },
  {
    "quarter": "2025 Q3",
    "BusinessLarge": 9.5,
    "BusinessSmall": 8.2,
    "Cards": 10.4,
    "Nonresidential": 11.5,
    "Construction": 9.7,
    "Multifamily": 4.8
  },
  {
    "quarter": "2025 Q4",
    "BusinessLarge": 6.5,
    "BusinessSmall": 8.3,
    "Cards": 4.2,
    "Nonresidential": 3.3,
    "Construction": 6.6,
    "Multifamily": 1.6
  },
  {
    "quarter": "2026 Q1",
    "BusinessLarge": 5.3,
    "BusinessSmall": 8.9,
    "Cards": 0.0,
    "Nonresidential": -3.6,
    "Construction": 1.8,
    "Multifamily": -5.5
  },
  {
    "quarter": "2026 Q2",
    "BusinessLarge": 8.1,
    "BusinessSmall": 6.6,
    "Cards": 2.0,
    "Nonresidential": -3.3,
    "Construction": 4.9,
    "Multifamily": 0.0
  },
  {
    "quarter": "2026 Q3",
    "BusinessLarge": 0.0,
    "BusinessSmall": 1.8,
    "Cards": 6.7,
    "Nonresidential": -11.3,
    "Construction": -3.7,
    "Multifamily": -5.7
  },
  {
    "quarter": "2026 Q4",
    "BusinessLarge": 1.7,
    "BusinessSmall": 5.1,
    "Cards": 4.0,
    "Nonresidential": 8.8,
    "Construction": 15.5,
    "Multifamily": 8.8
  }
];

export const LATE = [
  {
    "quarter": "2019 Q1",
    "Cards": 2.54,
    "CommercialProperty": 0.69,
    "Business": 1.16,
    "Mortgage": 2.69
  },
  {
    "quarter": "2019 Q2",
    "Cards": 2.59,
    "CommercialProperty": 0.67,
    "Business": 1.07,
    "Mortgage": 2.6
  },
  {
    "quarter": "2019 Q3",
    "Cards": 2.6,
    "CommercialProperty": 0.69,
    "Business": 1.12,
    "Mortgage": 2.44
  },
  {
    "quarter": "2019 Q4",
    "Cards": 2.61,
    "CommercialProperty": 0.67,
    "Business": 1.09,
    "Mortgage": 2.34
  },
  {
    "quarter": "2020 Q1",
    "Cards": 2.69,
    "CommercialProperty": 0.83,
    "Business": 1.14,
    "Mortgage": 2.35
  },
  {
    "quarter": "2020 Q2",
    "Cards": 2.45,
    "CommercialProperty": 0.92,
    "Business": 1.28,
    "Mortgage": 2.54
  },
  {
    "quarter": "2020 Q3",
    "Cards": 1.99,
    "CommercialProperty": 1.01,
    "Business": 1.3,
    "Mortgage": 2.84
  },
  {
    "quarter": "2020 Q4",
    "Cards": 2.1,
    "CommercialProperty": 1.15,
    "Business": 1.24,
    "Mortgage": 2.75
  },
  {
    "quarter": "2021 Q1",
    "Cards": 1.88,
    "CommercialProperty": 1.0,
    "Business": 1.16,
    "Mortgage": 2.67
  },
  {
    "quarter": "2021 Q2",
    "Cards": 1.59,
    "CommercialProperty": 0.93,
    "Business": 1.06,
    "Mortgage": 2.47
  },
  {
    "quarter": "2021 Q3",
    "Cards": 1.53,
    "CommercialProperty": 0.88,
    "Business": 1.03,
    "Mortgage": 2.3
  },
  {
    "quarter": "2021 Q4",
    "Cards": 1.57,
    "CommercialProperty": 0.78,
    "Business": 1.12,
    "Mortgage": 2.29
  },
  {
    "quarter": "2022 Q1",
    "Cards": 1.69,
    "CommercialProperty": 0.75,
    "Business": 1.05,
    "Mortgage": 2.09
  },
  {
    "quarter": "2022 Q2",
    "Cards": 1.83,
    "CommercialProperty": 0.72,
    "Business": 1.03,
    "Mortgage": 1.95
  },
  {
    "quarter": "2022 Q3",
    "Cards": 2.05,
    "CommercialProperty": 0.63,
    "Business": 1.12,
    "Mortgage": 1.85
  },
  {
    "quarter": "2022 Q4",
    "Cards": 2.26,
    "CommercialProperty": 0.69,
    "Business": 1.02,
    "Mortgage": 1.79
  },
  {
    "quarter": "2023 Q1",
    "Cards": 2.47,
    "CommercialProperty": 0.78,
    "Business": 0.97,
    "Mortgage": 1.74
  },
  {
    "quarter": "2023 Q2",
    "Cards": 2.75,
    "CommercialProperty": 0.85,
    "Business": 1.01,
    "Mortgage": 1.72
  },
  {
    "quarter": "2023 Q3",
    "Cards": 2.94,
    "CommercialProperty": 1.06,
    "Business": 0.98,
    "Mortgage": 1.73
  },
  {
    "quarter": "2023 Q4",
    "Cards": 3.1,
    "CommercialProperty": 1.16,
    "Business": 1.02,
    "Mortgage": 1.7
  },
  {
    "quarter": "2024 Q1",
    "Cards": 3.17,
    "CommercialProperty": 1.21,
    "Business": 1.11,
    "Mortgage": 1.7
  },
  {
    "quarter": "2024 Q2",
    "Cards": 3.23,
    "CommercialProperty": 1.42,
    "Business": 1.15,
    "Mortgage": 1.72
  },
  {
    "quarter": "2024 Q3",
    "Cards": 3.2,
    "CommercialProperty": 1.52,
    "Business": 1.18,
    "Mortgage": 1.74
  },
  {
    "quarter": "2024 Q4",
    "Cards": 3.08,
    "CommercialProperty": 1.56,
    "Business": 1.27,
    "Mortgage": 1.78
  },
  {
    "quarter": "2025 Q1",
    "Cards": 3.05,
    "CommercialProperty": 1.57,
    "Business": 1.29,
    "Mortgage": 1.77
  },
  {
    "quarter": "2025 Q2",
    "Cards": 3.04,
    "CommercialProperty": 1.57,
    "Business": 1.29,
    "Mortgage": 1.78
  },
  {
    "quarter": "2025 Q3",
    "Cards": 2.98,
    "CommercialProperty": 1.57,
    "Business": 1.33,
    "Mortgage": 1.79
  },
  {
    "quarter": "2025 Q4",
    "Cards": 2.94,
    "CommercialProperty": 1.58,
    "Business": 1.34,
    "Mortgage": 1.8
  },
  {
    "quarter": "2026 Q1",
    "Cards": 2.91,
    "CommercialProperty": 1.56,
    "Business": 1.33,
    "Mortgage": 1.88
  },
  {
    "quarter": "2026 Q2",
    "Cards": 2.85,
    "CommercialProperty": 1.52,
    "Business": 1.28,
    "Mortgage": 1.85
  },
  {
    "quarter": "2026 Q3",
    "Cards": 2.83,
    "CommercialProperty": 1.48,
    "Business": 1.27,
    "Mortgage": 1.81
  }
];

export const LOANS = [
  {
    "name": "Commercial property",
    "now": 3170,
    "before": 3048
  },
  {
    "name": "Business (C&I)",
    "now": 3019,
    "before": 2700
  },
  {
    "name": "Credit cards and other revolving",
    "now": 1104,
    "before": 1059
  }
];

export const LOANS_MONTH = "2026-11-01";

export const SOURCE_NOTE =
  "Source: Board of Governors of the Federal Reserve System via FRED (SLOOS, H.8 and charge-off and delinquency releases).";
