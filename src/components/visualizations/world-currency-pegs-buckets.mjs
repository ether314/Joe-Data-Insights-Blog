// Pure IMF-class bucket logic for the world currency-peg dashboard.
// Kept free of React and of the data module so a plain node test can cover it
// (scripts/check-peg-colors.test.mjs).

/**
 * IMF-class bucket for one map feature.
 *
 * @param {{ imf?: string | null, kind?: string } | null} peg
 *   The country's peg row, or null when the territory has none.
 * @param {{ kind?: string } | null | undefined} [extra]
 *   The MAP_EXTRAS entry for a territory without a peg row (US territories,
 *   Crown dependencies, Greenland). Hard maps to no-tender, Soft to conventional.
 * @returns {"no-tender" | "board" | "conventional" | "crawl" | "dirty" | "other" | "float"}
 */
export function imfBucket(peg, extra) {
  if (!peg) {
    // A territory with no peg row keeps the class of its extra. Anything
    // without one (the euro area, the floaters) is a floating bloc.
    if (extra) return extra.kind === "Hard" ? "no-tender" : "conventional";
    return "float";
  }
  const imf = (peg.imf ?? "").toLowerCase();
  if (imf.includes("no separate legal")) return "no-tender";
  if (imf.includes("currency board")) return "board";
  if (imf.includes("crawl-like")) return "crawl";
  if (imf.includes("crawling peg") || imf.includes("crawling band") || imf.includes("crawl")) return "crawl";
  if (imf.includes("stabilized")) return "dirty";
  if (imf.includes("conventional peg")) return "conventional";
  if (imf.includes("horizontal band")) return "dirty";
  if (imf.includes("other managed") || imf.includes("not an imf")) return "other";
  if (imf.includes("exited") || imf.includes("free floating")) return "float";
  return peg.kind === "Hard"
    ? "no-tender"
    : peg.kind === "Soft"
      ? "conventional"
      : peg.kind === "Crawl"
        ? "crawl"
        : peg.kind === "Dirty"
          ? "dirty"
          : "other";
}
