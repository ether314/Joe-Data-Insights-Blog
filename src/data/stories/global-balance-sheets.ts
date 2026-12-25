/**
 * Types and derived figures for the global balance sheets story. The numbers live in
 * global-balance-sheets.data.json, written by scripts/global-balance-sheets/fetch.mjs.
 * This file has no imports, so the story test can load it with plain Node.
 */

export interface Ratios {
  y2019: number | null;
  y2020: number | null;
  y2025: number | null;
}

export interface DebtRow {
  code: string;
  name: string;
  /** Households and non-financial companies plus government at nominal value, % of GDP. */
  total: Ratios;
  /** Change in the same debt in national currency, end-2020 to end-2025. */
  moneyChangePct: number | null;
  government: Ratios;
  households: Ratios;
  companies: Ratios;
}

export interface PositionRow {
  code: string;
  name: string;
  y2020: number | null;
  y2025: number | null;
}

export interface BalanceSheetData {
  retrieved: string;
  debt: DebtRow[];
  netPosition: { usTrillionUsd: number | null; countries: PositionRow[] };
  householdWealth: { usTrillionUsd: number | null; countries: PositionRow[] };
}

export type DebtSector = "total" | "government" | "households" | "companies";

export interface ComparedDebt {
  code: string;
  name: string;
  from: number;
  to: number;
  /** Percentage points of GDP. */
  change: number;
  moneyChangePct: number;
}

/** Economies with a total at both ends of 2020 to 2025, largest ratio fall first. */
export function comparedDebt(data: BalanceSheetData): ComparedDebt[] {
  return data.debt
    .flatMap((row) => {
      const { y2020: from, y2025: to } = row.total;
      if (from === null || to === null || row.moneyChangePct === null) return [];
      const change = Number((to - from).toFixed(1));
      return [{ code: row.code, name: row.name, from, to, change, moneyChangePct: row.moneyChangePct }];
    })
    .sort((a, b) => a.change - b.change);
}

export function debtSummary(data: BalanceSheetData) {
  const rows = comparedDebt(data);
  const ratioDown = rows.filter((row) => row.change < 0);
  return {
    economies: rows.length,
    ratioDown: ratioDown.length,
    ratioDownButOwesMore: ratioDown.filter((row) => row.moneyChangePct > 0).length,
    owesLess: rows.filter((row) => row.moneyChangePct < 0).map((row) => row.name),
    ratioUpIn2020: data.debt.filter(
      (row) => row.total.y2019 !== null && row.total.y2020 !== null && row.total.y2020 > row.total.y2019,
    ).length,
    ratioDownSince2019: data.debt.filter(
      (row) => row.total.y2019 !== null && row.total.y2025 !== null && row.total.y2025 < row.total.y2019,
    ).length,
    biggestRise: rows[rows.length - 1],
  };
}

export interface Ranked {
  code: string;
  name: string;
  value: number;
  previous: number | null;
}

/** Highest 2025 value first. Economies without a 2025 value are left out, not counted as zero. */
export function ranked(rows: { code: string; name: string; values: Omit<Ratios, "y2019"> }[]): Ranked[] {
  return rows
    .flatMap(({ code, name, values }) =>
      values.y2025 === null ? [] : [{ code, name, value: values.y2025, previous: values.y2020 }],
    )
    .sort((a, b) => b.value - a.value);
}

export function rankedDebt(data: BalanceSheetData, sector: DebtSector): Ranked[] {
  return ranked(data.debt.map((row) => ({ code: row.code, name: row.name, values: row[sector] })));
}

export function rankedPositions(rows: PositionRow[]): Ranked[] {
  return ranked(rows.map((row) => ({ code: row.code, name: row.name, values: row })));
}
