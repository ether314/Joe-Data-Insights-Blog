/** Columns whose name is not a readable label by itself. */
const LABELS: Record<string, string> = { apr: "APR", ecirc: "Electronic circulation" };

/** Units keep their own capitalization: "kW", "mg per kg". */
const UNIT = /^(mg|kg|kW)\b/;

/** Legend and tooltip name for a chart series keyed by its data column: "share" reads "Share". */
export function seriesName(key: string): string {
  return LABELS[key] ?? (UNIT.test(key) ? key : key.charAt(0).toUpperCase() + key.slice(1));
}
