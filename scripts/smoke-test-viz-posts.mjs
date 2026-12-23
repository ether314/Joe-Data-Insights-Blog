/**
 * Post-build smoke test: every visualization post must render (not stuck on loading).
 * Usage:
 *   node scripts/smoke-test-viz-posts.mjs           # test local `out/` via in-process static server
 *   node scripts/smoke-test-viz-posts.mjs --live    # test production after deploy
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { startStaticServer, stopStaticServer } from "./lib/static-server.mjs";

const root = process.cwd();
const live = process.argv.includes("--live");
const baseUrl = live
  ? process.env.SMOKE_BASE_URL || "https://ether-data-insights-blog.web.app"
  : `http://127.0.0.1:${process.env.SMOKE_PORT || 4173}`;

const POSTS = [
  {
    slug: "pit-homelessness-versus-rental-vacancy-in-large-cocs-2026",
    marker: "PIT count vs home-state rental vacancy",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "first-time-buyer-share-versus-30-year-mortgage-rates-2026",
    marker: "First-time share 21%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "motor-vehicle-theft-rates-versus-violent-crime-rates-2026",
    marker: "MV theft vs violent index",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bead-allocations-versus-fcc-unserved-locations-2026",
    marker: "BEAD dollars per unserved location by state",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "federal-firefighting-contract-aviation-hours-2026",
    marker: "Exclusive-use vs CWN hours",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "auto-insurance-cpi-versus-used-car-and-repair-prices-2026",
    marker: "Insurance vs used-car and repair indexes",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026",
    marker: "Winter loss vs almond acres",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "domestic-passenger-yield-versus-load-factor-2026",
    marker: "Yield vs load factor",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "uscis-n-400-pending-forms-versus-completions-2026",
    marker: "Headline — pending 393,563 → 648,583",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "structurally-deficient-bridges-versus-daily-traffic-2026",
    marker: "Structurally deficient bridges versus daily traffic",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "va-disability-claims-pending-versus-average-days-to-complete-2026",
    marker: "Pending vs days-to-complete",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "credit-card-interest-rates-versus-new-account-openings-2026",
    marker: "All-accounts APR 20.94%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "pet-food-and-pet-care-inflation-versus-all-items-cpi-2026",
    marker: "Pet-food and pet-care indexes vs all-items",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026",
    marker: "Streaming vs cable TV service indexes",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "high-hazard-potential-dams-without-emergency-action-plans-2026",
    marker: "High-hazard dams lacking an EAP",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "undergraduate-enrollment-versus-high-school-graduate-cohorts-2026",
    marker: "Undergrad headcount vs HS graduate cohort",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "hud-point-in-time-sheltered-versus-unsheltered-counts-2026",
    marker: "Sheltered vs unsheltered stack",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "north-america-battery-recycling-capacity-versus-ev-sales-2026",
    marker: "Recycling tons vs pack tons",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fema-major-disaster-declarations-versus-public-assistance-dollars-2026",
    marker: "Declarations vs PA dollars by fiscal year",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026",
    marker: "Heat deaths vs CONUS hot-summer footprint",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "federal-student-loan-balances-versus-borrowers-in-repayment-2026",
    marker: "39% of ED-managed dollars in repayment",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "homeownership-rate-under-thirty-five-versus-older-cohorts-2026",
    marker: "Age ladder snapshot",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cbp-southwest-land-border-encounters-versus-prior-peaks-2026",
    marker: "Monthly SW border encounters vs prior peak",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "food-at-home-cpi-versus-typical-worker-wages-2026",
    marker: "Food-at-home index vs wages",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "median-age-at-first-marriage-versus-never-married-share-2026",
    marker: "First-marriage age vs never-married share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "credit-card-90-day-delinquency-versus-revolving-balances-2026",
    marker: "Card 90+ vs revolving balances",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026",
    marker: "EV vs gasoline cents per mile",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-pet-owning-households-versus-veterinary-cpi-2026",
    marker: "Pet households vs veterinary CPI",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "airline-fares-cpi-versus-jet-fuel-prices-2026",
    marker: "Airfare index vs jet fuel",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "motor-vehicle-insurance-cpi-versus-median-weekly-earnings-2026",
    marker: "Auto-insurance index vs wage index",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "sports-admissions-cpi-versus-median-weekly-earnings-2026",
    marker: "Ticket index vs paycheck",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-caffeine-drink-disappearance-versus-beverage-cpi-2026",
    marker: "Gallons and pounds versus beverage CPI",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "coffee-and-carbonated-drink-cpi-versus-typical-wages-2026",
    marker: "Coffee vs wage index race",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "nfip-repetitive-loss-properties-versus-policies-in-force-2026",
    marker: "RL share of policies and of paid losses",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cso-communities-versus-remaining-overflow-volume-2026",
    marker: "Combined sewer overflows · communities vs volume",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "small-system-pfas-detections-versus-large-utilities-2026",
    marker: "MCL-exceeding share by system size",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "forest-service-suppression-spend-versus-fuels-acres-treated-2026",
    marker: "Suppression $ vs fuels acres",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ucmr5-systems-over-epa-pfas-mcls-2026",
    marker: "Share of systems over MCL",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "diesel-share-of-new-school-bus-deliveries-2026",
    marker: "Diesel share of new deliveries",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "vehicle-revenue-hours-versus-passenger-trips-2026",
    marker: "VRH vs UPT dual recovery",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "jail-adp-versus-property-crime-after-2019-2026",
    marker: "Headline — ADP still 10.4% below 2019; property ~4.5% below",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "issuer-count-in-municipal-distress-versus-go-ratings-2026",
    marker: "Defaulted issuers vs IG-to-junk GOs",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "aging-out-counts-versus-young-adult-housing-instability-2026",
    marker:
      "Headline — 15,379 aged out in FY2024; 26% of NYTD 21-year-olds reported homelessness in the prior two years",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "average-school-bus-age-versus-epa-clean-school-bus-awards-2026",
    marker: "Mean age vs CSB units dual axis",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "nurse-aide-turnover-versus-five-star-staffing-ratings-2026",
    marker: "Turnover vs staffing stars",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "deceased-donor-kidney-discard-versus-offer-filters-2026",
    marker: "Headline — overall nonuse 29.3% in 2024; KDPI ≥85% still ~69.5%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "state-prison-population-versus-violent-crime-rates-2026",
    marker: "Prisoners per 100k vs violent rate",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "afcars-exit-reasons-versus-median-time-in-care-2026",
    marker: "Exit mix vs median months",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "emma-defaulted-municipal-par-by-sector-2026",
    marker: "Defaulted par share by sector",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cms-pbj-hours-per-resident-day-versus-the-federal-floor-2026",
    marker: "Share below HPRD floor",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "stranded-spent-fuel-at-shutdown-reactor-sites-2026",
    marker: "Headline — 20 Group A sites, 12,310 MTU onsite",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "kidney-wait-time-versus-dsa-transplant-rates-2026",
    marker: "Median wait 61→58 months after KAS250",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "dormancy-periods-versus-escheat-inflows-2026",
    marker: "Inflow change vs reunification",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "hearing-level-allowance-rates-versus-initial-denials-2026",
    marker: "Headline — cohort gap 29.7 pp → 13.3 pp trough",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026",
    marker: "Pool 42,037 vs dry 48,926 MTiHM",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "state-unclaimed-property-holdings-versus-dollars-returned-2026",
    marker: "Holdings vs returned $",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ssa-odar-pending-hearings-versus-average-wait-months-2026",
    marker: "Headline — pending hearings 1.12M → 262k",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ntd-unlinked-trips-versus-2019-by-agency-size-2026",
    marker: "UPT index vs 2019 path",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "time-to-disposition-for-civil-jury-cases-2026",
    marker: "Headline — median 495 days to disposition",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "usps-cost-coverage-by-product-class-2026",
    marker: "Cost coverage % by class",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ncsc-civil-pending-caseload-per-judge-2026",
    marker: "Headline — median 380 pending civil",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "school-age-smoke-days-in-western-metros-2026",
    marker: "School-year USG+ days by metro",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ohio-and-mississippi-lock-age-versus-delay-hours-2026",
    marker: "Age–delay scatter cloud",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "library-operating-revenue-per-capita-by-state-2026",
    marker: "Revenue per capita spread",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "lead-pipe-replacement-pace-versus-inventory-2026",
    marker: "National stock under 2% / 5% / 10% annual clearance",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "homeschool-and-private-share-of-school-age-kids-2026",
    marker: "Non-public share of school-age",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "usace-lock-unavailability-versus-barge-tonnage-2026",
    marker: "USACE LPMS · lock hours vs barge tons",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "epa-pm2-5-smoke-days-versus-population-2026",
    marker: "Person-days unhealthy AQI",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "nces-public-enrollment-change-by-state-2026",
    marker: "Enrollment % change 2019–24",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "usps-first-class-decline-versus-shipping-packages-2026",
    marker: "Piece mix vs revenue mix",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "epa-lead-service-line-unknown-share-by-state-2026",
    marker: "EPA LCRR inventories · unknown-material share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "imls-library-visits-versus-electronic-circulation-2026",
    marker: "Visits vs e-circ index",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "hospital-charity-care-versus-collection-suits-2026",
    marker: "Suits per charity-care dollar",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cheap-metro-rent-convergence-2026",
    marker: "Burden-share gap narrowing",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "medical-collections-on-consumer-credit-reports-2026",
    marker: "Medical share of collections — 57%→36%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-farmland-values-usda-nass-2026",
    marker: "USDA NASS Land Values · regional cropland & pasture",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "job-switcher-premium-across-cohorts-2026",
    marker: "Switcher−stayer premium",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cash-rents-versus-land-prices-by-state-2026",
    marker: "Headline — U.S. cropland yield",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "coverage-gaps-in-gig-and-small-firm-work-2026",
    marker: "Offer-rate gap by firm type",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "survival-curves-of-pandemic-era-startups-2026",
    marker: "One-year survival share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "credit-outcomes-of-gig-dependent-households-2026",
    marker: "Delinquency gap vs W-2 — 2.8 pp",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "remote-sales-tax-collection-after-wayfair-2026",
    marker: "Remote-collection share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "health-insurance-coverage-gaps-census-2026",
    marker: "Working-age uninsured — Texas 21.6%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "state-sales-tax-base-erosion-2026",
    marker: "Base leak to services",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "high-propensity-applications-vs-employer-firms-2026",
    marker: "Business formation applications",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "uninsurance-by-state-after-medicaid-unwinding-2026",
    marker: "Uninsured-rate change after unwinding",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cropland-values-versus-farm-incomes-2026",
    marker: "Headline — $/acre vs income index",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "investor-home-purchases-vs-first-time-buyers-2026",
    marker: "Investor % of closings vs first-time buyers",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "state-sales-tax-bases-vs-the-service-economy-2026",
    marker: "Headline — Taxable share of consumption",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "platform-earnings-swings-and-household-reliance-2026",
    marker: "Month-over-month platform earnings swing",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "real-wage-growth-by-wage-quintile-2026",
    marker: "Quintile real growth spread",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "rent-burden-share-of-renter-income-2026",
    marker: "Renters above 30% of income",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "rural-hospital-closures-and-drive-times-2026",
    marker: "Added drive minutes post-closure",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "newspaper-employment-vs-hedge-fund-ownership-2026",
    marker: "Newsroom jobs vs ownership",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "subsidy-cost-per-converted-apartment-2026",
    marker: "Public $ per converted unit",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "catalogued-orbital-debris-growth-2026",
    marker: "Catalogue grew — but active sats grew faster",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "oecd-strike-days-per-1-000-employees-2026",
    marker: "Days not worked per 1,000",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "trade-wages-versus-college-majors-2026",
    marker: "Wage gap at 10 years",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "local-police-fire-plan-underfunding-2026",
    marker: "Local police / fire · funded-ratio gap",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-road-deaths-vs-vehicle-stock-2026",
    marker: "Deaths per 100k vs vehicles",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "reinsurance-rate-on-line-vs-residual-take-up-2026",
    marker: "RoL vs residual take-up",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "social-housing-stock-share-in-oecd-2026",
    marker: "Social rental % of dwellings",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "contract-renewal-season-vs-spot-divergence-2026",
    marker: "Spot–contract spread peak",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "medicare-part-d-glp-1-diabetes-spending-2026",
    marker: "GLP-1 share of Part D spend",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "rail-headcount-after-precision-scheduling-2026",
    marker: "Headcount vs dwell inflection",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "blast-furnace-vs-eaf-steel-by-country-2026",
    marker: "Heavy materials · steel route mix",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "egg-price-shocks-and-pass-through-2026",
    marker: "Wholesale-to-retail lag",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "generic-price-declines-versus-manufacturer-exits-2026",
    marker: "Price decline vs exit lag",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-nevi-corridor-gaps-2026",
    marker: "Unqualified AFC miles",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-childcare-price-vs-women-s-prime-age-lfp-2026",
    marker: "CPI childcare vs LFP",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "electrician-and-plumber-age-cohorts-2026",
    marker: "Near-retirement share by state",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ransomware-payments-vs-uninsured-losses-2026",
    marker: "Insured share of ransomware loss",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "biologically-unsustainable-stocks-share-2026",
    marker: "Unsustainable stock %",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "instant-domestic-rails-vs-swift-for-retail-2026",
    marker: "Headline — rail share of retail FX",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "rare-disease-trial-desert-map-2026",
    marker: "Rare-disease trials per million",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-5g-auction-proceeds-vs-coverage-2026",
    marker: "$ per MHz-pop vs coverage",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-crushed-stone-vs-construction-put-in-place-2026",
    marker: "Headline — tonnage vs real CIP",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "orbital-launch-cadence-by-operator-2026",
    marker: "Operator launch share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-housing-permits-vs-household-formation-2026",
    marker: "units authorized per net new household",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-cyber-insurance-premiums-vs-incurred-losses-2026",
    marker: "Premium raced ahead of losses",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-counties-with-no-local-news-outlet-2026",
    marker: "Counties with 0–1 local news outlets",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "alliance-capacity-share-on-transpacific-2026",
    marker: "Top-alliance TEU share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "four-firm-beefpacking-share-2026",
    marker: "Headline — fed CR4 81%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "women-and-men-in-apprentice-trades-2026",
    marker: "Female share by trade",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "office-vacancy-versus-conversion-pipelines-2026",
    marker: "Converted units per vacant sq ft",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "hospital-system-clout-vs-commercial-prices-2026",
    marker: "Hospital clout · commercial prices",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "institutional-share-of-single-family-rentals-2026",
    marker: "Atlanta · 27.9% of SFR stock",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "trucking-spot-rates-versus-carrier-exits-2026",
    marker: "Revocations per rate trough",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "employer-coverage-of-glp-1-weight-loss-drugs-2026",
    marker: "GLP-1 employer coverage · Rx spend tilt",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "farm-share-of-the-food-dollar-2026",
    marker: "Headline — USDA ERS Food Dollar",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-cattle-herd-at-seventy-year-lows-2026",
    marker: "Food & agriculture · cattle–beef squeeze",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-generic-sterile-injectable-shortages-2026",
    marker: "Sterile injectables · shortage share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "freight-rail-velocity-versus-shipper-rates-2026",
    marker: "Velocity vs revenue per carload",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "registered-apprenticeships-vs-trades-retirements-2026",
    marker: "Apprenticeship pipelines · entrants per retirement",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "plasma-center-density-vs-poverty-2026",
    marker: "Plasma · density vs poverty",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ogallala-aquifer-saturated-thickness-decline-2026",
    marker: "High Plains · saturated-thickness change",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "veterinary-antibiotic-sales-vs-human-use-2026",
    marker: "Metric clash · mg/PCU vs DDD",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "single-owner-subsea-cable-risk-2026",
    marker: "Single-owner subsea cable risk — ownership of new km",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "corn-and-soybean-export-chokepoints-2026",
    marker: "Staple crop markets · corn & soybean export chokepoints",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-work-stoppage-idleness-versus-union-density-2026",
    marker: "Organized labor · idle days vs coverage",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-state-pension-funded-ratios-2026",
    marker: "State pensions · funded ratios & UAAL",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "admitted-homeowners-insurers-exiting-coastal-states-2026",
    marker: "Admitted HO premium → residual markets",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-traffic-deaths-per-vmt-vs-peer-countries-2026",
    marker: "US traffic deaths per VMT vs peer countries — road-safety lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "endowment-payout-vs-tuition-dependence-2026",
    marker: "Higher-ed endowments · payout vs tuition",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "oecd-childcare-costs-versus-total-fertility-2026",
    marker: "OECD childcare costs vs total fertility - family-policy lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "cement-clinker-process-emissions-by-country-2026",
    marker: "Heavy materials · clinker process CO₂",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "colorado-river-compact-vs-actual-flows-2026",
    marker: "Colorado River · compact vs actual flows",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "public-dc-fast-chargers-vs-ev-stock-2026",
    marker: "Public DC fast chargers · BEV stock coverage",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "spot-container-freight-vs-blank-sailings-2026",
    marker: "SCFI vs blank-sail %",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "correspondent-banking-corridor-retreat-2026",
    marker: "Active correspondent corridors",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-atc-delay-minutes-by-cause-2026",
    marker: "US ATC delay minutes by cause — aviation ops lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "construction-sand-extraction-and-trade-2026",
    marker: "Construction aggregates · sand extraction & trade",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "who-glass-bloodstream-resistance-2026",
    marker: "WHO GLASS bloodstream resistance — resistant isolate share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fao-capture-vs-aquaculture-tonnage-2026",
    marker: "FAO capture vs aquaculture tonnage",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "pivotal-trial-sites-by-country-2026",
    marker: "Top-3 country site share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-share-of-global-source-plasma-2026",
    marker: "Source plasma · fractionation feedstock",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-geography-2026",
    marker: "Measurement & science — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-geography-2026q3",
    marker: "Chokepoint commodities — Q3 2026 geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-geography-2026q3",
    marker: "AI capex & spend — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "migration-humanitarian-concentration-2026q3",
    marker: "Migration & humanitarian — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-geography-2026",
    marker: "Adaptation economics — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-geography-2026q3",
    marker: "Demographic cash flows — Q3 geography vintage",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-plumbing-concentration-202608",
    marker: "Fiscal plumbing — Aug 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-geography-2026q3",
    marker: "Q3 2026 geography lens · growth · trade · prices",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "energy-systems-concentration-202608",
    marker: "Top-1 still 33.2%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-supply-chain-geography-2026",
    marker: "Where tool dollars, wafer seats, and design HQs land on the map",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-geography-2026",
    marker: "AI financing — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-intensity-concentration-202608",
    marker: "Capex intensity — late-Aug concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-geography-202608",
    marker: "Fiscal & industrial policy — Aug 202608 geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bank-commercial-credit-concentration-2026q3",
    marker: "Bank & commercial credit — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-geography-2026",
    marker: "Growth, trade & prices — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-geography-2026",
    marker: "Institutions & governance — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-concentration-202608",
    marker: "Adaptation economics — Aug 608 concentration lock",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-geography-2026",
    marker: "Where tokens, sites, and capacity land on the map",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-geography-2026",
    marker: "Consumer finance — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-geography-2026",
    marker: "Chokepoint commodities — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "migration-humanitarian-concentration-2026",
    marker: "Migration & humanitarian — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-geography-2026",
    marker: "AI capex & spend — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-concentration-202608",
    marker: "Measurement & science — August 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-plumbing-concentration-2026q3",
    marker: "Fiscal plumbing — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-geography-2026",
    marker: "Demographic cash flows — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-supply-chain-concentration-202608",
    marker: "Semiconductor supply chain — August 202608 Mid-Year concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-geography-2026q3",
    marker: "Fiscal & industrial policy — Q3 geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-power-grid-concentration-202608",
    marker: "AI power & grid — late-Aug 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "energy-systems-concentration-2026q3",
    marker: "Energy systems — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-intensity-concentration-2026q3",
    marker: "Capex intensity — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-concentration-202608",
    marker: "Top-1 channel holds",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-concentration-202608",
    marker: "Growth, trade & prices — August 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-concentration-202608",
    marker: "August 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bank-commercial-credit-concentration-2026",
    marker: "Bank & commercial credit — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "industrial-robotics-concentration-202608",
    marker: "Industrial robotics — Aug 202608 dual-ledger concentration",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-concentration-2026q3",
    marker: "Adaptation economics — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-concentration-202608",
    marker: "AI compute demand — Aug 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-concentration-202608",
    marker: "AI capex & spend — 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "migration-humanitarian-update-202608",
    marker: "FTS Top-1 is 23% — hosts still hold 68%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-concentration-202608",
    marker: "Chokepoint commodities — Aug 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-concentration-202608",
    marker: "Consumer finance — Aug 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-plumbing-concentration-2026",
    marker: "Fiscal plumbing — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-concentration-2026q3",
    marker: "Measurement & science — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-supply-chain-concentration-2026q3",
    marker: "Vintage delta — mid-window concentration → Q3 / Mid-Year refresh",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-power-grid-concentration-2026q3",
    marker: "AI power & grid — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-geography-2026",
    marker: "Fiscal & industrial policy — geography lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-concentration-2026q3",
    marker: "Growth, trade & prices — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-concentration-202608",
    marker: "Demographic cash flows — Aug 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "energy-systems-concentration-2026",
    marker: "Energy systems — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bank-commercial-credit-update-202608",
    marker:
      "Aug vintage · CMBS delinq up / special servicing down · hard maturities",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-concentration-2026q3",
    marker: "Institutions & governance — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "industrial-robotics-concentration-2026q3",
    marker: "Industrial robotics — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-concentration-2026q3",
    marker: "AI financing — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-concentration-2026",
    marker: "Adaptation economics — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "heavy-industrial-capacity-update-2026q3",
    marker: "China H1 steel share 53.7%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-concentration-2026q3",
    marker: "Chokepoint commodities — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-concentration-2026q3",
    marker: "AI compute demand — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-concentration-2026q3",
    marker: "Consumer finance — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-power-grid-update-202608",
    marker: "Vintage delta — Q3 Gartner/Electricity → Mid-Year Update + LBNL Queued Up",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-supply-chain-concentration-2026",
    marker: "Semiconductor supply chain — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-intensity-concentration-2026",
    marker: "Capex intensity — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-concentration-202608",
    marker: "Fiscal & industrial policy — Aug 202608 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-concentration-2026",
    marker: "Measurement & science — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-plumbing-update-202608",
    marker: "Fiscal plumbing — late-Aug 202608 vintage delta",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-concentration-2026q3",
    marker: "Demographic cash flows — Q3 2026 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-concentration-2026q3",
    marker: "AI capex & spend — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-concentration-2026",
    marker: "Growth, trade & prices — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-concentration-2026q3",
    marker: "Fiscal & industrial policy — Q3 concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "migration-humanitarian-update-2026q3",
    marker: "Coverage jumped +16pp — people stock still carried",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-concentration-2026",
    marker: "Demographic cash flows — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-concentration-2026",
    marker: "AI compute demand — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bank-commercial-credit-update-2026q3",
    marker: "Q3 vintage · July SLOOS + Trepp CMBS vs Aug update",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-concentration-2026",
    marker: "Consumer finance — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-intensity-update-202608",
    marker: "Vintage delta — Q3’26 mid-guide → late-Aug 202608",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-supply-chain-update-202608",
    marker: "Vintage delta — Q3 CoWoS tracker → Aug Mid-Year back-end cut",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-update-202608",
    marker: "Aug 202608 vintage · vs Q3 hard-data check",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "energy-systems-update-202608",
    marker: "August 2026 vintage · IEA Electricity Mid-Year Update vs Ember/WEI lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-concentration-2026",
    marker: "AI financing — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-concentration-2026",
    marker: "Chokepoint commodities — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-plumbing-update-2026q3",
    marker: "Fiscal plumbing — Q3 vintage delta",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-concentration-2026",
    marker: "AI capex & spend — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-update-202608",
    marker: "China domestic R&D +8.1%; intensity 2.80%; AI patents ~75%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-concentration-2026",
    marker: "Fiscal & industrial policy — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "migration-humanitarian-update-2026",
    marker: "First decade decline — hosts still carry the ledger",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-concentration-2026",
    marker: "Institutions & governance — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "heavy-industrial-capacity-update-2026",
    marker: "Asia ship trio slips to 91%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-update-202608",
    marker: "Aug 202608 vintage delta — Q3 H1 rebound → T12M soft + real −8.3%",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "industrial-robotics-concentration-2026",
    marker: "Industrial robotics — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bank-commercial-credit-update-2026",
    marker: "Vintage update · YoY vs research map",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-plumbing-update-2026",
    marker: "Fiscal plumbing — vintage delta",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-update-202608",
    marker: "Aug 202608 vintage · vs Q3 theme print",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-update-202608",
    marker: "Vintage delta — Q3 2026 site ledger",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-intensity-update-2026q3",
    marker: "Vintage delta — Aug intensity update",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-update-2026q3",
    marker: "Hard-data check — Jul 2026 IMF baseline",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-supply-chain-update-2026q3",
    marker: "Vintage delta — Aug WWSEMS Q1 update → Q3 CoWoS tracker",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-update-202608",
    marker: "Vintage delta — Q3 2026 flow print",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-update-202608",
    marker: "Vintage delta — OECD $34.7B (2024) → MDB LMIC $35B (2025, +31% YoY)",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-power-grid-update-2026q3",
    marker: "Vintage delta — Key Questions Apr 2026 → Gartner Jun 2026",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-update-202608",
    marker: "202608 vintage delta — mid-Q3",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-update-202608",
    marker: "Vintage delta — IEA GCMO 2026 / Q3 midstream → Pink Sheet Aug 2026 (Jul monthly)",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-update-202608",
    marker: "87 Days to IMF Consent",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-update-202608",
    marker: "Vintage change (counts / percentage points)",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "energy-systems-update-2026q3",
    marker: "Renewables overtake coal in electricity",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "industrial-robotics-update-202608",
    marker: "August 2026 vintage · A3 North America orders vs IFR prelim lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-update-2026q3",
    marker: "Vintage delta — AGR 2025 / UNEP $26B → OECD May 2026 $34.7B",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-update-2026q3",
    marker: "PPP overtake gap narrows to 0.3 pp",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "heavy-industrial-capacity-research-2026",
    marker: "Yards, dry docks, and the forge base",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-update-2026q3",
    marker: "Q3 vintage delta — Aug Banxico 2025 update → Banxico June 2026",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-update-2026q3",
    marker: "Vintage delta — MCS 2026 update / secondary midstream → IEA GCMO 2026",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-update-2026q3",
    marker: "Q3 vintage update · vs Aug update print",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "industrial-robotics-update-2026q3",
    marker: "Q3 vintage delta — IFR prelim 2025 vs WR 2025 update",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-update-2026q3",
    marker: "Vintage delta — Aug mid-year",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-power-grid-update-2026",
    marker: "Vintage delta — Energy and AI research → Key Questions 2026",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-update-2026q3",
    marker: "Q3 vintage delta — Aug post-Q2",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-update-2026q3",
    marker: "Vintage change (percentage points / counts)",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-update-2026q3",
    marker: "Vintage delta — Aug 2026 update",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-update-2026q3",
    marker: "Q3 vintage delta — Oct 2025",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-update-2026",
    marker: "Vintage update · vs research print",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-update-2026",
    marker: "Vintage delta — MCS 2025 / 2024e → MCS 2026 / 2025e",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "energy-systems-update-2026",
    marker: "Renewables lead TES growth outside a recession",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "industrial-robotics-update-2026",
    marker: "Industrial robot installations — IFR World Robotics 2025 update",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-update-2026",
    marker: "Vintage delta — AGR 2024 research → AGR 2025",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-update-2026",
    marker: "Vintage delta — Brief 41 → Banxico 2025",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-update-2026",
    marker: "China overtakes the US on PPP R&D share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-update-2026",
    marker: "Vintage delta — research stock",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-plumbing-research-2026",
    marker: "Fiscal plumbing — trust funds",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "commercial-aircraft-final-assembly-geography-2026",
    marker: "Assembly-line share by final-assembly site",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-update-2026",
    marker: "Vintage change (percentage points / counts)",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-update-2026",
    marker: "Vintage delta — Jul research",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-update-2026",
    marker: "Vintage delta — Jul research",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-update-2026",
    marker: "Vintage delta — Jul research",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-update-2026",
    marker: "Vintage delta — Apr 2026 WEO",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bank-commercial-credit-research-2026",
    marker: "Bank & commercial credit — Fed · FDIC · CMBS",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-power-grid-concentration-2026",
    marker: "AI power & grid — concentration lens",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-supply-chain-update-2026",
    marker: "Vintage delta — Jul research",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-intensity-update-2026",
    marker: "Vintage delta — Jul research",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "consumer-finance-markets-research-2026",
    marker: "Consumer finance & household balance sheets — BEA · NY Fed · Z.1",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "energy-systems-research-2026",
    marker: "How countries source, mix, and trade energy",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "adaptation-economics-research-2026",
    marker: "Adaptation economics — who pays before policy catches up",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "chokepoint-commodities-research-2026",
    marker: "Where supply is thin",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "geopolitics-institutions-research-2026",
    marker: "Who holds the keys: voting power vs economic weight",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-shipbuilding-gt-delivery-concentration-2026",
    marker: "Global shipbuilding · GT deliveries",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "copper-mine-vs-refinery-geography-2026",
    marker: "Copper mine vs refinery geography",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "demographic-cash-flows-research-2026",
    marker: "Demographic cash flows — age, migration, and money",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "measurement-science-research-2026",
    marker: "Where progress is funded and published",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-tax-expenditure-catalog-2026",
    marker: "Tax expenditures as % of GDP",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "migration-humanitarian-research-2026",
    marker: "Record displacement, collapsing coverage",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "fiscal-industrial-policy-research-2026",
    marker: "Jurisdiction coverage: who is intervening?",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-power-grid-research-2026",
    marker: "AI power & grid — IEA global frame",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-financing-research-2026",
    marker: "Hyperscaler IG bond issuance vs debt share of capex",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "china-fiscal-revenue-all-budgets-2024",
    marker: "Granular Revenue by Line Item",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-ai-data-center-build-tracker",
    marker: "Tracked sites",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "china-us-india-gdp-30-years",
    marker: "The Great Divergence",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-industrial-subsidies-vs-tariffs-30-years",
    marker: "Total market support vs customs duties",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-brokerage-fintech-investing-bonuses",
    marker: "programs",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ccp-nomenklatura-hierarchy-2026",
    marker: "Politburo",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-electricity-generation-mix-2024",
    marker: "Generation mix by source",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-refugee-hosting-burden-2024",
    marker: "Hosting burden by country",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-gpu-packaging-memory-bottleneck-2025",
    marker: "CoWoS packaging",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "major-ai-brands-token-consumption-2022-2026",
    marker: "June 2026 provider comparison",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "deflationary-growth-economies-2025",
    marker: "GDP growth vs CPI deflation",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-last-mile-delivery-robotics-2026",
    marker: "Fleet size by company",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "goldman-sachs-ai-capex-chips-data-centers-2027-2028",
    marker: "Baseline AI capex by layer",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-social-security-trust-fund-depletion-path-2026",
    marker: "Trust fund reserves path 2025",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-intensity-research-2026",
    marker: "Capex intensity trajectory",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-capex-spend-research-2026",
    marker: "Big-5 hyperscaler capex stack",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "global-remittance-corridors-2026",
    marker: "Estimated bilateral corridors",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "phosphate-fertilizer-export-dependence-2026",
    marker: "Top-3 exporter share",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "us-billion-dollar-weather-disasters-2026",
    marker: "Adaptation economics",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "natural-graphite-mine-concentration-2024",
    marker: "natural graphite",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "bank-loan-chargeoffs-2026",
    marker: "Charge-off",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "irena-renewable-capacity-record-2024",
    marker: "renewable",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "oecd-dac-oda-first-drop-2024",
    marker: "OECD DAC ODA",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "money-market-funds-vs-deposits-2026",
    marker: "money market",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "commercial-aircraft-final-assembly-2025",
    marker: "Final-assembly",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "macro-growth-trade-research-2026",
    marker: "Growth, trade & prices",
    forbidden: "Loading interactive charts",
  },
  {
    slug: "ai-compute-demand-research-2026",
    marker: "Who owns AI compute",
    forbidden: "Loading interactive charts",
  },
];

async function smokePost(page, { slug, marker, forbidden }) {
  const path = live ? `/blog/${slug}` : `/blog/${slug}.html`;
  const url = `${baseUrl}${path}`;
  const consoleErrors = [];
  const pageErrors = [];

  page.removeAllListeners("console");
  page.removeAllListeners("pageerror");
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));

  await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  await page.getByText(marker, { exact: false }).first().waitFor({ timeout: 25000 });

  // Static export SSR can paint the marker before client Suspense finishes; wait for
  // the loading fallback to clear so we do not false-fail on hydration races.
  await page
    .getByText(forbidden, { exact: false })
    .first()
    .waitFor({ state: "hidden", timeout: 20000 })
    .catch(() => {});

  const stuck = await page.getByText(forbidden, { exact: false }).isVisible().catch(() => false);

  const relevantConsole = consoleErrors.filter(
    (e) =>
      !e.includes("404") &&
      !e.includes("Failed to load resource") &&
      !e.includes("metamask") &&
      !e.includes("ObjectMultiplex"),
  );

  return { slug, url, stuck, pageErrors, consoleErrors: relevantConsole };
}

async function main() {
  if (!live) {
    const outDir = path.join(root, "out");
    if (!fs.existsSync(outDir)) {
      console.error("Γ£ù Missing out/ ΓÇö run npm run build first");
      process.exit(1);
    }
  }

  // Lane posts (lanes/register-post.mjs) keep their markers in their own file.
  const laneMarkers = path.join(root, "src/content/smoke-markers.json");
  const lanePosts = fs.existsSync(laneMarkers)
    ? JSON.parse(fs.readFileSync(laneMarkers, "utf8"))
    : [];
  // SMOKE_ONLY=slug-a,slug-b checks just those posts.
  const only = (process.env.SMOKE_ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
  const targets = [
    ...lanePosts.map((p) => ({ ...p, forbidden: "Loading interactive charts" })),
    ...POSTS,
  ].filter((p) => only.length === 0 || only.includes(p.slug));
  if (targets.length === 0) {
    console.error(`No smoke targets match SMOKE_ONLY=${process.env.SMOKE_ONLY}`);
    process.exit(1);
  }

  let server;
  if (!live) {
    const port = Number(process.env.SMOKE_PORT || 4173);
    server = await startStaticServer(path.join(root, "out"), port);
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PW_EXECUTABLE_PATH || undefined,
  });
  const page = await browser.newPage();
  // AdSense / GTM occasionally throw opaque pageerrors (e.g. "int64") unrelated to viz.
  await page.route("**/*", (route) => {
    const u = route.request().url();
    if (
      /googlesyndication|pagead2|doubleclick|googletagmanager|google-analytics|adsbygoogle|fundingchoicesmessages/i.test(
        u,
      )
    ) {
      return route.abort();
    }
    return route.continue();
  });

  let failed = 0;
  try {
    for (const post of targets) {
      const result = await smokePost(page, post);
      const ok =
        !result.stuck && result.pageErrors.length === 0 && result.consoleErrors.length === 0;

      console.log(ok ? "Γ£ô" : "Γ£ù", post.slug);
      if (result.stuck) {
        console.log("  Dashboard stuck on loading spinner");
        failed++;
      }
      if (result.pageErrors.length) {
        console.log("  Page errors:");
        for (const e of result.pageErrors) console.log("   ", e.slice(0, 300));
        failed++;
      }
      if (result.consoleErrors.length) {
        console.log("  Console errors:");
        for (const e of result.consoleErrors) console.log("   ", e.slice(0, 300));
        failed++;
      }
    }
  } finally {
    await browser.close();
    await stopStaticServer(server);
  }

  if (failed > 0) {
    console.error(`\n${failed} smoke test failure(s).`);
    process.exit(1);
  }
  console.log(`\nAll ${targets.length} visualization posts passed smoke test (${live ? "live" : "local"}).`);
}

main().catch((err) => {
  if (String(err).includes("Executable doesn't exist")) {
    console.error("Playwright browsers missing. Run: npx playwright install chromium");
  } else if (err.name === "TimeoutError") {
    console.error("Smoke test timed out ΓÇö dashboard likely stuck on loading or JS error.");
    console.error("Debug: npx tsx scripts/test-all-costs.ts && node scripts/debug-smoke.mjs");
    console.error(err.message);
  } else {
    console.error(err);
  }
  process.exit(1);
});
