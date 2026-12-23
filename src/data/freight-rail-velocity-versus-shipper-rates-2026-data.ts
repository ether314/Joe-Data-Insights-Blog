/**
 * Rail service. Built December 23, 2026 from STB EP 724 weekly reports.
 */

export const QUARTERS = [
  {
    "quarter": "2017 Q2",
    "Speed": 23.6,
    "Dwell": 23.8
  },
  {
    "quarter": "2017 Q3",
    "Speed": 23.1,
    "Dwell": 24.8
  },
  {
    "quarter": "2017 Q4",
    "Speed": 23.1,
    "Dwell": 24.9
  },
  {
    "quarter": "2018 Q1",
    "Speed": 22.5,
    "Dwell": 27.4
  },
  {
    "quarter": "2018 Q2",
    "Speed": 22.2,
    "Dwell": 24.7
  },
  {
    "quarter": "2018 Q3",
    "Speed": 22.3,
    "Dwell": 23.9
  },
  {
    "quarter": "2018 Q4",
    "Speed": 23.0,
    "Dwell": 22.8
  },
  {
    "quarter": "2019 Q1",
    "Speed": 23.4,
    "Dwell": 23.1
  },
  {
    "quarter": "2019 Q2",
    "Speed": 23.0,
    "Dwell": 21.5
  },
  {
    "quarter": "2019 Q3",
    "Speed": 23.2,
    "Dwell": 20.8
  },
  {
    "quarter": "2019 Q4",
    "Speed": 24.2,
    "Dwell": 20.1
  },
  {
    "quarter": "2020 Q1",
    "Speed": 25.1,
    "Dwell": 20.9
  },
  {
    "quarter": "2020 Q2",
    "Speed": 26.2,
    "Dwell": 19.8
  },
  {
    "quarter": "2020 Q3",
    "Speed": 24.4,
    "Dwell": 21.4
  },
  {
    "quarter": "2020 Q4",
    "Speed": 24.6,
    "Dwell": 20.8
  },
  {
    "quarter": "2021 Q1",
    "Speed": 24.0,
    "Dwell": 22.7
  },
  {
    "quarter": "2021 Q2",
    "Speed": 23.4,
    "Dwell": 21.6
  },
  {
    "quarter": "2021 Q3",
    "Speed": 23.5,
    "Dwell": 21.6
  },
  {
    "quarter": "2021 Q4",
    "Speed": 23.1,
    "Dwell": 22.8
  },
  {
    "quarter": "2022 Q1",
    "Speed": 22.5,
    "Dwell": 24.4
  },
  {
    "quarter": "2022 Q2",
    "Speed": 22.0,
    "Dwell": 24.2
  },
  {
    "quarter": "2022 Q3",
    "Speed": 23.1,
    "Dwell": 23.4
  },
  {
    "quarter": "2022 Q4",
    "Speed": 24.4,
    "Dwell": 22.1
  },
  {
    "quarter": "2023 Q1",
    "Speed": 24.4,
    "Dwell": 23.0
  },
  {
    "quarter": "2023 Q2",
    "Speed": 24.0,
    "Dwell": 22.7
  },
  {
    "quarter": "2023 Q3",
    "Speed": 24.1,
    "Dwell": 21.6
  },
  {
    "quarter": "2023 Q4",
    "Speed": 24.6,
    "Dwell": 21.3
  },
  {
    "quarter": "2024 Q1",
    "Speed": 24.6,
    "Dwell": 22.5
  },
  {
    "quarter": "2024 Q2",
    "Speed": 24.2,
    "Dwell": 21.7
  },
  {
    "quarter": "2024 Q3",
    "Speed": 24.2,
    "Dwell": 20.9
  },
  {
    "quarter": "2024 Q4",
    "Speed": 24.4,
    "Dwell": 20.6
  },
  {
    "quarter": "2025 Q1",
    "Speed": 24.4,
    "Dwell": 21.7
  },
  {
    "quarter": "2025 Q2",
    "Speed": 23.9,
    "Dwell": 20.5
  },
  {
    "quarter": "2025 Q3",
    "Speed": 24.0,
    "Dwell": 19.9
  },
  {
    "quarter": "2025 Q4",
    "Speed": 24.8,
    "Dwell": 19.8
  },
  {
    "quarter": "2026 Q1",
    "Speed": 24.5,
    "Dwell": 20.4
  },
  {
    "quarter": "2026 Q2",
    "Speed": 23.4,
    "Dwell": 21.1
  },
  {
    "quarter": "2026 Q3",
    "Speed": 23.3,
    "Dwell": 20.8
  }
];

export const DWELL = [
  {
    "carrier": "BNSF",
    "2019": 28.9,
    "2022": 27.1,
    "2025": 21.9
  },
  {
    "carrier": "CN (U.S.)",
    "2019": 15.7,
    "2022": 16.8,
    "2025": 16.1
  },
  {
    "carrier": "CSX",
    "2019": 18.3,
    "2022": 23.3,
    "2025": 20.8
  },
  {
    "carrier": "Norfolk Southern",
    "2019": 19.4,
    "2022": 26.2,
    "2025": 22.5
  },
  {
    "carrier": "Union Pacific",
    "2019": 24.6,
    "2022": 24.3,
    "2025": 21.0
  }
];

export const SPEED = [
  {
    "carrier": "BNSF",
    "2019": 23.7,
    "2022": 25.6,
    "2025": 26.1
  },
  {
    "carrier": "CN (U.S.)",
    "2019": 22.3,
    "2022": 23.0,
    "2025": 24.4
  },
  {
    "carrier": "CSX",
    "2019": 25.3,
    "2022": 23.3,
    "2025": 24.5
  },
  {
    "carrier": "Norfolk Southern",
    "2019": 22.3,
    "2022": 19.2,
    "2025": 22.1
  },
  {
    "carrier": "Union Pacific",
    "2019": 23.8,
    "2022": 23.9,
    "2025": 24.3
  }
];

export const SOURCE_NOTE =
  "Source: Surface Transportation Board rail service data (EP 724). Simple average of BNSF, CN (U.S.), CSX, Norfolk Southern and Union Pacific.";
