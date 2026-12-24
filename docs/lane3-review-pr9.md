# Review of pull request 9: airport screenings post

Checked December 24, 2026, at head 90f10fa. Read-only: nothing on lane 2's branch was changed. The Great Salt Lake post in the same request was not part of this check.

## Result

No wrong figures found.

- Fetched the TSA current page and the 2019 to 2025 pages. All 2,913 daily counts match the post's data file.
- Recomputed the totals, monthly and same-weekday changes, busiest days, Thanksgiving days, weekday pattern and the 0.4% revision figure. They match.
- Archived pages say: "Data has been updated including Known Crewmembers and later flight travel numbers." The 2026 page carries no such note. Lane 2's point holds.
- The CBS News (3,013,413) and FOX 5 DC (3,133,924) figures and headlines match.
- The hero chart's bars match the monthly changes.

## Suggested wording changes

1. Intro: "which are reported a little differently from earlier years" says more than the evidence. The agency only omits the note on the 2026 page. Suggest: "which may not yet include everything the archived years do".
2. "For the year to draw level with no day busier than the record ... revised up by 0.4%" assumes all nine remaining days equal the record. Suggest saying so: "Even if all nine remaining days matched the record, the count so far would need to rise 0.4%."
3. Optional: the leap-day sentence gives only 2024 against 2023. The same effect lowers the table's 2025 against 2024 change (+0.2%; +0.5% without February 29).

# Third post: federal tax refunds

Checked December 24, 2026, at head bf52ee3. Read-only.

## Confirmed

- All 23 weekly IRS tables were fetched (no refusals). The data file's returns, refunds, totals and averages match them, and the weeks chosen match the IRS index, with no October table for 2017.
- October 2020: the page reports about 13.8 million interest-only refunds and nearly $249 million of interest. Removing both gives 109.6 million refunds, $305.3 billion and a $2,785 average. Lane 2's adjustment is right.
- The Taxpayer Advocate figures, the three deductions shown, the August 2025 withholding notice and the Publication 505 statement match their pages.
- The screenings post edit (412de6c) applies both earlier suggestions correctly.

## To fix

1. "The new deductions" table and its chart leave out a fourth one on the same Treasury page: car loan interest, over 1.4 million filers, average deduction over $1,800.
2. "Both were pandemic years" follows a sentence comparing 2021 with 2026, so it reads as those two. Suggest "2020 and 2021 were both pandemic years".
3. "Far more of them produced a refund" goes further than the tables. Spring 2026 counts are marked current-year returns only; the October table has no note, so its refunds may include earlier years' returns. Suggest "Far more refunds were issued", and the same care with "refunds for every 100 returns".

## Not verified

The consumer price figures were not checked: sdmx.oecd.org was not requested, because oecd.org refused this lane. That covers every inflation-adjusted figure, including the title, excerpt, one takeaway, both table columns, the chart and the hero image.

The series is the U.S. consumer price index, which comes from the Bureau of Labor Statistics. bls.gov also refused this lane. Whether using the OECD copy is acceptable is the owner's decision, as for the posts in lane3-refused-source-posts.md.

## Recheck at head 4d59f09: inflation figures

The post now uses the Bureau of Economic Analysis price index for consumer spending (series DPCERG) from apps.bea.gov, which has not refused this lane.

- All 12 April values match the Bureau's monthly file, and the series list names DPCERG as the personal consumption expenditures price index.
- The 2015 autumn average is $3,696 in April 2026 dollars, so 2026 ($3,366) is 9% below it. The title holds.
- 2015, 2016, 2018, 2019, 2020 and 2022 were higher after inflation; 2021 was about level (0.2% higher); 2023 to 2025 were lower. This matches the text. The 2026 rise on 2025 is 6.5% after inflation.
- The hero image matches the new values.

Still open at 4d59f09: the three fixes above.

Confirmed at c4e129c: all three fixes applied; the car loan figures match the Treasury page.

# Fourth post: corporate tax receipts

Checked December 24, 2026, at head 9853e67. Read-only. Fetched api.fiscaldata.treasury.gov, apps.bea.gov and www.irs.gov (no refusals). www.cbo.gov was not requested.

## Confirmed

Receipts, payments, refunds, shares of GDP and of all receipts, monthly figures, the first two months of fiscal 2027, the three Bureau of Economic Analysis series and their changes, the IRS statements on depreciation, research costs, the installment schedule and the rate, and the hero chart.

## To fix

- "How this was built" says "two series of quarterly estimates from BEA plus GDP". The script and post use three: profits before tax, adjusted profits and tax payable.

## Optional

- "The other low stretch began in fiscal 2018" reads as though 2026 is part of a stretch. Suggest "An earlier low stretch".
- The worked example's equipment is bought "in 2025"; the 100% rate needs it acquired after January 19, 2025.
- The sentence on disaster filing postponements has no source in the list.

# Fifth post: household wealth

Checked December 24, 2026, at head cd6c48f, against dfa.zip, the announcements page and the methods paper from www.federalreserve.gov (no refusals). No errors found. The corporate tax post fixes at this head are in.

# Sixth post: House campaign money

Checked December 24, 2026, at head e3d620b. All 15 FEC files (1998 to 2026) and the file description from www.fec.gov, with the BEA monthly file fetched earlier. Every value in the data file reproduces, and the text, hero chart and description wording agree. No errors found.

The FEC download links redirect to an Amazon government-cloud storage host (s3-us-gov-west-1). s3.amazonaws.com is on the refused list; this is a different host holding the FEC own files, and it did not refuse.

Optional: "Much self-funding arrives as loans" understates it: $333 million of $374 million was loans.

# Seventh post: executive orders

Checked December 24, 2026, at head 34a9007, against the Federal Register API, www.presidency.ucsb.edu and www.archives.gov (no refusals). All counts, the earlier-term totals, the quoted wording, the hero chart and the campaign post loan line reproduce.

## To fix

- "Slower, but still above earlier terms": the text says "The second column below covers the days from then to the same point". In that table the second column is "First 365 days"; the days described are the third (last) column.
