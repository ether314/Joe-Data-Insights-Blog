/**
 * State prison population versus violent crime rates (2026).
 *
 * Core question: How did year-end state prison custody change versus FBI
 * violent-crime rates after 2010, and which states decoupled?
 *
 * Method: Join BJS National Prisoner Statistics (NPS) imprisonment rates
 * (sentenced prisoners >1 year per 100,000 residents) for year-end 2010 and
 * 2023 to FBI UCR/NIBRS state violent-crime rates (murder, rape, robbery,
 * aggravated assault) for calendar 2010 and 2023. Classify each state into a
 * path bucket using a ±5% band for "flat". Also publish the national dual
 * series 2010–2023 and a custody-to-violence ratio (imprisonment rate ÷
 * violent rate) as a desk intensity index — not a causal elasticity.
 *
 * Confidence: BJS NPS rates are disclosed. FBI 2010 UCR rates are disclosed.
 * The FBI estimates for agencies that did not report; coverage was uneven
 * during the 2021 switch to NIBRS.
 * Population denominators are Census resident estimates used by BJS/FBI.
 */

export type Confidence = "disclosed" | "estimated" | "modeled";
export type Region = "northeast" | "midwest" | "south" | "west";
export type PathBucket =
  | "both_down"
  | "prison_down_crime_up"
  | "prison_up_crime_down"
  | "both_up"
  | "prison_down_crime_flat"
  | "crime_down_prison_flat"
  | "prison_up_crime_flat"
  | "crime_up_prison_flat"
  | "both_flat";

export const SOURCE_NOTE =
  "Imprisonment rates: BJS Prisoners in 2010 (Appendix Table 9) and Prisoners in 2023 – Statistical Tables (Tables 5 and 7), sentenced prisoners under jurisdiction per 100,000 residents. Violent crime rates: FBI Crime in the United States 2011, Table 4 (revised 2010 state rates) and the FBI Crime Data Explorer estimated crime file for 1979–2024. The FBI widened its definition of rape in 2013: 2010 state rates and national rates for 2010–2015 use the old definition, later years the new one. National imprisonment path uses BJS NPS annual rates; national violent path uses FBI estimated crime rates. FBI estimates fill in for agencies that did not report; coverage was uneven during the switch to the NIBRS reporting system.";

export const SOURCES = [
  {
    label: "BJS — Prisoners in 2010 (NPS)",
    url: "https://bjs.ojp.gov/content/pub/pdf/p10.pdf",
  },
  {
    label: "BJS — Prisoners in 2023 Statistical Tables",
    url: "https://bjs.ojp.gov/library/publications/prisoners-2023-statistical-tables",
  },
  {
    label: "FBI — Crime in the United States 2011, Table 4",
    url: "https://ucr.fbi.gov/crime-in-the-u.s/2011/crime-in-the-u.s.-2011/tables/table-4",
  },
  {
    label: "FBI Crime Data Explorer — estimated crime",
    url: "https://cde.ucr.cjis.gov/",
  },
  {
    label: "U.S. Census Bureau — resident population estimates",
    url: "https://www.census.gov/programs-surveys/popest.html",
  },
] as const;

export const HEADLINE = {
  nationalPrison2010: 500,
  nationalPrison2023: 360,
  nationalPrisonDeltaPct: -28.0,
  nationalViolent2010: 404.5,
  nationalViolent2023: 379.5,
  nationalViolentDeltaPct: -6.2,
  medianStatePrisonDeltaPct: -24.9,
  medianStateViolentDeltaPct: 0.2,
  statesPrisonDownCrimeUp: 14,
  statesBothDown: 20,
  statesBothUp: 3,
  flatBandPct: 5,
  panelStates: 50,
  endYear: 2023,
  startYear: 2010,
} as const;

export const ANALYTICS = {
  smokeMarker: "Prisoners per 100k vs violent rate",
  headlineLabel: "States with prison↓ / violent↑",
  headlineValue: String(HEADLINE.statesPrisonDownCrimeUp),
} as const;

export const PATH_LABELS: Record<PathBucket, string> = {
  "both_down": "Both down",
  "prison_down_crime_up": "Prison down / crime up",
  "prison_up_crime_down": "Prison up / crime down",
  "both_up": "Both up",
  "prison_down_crime_flat": "Prison down / crime flat",
  "crime_down_prison_flat": "Crime down / prison flat",
  "prison_up_crime_flat": "Prison up / crime flat",
  "crime_up_prison_flat": "Crime up / prison flat",
  "both_flat": "Both flat"
} as Record<
  PathBucket,
  string
>;

