/**
 * The home hero's story map: one dot per published story, one cluster per desk.
 * Pure functions, so `node --test scripts/story-map.test.mjs` can check them.
 */

/** Each cluster is drawn in a square viewBox from -50 to 50. */
const CLUSTER_RADIUS = 44;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const round = (n) => Math.round(n * 100) / 100;

/**
 * Groups stories by category (largest desk first) and packs each group on a
 * sunflower spiral, newest at the center. Every cluster uses the same spacing,
 * so a cluster's area shows how many stories the desk has.
 *
 * @template {{ category: string }} S
 * @param {S[]} stories newest first
 */
export function buildStoryMap(stories) {
  /** @type {Map<string, S[]>} */
  const groups = new Map();
  for (const story of stories) {
    const group = groups.get(story.category);
    if (group) group.push(story);
    else groups.set(story.category, [story]);
  }
  const largest = Math.max(1, ...[...groups.values()].map((g) => g.length));
  const spacing = Math.min(CLUSTER_RADIUS / Math.sqrt(largest), 10);

  const clusters = [...groups]
    .sort(([a, x], [b, y]) => y.length - x.length || a.localeCompare(b))
    .map(([category, group]) => ({
      category: /** @type {S["category"]} */ (category),
      /** Radius of the whole cluster, for its halo. */
      radius: round(spacing * Math.sqrt(group.length) + spacing),
      points: group.map((story, i) => {
        const distance = spacing * Math.sqrt(i + 0.25);
        return {
          story,
          x: round(distance * Math.cos(i * GOLDEN_ANGLE)),
          y: round(distance * Math.sin(i * GOLDEN_ANGLE)),
          /** 1 for the desk's newest story, fading to 0.65 for its oldest. */
          opacity: round(1 - (0.35 * i) / Math.max(group.length - 1, 1)),
        };
      }),
    }));

  return { clusters, dotRadius: round(spacing * 0.65) };
}

/**
 * Index of the point closest to (x, y) and no farther than `reach`, else -1.
 * Lets a finger hit a dot that is only a few pixels wide.
 *
 * @param {{ x: number, y: number }[]} points
 */
export function nearestPoint(points, x, y, reach) {
  let best = -1;
  let bestDistance = reach;
  points.forEach((point, i) => {
    const distance = Math.hypot(point.x - x, point.y - y);
    if (distance <= bestDistance) {
      best = i;
      bestDistance = distance;
    }
  });
  return best;
}

/**
 * A mouse or keyboard opens a story at once. A finger cannot hover, so its first
 * tap on a dot shows the title and a second tap on the same dot opens it.
 */
export function clickAction(pointerType, href, armedHref) {
  const touch = pointerType === "touch" || pointerType === "pen";
  return touch && href !== armedHref ? "select" : "open";
}

/**
 * Whether a finger or pen came down again where it selected a dot.
 *
 * @param {{ x: number, y: number } | null} armed page position of that first tap
 */
export function isRepeatTap(pointerType, x, y, armed) {
  const touch = pointerType === "touch" || pointerType === "pen";
  return touch && armed !== null && Math.hypot(x - armed.x, y - armed.y) <= 12;
}

/** The dot an arrow, Home or End key moves to, or null for any other key. */
export function keyTarget(key, index, length) {
  if (key === "ArrowRight" || key === "ArrowDown") return (index + 1) % length;
  if (key === "ArrowLeft" || key === "ArrowUp") return (index - 1 + length) % length;
  if (key === "Home") return 0;
  if (key === "End") return length - 1;
  return null;
}
