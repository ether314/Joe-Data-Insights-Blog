# Lane 2: new posts

## Split (chosen by the owner, 2026-12-23)

| Lane | Job |
|---|---|
| 1 | Site code, speed, SEO |
| 2 | New posts |
| 3 | Fact-check and clean up old posts |

Lane 1 reported on 2026-12-23 that the owner confirmed this split: new posts are
lane 2's alone.

## Shipping

- One pull request per batch into `master`. The owner merges and deploys.
- Lane 2 never merges and never deploys.
- **Do not deploy from git** until `humanoid-robot-platforms-compared-2026` is
  committed: it is on the live site but not in this repository.

## Rules for every new post

1. Every number comes from an official file fetched by `scripts/lane2/fetch-*.mjs`
   into `src/data/lane2/*.data.ts`. Article text interpolates those values.
2. No invented organizations, people or places; no "desk" tallies; no estimate
   without a stated method.
3. A fresh agent checks the claims against the sources before the pull request.
4. Standalone topic, never a sequel. At least 1,200 words, 6 H2s, a table and
   caveats; at least 3 chart types, 4 panels and 2 controls; 0 or 1 internal links.

## Files lane 2 owns

`src/data/lane2/**`, `src/components/visualizations/lane2/**`, `scripts/lane2/**`,
this file, and hero images for its own slugs. Shared files get small additive hooks
only. `src/data/posts.ts` mixes CRLF and LF line endings: edit it byte-preserving.

## Running it

```bash
node scripts/lane2/fetch-asteroid-passes.mjs
```

```bash
npm run build
```

In a cloud container whose Chromium is newer than the pinned Playwright:

```bash
NODE_OPTIONS="--import $PWD/scripts/lane2/use-system-chromium.mjs" node scripts/smoke-test-viz-posts.mjs
```

## State

- 2026-12-23: batch 1 (asteroid passes, earthquake counts, IRS state migration)
  submitted for review. The "nonstop" wake-up was switched off after a usage
  limit hit; all lanes share one limit, so run light.
- 2026-12-23: batch 2 (overdose deaths by state, tariff collections and refunds,
  New York noise complaints) added after the owner asked for the next batch.
- Noise data: count and group addresses, never store or publish one.
- CDC reports New York City apart from New York state; add them together.
- 2026-12-23: batch 3 (tide-gauge flood days, vehicle recall concentration,
  exoplanet discovery methods). The owner asked in the manager session that lanes
  never idle; the hourly wake-up is on again and switches off on a usage limit.
- NOAA flood counts are nested (`minCount` includes the moderate and major days).
  Pacific island gauges use lowered thresholds; do not rank them with the rest.
- Exoplanet sizes: count only transiting planets with a value, not a limit.
- 2026-12-23: batch 4, two posts (tornado ratings, park visit concentration).
  Commit a batch only after its fact-check, so the open pull request only holds
  checked work.
- Tornado rating -9 is "unrated" and belongs with EF0 for recent years.
- Before comparing years, check for sites or series that start partway through
  (the Appalachian Trail is first counted in 2025).
- 2026-12-23: batch 5, one post (flight delays by departure hour, 2025). One post
  per round while earlier pull requests wait for review.
- bts.gov, transportation.gov and ssa.gov refuse this container; do not retry.
  transtats.bts.gov works.
- The BTS Reporting Carrier file omits some regional operators (Endeavor,
  Horizon and others); the Marketing Carrier file includes them. Say which.
- 2026-12-23: batch 6, one post (commercial bank counts, FDIC). The FDIC summary
  data counts savings institutions as banks only from 2019, and their office
  counts omit head offices before then: compare branches, not offices (savings
  counts are in the SAVINGS field). MERGERS on commercial rows includes failed
  thrifts (tofail): subtract them.
- 2026-12-23: batch 7, one post (Nobel laureates' age at award, Nobel Prize API).
- 2026-12-23: batch 8, one post (Great Lakes water levels, NOAA GLERL).
- 2026-12-23: batch 9, one post (Atlantic hurricane timing, HURDAT2). Skipped
  sunspot data: SILSO is CC BY-NC and the blog's commercial status is unknown.
- 2026-12-23: batch 10, one post (Federal Register final rules). PR #3 merged;
  batches 9 and 10 are in PR #4.
- 2026-12-23: batch 11, one post (consumer product recalls), also in PR #4.
- 2026-12-23: batch 12, one post (September contract spending), also in PR #4.
- 2026-12-23: batch 13, one post (U.S. mail volume), also in PR #4.
- PR #4 (batches 9-13) merged. Batch 14: lightning deaths, PR #5.
- PR #5 (lightning) merged. Batch 15 (user asked): laser strikes, Arctic sea ice,
  degrees by field, in the next PR.
  travel.state.gov, usmint.gov and ssa.gov refuse automated fetches.
  Launch cadence was dropped: master already has orbital-launch-cadence-by-operator-2026.
  Screen new topics against every slug AND title on master plus lane 2.
- Batch 16 (hourly round): one post, household size (Census), added to the same PR
  as batch 15 while it waits.
- Batch 17 (hourly round): one post, how often Americans move (Census table A-1).
  Columns in its hero are survey years; the 1970s gap years are simply absent.
- Batch 18 (hourly round): one post, business applications (Census BFS).
  Annual totals are sums of unadjusted months.
- Batch 19 (hourly round): one post, U.S. banknotes by denomination (Federal
  Reserve tables; needs `pdftotext` for the overseas estimate).
- Batch 20 (hourly round): one post, size of new single-family homes (Census
  Characteristics of New Housing; needs LibreOffice to read the workbooks).
- Batch 21 (19:17 UTC round): one post, online share of retail sales (Census
  quarterly e-commerce; needs LibreOffice to read the workbooks).
- Batch 22 (20:17 UTC round): one post, driver's licenses by age (FHWA tables
  DL-20 and DL-220). FHWA's statistics index page refuses scripts (403); the
  table pages load.
