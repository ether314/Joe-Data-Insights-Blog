/**
 * US household debt, from the New York Fed Quarterly Report on Household Debt
 * and Credit, 2026 Q3 data workbook (New York Fed Consumer Credit Panel/Equifax).
 * Balances: trillions of dollars (Page 3). `LATE`: percent of balance 90 or more
 * days delinquent (Page 12). `NEWLY_LATE`: flow into 90+ days delinquent,
 * percent of balance, four-quarter moving sum (Page 14).
 */

export type BalanceRow = {
  quarter: string;
  Mortgage: number;
  HELOC: number;
  Auto: number;
  Card: number;
  Student: number;
  Other: number;
  Total: number;
};

export type DelinquencyRow = {
  quarter: string;
  Mortgage: number;
  Auto: number;
  Card: number;
  Student: number;
};

export const BALANCES: BalanceRow[] = [
  {
    "quarter": "2019 Q1",
    "Mortgage": 9.24,
    "HELOC": 0.41,
    "Auto": 1.28,
    "Card": 0.85,
    "Student": 1.49,
    "Other": 0.4,
    "Total": 13.67
  },
  {
    "quarter": "2019 Q2",
    "Mortgage": 9.41,
    "HELOC": 0.4,
    "Auto": 1.3,
    "Card": 0.87,
    "Student": 1.48,
    "Other": 0.41,
    "Total": 13.86
  },
  {
    "quarter": "2019 Q3",
    "Mortgage": 9.44,
    "HELOC": 0.4,
    "Auto": 1.31,
    "Card": 0.88,
    "Student": 1.5,
    "Other": 0.42,
    "Total": 13.95
  },
  {
    "quarter": "2019 Q4",
    "Mortgage": 9.56,
    "HELOC": 0.39,
    "Auto": 1.33,
    "Card": 0.93,
    "Student": 1.51,
    "Other": 0.43,
    "Total": 14.15
  },
  {
    "quarter": "2020 Q1",
    "Mortgage": 9.71,
    "HELOC": 0.39,
    "Auto": 1.35,
    "Card": 0.89,
    "Student": 1.53,
    "Other": 0.43,
    "Total": 14.3
  },
  {
    "quarter": "2020 Q2",
    "Mortgage": 9.78,
    "HELOC": 0.38,
    "Auto": 1.34,
    "Card": 0.82,
    "Student": 1.54,
    "Other": 0.42,
    "Total": 14.27
  },
  {
    "quarter": "2020 Q3",
    "Mortgage": 9.86,
    "HELOC": 0.36,
    "Auto": 1.36,
    "Card": 0.81,
    "Student": 1.55,
    "Other": 0.42,
    "Total": 14.35
  },
  {
    "quarter": "2020 Q4",
    "Mortgage": 10.04,
    "HELOC": 0.35,
    "Auto": 1.37,
    "Card": 0.82,
    "Student": 1.55,
    "Other": 0.42,
    "Total": 14.56
  },
  {
    "quarter": "2021 Q1",
    "Mortgage": 10.16,
    "HELOC": 0.34,
    "Auto": 1.38,
    "Card": 0.77,
    "Student": 1.58,
    "Other": 0.41,
    "Total": 14.64
  },
  {
    "quarter": "2021 Q2",
    "Mortgage": 10.44,
    "HELOC": 0.32,
    "Auto": 1.42,
    "Card": 0.79,
    "Student": 1.57,
    "Other": 0.42,
    "Total": 14.96
  },
  {
    "quarter": "2021 Q3",
    "Mortgage": 10.67,
    "HELOC": 0.32,
    "Auto": 1.44,
    "Card": 0.8,
    "Student": 1.58,
    "Other": 0.42,
    "Total": 15.24
  },
  {
    "quarter": "2021 Q4",
    "Mortgage": 10.93,
    "HELOC": 0.32,
    "Auto": 1.46,
    "Card": 0.86,
    "Student": 1.58,
    "Other": 0.44,
    "Total": 15.58
  },
  {
    "quarter": "2022 Q1",
    "Mortgage": 11.18,
    "HELOC": 0.32,
    "Auto": 1.47,
    "Card": 0.84,
    "Student": 1.59,
    "Other": 0.45,
    "Total": 15.84
  },
  {
    "quarter": "2022 Q2",
    "Mortgage": 11.39,
    "HELOC": 0.32,
    "Auto": 1.5,
    "Card": 0.89,
    "Student": 1.59,
    "Other": 0.47,
    "Total": 16.15
  },
  {
    "quarter": "2022 Q3",
    "Mortgage": 11.67,
    "HELOC": 0.32,
    "Auto": 1.52,
    "Card": 0.93,
    "Student": 1.57,
    "Other": 0.49,
    "Total": 16.51
  },
  {
    "quarter": "2022 Q4",
    "Mortgage": 11.92,
    "HELOC": 0.34,
    "Auto": 1.55,
    "Card": 0.99,
    "Student": 1.59,
    "Other": 0.51,
    "Total": 16.9
  },
  {
    "quarter": "2023 Q1",
    "Mortgage": 12.04,
    "HELOC": 0.34,
    "Auto": 1.56,
    "Card": 0.99,
    "Student": 1.6,
    "Other": 0.51,
    "Total": 17.05
  },
  {
    "quarter": "2023 Q2",
    "Mortgage": 12.01,
    "HELOC": 0.34,
    "Auto": 1.58,
    "Card": 1.03,
    "Student": 1.57,
    "Other": 0.53,
    "Total": 17.06
  },
  {
    "quarter": "2023 Q3",
    "Mortgage": 12.14,
    "HELOC": 0.35,
    "Auto": 1.59,
    "Card": 1.08,
    "Student": 1.6,
    "Other": 0.53,
    "Total": 17.29
  },
  {
    "quarter": "2023 Q4",
    "Mortgage": 12.25,
    "HELOC": 0.36,
    "Auto": 1.61,
    "Card": 1.13,
    "Student": 1.6,
    "Other": 0.55,
    "Total": 17.5
  },
  {
    "quarter": "2024 Q1",
    "Mortgage": 12.44,
    "HELOC": 0.38,
    "Auto": 1.62,
    "Card": 1.11,
    "Student": 1.59,
    "Other": 0.54,
    "Total": 17.69
  },
  {
    "quarter": "2024 Q2",
    "Mortgage": 12.52,
    "HELOC": 0.38,
    "Auto": 1.63,
    "Card": 1.14,
    "Student": 1.58,
    "Other": 0.54,
    "Total": 17.8
  },
  {
    "quarter": "2024 Q3",
    "Mortgage": 12.59,
    "HELOC": 0.39,
    "Auto": 1.64,
    "Card": 1.17,
    "Student": 1.61,
    "Other": 0.55,
    "Total": 17.94
  },
  {
    "quarter": "2024 Q4",
    "Mortgage": 12.61,
    "HELOC": 0.4,
    "Auto": 1.66,
    "Card": 1.21,
    "Student": 1.61,
    "Other": 0.55,
    "Total": 18.04
  },
  {
    "quarter": "2025 Q1",
    "Mortgage": 12.8,
    "HELOC": 0.4,
    "Auto": 1.64,
    "Card": 1.18,
    "Student": 1.63,
    "Other": 0.54,
    "Total": 18.2
  },
  {
    "quarter": "2025 Q2",
    "Mortgage": 12.94,
    "HELOC": 0.41,
    "Auto": 1.66,
    "Card": 1.21,
    "Student": 1.64,
    "Other": 0.54,
    "Total": 18.39
  },
  {
    "quarter": "2025 Q3",
    "Mortgage": 13.07,
    "HELOC": 0.42,
    "Auto": 1.66,
    "Card": 1.23,
    "Student": 1.65,
    "Other": 0.55,
    "Total": 18.58
  },
  {
    "quarter": "2025 Q4",
    "Mortgage": 13.17,
    "HELOC": 0.43,
    "Auto": 1.67,
    "Card": 1.28,
    "Student": 1.66,
    "Other": 0.56,
    "Total": 18.78
  },
  {
    "quarter": "2026 Q1",
    "Mortgage": 13.19,
    "HELOC": 0.45,
    "Auto": 1.69,
    "Card": 1.24,
    "Student": 1.66,
    "Other": 0.56,
    "Total": 18.78
  },
  {
    "quarter": "2026 Q2",
    "Mortgage": 13.12,
    "HELOC": 0.46,
    "Auto": 1.71,
    "Card": 1.26,
    "Student": 1.65,
    "Other": 0.57,
    "Total": 18.77
  },
  {
    "quarter": "2026 Q3",
    "Mortgage": 13.37,
    "HELOC": 0.48,
    "Auto": 1.73,
    "Card": 1.28,
    "Student": 1.66,
    "Other": 0.57,
    "Total": 19.1
  }
];

