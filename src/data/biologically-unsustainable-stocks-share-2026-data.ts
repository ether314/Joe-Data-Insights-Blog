/**
 * Fish stocks. Built December 23, 2026 from FAO's 2026 report.
 */

export const YEARS = [
  {
    "year": "1974",
    "Overfished": 10,
    "Maximally sustainably fished": 50.8,
    "Underfished": 39.2
  },
  {
    "year": "1975",
    "Overfished": 9.6,
    "Maximally sustainably fished": 50.7,
    "Underfished": 39.6
  },
  {
    "year": "1976",
    "Overfished": 9.3,
    "Maximally sustainably fished": 50.7,
    "Underfished": 40
  },
  {
    "year": "1977",
    "Overfished": 8.9,
    "Maximally sustainably fished": 50.6,
    "Underfished": 40.4
  },
  {
    "year": "1978",
    "Overfished": 8.5,
    "Maximally sustainably fished": 50.6,
    "Underfished": 40.9
  },
  {
    "year": "1979",
    "Overfished": 13,
    "Maximally sustainably fished": 49.7,
    "Underfished": 37.3
  },
  {
    "year": "1980",
    "Overfished": 13.3,
    "Maximally sustainably fished": 49.2,
    "Underfished": 37.5
  },
  {
    "year": "1981",
    "Overfished": 13.6,
    "Maximally sustainably fished": 48.8,
    "Underfished": 37.7
  },
  {
    "year": "1982",
    "Overfished": 15.1,
    "Maximally sustainably fished": 50.7,
    "Underfished": 34.2
  },
  {
    "year": "1983",
    "Overfished": 16.7,
    "Maximally sustainably fished": 52.7,
    "Underfished": 30.7
  },
  {
    "year": "1984",
    "Overfished": 17.4,
    "Maximally sustainably fished": 51.5,
    "Underfished": 31.1
  },
  {
    "year": "1985",
    "Overfished": 18.2,
    "Maximally sustainably fished": 50.3,
    "Underfished": 31.6
  },
  {
    "year": "1986",
    "Overfished": 21.3,
    "Maximally sustainably fished": 46.8,
    "Underfished": 32
  },
  {
    "year": "1987",
    "Overfished": 24.3,
    "Maximally sustainably fished": 43.2,
    "Underfished": 32.4
  },
  {
    "year": "1988",
    "Overfished": 25.5,
    "Maximally sustainably fished": 42.5,
    "Underfished": 32
  },
  {
    "year": "1989",
    "Overfished": 26.6,
    "Maximally sustainably fished": 41.8,
    "Underfished": 31.5
  },
  {
    "year": "1990",
    "Overfished": 18.1,
    "Maximally sustainably fished": 49.5,
    "Underfished": 32.4
  },
  {
    "year": "1991",
    "Overfished": 20.7,
    "Maximally sustainably fished": 47.9,
    "Underfished": 31.4
  },
  {
    "year": "1992",
    "Overfished": 23.2,
    "Maximally sustainably fished": 46.4,
    "Underfished": 30.3
  },
  {
    "year": "1993",
    "Overfished": 24,
    "Maximally sustainably fished": 45.5,
    "Underfished": 30.4
  },
  {
    "year": "1994",
    "Overfished": 24.9,
    "Maximally sustainably fished": 44.6,
    "Underfished": 30.5
  },
  {
    "year": "1995",
    "Overfished": 25.7,
    "Maximally sustainably fished": 43.7,
    "Underfished": 30.6
  },
  {
    "year": "1996",
    "Overfished": 24.4,
    "Maximally sustainably fished": 47.3,
    "Underfished": 28.4
  },
  {
    "year": "1997",
    "Overfished": 23,
    "Maximally sustainably fished": 50.8,
    "Underfished": 26.1
  },
  {
    "year": "1998",
    "Overfished": 24.4,
    "Maximally sustainably fished": 49.9,
    "Underfished": 25.7
  },
  {
    "year": "1999",
    "Overfished": 25.8,
    "Maximally sustainably fished": 48.9,
    "Underfished": 25.3
  },
  {
    "year": "2000",
    "Overfished": 27.2,
    "Maximally sustainably fished": 47.9,
    "Underfished": 24.9
  },
  {
    "year": "2001",
    "Overfished": 26.3,
    "Maximally sustainably fished": 49.4,
    "Underfished": 24.3
  },
  {
    "year": "2002",
    "Overfished": 25.4,
    "Maximally sustainably fished": 50.9,
    "Underfished": 23.7
  },
  {
    "year": "2003",
    "Overfished": 24.5,
    "Maximally sustainably fished": 52.4,
    "Underfished": 23.1
  },
  {
    "year": "2004",
    "Overfished": 23.6,
    "Maximally sustainably fished": 53.9,
    "Underfished": 22.5
  },
  {
    "year": "2005",
    "Overfished": 25.6,
    "Maximally sustainably fished": 53.1,
    "Underfished": 21.3
  },
  {
    "year": "2006",
    "Overfished": 27.6,
    "Maximally sustainably fished": 52.4,
    "Underfished": 20
  },
  {
    "year": "2007",
    "Overfished": 30.3,
    "Maximally sustainably fished": 53,
    "Underfished": 16.7
  },
  {
    "year": "2008",
    "Overfished": 33,
    "Maximally sustainably fished": 53.6,
    "Underfished": 13.4
  },
  {
    "year": "2009",
    "Overfished": 30.4,
    "Maximally sustainably fished": 58,
    "Underfished": 11.5
  },
  {
    "year": "2010",
    "Overfished": 29.7,
    "Maximally sustainably fished": 59.6,
    "Underfished": 10.7
  },
  {
    "year": "2011",
    "Overfished": 28.9,
    "Maximally sustainably fished": 61.3,
    "Underfished": 9.8
  },
  {
    "year": "2012",
    "Overfished": 30.5,
    "Maximally sustainably fished": 59.4,
    "Underfished": 10.1
  },
  {
    "year": "2013",
    "Overfished": 32,
    "Maximally sustainably fished": 57.6,
    "Underfished": 10.4
  },
  {
    "year": "2014",
    "Overfished": 32.7,
    "Maximally sustainably fished": 58.5,
    "Underfished": 8.8
  },
  {
    "year": "2015",
    "Overfished": 33.3,
    "Maximally sustainably fished": 59.5,
    "Underfished": 7.2
  },
  {
    "year": "2016",
    "Overfished": 33.7,
    "Maximally sustainably fished": 59.5,
    "Underfished": 6.7
  },
  {
    "year": "2017",
    "Overfished": 34.2,
    "Maximally sustainably fished": 59.6,
    "Underfished": 6.2
  },
  {
    "year": "2018",
    "Overfished": 34.8,
    "Maximally sustainably fished": 58.5,
    "Underfished": 6.7
  },
  {
    "year": "2019",
    "Overfished": 35.4,
    "Maximally sustainably fished": 57.3,
    "Underfished": 7.2
  },
  {
    "year": "2020",
    "Overfished": 35.5,
    "Maximally sustainably fished": 53.4,
    "Underfished": 11.2
  },
  {
    "year": "2021",
    "Overfished": 35.5,
    "Maximally sustainably fished": 49.4,
    "Underfished": 15.1
  },
  {
    "year": "2022",
    "Overfished": 36.6,
    "Maximally sustainably fished": 48.2,
    "Underfished": 15.3
  },
  {
    "year": "2023",
    "Overfished": 37.6,
    "Maximally sustainably fished": 46.9,
    "Underfished": 15.5
  }
];

