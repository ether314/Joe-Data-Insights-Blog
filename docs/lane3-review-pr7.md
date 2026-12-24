# Checks of pull request #7

## Carbon dioxide at Mauna Loa

`carbon-dioxide-rising-nearly-three-times-as-fast-as-1960s`, head `82bb053`, checked December 24, 2026.

### Result

**No errors found.** NOAA's own files were **not** opened, so its exact values are unverified against the source: `repository.library.noaa.gov` had refused an earlier request, and the lane rule excludes other hosts of the same site.

### What was checked

- **Computed statements**, recomputed from `co2.data.ts`: decade averages (0.86 ppm a year in the 1960s, 2.56 in 2020–2025), the 1990s dip, largest years (2024, 2023), mildest year since 2015 (1.85), twenty-year spans, May 2026 peak (432.34), first month above 430 (May 2025), every 2026 month above 2025.
- **Internal consistency:** all 67 annual means match the average of their monthly values, and the annual growth figures agree with the season-removed series around each New Year.
- **Independent record:** Scripps Institution of Oceanography's own Mauna Loa monthly file (linked from scrippsco2.ucsd.edu, separate sampling). Over 825 shared months it differs by 0.2 ppm on average and 0.88 at most. It also puts the record at May 2026 and the first month above 430 at May 2025.
- Hero picture and chart labels agree with the text.

### Not verified

NOAA's growth-rate and global annual values, the notes on preliminary data, the 2022–2023 Maunakea readings and interpolation, and the December 16, 2026 version date in the global data citation.

## U.S. population estimates, 2026

`us-population-grew-record-low-as-net-migration-turned-negative`, head `6a2d79f`, checked December 24, 2026.

**No errors found.** No Census site was requested (`data.census.gov` refused earlier and the rule covers the whole site).

- **Recomputed from `population.data.ts`:** national components add up in all six years; states add to the national total; growth rates; 17 states plus D.C. losing population (5 states in 2025); largest losses and gains; Idaho fastest; 26 states with negative international migration; 13 with more deaths than births; the 1918, 1919 and 1933 comparisons.
- **Matched against news coverage of the release:** national change 507,881, natural increase 536,225, net international migration −28,344; births and deaths when rounded; record-low framing; most states losing since 1945; 26 states; 10 negative years since 1911, 1954, and 1933 without removals; the January projection of about 321,000; the 2027 projection and its five months of decline; updated methods. Sources: [WREnews](https://wrenews.com/census-vintage-2026-population-estimates-net-migration-negative/), [Piedmont Crescent Capital](https://piedmontcrescentcapital.com/population-estimates-vintage-2026/), [Material Handling Wholesaler](https://www.mhwmag.com/features/slowest-growth-on-record-will-set-population-clock-back-in-2027/), [Eastern Herald](https://easternherald.com/2026/12/18/u-s-population-growth-falls-to-record-low-as-more-people-leave-than-arrive/). Some items rest on search summaries, not opened pages.
- Hero picture and chart labels agree with the text.

**Not verified:** individual state figures, the 1900 to 1999 table and the totals with troops overseas, and that the migration figure includes removals.

## Source files opened (December 24, 2026, later)

The lane manager reported that the owner allowed the census.gov and noaa.gov addresses that had not refused. `data.census.gov` and `repository.library.noaa.gov` were not requested. This replaces the "not verified" notes above.

**No errors found.**

- **Carbon dioxide:** all 825 monthly values and trends, 67 annual means, 67 growth rates and 47 global means match NOAA's four files. The Maunakea dates and Scripps period match the file notes.
- **Population:** national and state values for all six years and both historical series match `NST-EST2026-ALLDATA.csv` and `popclockest.txt`. Census articles confirm the record-low wording, most states losing since 1945, that the 2026 figure includes removals, 1933 without removals, 1954, the 321,000 projection and the five months of decline.