export type StateRow = {
  state: string;
  abbr: string;
  region: Region;
  prison2010: number;
  prison2023: number;
  prisonDeltaPct: number;
  violent2010: number;
  violent2023: number;
  violentDeltaPct: number;
  /** Imprisonment rate ÷ violent rate (desk intensity index) */
  ratio2010: number;
  ratio2023: number;
  path: PathBucket;
  confidence: Confidence;
};

export const STATE_PANEL: StateRow[] = [
  {
    "state": "Alabama",
    "abbr": "AL",
    "region": "south",
    "prison2010": 648,
    "prison2023": 394,
    "prisonDeltaPct": -39.2,
    "violent2010": 383.7,
    "violent2023": 417.2,
    "violentDeltaPct": 8.7,
    "ratio2010": 1.69,
    "ratio2023": 0.94,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Alaska",
    "abbr": "AK",
    "region": "west",
    "prison2010": 340,
    "prison2023": 202,
    "prisonDeltaPct": -40.6,
    "violent2010": 635.3,
    "violent2023": 733.6,
    "violentDeltaPct": 15.5,
    "ratio2010": 0.54,
    "ratio2023": 0.28,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Arizona",
    "abbr": "AZ",
    "region": "west",
    "prison2010": 572,
    "prison2023": 448,
    "prisonDeltaPct": -21.7,
    "violent2010": 413.6,
    "violent2023": 433.8,
    "violentDeltaPct": 4.9,
    "ratio2010": 1.38,
    "ratio2023": 1.03,
    "path": "prison_down_crime_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Arkansas",
    "abbr": "AR",
    "region": "south",
    "prison2010": 552,
    "prison2023": 596,
    "prisonDeltaPct": 8,
    "violent2010": 503.5,
    "violent2023": 623.3,
    "violentDeltaPct": 23.8,
    "ratio2010": 1.1,
    "ratio2023": 0.96,
    "path": "both_up",
    "confidence": "disclosed"
  },
  {
    "state": "California",
    "abbr": "CA",
    "region": "west",
    "prison2010": 439,
    "prison2023": 246,
    "prisonDeltaPct": -44,
    "violent2010": 439.6,
    "violent2023": 506.9,
    "violentDeltaPct": 15.3,
    "ratio2010": 1,
    "ratio2023": 0.49,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Colorado",
    "abbr": "CO",
    "region": "west",
    "prison2010": 445,
    "prison2023": 290,
    "prisonDeltaPct": -34.8,
    "violent2010": 323.7,
    "violent2023": 485.2,
    "violentDeltaPct": 49.9,
    "ratio2010": 1.37,
    "ratio2023": 0.6,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Connecticut",
    "abbr": "CT",
    "region": "northeast",
    "prison2010": 376,
    "prison2023": 183,
    "prisonDeltaPct": -51.3,
    "violent2010": 282,
    "violent2023": 152.4,
    "violentDeltaPct": -46,
    "ratio2010": 1.33,
    "ratio2023": 1.2,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Delaware",
    "abbr": "DE",
    "region": "south",
    "prison2010": 443,
    "prison2023": 275,
    "prisonDeltaPct": -37.9,
    "violent2010": 623.3,
    "violent2023": 394,
    "violentDeltaPct": -36.8,
    "ratio2010": 0.71,
    "ratio2023": 0.7,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Florida",
    "abbr": "FL",
    "region": "south",
    "prison2010": 556,
    "prison2023": 382,
    "prisonDeltaPct": -31.3,
    "violent2010": 541.3,
    "violent2023": 292.7,
    "violentDeltaPct": -45.9,
    "ratio2010": 1.03,
    "ratio2023": 1.31,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Georgia",
    "abbr": "GA",
    "region": "south",
    "prison2010": 550,
    "prison2023": 449,
    "prisonDeltaPct": -18.4,
    "violent2010": 402.3,
    "violent2023": 367,
    "violentDeltaPct": -8.8,
    "ratio2010": 1.37,
    "ratio2023": 1.22,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Hawaii",
    "abbr": "HI",
    "region": "west",
    "prison2010": 302,
    "prison2023": 165,
    "prisonDeltaPct": -45.4,
    "violent2010": 264.3,
    "violent2023": 232.1,
    "violentDeltaPct": -12.2,
    "ratio2010": 1.14,
    "ratio2023": 0.71,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Idaho",
    "abbr": "ID",
    "region": "west",
    "prison2010": 474,
    "prison2023": 490,
    "prisonDeltaPct": 3.4,
    "violent2010": 220.5,
    "violent2023": 240.4,
    "violentDeltaPct": 9,
    "ratio2010": 2.15,
    "ratio2023": 2.04,
    "path": "crime_up_prison_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Illinois",
    "abbr": "IL",
    "region": "midwest",
    "prison2010": 373,
    "prison2023": 238,
    "prisonDeltaPct": -36.2,
    "violent2010": 444.9,
    "violent2023": 308.7,
    "violentDeltaPct": -30.6,
    "ratio2010": 0.84,
    "ratio2023": 0.77,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Indiana",
    "abbr": "IN",
    "region": "midwest",
    "prison2010": 434,
    "prison2023": 351,
    "prisonDeltaPct": -19.1,
    "violent2010": 323.3,
    "violent2023": 341.8,
    "violentDeltaPct": 5.7,
    "ratio2010": 1.34,
    "ratio2023": 1.03,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Iowa",
    "abbr": "IA",
    "region": "midwest",
    "prison2010": 309,
    "prison2023": 274,
    "prisonDeltaPct": -11.3,
    "violent2010": 268.5,
    "violent2023": 273.6,
    "violentDeltaPct": 1.9,
    "ratio2010": 1.15,
    "ratio2023": 1,
    "path": "prison_down_crime_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Kansas",
    "abbr": "KS",
    "region": "midwest",
    "prison2010": 317,
    "prison2023": 305,
    "prisonDeltaPct": -3.8,
    "violent2010": 370.8,
    "violent2023": 468.6,
    "violentDeltaPct": 26.4,
    "ratio2010": 0.85,
    "ratio2023": 0.65,
    "path": "crime_up_prison_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Kentucky",
    "abbr": "KY",
    "region": "south",
    "prison2010": 458,
    "prison2023": 423,
    "prisonDeltaPct": -7.6,
    "violent2010": 243.9,
    "violent2023": 229.2,
    "violentDeltaPct": -6,
    "ratio2010": 1.88,
    "ratio2023": 1.85,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Louisiana",
    "abbr": "LA",
    "region": "south",
    "prison2010": 867,
    "prison2023": 617,
    "prisonDeltaPct": -28.8,
    "violent2010": 555.3,
    "violent2023": 562.1,
    "violentDeltaPct": 1.2,
    "ratio2010": 1.56,
    "ratio2023": 1.1,
    "path": "prison_down_crime_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Maine",
    "abbr": "ME",
    "region": "northeast",
    "prison2010": 148,
    "prison2023": 119,
    "prisonDeltaPct": -19.6,
    "violent2010": 122.1,
    "violent2023": 103.8,
    "violentDeltaPct": -15,
    "ratio2010": 1.21,
    "ratio2023": 1.15,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Maryland",
    "abbr": "MD",
    "region": "south",
    "prison2010": 387,
    "prison2023": 261,
    "prisonDeltaPct": -32.6,
    "violent2010": 546.3,
    "violent2023": 440.3,
    "violentDeltaPct": -19.4,
    "ratio2010": 0.71,
    "ratio2023": 0.59,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Massachusetts",
    "abbr": "MA",
    "region": "northeast",
    "prison2010": 200,
    "prison2023": 96,
    "prisonDeltaPct": -52,
    "violent2010": 468.9,
    "violent2023": 320.9,
    "violentDeltaPct": -31.6,
    "ratio2010": 0.43,
    "ratio2023": 0.3,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Michigan",
    "abbr": "MI",
    "region": "midwest",
    "prison2010": 445,
    "prison2023": 328,
    "prisonDeltaPct": -26.3,
    "violent2010": 493,
    "violent2023": 460.8,
    "violentDeltaPct": -6.5,
    "ratio2010": 0.9,
    "ratio2023": 0.71,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Minnesota",
    "abbr": "MN",
    "region": "midwest",
    "prison2010": 185,
    "prison2023": 152,
    "prisonDeltaPct": -17.8,
    "violent2010": 235.7,
    "violent2023": 262.9,
    "violentDeltaPct": 11.5,
    "ratio2010": 0.78,
    "ratio2023": 0.58,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Mississippi",
    "abbr": "MS",
    "region": "south",
    "prison2010": 686,
    "prison2023": 652,
    "prisonDeltaPct": -5,
    "violent2010": 269.3,
    "violent2023": 201.9,
    "violentDeltaPct": -25,
    "ratio2010": 2.55,
    "ratio2023": 3.23,
    "path": "crime_down_prison_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Missouri",
    "abbr": "MO",
    "region": "midwest",
    "prison2010": 508,
    "prison2023": 385,
    "prisonDeltaPct": -24.2,
    "violent2010": 457.7,
    "violent2023": 471,
    "violentDeltaPct": 2.9,
    "ratio2010": 1.11,
    "ratio2023": 0.82,
    "path": "prison_down_crime_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Montana",
    "abbr": "MT",
    "region": "west",
    "prison2010": 378,
    "prison2023": 438,
    "prisonDeltaPct": 15.9,
    "violent2010": 275.8,
    "violent2023": 448.7,
    "violentDeltaPct": 62.7,
    "ratio2010": 1.37,
    "ratio2023": 0.98,
    "path": "both_up",
    "confidence": "disclosed"
  },
  {
    "state": "Nebraska",
    "abbr": "NE",
    "region": "midwest",
    "prison2010": 247,
    "prison2023": 295,
    "prisonDeltaPct": 19.4,
    "violent2010": 278.3,
    "violent2023": 232.7,
    "violentDeltaPct": -16.4,
    "ratio2010": 0.89,
    "ratio2023": 1.27,
    "path": "prison_up_crime_down",
    "confidence": "disclosed"
  },
  {
    "state": "Nevada",
    "abbr": "NV",
    "region": "west",
    "prison2010": 472,
    "prison2023": 327,
    "prisonDeltaPct": -30.7,
    "violent2010": 663,
    "violent2023": 433.7,
    "violentDeltaPct": -34.6,
    "ratio2010": 0.71,
    "ratio2023": 0.75,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "New Hampshire",
    "abbr": "NH",
    "region": "northeast",
    "prison2010": 209,
    "prison2023": 151,
    "prisonDeltaPct": -27.8,
    "violent2010": 167.4,
    "violent2023": 115,
    "violentDeltaPct": -31.3,
    "ratio2010": 1.25,
    "ratio2023": 1.31,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "New Jersey",
    "abbr": "NJ",
    "region": "northeast",
    "prison2010": 286,
    "prison2023": 125,
    "prisonDeltaPct": -56.3,
    "violent2010": 307.5,
    "violent2023": 225.3,
    "violentDeltaPct": -26.7,
    "ratio2010": 0.93,
    "ratio2023": 0.55,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "New Mexico",
    "abbr": "NM",
    "region": "west",
    "prison2010": 323,
    "prison2023": 259,
    "prisonDeltaPct": -19.8,
    "violent2010": 588,
    "violent2023": 746.9,
    "violentDeltaPct": 27,
    "ratio2010": 0.55,
    "ratio2023": 0.35,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "New York",
    "abbr": "NY",
    "region": "northeast",
    "prison2010": 288,
    "prison2023": 167,
    "prisonDeltaPct": -42,
    "violent2010": 394.4,
    "violent2023": 391.1,
    "violentDeltaPct": -0.8,
    "ratio2010": 0.73,
    "ratio2023": 0.43,
    "path": "prison_down_crime_flat",
    "confidence": "disclosed"
  },
  {
    "state": "North Carolina",
    "abbr": "NC",
    "region": "south",
    "prison2010": 373,
    "prison2023": 275,
    "prisonDeltaPct": -26.3,
    "violent2010": 362.7,
    "violent2023": 393.5,
    "violentDeltaPct": 8.5,
    "ratio2010": 1.03,
    "ratio2023": 0.7,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "North Dakota",
    "abbr": "ND",
    "region": "midwest",
    "prison2010": 226,
    "prison2023": 240,
    "prisonDeltaPct": 6.2,
    "violent2010": 229.5,
    "violent2023": 279.8,
    "violentDeltaPct": 21.9,
    "ratio2010": 0.98,
    "ratio2023": 0.86,
    "path": "both_up",
    "confidence": "disclosed"
  },
  {
    "state": "Ohio",
    "abbr": "OH",
    "region": "midwest",
    "prison2010": 448,
    "prison2023": 394,
    "prisonDeltaPct": -12.1,
    "violent2010": 314.7,
    "violent2023": 301.3,
    "violentDeltaPct": -4.3,
    "ratio2010": 1.42,
    "ratio2023": 1.31,
    "path": "prison_down_crime_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Oklahoma",
    "abbr": "OK",
    "region": "south",
    "prison2010": 654,
    "prison2023": 545,
    "prisonDeltaPct": -16.7,
    "violent2010": 481.4,
    "violent2023": 418.2,
    "violentDeltaPct": -13.1,
    "ratio2010": 1.36,
    "ratio2023": 1.3,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Oregon",
    "abbr": "OR",
    "region": "west",
    "prison2010": 361,
    "prison2023": 291,
    "prisonDeltaPct": -19.4,
    "violent2010": 251.4,
    "violent2023": 332,
    "violentDeltaPct": 32.1,
    "ratio2010": 1.44,
    "ratio2023": 0.88,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Pennsylvania",
    "abbr": "PA",
    "region": "northeast",
    "prison2010": 403,
    "prison2023": 300,
    "prisonDeltaPct": -25.6,
    "violent2010": 366.5,
    "violent2023": 267.9,
    "violentDeltaPct": -26.9,
    "ratio2010": 1.1,
    "ratio2023": 1.12,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Rhode Island",
    "abbr": "RI",
    "region": "northeast",
    "prison2010": 197,
    "prison2023": 122,
    "prisonDeltaPct": -38.1,
    "violent2010": 257.4,
    "violent2023": 167.5,
    "violentDeltaPct": -34.9,
    "ratio2010": 0.77,
    "ratio2023": 0.73,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "South Carolina",
    "abbr": "SC",
    "region": "south",
    "prison2010": 495,
    "prison2023": 299,
    "prisonDeltaPct": -39.6,
    "violent2010": 602.2,
    "violent2023": 477.1,
    "violentDeltaPct": -20.8,
    "ratio2010": 0.82,
    "ratio2023": 0.63,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "South Dakota",
    "abbr": "SD",
    "region": "midwest",
    "prison2010": 416,
    "prison2023": 405,
    "prisonDeltaPct": -2.6,
    "violent2010": 268.9,
    "violent2023": 352.2,
    "violentDeltaPct": 31,
    "ratio2010": 1.55,
    "ratio2023": 1.15,
    "path": "crime_up_prison_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Tennessee",
    "abbr": "TN",
    "region": "south",
    "prison2010": 432,
    "prison2023": 341,
    "prisonDeltaPct": -21.1,
    "violent2010": 612,
    "violent2023": 636.5,
    "violentDeltaPct": 4,
    "ratio2010": 0.71,
    "ratio2023": 0.54,
    "path": "prison_down_crime_flat",
    "confidence": "disclosed"
  },
  {
    "state": "Texas",
    "abbr": "TX",
    "region": "south",
    "prison2010": 648,
    "prison2023": 477,
    "prisonDeltaPct": -26.4,
    "violent2010": 448.4,
    "violent2023": 407.3,
    "violentDeltaPct": -9.2,
    "ratio2010": 1.45,
    "ratio2023": 1.17,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Utah",
    "abbr": "UT",
    "region": "west",
    "prison2010": 238,
    "prison2023": 186,
    "prisonDeltaPct": -21.8,
    "violent2010": 213.5,
    "violent2023": 231.4,
    "violentDeltaPct": 8.4,
    "ratio2010": 1.11,
    "ratio2023": 0.8,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Vermont",
    "abbr": "VT",
    "region": "northeast",
    "prison2010": 265,
    "prison2023": 124,
    "prisonDeltaPct": -53.2,
    "violent2010": 131,
    "violent2023": 216,
    "violentDeltaPct": 64.9,
    "ratio2010": 2.02,
    "ratio2023": 0.57,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Virginia",
    "abbr": "VA",
    "region": "south",
    "prison2010": 468,
    "prison2023": 314,
    "prisonDeltaPct": -32.9,
    "violent2010": 214.2,
    "violent2023": 241.6,
    "violentDeltaPct": 12.8,
    "ratio2010": 2.18,
    "ratio2023": 1.3,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Washington",
    "abbr": "WA",
    "region": "west",
    "prison2010": 269,
    "prison2023": 181,
    "prisonDeltaPct": -32.7,
    "violent2010": 313.5,
    "violent2023": 359.3,
    "violentDeltaPct": 14.6,
    "ratio2010": 0.86,
    "ratio2023": 0.5,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "West Virginia",
    "abbr": "WV",
    "region": "south",
    "prison2010": 363,
    "prison2023": 328,
    "prisonDeltaPct": -9.6,
    "violent2010": 301.2,
    "violent2023": 268.9,
    "violentDeltaPct": -10.7,
    "ratio2010": 1.21,
    "ratio2023": 1.22,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Wisconsin",
    "abbr": "WI",
    "region": "midwest",
    "prison2010": 366,
    "prison2023": 346,
    "prisonDeltaPct": -5.5,
    "violent2010": 248.9,
    "violent2023": 298,
    "violentDeltaPct": 19.7,
    "ratio2010": 1.47,
    "ratio2023": 1.16,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Wyoming",
    "abbr": "WY",
    "region": "west",
    "prison2010": 385,
    "prison2023": 378,
    "prisonDeltaPct": -1.8,
    "violent2010": 197.9,
    "violent2023": 193.7,
    "violentDeltaPct": -2.1,
    "ratio2010": 1.95,
    "ratio2023": 1.95,
    "path": "both_flat",
    "confidence": "disclosed"
  }
];