export const AREAS = [
  {
    "area": "Antarctic",
    "sustainable": 100.0
  },
  {
    "area": "Northeast Pacific",
    "sustainable": 89.3
  },
  {
    "area": "Southwest Pacific",
    "sustainable": 86.8
  },
  {
    "area": "Western Central Atlantic",
    "sustainable": 68.5
  },
  {
    "area": "Northeast Atlantic",
    "sustainable": 67.3
  },
  {
    "area": "Northwest Pacific",
    "sustainable": 67.0
  },
  {
    "area": "Eastern Indian",
    "sustainable": 65.1
  },
  {
    "area": "Eastern Central Pacific",
    "sustainable": 64.0
  },
  {
    "area": "Southeast Atlantic",
    "sustainable": 60.0
  },
  {
    "area": "Northwest Atlantic",
    "sustainable": 58.5
  },
  {
    "area": "Western Indian",
    "sustainable": 58.3
  },
  {
    "area": "Southwest Atlantic",
    "sustainable": 55.2
  },
  {
    "area": "Western Central Pacific",
    "sustainable": 55.1
  },
  {
    "area": "Southeast Pacific",
    "sustainable": 52.0
  },
  {
    "area": "Eastern Central Atlantic",
    "sustainable": 47.1
  },
  {
    "area": "Mediterranean and Black Sea",
    "sustainable": 45.7
  }
];

export const SOURCE_NOTE =
  "Source: FAO, The State of World Fisheries and Aquaculture 2026. Assessed marine stocks.";
