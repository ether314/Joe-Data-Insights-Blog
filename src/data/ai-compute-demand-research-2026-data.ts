/**
 * Ownership of AI chips, from Epoch AI "Data on AI chip owners" (CC BY 4.0),
 * cumulative_by_designer.csv retrieved December 23, 2026. Values are Epoch's
 * median estimates in H100-equivalents (millions); shares are of the tracked total.
 * 2025 Q4 is the latest quarter in which every chip maker is covered.
 */

export const OWNERS = [
  {
    "owner": "Google",
    "millions": 5.05,
    "share": 24.1
  },
  {
    "owner": "Microsoft",
    "millions": 3.42,
    "share": 16.3
  },
  {
    "owner": "Everyone else",
    "millions": 3.36,
    "share": 16.1
  },
  {
    "owner": "Amazon",
    "millions": 2.45,
    "share": 11.7
  },
  {
    "owner": "Meta",
    "millions": 2.3,
    "share": 11.0
  },
  {
    "owner": "China",
    "millions": 1.16,
    "share": 5.5
  },
  {
    "owner": "Oracle",
    "millions": 1.14,
    "share": 5.5
  },
  {
    "owner": "CoreWeave",
    "millions": 0.83,
    "share": 4.0
  },
  {
    "owner": "China (smuggled)",
    "millions": 0.66,
    "share": 3.2
  },
  {
    "owner": "xAI",
    "millions": 0.55,
    "share": 2.6
  }
];

export const HISTORY = [
  {
    "quarter": "2024 Q1",
    "totalMillions": 2.42,
    "Google": 20.6,
    "Microsoft": 18.7,
    "Amazon": 8.3,
    "Meta": 10.4,
    "Oracle": 3.8,
    "All other owners": 38.2
  },
  {
    "quarter": "2024 Q2",
    "totalMillions": 3.48,
    "Google": 20.3,
    "Microsoft": 18.5,
    "Amazon": 8.9,
    "Meta": 10.9,
    "Oracle": 4.2,
    "All other owners": 37.2
  },
  {
    "quarter": "2024 Q3",
    "totalMillions": 4.93,
    "Google": 19.7,
    "Microsoft": 17.7,
    "Amazon": 9.4,
    "Meta": 10.8,
    "Oracle": 4.2,
    "All other owners": 38.2
  },
  {
    "quarter": "2024 Q4",
    "totalMillions": 6.79,
    "Google": 20.4,
    "Microsoft": 18.2,
    "Amazon": 11.3,
    "Meta": 11.4,
    "Oracle": 4.6,
    "All other owners": 34.1
  },
  {
    "quarter": "2025 Q1",
    "totalMillions": 9.42,
    "Google": 21.4,
    "Microsoft": 18.0,
    "Amazon": 11.9,
    "Meta": 11.7,
    "Oracle": 5.1,
    "All other owners": 31.9
  },
  {
    "quarter": "2025 Q2",
    "totalMillions": 12.36,
    "Google": 22.9,
    "Microsoft": 17.6,
    "Amazon": 12.3,
    "Meta": 11.5,
    "Oracle": 5.4,
    "All other owners": 30.3
  },
  {
    "quarter": "2025 Q3",
    "totalMillions": 16.44,
    "Google": 23.4,
    "Microsoft": 16.8,
    "Amazon": 11.9,
    "Meta": 11.1,
    "Oracle": 5.4,
    "All other owners": 31.4
  },
  {
    "quarter": "2025 Q4",
    "totalMillions": 20.93,
    "Google": 24.1,
    "Microsoft": 16.3,
    "Amazon": 11.7,
    "Meta": 11.0,
    "Oracle": 5.5,
    "All other owners": 31.4
  }
];

export const MAKERS = [
  {
    "maker": "Nvidia",
    "share": 67.4
  },
  {
    "maker": "Google",
    "share": 18.2
  },
  {
    "maker": "AMD",
    "share": 5.9
  },
  {
    "maker": "Amazon",
    "share": 4.9
  },
  {
    "maker": "Huawei",
    "share": 3.4
  },
  {
    "maker": "Cambricon",
    "share": 0.2
  }
];

export const HEADLINE = { fiveShare: 68.6, totalMillions: 20.9, quarter: "2025 Q4" };

export const SOURCE_NOTE =
  "Source: Epoch AI, Data on AI chip owners (CC BY 4.0). Median estimates in H100-equivalents through 2025 Q4.";