export const LATE: DelinquencyRow[] = [
  {
    "quarter": "2019 Q1",
    "Mortgage": 1,
    "Auto": 4.69,
    "Card": 8.32,
    "Student": 10.85
  },
  {
    "quarter": "2019 Q2",
    "Mortgage": 0.87,
    "Auto": 4.64,
    "Card": 8.32,
    "Student": 10.83
  },
  {
    "quarter": "2019 Q3",
    "Mortgage": 0.97,
    "Auto": 4.71,
    "Card": 8.27,
    "Student": 10.9
  },
  {
    "quarter": "2019 Q4",
    "Mortgage": 1.07,
    "Auto": 4.94,
    "Card": 8.36,
    "Student": 11.06
  },
  {
    "quarter": "2020 Q1",
    "Mortgage": 1.06,
    "Auto": 5.05,
    "Card": 9.09,
    "Student": 10.75
  },
  {
    "quarter": "2020 Q2",
    "Mortgage": 0.84,
    "Auto": 5.03,
    "Card": 9.75,
    "Student": 6.97
  },
  {
    "quarter": "2020 Q3",
    "Mortgage": 0.7,
    "Auto": 4.82,
    "Card": 9.74,
    "Student": 6.5
  },
  {
    "quarter": "2020 Q4",
    "Mortgage": 0.62,
    "Auto": 4.77,
    "Card": 9.36,
    "Student": 6.45
  },
  {
    "quarter": "2021 Q1",
    "Mortgage": 0.59,
    "Auto": 4.79,
    "Card": 9.98,
    "Student": 6.16
  },
  {
    "quarter": "2021 Q2",
    "Mortgage": 0.47,
    "Auto": 4.35,
    "Card": 9.28,
    "Student": 5.69
  },
  {
    "quarter": "2021 Q3",
    "Mortgage": 0.46,
    "Auto": 4.05,
    "Card": 8.77,
    "Student": 5.33
  },
  {
    "quarter": "2021 Q4",
    "Mortgage": 0.46,
    "Auto": 3.98,
    "Card": 8.32,
    "Student": 4.99
  },
  {
    "quarter": "2022 Q1",
    "Mortgage": 0.47,
    "Auto": 4,
    "Card": 8.42,
    "Student": 4.7
  },
  {
    "quarter": "2022 Q2",
    "Mortgage": 0.48,
    "Auto": 3.86,
    "Card": 7.98,
    "Student": 4.55
  },
  {
    "quarter": "2022 Q3",
    "Mortgage": 0.37,
    "Auto": 3.89,
    "Card": 7.59,
    "Student": 3.92
  },
  {
    "quarter": "2022 Q4",
    "Mortgage": 0.43,
    "Auto": 3.73,
    "Card": 7.67,
    "Student": 0.87
  },
  {
    "quarter": "2023 Q1",
    "Mortgage": 0.44,
    "Auto": 3.89,
    "Card": 8.24,
    "Student": 0.67
  },
  {
    "quarter": "2023 Q2",
    "Mortgage": 0.46,
    "Auto": 3.82,
    "Card": 8,
    "Student": 0.63
  },
  {
    "quarter": "2023 Q3",
    "Mortgage": 0.5,
    "Auto": 3.91,
    "Card": 9.43,
    "Student": 0.67
  },
  {
    "quarter": "2023 Q4",
    "Mortgage": 0.57,
    "Auto": 4.17,
    "Card": 9.74,
    "Student": 0.6
  },
  {
    "quarter": "2024 Q1",
    "Mortgage": 0.6,
    "Auto": 4.41,
    "Card": 10.69,
    "Student": 0.62
  },
  {
    "quarter": "2024 Q2",
    "Mortgage": 0.57,
    "Auto": 4.43,
    "Card": 10.93,
    "Student": 0.65
  },
  {
    "quarter": "2024 Q3",
    "Mortgage": 0.71,
    "Auto": 4.59,
    "Card": 11.13,
    "Student": 0.49
  },
  {
    "quarter": "2024 Q4",
    "Mortgage": 0.7,
    "Auto": 4.83,
    "Card": 11.35,
    "Student": 0.53
  },
  {
    "quarter": "2025 Q1",
    "Mortgage": 0.86,
    "Auto": 4.99,
    "Card": 12.31,
    "Student": 7.74
  },
  {
    "quarter": "2025 Q2",
    "Mortgage": 0.82,
    "Auto": 4.99,
    "Card": 12.27,
    "Student": 10.16
  },
  {
    "quarter": "2025 Q3",
    "Mortgage": 0.83,
    "Auto": 5.02,
    "Card": 12.41,
    "Student": 9.36
  },
  {
    "quarter": "2025 Q4",
    "Mortgage": 0.92,
    "Auto": 5.21,
    "Card": 12.7,
    "Student": 9.57
  },
  {
    "quarter": "2026 Q1",
    "Mortgage": 1.09,
    "Auto": 5.6,
    "Card": 13.12,
    "Student": 10.34
  },
  {
    "quarter": "2026 Q2",
    "Mortgage": 0.99,
    "Auto": 5.49,
    "Card": 12.92,
    "Student": 10.6
  },
  {
    "quarter": "2026 Q3",
    "Mortgage": 1.13,
    "Auto": 5.66,
    "Card": 12.9,
    "Student": 10.92
  }
];

