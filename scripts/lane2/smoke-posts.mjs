/** Lane 2 entries for scripts/smoke-test-viz-posts.mjs. */
export const LANE2_SMOKE_POSTS = [
  { slug: "asteroids-closer-than-the-moon", marker: "Who saw them coming?" },
  { slug: "are-earthquakes-getting-more-frequent", marker: "More quakes, or better ears?" },
  { slug: "irs-state-income-migration-2011-2024", marker: "Where tax filers moved" },
  { slug: "us-overdose-deaths-below-2019-not-in-every-state", marker: "Down from when?" },
  { slug: "us-tariff-collections-and-refunds-2025-2026", marker: "Collected, then returned" },
  { slug: "new-york-noise-complaints-one-address", marker: "What one address can do" },
  { slug: "high-tide-flood-days-us-tide-gauges", marker: "The line the tide keeps crossing" },
  { slug: "vehicle-recalls-one-percent-of-campaigns", marker: "A few filings, most of the cars" },
  { slug: "how-exoplanets-were-found", marker: "Found by looking a certain way" },
  { slug: "us-tornado-reports-doubled-weak-ratings", marker: "More reports, mostly weak ones" },
  { slug: "national-park-visits-half-at-few-sites", marker: "Where the visits go" },
  { slug: "us-flight-delays-by-departure-hour-2025", marker: "Later in the day, later to arrive" },
  { slug: "us-commercial-banks-fell-mostly-through-mergers", marker: "Where the banks went" },
  { slug: "nobel-science-laureates-are-older", marker: "Science laureates are getting older" },
  { slug: "lake-michigan-huron-record-low-to-near-record-high", marker: "A century of Great Lakes water levels" },
  { slug: "major-atlantic-hurricanes-cluster-in-six-weeks", marker: "When Atlantic storms reach full strength" },
].map((post) => ({ ...post, forbidden: "Loading interactive charts" }));
