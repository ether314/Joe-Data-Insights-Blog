# Independent check of pull request #6 (lane 2, thirteen new posts)

Checked December 23, 2026 at head `6fc4ee4`. Read only: nothing on lane 2's branch or `master` was changed.

## Result

I found no wrong headline figure or title in 12 posts. The driver's license post is unverified.

Method: figures recomputed with my own code from the publishers' files, not from lane 2's data files or fetch scripts. All thirteen thumbnails match their articles.

## Two wording points for lane 2 (judgment calls, not wrong numbers)

1. **Business applications.** "Plans to Pay Wages Stayed Flat" describes 2019 to 2025 (479,000 to 503,000). From January to November 2026, planned-wage applications were 393,145, the lowest in the series and 16% below a year earlier. The article says so; the title and thumbnail ("Payroll Plans Flat") do not.
2. **Arctic sea ice.** The article says "mid-month posts and some tools remain suspended". The center's August 19, 2026 notice says only that mid-month posts would not resume during the peak melt season, and that Ice Sheets Today stays paused. It does not say sea ice tools are still suspended.

## By post

| Post | Matched | Not checked |
| --- | --- | --- |
| Laser strikes | Yearly and January to November counts 2010–2026, monthly table, month ranking, injuries, states, FAA's stated 10,993 | Color and altitude tables |
| Arctic winter sea ice | Winter peaks, September lows and ranks, period averages, sampled months, both ties | |
| Computing degrees | All 13 fields and the totals for 2011–12 and 2023–24, older Digest rows | 2013–14 to 2019–20 rows, 2003–04 and 2008–09 values, the 8,020 one-year rise |
| Household size | Average, children and adults, size shares, living alone in 1967 and 2023 | Household types table |
| Americans moving | 7.8% low, decade averages, counts, within-county share | Longer-move rows between 1948 and 2023 |
| Business applications | Yearly and January to November totals, sectors, states | |
| $100 bills | Note counts and values, note lifespans, overseas estimate | |
| New home size | Medians, averages, regional figures and peak years | Size distribution and room features tables |
| Online share of retail | Adjusted shares, yearly dollar totals, growth 2019–2025 | Kind of business table, share without vehicles |
| 16-year-old drivers | Nothing (only that the text agrees with itself) | Everything |
| Pilot certificates | Certificates held, first-time issuances, share of women, 2025 average ages | 2001 ages, age group counts |
| Beer and spirits | Both strength methods, "lowest since 1942", barrels, brewery sizes, filer counts | |
| Bankruptcies | 2019, 2025 and 2026 totals by chapter, state chapter 13 shares, states above 2019 | 2007, 2010 and 2022 rows, 2009 business count |

Sea ice period averages for 1979–1988 came out as 16.18 and 7.00 against the article's 16.20 and 6.99, from a slightly different five-day window. The percentage falls (9% and 37%) are the same, so I do not count this as an error.

## Source access

- **Driver's licenses:** `www.fhwa.dot.gov` refused requests earlier in my audit, so I did not request it or look for the data elsewhere.
- **Census posts** (households, moving, business applications, home size, online sales): during my audit `api.census.gov` asked for a key. I did not use the API. I read the Bureau's published files on `www.census.gov` and `www2.census.gov`, which served them. If those count as the same site, treat these five as unverified by me.
- **Beer:** `www.niaaa.nih.gov` shares the `nih.gov` domain with `ncbi.nlm.nih.gov`, which refused me earlier. I treated it as a separate site.
- The winter sea ice tie was confirmed from a web search summary of NSIDC's statement; the September tie from NSIDC's own page.

## Merge

`6fc4ee4` already contains `master` at `714a519` and merges without conflicts. I did not run the build or the tests.
