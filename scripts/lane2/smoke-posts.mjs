/** Lane 2 entries for scripts/smoke-test-viz-posts.mjs. */
export const LANE2_SMOKE_POSTS = [
  { slug: "asteroids-closer-than-the-moon", marker: "Who saw them coming?" },
  { slug: "are-earthquakes-getting-more-frequent", marker: "More quakes, or better ears?" },
  { slug: "irs-state-income-migration-2011-2024", marker: "Where tax filers moved" },
  { slug: "us-overdose-deaths-below-2019-not-in-every-state", marker: "Down from when?" },
  { slug: "us-tariff-collections-and-refunds-2025-2026", marker: "Collected, then returned" },
  { slug: "new-york-noise-complaints-one-address", marker: "What one address can do" },
].map((post) => ({ ...post, forbidden: "Loading interactive charts" }));
