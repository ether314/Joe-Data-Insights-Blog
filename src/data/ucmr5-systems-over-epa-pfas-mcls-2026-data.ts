/**
 * PFAS monitoring. Built December 23, 2026 from EPA UCMR 5.
 */

export const SIZES = [
  {
    "size": "Large (over 10,000 people)",
    "systems": 4277,
    "over": 662,
    "share": 15.5
  },
  {
    "size": "Medium (3,300 to 10,000)",
    "systems": 5077,
    "over": 419,
    "share": 8.3
  },
  {
    "size": "Small (under 3,300)",
    "systems": 775,
    "over": 55,
    "share": 7.1
  }
];

export const CHEMICALS = [
  {
    "chemical": "PFOS",
    "Large": 12.2,
    "Medium": 6.0,
    "Small": 5.8
  },
  {
    "chemical": "PFOA",
    "Large": 11.0,
    "Medium": 5.4,
    "Small": 4.4
  },
  {
    "chemical": "Hazard Index",
    "Large": 1.1,
    "Medium": 0.6,
    "Small": 0.5
  },
  {
    "chemical": "PFHxS",
    "Large": 0.9,
    "Medium": 0.4,
    "Small": 0.5
  },
  {
    "chemical": "PFNA",
    "Large": 0.1,
    "Medium": 0.1,
    "Small": 0.0
  },
  {
    "chemical": "HFPO-DA (GenX)",
    "Large": 0.1,
    "Medium": 0.1,
    "Small": 0.0
  }
];

export const STATES = [
  {
    "state": "New Jersey",
    "share": 65.7,
    "systems": 265
  },
  {
    "state": "Connecticut",
    "share": 63.5,
    "systems": 63
  },
  {
    "state": "South Carolina",
    "share": 55.2,
    "systems": 165
  },
  {
    "state": "Massachusetts",
    "share": 54.8,
    "systems": 263
  },
  {
    "state": "Texas",
    "share": 53.9,
    "systems": 1154
  },
  {
    "state": "Rhode Island",
    "share": 51.7,
    "systems": 29
  },
  {
    "state": "North Carolina",
    "share": 50.2,
    "systems": 291
  },
  {
    "state": "Florida",
    "share": 47.7,
    "systems": 409
  },
  {
    "state": "Delaware",
    "share": 47.2,
    "systems": 36
  },
  {
    "state": "Pennsylvania",
    "share": 45.1,
    "systems": 390
  },
  {
    "state": "Minnesota",
    "share": 44.9,
    "systems": 196
  },
  {
    "state": "Oklahoma",
    "share": 41.0,
    "systems": 166
  },
  {
    "state": "Ohio",
    "share": 40.9,
    "systems": 347
  },
  {
    "state": "Alabama",
    "share": 38.1,
    "systems": 307
  },
  {
    "state": "Kentucky",
    "share": 37.7,
    "systems": 231
  },
  {
    "state": "Arizona",
    "share": 37.5,
    "systems": 152
  },
  {
    "state": "Maryland",
    "share": 36.1,
    "systems": 83
  },
  {
    "state": "New Hampshire",
    "share": 35.3,
    "systems": 51
  },
  {
    "state": "Kansas",
    "share": 34.0,
    "systems": 103
  },
  {
    "state": "California",
    "share": 33.8,
    "systems": 707
  },
  {
    "state": "West Virginia",
    "share": 33.0,
    "systems": 103
  },
  {
    "state": "Georgia",
    "share": 31.6,
    "systems": 256
  },
  {
    "state": "Virginia",
    "share": 31.6,
    "systems": 171
  },
  {
    "state": "Missouri",
    "share": 31.5,
    "systems": 232
  },
  {
    "state": "Tennessee",
    "share": 31.4,
    "systems": 277
  },
  {
    "state": "Alaska",
    "share": 30.0,
    "systems": 30
  },
  {
    "state": "New York",
    "share": 29.9,
    "systems": 334
  },
  {
    "state": "Washington",
    "share": 27.4,
    "systems": 248
  },
  {
    "state": "Illinois",
    "share": 26.3,
    "systems": 487
  },
  {
    "state": "Wisconsin",
    "share": 25.7,
    "systems": 202
  },
  {
    "state": "Maine",
    "share": 24.4,
    "systems": 41
  },
  {
    "state": "Indiana",
    "share": 23.9,
    "systems": 230
  },
  {
    "state": "Colorado",
    "share": 23.6,
    "systems": 165
  },
  {
    "state": "Iowa",
    "share": 21.1,
    "systems": 152
  },
  {
    "state": "North Dakota",
    "share": 18.4,
    "systems": 38
  },
  {
    "state": "Louisiana",
    "share": 17.9,
    "systems": 268
  },
  {
    "state": "Nevada",
    "share": 16.9,
    "systems": 59
  },
  {
    "state": "New Mexico",
    "share": 15.1,
    "systems": 73
  },
  {
    "state": "Idaho",
    "share": 14.8,
    "systems": 61
  },
  {
    "state": "South Dakota",
    "share": 14.3,
    "systems": 49
  },
  {
    "state": "Oregon",
    "share": 14.2,
    "systems": 127
  },
  {
    "state": "Michigan",
    "share": 13.8,
    "systems": 319
  },
  {
    "state": "Nebraska",
    "share": 13.2,
    "systems": 53
  },
  {
    "state": "Utah",
    "share": 12.4,
    "systems": 129
  },
  {
    "state": "Montana",
    "share": 11.1,
    "systems": 45
  },
  {
    "state": "Wyoming",
    "share": 9.1,
    "systems": 33
  },
  {
    "state": "Vermont",
    "share": 7.9,
    "systems": 38
  },
  {
    "state": "Arkansas",
    "share": 5.8,
    "systems": 172
  },
  {
    "state": "Hawaii",
    "share": 4.4,
    "systems": 45
  },
  {
    "state": "Mississippi",
    "share": 3.8,
    "systems": 239
  }
];

export const SOURCE_NOTE =
  "Sources: EPA UCMR 5 data summary (July 2026) and occurrence data. Detection shares are counted from the raw results, excluding lithium.";