export type NationalYear = {
  year: number;
  prisonRate: number;
  violentRate: number;
  note: string | null;
};

export const NATIONAL_SERIES: NationalYear[] = [
  {
    "year": 2010,
    "prisonRate": 500,
    "violentRate": 404.5,
    "note": "BJS NPS / FBI UCR"
  },
  {
    "year": 2011,
    "prisonRate": 492,
    "violentRate": 387.1,
    "note": null
  },
  {
    "year": 2012,
    "prisonRate": 480,
    "violentRate": 387.8,
    "note": null
  },
  {
    "year": 2013,
    "prisonRate": 479,
    "violentRate": 369.1,
    "note": null
  },
  {
    "year": 2014,
    "prisonRate": 472,
    "violentRate": 361.6,
    "note": null
  },
  {
    "year": 2015,
    "prisonRate": 459,
    "violentRate": 373.7,
    "note": null
  },
  {
    "year": 2016,
    "prisonRate": 450,
    "violentRate": 397.5,
    "note": null
  },
  {
    "year": 2017,
    "prisonRate": 442,
    "violentRate": 394.9,
    "note": null
  },
  {
    "year": 2018,
    "prisonRate": 431,
    "violentRate": 383.4,
    "note": null
  },
  {
    "year": 2019,
    "prisonRate": 419,
    "violentRate": 380.8,
    "note": null
  },
  {
    "year": 2020,
    "prisonRate": 357,
    "violentRate": 398.5,
    "note": "COVID custody drop"
  },
  {
    "year": 2021,
    "prisonRate": 350,
    "violentRate": 387,
    "note": null
  },
  {
    "year": 2022,
    "prisonRate": 355,
    "violentRate": 388.7,
    "note": null
  },
  {
    "year": 2023,
    "prisonRate": 360,
    "violentRate": 379.5,
    "note": "BJS Prisoners in 2023"
  }
];