- Batch 23 (21:17 UTC round): one post, U.S. pilot certificates (FAA Civil
  Airmen Statistics; needs LibreOffice to read the workbook).
- Batch 24 (22:17 UTC round): one post, spirits against beer (NIAAA per
  capita report and data file, TTB beer statistics; needs pdftotext and
  LibreOffice).
- Batch 25 (23:17 UTC round): one post, bankruptcy filings (U.S. Courts table
  F-2, years to September 30, 2007 to 2026; older tables use another column
  layout; needs LibreOffice).
- Batch 26 (00:17 UTC round, Dec 24): one post, heating in new homes (Census
  Characteristics of New Housing; needs LibreOffice). cdc.gov refused the
  births report (403), and the BLS API daily limit was still reached.
- Batch 27 (01:17 UTC round, Dec 24): one post, drought in 2026 (U.S.
  Drought Monitor). eia.gov refused automated requests (403). Screen topics
  against every slug, not only quoted titles: a title grep missed an existing
  post and a duplicate draft had to be discarded.
- Batch 28 (02:17 UTC round, Dec 24): one post, the 2026 wildfire season
  (National Interagency Fire Center). Its acres-by-cause table does not add to
  its annual totals in 2014 and 2020, so only fire counts by cause are used.
- Batch 29 (03:17 UTC round, Dec 24): one post, interest on the federal debt
  (Treasury Fiscal Data). Also shortened two of this lane's descriptions that
  ran over 160 characters (asteroids, earthquakes).
- PR #6 (17 posts, batches 11-29) was merged; nothing deployed by this lane.
  Batch 30 on: new pull request.
- Batch 30: one post, carbon dioxide at Mauna Loa (NOAA GML).
- Batch 31: one post, U.S. population estimates (Census Vintage 2026).
- Cloud containers: run the local check with
  `PW_EXECUTABLE_PATH=/opt/pw-browsers/chromium`.
- PR #7 (carbon dioxide, population) was merged. Batch 32 on: new pull request.
- Batch 32: one post, Great Salt Lake (USGS gauges, state 2024 plan).
- Source hosts: census.gov and noaa.gov are usable (owner, Dec 24), except
  data.census.gov and repository.library.noaa.gov. Do not retry any host that
  refuses.
- Batch 33: one post, airport checkpoint screenings (TSA daily counts).
- Batch 34: one post, federal tax refunds (IRS weekly filing statistics).
- Refused publishers: do not use bls.gov or oecd.org data through any address or copy
  (lane 3's records, `docs/lane3-refused-source-posts.md` on its branch). Check those
  records before choosing a source.
- Batch 35: corporate income tax receipts (Treasury, BEA, IRS). cbo.gov refused (403) on
  2026-12-24: do not use it. Screen topics against post titles and bodies, not only slugs.
  NIH addresses: ncbi.nlm.nih.gov refused lane 3, so leave nih.gov sources to the user's decision.
- Batch 36: household wealth by wealth group (Federal Reserve Distributional Financial
  Accounts, first release using the 2025 survey).
- Batch 37: money in 2026 House campaigns (FEC bulk files, BEA prices). Senate left out
  on purpose: different seats each cycle.
- Batch 38: executive orders since 1997 (Federal Register API; completeness checked by the
  unbroken order numbers).
- Fixed (lane 3 report): laser post showed missing altitude as missing color, because two tallies
  shared the key `unknown`. When spreading two tallies into one row, assert each still adds up.
- Store source values unrounded and round once, where shown (double rounding has slipped through twice).
- Batch 39: I bond sales (Fiscal Data, TreasuryDirect only; series starts 2018 because of an
  unexplained October 2017 figure). api.fda.gov answered 429 on 2026-12-24; not retried.
- Batch 40: gambling spending (BEA flat files, DGAMRC and its three parts). The latest-year
  lottery figure is an early estimate and is flagged in the post. www.cpsc.gov answered 403
  on 2026-12-24 (e-bike injury data); not retried.
- Batch 41: IRS audit rates (Data Book examination coverage tables, www.irs.gov).
- Per the lane manager on 2026-12-24: no new requests to bea.gov or federalregister.gov
  until the user decides whether lane 3's refusals cover them.
- Batch 42: drone sighting reports (FAA quarterly spreadsheets, www.faa.gov). The fiscal 2023
  Q1–Q3 files are at extensionless /uas/sightings-reports/fy23-qN addresses: a saved response
  that looks like a page may be a spreadsheet, so check the file type.
- Before each batch: merge `master` and read `docs/fact-check-log.md` (lane 3).
