/**
 * Platform work. Built December 23, 2026.
 * ACTIVE, RELIANCE: JPMorgan Chase Institute, bank records 2012 to 2015 (reliance
 * is for participants active in September 2015). SURVEY: Federal Reserve SHED 2024.
 */

export const ACTIVE = [
  {
    "measure": "Months with any platform pay",
    "Labor platforms": 56,
    "Capital platforms": 32
  },
  {
    "measure": "Share of income in those months",
    "Labor platforms": 33,
    "Capital platforms": 20
  }
];

export const RELIANCE = [
  {
    "band": "Under 25% of income",
    "Labor platforms": 54,
    "Capital platforms": 75
  },
  {
    "band": "25% to 50%",
    "Labor platforms": 13,
    "Capital platforms": 6
  },
  {
    "band": "50% to 75%",
    "Labor platforms": 8,
    "Capital platforms": 2
  },
  {
    "band": "Over 75%",
    "Labor platforms": 25,
    "Capital platforms": 17
  }
];

export const SURVEY = [
  {
    "statement": "I am my own boss",
    "App task workers": 61,
    "All gig workers": 61
  },
  {
    "statement": "Flexible hours",
    "App task workers": 78,
    "All gig workers": 55
  },
  {
    "statement": "Wish pay were steadier",
    "App task workers": 61,
    "All gig workers": 49
  },
  {
    "statement": "Work-life balance",
    "App task workers": 52,
    "All gig workers": 35
  },
  {
    "statement": "Need it to make ends meet",
    "App task workers": 41,
    "All gig workers": 31
  },
  {
    "statement": "Wish I got benefits",
    "App task workers": 42,
    "All gig workers": 28
  }
];

export const SOURCE_NOTE =
  "Sources: JPMorgan Chase Institute, Paychecks, Paydays, and the Online Platform Economy (2016; data from 2012 to 2015); Federal Reserve, Economic Well-Being of U.S. Households in 2024.";
