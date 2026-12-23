/**
 * US fiscal plumbing. Published figures, retrieved December 23, 2026.
 * TAX_BREAKS: Joint Committee on Taxation estimates for FY2026, as reported by CRFB (US$ billions).
 * OUTLAYS: Monthly Treasury Statement, FY2026 outlays by function (US$ billions).
 * CREDIT: Fannie Mae and Freddie Mac Q3 2026 results, FHA 2026 annual report,
 * Federal Student Aid portfolio at September 30, 2026 (US$ trillions; different measures).
 */

export const TAX_BREAKS = [
  {
    "name": "Retirement savings and pensions",
    "billions": 355
  },
  {
    "name": "Lower rates on dividends and capital gains",
    "billions": 252
  },
  {
    "name": "Employer health insurance",
    "billions": 240
  },
  {
    "name": "Child and dependent credits",
    "billions": 128
  },
  {
    "name": "ACA health subsidies",
    "billions": 105
  },
  {
    "name": "Charitable deduction",
    "billions": 78
  },
  {
    "name": "Pass-through business deduction",
    "billions": 76
  },
  {
    "name": "Stepped-up basis at death",
    "billions": 73
  },
  {
    "name": "Earned income tax credit",
    "billions": 67
  },
  {
    "name": "State and local tax deduction",
    "billions": 60
  }
];

export const OUTLAYS = [
  {
    "name": "Social Security",
    "billions": 1667
  },
  {
    "name": "Medicare",
    "billions": 1073
  },
  {
    "name": "Net interest",
    "billions": 1052
  },
  {
    "name": "National defense",
    "billions": 965
  }
];

export const CREDIT = [
  {
    "name": "Fannie Mae and Freddie Mac guarantees",
    "trillions": 7.8
  },
  {
    "name": "FHA mortgage insurance",
    "trillions": 1.7
  },
  {
    "name": "Direct student loans",
    "trillions": 1.6
  }
];

export const SOURCE_NOTE =
  "Sources: Joint Committee on Taxation via CRFB; US Treasury Monthly Treasury Statement; Fannie Mae, Freddie Mac, FHA and Federal Student Aid. Tax break estimates should not be summed as savings from repeal.";
