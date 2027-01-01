/**
 * Phone-width helpers for the category (label) axis of a Recharts figure. Pure functions with no
 * React or DOM, so a script can test them. The expanded figure on a phone narrows the label
 * column and wraps each label onto as many lines as it needs, so no label is cut off, as long as
 * those lines fit the chart's rows.
 */

/** On a phone, an expanded figure's label column is at most this wide (CSS px). */
export const NARROW_CATEGORY_AXIS_PX = 96;

/** Viewports this narrow (CSS px) count as a phone for an expanded figure. */
export const PHONE_MAX_WIDTH_PX = 600;

export const PHONE_MEDIA_QUERY = `(max-width: ${PHONE_MAX_WIDTH_PX}px)`;

/** Room kept clear of the plot: the tick's offset from the axis line plus a small margin. */
const LABEL_GAP_PX = 8;

/** An average glyph of a sans-serif face is about this many em wide. */
const AVERAGE_GLYPH_EM = 0.55;

/** The width of a category axis on a phone: never wider than the narrow width, never wider than asked. */
export function narrowCategoryAxisWidth(width: number): number {
  return Math.min(width, NARROW_CATEGORY_AXIS_PX);
}

/** The room a label's text has beside an axis of this width (CSS px). */
export function labelColumnPx(axisWidth: number): number {
  return axisWidth - LABEL_GAP_PX;
}

/** How many characters fit on one line of a label beside an axis of this width. */
export function labelCharsPerLine(axisWidth: number, fontSize: number): number {
  return Math.max(4, Math.floor(labelColumnPx(axisWidth) / (fontSize * AVERAGE_GLYPH_EM)));
}

/** Characters an over-long word leaves for the next line at least, so no line is a single letter. */
const MIN_WORD_TAIL = 3;

/** Where a long word can break without a hyphen: after one it already has, or after a slash. */
const WORD_BREAK_CHARS = ["-", "–", "/"];

/**
 * Splits a category label into lines of at most maxChars characters, breaking between words. A
 * longer word gets a line to itself when wordFits says it measures within the column; otherwise it
 * is broken after its own hyphen or slash, or with an added hyphen. No text is dropped, and an
 * empty label gives one empty line.
 */
export function wrapCategoryLabel(text: string, maxChars: number, wordFits?: (word: string) => boolean): string[] {
  const limit = Math.max(1, Math.floor(maxChars));
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const joined = line ? `${line} ${word}` : word;
    if (joined.length <= limit) {
      line = joined;
      continue;
    }
    if (line) lines.push(line);
    let rest = word;
    while (rest.length > limit && !wordFits?.(rest)) {
      const at = Math.max(...WORD_BREAK_CHARS.map((c) => rest.lastIndexOf(c, limit - 1)));
      if (at > 0) {
        lines.push(rest.slice(0, at + 1));
        rest = rest.slice(at + 1);
      } else {
        const take = Math.max(1, Math.min(limit - 1, rest.length - MIN_WORD_TAIL));
        lines.push(`${rest.slice(0, take)}-`);
        rest = rest.slice(take);
      }
    }
    line = rest;
  }
  if (line || lines.length === 0) lines.push(line);
  return lines;
}

/**
 * Whether wrapped labels can be drawn in rows that share plotHeight without printing over each
 * other. Labels that all stay on one line always pass: wrapping adds no height to them.
 */
export function labelsFitRows(lineCounts: number[], plotHeight: number, lineHeight: number): boolean {
  const tallest = Math.max(1, ...lineCounts);
  return tallest === 1 || tallest * lineHeight <= plotHeight / lineCounts.length;
}