export type PathCount = { path: PathBucket; label: string; count: number };
export const PATH_COUNTS: PathCount[] = [
  {
    "path": "prison_down_crime_up",
    "label": "Prison down / crime up",
    "count": 14
  },
  {
    "path": "prison_down_crime_flat",
    "label": "Prison down / crime flat",
    "count": 7
  },
  {
    "path": "crime_up_prison_flat",
    "label": "Crime up / prison flat",
    "count": 3
  },
  {
    "path": "both_down",
    "label": "Both down",
    "count": 20
  },
  {
    "path": "crime_down_prison_flat",
    "label": "Crime down / prison flat",
    "count": 1
  },
  {
    "path": "both_up",
    "label": "Both up",
    "count": 3
  },
  {
    "path": "both_flat",
    "label": "Both flat",
    "count": 1
  },
  {
    "path": "prison_up_crime_down",
    "label": "Prison up / crime down",
    "count": 1
  }
];

export type RegionAgg = {
  region: Region;
  states: number;
  meanPrisonDeltaPct: number;
  meanViolentDeltaPct: number;
  prisonDownCrimeUp: number;
};

export const REGION_AGGS: RegionAgg[] = [
  {
    "region": "south",
    "states": 16,
    "meanPrisonDeltaPct": -22.8,
    "meanViolentDeltaPct": -8.5,
    "prisonDownCrimeUp": 3
  },
  {
    "region": "west",
    "states": 13,
    "meanPrisonDeltaPct": -22.6,
    "meanViolentDeltaPct": 14.7,
    "prisonDownCrimeUp": 7
  },
  {
    "region": "northeast",
    "states": 9,
    "meanPrisonDeltaPct": -40.7,
    "meanViolentDeltaPct": -16.5,
    "prisonDownCrimeUp": 1
  },
  {
    "region": "midwest",
    "states": 12,
    "meanPrisonDeltaPct": -11.1,
    "meanViolentDeltaPct": 5.3,
    "prisonDownCrimeUp": 3
  }
];

