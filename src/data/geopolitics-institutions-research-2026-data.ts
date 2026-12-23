/**
 * Voting power and economic weight. Built December 23, 2026.
 * imf: IMF voting share (percent), from a reproduction of the IMF members' table.
 * ibrd: World Bank (IBRD) voting power at June 30, 2026 (percent).
 * gdp: share of world GDP at purchasing power parity, 2025, IMF DataMapper PPPSH (percent).
 * VETOES: UN Security Council vetoes by year, UN DPPA list, through 2026-12-23.
 */

export const MEMBERS = [
  {
    "name": "United States",
    "imf": 16.49,
    "ibrd": 15.98,
    "gdp": 14.64
  },
  {
    "name": "Japan",
    "imf": 6.14,
    "ibrd": 6.88,
    "gdp": 3.34
  },
  {
    "name": "China",
    "imf": 6.08,
    "ibrd": 5.75,
    "gdp": 19.57
  },
  {
    "name": "Germany",
    "imf": 5.31,
    "ibrd": 4.09,
    "gdp": 2.97
  },
  {
    "name": "France",
    "imf": 4.03,
    "ibrd": 3.75,
    "gdp": 2.17
  },
  {
    "name": "United Kingdom",
    "imf": 4.03,
    "ibrd": 3.75,
    "gdp": 2.17
  },
  {
    "name": "Italy",
    "imf": 3.02,
    "ibrd": 2.64,
    "gdp": 1.78
  },
  {
    "name": "India",
    "imf": 2.63,
    "ibrd": 2.95,
    "gdp": 8.23
  },
  {
    "name": "Russia",
    "imf": 2.59,
    "ibrd": 2.74,
    "gdp": 3.43
  },
  {
    "name": "Brazil",
    "imf": 2.22,
    "ibrd": 2.2,
    "gdp": 2.37
  },
  {
    "name": "Saudi Arabia",
    "imf": 2.01,
    "ibrd": 2.67,
    "gdp": 1.29
  },
  {
    "name": "Indonesia",
    "imf": 0.95,
    "ibrd": 1.02,
    "gdp": 2.39
  }
];

export const VETOES = [
  {
    "year": 2011,
    "United States": 1,
    "Russia": 1,
    "China": 1
  },
  {
    "year": 2012,
    "United States": 0,
    "Russia": 2,
    "China": 2
  },
  {
    "year": 2013,
    "United States": 0,
    "Russia": 0,
    "China": 0
  },
  {
    "year": 2014,
    "United States": 0,
    "Russia": 2,
    "China": 1
  },
  {
    "year": 2015,
    "United States": 0,
    "Russia": 2,
    "China": 0
  },
  {
    "year": 2016,
    "United States": 0,
    "Russia": 2,
    "China": 1
  },
  {
    "year": 2017,
    "United States": 1,
    "Russia": 5,
    "China": 1
  },
  {
    "year": 2018,
    "United States": 1,
    "Russia": 2,
    "China": 0
  },
  {
    "year": 2019,
    "United States": 0,
    "Russia": 3,
    "China": 3
  },
  {
    "year": 2020,
    "United States": 1,
    "Russia": 2,
    "China": 2
  },
  {
    "year": 2021,
    "United States": 0,
    "Russia": 1,
    "China": 0
  },
  {
    "year": 2022,
    "United States": 0,
    "Russia": 4,
    "China": 1
  },
  {
    "year": 2023,
    "United States": 3,
    "Russia": 3,
    "China": 1
  },
  {
    "year": 2024,
    "United States": 3,
    "Russia": 4,
    "China": 1
  },
  {
    "year": 2025,
    "United States": 2,
    "Russia": 2,
    "China": 0
  },
  {
    "year": 2026,
    "United States": 0,
    "Russia": 4,
    "China": 2
  }
];

export const SOURCE_NOTE =
  "Sources: IMF voting shares (member table as reproduced on Wikipedia); World Bank IBRD voting table, June 30, 2026; IMF DataMapper (GDP at PPP, 2025); UN Department of Political and Peacebuilding Affairs veto list (through December 23, 2026).";
