/**
 * Cost per mile. Built December 23, 2026 from EIA and AFDC prices.
 */

export const HEADLINE = [
  {
    "vehicle": "Electric, charged at home",
    "Cents per mile": 5.2
  },
  {
    "vehicle": "Gasoline",
    "Cents per mile": 11.3
  }
];

export const EV_USE = [
  {
    "use": "0.25 kWh per mile",
    "Cents per mile": 4.3
  },
  {
    "use": "0.30 kWh per mile",
    "Cents per mile": 5.2
  },
  {
    "use": "0.35 kWh per mile",
    "Cents per mile": 6.1
  },
  {
    "use": "0.45 kWh per mile",
    "Cents per mile": 7.8
  }
];

export const GAS_MPG = [
  {
    "mpg": "20 mpg",
    "Cents per mile": 15.8
  },
  {
    "mpg": "28 mpg",
    "Cents per mile": 11.3
  },
  {
    "mpg": "40 mpg",
    "Cents per mile": 7.9
  },
  {
    "mpg": "55 mpg",
    "Cents per mile": 5.7
  }
];

export const QUARTERS = [
  {
    "report": "Jan 2025",
    "US$ per gallon": 3.06
  },
  {
    "report": "Apr 2025",
    "US$ per gallon": 3.23
  },
  {
    "report": "Jul 2025",
    "US$ per gallon": 3.19
  },
  {
    "report": "Oct 2025",
    "US$ per gallon": 3.14
  },
  {
    "report": "Jan 2026",
    "US$ per gallon": 2.89
  },
  {
    "report": "Apr 2026",
    "US$ per gallon": 4.09
  },
  {
    "report": "Jul 2026",
    "US$ per gallon": 3.84
  }
];

export const SOURCE_NOTE =
  "Sources: EIA residential electricity price, 2025; Alternative Fuels Data Center fuel price reports. Efficiency figures are assumptions.";
