export type Category =
  | "Economics"
  | "Politics"
  | "Finance"
  | "Technology"
  | "Global Systems"
  | "Energy"
  | "Industry"
  | "Consumer Finance"
  | "Capital Markets"
  | "Health Economics"
  | "Labor & Skills"
  | "Real Estate"
  | "Food & Agriculture"
  | "Transport & Logistics";

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  /** Theme id from `src/data/theme-registry.ts` — required on all new posts */
  themeId?: string;
  imageUrl: string;
  imageAlt: string;
  publishedAt: string;
  /** ISO date of the last substantive refresh; shown in the post header and sitemap when set */
  updatedAt?: string;
  /**
   * Set when a post is pulled because its claims cannot be supported. The URL stays up
   * with a notice; the post leaves listings, search, the sitemap and search engines.
   */
  withdrawn?: { date: string; reason: string };
  featured?: boolean;
  /** Renders an interactive visualization instead of static images */
  visualization?:
    /** Lane posts (src/content/visualizations.tsx) */
    | `lane-${string}`
    | "gdp-analysis"
    | "subsidies-tariffs"
    | "brokerage-bonuses"
    | "ai-data-centers"
    | "ccp-nomenklatura"
    | "china-fiscal-revenue"
    | "electricity-generation-mix"
    | "refugee-hosting-burden"
    | "ai-packaging-bottleneck"
    | "ai-token-consumption"
    | "deflationary-growth-2025"
    | "last-mile-delivery-robotics"
    | "goldman-sachs-ai-capex"
    | "social-security-trust-fund"
    | "ai-capex-intensity-research-2026"
    | "ai-capex-spend-research-2026"
    | "global-remittance-corridors"
    | "phosphate-fertilizer-export"
    | "billion-dollar-disasters"
    | "commercial-aircraft-assembly"
    | "money-market-funds-deposits"
    | "oecd-dac-oda"
    | "irena-renewable-capacity"
    | "bank-loan-chargeoffs"
    | "natural-graphite-mine-concentration"
    | "macro-growth-trade-research-2026"
    | "ai-compute-demand-research-2026"
    | "ai-financing-research-2026"
    | "ai-power-grid-research-2026"
    | "fiscal-industrial-policy-research-2026"
    | "migration-humanitarian-research-2026"
    | "us-tax-expenditure-catalog-2026"
    | "measurement-science-research-2026"
    | "demographic-cash-flows-research-2026"
    | "copper-mine-vs-refinery-geography-2026"
    | "global-shipbuilding-gt-delivery-concentration-2026"
    | "industrial-robotics-research-2026"
    | "ai-supply-chain-research-2026"
    | "geopolitics-institutions-research-2026"
    | "chokepoint-commodities-research-2026"
    | "adaptation-economics-research-2026"
    | "energy-systems-research-2026"
    | "consumer-finance-markets-research-2026"
    | "bank-commercial-credit-research-2026"
    | "ai-capex-spend-update-2026"
    | "commercial-aircraft-final-assembly-geography-2026"
    | "fiscal-plumbing-research-2026"
    | "ai-capex-spend-update-2026q3"
    | "heavy-industrial-capacity-research-2026"
    | "ai-capex-spend-update-202608"
    | "ai-capex-spend-concentration-2026"
    | "ai-capex-spend-concentration-2026q3"
    | "ai-capex-spend-concentration-202608"
    | "ai-capex-spend-geography-2026"
    | "ai-capex-spend-geography-2026q3"
    | "us-share-of-global-source-plasma-2026"
    | "pivotal-trial-sites-by-country-2026"
    | "fao-capture-vs-aquaculture-tonnage-2026"
    | "who-glass-bloodstream-resistance-2026"
    | "construction-sand-extraction-and-trade-2026"
    | "us-atc-delay-minutes-by-cause-2026"
    | "correspondent-banking-corridor-retreat-2026"
    | "spot-container-freight-vs-blank-sailings-2026"
    | "public-dc-fast-chargers-vs-ev-stock-2026"
    | "colorado-river-compact-vs-actual-flows-2026"
    | "cement-clinker-process-emissions-by-country-2026"
    | "oecd-childcare-costs-versus-total-fertility-2026"
    | "us-traffic-deaths-per-vmt-vs-peer-countries-2026"
    | "admitted-homeowners-insurers-exiting-coastal-states-2026"
    | "us-state-pension-funded-ratios-2026"
    | "us-work-stoppage-idleness-versus-union-density-2026"
    | "corn-and-soybean-export-chokepoints-2026"
    | "single-owner-subsea-cable-risk-2026"
    | "veterinary-antibiotic-sales-vs-human-use-2026"
    | "ogallala-aquifer-saturated-thickness-decline-2026"
    | "plasma-center-density-vs-poverty-2026"
    | "registered-apprenticeships-vs-trades-retirements-2026"
    | "freight-rail-velocity-versus-shipper-rates-2026"
    | "us-generic-sterile-injectable-shortages-2026"
    | "us-cattle-herd-at-seventy-year-lows-2026"
    | "farm-share-of-the-food-dollar-2026"
    | "employer-coverage-of-glp-1-weight-loss-drugs-2026"
    | "trucking-spot-rates-versus-carrier-exits-2026"
    | "institutional-share-of-single-family-rentals-2026"
    | "office-vacancy-versus-conversion-pipelines-2026"
    | "women-and-men-in-apprentice-trades-2026"
    | "four-firm-beefpacking-share-2026"
    | "alliance-capacity-share-on-transpacific-2026"
    | "us-counties-with-no-local-news-outlet-2026"
    | "us-cyber-insurance-premiums-vs-incurred-losses-2026"
    | "us-housing-permits-vs-household-formation-2026"
    | "orbital-launch-cadence-by-operator-2026"
    | "us-crushed-stone-vs-construction-put-in-place-2026"
    | "global-5g-auction-proceeds-vs-coverage-2026"
    | "rare-disease-trial-desert-map-2026"
    | "instant-domestic-rails-vs-swift-for-retail-2026"
    | "biologically-unsustainable-stocks-share-2026"
    | "ransomware-payments-vs-uninsured-losses-2026"
    | "electrician-and-plumber-age-cohorts-2026"
    | "us-childcare-price-vs-women-s-prime-age-lfp-2026"
    | "us-nevi-corridor-gaps-2026"
    | "generic-price-declines-versus-manufacturer-exits-2026"
    | "egg-price-shocks-and-pass-through-2026"
    | "blast-furnace-vs-eaf-steel-by-country-2026"
    | "rail-headcount-after-precision-scheduling-2026"
    | "medicare-part-d-glp-1-diabetes-spending-2026"
    | "social-housing-stock-share-in-oecd-2026"
    | "reinsurance-rate-on-line-vs-residual-take-up-2026"
    | "global-road-deaths-vs-vehicle-stock-2026"
    | "local-police-fire-plan-underfunding-2026"
    | "trade-wages-versus-college-majors-2026"
    | "oecd-strike-days-per-1-000-employees-2026"
    | "catalogued-orbital-debris-growth-2026"
    | "subsidy-cost-per-converted-apartment-2026"
    | "rent-burden-share-of-renter-income-2026"
    | "real-wage-growth-by-wage-quintile-2026"
    | "platform-earnings-swings-and-household-reliance-2026"
    | "state-sales-tax-bases-vs-the-service-economy-2026"
    | "investor-home-purchases-vs-first-time-buyers-2026"
    | "cropland-values-versus-farm-incomes-2026"
    | "high-propensity-applications-vs-employer-firms-2026"
    | "health-insurance-coverage-gaps-census-2026"
    | "remote-sales-tax-collection-after-wayfair-2026"
    | "credit-outcomes-of-gig-dependent-households-2026"
    | "survival-curves-of-pandemic-era-startups-2026"
    | "coverage-gaps-in-gig-and-small-firm-work-2026"
    | "cash-rents-versus-land-prices-by-state-2026"
    | "us-farmland-values-usda-nass-2026"
    | "cheap-metro-rent-convergence-2026"
    | "imls-library-visits-versus-electronic-circulation-2026"
    | "epa-lead-service-line-unknown-share-by-state-2026"
    | "usps-first-class-decline-versus-shipping-packages-2026"
    | "nces-public-enrollment-change-by-state-2026"
    | "epa-pm2-5-smoke-days-versus-population-2026"
    | "usace-lock-unavailability-versus-barge-tonnage-2026"
    | "lead-pipe-replacement-pace-versus-inventory-2026"
    | "library-operating-revenue-per-capita-by-state-2026"
    | "ohio-and-mississippi-lock-age-versus-delay-hours-2026"
    | "school-age-smoke-days-in-western-metros-2026"
    | "ncsc-civil-pending-caseload-per-judge-2026"
    | "usps-cost-coverage-by-product-class-2026"
    | "time-to-disposition-for-civil-jury-cases-2026"
    | "ntd-unlinked-trips-versus-2019-by-agency-size-2026"
    | "ssa-odar-pending-hearings-versus-average-wait-months-2026"
    | "state-unclaimed-property-holdings-versus-dollars-returned-2026"
    | "us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026"
    | "hearing-level-allowance-rates-versus-initial-denials-2026"
    | "kidney-wait-time-versus-dsa-transplant-rates-2026"
    | "stranded-spent-fuel-at-shutdown-reactor-sites-2026"
    | "afcars-exit-reasons-versus-median-time-in-care-2026"
    | "state-prison-population-versus-violent-crime-rates-2026"
    | "average-school-bus-age-versus-epa-clean-school-bus-awards-2026"
    | "aging-out-counts-versus-young-adult-housing-instability-2026"
    | "issuer-count-in-municipal-distress-versus-go-ratings-2026"
    | "jail-adp-versus-property-crime-after-2019-2026"
    | "vehicle-revenue-hours-versus-passenger-trips-2026"
    | "diesel-share-of-new-school-bus-deliveries-2026"
    | "ucmr5-systems-over-epa-pfas-mcls-2026"
    | "forest-service-suppression-spend-versus-fuels-acres-treated-2026"
    | "small-system-pfas-detections-versus-large-utilities-2026"
    | "cso-communities-versus-remaining-overflow-volume-2026"
    | "nfip-repetitive-loss-properties-versus-policies-in-force-2026"
    | "coffee-and-carbonated-drink-cpi-versus-typical-wages-2026"
    | "us-caffeine-drink-disappearance-versus-beverage-cpi-2026"
    | "sports-admissions-cpi-versus-median-weekly-earnings-2026"
    | "motor-vehicle-insurance-cpi-versus-median-weekly-earnings-2026"
    | "airline-fares-cpi-versus-jet-fuel-prices-2026"
    | "us-pet-owning-households-versus-veterinary-cpi-2026"
    | "ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026"
    | "credit-card-90-day-delinquency-versus-revolving-balances-2026"
    | "median-age-at-first-marriage-versus-never-married-share-2026"
    | "food-at-home-cpi-versus-typical-worker-wages-2026"
    | "cbp-southwest-land-border-encounters-versus-prior-peaks-2026"
    | "homeownership-rate-under-thirty-five-versus-older-cohorts-2026"
    | "federal-student-loan-balances-versus-borrowers-in-repayment-2026"
    | "cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026"
    | "fema-major-disaster-declarations-versus-public-assistance-dollars-2026"
    | "hud-point-in-time-sheltered-versus-unsheltered-counts-2026"
    | "undergraduate-enrollment-versus-high-school-graduate-cohorts-2026"
    | "high-hazard-potential-dams-without-emergency-action-plans-2026"
    | "streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026"
    | "pet-food-and-pet-care-inflation-versus-all-items-cpi-2026"
    | "credit-card-interest-rates-versus-new-account-openings-2026"
    | "va-disability-claims-pending-versus-average-days-to-complete-2026"
    | "structurally-deficient-bridges-versus-daily-traffic-2026"
    | "uscis-n-400-pending-forms-versus-completions-2026"
    | "domestic-passenger-yield-versus-load-factor-2026"
    | "usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026"
    | "auto-insurance-cpi-versus-used-car-and-repair-prices-2026"
    | "npl-sites-with-construction-complete-versus-remaining-construction-2026"
    | "federal-firefighting-contract-aviation-hours-2026"
    | "bead-allocations-versus-fcc-unserved-locations-2026"
    | "motor-vehicle-theft-rates-versus-violent-crime-rates-2026"
    | "first-time-buyer-share-versus-30-year-mortgage-rates-2026"
    | "pit-homelessness-versus-rental-vacancy-in-large-cocs-2026"
    | "summer-heat-deaths-in-sun-belt-metros-versus-national-trend-2026"
    | "world-currency-pegs"
    | "us-foreign-aid-obligations-fy1946-fy2025";
  /** Canvas-style posts: viz is the page body, minimal prose */
  layout?: "default" | "canvas" | "fullscreen";
  tags?: string[];
  format?: "deep-dive" | "brief" | "explainer" | "data-story" | "field-note";
  series?: string;
  keyPoints?: string[];
}


/** What a listing card needs. Client components get this, never whole posts with their bodies. */
export type PostCardData = Pick<
  Post,
  | "id"
  | "slug"
  | "title"
  | "excerpt"
  | "category"
  | "publishedAt"
  | "imageUrl"
  | "imageAlt"
>;

/** Lightweight fields for client-side site search (no full content body). */
export type PostSearchRecord = Pick<
  Post,
  "slug" | "title" | "excerpt" | "category" | "themeId" | "tags"
>;
export const CATEGORIES: Category[] = [
  "Economics",
  "Politics",
  "Finance",
  "Technology",
  "Global Systems",
  "Energy",
  "Industry",
  "Consumer Finance",
  "Capital Markets",
  "Health Economics",
  "Labor & Skills",
  "Real Estate",
  "Food & Agriculture",
  "Transport & Logistics",
];

export function categorySlug(category: Category): string {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\s+/g, "-");
}

export function slugToCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => categorySlug(c) === slug);
}
