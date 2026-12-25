/**
 * Pure helpers behind the article page. No imports, so scripts/article-reading.test.mjs can
 * load this file with plain Node.
 */

/** Markdown inline syntax removed: the words a reader sees. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/(^|[^A-Za-z0-9])_([^_\n]+)_(?![A-Za-z0-9])/g, "$1$2")
    .trim();
}

/** An anchor for a heading that no earlier heading (or the page shell) has taken. */
export function headingId(text: string, taken: Set<string>): string {
  const base =
    plainText(text)
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section";
  let id = base;
  // "main" is the id of the page's <main>, which the skip link targets.
  for (let n = 2; taken.has(id) || id === "main"; n++) id = `${base}-${n}`;
  taken.add(id);
  return id;
}

const FIGURE_RE =
  /^[+\-−]?(?:US\$|[$€£¥])?\d[\d,]*(?:\.\d+)?(?:\s?(?:%|percent|percentage points|thousand|million|billion|trillion|bn|GW|TWh))?$/i;
const YEAR_RE = /^(?:19|20)\d\d$/;

/** A bold run that is only a figure ("$3.92 trillion", "26%"), which the page sets large. */
export function isPullNumber(text: string): boolean {
  const figure = text.trim();
  return FIGURE_RE.test(figure) && !YEAR_RE.test(figure);
}

export type CellAlign = "right" | "center" | undefined;

/** Column alignment from a Markdown separator cell such as "---:" or ":--:". */
export function cellAlign(separator: string): CellAlign {
  const cell = separator.trim();
  if (!cell.endsWith(":")) return undefined;
  return cell.startsWith(":") ? "center" : "right";
}

/** How far through the story the reader is, from 0 to 1. `top` is relative to the viewport. */
export function readingProgress(top: number, height: number, viewportHeight: number): number {
  const distance = height - viewportHeight;
  if (distance <= 0) return top < 0 ? 1 : 0;
  return Math.min(1, Math.max(0, -top / distance));
}

/** The last heading at or above the reading line, or -1 before the first one. */
export function activeHeadingIndex(tops: number[], line: number): number {
  let active = -1;
  for (let i = 0; i < tops.length && tops[i] <= line; i++) active = i;
  return active;
}