export const NEWLY_LATE: DelinquencyRow[] = [
  {
    "quarter": "2019 Q1",
    "Mortgage": 1.1,
    "Auto": 2.36,
    "Card": 5.04,
    "Student": 9.38
  },
  {
    "quarter": "2019 Q2",
    "Mortgage": 1.04,
    "Auto": 2.34,
    "Card": 5.17,
    "Student": 9.89
  },
  {
    "quarter": "2019 Q3",
    "Mortgage": 0.99,
    "Auto": 2.34,
    "Card": 5.16,
    "Student": 9.26
  },
  {
    "quarter": "2019 Q4",
    "Mortgage": 1.1,
    "Auto": 2.36,
    "Card": 5.32,
    "Student": 9.21
  },
  {
    "quarter": "2020 Q1",
    "Mortgage": 1.17,
    "Auto": 2.37,
    "Card": 5.31,
    "Student": 8.87
  },
  {
    "quarter": "2020 Q2",
    "Mortgage": 1.08,
    "Auto": 2.26,
    "Card": 5.05,
    "Student": 6.48
  },
  {
    "quarter": "2020 Q3",
    "Mortgage": 0.96,
    "Auto": 2.09,
    "Card": 4.73,
    "Student": 4.36
  },
  {
    "quarter": "2020 Q4",
    "Mortgage": 0.65,
    "Auto": 1.84,
    "Card": 4.12,
    "Student": 2.76
  },
  {
    "quarter": "2021 Q1",
    "Mortgage": 0.42,
    "Auto": 1.72,
    "Card": 3.78,
    "Student": 1.02
  },
  {
    "quarter": "2021 Q2",
    "Mortgage": 0.33,
    "Auto": 1.61,
    "Card": 3.39,
    "Student": 1.02
  },
  {
    "quarter": "2021 Q3",
    "Mortgage": 0.27,
    "Auto": 1.57,
    "Card": 3.24,
    "Student": 1.08
  },
  {
    "quarter": "2021 Q4",
    "Mortgage": 0.29,
    "Auto": 1.56,
    "Card": 3.22,
    "Student": 1.09
  },
  {
    "quarter": "2022 Q1",
    "Mortgage": 0.34,
    "Auto": 1.61,
    "Card": 3.04,
    "Student": 1.05
  },
  {
    "quarter": "2022 Q2",
    "Mortgage": 0.44,
    "Auto": 1.81,
    "Card": 3.35,
    "Student": 0.98
  },
  {
    "quarter": "2022 Q3",
    "Mortgage": 0.5,
    "Auto": 2.02,
    "Card": 3.69,
    "Student": 1.04
  },
  {
    "quarter": "2022 Q4",
    "Mortgage": 0.57,
    "Auto": 2.22,
    "Card": 4.01,
    "Student": 1.02
  },
  {
    "quarter": "2023 Q1",
    "Mortgage": 0.59,
    "Auto": 2.33,
    "Card": 4.57,
    "Student": 0.94
  },
  {
    "quarter": "2023 Q2",
    "Mortgage": 0.63,
    "Auto": 2.41,
    "Card": 5.08,
    "Student": 0.85
  },
  {
    "quarter": "2023 Q3",
    "Mortgage": 0.72,
    "Auto": 2.53,
    "Card": 5.78,
    "Student": 0.77
  },
  {
    "quarter": "2023 Q4",
    "Mortgage": 0.82,
    "Auto": 2.66,
    "Card": 6.36,
    "Student": 0.79
  },
  {
    "quarter": "2024 Q1",
    "Mortgage": 0.92,
    "Auto": 2.78,
    "Card": 6.86,
    "Student": 0.8
  },
  {
    "quarter": "2024 Q2",
    "Mortgage": 0.95,
    "Auto": 2.88,
    "Card": 7.18,
    "Student": 0.8
  },
  {
    "quarter": "2024 Q3",
    "Mortgage": 1.08,
    "Auto": 2.9,
    "Card": 7.1,
    "Student": 0.77
  },
  {
    "quarter": "2024 Q4",
    "Mortgage": 1.09,
    "Auto": 2.96,
    "Card": 7.18,
    "Student": 0.7
  },
  {
    "quarter": "2025 Q1",
    "Mortgage": 1.22,
    "Auto": 2.94,
    "Card": 7.04,
    "Student": 8.04
  },
  {
    "quarter": "2025 Q2",
    "Mortgage": 1.29,
    "Auto": 2.93,
    "Card": 6.93,
    "Student": 12.88
  },
  {
    "quarter": "2025 Q3",
    "Mortgage": 1.28,
    "Auto": 2.99,
    "Card": 7.05,
    "Student": 14.26
  },
  {
    "quarter": "2025 Q4",
    "Mortgage": 1.38,
    "Auto": 2.95,
    "Card": 7.13,
    "Student": 16.19
  },
  {
    "quarter": "2026 Q1",
    "Mortgage": 1.48,
    "Auto": 2.97,
    "Card": 7.1,
    "Student": 10.86
  },
  {
    "quarter": "2026 Q2",
    "Mortgage": 1.52,
    "Auto": 3,
    "Card": 6.97,
    "Student": 7.83
  },
  {
    "quarter": "2026 Q3",
    "Mortgage": 1.6,
    "Auto": 3.02,
    "Card": 6.87,
    "Student": 7.72
  }
];

export const SOURCE_URL =
  "https://www.newyorkfed.org/medialibrary/interactives/householdcredit/data/xls/HHD_C_Report_2026Q3.xlsx";

export const SOURCE_NOTE =
  "Source: Federal Reserve Bank of New York, Quarterly Report on Household Debt and Credit, 2026 Q3 (New York Fed Consumer Credit Panel/Equifax).";
