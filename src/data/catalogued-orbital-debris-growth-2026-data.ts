/**
 * Orbital objects. Built December 23, 2026 from the CelesTrak satellite catalog.
 */

export const TYPES = [
  {
    "type": "Working satellites",
    "objects": 17641
  },
  {
    "type": "Debris",
    "objects": 12525
  },
  {
    "type": "Dead satellites",
    "objects": 2960
  },
  {
    "type": "Rocket bodies",
    "objects": 2310
  },
  {
    "type": "Unidentified",
    "objects": 8
  }
];

export const REGIMES = [
  {
    "orbit": "Low Earth orbit",
    "objects": 29254
  },
  {
    "orbit": "Elliptical and other",
    "objects": 3795
  },
  {
    "orbit": "Medium orbit",
    "objects": 1170
  },
  {
    "orbit": "Geostationary",
    "objects": 892
  }
];

export const BANDS = [
  {
    "altitude": "300",
    "Working satellites": 1786,
    "Everything else": 53
  },
  {
    "altitude": "400",
    "Working satellites": 10468,
    "Everything else": 222
  },
  {
    "altitude": "500",
    "Working satellites": 1607,
    "Everything else": 525
  },
  {
    "altitude": "600",
    "Working satellites": 806,
    "Everything else": 1281
  },
  {
    "altitude": "700",
    "Working satellites": 194,
    "Everything else": 2554
  },
  {
    "altitude": "800",
    "Working satellites": 137,
    "Everything else": 2771
  },
  {
    "altitude": "900",
    "Working satellites": 198,
    "Everything else": 1743
  },
  {
    "altitude": "1000",
    "Working satellites": 306,
    "Everything else": 768
  },
  {
    "altitude": "1100",
    "Working satellites": 600,
    "Everything else": 459
  },
  {
    "altitude": "1200",
    "Working satellites": 338,
    "Everything else": 437
  },
  {
    "altitude": "1300",
    "Working satellites": 4,
    "Everything else": 285
  },
  {
    "altitude": "1400",
    "Working satellites": 89,
    "Everything else": 820
  },
  {
    "altitude": "1500",
    "Working satellites": 5,
    "Everything else": 419
  }
];

export const SOURCE_NOTE =
  "Source: CelesTrak satellite catalog, downloaded December 23, 2026. Objects in Earth orbit with no decay date.";
