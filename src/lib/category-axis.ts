/**
 * Phone-width helpers for the category (label) axis of a Recharts figure. Pure functions with no
 * React or DOM, so a script can test them. The expanded figure on a phone narrows the label
 * column and wraps each label onto as many lines as it needs, so no label is cut off.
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

/** How many characters fit on one line of a label beside an axis of this width. */
export function labelCharsPerLine(axisWidth: number, fontSize: number): number {
  const usable = axisWidth - LABEL_GAP_PX;
  return Math.max(4, Math.floor(usable / (fontSize * AVERAGE_GLYPH_EM)));
}

/**
 * Splits a category label into lines of at most maxChars characters, breaking between words. A
 * word longer than a line is broken across lines. No text is dropped, and an empty label gives one
 * empty line.
 */
export function wrapCategoryLabel(text: string, maxChars: number): string[] {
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
    while (rest.length > limit) {
      lines.push(rest.slice(0, limit));
      rest = rest.slice(limit);
    }
    line = rest;
  }
  if (line || lines.length === 0) lines.push(line);
  return lines;
}