export const TOP_DECOUPLE = [
  {
    "state": "Vermont",
    "abbr": "VT",
    "region": "northeast",
    "prison2010": 265,
    "prison2023": 124,
    "prisonDeltaPct": -53.2,
    "violent2010": 131,
    "violent2023": 216,
    "violentDeltaPct": 64.9,
    "ratio2010": 2.02,
    "ratio2023": 0.57,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Colorado",
    "abbr": "CO",
    "region": "west",
    "prison2010": 445,
    "prison2023": 290,
    "prisonDeltaPct": -34.8,
    "violent2010": 323.7,
    "violent2023": 485.2,
    "violentDeltaPct": 49.9,
    "ratio2010": 1.37,
    "ratio2023": 0.6,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Oregon",
    "abbr": "OR",
    "region": "west",
    "prison2010": 361,
    "prison2023": 291,
    "prisonDeltaPct": -19.4,
    "violent2010": 251.4,
    "violent2023": 332,
    "violentDeltaPct": 32.1,
    "ratio2010": 1.44,
    "ratio2023": 0.88,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "New Mexico",
    "abbr": "NM",
    "region": "west",
    "prison2010": 323,
    "prison2023": 259,
    "prisonDeltaPct": -19.8,
    "violent2010": 588,
    "violent2023": 746.9,
    "violentDeltaPct": 27,
    "ratio2010": 0.55,
    "ratio2023": 0.35,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Wisconsin",
    "abbr": "WI",
    "region": "midwest",
    "prison2010": 366,
    "prison2023": 346,
    "prisonDeltaPct": -5.5,
    "violent2010": 248.9,
    "violent2023": 298,
    "violentDeltaPct": 19.7,
    "ratio2010": 1.47,
    "ratio2023": 1.16,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Alaska",
    "abbr": "AK",
    "region": "west",
    "prison2010": 340,
    "prison2023": 202,
    "prisonDeltaPct": -40.6,
    "violent2010": 635.3,
    "violent2023": 733.6,
    "violentDeltaPct": 15.5,
    "ratio2010": 0.54,
    "ratio2023": 0.28,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "California",
    "abbr": "CA",
    "region": "west",
    "prison2010": 439,
    "prison2023": 246,
    "prisonDeltaPct": -44,
    "violent2010": 439.6,
    "violent2023": 506.9,
    "violentDeltaPct": 15.3,
    "ratio2010": 1,
    "ratio2023": 0.49,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Washington",
    "abbr": "WA",
    "region": "west",
    "prison2010": 269,
    "prison2023": 181,
    "prisonDeltaPct": -32.7,
    "violent2010": 313.5,
    "violent2023": 359.3,
    "violentDeltaPct": 14.6,
    "ratio2010": 0.86,
    "ratio2023": 0.5,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Virginia",
    "abbr": "VA",
    "region": "south",
    "prison2010": 468,
    "prison2023": 314,
    "prisonDeltaPct": -32.9,
    "violent2010": 214.2,
    "violent2023": 241.6,
    "violentDeltaPct": 12.8,
    "ratio2010": 2.18,
    "ratio2023": 1.3,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Minnesota",
    "abbr": "MN",
    "region": "midwest",
    "prison2010": 185,
    "prison2023": 152,
    "prisonDeltaPct": -17.8,
    "violent2010": 235.7,
    "violent2023": 262.9,
    "violentDeltaPct": 11.5,
    "ratio2010": 0.78,
    "ratio2023": 0.58,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "Alabama",
    "abbr": "AL",
    "region": "south",
    "prison2010": 648,
    "prison2023": 394,
    "prisonDeltaPct": -39.2,
    "violent2010": 383.7,
    "violent2023": 417.2,
    "violentDeltaPct": 8.7,
    "ratio2010": 1.69,
    "ratio2023": 0.94,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  },
  {
    "state": "North Carolina",
    "abbr": "NC",
    "region": "south",
    "prison2010": 373,
    "prison2023": 275,
    "prisonDeltaPct": -26.3,
    "violent2010": 362.7,
    "violent2023": 393.5,
    "violentDeltaPct": 8.5,
    "ratio2010": 1.03,
    "ratio2023": 0.7,
    "path": "prison_down_crime_up",
    "confidence": "disclosed"
  }
];
export const TOP_ALIGNED_DOWN = [
  {
    "state": "New Jersey",
    "abbr": "NJ",
    "region": "northeast",
    "prison2010": 286,
    "prison2023": 125,
    "prisonDeltaPct": -56.3,
    "violent2010": 307.5,
    "violent2023": 225.3,
    "violentDeltaPct": -26.7,
    "ratio2010": 0.93,
    "ratio2023": 0.55,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Massachusetts",
    "abbr": "MA",
    "region": "northeast",
    "prison2010": 200,
    "prison2023": 96,
    "prisonDeltaPct": -52,
    "violent2010": 468.9,
    "violent2023": 320.9,
    "violentDeltaPct": -31.6,
    "ratio2010": 0.43,
    "ratio2023": 0.3,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Connecticut",
    "abbr": "CT",
    "region": "northeast",
    "prison2010": 376,
    "prison2023": 183,
    "prisonDeltaPct": -51.3,
    "violent2010": 282,
    "violent2023": 152.4,
    "violentDeltaPct": -46,
    "ratio2010": 1.33,
    "ratio2023": 1.2,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Hawaii",
    "abbr": "HI",
    "region": "west",
    "prison2010": 302,
    "prison2023": 165,
    "prisonDeltaPct": -45.4,
    "violent2010": 264.3,
    "violent2023": 232.1,
    "violentDeltaPct": -12.2,
    "ratio2010": 1.14,
    "ratio2023": 0.71,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "South Carolina",
    "abbr": "SC",
    "region": "south",
    "prison2010": 495,
    "prison2023": 299,
    "prisonDeltaPct": -39.6,
    "violent2010": 602.2,
    "violent2023": 477.1,
    "violentDeltaPct": -20.8,
    "ratio2010": 0.82,
    "ratio2023": 0.63,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Rhode Island",
    "abbr": "RI",
    "region": "northeast",
    "prison2010": 197,
    "prison2023": 122,
    "prisonDeltaPct": -38.1,
    "violent2010": 257.4,
    "violent2023": 167.5,
    "violentDeltaPct": -34.9,
    "ratio2010": 0.77,
    "ratio2023": 0.73,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Delaware",
    "abbr": "DE",
    "region": "south",
    "prison2010": 443,
    "prison2023": 275,
    "prisonDeltaPct": -37.9,
    "violent2010": 623.3,
    "violent2023": 394,
    "violentDeltaPct": -36.8,
    "ratio2010": 0.71,
    "ratio2023": 0.7,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Illinois",
    "abbr": "IL",
    "region": "midwest",
    "prison2010": 373,
    "prison2023": 238,
    "prisonDeltaPct": -36.2,
    "violent2010": 444.9,
    "violent2023": 308.7,
    "violentDeltaPct": -30.6,
    "ratio2010": 0.84,
    "ratio2023": 0.77,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Maryland",
    "abbr": "MD",
    "region": "south",
    "prison2010": 387,
    "prison2023": 261,
    "prisonDeltaPct": -32.6,
    "violent2010": 546.3,
    "violent2023": 440.3,
    "violentDeltaPct": -19.4,
    "ratio2010": 0.71,
    "ratio2023": 0.59,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Florida",
    "abbr": "FL",
    "region": "south",
    "prison2010": 556,
    "prison2023": 382,
    "prisonDeltaPct": -31.3,
    "violent2010": 541.3,
    "violent2023": 292.7,
    "violentDeltaPct": -45.9,
    "ratio2010": 1.03,
    "ratio2023": 1.31,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "Nevada",
    "abbr": "NV",
    "region": "west",
    "prison2010": 472,
    "prison2023": 327,
    "prisonDeltaPct": -30.7,
    "violent2010": 663,
    "violent2023": 433.7,
    "violentDeltaPct": -34.6,
    "ratio2010": 0.71,
    "ratio2023": 0.75,
    "path": "both_down",
    "confidence": "disclosed"
  },
  {
    "state": "New Hampshire",
    "abbr": "NH",
    "region": "northeast",
    "prison2010": 209,
    "prison2023": 151,
    "prisonDeltaPct": -27.8,
    "violent2010": 167.4,
    "violent2023": 115,
    "violentDeltaPct": -31.3,
    "ratio2010": 1.25,
    "ratio2023": 1.31,
    "path": "both_down",
    "confidence": "disclosed"
  }
];

export type RegionFilter = "all" | Region;
export type PathFilter = "all" | PathBucket;

export function filterStates(
  region: RegionFilter,
  path: PathFilter = "all",
): StateRow[] {
  return STATE_PANEL.filter((r) => {
    if (region !== "all" && r.region !== region) return false;
    if (path !== "all" && r.path !== path) return false;
    return true;
  });
}

export const REGION_OPTIONS: { id: RegionFilter; label: string }[] = [
  { id: "all", label: "All regions" },
  { id: "northeast", label: "Northeast" },
  { id: "midwest", label: "Midwest" },
  { id: "south", label: "South" },
  { id: "west", label: "West" },
];

export const PATH_OPTIONS: { id: PathFilter; label: string }[] = [
  { id: "all", label: "All paths" },
  { id: "prison_down_crime_up", label: "Prison↓ / crime↑" },
  { id: "both_down", label: "Both down" },
  { id: "both_up", label: "Both up" },
  { id: "prison_up_crime_down", label: "Prison↑ / crime↓" },
];
