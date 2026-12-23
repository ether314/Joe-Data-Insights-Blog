/**
 * Trucking. Built December 23, 2026 from FMCSA revocation records and USDA truck rates.
 */

export const QUARTERS = [
  {
    "quarter": "2019 Q1",
    "Revocations": 10094,
    "Rate": 1.24
  },
  {
    "quarter": "2019 Q2",
    "Revocations": 11015,
    "Rate": 1.22
  },
  {
    "quarter": "2019 Q3",
    "Revocations": 11499,
    "Rate": 1.3
  },
  {
    "quarter": "2019 Q4",
    "Revocations": 11830,
    "Rate": 1.45
  },
  {
    "quarter": "2020 Q1",
    "Revocations": 12234,
    "Rate": 1.58
  },
  {
    "quarter": "2020 Q2",
    "Revocations": 11232,
    "Rate": 1.53
  },
  {
    "quarter": "2020 Q3",
    "Revocations": 9946,
    "Rate": 1.4
  },
  {
    "quarter": "2020 Q4",
    "Revocations": 8557,
    "Rate": 1.6
  },
  {
    "quarter": "2021 Q1",
    "Revocations": 9353,
    "Rate": 1.73
  },
  {
    "quarter": "2021 Q2",
    "Revocations": 10656,
    "Rate": 1.9
  },
  {
    "quarter": "2021 Q3",
    "Revocations": 11646,
    "Rate": 1.76
  },
  {
    "quarter": "2021 Q4",
    "Revocations": 13938,
    "Rate": 1.85
  },
  {
    "quarter": "2022 Q1",
    "Revocations": 15573,
    "Rate": 1.91
  },
  {
    "quarter": "2022 Q2",
    "Revocations": 21758,
    "Rate": 1.61
  },
  {
    "quarter": "2022 Q3",
    "Revocations": 19466,
    "Rate": 1.46
  },
  {
    "quarter": "2022 Q4",
    "Revocations": 22662,
    "Rate": 1.35
  },
  {
    "quarter": "2023 Q1",
    "Revocations": 23488,
    "Rate": 1.57
  },
  {
    "quarter": "2023 Q2",
    "Revocations": 22879,
    "Rate": 1.46
  },
  {
    "quarter": "2023 Q3",
    "Revocations": 20342,
    "Rate": 1.31
  },
  {
    "quarter": "2023 Q4",
    "Revocations": 22762,
    "Rate": 1.33
  },
  {
    "quarter": "2024 Q1",
    "Revocations": 21304,
    "Rate": 1.64
  },
  {
    "quarter": "2024 Q2",
    "Revocations": 20809,
    "Rate": 1.61
  },
  {
    "quarter": "2024 Q3",
    "Revocations": 19971,
    "Rate": 1.28
  },
  {
    "quarter": "2024 Q4",
    "Revocations": 17771,
    "Rate": 1.35
  },
  {
    "quarter": "2025 Q1",
    "Revocations": 17726,
    "Rate": 1.49
  },
  {
    "quarter": "2025 Q2",
    "Revocations": 18675,
    "Rate": 1.35
  },
  {
    "quarter": "2025 Q3",
    "Revocations": 18285,
    "Rate": 1.27
  },
  {
    "quarter": "2025 Q4",
    "Revocations": 18702,
    "Rate": 1.39
  },
  {
    "quarter": "2026 Q1",
    "Revocations": 16698,
    "Rate": 1.51
  }
];

export const ANNUAL = [
  {
    "year": "2019",
    "Revocations": 44438,
    "Rate": 1.3
  },
  {
    "year": "2020",
    "Revocations": 41969,
    "Rate": 1.53
  },
  {
    "year": "2021",
    "Revocations": 45593,
    "Rate": 1.81
  },
  {
    "year": "2022",
    "Revocations": 79459,
    "Rate": 1.58
  },
  {
    "year": "2023",
    "Revocations": 89471,
    "Rate": 1.42
  },
  {
    "year": "2024",
    "Revocations": 79855,
    "Rate": 1.47
  },
  {
    "year": "2025",
    "Revocations": 73388,
    "Rate": 1.38
  }
];

export const SOURCE_NOTE =
  "Sources: FMCSA revocation records (involuntary; common and contract authority); USDA AMS long-haul refrigerated truck rates.";
