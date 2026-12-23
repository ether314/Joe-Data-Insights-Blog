/**
 * Transit service and ridership. Built December 23, 2026 from National Transit Database monthly data.
 */

export const ANNUAL = [
  {
    "year": "2019",
    "Service hours": 100.0,
    "Trips": 100.0,
    "Trips per hour": 100.0
  },
  {
    "year": "2020",
    "Service hours": 81.5,
    "Trips": 46.5,
    "Trips per hour": 57.1
  },
  {
    "year": "2021",
    "Service hours": 84.1,
    "Trips": 48.3,
    "Trips per hour": 57.4
  },
  {
    "year": "2022",
    "Service hours": 86.9,
    "Trips": 62.5,
    "Trips per hour": 71.9
  },
  {
    "year": "2023",
    "Service hours": 91.3,
    "Trips": 72.0,
    "Trips per hour": 78.8
  },
  {
    "year": "2024",
    "Service hours": 95.0,
    "Trips": 78.6,
    "Trips per hour": 82.8
  },
  {
    "year": "2025",
    "Service hours": 97.6,
    "Trips": 81.3,
    "Trips per hour": 83.3
  }
];

export const MODES = [
  {
    "mode": "Bus",
    "Service hours": 95.6,
    "Trips": 83.5
  },
  {
    "mode": "Heavy rail",
    "Service hours": 112.2,
    "Trips": 79.5
  },
  {
    "mode": "Light rail and streetcar",
    "Service hours": 100.3,
    "Trips": 78.4
  },
  {
    "mode": "Commuter rail",
    "Service hours": 104.1,
    "Trips": 78.0
  },
  {
    "mode": "Demand response",
    "Service hours": 97.0,
    "Trips": 98.4
  },
  {
    "mode": "Ferry",
    "Service hours": 108.1,
    "Trips": 85.2
  }
];

export const AGENCIES = [
  {
    "agency": "San Francisco (BART)",
    "Service hours": 98.8,
    "Trips": 48.5
  },
  {
    "agency": "Atlanta (MARTA)",
    "Service hours": 91.1,
    "Trips": 57.8
  },
  {
    "agency": "Chicago (Metra)",
    "Service hours": 99.6,
    "Trips": 61.9
  },
  {
    "agency": "Portland (TriMet)",
    "Service hours": 94.0,
    "Trips": 68.1
  },
  {
    "agency": "Philadelphia (SEPTA)",
    "Service hours": 85.8,
    "Trips": 70.5
  },
  {
    "agency": "Seattle (King County)",
    "Service hours": 91.6,
    "Trips": 73.4
  },
  {
    "agency": "Chicago (CTA)",
    "Service hours": 109.4,
    "Trips": 74.2
  },
  {
    "agency": "Boston (MBTA)",
    "Service hours": 91.1,
    "Trips": 76.5
  },
  {
    "agency": "Los Angeles Metro",
    "Service hours": 101.4,
    "Trips": 82.6
  },
  {
    "agency": "New Jersey Transit",
    "Service hours": 101.9,
    "Trips": 83.8
  },
  {
    "agency": "Washington Metro",
    "Service hours": 97.1,
    "Trips": 84.6
  },
  {
    "agency": "New York City Transit",
    "Service hours": 102.8,
    "Trips": 87.1
  }
];

export const SOURCE_NOTE =
  "Source: FTA National Transit Database, monthly ridership with adjustments and estimates. 2019 = 100.";
