# Archive fact-check log (lane 3)

18 posts picked by risk signals in their data files, plus the hospital charity-care post that prompted the audit.
The sample was chosen for risk, so its failure rate does not estimate the rate for the rest of the archive.

Checker verdicts come from a separate agent per batch. Before a post was withdrawn, its decisive claim was
checked again (against the cited source or the post's own data); the notice on each page states only that.

| Post | Checker verdict | Action | Rewrite candidate |
|---|---|---|---|
| hospital-charity-care-versus-collection-suits-2026 | invented data | withdrawn | no |
| rural-hospital-closures-and-drive-times-2026 | fabricated | withdrawn | no |
| uninsurance-by-state-after-medicaid-unwinding-2026 | fabricated | withdrawn | no |
| dormancy-periods-versus-escheat-inflows-2026 | fabricated | withdrawn | no |
| contract-renewal-season-vs-spot-divergence-2026 | fabricated | withdrawn | no |
| hospital-system-clout-vs-commercial-prices-2026 | fabricated | withdrawn | no |
| endowment-payout-vs-tuition-dependence-2026 | fabricated | withdrawn | yes |
| medical-collections-on-consumer-credit-reports-2026 | fabricated | withdrawn | yes |
| nurse-aide-turnover-versus-five-star-staffing-ratings-2026 | fabricated | withdrawn | no |
| cms-pbj-hours-per-resident-day-versus-the-federal-floor-2026 | fabricated | withdrawn | yes |
| deceased-donor-kidney-discard-versus-offer-filters-2026 | fabricated | withdrawn | yes |
| newspaper-employment-vs-hedge-fund-ownership-2026 | fabricated | withdrawn | no |
| emma-defaulted-municipal-par-by-sector-2026 | fabricated | withdrawn | no |
| homeschool-and-private-share-of-school-age-kids-2026 | fabricated | withdrawn | no |
| north-america-battery-recycling-capacity-versus-ev-sales-2026 | fabricated | withdrawn | no |
| us-tax-expenditure-catalog-2026 | fixable | corrected | no |
| cso-communities-versus-remaining-overflow-volume-2026 | fixable | corrected | no |
| state-sales-tax-base-erosion-2026 | fabricated | withdrawn | yes |
| job-switcher-premium-across-cohorts-2026 | fabricated | withdrawn | yes |

## Evidence

Sources and findings as recorded by the checkers. Not every row was re-checked a second time.

### rural-hospital-closures-and-drive-times-2026

- Claim: 197 closures/conversions since 2005 (109 complete + 88 converted), 37 states
  - Found: 198 (110 + 88) today, 37 states. Removing the one Oct 2026 closure (after publication) gives 197 (109 + 88)
  - Source: https://www.shepscenter.unc.edu/programs-projects/rural-health/rural-hospital-closures/
- Claim: Annual vintage path, rows marked 'disclosed' as Sheps tally: 2005=6, 2006=3, 2010=7, 2016=14, 2021=9, 2025=1; cumulative 25 at end of 2009
  - Found: 2005=8, 2006=9, 2010=3, 2016=10, 2021=2, 2025=6; cumulative 43 at end of 2009
  - Source: https://www.shepscenter.unc.edu/download/11619/ (spreadsheet marked updated 11/06/2026)
- Claim: State ladder marked 'disclosed': Texas 14 complete / 11 converted; New York 2/3; Maine 3/1; Pennsylvania 6 total
  - Found: Texas 20/5; New York 0/5; Maine 1/3; Pennsylvania 8 total (7 before Oct 2026). State totals for TX, TN, NC, CA, MO, OK, AL, KS, GA do match
  - Source: https://www.shepscenter.unc.edu/download/11619/ (spreadsheet marked updated 11/06/2026)
- Claim: Payment-class mix: CAH 78, PPS 72, MDH 18, REH/other 29
  - Found: CAH 71, PPS 78, MDH 31, all other 18
  - Source: https://www.shepscenter.unc.edu/download/11619/ (spreadsheet marked updated 11/06/2026)
- Claim: Northern Light Inland Hospital is in Penobscot County; losing it took the drive to an ED from 16 to 49 minutes (+33)
  - Found: Sheps places it in Waterville, Kennebec County. Bangor Daily News: Waterville still has a hospital and emergency room (MaineGeneral Thayer Center) in the same city
  - Source: https://bangordailynews.com/2025/03/13/central-maine/central-maine-health/northern-light-waterville-hospital-closing/
- Claim: Claremore Indian Hospital conversion added 18 minutes to the nearest ED
  - Found: Sheps lists remaining services at the site as 'Emergency Care, Outpatient Services'
  - Source: https://www.shepscenter.unc.edu/download/11619/ (spreadsheet marked updated 11/06/2026)
- Claim: St. Mark's Medical Center is in Gonzales County, TX
  - Found: La Grange, Fayette County
  - Source: https://www.shepscenter.unc.edu/download/11619/ (spreadsheet marked updated 11/06/2026)
- Claim: Named hospitals 'Rural GA CAH (desk)', 'Delta MS hospital (desk)', 'N. CA rural facility (desk)', 'Bootheel MO hospital (desk)', 'Coalfield WV hospital (desk)' with closure years and drive times
  - Found: No matching closure in Sheps for Early GA 2020, Quitman MS 2015, Siskiyou CA 2025, Pemiscot MO 2022 or McDowell WV 2020
  - Source: https://www.shepscenter.unc.edu/download/11619/ (spreadsheet marked updated 11/06/2026)
- Claim: Headline median +22 minutes; 18% of counties at +45 or more; 22% under 15
  - Found: Median of the 18 rows is 30.5; no row reaches 45 and none is below 18
  - Source: (recomputed from the post's own 18 county rows)

### uninsurance-by-state-after-medicaid-unwinding-2026

- Claim: National under-65 uninsured 8.0% (2022) to 8.7% (2024), +0.7 pp
  - Found: ACS B27001 under 65: 9.5% to 9.8%, +0.3 pp (8.0% is the all-ages 2022 figure)
  - Source: https://www2.census.gov/programs-surveys/acs/summary_file/2022/table-based-SF/data/1YRData/acsdt1y2022-b27001.dat ; https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/1YRData/acsdt1y2024-b27001.dat
- Claim: Mississippi 10.9% to 12.2% (+1.3 pp)
  - Found: Under 65: 13.1% to 11.7% (-1.4). Census brief all ages 2023 to 2024: 10.3% to 9.7%
  - Source: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/1YRData/acsdt1y2024-b27001.dat
- Claim: Alabama +1.2 pp; Florida +1.3 pp
  - Found: Under 65: Alabama 10.6 to 10.0 (-0.6); Florida 13.9 to 13.6 (-0.3)
  - Source: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/1YRData/acsdt1y2024-b27001.dat
- Claim: Texas leads at +1.6 pp (16.8% to 18.4%)
  - Found: Under 65: 18.9% to 19.2%, +0.3
  - Source: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/1YRData/acsdt1y2024-b27001.dat
- Claim: Coverage-gap states averaged +1.14 pp vs +0.48 for expansion states
  - Found: Using the post's own state groupings: coverage-gap -0.26 pp, expansion +0.25 pp. The central finding is reversed
  - Source: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/1YRData/acsdt1y2024-b27001.dat
- Claim: Fourteen panel states rose at least 1.0 pp
  - Found: Post's own rows: 7. ACS under 65: 2 (Arkansas, Ohio); 9 of 25 fell
  - Source: (post's own table) and https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/1YRData/acsdt1y2024-b27001.dat
- Claim: Medicaid/CHIP fell from ~93M to ~75M (Q4 2024), net -18.4M
  - Found: 94.4M (Mar 2023) to 79.2M (Dec 2024), -15.2M
  - Source: https://download.medicaid.gov/data/pi-dataset-november-2026-release.csv
- Claim: Marketplace change: Texas +780k, Florida +620k, Mississippi +55k
  - Found: Plan selections 2022 to 2024: Texas +1,644k, Florida +1,489k, Mississippi +143k
  - Source: https://www.cms.gov/files/document/health-insurance-exchanges-2024-open-enrollment-report-final.pdf
- Claim: California Medicaid change -1,680k
  - Found: Peak-to-trough -975k
  - Source: https://download.medicaid.gov/data/pi-dataset-november-2026-release.csv
- Claim: Procedural share of disenrollments 69%
  - Found: 69% as of Sept 12, 2024
  - Source: https://www.kff.org/medicaid/medicaid-enrollment-and-unwinding-tracker/

### dormancy-periods-versus-escheat-inflows-2026

- Claim: Ohio cut banking dormancy from 5 to 3 years in 2019
  - Found: Current law (effective 2022) and the state's dormancy table: checking and savings are 5 years
  - Source: https://codes.ohio.gov/ohio-revised-code/section-169.02 ; https://dam.assets.ohio.gov/image/upload/com.ohio.gov/documents/UNFD/Reporting%20Forms%204-2-24/UNCF_OhioDormancyTable.pdf
- Claim: Florida latest remittances $235M, owner returns $155M
  - Found: FY2023-24 receipts $766.6M, claim payments $428.7M
  - Source: https://edr.state.fl.us/Content/conferences/stateschooltrustfund/archives/240716stateschooltrustfund.pdf
- Claim: Delaware latest owner returns $95M
  - Found: Over $155M returned in FY2024
  - Source: https://news.delaware.gov/2025/01/30/national-unclaimed-property-day-is-february-1st/
- Claim: Washington latest inflows $160M, returns $92M
  - Found: FY24: $365M received, $154M returned
  - Source: https://dor.wa.gov/sites/default/files/2024-12/UCPAnnualReport2024.pdf
- Claim: Missouri latest owner returns $46M
  - Found: $56.4M in 2024 and $57.8M in FY25
  - Source: https://www.newstribune.com/news/2025/aug/06/missouri-treasurer-says-578m-in-unclaimed/
- Claim: Texas latest owner returns $422M
  - Found: $422.4M
  - Source: https://comptroller.texas.gov/about/media-center/news/20240905-texas-comptroller-glenn-hegar-announces-record-422-million-in-unclaimed-property-returned-in-fiscal-2024-1725464185918
- Claim: National owner returns $4.49B (FY2024); 17 jurisdictions cut dormancy 2004-2020; ~$70B float
  - Found: All three stated in the letter (signed by the Ranking Member)
  - Source: https://www.banking.senate.gov/imo/media/doc/20260415lettertonaupaonescheatment.pdf
- Claim: Shorteners median inflow +34%, median reunification +0.4 pp; holdouts +9% and +0.6
  - Found: +35% and 0.0 pp; holdouts +8% and +1.0 pp. +0.4 is impossible as a median of 11 whole numbers
  - Source: (recomputed from the post's own 18 rows)
- Claim: Eight of eleven shorteners had inflow up 20%+ with reunification flat or down
  - Found: 6 of 11 flat or down; 10 of 11 at +1 pp or less
  - Source: (recomputed from the post's own rows)
- Claim: California shortened in 2007
  - Found: Primary history not fetched; a search summary of a secondary source dates the 3-year rule to 1990
  - Source: https://www.sco.ca.gov/Files-UPD/outreach_rptg_hol_dormancy.pdf

### contract-renewal-season-vs-spot-divergence-2026

- Claim: Charts and dashboard banner: Jul 2022 van spot $2.68 vs contract $1.94, spread peaked at +$0.74
  - Found: Spot $2.63, contract $3.21: spot was 58 cents BELOW contract
  - Source: https://www.dat.com/company/news-events/news-releases/dat-truckload-rates-crested-in-july-as-volumes-eased
- Claim: Chart rows Jul 2022 reefer $3.05/$2.32, flatbed $2.88/$2.22 (spot above)
  - Found: Reefer $2.99/$3.50, flatbed $3.29/$3.83 (spot below)
  - Source: https://www.dat.com/company/news-events/news-releases/dat-truckload-rates-crested-in-july-as-volumes-eased
- Claim: Chart row Oct 2022 van $2.35 spot vs $2.05 contract
  - Found: $2.43 spot vs $3.09 contract
  - Source: https://www.dat.com/company/news-events/news-releases/spot-freight-volumes-rates-fell-in-october
- Claim: Text: Jan 2022 $3.11 spot vs $2.98 contract
  - Found: $3.11 / $2.98 (chart row says $2.72 / $2.00)
  - Source: https://www.fleetowner.com/news/rates/article/21233847/while-january-spot-truckload-volumes-dipped-rates-hit-new-highs
- Claim: Title and text: van spot's LAST month above contract was January 2022
  - Found: February 2022: spot $3.10 vs contract $3.09, so spot was still above
  - Source: https://www.dat.com/company/news-events/news-releases/dat-fuel-prices-keep-truckload-rates-elevated-in-february
- Claim: Cass expenditures index ~1.45 in Jul 2022
  - Found: Expenditures 4.499, shipments 1.182
  - Source: https://cassinfo.com/freight-audit-payment/cass-transportation-indexes/july-2022
- Claim: Fall 2022 bid lifts by sector (food & beverage +19%, auto parts +16%, etc.)
  - Found: No public source found or cited for sector-level award lifts; the post calls them 'desk-restated'
  - Source: 

### hospital-system-clout-vs-commercial-prices-2026

- Claim: Employers pay 254% of Medicare nationally (2022)
  - Found: 254%
  - Source: https://www.rand.org/health/projects/hospital-pricing/round5.html
- Claim: Inpatient 247% and outpatient 268%, marked 'disclosed' from RAND
  - Found: Inpatient facility 254%, outpatient facility 279%
  - Source: https://www.rand.org/health/projects/hospital-pricing/round5.html
- Claim: FTC/DOJ still treats HHI above 2,500 as highly concentrated
  - Found: Above 1,800 under the 2023 Merger Guidelines
  - Source: https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-1
- Claim: 48-CBSA panel; unconcentrated markets average 218%, high 278%, very high 312%
  - Found: Only 30 metros exist; their means are unconcentrated 283.5%, moderate 264%, high 277%, very high 301%
  - Source: (recomputed from the post's own metro rows)
- Claim: 312% very high vs 218% unconcentrated is a 71 pp gap
  - Found: 312 - 218 = 94; 71 is 289 - 218
  - Source: (arithmetic)
- Claim: Boston 268% and Detroit 251% (metro 'RAND price prints')
  - Found: Massachusetts and Michigan statewide were both under 200%; no metro figure fetched
  - Source: https://www.rand.org/news/press/2024/05/13.html
- Claim: System admission shares (UPMC 52%, Atrium 54%, Ochsner 51%, Intermountain 58%, INTEGRIS/Mercy 56%, etc.) from AHA data
  - Found: No extract or method; AHA Annual Survey microdata is licensed and no sign it was obtained
  - Source: https://www.aha.org/statistics/annual-survey

### endowment-payout-vs-tuition-dependence-2026

- Claim: 657 institutions, $33.4B withdrawals, 4.9% effective spend rate, 47.4% to student aid
  - Found: All match
  - Source: https://edge.sitecorecloud.io/nacubo1-nacubo-prd-dc8b/media/Nacubo/Documents/EndowmentFiles/2025-NCSE---Summary-and-Key-Insights-from-the-2025-NCSE-FINAL.pdf
- Claim: Average 15.2% of budget, median 6.1%
  - Found: 15.2% and 6.1%
  - Source: https://assets.aon.com/-/media/files/aon/reports/2026/reflections-on-recent-performance-drivers-for-endowments.pdf
- Claim: Size bands: $1B-5B 20.1%, over $5B 18.1%, $101-250M 12.1%, under $100M 14.8%
  - Found: Matches Commonfund. Aon's NCSE table differs: 19.7%, 18.3%, 12.2%, under $50M 13.8%
  - Source: https://www.commonfund.org/blog/endowment-spending-the-increasing-role-in-college-budgets
- Claim: $501M-1B 14.2% and $251-500M 13.4%
  - Found: 14.8% and 15.1%
  - Source: https://assets.aon.com/-/media/files/aon/reports/2026/reflections-on-recent-performance-drivers-for-endowments.pdf
- Claim: Public institutions 8.4% to 13.1%; foundations 19.4% to 24.7%
  - Found: Matches
  - Source: https://www.commonfund.org/blog/endowment-spending-the-increasing-role-in-college-budgets
- Claim: Harvard endowment 37% of operating revenue
  - Found: 37% (net student income 22%; post says 21%)
  - Source: https://www.harvardmagazine.com/university-finances/harvard-endowment-financial-report-fiscal-year-2025
- Claim: Yale 34%; Princeton 67%
  - Found: Yale 'more than one-third'; Princeton 'roughly two-thirds'. Yale's 8% net tuition not checked
  - Source: https://news.yale.edu/2025/10/24/yale-reports-investment-return-fiscal-2025 ; https://princo.princeton.edu/impact/supporting-the-university
- Claim: UT System net tuition 22% of operations
  - Found: Tuition and fees $2.1B of $35.1B = 5.9% (FY2026 budget; FY2025 net is about 6-7%)
  - Source: https://www.utsystem.edu/sites/default/files/documents/report-state/2025/operating-budget-system-fy-2026/2026-operating-budget-summaries-final-8-2-2025.pdf
- Claim: Michigan net tuition 26%, endowment 9%
  - Found: Net tuition $1,791M is 12% of operating-activity revenue (32% excluding the health system); investment distributions 5% (10% excluding health)
  - Source: https://2025.annualreport.umich.edu/uploads/fy25-complete-financial-statements.pdf
- Claim: Columbia net tuition 28%, endowment 16%
  - Found: Net tuition $1,577M of $6,706M = 23.5%. Endowment payout $664M (search summary) is about 10%
  - Source: https://www.finance.columbia.edu/sites/www.finance.columbia.edu/files/content/Finance%20Documents/Financial%20Reports/Columbia%20University%20FY25%20Financial%20Statements_signed%2010.23.2025.pdf
- Claim: Decile profile: net tuition 16% (top) rising in steps to 55% (bottom)
  - Found: NCSE publishes no tuition-by-decile data; the data file itself calls the profile 'Synthetic'
  - Source: https://edge.sitecorecloud.io/nacubo1-nacubo-prd-dc8b/media/Nacubo/Documents/EndowmentFiles/2025-NCSE---Summary-and-Key-Insights-from-the-2025-NCSE-FINAL.pdf

### medical-collections-on-consumer-credit-reports-2026

- Claim: Medical share of third-party collections tradelines 57% in Q1 2022
  - Found: 57 percent
  - Source: https://files.consumerfinance.gov/f/documents/cfpb_market-snapshot-third-party-debt-collections-tradelines-reporting_2023-02.pdf
- Claim: That share was 36% in Q1 2023
  - Found: 36 percent, a decrease from 2022, when 57 percent
  - Source: https://files.consumerfinance.gov/f/documents/cfpb_fdcpa-2024-annual-report_2024-09.pdf
- Claim: Remaining holders: mean score 598.2 to 582.0; average balance $2,090.9 to $3,148.7; consumers 14% to 5%
  - Found: Same values
  - Source: https://files.consumerfinance.gov/f/documents/cfpb_recent-changes-medical-collections-on-consumer-credit-reports_2024-03.pdf
- Claim: National prevalence 4.1% (~9.7M), ~27M in Aug 2022; Oklahoma high at 8.8%; CO/NY 0; median $1,465
  - Found: Same values
  - Source: https://www.urban.org/research/publication/how-many-consumers-would-be-affected-potential-ban-medical-debt-credit-reports
- Claim: State prevalence for 38 states is desk-estimated because not published in the Urban brief
  - Found: Urban's appendix publishes every state. Of 38 'estimated' rows none matches; 25 are off by more than 0.5 pt, 17 by more than 1 pt; mean abs error 1.05, max 3.8 (WY blog 4.7 vs 8.5)
  - Source: https://www.urban.org/sites/default/files/additional-materials/Appendix_How-Many-Consumers-Would-Be-Affected-by-a-Potential-Ban-on-Medical-Debt-in-Credit-Reports.pdf
- Claim: Mississippi ranks second (8.1%) and MS/LA/TX/AL/AR form a high-single-digit band
  - Found: MS 5.7, LA 6.8, TX 7.7, AL 5.9, AR 5.7; Tennessee (blog 6.7) is 8.2
  - Source: https://www.urban.org/sites/default/files/additional-materials/Appendix_How-Many-Consumers-Would-Be-Affected-by-a-Potential-Ban-on-Medical-Debt-in-Credit-Reports.pdf
- Claim: Age-band prevalence (only 62+ 8.4 to 2.7 marked disclosed; others estimated 12.8 to 5.1, 16.2 to 6.4, 15.5 to 5.8)
  - Found: Figure 2 prints all bands: 12.7 to 5.6, 17.1 to 7.8, 15.9 to 6.5, 8.4 to 2.7
  - Source: https://files.consumerfinance.gov/f/documents/cfpb_recent-changes-medical-collections-on-consumer-credit-reports_2024-03.pdf
- Claim: About 65% of medical collections balances were under $500
  - Found: 65.2% is the share of medical debts by count, not of balances
  - Source: https://files.consumerfinance.gov/f/documents/cfpb_recent-changes-medical-collections-on-consumer-credit-reports_2024-03.pdf
- Claim: Medicaid expansion flags: OK not expanded, SC and WI expanded
  - Found: Seen in search summary: OK expanded July 2021; SC and WI have not adopted (flags apparently not displayed)
  - Source: https://www.kff.org/status-of-state-medicaid-expansion-decisions/

### nurse-aide-turnover-versus-five-star-staffing-ratings-2026

- Claim: National nursing turnover 45.8%, RN turnover 42.9%, 13,543 homes
  - Found: Same (CMS Provider Information, July 2026)
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: 1-star overall homes 54.7% turnover vs 5-star 37.5%
  - Found: Same
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: State-level correlation of turnover with staffing stars r = -0.74
  - Found: r = -0.31 from CMS state means (July 2026; -0.39 Nov 2026). The blog's own panel gives r = -0.94
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: State staffing-star means (e.g. MT 2.35, WY 2.42, DE 3.12, HI 3.58, MN 3.18, AK 3.55)
  - Found: MT 3.59, WY 3.56, DE 4.05, HI 4.51, MN 4.17, AK 4.50; mean abs error 0.46, max 1.24; 35 of 51 off by more than 0.25
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: RN turnover in rows marked 'disclosed' (e.g. VT 52.0, UT 48.2, ID 48.0)
  - Found: VT 39.9, UT 40.6, ID 41.0; 17 of 21 off by more than 1 pt
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: 'Estimated' state turnover (e.g. WV 49.0, ND 43.0, OR 42.0, IL 48.9)
  - Found: Published values: WV 44.1, ND 48.8, OR 47.4, IL 44.4; 21 of 30 off by more than 1 pt
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: A handful of homes report turnover above 100%
  - Found: Maximum is 100.0 (28 homes exactly 100)
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: Oregon: 3.4-star staffing with mid-40s turnover
  - Found: 3.84 stars, 47.4%
  - Source: https://data.cms.gov/provider-data/sites/default/files/dataset-archives/theme/nursing-homes/nursing-homes_2026-08-06.zip
- Claim: CareLens turnover page is a real source
  - Found: Exists and matches national figures
  - Source: https://carelens.io/nursing-home-staff-turnover

### cms-pbj-hours-per-resident-day-versus-the-federal-floor-2026

- Claim: Q4 2024: 14,573 homes, 3.75 HPRD, RN 0.61, 64.4% at or above 3.48, 28.3% at or above 4.1
  - Found: Same; 35.6% below 3.48 recomputed from the facility file (5,187 homes)
  - Source: https://nursinghome411.org/data/staffing/staffing-q4-2024/
- Claim: ASPE: 59% would miss total, 50% RN, 30% aide, 78% 24-hour RN requirements
  - Found: Same
  - Source: https://aspe.hhs.gov/sites/default/files/documents/8e343af705b07063ad7effcc84ba370a/nurse-staffing-estimates-us-nhs.pdf
- Claim: State shares below 3.48 (e.g. TX 55%, DE 21%, CA 18%, ME 16%, HI 12%)
  - Found: Facility file: TX 72.4, DE 0, CA 2.4, ME 2.6, HI 0; mean abs error 5.5 pts; only 23 of 50 within 3 pts
  - Source: https://nursinghome411.org/data/staffing/staffing-q4-2024/
- Claim: Gap-band histogram: 1,195 homes (8.2%) below 2.80 HPRD
  - Found: 576 homes (4.0%); other bands also differ (e.g. 3.20-3.47: 2,186 vs 2,641)
  - Source: https://nursinghome411.org/data/staffing/staffing-q4-2024/
- Claim: Size-band staffing means labeled disclosed (0-49: total 4.35, RN 0.92, aide 2.55)
  - Found: Figure 2: 4.64, 1.17, 2.60; other bands also wrong
  - Source: https://aspe.hhs.gov/sites/default/files/documents/8e343af705b07063ad7effcc84ba370a/nurse-staffing-estimates-us-nhs.pdf
- Claim: Government-owned homes: aide compliance 38%, total 66%
  - Found: 52% and 72%
  - Source: https://aspe.hhs.gov/sites/default/files/documents/8e343af705b07063ad7effcc84ba370a/nurse-staffing-estimates-us-nhs.pdf
- Claim: Urban/rural compliance labeled disclosed (urban aide 28/total 61; rural 34/55)
  - Found: Urban 29/60; rural 32/56
  - Source: https://aspe.hhs.gov/sites/default/files/documents/8e343af705b07063ad7effcc84ba370a/nurse-staffing-estimates-us-nhs.pdf
- Claim: Q4 2024 is the latest clean national PBJ print
  - Found: LTCCC publishes Q1 2025 through Q1 2026 (Q1 2026: 3.75 HPRD, 64.0% at or above 3.48)
  - Source: https://nursinghome411.org/data/staffing/staffing-q4-2024/
- Claim: 2024 minimum staffing standard repealed December 2025
  - Found: Confirmed via search result
  - Source: https://www.federalregister.gov/documents/2025/12/03/2025-21792/

### deceased-donor-kidney-discard-versus-offer-filters-2026

- Claim: Kidney nonuse 29.3% in 2024 vs 18.2% in 2013
  - Found: Same
  - Source: https://srtr.hrsa.gov/adr/2024/Kidney/
- Claim: KDPI 85+ nonuse 69.5%, biopsied 40.8 vs 6.4, age 65+ 68.9, DCD 36.4
  - Found: Same
  - Source: https://srtr.hrsa.gov/adr/2024/Kidney/
- Claim: 2023: 27.9%; 2022: 26.6%; KDPI 85+ 72.5% in 2023
  - Found: Same
  - Source: https://srtr.hrsa.gov/adr/2023/Kidney/
- Claim: Discard rose 21% to 25% after KAS250; low KDPI 3% vs 3%, medium 18 to 22, high 64 to 68
  - Found: Same
  - Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC10166727/
- Claim: Discard reason shift attributed to Mohan et al.: list exhausted 18% to 28%, biopsy 42 to 36, other 40 to 36
  - Found: Figure 1d: no recipient located 47.5 to 58.5, biopsy findings 23.2 to 13.7, other 12.0 to 14.3
  - Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC10166727/
- Claim: KDPI 20-34 nonuse rising 8.5% to 12% (estimated)
  - Found: Figure KI 106 (read from figure, approximate): about 5.5% to 6%, flat
  - Source: https://srtr.hrsa.gov/adr/2024/Kidney/
- Claim: Offer willingness ages 18-34 / 35-49: 18% / 28% in 2024
  - Found: Figure KI 13 (read from figure): about 15% / 24.5%
  - Source: https://srtr.hrsa.gov/adr/2024/Kidney/
- Claim: About 60% of programs using filters in late 2024
  - Found: Could not check: URL returns 404. Search results suggest about 55% by April 2023, so the date looks wrong
  - Source: https://unos.org/media-resources/releases/new-policy-aims-to-speed-kidney-acceptance-rates-increase-transplants/

### newspaper-employment-vs-hedge-fund-ownership-2026

- Claim: 91,550 newspaper jobs in 2024 (-7%); >270,000 lost since 2005; 212 news-desert counties
  - Found: Same; 1,525 one-source counties (equals the sum of the blog's modeled cohort n). No county employment by owner published
  - Source: https://localnewsinitiative.northwestern.edu/projects/state-of-local-news/2025/report/
- Claim: New Castle DE last paper is Alden/MediaNews-owned (jobs 112 to 23, -79%)
  - Found: The News Journal is owned by Gannett (USA Today Co.)
  - Source: https://en.wikipedia.org/wiki/The_News_Journal
- Claim: St. Louis remnant is hedge/PE-owned ('Alden path')
  - Found: Lee Enterprises owns the Post-Dispatch and rejected Alden's bid (Wikipedia page also shows Lee)
  - Source: https://www.stlpr.org/economy-business/2021-12-09/post-dispatch-owner-rejects-hedge-fund-aldens-takeover-offer
- Claim: Baltimore is Alden-owned
  - Found: Alden owned it 2021 to Jan 2024; sold to David D. Smith on January 15, 2024
  - Source: https://en.wikipedia.org/wiki/The_Baltimore_Sun
- Claim: Buncombe NC is 'Local / nonprofit hybrid' independent
  - Found: Owned by Gannett (USA Today Co.) since 1995
  - Source: https://en.wikipedia.org/wiki/Asheville_Citizen-Times
- Claim: Ada ID is 'Local ownership' independent
  - Found: Owned by McClatchy, itself owned by hedge fund Chatham Asset Management
  - Source: https://en.wikipedia.org/wiki/Idaho_Statesman
- Claim: Pima AZ is 'Local ownership' independent
  - Found: Lee/Gannett joint venture during the period; wholly USA Today Co. since Sept 2026
  - Source: https://en.wikipedia.org/wiki/Arizona_Daily_Star
- Claim: Chittenden VT is 'Local / nonprofit' independent
  - Found: Owned by Gannett (USA Today Co.)
  - Source: https://en.wikipedia.org/wiki/The_Burlington_Free_Press
- Claim: McClatchy and Lee Enterprises are 'private chain', not hedge-linked or public
  - Found: McClatchy owned by Chatham Asset Management (hedge fund) since 2020; Lee trades on Nasdaq as LEE (en.wikipedia.org/wiki/Lee_Enterprises)
  - Source: https://en.wikipedia.org/wiki/The_McClatchy_Company
- Claim: County newspaper jobs 2012 and 2024 from BLS QCEW (e.g. Denver 184 to 58; Sacramento 210 to 105; Ada 85 to 52)
  - Found: QCEW private employment 2012 to 2024 (2024 file: https://data.bls.gov/cew/data/api/2024/a/industry/513110.csv): Denver 1,252 to 212; Sacramento 914 to 227; Ada 250 to 56. None of the county figures match
  - Source: https://data.bls.gov/cew/data/files/2012/csv/2012_annual_by_industry.zip
- Claim: Independent-owned counties declined about 35-40% (Pima 38, Chittenden 35, Deschutes 40, Ada 39)
  - Found: QCEW: Pima -77%, Chittenden -57%, Deschutes -70%, Ada -78%; median of the six 'independent' counties about -64%, not -39%
  - Source: https://data.bls.gov/cew/data/api/2024/a/industry/513110.csv
- Claim: Panel counties are single-paper or remnant counties
  - Found: Denver has 27 newspaper establishments, Los Angeles 108, Maricopa 38
  - Source: https://data.bls.gov/cew/data/api/2024/a/industry/513110.csv
- Claim: Investment ownership is associated with about a 14% relative cut in newsroom staff
  - Found: Peterson & Dunaway abstract: 14 percent of the average newspaper's staff
  - Source: https://api.openalex.org/works/doi:10.1177/00027162231211426
- Claim: Related NBER research supports the same figure
  - Found: Could not check: full text returned 403
  - Source: https://www.nber.org/papers/w29743

### emma-defaulted-municipal-par-by-sector-2026

- Claim: Puerto Rico has exited the defaulted stock; total unresolved defaulted par at YE2025 is $4.85B
  - Found: Case study 95: PREPA power revenue bonds, $8.96B outstanding, defaulted July 3 2017, recovery pending. This one issuer is 1.8 times the blog's total for all sectors
  - Source: https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/fixed-income/moodys-investors-service-data-report-us-municipal-bond.pdf
- Claim: PREPA still unresolved in 2026
  - Found: PREPA's restructuring remains unresolved in 2026
  - Source: https://www.everycrsreport.com/reports/R49489.html
- Claim: Healthcare + land-secured hold 62% of defaulted par
  - Found: Adding PREPA's $8.96B to the blog's own stock gives about 22% (derived figure)
  - Source: https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/fixed-income/moodys-investors-service-data-report-us-municipal-bond.pdf
- Claim: Moody's long-sample count vs par: housing 28%/4%, healthcare 22/8, land-secured 18/6, GO 14/72
  - Found: Exhibit 5: housing 40.0/1.2, hospitals 20.0/3.4, special district 2.6/0.1, general governments 25.4/73.9
  - Source: https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/fixed-income/moodys-investors-service-data-report-us-municipal-bond.pdf
- Claim: Competitive enterprises produce most rated default events; general governments most volume
  - Found: 67.8% of defaults; 73.9% of volume
  - Source: https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/fixed-income/moodys-investors-service-data-report-us-municipal-bond.pdf
- Claim: Special-district delinquencies include sales-tax bonds tied to one shopping center
  - Found: Same wording in the report
  - Source: https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/fixed-income/moodys-investors-service-data-report-us-municipal-bond.pdf
- Claim: 186 new default events 2020-2025
  - Found: The blog's own rows sum to 276 (healthcare+land-secured 68% of events, not 71; GO 2.5%, not 4%). Moody's also reports 191 missed payments in 2022 alone, a possibly different unit
  - Source: src/data/emma-defaulted-municipal-par-by-sector-2026-data.ts (internal arithmetic)
- Claim: YE2019 stock by sector (enterprise sectors total $17.1B vs $7.7B in 2018)
  - Found: Enterprise stock rises $9.44B in 2019 while the blog's own new defaults that year are $1.38B: impossible
  - Source: src/data/emma-defaulted-municipal-par-by-sector-2026-data.ts (internal arithmetic)
- Claim: Sector stock table can be derived from EMMA notices plus Moody's/S&P studies
  - Found: Could not check EMMA directly; no method, issuer list or CUSIP count is given, and the post says MSRB publishes no such table
  - Source: https://emma.msrb.org/

### homeschool-and-private-share-of-school-age-kids-2026

- Claim: 2022-23 home share of ages 5-17 is about 5.2%, presented as homeschool; NHES 'has not yet republished a full national rate'
  - Found: NCES released NHES 2022-23 results on 2024-09-17: homeschooled 3.4%. 5.2% is 'instruction at home' INCLUDING full-time virtual students (2.5% virtual, overlapping), up from 3.7% in 2018-19
  - Source: https://ies.ed.gov/learn/press-release/higher-percentage-k-12-students-are-receiving-academic-instruction-home
- Claim: Household Pulse 2020-21 put student-level homeschool near 5.4%
  - Found: 5.4% is the share of HOUSEHOLDS with school-age children, April 23-May 5 2020; the fall 2020 figure was 11.1%
  - Source: https://www.census.gov/library/stories/2021/03/homeschooling-on-the-rise-during-covid-19-pandemic.html
- Claim: Public enrollment 50.8M (fall 2019) to 49.5M (fall 2023), -2.5%
  - Found: 50,796,445 to 49,516,361 (-2.5%)
  - Source: https://nces.ed.gov/programs/digest/d24/tables/dt24_203.20.asp
- Claim: Private K-12 4.7M in fall 2019 and fall 2021
  - Found: 4.7M in both years
  - Source: https://nces.ed.gov/programs/coe/indicator/cgc/private-school-enrollment
- Claim: School-age (5-17) population 54.12M (2019) and 53.64M (2023), a 0.48M decline
  - Found: 2023 = 54.64M (Vintage 2024), 1.0M above the article; 2019 = 53.52M in Vintage 2020 (https://www2.census.gov/programs-surveys/popest/datasets/2010-2020/national/asrh/nc-est2020-agesex-res.csv). No fetched series shows 54.12 or a 0.48M drop (the two vintages are not directly comparable)
  - Source: https://www2.census.gov/programs-surveys/popest/datasets/2020-2024/national/asrh/nc-est2024-agesex-res.csv
- Claim: Florida public enrollment change 2019-23 = -1.8%
  - Found: +0.5% (wrong sign)
  - Source: https://nces.ed.gov/programs/digest/d24/tables/dt24_203.20.asp
- Claim: Idaho = -2.2%
  - Found: +1.7% (wrong sign)
  - Source: https://nces.ed.gov/programs/digest/d24/tables/dt24_203.20.asp
- Claim: Texas = -0.6%
  - Found: +0.7% (wrong sign)
  - Source: https://nces.ed.gov/programs/digest/d24/tables/dt24_203.20.asp
- Claim: 20-state ladder of public enrollment changes
  - Found: 18 of 20 differ by more than 0.25 pp (e.g. NC -3.1 vs -1.0, Ohio -2.9 vs -0.9, Wisconsin -2.7 vs -4.8); only Washington and Colorado match
  - Source: https://nces.ed.gov/programs/digest/d24/tables/dt24_203.20.asp

### north-america-battery-recycling-capacity-versus-ev-sales-2026

- Claim: US domestic recovery capacity about 35 kt (2023), 76 kt planned; ~175 kt intermediate processing
  - Found: 35,500 t; 76,000 t; nearly 175,000 t
  - Source: https://www.energy.gov/cmei/vehicles/articles/fotw-1350-july-8-2024-2023-united-states-had-battery-recycling-facilities
- Claim: Operating book lists Cirba Solutions Trail BC (8 kt) AND Retriev Technologies Trail BC (5 kt)
  - Found: Retriev's operations include Trail, BC; Retriev is the company that became Cirba Solutions (rename seen in search result for the June 2022 BusinessWire release, which would not load). One site counted twice as two operators
  - Source: https://www.cirbasolutions.com/retriev-technologies-acquires-battery-solutions/
- Claim: Ascend Elements Covington Base 1 is ~30 kt hydromet / hydro-to-cathode recovery
  - Found: 30,000 t input, but it is pre-processing (shredding/sieving to black mass, plus lithium carbonate extraction); hydro-to-cathode is the separate Kentucky plant
  - Source: https://www.canarymedia.com/articles/recycling-renewables/the-biggest-ev-battery-recycling-plant-in-the-us-is-open-for-business
- Claim: Ascend Apex 1 Kentucky: 50 kt under construction (article dated 2026-08-30)
  - Found: Ascend filed Chapter 11 in April 2026; its $316M grant for the plant had been canceled. Search results (not opened) also report the plant was sold and stalled
  - Source: https://techcrunch.com/2026/04/10/battery-recycler-ascend-elements-files-for-bankruptcy/
- Claim: Four Li-Cycle/Glencore spokes (ON, AZ, AL, NY; 45 kt) are operating
  - Found: Aug 8 2025: 'Today, the spoke facilities are idle.' (New York spoke not named individually in what I saw)
  - Source: https://www.manufacturingdive.com/news/glencore-completes-takeover-of-li-cycle-battery-recycling-assets/757222/
- Claim: Cirba South Carolina plant: 15 kt under construction
  - Found: As of March 2024 construction had not begun; no later status found
  - Source: https://scdailygazette.com/2024/03/18/major-electric-vehicle-lithium-project-paused-other-sc-battery-recycling-investments-continue/
- Claim: Canada 2024 EV sales 0.17M (0.18M used for 2025)
  - Found: Over 264,000 ZEVs sold in Canada in 2024
  - Source: https://statcan.gc.ca/o1/en/plus/7915-2024-one-seven-new-vehicles-sold-canada-were-zero-emission
- Claim: US electric car sales 1.6M in 2024
  - Found: IEA page returned 403; search summary shows 1.6M
  - Source: https://www.iea.org/reports/global-ev-outlook-2025/trends-in-electric-car-markets-2
- Claim: Cited DOE source URL
  - Found: HTTP 404
  - Source: https://www.energy.gov/eere/vehicles/articles/securing-materials-us-electric-vehicle-industry

### us-tax-expenditure-catalog-2026

- Claim: JCT via CRFB: $2.3T FY2026, $2.2T FY2025, $11.7T 2025-29, top ten >$1.4T
  - Found: All match
  - Source: https://www.crfb.org/blogs/jct-projects-tax-expenditures-will-be-23t-2026
- Claim: Top-10 rows: 355, 252, 240, 128, 105, 78, 76, 73, 67, 60 $B
  - Found: All ten match (sum 1,434)
  - Source: https://www.crfb.org/blogs/jct-projects-tax-expenditures-will-be-23t-2026
- Claim: Treasury FY2026: medical $296B, imputed rent $157B, DC plans $156B, capital gains $135B
  - Found: 295,660 / 157,410 / 156,480 / 135,340 ($M). Source is the FY2027 budget tables; the current Treasury web page has since moved to newer values
  - Source: https://home.treasury.gov/system/files/131/Tax-Expenditures-FY2027.pdf
- Claim: Urban: 8.5% of GDP FY2017, 6% FY2024-25, 7.6% by 2029
  - Found: Matches, but this is an April 2021 projection that assumes TCJA individual provisions expire
  - Source: https://www.taxpolicycenter.org/sites/default/files/publication/161905/trends-in-tax-expenditures-an-update.pdf
- Claim: Urban path FY2019 (article chart: 6.8%, 2018: 7.4%)
  - Found: Urban reports 6.6% for FY2019
  - Source: https://www.taxpolicycenter.org/sites/default/files/publication/161905/trends-in-tax-expenditures-an-update.pdf
- Claim: FY2026 GDP about $30.1T, so $2.3T = 7.6% of GDP
  - Found: CBO Feb 2026 FY2026: outlays $7.4T = 23.3% of GDP, revenue $5.6T = 17.5%, implying GDP about $31.8-32.0T, so about 7.2% (derived)
  - Source: https://budget.house.gov/imo/media/doc/cbo_baseline_february_2026.pdf
- Claim: FY2025: $2.2T is about 7.6% of GDP ($29.0T)
  - Found: FY2025 spending $7.0T = 23.1% of GDP, implying about $30.3T, so about 7.3% (derived)
  - Source: https://www.crfb.org/papers/cbos-february-2026-budget-and-economic-outlook
- Claim: Radar: all discretionary about $1.7T
  - Found: $1.9T in FY2026
  - Source: https://budget.house.gov/imo/media/doc/cbo_baseline_february_2026.pdf

### cso-communities-versus-remaining-overflow-volume-2026

- Claim: About 700 CSO communities; ~90% of outfalls verified (Sept 2023)
  - Found: Exact match
  - Source: https://www.epa.gov/npdes/where-combined-sewer-overflow-outfalls-are-located
- Claim: Great Lakes: 166 permits, 158 communities; Ohio 42 and Indiana 22 permits
  - Found: Match (state tabs fetched)
  - Source: https://www.epa.gov/npdes/combined-sewer-overflows-great-lakes-basin
- Claim: CWNS 2022: $36.5B CSO correction of $630.1B, plus the seven other category values
  - Found: All match
  - Source: https://www.epa.gov/system/files/documents/2024-05/2022-cwns-report-to-congress.pdf
- Claim: Maine: 532.5 MG in 2024 vs 6.2 BG in 1989; 128 to 11.0 MG per inch
  - Found: Match
  - Source: https://www.maine.gov/dep/publications/documents/archive/legislative%20reports/2025/Maine%20CSO%202024%20Status%20Report.pdf
- Claim: New York: 42 communities, 799 outfalls, four metros 74%
  - Found: Match
  - Source: https://dec.ny.gov/sites/default/files/2025-10/cso2024annual.pdf
- Claim: 850 BG national estimate from 2004; no newer national volume (GAO-23-105285)
  - Found: GAO page returned 403; search result text of the report confirms both
  - Source: https://www.gao.gov/products/gao-23-105285
- Claim: Historical 859 permits / 9,471 outfalls / 772 communities
  - Found: Seen in search result text only; NY DEC report cites 859 permits
  - Source: https://www.epa.gov/sites/default/files/2015-10/documents/csortc1_4.pdf
- Claim: Maine scatter point: 35 communities
  - Found: Report shows 30 dischargers in 2024
  - Source: https://www.maine.gov/dep/publications/documents/archive/legislative%20reports/2025/Maine%20CSO%202024%20Status%20Report.pdf
- Claim: CWNS CSO need as a sign of unpaid backlog; 'what would change the headline' = Category V collapsing
  - Found: Report shows Category V fell from $59.5B (2012) to $36.5B (-39%), not mentioned
  - Source: https://www.epa.gov/system/files/documents/2024-05/2022-cwns-report-to-congress.pdf

### state-sales-tax-base-erosion-2026

- Claim: FTA 2017 services taxed by state (24-row panel)
  - Found: 19 of 24 rows wrong; only HI, NM, SD, CA, GA match
  - Source: https://taxadmin.org/state-taxation-of-services-by-category-2017/
- Claim: North Carolina taxes 30 services
  - Found: 62 (up from 36 in 2007)
  - Source: https://taxadmin.org/wp-content/uploads/resources/sales-taxation-of-services/by_the_numbers_newsletter_july_august_2017.pdf
- Claim: Washington 158; Illinois 17; Ohio 68; Pennsylvania 55
  - Found: 167; 29; 86; 67
  - Source: https://taxadmin.org/state-taxation-of-services-by-category-2017/
- Claim: Median GST state taxes about 40 services
  - Found: Median is about 62-63 across GST states (computed from the table)
  - Source: https://taxadmin.org/state-taxation-of-services-by-category-2017/
- Claim: Sales share of state tax from Census STC: NM 41.6, SD 52.1, WA 44.8
  - Found: 28.0, 63.8, 60.0 (FY2023 T09 / all taxes); 17 of 24 rows off by more than 2 pp
  - Source: https://www2.census.gov/programs-surveys/stc/datasets/2023/FY2023-Flat-File.txt
- Claim: Services share of PCE 52.1% in 1970, 67.8% in 2024
  - Found: 50.7% and 68.4% (with https://fred.stlouisfed.org/data/PCECA.txt); 2010 is 67.7% vs article 66.2%
  - Source: https://fred.stlouisfed.org/data/PCESVA.txt
- Claim: ITEP: only HI, SD, NM have relatively comprehensive service coverage
  - Found: Matches ITEP wording
  - Source: https://itep.org/whats-exempt-from-state-and-local-sales-taxes/
- Claim: HI 167, NM 164, SD 152
  - Found: Match
  - Source: https://taxadmin.org/state-taxation-of-services-by-category-2017/

### job-switcher-premium-across-cohorts-2026

- Claim: Premium peaked +2.6 pp in March 2022 (switcher 6.4, stayer 3.8), tagged disclosed
  - Found: March 2022: 5.4 vs 4.1 = +1.3. Actual peak +2.2 pp, Nov 2022
  - Source: https://www.atlantafed.org/-/media/Project/Atlanta/FRBA/Documents/research-and-data/data/wage-growth-tracker/wage-growth-data.xlsx
- Claim: Dec 2021: 5.9 / 3.7, tagged disclosed
  - Found: 4.6 / 3.5
  - Source: https://www.atlantafed.org/-/media/Project/Atlanta/FRBA/Documents/research-and-data/data/wage-growth-tracker/wage-growth-data.xlsx
- Claim: National path, 16 points
  - Found: 13 of 16 differ by more than 0.15 pp (e.g. 2023-06 article 5.8/4.6, actual 7.2/5.5; 2020-06 article switcher 3.2, actual 4.4)
  - Source: https://www.atlantafed.org/-/media/Project/Atlanta/FRBA/Documents/research-and-data/data/wage-growth-tracker/wage-growth-data.xlsx
- Claim: Zero premium May 2025; latest about +0.8 pp mid-2026
  - Found: May 2025 -0.1; July 2026 +0.9
  - Source: https://www.atlantafed.org/-/media/Project/Atlanta/FRBA/Documents/research-and-data/data/wage-growth-tracker/wage-growth-data.xlsx
- Claim: ADP industry pay growth low-to-mid 2-3% (finance 3.1, information 2.6, prof. services 3.0)
  - Found: Page returned 403; search result text shows job-stayer pay of 5.2% finance (highest), 4.0% information, 4.1% professional services
  - Source: https://mediacenter.adp.com/2026-08-05-ADP-National-Employment-Report-Private-Sector-Employment-Increased-by-44,000-Jobs-in-July-Annual-Pay-was-Up-4-4?asPDF
- Claim: Industry switcher premiums: four industries at or below zero
  - Found: The tracker workbook publishes no switcher-by-industry series; values are the blog's allocation with no formula
  - Source: https://www.atlantafed.org/-/media/Project/Atlanta/FRBA/Documents/research-and-data/data/wage-growth-tracker/wage-growth-data.xlsx
- Claim: JOLTS quits about 3.0% at peak, 1.9% latest
  - Found: 2.9 (Dec 2021, Mar 2022); 1.9 (Jul 2026)
  - Source: https://fred.stlouisfed.org/data/JTSQUR.txt

## Main theme articles (checked before duplicates were redirected into them)

Only the four most load-bearing numbers of each were checked.

| Post (-research-2026) | Verdict | Action |
|---|---|---|
| macro-growth-trade | sound (spring 2026 vintage) | none |
| demographic-cash-flows | fixable | dependency ratios corrected |
| fiscal-industrial-policy | fixable | unsupported 2022 point removed |
| measurement-science | fixable | citation impact corrected |
| ai-capex-spend | fixable, high severity | rewritten from SEC filings |
| chokepoint-commodities | fixable | rewritten from the USGS MCS 2026 data release |

Second round of main articles:

| Post (-research-2026) | Verdict | Action |
|---|---|---|
| consumer-finance-markets | fabricated figures (flows into delinquency, debt total, saving rate) | rewritten from the New York Fed 2026 Q3 workbook |
| bank-commercial-credit | fixable, lending-standards series did not match the survey | rewritten from Federal Reserve series on FRED |
| ai-compute-demand | fixable, estimated values that are published; one mislabeled share | rewritten from the Epoch AI ownership file |
| energy-systems | fixable, hand-rounded mix values off by a few points; trade shares unchecked | rewritten from OWID, Eurostat and World Bank; trade shares removed |
| ai-power-grid | fixable, unsourced in-between scenario years | those points removed |

Third round of main articles:

| Post (-research-2026) | Verdict | Action |
|---|---|---|
| heavy-industrial-capacity | fabricated (forging count, dry dock shares, aircraft site split) | rewritten from UNCTADstat and World Steel; unsupported parts removed |
| adaptation-economics | fabricated chart series; headline figures sound but old | rewritten from UNEP 2026, CPI 2026 and Swiss Re |
| fiscal-plumbing | fixable, stale dates and outlays, unsourced paths and scores | rewritten from current Treasury and agency figures |

Fourth round of main articles:

| Post (-research-2026) | Verdict | Action |
|---|---|---|
| geopolitics-institutions | fixable, veto counts wrong for most years, GDP shares off, quota increase described as in force | rebuilt from IMF, World Bank and UN data; unsourced charts removed. IMF vote shares come from a secondary copy (the IMF page refused automated access) |
| migration-humanitarian | fixable, stale totals, wrong host and regional figures, one interpolated year | rebuilt from UNHCR and OCHA data |
| ai-financing | fixable, unsourced funding mix, understated cash flow, passed forecast shown as current | rebuilt from SEC filings and dated sources |

Fifth round of main articles (all main articles are now checked):

| Post (-research-2026) | Verdict | Action |
|---|---|---|
| ai-capex-intensity | fabricated, free cash flow margins and many earlier points did not follow from filings; unsourced benchmarks | rebuilt from SEC filings (Oracle revenue from a secondary source) |
| industrial-robotics | fixable, 2025 shown as a forecast after the actual was published; wrong chart points | rebuilt from IFR's 2026 publications; chart connected to the page |
| ai-supply-chain | fixable, superseded forecast, unsourced series and scores | rebuilt from SEMI releases; chart connected to the page |

Sixth round (older posts):

| Post | Verdict | Action |
|---|---|---|
| npl-sites-with-construction-complete-versus-remaining-construction-2026 | sound | title corrected; chart connected to the page |
| medicare-part-d-glp-1-diabetes-spending-2026 | fabricated, totals, drug figures and share wrong | rebuilt from CMS files |
| correspondent-banking-corridor-retreat-2026 | fabricated, concentration figures and post-2022 values invented | rebuilt from CPMI data |
| instant-domestic-rails-vs-swift-for-retail-2026 | fabricated | withdrawn |
| state-unclaimed-property-holdings-versus-dollars-returned-2026 | fabricated | withdrawn |
| single-owner-subsea-cable-risk-2026 | fabricated | withdrawn |

The data, chart, check script and hero files of the three posts withdrawn in this round are unused but
still in the repository, to be deleted by the owner.

Seventh round (older posts):

| Post | Verdict | Action |
|---|---|---|
| platform-earnings-swings-and-household-reliance-2026 | fixable, unverifiable series and two wrong figures | rebuilt from the published 2016 and 2024 figures |
| lead-pipe-replacement-pace-versus-inventory-2026 | fixable, Denver and Pittsburgh figures wrong | rebuilt from EPA and utility reports |
| global-road-deaths-vs-vehicle-stock-2026 | fabricated | withdrawn (files kept) |
| reinsurance-rate-on-line-vs-residual-take-up-2026 | fabricated | withdrawn (files kept) |
| remote-sales-tax-collection-after-wayfair-2026 | fabricated | withdrawn (files kept) |
| registered-apprenticeships-vs-trades-retirements-2026 | fabricated | withdrawn (files kept) |

Eighth round (older posts):

| Post | Verdict | Action |
|---|---|---|
| catalogued-orbital-debris-growth-2026 | fabricated series | rebuilt from the CelesTrak catalog |
| cheap-metro-rent-convergence-2026 | fabricated metro figures | rebuilt from Census and Zillow data |
| corn-and-soybean-export-chokepoints-2026 | fabricated path and port shares | rebuilt from USDA data |
| egg-price-shocks-and-pass-through-2026 | wholesale series mostly estimated | rebuilt from BLS and USDA data |
| spot-container-freight-vs-blank-sailings-2026 | fabricated | withdrawn (files kept) |
| credit-outcomes-of-gig-dependent-households-2026 | fabricated | withdrawn (files kept) |

Ninth round (older posts):

| Post | Verdict | Action |
|---|---|---|
| freight-rail-velocity-versus-shipper-rates-2026 | fabricated series | rebuilt from STB data |
| kidney-wait-time-versus-dsa-transplant-rates-2026 | fabricated charts, wrong study link | rebuilt from the two studies and SRTR |
| local-police-fire-plan-underfunding-2026 | fixable, median gap wrong | rebuilt from PPD and Equable |
| electrician-and-plumber-age-cohorts-2026 | fabricated state shares | rebuilt from ACS microdata |
| epa-pm2-5-smoke-days-versus-population-2026 | fabricated | withdrawn (files kept) |
| global-5g-auction-proceeds-vs-coverage-2026 | fabricated | withdrawn (files kept) |

Tenth round (older posts):

| Post | Verdict | Action |
|---|---|---|
| motor-vehicle-theft-rates-versus-violent-crime-rates-2026 | fixable, state charts invented | rebuilt from FBI estimates |
| time-to-disposition-for-civil-jury-cases-2026 | fabricated | rebuilt on federal courts from Table T-3 |
| trucking-spot-rates-versus-carrier-exits-2026 | fabricated | rebuilt from FMCSA and USDA data |
| ncsc-civil-pending-caseload-per-judge-2026 | fabricated | withdrawn (files kept) |
| plasma-center-density-vs-poverty-2026 | fabricated | withdrawn (files kept) |
| ssa-odar-pending-hearings-versus-average-wait-months-2026 | unverified, unsupported charts | withdrawn (files kept) |

Eleventh round (older posts):

| Post | Verdict | Action |
|---|---|---|
| ucmr5-systems-over-epa-pfas-mcls-2026 | fixable, superseded EPA figures | updated to the July 2026 summary |
| us-counties-with-no-local-news-outlet-2026 | fixable, invented state and year figures | rebuilt from the Medill report |
| us-housing-permits-vs-household-formation-2026 | fabricated metro and regional figures | rebuilt from Census data |
| women-and-men-in-apprentice-trades-2026 | fixable, unsupported changes and trade shares | rebuilt from the IWPR tables |
| us-cattle-herd-at-seventy-year-lows-2026 | fixable, wholesale prices wrong | rebuilt from USDA data |
| average-school-bus-age-versus-epa-clean-school-bus-awards-2026 | fabricated, trend backwards | rebuilt from the survey and EPA report |

Twelfth round (older posts):

| Post | Verdict | Action |
|---|---|---|
| cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026 | fixable, most annual death totals unsupported | rebuilt from the JAMA study and EPA indicator |
| high-hazard-potential-dams-without-emergency-action-plans-2026 | fixable, invented regional and condition figures | rebuilt from the National Inventory of Dams |
| imls-library-visits-versus-electronic-circulation-2026 | fabricated state panel | rebuilt from the IMLS survey files |
| pivotal-trial-sites-by-country-2026 | fixable, unsupported headline and wrong burden shares | rebuilt from a preprint, IQVIA and ABPI |
| blast-furnace-vs-eaf-steel-by-country-2026 | fixable, chart shares wrong | chart rebuilt from worldsteel |
| copper-mine-vs-refinery-geography-2026 | sound (USGS 2025) | left as is |

Thirteenth round (older posts):

| Post | Verdict | Action |
|---|---|---|
| biologically-unsustainable-stocks-share-2026 | fixable, superseded by the 2026 FAO report | rebuilt from FAO 2026 |
| commercial-aircraft-final-assembly-geography-2026 | fabricated site counts | withdrawn (files kept) |
| median-age-at-first-marriage-versus-never-married-share-2026 | fixable, wrong shares and state rows | rebuilt from Census data |
| nfip-repetitive-loss-properties-versus-policies-in-force-2026 | fixable, wrong years and an invalid ratio | rebuilt from GAO testimony |
| oecd-childcare-costs-versus-total-fertility-2026 | fixable, minor | values updated to the current OECD table |
| orbital-launch-cadence-by-operator-2026 | fixable, wrong 2020 figures and unsourced mass shares | rebuilt from the GCAT launch list |

Fourteenth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| us-atc-delay-minutes-by-cause-2026 | fixable, superseded by 2025 data and an invented airline breakdown | rebuilt from FAA OPSNET and BTS |
| us-traffic-deaths-per-vmt-vs-peer-countries-2026 | fixable, per-vehicle rates shown as per-mile | rebuilt from NHTSA and CDC |
| issuer-count-in-municipal-distress-versus-go-ratings-2026 | fabricated, hand-assembled counts | withdrawn (files kept) |
| public-dc-fast-chargers-vs-ev-stock-2026 | fabricated headline, guessed vehicle stocks | rebuilt from IEA Global EV Outlook 2026 |
| ransomware-payments-vs-uninsured-losses-2026 | fabricated central claim | withdrawn (files kept) |
| alliance-capacity-share-on-transpacific-2026 | fixable, unsupported carrier and coast figures | rebuilt from Alphaliner (via The Loadstar) and Sea-Intelligence |

Fifteenth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| us-foreign-aid-obligations-fy1946-fy2025 | fixable, a top-four recipient was missing | rebuilt from ForeignAssistance.gov country data |
| cement-clinker-process-emissions-by-country-2026 | fixable, reconstructed country values | rebuilt from the Global Carbon Project dataset |
| investor-home-purchases-vs-first-time-buyers-2026 | fabricated metro shares | withdrawn (files kept) |
| survival-curves-of-pandemic-era-startups-2026 | fixable, modeled ages and sectors | rebuilt from Census Business Dynamics Statistics |
| small-system-pfas-detections-versus-large-utilities-2026 | fixable, superseded edition and unsupported series | rebuilt from EPA July 2026 summary |
| admitted-homeowners-insurers-exiting-coastal-states-2026 | fixable, overstated shares | rebuilt from Citizens and California reports |

Sixteenth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| summer-heat-deaths-in-sun-belt-metros-versus-national-trend-2026 | fabricated metro counts | withdrawn (files kept) |
| trade-wages-versus-college-majors-2026 | fabricated wage paths, ranking reversed | rewritten from Census ACS microdata and New York Fed |
| diesel-share-of-new-school-bus-deliveries-2026 | fixable, one unsourced year and invented split | rebuilt from School Transportation News surveys |
| us-generic-sterile-injectable-shortages-2026 | fixable, invented series | rebuilt from coverage of the USP report |
| us-share-of-global-source-plasma-2026 | fixable, wrong volumes and shares | rebuilt from Marketing Research Bureau slides |
| homeownership-rate-under-thirty-five-versus-older-cohorts-2026 | fixable, mislabeled year and wrong survey rates | rebuilt from Census tables, through Q3 2026 |

Seventeenth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| rent-burden-share-of-renter-income-2026 | fixable, unsourced metro columns | rebuilt from Harvard JCHS 2026 appendix |
| us-crushed-stone-vs-construction-put-in-place-2026 | fixable, invented price adjustment | rebuilt from USGS, Census and BEA, 2021 to 2025 |
| cropland-values-versus-farm-incomes-2026 | fixable, every farm income value wrong | rebuilt from USDA files |
| vehicle-revenue-hours-versus-passenger-trips-2026 | fixable, wrong mode and agency values | rebuilt from National Transit Database, through 2025 |
| construction-sand-extraction-and-trade-2026 | fixable, wrong European values and unsourced scores | rebuilt from WITS trade data and USGS |
| office-vacancy-versus-conversion-pipelines-2026 | fabricated ratio built on estimates | rewritten from RentCafe and Cushman & Wakefield |

Eighteenth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| subsidy-cost-per-converted-apartment-2026 | fixable, Washington figure badly wrong | rebuilt from NYC, DC and Calgary documents |
| veterinary-antibiotic-sales-vs-human-use-2026 | fixable, old editions and wrong series | rebuilt from EMA and FDA publications |
| ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026 | fixable, estimated regional prices | rebuilt from EIA and AFDC prices |
| institutional-share-of-single-family-rentals-2026 | fixable, unsupported ZIP chart and national share | rebuilt from GAO-24-106643 |
| jail-adp-versus-property-crime-after-2019-2026 | fixable, wrong crime rates, headline reverses | rebuilt from BJS and FBI publications |
| us-farmland-values-usda-nass-2026 | fixable, wrong older values | rebuilt from NASS Land Values 2026 |

Nineteenth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| health-insurance-coverage-gaps-census-2026 | fixable, state count and several values wrong | updated to 2025 from ACSBR-027 |
| oecd-strike-days-per-1-000-employees-2026 | fixable, U.S. series and some averages wrong | rebuilt from ILOSTAT and BLS |
| federal-student-loan-balances-versus-borrowers-in-repayment-2026 | fixable, June 2025 wrong, outdated | updated to September 2026 from FSA |
| hearing-level-allowance-rates-versus-initial-denials-2026 | not verifiable, one chart copied from another | withdrawn (files kept); restore if SSA DI ASR Tables 61 to 63 can be checked |
| ogallala-aquifer-saturated-thickness-decline-2026 | fabricated county table | rewritten at state level from USGS SIR 2023-5143 |
| school-age-smoke-days-in-western-metros-2026 | fabricated | rewritten from EPA AirData |

Twentieth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| state-sales-tax-bases-vs-the-service-economy-2026 | fabricated headline and shares | rewritten from FTA, Census and BEA |
| structurally-deficient-bridges-versus-daily-traffic-2026 | fixable, mislabeled road types and wrong states | rebuilt from the June 2025 National Bridge Inventory |
| us-childcare-price-vs-women-s-prime-age-lfp-2026 | fixable, wrong state prices and unsourced scatter | rebuilt from BLS series and Child Care Aware |
| us-cyber-insurance-premiums-vs-incurred-losses-2026 | fixable, unpublished loss dollars | rebuilt from Aon and NAIC figures, through 2025 |
| us-nevi-corridor-gaps-2026 | fabricated | withdrawn (files kept) |
| usace-lock-unavailability-versus-barge-tonnage-2026 | fabricated lock hours | withdrawn (files kept); can be rebuilt from the Corps annual lock unavailability report |

Twenty-first round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| aging-out-counts-versus-young-adult-housing-instability-2026 | fixable, some exit totals wrong | updated to FY2025 from AFCARS and NYTD |
| real-wage-growth-by-wage-quintile-2026 | fabricated quintile split | rewritten by quartile from the Atlanta Fed tracker; inflation adjustment is ours |
| colorado-river-compact-vs-actual-flows-2026 | sound (natural flows match; the use-versus-entitlement panel is labeled illustrative) | none |
| employer-coverage-of-glp-1-weight-loss-drugs-2026 | fixable, outdated | updated to the KFF 2026 survey |
| farm-share-of-the-food-dollar-2026 | fixable, superseded values | updated to 2025 from USDA ERS |
| first-time-buyer-share-versus-30-year-mortgage-rates-2026 | fixable, outdated and partly unchecked | rebuilt for 2021 to 2026 from NAR and Freddie Mac; 2021 to 2024 NAR values confirmed by search summary only |

Twenty-second round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| generic-price-declines-versus-manufacturer-exits-2026 | fabricated | withdrawn (files kept) |
| ohio-and-mississippi-lock-age-versus-delay-hours-2026 | unsupported | withdrawn (files kept) |
| rail-headcount-after-precision-scheduling-2026 | fabricated, central claim backwards | rewritten from Surface Transportation Board data |
| four-firm-beefpacking-share-2026 | fixable, some shares and regional values wrong or unsupported | rebuilt from USDA and Federal Register |
| rare-disease-trial-desert-map-2026 | unreproducible, constructed shares | withdrawn (files kept) |
| who-glass-bloodstream-resistance-2026 | fixable, mixed sources and wrong drugs | rebuilt from WHO GLASS 2025 Table A5.1 |

Twenty-third round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| afcars-exit-reasons-versus-median-time-in-care-2026 | fixable, outdated, estimate shown as data | rebuilt through fiscal 2025 |
| cash-rents-versus-land-prices-by-state-2026 | unverified state rents | withdrawn (files kept) |
| epa-lead-service-line-unknown-share-by-state-2026 | fixable, most state values unsupported | rewritten from EPA 2025 projections |
| federal-firefighting-contract-aviation-hours-2026 | not checked, source site refused the request | left as is |
| forest-service-suppression-spend-versus-fuels-acres-treated-2026 | sound, two era averages wrong in text | fixed |
| hud-point-in-time-sheltered-versus-unsheltered-counts-2026 | sound, Hawaii split and small values wrong | fixed |

Twenty-fourth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| coverage-gaps-in-gig-and-small-firm-work-2026 | sound, a few secondary values unchecked | left as is |
| fema-major-disaster-declarations-versus-public-assistance-dollars-2026 | sound against a mirror of OpenFEMA, later dollars drift slightly | left as is |
| social-housing-stock-share-in-oecd-2026 | partly checked, country count wrong | count fixed to 18 of 23 |
| us-state-pension-funded-ratios-2026 | not checked, main source refused the request | left as is |
| us-work-stoppage-idleness-versus-union-density-2026 | national series checked, industry chart not checkable | left as is; port strike row worth checking |
| airline-fares-cpi-versus-jet-fuel-prices-2026 | sound, latest fare months unchecked | left as is |

Twenty-fifth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| auto-insurance-cpi-versus-used-car-and-repair-prices-2026 | fixable, 2026 direction backwards | rebuilt from BLS consumer price data |
| bead-allocations-versus-fcc-unserved-locations-2026 | fabricated, location counts worked back from funding | withdrawn (files kept) |
| cbp-southwest-land-border-encounters-versus-prior-peaks-2026 | sound | added the completed fiscal 2026 |
| coffee-and-carbonated-drink-cpi-versus-typical-wages-2026 | fixable, beer series used as soft drinks | rebuilt from BLS data |
| credit-card-90-day-delinquency-versus-revolving-balances-2026 | sound | left as is |
| credit-card-interest-rates-versus-new-account-openings-2026 | rates checked, account openings not checked | one percentage fixed |

Twenty-sixth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| domestic-passenger-yield-versus-load-factor-2026 | fabricated history, interpolated yields | rewritten as load factor story from BTS |
| fao-capture-vs-aquaculture-tonnage-2026 | fixable, wrong history and producers | rebuilt from FAO FishStat 2024 |
| food-at-home-cpi-versus-typical-worker-wages-2026 | fixable, food groups mislabeled | rebuilt from BLS data |
| high-propensity-applications-vs-employer-firms-2026 | fixable, projections and a suppressed state | rebuilt from Census monthly file |
| library-operating-revenue-per-capita-by-state-2026 | fixable, outdated | rebuilt from IMLS fiscal 2024 |
| motor-vehicle-insurance-cpi-versus-median-weekly-earnings-2026 | numbers sound, duplicate subject | merged into the car insurance post with a 301 |

Twenty-seventh round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| nces-public-enrollment-change-by-state-2026 | fixable, mixed population bases | rebuilt from NCES and Census |
| ntd-unlinked-trips-versus-2019-by-agency-size-2026 | fabricated size bands and agency figures | rewritten from FTA monthly data |
| pet-food-and-pet-care-inflation-versus-all-items-cpi-2026 | fabricated, wrong price series | rewritten with the pet series |
| pit-homelessness-versus-rental-vacancy-in-large-cocs-2026 | fixable, incomplete panel and vacancy rates | rebuilt from HUD and Census |
| sports-admissions-cpi-versus-median-weekly-earnings-2026 | history sound, headline quarter not traceable | rebuilt on 2019 to 2024 |

Twenty-eighth round (older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| state-prison-population-versus-violent-crime-rates-2026 | sound with small errors; 2022 violent rates not checked | Hawaii rate, national path and source fixed |
| stranded-spent-fuel-at-shutdown-reactor-sites-2026 | sound | one share fixed; note added on the Palisades restart |
| streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026 | sound | month count in data fixed |
| undergraduate-enrollment-versus-high-school-graduate-cohorts-2026 | stale headline | rebuilt through fall 2024 |
| us-caffeine-drink-disappearance-versus-beverage-cpi-2026 | wrong price series | rewritten with the right series; soft drink volumes removed |
| us-billion-dollar-weather-disasters-ms94skof | duplicate with wrong yearly figures | merged into the other copy with a 301 |
| us-billion-dollar-weather-disasters-2026 | duplicate target | rebuilt from the NOAA event file |

Twenty-ninth round (last of the older posts):

| Post | Verdict | Action |
| --- | --- | --- |
| us-pet-owning-households-versus-veterinary-cpi-2026 | fixable, mixed bases and unchecked history | rebuilt on 1998 to 2024 |
| us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026 | fixable, invented 2010 to 2020 points | rebuilt from the end-2024 inventory |
| uscis-n-400-pending-forms-versus-completions-2026 | invented field office figures | rewritten from USCIS files |
| usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026 | stale, conclusion reversed | rebuilt through 2025-26 |
| usps-cost-coverage-by-product-class-2026 | wrong values for FY2021 to FY2023 | rebuilt from the PRC report |
| usps-first-class-decline-versus-shipping-packages-2026 | stale | rebuilt FY2019 to FY2026 |
| va-disability-claims-pending-versus-average-days-to-complete-2026 | real data, small errors | rebuilt from 16 weekly reports |

Thirtieth round (posts the first check list missed):

| Post | Verdict | Action |
| --- | --- | --- |
| us-brokerage-fintech-investing-bonuses | 663 rows with no source, one checked offer wrong | withdrawn |
| global-ai-data-center-build-tracker | not supported, no source links, double counting | withdrawn |
| major-ai-brands-token-consumption-2022-2026 | comparison mostly estimates | rewritten on Google quarterly statements |
| global-last-mile-delivery-robotics-2026 | untraced totals | rewritten on China Daily figures |
| ai-gpu-packaging-memory-bottleneck-2025 | forecasts shown as results, contradicted itself | rebuilt from TrendForce |
| goldman-sachs-ai-capex-chips-data-centers-2027-2028 | core correct, supplier table unchecked | unchecked tables removed |

Thirty-first round (posts the first check list missed):

| Post | Verdict | Action |
| --- | --- | --- |
| global-electricity-generation-mix-2024 | wrong country count and low-carbon sum | rebuilt on 2025 data |
| china-us-india-gdp-30-years | mixed dollar bases, wrong peak and per-person gap | rebuilt from World Bank data |
| irena-renewable-capacity-record-2024 | stale record claim | rebuilt through 2025 |
| money-market-funds-vs-deposits-2026 | central claim wrong | rebuilt from OFR and H.8 |
| phosphate-fertilizer-export-dependence-2026 | volume chart contradicted its source | rebuilt from TFI |
| bank-loan-chargeoffs-2026 | sound for 2026 Q1 | left as is |

Also rewrote the key takeaways on seven earlier corrected posts, which still showed the old figures.

132 near-duplicate sequel posts were redirected (301, firebase.json) into the 20 main articles, with the owner's approval.

Still to do: audit the rest of the archive; pre-correction hero images of rewritten articles are no longer referenced and can be deleted from public/images.

Thirty-second round (the last of the non-roundup posts the first check list missed):

| Post | Verdict | Action |
| --- | --- | --- |
| global-shipbuilding-gt-delivery-concentration-2026 | fixable | rebuilt on JSEA 2025 figures |
| natural-graphite-mine-concentration-2024 | fixable | rebuilt on USGS 2026 |
| commercial-aircraft-final-assembly-2025 | fixable | rebuilt; line counts limited to what FlightGlobal reports |
| global-remittance-corridors-2026 | fixable | rebuilt on World Bank December 2024 estimates |
| world-currency-pegs | headline false | retitled and rewritten; volatility column removed; regime classes only spot-checked |
| us-industrial-subsidies-vs-tariffs-30-years | not supported in part | rebuilt on two BEA series; tax break series removed |
| deflationary-growth-economies-2025 | not supported | rewritten from World Bank 2025 data |
| us-social-security-trust-fund-depletion-path-2026 | superseded | rebuilt on the 2026 Trustees message |
| oecd-dac-oda-first-drop-2024 | stale | rebuilt on UK statistics for 2024 and 2025 |
| global-refugee-hosting-burden-2024 | tried, unverifiable | fixed three internal contradictions and added a note |
| china-fiscal-revenue-all-budgets-2024 | wrong units | rebuilt on official 2024 actuals |
| ccp-nomenklatura-hierarchy-2026 | wrong about named people | taken down; old address kept as a notice |
| ai-voice-video-music-price-vs-quality-2026 | sound snapshot | one sentence reworded |

Thirty-third round (research roundups, first six):

| Post | Verdict | Action |
| --- | --- | --- |
| demographic-cash-flows-research-2026 | fixable | rebuilt on World Bank and Eurostat |
| measurement-science-research-2026 | fixable | rebuilt on National Science Foundation figures |
| fiscal-industrial-policy-research-2026 | tried, unverifiable | headline softened and a note added |
| macro-growth-trade-research-2026 | stale | rebuilt on the WTO October 2026 outlook |
| ai-power-grid-research-2026 | tried, unverifiable | removed a caveat that contradicted the chart |
| ai-capex-spend-research-2026 | sound | left as is |

Thirty-fourth round (research roundups, next three):

| Post | Verdict | Action |
| --- | --- | --- |
| consumer-finance-markets-research-2026 | sound | left as is |
| chokepoint-commodities-research-2026 | fixable | corrected the import reliance column and noted which totals leave out US output |
| ai-compute-demand-research-2026 | sound | renamed one chart series so the two meanings of Everyone else differ |

Thirty-fifth round (research roundups, next three):

| Post | Verdict | Action |
| --- | --- | --- |
| industrial-robotics-research-2026 | fixable | replaced a wrong sentence about an earlier China robot density figure |
| bank-commercial-credit-research-2026 | sound | corrected how one table is introduced |
| energy-systems-research-2026 | fixable | corrected one cell |
| bank-loan-chargeoffs-2026 | stale links | removed references to a bank-size split the linked post no longer has |

Thirty-sixth round (research roundups, next four):

| Post | Verdict | Action |
| --- | --- | --- |
| fiscal-plumbing-research-2026 | sound | clarified one sentence |
| geopolitics-institutions-research-2026 | tried, IMF figures unverifiable | added today's veto, linked the UN Library list and added a note |
| migration-humanitarian-research-2026 | partly unverifiable | removed an untraced 2026 funding share and added a note |
| ai-financing-research-2026 | fixable | corrected a bond description and two totals |

Thirty-seventh round (research roundups, last four):

| Post | Verdict | Action |
| --- | --- | --- |
| heavy-industrial-capacity-research-2026 | sound | left as is |
| ai-supply-chain-research-2026 | tried, unverifiable | left as is; the SEMI publisher refuses our requests |
| ai-capex-intensity-research-2026 | sound; a few older cells unchecked | left as is |
| adaptation-economics-research-2026 | fixable | corrected a figure mislabeled in the source, a range shown as one year and a broken link |

## Thirty-eighth round (pictures and links)

- Six article images replaced with charts drawn from the articles own figures. Five showed numbers or trends the article does not support (refugee hosting, power grid, state prisons, FEMA, aviation hours); the airline fares image file was unreadable, on the live site too.
- FEMA article: 88 declarations in FY2024 is the high only without COVID-19 (FY2020 had 100). Text and dashboard corrected.
- AI capex spend article: removed a link to a withdrawn post.
- Not replaced: older images that are decorative and state no conflicting figure.
- Noticed, not changed: scripts/qa-investor-home-purchases-vs-first-time-buyers-2026.mjs (for a withdrawn post) and public/images/food-agriculture-us-farmland-values-usda-nass-2026-hero.png (unused) are unreadable files.

## Thirty-ninth round (values earlier rounds left unchecked)

| slug | verdict | action |
| --- | --- | --- |
| state-prison-population-versus-violent-crime-rates-2026 | 2022 violent rates match the FBI's 2022 estimates file (national and 50 states); 2010 and 2022 use different rape definitions; five national violent-rate years did not match the file or the FBI's trend table | definition change disclosed with a rough adjustment (seven states change groups), five years corrected |
| credit-card-interest-rates-versus-new-account-openings-2026 | account openings, limits and sub-660 shares match the Philadelphia Fed 2026 Q1 file; title rounded 17.9% to 17% | title says 18%, note added on the 2026 Q2 file |
| first-time-buyer-share-versus-30-year-mortgage-rates-2026 | 2021 to 2024 shares and ages match NAR's 2022 and 2024 highlight reports | left as is |
| coverage-gaps-in-gig-and-small-firm-work-2026 | part-time offer 18% and 27%, platform 41% non-gig main job, 53.7% and 10.2% match KFF, Federal Reserve and Census | left as is |
| ai-capex-intensity-research-2026 | Oracle FY2020, 2021, 2024, 2025 match Oracle's releases; Alphabet FY2020 and 2021 still unchecked (release did not load, sec.gov refused) | left as is |
| fema-major-disaster-declarations-versus-public-assistance-dollars-2026 | NOAA billion-dollar counts and costs match NCEI's event file (within 0.2 billion dollars) | left as is |

- Still unchecked because the source refused the request: airline fares after January 2025 (BLS) and jet fuel for June and July 2026 (EIA); non-European and provider-mix values in the social housing post (OECD).

## Fortieth round (source links on live posts)

- Requested the source links on the 160 live posts once each, skipping hosts that had refused requests: 319 addresses, of which 299 loaded.
- Two addresses were dead and are replaced: USDA NASS land0826.pdf (the 2026 summary is land0726.pdf; both farmland posts' dollar values appear in it) and the CFPB credit card market report page.
- Not confirmed either way: links where the site refused the request, reset the connection or timed out, and links on hosts skipped for earlier refusals.

## Round 41: headlines against the post's own numbers (December 24, 2026)

All 160 live posts: a script flagged numbers in titles, excerpts, key points and alt text that the article text lacks; titles and correction notes were read side by side; every thumbnail was viewed. No external requests; the library recount used files already downloaded.

- **Real error: library revenue per person.** The IMLS fiscal 2024 file adds a statewide Library for the Blind and Print Disabled whose population served is all of Maryland. We had counted residents twice: Maryland is $62.23, not $31.48, leaves the lowest-twelve chart (Montana enters), and revenue per person rose in all 50 states and DC. No other state has such an entry.
- **Headlines or key points fixed:** border encounters (fiscal 2025 is no longer the lowest), card APR title (later data), crushed stone (price-adjusted spending fell in 2025), card delinquency title (a rate of new lateness, not a level), charge-off title (rates, not dollars), HUD count (names the year), Nigeria (5.5 everywhere), bond total ($289B), American spelling in the power grid post.
- **Left as is:** the illustrated card delinquency thumbnail still says "90-day delinquency rate" for the flow figure.

## Round 42: counting errors in posts built from row-level files (December 24, 2026)

Looked for the class of error behind the Maryland library figure: total or repeated rows in rankings, different sets of entries across years, and mismatched population bases. No external requests.

- **Fixed: jail population and property crime.** A head count of people in jail was indexed beside a crime rate per resident. Using the Bureau of Justice Statistics rate per 100,000 residents, jails were at 87% of 2019 (not 90%) against 85% for property crime.
- **Checked, no change:** chart data of all 156 posts that have it, for total and region rows (those found are labeled and intended); transit trips by agency size (same-agency index matches the all-agency 81.3, and partial 2025 reporters carry 0.08% of trips); PFAS state shares (one count per system); smoke days (one row per metro and day); deflation economies (all countries); sand importers; business applications per new employer (matched cohorts); child care state prices (published figures).
- **Not rechecked from raw rows:** posts whose figures are published totals, and trucking revocations, police and fire pension plans and orbital objects, where only the article's stated method was read.


## Round 43: withdrawal notices read against the evidence (December 24, 2026)

All 47 notices that a visitor can reach were read. Thirteen were rewritten: overstated wording ("not real") or unclear terms ("composites", "synthetic", "constructed", "modeled"), "counts of people" where the series was person-days, and a clearer statement of the nurse turnover link.

Evidence behind figures in notices that the tables above record only as a verdict (from the original check reports, not looked up again):

| Post | Article showed | Source showed |
| --- | --- | --- |
| heat deaths, Maricopa County 2018–2023 | 648 | 2,088 (Arizona Department of Health Services) |
| unclaimed property, Florida returns | $110 million | $428.7 million in claim payments, FY2023-24 |
| road deaths, Thailand 2010, per 100,000 | 32.0 | 45.8 (WHO) |
| smoke, person-days 2023 | 4.2 billion | about 611 million, recount from EPA county air quality records (all PM2.5 sources) |
| container spot rates, May 2025 | falling | SCFI to U.S. West Coast $3,275 (May 23) to $5,172 (May 30) |
| aircraft assembly | deliveries by site, all A220s in Mobile | no published split for A320 or A220; Mirabel omitted |
| remote sales tax | $48.6 billion at 11.4% (implies $426 billion) | Census: $292.6 billion for the same 12 states |
