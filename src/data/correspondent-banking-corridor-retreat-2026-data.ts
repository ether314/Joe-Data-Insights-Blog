/**
 * Correspondent banking. Built December 23, 2026 from the CPMI chartpack data
 * (SWIFT messages, 2011-2022).
 * TRAFFIC: yearly averages of monthly indices, January 2011 = 100.
 * REGIONS: fall in active correspondents from 2011 to 2022, percent.
 */

export const TRAFFIC = [
  {
    "year": "2011",
    "Correspondent relationships": 100,
    "Payment messages": 108
  },
  {
    "year": "2012",
    "Correspondent relationships": 100,
    "Payment messages": 117
  },
  {
    "year": "2013",
    "Correspondent relationships": 98,
    "Payment messages": 122
  },
  {
    "year": "2014",
    "Correspondent relationships": 96,
    "Payment messages": 122
  },
  {
    "year": "2015",
    "Correspondent relationships": 93,
    "Payment messages": 125
  },
  {
    "year": "2016",
    "Correspondent relationships": 89,
    "Payment messages": 128
  },
  {
    "year": "2017",
    "Correspondent relationships": 86,
    "Payment messages": 133
  },
  {
    "year": "2018",
    "Correspondent relationships": 83,
    "Payment messages": 139
  },
  {
    "year": "2019",
    "Correspondent relationships": 80,
    "Payment messages": 144
  },
  {
    "year": "2020",
    "Correspondent relationships": 77,
    "Payment messages": 143
  },
  {
    "year": "2021",
    "Correspondent relationships": 74,
    "Payment messages": 155
  },
  {
    "year": "2022",
    "Correspondent relationships": 72,
    "Payment messages": 161
  }
];

export const REGIONS = [
  {
    "region": "Latin America and Caribbean",
    "all": 47.1,
    "usd": 49.9
  },
  {
    "region": "Oceania",
    "all": 37.8,
    "usd": 55.1
  },
  {
    "region": "Africa",
    "all": 34.2,
    "usd": 40.9
  },
  {
    "region": "Rest of Europe",
    "all": 34.2,
    "usd": 41.4
  },
  {
    "region": "Eastern Europe",
    "all": 34.0,
    "usd": 45.6
  },
  {
    "region": "Asia",
    "all": 29.9,
    "usd": 39.1
  },
  {
    "region": "North America",
    "all": 19.4,
    "usd": 19.1
  }
];

export const HEADLINE = { linksDeclinePct: 29, corridorDeclinePct: 17 };

export const SOURCE_NOTE =
  "Source: BIS Committee on Payments and Market Infrastructures correspondent banking chartpack data, based on SWIFT messages, 2011 to 2022.";
