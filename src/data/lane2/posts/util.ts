/** Build-time checks and number formats shared by lane 2 posts. */

/** Stops the build if a sentence in an article no longer matches its data. */
export function claim(ok: boolean, what: string): void {
  if (!ok) throw new Error(`lane 2: an article statement no longer matches its data: ${what}`);
}

export const num = (value: number) => Math.round(value).toLocaleString("en-US");
export const share = (part: number, whole: number) => Math.round((100 * part) / whole);
export const billions = (value: number) => `$${Math.abs(value).toFixed(1)} billion`;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-10-15" → "October 15" */
export function monthDay(iso: string): string {
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

export function mdTable(head: string[], rows: (string | number)[][]): string {
  return [head, head.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");
}
