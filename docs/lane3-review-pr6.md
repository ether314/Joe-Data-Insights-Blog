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

## Fourteenth post: heat pumps in new houses (head 819f4af)

Checked December 24, 2026. Read-only toward the pull request; not built or tested.

**No wrong figures found.** `census.gov` was not requested: `data.census.gov` had refused a request that day, and the rule now covers other hosts of the same site. So nothing here is checked against the Bureau's own files.

Matched against independent reporting of the Census tables ([The HVAC Brief](https://thehvacbrief.com/heat-pumps-in-new-homes/), and [NAHB](https://eyeonhousing.org/2026/12/hvac-in-new-construction-in-2025/) for context): 2025 heat pump 48% and furnace 49%; 2000, 2021 to 2024 national shares; electric 56% and gas 42%; the 1974 to 1985 and 2023 onward electric lead; all four regions in 2025 and the West and Midwest trends; fuel by equipment (77/23 and 91/9); apartments 52% heat pump, 78% electric and the four regional heat pump shares. The California code date matches the [Energy Commission page](https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards/2022-building-energy-efficiency). The sums in the data file and the picture agree.

**Not verified:** that the Census category counts only ducted central units (and so leaves out mini-splits); apartment furnace share and apartment and regional standard errors; several older table values (1985, 2010).

**Two suggestions, neither a wrong figure:**

1. "The rise was already visible in 2022" (West, 17% to 25%) reads more firmly than the post's own standard error of about 9 points for the West allows. Suggest "the figure was already higher in 2022, 25%, though that change is within the margin of error".
2. NAHB reported on December 7 that heat pumps **overtook** forced air in 2025 (49% to 47% of homes **started**), and trade news repeated it. The post counts homes **completed** and does not mention this, and its "next headline" section says such claims usually mean equipment shipments. One sentence on starts versus completions would stop it looking contradicted.

## Fifteenth post: drought in the lower 48 (head 5203ecf)

Checked December 24, 2026. Read-only toward the pull request; not built or tested.

**No errors found.** All 1,407 national weeks and all 48 state figures in the data file match my own download from the Drought Monitor's data service. The rank (second to 2022), yearly means, extreme-drought comparison, state counts, West comparison and keypoints were recomputed and agree. The credit line matches the [permission page](https://droughtmonitor.unl.edu/About/Permission.aspx). Both heat pump suggestions are fixed.

**Notes, none a wrong figure:**

1. Maps come out on Thursdays, so the December 22 map is due on December 24, the post's date. Re-running the script will trip the post's own check that the series ends December 15; the "latest" wording then needs updating.
2. The picture's headline, "Half the Lower 48 in Drought", reads as current, while the latest figure is 32.7%. Suggest adding "in 2026".
3. The theme is `measurement-science`, which looks unrelated and may affect related links.

## Wildfire post (`wildfires-burned-9-5-million-acres-in-2026`, head 114806c), checked December 24, 2026

Downloaded the four NIFC pages the post cites and compared them with `wildfire.data.ts`: all 43 annual rows, the 11 same-date rows, the stated 2016–2025 average and the 2015–2025 cause counts match exactly. The computed statements, footnotes (no official data before 1983, 2004 excludes North Carolina state lands), acres-by-cause gaps (2014 17% short, 2020 23% over) and hero picture agree. **No wrong figures.**

One omission to fix: the period table runs 1985–1994, 1995–2004, 2005–2014, 2016–2025, so **2015 is left out** without saying so. It is the largest year in the series (10,125,149 acres). Four back-to-back decades ending in 2025 keep the conclusion:

| Years | Average fires a year | Average acres a year | Acres per fire |
| --- | --- | --- | --- |
| 1986–1995 | 72,869 | 2.9 million | 40 |
| 1996–2005 | 78,172 | 5.5 million | 70 |
| 2006–2015 | 73,277 | 7.0 million | 95 |
| 2016–2025 | 63,405 | 7.0 million | 111 |

The key point would then read "40 in 1986–1995, 111 in 2016–2025", and the sentence about where the comparison starts needs the new year.

## Debt interest post (`interest-on-us-debt-topped-one-trillion-in-fiscal-2026`, head 6ae594d), checked December 24, 2026

Downloaded interest expense, average rates, debt to the penny, Monthly Treasury Statement tables 1 and 9 and MSPD table 1 from Treasury's Fiscal Data API. All 16 fiscal-year rows, the two-month year-to-date figures and all 1,242 rate values match `interest.data.ts`. The computed statements agree, and the "excluding TIPS and floating-rate notes" label checks out against the outstanding amounts.

**One wrong statement.** Under "How to read a debt headline": "public issues, the total including government accounts, or net interest in the budget. They differ by hundreds of billions of dollars." In fiscal 2026 public issues were $1,068.5 billion and net interest (MTS table 9) was $1,051.8 billion, about $17 billion apart. Only the total, $1,360.4 billion, is hundreds of billions away. Suggested: "Adding government accounts puts about $292 billion on top. Net interest in the budget, $1.05 trillion in fiscal 2026, happens to land close to the public-issues figure."

**Wording to fix.** The title ("Publicly Held U.S. Debt") and hero picture ("publicly held U.S. debt") use the name of a measure the post says is not the same: it distinguishes "public issues" from "debt held by the public". Suggested: "Interest on Publicly Issued U.S. Debt Topped $1 Trillion in Fiscal 2026", with the picture's subtitle to match.

## Heat pumps: Census tables opened (December 24, 2026, later)

The heat pump data at pull request 7's head matches the Census tables: 3,175 values across single-family and apartment systems and fuels. The only rows left out are the two Northeast rows the article says it omits (1978 and 1997, which do not add to 100). The standard errors quoted and the ducted heat pump definition also match. No errors found; this replaces the unverified items for this post above.

# Laser strikes color and altitude tables, checked December 24, 2026

Recounted from the FAA spreadsheets (www.faa.gov, no refusals). Altitude, green and blue shares match. **Error:** the color "Not recorded" figures are the share of reports missing altitude, because `unknown` is a key in both the color and altitude counts in `scripts/lane2/fetch-laser-strikes.mjs`. Correct color shares: 2010 1%, 2015 2%, 2020 2%, 2023 4%, 2025 43%, 2026 12%. Sent to the lane manager; not edited.
