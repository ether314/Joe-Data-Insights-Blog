# What deploying current `master` would change

December 24, 2026. Compares `79856ad` ("the live site's source as of 2026-11-17") with `master` at `d95d378` (pull request 6 and lane 1's branch merged). The live site itself was not opened, so anything else put there after November 17 without being committed would also be lost.

## Lost unless you act first

**`humanoid-robot-platforms-compared-2026`** is on the live site but not in the repository. Its page would stop existing. `recovered/` holds a backup of the built page, not its source, and it is not published. Commit the article, or decide to drop it, before deploying. See also `lane3-review-humanoid.md` (six errors) and `lane3-humanoid-corrected-copy.md`.

The public fact-check audit page is also gone; lane 1 records that you asked for that.

## Posts

| | Count |
| --- | --- |
| Posts in the baseline | 341 |
| Existing posts that stay live (154 edited, 6 unchanged) | 160 |
| New posts | 38 |
| **Live after deploy** | **198** |
| Withdrawn: the URL shows a notice with the reason, is left out of listings and is marked noindex | 47 |
| Redirected (301): 132 merged duplicates and 2 others, into 22 live posts | 134 |

Redirects are in `firebase.json`; all their destinations are live posts. Withdrawals and their evidence are in `fact-check-log.md`.

## The 17 posts added by pull request 6

All were fact-checked before the merge (`lane3-review-pr6.md`): Americans moving, Arctic sea ice, household size, business bankruptcies, computing degrees, drought, teen driver's licenses, heat pumps, federal debt interest, laser strikes, $100 bills, new home size, online retail, business applications, spirits and beer, pilot certificates and wildfires.

## Largest corrections (what the live site says now, then what it would say)

**Conclusion reversed or gone**
- Trade pay: electricians out-earn biology majors by $12,800 (modeled) → biology graduates out-earn electricians by about $10,900.
- School buses: average age fell to 8.3 years → it rose to 8.5.
- Soft drinks: prices trailed pay (the series used was beer) → they rose faster.
- Car insurance: still rising in 2026 → prices fell.
- Freight rail: yard dwell rose about 4.7 hours by 2019 → it fell from 2017 to 2019.
- Police and fire pensions: a 30-point funding gap with teacher plans → no such gap.
- Jail and property crime: jail recovery lagged → 87% of 2019 against 85%.

**Numbers far off**
- Services taxed by the middle state: 40 → 63.
- U.S. strike days per 1,000 employees, 2024: 12 → 21.
- Cement emissions index for 2023 (1990 = 100): 214, where the dataset gives 315 → the index is no longer shown.
- Institutional share of single-family rentals, nationally: 10.7% → about 3%.
- Amazon 2025 capital spending: $104B → $132B.
- U.S. share of world plasma: 68% of source plasma, unsupported → about 65% of plasma for medicines, from a market researcher's figures.
- Foreign aid since 1946: $3.76 trillion, without South Vietnam → $3.92 trillion.

Sixty-six headlines have different figures. Some are newer data rather than errors; each post's own note says which changes were corrections.

## Site changes from lane 1

Smaller images and less JavaScript, fonts served from the site, an RSS feed at `/feed.xml`, accessibility and search-preview fixes, security headers, and Next.js 16.2.12. Nothing has been tried on Firebase itself. `lane-1-summary.md` lists the risks and what to check by eye after deploying.

## Other effects

- The charts were rebuilt around current posts: 149 visualization files removed, 40 added, 140 changed.
- Long search descriptions on older posts were shortened, and 13 withdrawal notices reworded.
- On December 24, a fresh install of `d95d378` built and passed the link and redirect check (273 pages, 7,771 internal links, 138 redirects), the smoke test (196 chart posts) and the homepage checks.
- Run `npm ci` first. Publishing is `npm run deploy:firebase`; merging does not publish.
