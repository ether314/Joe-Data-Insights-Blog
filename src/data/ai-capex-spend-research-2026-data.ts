/**
 * Cash paid for property and equipment, as filed with the SEC (10-Q and 10-K XBRL).
 * USD billions per calendar quarter, differenced from year-to-date filings by
 * scripts/lane3/sec-capex-quarters.py. Oracle's quarters end a month earlier
 * (Feb, May, Aug, Nov) and are placed in the calendar quarter holding their middle.
 * Retrieved December 23, 2026.
 */

export const COMPANIES = ["Amazon", "Microsoft", "Alphabet", "Meta", "Oracle"] as const;
export type Company = (typeof COMPANIES)[number];

export const COMPANY_COLORS: Record<Company, string> = {
  Amazon: "#f59e0b",
  Microsoft: "#0ea5e9",
  Alphabet: "#22c55e",
  Meta: "#6366f1",
  Oracle: "#ef4444",
};

export type QuarterRow = { quarter: string } & Record<Company, number>;

export const QUARTERS: QuarterRow[] = [
  { quarter: "2023 Q1", Amazon: 14.21, Microsoft: 6.61, Alphabet: 6.29, Meta: 6.82, Oracle: 2.63 },
  { quarter: "2023 Q2", Amazon: 11.46, Microsoft: 8.94, Alphabet: 6.89, Meta: 6.13, Oracle: 1.91 },
  { quarter: "2023 Q3", Amazon: 12.48, Microsoft: 9.92, Alphabet: 8.05, Meta: 6.5, Oracle: 1.31 },
  { quarter: "2023 Q4", Amazon: 14.59, Microsoft: 9.73, Alphabet: 11.02, Meta: 7.59, Oracle: 1.08 },
  { quarter: "2024 Q1", Amazon: 14.93, Microsoft: 10.95, Alphabet: 12.01, Meta: 6.4, Oracle: 1.67 },
  { quarter: "2024 Q2", Amazon: 17.62, Microsoft: 13.87, Alphabet: 13.19, Meta: 8.17, Oracle: 2.8 },
  { quarter: "2024 Q3", Amazon: 22.62, Microsoft: 14.92, Alphabet: 13.06, Meta: 8.26, Oracle: 2.3 },
  { quarter: "2024 Q4", Amazon: 27.83, Microsoft: 15.8, Alphabet: 14.28, Meta: 14.43, Oracle: 3.97 },
  { quarter: "2025 Q1", Amazon: 25.02, Microsoft: 16.75, Alphabet: 17.2, Meta: 12.94, Oracle: 5.86 },
  { quarter: "2025 Q2", Amazon: 32.18, Microsoft: 17.08, Alphabet: 22.45, Meta: 16.54, Oracle: 9.08 },
  { quarter: "2025 Q3", Amazon: 35.09, Microsoft: 19.39, Alphabet: 23.95, Meta: 18.83, Oracle: 8.5 },
  { quarter: "2025 Q4", Amazon: 39.52, Microsoft: 29.88, Alphabet: 27.85, Meta: 21.38, Oracle: 12.03 },
  { quarter: "2026 Q1", Amazon: 44.2, Microsoft: 30.88, Alphabet: 35.67, Meta: 19.0, Oracle: 18.64 },
  { quarter: "2026 Q2", Amazon: 54.21, Microsoft: 35.8, Alphabet: 44.92, Meta: 30.12, Oracle: 16.49 },
  { quarter: "2026 Q3", Amazon: 77.26, Microsoft: 39.37, Alphabet: 51.35, Meta: 33.94, Oracle: 28.5 },
];

export function quarterTotal(row: QuarterRow): number {
  return COMPANIES.reduce((sum, c) => sum + row[c], 0);
}

/** Sum of the first three calendar quarters of a year, per company. */
export function nineMonths(year: number): Record<Company, number> {
  const rows = QUARTERS.filter((r) => [1, 2, 3].some((q) => r.quarter === `${year} Q${q}`));
  return Object.fromEntries(
    COMPANIES.map((c) => [c, Math.round(rows.reduce((s, r) => s + r[c], 0) * 10) / 10]),
  ) as Record<Company, number>;
}

export const SOURCES = [
  {
    company: "Amazon",
    label: "Amazon XBRL: PaymentsToAcquireProductiveAssets (SEC EDGAR)",
    url: "https://data.sec.gov/api/xbrl/companyconcept/CIK0001018724/us-gaap/PaymentsToAcquireProductiveAssets.json",
  },
  {
    company: "Microsoft",
    label: "Microsoft XBRL: PaymentsToAcquirePropertyPlantAndEquipment (SEC EDGAR)",
    url: "https://data.sec.gov/api/xbrl/companyconcept/CIK0000789019/us-gaap/PaymentsToAcquirePropertyPlantAndEquipment.json",
  },
  {
    company: "Alphabet",
    label: "Alphabet XBRL: PaymentsToAcquirePropertyPlantAndEquipment (SEC EDGAR)",
    url: "https://data.sec.gov/api/xbrl/companyconcept/CIK0001652044/us-gaap/PaymentsToAcquirePropertyPlantAndEquipment.json",
  },
  {
    company: "Meta",
    label: "Meta XBRL: PaymentsToAcquirePropertyPlantAndEquipment (SEC EDGAR)",
    url: "https://data.sec.gov/api/xbrl/companyconcept/CIK0001326801/us-gaap/PaymentsToAcquirePropertyPlantAndEquipment.json",
  },
  {
    company: "Oracle",
    label: "Oracle XBRL: PaymentsToAcquirePropertyPlantAndEquipment (SEC EDGAR)",
    url: "https://data.sec.gov/api/xbrl/companyconcept/CIK0001341439/us-gaap/PaymentsToAcquirePropertyPlantAndEquipment.json",
  },
];

export const SOURCE_NOTE =
  "Source: company 10-Q and 10-K filings (SEC EDGAR XBRL). Cash purchases of property and equipment for the whole company, not only AI; finance leases are excluded. Oracle's quarters end one month before the calendar quarter.";
