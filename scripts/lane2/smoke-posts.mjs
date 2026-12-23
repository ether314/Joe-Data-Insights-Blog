/** Lane 2 entries for scripts/smoke-test-viz-posts.mjs. */
export const LANE2_SMOKE_POSTS = [
  { slug: "asteroids-closer-than-the-moon", marker: "Who saw them coming?" },
  { slug: "are-earthquakes-getting-more-frequent", marker: "More quakes, or better ears?" },
  { slug: "irs-state-income-migration-2011-2024", marker: "Where tax filers moved" },
].map((post) => ({ ...post, forbidden: "Loading interactive charts" }));
