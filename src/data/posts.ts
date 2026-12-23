import type { Post } from "@/types/post";
import { lane2Posts } from "./lane2/posts";

export const samplePosts: Post[] = [
  ...lane2Posts,
  {
    id: "ai-voice-video-music-price-vs-quality-2026",
    slug: "ai-voice-video-music-price-vs-quality-2026",
    title:
      "Charted: AI Models Tied for First in Voice and Video Cost 7× to 12× Apart",
    excerpt:
      "On blind-vote leaderboards, 7 video models and 7 voice models are statistically tied with the leader, at tracked prices 7× and 12× apart. Across 75 voice models, price barely predicts quality (rank correlation 0.12).",
    category: "Technology",
    themeId: "ai-media-price-vs-quality",
    imageUrl:
      "/images/technology-ai-voice-video-music-price-vs-quality-2026-hero.jpg",
    imageAlt:
      "Dark navy field of price-versus-quality dots for AI voice and video models, with a dashed amber best-value frontier, cyan dots on the models tied for first and a faint audio waveform along the bottom",
    publishedAt: "2026-10-11T12:00:00Z",
    featured: false,
    tags: [
      "AI voice",
      "AI video",
      "AI music",
      "text-to-speech",
      "price per minute",
      "Artificial Analysis",
      "arena Elo",
      "model pricing",
    ],
    content: "Standalone interactive article. The page itself is the static file public/blog/ai-voice-video-music-price-vs-quality-2026.html (restored from the live site on 2026-11-16); this entry feeds the archive, search, related posts and the sitemap.",
  },
  {
    id: "us-foreign-aid-obligations-fy1946-fy2025",
    slug: "us-foreign-aid-obligations-fy1946-fy2025",
    title:
      "Charted: Four Countries Received a Fifth of All U.S. Foreign Aid Since 1946",
    excerpt:
      "Israel, Egypt, Afghanistan and the former South Vietnam received the most. Yearly obligations fell from $105.3 billion in 2023 to $48.3 billion in 2025.",
    category: "Politics",
    themeId: "us-foreign-aid-obligations",
    imageUrl:
      "/images/politics-us-foreign-aid-obligations-fy1946-fy2025-v2-hero.png",
    imageAlt:
      "Bar chart of the largest recipients of U.S. foreign aid since 1946",
    publishedAt: "2026-09-03T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: false,
    visualization: "us-foreign-aid-obligations-fy1946-fy2025",
    layout: "canvas",
    format: "data-story",
    tags: [
      "foreign aid",
      "ForeignAssistance.gov",
      "obligations",
    ],
    keyPoints: [
      "About $3.92 trillion in obligations since 1946, in fiscal 2025 dollars",
      "Israel ($325 billion), Egypt ($184B), Afghanistan ($175B) and former South Vietnam ($158B) received the most",
      "Obligations hit a record $105.3 billion in 2023 and fell to $48.3 billion in 2025",
    ],
    content: `The United States has committed about **$3.92 trillion** in foreign aid since 1946, measured in fiscal year 2025 dollars. **Israel** has received the most, **$325.0 billion**, followed by Egypt, Afghanistan and the former South Vietnam. Those four account for **22%** of the total.

## The largest recipients since 1946

| Recipient | Obligations, billions of FY2025 dollars | Share of all aid |
| --- | ---: | ---: |
| Israel | $325.0 | 8.3% |
| Egypt | $184.5 | 4.7% |
| Afghanistan | $174.8 | 4.5% |
| Vietnam (former South) | $158.2 | 4.0% |
| Ukraine | $129.9 | 3.3% |
| Iraq | $108.6 | 2.8% |
| Korea, Republic of | $104.2 | 2.7% |
| United Kingdom | $95.9 | 2.4% |
| India | $90.7 | 2.3% |
| Turkey | $88.6 | 2.3% |
| France | $85.8 | 2.2% |
| Pakistan | $84.9 | 2.2% |
| Greece | $59.7 | 1.5% |
| Taiwan | $59.5 | 1.5% |
| Italy | $59.2 | 1.5% |

A further **$786.9 billion**, 20% of the total, is recorded for a region or for the world as a whole rather than for one country. We have not divided it up, so country figures are only the money recorded against that country.

## The last ten fiscal years

| Recipient | Obligations, FY2016 to FY2025 |
| --- | ---: |
| Ukraine | $122.0 billion |
| Israel | $41.7 billion |
| Afghanistan | $37.3 billion |
| Jordan | $19.4 billion |
| Iraq | $15.9 billion |
| Ethiopia | $14.6 billion |
| Egypt | $12.8 billion |
| Kenya | $10.5 billion |
| Nigeria | $10.4 billion |
| South Sudan | $9.3 billion |
| Democratic Republic of the Congo | $9.3 billion |
| Syria | $8.6 billion |

## A record, then a sharp fall

Obligations reached **$105.3 billion** in fiscal 2023, the most of any year in the series. They were $88.0 billion in 2024 and **$48.3 billion** in 2025, less than half the 2023 figure.

## What is counted

These are obligations, meaning money the government committed to spend, which can differ from what was paid out in the same year. The totals include both military and economic aid. The file we used does not separate the two. The 1976 transition quarter is added to 1976.

## Source

ForeignAssistance.gov, [country-level data download](https://s3.amazonaws.com/files.explorer.devtechlab.com/us_foreign_aid_country.csv), downloaded December 23, 2026.

**Corrected December 23, 2026:** an earlier version left out the former South Vietnam, the fourth-largest recipient. It gave a total of $3.76 trillion, added a share of worldwide and regional money to each country's figure, understated many years between 1954 and 1975, and showed a military share we could not reproduce.`,
  },
  {
    id: "world-currency-pegs",
    slug: "world-currency-pegs",
    title:
      "155 Countries Still Lock Their Exchange Rate to Someone Else's Currency",
    excerpt:
      "IMF AREAER 2023 de facto classes, updated through September 2026 — two world maps and a country table covering hard pegs, soft parities, dirty floats, crawl-likes, and the dual-rate regimes where the official price is not the price you get.",
    category: "Global Systems",
    themeId: "world-currency-pegs-areaer",
    imageUrl: "/images/global-systems-world-currency-pegs-hero.png",
    imageAlt:
      "Dark navy cinematic world map with countries colored by anchor currency — blue USD pegs across the Gulf and Caribbean, cyan EUR pegs in the CFA franc zone",
    publishedAt: "2026-09-02T20:00:00Z",
    featured: true,
    visualization: "world-currency-pegs",
    layout: "canvas",
    format: "data-story",
    tags: ["currency", "IMF AREAER", "exchange rate", "anchor currency", "peg"],
    keyPoints: [
      "USD remains the dominant anchor — GCC dollar pegs, dollarization in Latin America, Hong Kong's currency board, and the East Caribbean quasi-board all import Fed policy.",
      "The CFA franc zone (655.957 XOF/XAF per euro) and Denmark's ERM II peg (7.46038 DKK per euro) are the largest euro-linked blocs still intact in 2026.",
      "Dual-rate systems in Iraq, Lebanon, Iran, Cuba, and Myanmar mean the published peg is not the rate most people actually pay — yellow outlines flag those rows on the map.",
      "Bulgaria joined the euro area on 1 January 2026; Bolivia abandoned its 6.96 peg in June 2026 — the table marks both as recent exits.",
    ],
    content: "Most major currencies float. A smaller but economically weighty set does not. The IMF's **Annual Report on Exchange Arrangements and Exchange Rate Restrictions (AREAER) 2023**, updated through **September 2026**, classifies every jurisdiction's *de facto* exchange-rate regime — not what the central bank says on its website, but what the spot rate actually did over the past six months.\n\nThis dashboard maps that universe in two views and one table: **Map 1** colors each country by **anchor currency** (USD, EUR, GBP, basket, or other); **Map 2** colors by **IMF de facto class** (no separate legal tender, currency board, conventional peg, crawl-like, stabilized arrangement, other managed). The table below lists all **155** rows with parity, flexibility rule, years on the peg, five-year realized volatility versus the anchor, and current status.\n\n## Why pegs still matter in 2026\n\nExchange-rate pegs are not museum pieces. They determine whether a Gulf petrostate imports the Fed's rate path, whether a Caribbean island can defend 2.70 East Caribbean dollars per U.S. dollar through a debt restructuring, and whether a Hong Kong dollar convertibility undertaking triggers when capital flows reverse.\n\nThe **impossible trinity** still binds: a country cannot simultaneously maintain (1) a fixed exchange rate, (2) an independent monetary policy, and (3) open capital markets. Hard and conventional pegs with open or partially open capital accounts therefore **import** the anchor's interest-rate path. That is why GCC policy rates track the Fed and why Danmarks Nationalbank sets rates versus the ECB — Denmark has not used FX intervention since **December 2022**, holding the krone with rates alone.\n\n## Map 1: USD still dominates the anchor ledger\n\nColor the world by what each jurisdiction locks to, and **blue (USD)** covers the largest land and population mass among pegged economies:\n\n- **Gulf Cooperation Council** — Saudi Arabia (3.75 SAR/USD since 1986), UAE (3.6725), Bahrain, Qatar, Oman, Jordan; Kuwait uses an undisclosed dollar-heavy basket with a daily fix.\n- **Dollarization and currency boards** — Ecuador, El Salvador, Panama (since 1904), Timor-Leste, Kosovo, Montenegro (euroized without ECB membership), Marshall Islands / Micronesia / Palau under the Compact of Free Association.\n- **Currency boards with legal convertibility** — Hong Kong (7.75–7.85 band; convertibility undertakings triggered May–August 2025), Djibouti (177.721 DJF/USD), Bosnia (1.95583 BAM/EUR board), Brunei–Singapore interchangeability at par.\n- **East Caribbean quasi-board** — eight ECCU members at **2.70 XCD/USD**; statutory FX cover ≥60%, actual backing ~99% in 2026.\n\n**Cyan (EUR/DKK)** covers the CFA franc zones (**655.957** XOF/XAF per euro — 81 years in the franc zone), CFP franc territories (119.3317 XPF/EUR), Denmark's ERM II (7.46038 DKK/EUR, the only remaining ERM II member), Cabo Verde, Comoros, and Bosnia's euro board.\n\n## Map 2: IMF classes are finer-grained than \"peg\"\n\nThe IMF's de facto taxonomy distinguishes arrangements that look similar in headlines:\n\n| IMF class | What it means | Examples in this dataset |\n| --- | --- | --- |\n| No separate legal tender | No national FX rate | Ecuador, Panama, Kosovo, Liechtenstein (CHF) |\n| Currency board | Convertibility rule + passive central bank | Hong Kong, Djibouti, ECCU, Bosnia |\n| Conventional peg | Published parity or narrow band | GCC, CFA, Denmark ERM II, Bahamas 2.00 |\n| Stabilized arrangement | Rate inside 2% band for six months, no published peg | Guyana, Honduras, Lebanon (post-crash), Ukraine (wartime) |\n| Crawl-like | Pre-announced or de facto sloping path | China (CFETS basket + 2% USD band), India (since Nov 2024 Article IV), Algeria, Vietnam |\n| Other managed | Residual; often dual-rate | Iran, Cuba, Haiti, South Sudan |\n\n**Stressed** pegs (red ring on Map 2) include Lebanon (official **89,500** LBP/USD after the 1,507 peg collapsed), Iraq (~**18%** Baghdad cash premium over the 1,310 bank sell rate), Libya (SDR peg with a large parallel premium), and Maldives (rufiyaa at the weak edge of its ±20% band).\n\n**Dual / parallel rates** (yellow country outline) mark jurisdictions where the official window is not where most transactions clear — Iraq, Iran, Cuba, Turkmenistan, Eritrea, and others.\n\n## Five-year realized volatility: tight vs fiction\n\nFor hard and conventional single-currency pegs with clean data, five-year annualized volatility versus the listed anchor (Yahoo daily, Sep 2021–Sep 2026) clusters near zero:\n\n- **Bermuda, Brunei, CMA members (Namibia, Lesotho, Eswatini), Bhutan** — **0%** (legal 1:1 or dollarization; `vq: z`).\n- **UAE** — **0.17%**; **Hong Kong** — **0.73%** inside a 1.3% convertibility band (the noisy board on purpose).\n- **Denmark** — **0.36%** versus EUR despite a ±2.25% official ERM II band.\n\nAt the other extreme, **Lebanon** prints **210%** realized vol, **Bolivia** **17.2%** as it exited the 6.96 peg in June 2026, and **Ukraine** **11.3%** under wartime management. A published peg with double-digit vol is usually a label, not a market.\n\n## Recent exits and entries (2024–2026)\n\nThe table flags regime changes that AREAER labels alone miss:\n\n- **Bulgaria** — lev board at 1.95583 ended **1 January 2026** when Bulgaria joined the euro area (status: Exited → euro-area float).\n- **Curaçao / Sint Maarten** — Netherlands Antillean guilder replaced by Caribbean guilder (**XCG**) on **31 March 2025** at the same **1.79** USD peg.\n- **Bolivia** — official **6.96** BOB/USD abandoned **26–29 June 2026**; daily TCO from weighted bank trades (~12.1–12.3 by August 2026).\n- **Nigeria, Egypt, Ethiopia** — spent 2023–24 closing parallel gaps by floating (not in the live peg count).\n- **Iraq** — correspondent-bank FX normalisation from **January 2025**; still dual-rate at end-Aug 2026.\n\n## How to read the table\n\nEach row is one jurisdiction (sovereign or territory). **\"How it's run\"** in the source canvas maps to the **Notes** column here — the dealing window, legal rule, or administrative allocation that actually implements the peg. **Status** = Intact, Stressed (parallel market or recent break), Exited (peg abandoned or euro joined), or Floating union (euro-area member with no national rate).\n\nFilter by anchor, peg kind, status, or region; sort any column. This is **not** a list of every managed float on earth — pure floaters (USD, JPY, GBP, AUD, BRL, MXN as independent policies) are gray on the map. Switzerland appears only as a **2015 exit** from the EUR floor, not a current peg.\n\n## Methodology\n\n**Classification:** IMF AREAER 2023 de facto exchange-rate arrangements, updated with IMF Article IV staff reports and central-bank primary sources through **2 September 2026** (HKMA, ECB/BNB, SNB, CBI, ECCB, CBCS, Banque de France).\n\n**Five-year volatility:** Annualized standard deviation of daily log returns versus the listed anchor currency, Yahoo Finance daily closes, **September 2021 – September 2026**, 252 trading days. `vq: c` = clean series; `n` = robust after dropping |daily move| > 0.5%; `z` = legal 1:1 / dollarization (reported 0%); `x` = missing or peg-broken.\n\n**Map geometry:** Equal Earth–style simplified country paths reused from the upstream research canvas; tiny island territories render as labeled dots.\n\n**What this is not:** A trading signal, a real-time FX feed, or a complete catalog of capital controls. WAEMU's planned **eco** successor to the CFA franc remains delayed; the **655.957** euro peg is what is live today.",
  },
  {
    id: "summer-heat-deaths-in-sun-belt-metros-versus-national-trend-2026",
    slug: "summer-heat-deaths-in-sun-belt-metros-versus-national-trend-2026",
    title: "Withdrawn: Heat deaths in Sun Belt metros",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Global Systems",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-09-02T18:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The metro death counts were not real. Arizona's health department reports about three times as many heat-related deaths in Maricopa County over 2018 to 2023 as we showed.",
    },
  },
  {
    id: "pit-homelessness-versus-rental-vacancy-in-large-cocs-2026",
    slug: "pit-homelessness-versus-rental-vacancy-in-large-cocs-2026",
    title:
      "Charted: Where the Most Homeless People Were Counted in 2025",
    excerpt:
      "New York City and the Los Angeles area held 26% of the national count on one night in January 2025.",
    category: "Politics",
    themeId: "hud-pit-homelessness",
    imageUrl:
      "/images/politics-pit-homelessness-versus-rental-vacancy-in-large-cocs-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the largest local homelessness counts in 2025",
    publishedAt: "2026-09-02T16:30:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization:
      "pit-homelessness-versus-rental-vacancy-in-large-cocs-2026",
    layout: "default",
    content: `HUD's count for one night in January 2025 found **125,683** homeless people in New York City and **67,777** in the Los Angeles area. Together that was **26%** of the national total of 745,652.

## The 24 largest local counts

These areas are HUD's "Continuums of Care," local groups that run the count. Some cover all the parts of a state that have no group of their own.

| Area | People | Unsheltered, % | State rental vacancy, % |
| --- | ---: | ---: | ---: |
| New York City | 125,683 | 3.7 | 5.4 |
| Los Angeles area | 67,777 | 65.5 | 4.8 |
| Seattle area | 16,936 | 57.9 | 6.6 |
| Metro Denver | 10,774 | 19.9 | 5.8 |
| San Jose area | 10,711 | 69.8 | 4.8 |
| Rest of Massachusetts | 10,539 | 4.8 | 3.4 |
| Portland area | 10,526 | 65.7 | 7.3 |
| San Diego area | 9,905 | 57.7 | 4.8 |
| Phoenix area | 9,734 | 53.5 | 8.4 |
| Oakland area | 9,262 | 68.5 | 4.8 |
| Rest of Texas | 9,234 | 57.9 | 11.1 |
| San Francisco | 8,671 | 50.2 | 4.8 |
| Las Vegas area | 7,741 | 54.3 | 6.4 |
| Orange County, CA | 7,710 | 54.1 | 4.8 |
| Chicago | 7,452 | 17.7 | 5.7 |
| Rest of Washington | 7,353 | 53.0 | 6.6 |
| Sacramento area | 6,995 | 56.4 | 4.8 |
| Rest of North Carolina | 6,746 | 33.0 | 6.5 |
| Rest of Georgia | 6,643 | 66.3 | 6.6 |
| Rest of Oregon | 6,255 | 66.7 | 7.3 |
| Boston | 5,540 | 2.4 | 3.4 |
| Philadelphia | 5,516 | 21.4 | 6.5 |
| District of Columbia | 5,138 | 15.5 | 8.1 |
| Honolulu | 4,920 | 56.2 | 8.5 |

## What the vacancy column can and can't show

The states holding these areas had 2025 rental vacancy rates from 3.4% (Massachusetts) to 11.1% (Texas). Large counts appear at both low and high rates.

This is a rough match, not a test. A state's rate is not the rate in one city, the survey has wide margins of error, and a large count partly reflects a large population.

## Sources

U.S. Department of Housing and Urban Development, [Point-in-Time counts by Continuum of Care, 2007 to 2025](https://www.huduser.gov/portal/sites/default/files/xls/2007-2025-PIT-Counts-by-CoC.xlsb). U.S. Census Bureau, [Housing Vacancy Survey, rental vacancy by state](https://www.census.gov/housing/hvs/data/rates/tab1_state05_2026_rvr.xlsx); the 2025 figure is our average of the four quarters.

**Corrected December 23, 2026:** an earlier version left out several of the largest areas and had wrong vacancy rates for some states.`,
    format: "data-story",
    keyPoints: [
      "New York City: 125,683 people",
      "Los Angeles area: 67,777",
      "Together, 26% of the national total of 745,652",
      "State rental vacancy rates alone do not explain where counts are large",
    ],
  },
  {
    id: "first-time-buyer-share-versus-30-year-mortgage-rates-2026",
    slug: "first-time-buyer-share-versus-30-year-mortgage-rates-2026",
    title:
      "Charted: First-Time Buyers Were 22% of Home Purchases in 2026, Near a Record Low",
    excerpt:
      "The typical first-time buyer is now 40. Both figures come from the REALTORS' annual survey covering July 2025 to June 2026.",
    category: "Real Estate",
    themeId: "homeownership-by-age-census",
    imageUrl:
      "/images/real-estate-first-time-buyer-share-versus-30-year-mortgage-rates-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the first-time home buyer share by survey year",
    publishedAt: "2026-09-02T20:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization:
      "first-time-buyer-share-versus-30-year-mortgage-rates-2026",
    layout: "default",
    content: `First-time buyers made up **22%** of home purchases in the National Association of REALTORS' 2026 survey, just above the record low of 21% a year earlier. The typical first-time buyer was **40**, matching the record high.

## Share, age and mortgage rates

| Survey year | First-time buyers, % of purchases | Median age | Average 30-year rate, % |
| --- | ---: | ---: | ---: |
| 2021 | 34 | 33 | 2.90 |
| 2022 | 26 | 36 | 3.74 |
| 2023 | 32 | 35 | 6.29 |
| 2024 | 24 | 38 | 7.02 |
| 2025 | 21 | 40 | 6.69 |
| 2026 | 22 | 40 | 6.33 |

Each survey covers purchases from July of the previous year through June, so we averaged Freddie Mac's weekly rate over the same months.

## Rates alone do not explain it

The first-time share fell to 26% in 2022, before most of the rise in rates, then recovered to 32% in 2023 as rates climbed. Prices, the number of homes for sale, competition from repeat buyers and household finances also matter. Six yearly points cannot separate these.

## Where rates are now

Freddie Mac's 30-year average was **7.15%** in its latest reading for December 2026.

## Sources

National Association of REALTORS, Profile of Home Buyers and Sellers releases for [2026](https://www.nar.realtor/newsroom/first-time-home-buyer-share-inches-up-to-22-median-age-remains-at-record-high-of-40) and [2025](https://www.nar.realtor/newsroom/first-time-home-buyer-share-falls-to-historic-low-of-21-median-age-rises-to-40). Freddie Mac, [Primary Mortgage Market Survey](https://www.freddiemac.com/pmms).

**Updated and corrected December 23, 2026:** the post now includes the 2026 survey. It drops monthly buyer and house price charts, and years before 2021, that we have not checked.`,
    format: "data-story",
    keyPoints: [
      "First-time buyers were 22% of purchases in the 2026 survey, up from a record low of 21%",
      "The median first-time buyer was 40, up from 33 in the 2021 survey",
      "Freddie Mac's 30-year average was 7.15% in December 2026",
    ],
  },
  {
    id: "motor-vehicle-theft-rates-versus-violent-crime-rates-2026",
    slug: "motor-vehicle-theft-rates-versus-violent-crime-rates-2026",
    title:
      "Charted: Vehicle Theft Jumped 46% From 2019 to 2023 While Violent Crime Held Level",
    excerpt:
      "FBI estimates show the vehicle theft rate surging after 2019 and falling 19% in 2024. Violent crime changed by less than 1% from 2019 to 2023.",
    category: "Politics",
    themeId: "motor-vehicle-theft-nibrs",
    imageUrl:
      "/images/politics-motor-vehicle-theft-rates-versus-violent-crime-rates-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the national vehicle theft rate by year",
    publishedAt: "2026-09-02T15:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization:
      "motor-vehicle-theft-rates-versus-violent-crime-rates-2026",
    layout: "default",
    content: `Motor vehicle theft in the United States rose **46%** per resident between 2019 and 2023. Violent crime over the same span barely moved, changing by -0.3%. In 2024 vehicle theft fell **19%**, but stayed above its 2019 level.

## Rates per 100,000 residents

| Year | Vehicle theft | Violent crime |
| --- | ---: | ---: |
| 2014 | 215.4 | 361.6 |
| 2015 | 222.2 | 373.7 |
| 2016 | 237.3 | 397.5 |
| 2017 | 237.7 | 394.9 |
| 2018 | 230.2 | 383.4 |
| 2019 | 220.8 | 380.8 |
| 2020 | 246.0 | 398.5 |
| 2021 | 255.9 | 387.0 |
| 2022 | 284.5 | 388.7 |
| 2023 | 321.3 | 379.5 |
| 2024 | 258.8 | 359.1 |

## States moved very differently

Between 2019 and 2023 the vehicle theft rate rose in 37 of 51 places, counting the 50 states and the District of Columbia. The table shows the six largest increases per resident, then the five largest falls.

| State | 2019 | 2023 | 2024 |
| --- | ---: | ---: | ---: |
| District of Columbia | 329.4 | 1060.5 | 787.2 |
| Maryland | 186.3 | 556.5 | 412.8 |
| Washington | 325.5 | 680.2 | 433.5 |
| Nevada | 364.7 | 681.4 | 475.4 |
| Colorado | 377.2 | 659.5 | 490.6 |
| Illinois | 150.1 | 341.9 | 290.4 |
| South Carolina | 294.0 | 254.7 | 215.1 |
| Florida | 181.9 | 136.5 | 123.0 |
| Utah | 210.2 | 147.2 | 116.5 |
| Oklahoma | 340.5 | 265.2 | 222.6 |
| Alaska | 356.7 | 269.8 | 245.6 |

## Limits

These are FBI estimates of offenses known to police. The FBI estimates for agencies that did not report, and coverage dropped in 2021 when the national reporting system changed, so that year in particular is uncertain. Offenses never reported to police are not counted. The figures do not show why theft rose or fell.

## Sources

[FBI Crime Data Explorer](https://cde.ucr.cjis.gov/), estimated crimes by state, 1979 to 2024.

**Rewritten December 23, 2026:** an earlier version showed state and regional figures that did not match FBI data, including one state whose trend was reversed. All figures now come from the FBI file.`,
    format: "data-story",
    keyPoints: [
      "Vehicle theft per resident rose 46% from 2019 to 2023, while violent crime changed by -0.3%",
      "Theft fell 19% in 2024 but stayed above its 2019 level",
      "The theft rate rose in 37 of 51 places, counting the states and the District of Columbia",
    ],
  },
  {
    id: "bead-allocations-versus-fcc-unserved-locations-2026",
    slug: "bead-allocations-versus-fcc-unserved-locations-2026",
    title: "Withdrawn: broadband funding per unserved location",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Technology",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-31T02:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "Nearly all the unserved location counts were worked backwards from each state's funding, so the ranking meant nothing.",
    },
  },
  {
    id: "federal-firefighting-contract-aviation-hours-2026",
    slug: "federal-firefighting-contract-aviation-hours-2026",
    title:
      "Federal Firefighting Contract Aviation Hours: 81% of LAT/VLAT Time Ran Exclusive-Use in 2021 — CWN Rates Still 54% Higher per Day",
    excerpt:
      "USDA Forest Service calendar-year billing shows large airtanker hours split 81% exclusive-use vs 19% call-when-needed in CY2021 after a 2020 surge year when CWN carried nearly half of LAT/VLAT flight time. Published contract benchmarks still price CWN daily availability 54% above EU.",
    category: "Global Systems",
    themeId: "wildfire-suppression-budget",
    imageUrl:
      "/images/global-systems-federal-firefighting-contract-aviation-hours-2026-hero.png",
    imageAlt:
      "Dark navy cinematic split between exclusive-use and call-when-needed airtanker contract channels over a wildfire ridgeline, indigo and amber hour-share overlay, Visual Capitalist editorial style",
    publishedAt: "2026-09-01T12:00:00Z",
    featured: true,
    visualization: "federal-firefighting-contract-aviation-hours-2026",
    layout: "default",
    content: `When a western megafire pushes past initial attack, incident commanders order **large airtankers** and **Type 1 helicopters** through two different procurement channels. **Exclusive-use (EU)** contracts — the Forest Service also labels them EXU in billing systems — pay vendors a daily availability retainer across a mandatory availability period so aircraft sit crewed and ready at tanker bases. **Call-when-needed (CWN)** contracts keep vendors on a basic ordering agreement: no guaranteed days, no guaranteed hours, but the agency can activate aircraft when fire activity outruns the EU fleet. The policy fight is familiar: EU buys readiness; CWN buys flexibility. The accounting question is sharper: **what share of heavy aviation hours actually flies on each contract type, and how did unit costs move when CWN surged?**

This dashboard joins USDA Forest Service **calendar-year aviation utilization reports** (CY2017–CY2021) with published EU vs CWN tariff benchmarks. The headline for CY2021: **6,247 of 7,678 LAT/VLAT flight hours (81.4%)** billed on exclusive-use contracts, while CWN accounted for the remaining **1,431 hours (18.6%)**. That rebound followed CY2020, when a pandemic-era surge pulled CWN up to **3,950 hours — 46.1% of the LAT/VLAT total**. On rates, a 2018 desk composite of next-generation large airtankers still shows CWN **daily availability 54% above EU** and **hourly flight rates 18% above EU**, even though CY2021's blended IBS flight-time cost fell to about **$8,715 per hour** from **$9,525** in the surge year.

## What the Forest Service counts as a flight hour

The utilization reports summarize **Incident Business System (IBS)** billing extracted through FAMWEB. Flight hours are calendar-year totals (January–December), not fiscal-year suppression appropriations and not acres burned. The **airtanker category** includes all fixed-wing retardant delivery by large airtankers (LAT) and very large airtankers (VLAT); single-engine airtankers and scoopers are tracked elsewhere. **Type 1 helicopters** are the heaviest rotor-wing tier on the national contract list — the category most comparable to LAT/VLAT for extended attack on large fires.

Important caveat: the reports **do not filter to "large-fire" incident codes**. LAT/VLAT assets are ordered overwhelmingly when fires escape initial attack, but the hour tables are contract-channel totals, not a NIFC fire-size cut. Treat the series as **federal heavy-air suppression capacity utilization**, not a precise large-fire-only denominator.

## LAT/VLAT hours swing with fire years — and with surge policy

The five-year LAT/VLAT panel shows how contract-channel shares move when total demand shifts.

| Calendar year | EXU hours | CWN hours | Total hours | EXU share | Era |
| --- | ---: | ---: | ---: | ---: | --- |
| 2017 | 6,829 | 594 | 7,423 | 92.0% | Quiet |
| 2018 | 4,699 | 1,487 | 6,186 | 76.0% | Quiet |
| 2019 | 2,764 | 663 | 3,427 | 80.7% | Quiet |
| 2020 | 4,625 | 3,950 | 8,575 | 53.9% | Surge |
| 2021 | 6,247 | 1,431 | 7,678 | 81.4% | Rebound |

CY2019 was the quietest year in the panel at **3,427 total hours**, with CWN LATs logging just **608 hours**. CY2020 flipped the mix: total hours jumped to **8,575**, and **CWN LAT hours alone hit 3,707** — six times the 2019 CWN LAT tally and triple the five-year CWN LAT average published in the CY2021 report. The Forest Service explicitly tied that pattern to **COVID-19 surge aircraft**, extended CWN activations, and the first heavy use of surge capacity alongside EU assets.

CY2021 partially normalized the contract split even though total hours (**7,678**) stayed well above the quiet-year trough. EXU LAT hours rose to **5,355**, while CWN LAT fell to **757** — below the five-year CWN LAT average. CWN VLAT hours, however, remained elevated at **673**, delivering **5.3 million gallons** of retardant, suggesting surge VLAT capacity stayed economically attractive even as LAT CWN activations cooled.

## Type 1 helicopters tell a different contract story

Rotor-wing hours dominate agency aviation totals — helicopters were **53% of all Forest Service flight hours in CY2021** — but the **contract channel** for Type 1 heavy helos diverged from airtankers in those two years.

In CY2020, **19,293 of 19,434 Type 1 helicopter hours (99.3%)** billed as CWN. The aviation report notes **28 Type 1 helicopters operated under modified CWN contracts** while traditional exclusive-use Type 1 acquisitions were delayed, plus **42 additional surge helicopters** contracted during the pandemic response. EU Type 1 hours that year totaled just **141**.

CY2021 went further: **zero Type 1 EU hours** against **23,228 CWN hours** because the agency awarded **48 Type 1 CWN/surge task orders** after cancelling the planned Type 1 exclusive-use acquisition. Type 2 and Type 3 helicopters still flew meaningful EU hours (**5,359** and **9,654** respectively in CY2021), but the largest rotor-wing tier — the one most often paired with LAT/VLAT on extended attacks — was **entirely CWN-billed** in the published tables.

That asymmetry matters for budget desks: a headline "81% EXU share" for airtankers coexists with a rotor-wing tier that was **100% CWN on Type 1** during the same window.

## Unit costs: availability retainers vs flight-time tariffs

Forest Service airtanker contracts bill on two rails: **daily availability** (aircraft crewed and ready) and **hourly flight time** (retardant missions and repositioning). CY2021 LAT/VLAT expenditures totaled **$180.3 million** in IBS: **$111.8 million (62%)** availability, **$66.9 million (37%)** flight time, and roughly **$1.9 million** standby/other. CY2020 was more expensive at **$206.6 million** total despite similar hour volume, with flight-time pay at **$81.7 million** — implying about **$9,525 per flight hour** blended across EU and CWN versus **$8,715** in CY2021.

Those blended figures are **desk ratios**, not published contract tariffs. They mix EU aircraft (flying more hours on retainer already paid) with CWN activations (higher daily and hourly schedules when ordered). They also include VLAT and LAT models with different fuel burns and retardant capacities.

Published **2018 contract benchmarks** for next-generation large airtankers (BAe-146, RJ85, C-130 composite) remain the cleanest EU vs CWN spread:

| Rate component | Exclusive use | Call when needed | CWN premium |
| --- | ---: | ---: | ---: |
| Daily availability | $30,150 | $46,341 | +54% |
| Hourly flight | $7,601 | $8,970 | +18% |

The Forest Service's **Large Airtanker Modernization Strategy (2018)** summarized the trade even more bluntly: EU LAT all-in costs run about **half** of CWN assets because the retainer buys guaranteed capacity before the first drop. CWN can sit unused — or sit overseas when US demand spikes. Wildfire Today reported that in July 2021 the agency sought **16 CWN airtankers** but could activate only **five**; others were committed abroad.

## Why the mix shifted in 2020 and rebounded in 2021

Three mechanisms show up repeatedly in agency reports and aviation press.

**Surge task orders.** CY2020 introduced surge aircraft across airtankers, scoopers, helicopters, and aerial supervision at negotiated CWN rates. CY2021 continued **90-day CWN surge contracts** (three LATs, two VLATs) alongside EU MAP aircraft.

**Contract acquisition gaps.** Type 1 helicopter EU acquisitions were cancelled or delayed, forcing CWN bridges. Airtanker EU counts fell to **18 EXU and five CWN** on the CY2021 fleet summary — tighter than the CY2020 table listing **13 EXU and 22 CWN** large airtanker line items — but EXU hours still dominated because MAP aircraft fly continuously while many CWN line items never receive orders in mild years.

**Fire demand and cooperator billing.** Roughly **half of CY2021 LAT/VLAT hours** supported non-Forest Service fires — **32% state/local** and **18% Department of the Interior** — under cost-recovery policies. Heavy EU utilization therefore reflects **national pool demand**, not only FS-managed incidents.

## Reading the scatter: more CWN hours ≠ cheaper flight time

The dashboard's hours-versus-$/hour scatter plots CY2020 and CY2021 only (earlier years lack full pay-code disclosure in the desk extract). CY2020 combined **higher total hours** with **higher implied flight $/hour** despite the CWN-heavy mix. CY2021 reduced total LAT/VLAT cost **13%** year over year while shifting hours back toward EU. That pattern fits the contract economics: CWN daily rates punish short activations, while EU spreads availability over more flight hours when fire seasons run long.

## Caveats for analysts and appropriators

**Calendar year vs fire season.** Billing follows calendar-year IBS closes; late-season fires can push hours across year boundaries.

**Dual awards and substitutions.** Some aircraft hold both EU and CWN contracts; vendors substitute tails for maintenance. Fleet counts in summary tables **do not equal** utilized aircraft counts.

**MAFFS and foreign cooperators excluded.** Military Modular Airborne Fire Fighting System hours (**945** fire-support hours in CY2021) and foreign agreement aircraft (e.g., New South Wales) are **not in LAT/VLAT hour totals** but still matter for large-fire capacity.

**MATOC transition.** Since 2023 the Forest Service has moved VLAT/LAT procurement toward **Multiple Award Task Order Contracts (MATOC)**, blending legacy EU/CWN labels. Extend the panel only with new annual reports — do not extrapolate 2021 shares into 2024 fleet counts without fresh IBS extracts.

**Helicopter generalization.** Type 1 CWN dominance in CY2020–2021 may normalize when EU Type 1 contracts return; do not assume rotor-wing shares mirror airtanker shares.

## What to watch next

Appropriations staff typically monitor **EU MAP sizes**, **CWN activation success rates**, and **UTF (unable to fill) tanker requests** — the Wildfire Today series tracks UTF percentages back to 2000. On costs, watch whether **availability share** of LAT/VLAT bills stays above **60%** as EU fleets rebuild: that ratio signals how much of suppression aviation spend buys readiness versus retardant delivery. On operations, the interagency **Aerial Firefighting Use and Effectiveness (AFUE)** study lineage remains the authoritative path toward mission-level effectiveness metrics — but for contract structure, **IBS hour splits by pay code** remain the ground truth this dashboard charts.

The bottom line for CY2021: **exclusive-use contracts still carried four-fifths of large airtanker flight hours**, yet **call-when-needed tariffs remained structurally more expensive**, and the heaviest helicopter tier billed **entirely through CWN**. Federal wildfire aviation is not one contract story — it is a stack of readiness bets, surge valves, and rate schedules that only line up when you separate fixed-wing retardant hours from rotor-wing tiers and read availability separately from flight time.`,
  },
  {
    id: "npl-sites-with-construction-complete-versus-remaining-construction-2026",
    slug: "npl-sites-with-construction-complete-versus-remaining-construction-2026",
    title:
      "58.7% of Final NPL Sites Are Construction Complete, and About 555 Are Not Yet",
    excerpt:
      "At end FY2025, EPA’s final National Priorities List held 1,343 sites. About 788 are estimated past sitewide construction completion; roughly 555 still have unfinished remedial construction. The on-final CC share has clung near 59% since FY2019.",
    category: "Global Systems",
    themeId: "epa-superfund-npl",
    imageUrl:
      "/images/global-systems-npl-sites-with-construction-complete-versus-remaining-construction-2026-hero.png",
    imageAlt:
      "Dark navy cinematic split between a finished remediated landscape and an active containment site, teal and amber accents for construction-complete versus remaining construction",
    publishedAt: "2026-08-26T22:00:00Z",
    featured: true,
    visualization:
      "npl-sites-with-construction-complete-versus-remaining-construction-2026",
    layout: "default",
    content: `The question this dashboard answers is narrow and stubborn: **of the sites still on EPA’s final National Priorities List, how many have finished physical construction, and how many have not?**

At the end of fiscal year 2025, EPA’s Superfund remedial accomplishments report put **1,343 final** NPL sites on the list, alongside **38 proposed** and **459 deleted**. Cumulative sitewide construction completions for NPL sites stood at **1,247** once FY2025’s single sitewide completion is layered onto the FY2024 disclosed total of **1,246**. Subtracting deleted sites from that cumulative milestone leaves an estimated **788 final sites that are construction complete** — **58.7%** of the final list — and about **555 final sites (41.3%) not yet construction complete**.

That split is the headline. Everything else in the charts — RAPC throughput, new-start lead mix, Superfund Alternative Approach (SAA) status, the milestone ladder — exists to explain why finishing *projects* is not the same as finishing *sites*, and why the construction-complete share of the live list refuses to climb.

## What “construction complete” actually means

EPA’s construction-completion milestone is a **sitewide** flag. It means all physical construction required for the cleanup of the *entire* site is finished, even though final cleanup levels may not yet be met. The agency’s own example is a groundwater treatment plant that is built and operating while contaminants continue to be pulled for years. Construction complete is therefore **not** synonymous with “safe forever,” “deleted from the NPL,” or “ready for unrestricted reuse.”

That distinction matters for reading the remaining-construction count. The **555** figure is not a count of abandoned projects. It is an estimate of final NPL sites that have **not yet** cleared the sitewide physical-construction bar. Many of those sites already host active remedial construction; EPA reported **546** remedial construction projects started in prior years that were still under construction or oversight in FY2025, plus **69** new starts.

Sitewide completion is rare relative to project completion. In FY2025, EPA and other project leads finished **72** remedial construction projects (the RAPC measure) but recorded only **one** sitewide construction completion. In FY2024 the ratio was **73** RAPCs to **four** sitewide completions. The dashboard’s “RAPC vs sitewide” panel is the visual version of that gap.

## How the on-final share is estimated

EPA publishes cumulative construction completions and separately publishes final / deleted / proposed inventory. It does **not** always publish a one-line “X final sites are construction complete today” table. This desk therefore estimates on-final construction complete as:

**cumulative NPL construction completions − deleted NPL sites**.

The rationale is EPA policy itself: deleted NPL sites are included on the construction-completion list. If nearly every deleted site has already passed the milestone, the residual after subtracting deletions is a workable estimate of construction-complete sites that remain *listed*. Caveats belong in plain view:

- A small number of deletions or listing corrections could misalign the residual in either direction.
- Cumulative totals for some mid-window years (FY2021–FY2023) are **back-calculated** from the disclosed FY2020 cumulative of **1,221** plus disclosed annual sitewide NPL completions.
- Superfund Alternative Approach agreements (**51** still in active remediation, **18** construction complete at end FY2025) sit **outside** the final-NPL pie and are charted separately.

Treat **788 / 555 / 58.7%** as best available desk estimates anchored to EPA’s disclosed inventory and milestones, not as a SEMS extract row.

## The share that will not move

The stacked history panel is almost boring — and that is the finding. From FY2019 through FY2025, the estimated on-final construction-complete share sits between about **58.7% and 59.2%**. Remaining construction on the final list stays in a narrow band around **540–555** sites even as the final inventory itself drifts between roughly **1,322 and 1,343**.

| Fiscal year | Final NPL | Deleted | Cum. NPL CC | On-final CC (est.) | Remaining (est.) | On-final CC share |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FY2019 | 1,333 | 424 | 1,211 | 787 | 546 | 59.0% |
| FY2020 | 1,327 | 438 | 1,221 | 783 | 544 | 59.0% |
| FY2021 | 1,322 | 447 | 1,229* | 782 | 540 | 59.2% |
| FY2022 | 1,334 | 452 | 1,238* | 786 | 548 | 58.9% |
| FY2023 | 1,336 | 456 | 1,242* | 786 | 550 | 58.8% |
| FY2024 | 1,340 | 458 | 1,246 | 788 | 552 | 58.8% |
| FY2025 | 1,343 | 459 | 1,247* | 788 | 555 | 58.7% |

\\*Cumulative CC derived from prior disclosed total plus annual sitewide completions; FY2024 cumulative and all inventory columns are EPA-disclosed in the annual accomplishments series.

New listings and slow sitewide completions roughly offset each other. EPA added sites to the final list in every year of the window while sitewide completions fell from the high single digits / low teens early in the window to **four** in FY2023 and FY2024 and **one** in FY2025. The live list therefore keeps a large construction-complete middle and a stubborn unfinished tail.

## Projects finish; sites lag

Remedial action project completion (RAPC) is EPA’s incremental construction measure. A single NPL site can require several RAPCs before the entire property qualifies as construction complete. That is why FY2025 can look busy at the project layer — **69** new starts, **546** continuing projects, **72** RAPCs finished, **$766 million** obligated for construction and post-construction work — while the sitewide counter barely ticks.

Lead mix for FY2025 new starts was relatively balanced: **27** government-led, **20** potentially responsible party (PRP)-led, and **22** federal-facility-led. Federal facilities matter disproportionately for complexity; GAO and EPA both note that remaining NPL work skews toward harder media (sediment, fractured rock, emerging contaminants) and toward sites where funding, liability, or technical surprises stretch timelines.

The pipeline bands panel deliberately mixes *site* counts and *project* counts on one axis. Read the labels. **555** remaining-construction *sites* is not comparable one-for-one to **546** ongoing *projects*; some sites host multiple projects, and some projects sit on sites that are already close to sitewide completion.

## Why the remaining 555 stay hard

GAO’s March 2025 Superfund statement (GAO-25-108408) frames the same geography of friction that EPA practitioners describe: discovery of new contaminants or a larger plume than expected; absence of viable PRPs; technical complexity; and resource limits in appropriations and regional staffing. Those factors do not show up as a second pie slice, but they explain why RAPC throughput in the 70s can coexist with single-digit sitewide completions.

IIJA’s Superfund construction surge cleared a backlog of *ready-to-construct* projects in the early 2020s. Clearing a funding queue is not the same as converting the remaining final list to construction complete. Once the easy funded starts are underway, the residual inventory is enriched with long-duration remedies — exactly the sites that inflate the **555** count without quickly becoming the **+1** sitewide completion.

Post-construction obligations also compete for attention. Sites that *are* construction complete still need five-year reviews, operation and maintenance, and sometimes optimization studies. EPA conducted **302** five-year reviews in FY2025. Construction complete is a milestone, not an exit.

## Deletion is a later door

Deletion from the NPL is a separate, later signal: EPA and the state agree no further response is needed to protect human health and the environment. In FY2025 EPA deleted **one** full site and parts of three more, bringing cumulative deletions to **459**. Partial deletions (159 actions at 118 sites as of the FY2025 report) show that even exit is granular.

The milestone ladder therefore reads left-to-right as proposed → final → remaining construction / construction complete → deleted. Construction complete sits in the middle of that ladder for hundreds of listed sites. Communities living next to a construction-complete NPL site still share a listed Superfund address; lenders and redevelopers often wait for deletion or for Sitewide Ready for Anticipated Use (SWRAU) before treating the property as ordinary land.

SWRAU itself requires construction complete plus institutional controls and cleanup goals for media that affect land use. It is a reuse readiness measure, not a substitute for the construction split this post tracks.

## Caveats and reading rules

- **Estimate label.** On-final CC and remaining construction are desk-derived from EPA cumulative CC and deleted counts. Prefer the share (±1 pp of 59%) over false precision in the integer residual.
- **FY inventory timing.** End-of-year accomplishment reports can differ slightly from mid-year Federal Register listing updates (for example, March 2026 listing notices also cite 1,343 final sites).
- **SAA boundary.** The 58.7% figure is a **final NPL** share. Adding SAA construction-complete sites would change the denominator and is not done here.
- **Construction ≠ risk control.** Human-exposure and groundwater-migration control measures are separate EPA tallies and can move without sitewide construction completion.
- **No sequel framing.** This is a standalone cut of the construction milestone versus remaining build — not a geography atlas of every NPL polygon and not a funding deep-dive.

## Bottom line for the brief

**About three in five final NPL sites (≈58.7%, or 788 of 1,343) are estimated construction complete. About two in five (≈41.3%, or 555 sites) still have unfinished construction.** Project-level work remains active — dozens of RAPCs per year, hundreds of ongoing projects — but sitewide completions have slowed to a trickle. Until sitewide completions outrun new final listings by a meaningful margin, the construction-complete share of the live list will keep looking like a flat line near **59%**.`,
  },
  {
    id: "auto-insurance-cpi-versus-used-car-and-repair-prices-2026",
    slug: "auto-insurance-cpi-versus-used-car-and-repair-prices-2026",
    title:
      "Charted: Car Insurance Prices Fell in the Year to July 2026",
    excerpt:
      "The price index for car insurance dropped 4.5%, though it was still 50% above July 2019.",
    category: "Economics",
    themeId: "auto-insurance-cpi-wages",
    imageUrl:
      "/images/economics-auto-insurance-cpi-versus-used-car-and-repair-prices-2026-v2-hero.png",
    imageAlt:
      "Line chart of car insurance and used car price indexes since 2019",
    publishedAt: "2026-08-31T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "auto-insurance-cpi-versus-used-car-and-repair-prices-2026",
    format: "data-story",
    tags: [
      "auto insurance",
      "used cars",
      "CPI",
      "BLS",
      "motor vehicle repair",
      "premium inflation",
      "decoupling",
    ],
    keyPoints: [
      "Car insurance prices fell 4.5% in the 12 months to July 2026",
      "They were still 50% higher than in July 2019",
      "Used cars and trucks were 4.9% cheaper in November 2026 than a year earlier",
      "Body work prices rose 3.6% in the 12 months to July 2026",
    ],
    content: `U.S. car insurance prices in July 2026 were **4.5% lower** than a year earlier, according to the consumer price index. They were still **50% higher** than in July 2019.

## Each July since 2019

| July | Car insurance, 2019 = 100 | Used cars and trucks, 2019 = 100 |
| --- | ---: | ---: |
| 2019 | 100.0 | 100.0 |
| 2020 | 98.1 | 99.1 |
| 2021 | 99.7 | 140.4 |
| 2022 | 107.1 | 149.7 |
| 2023 | 126.1 | 141.2 |
| 2024 | 149.6 | 125.8 |
| 2025 | 157.5 | 131.8 |
| 2026 | 150.5 | 129.4 |

Used car prices jumped in 2021. Insurance prices followed later, with their biggest rises in 2023 and 2024.

## The latest changes

| 12 months to | Car insurance | Used cars and trucks | Body work |
| --- | ---: | ---: | ---: |
| July 2025 | +5.3% | +4.8% | +5.7% |
| July 2026 | -4.5% | -1.9% | +3.6% |
| November 2026 | not published | -4.9% | not published |

So in July 2026 repair prices were still rising while insurance and used car prices were falling.

A price index tracks what comparable coverage costs. It is not the change in any one driver's premium.

## Sources

U.S. Bureau of Labor Statistics consumer price index, series for [insurance](https://db.nomics.world/BLS/cu/CUUR0000SETE) and [used cars](https://db.nomics.world/BLS/cu/CUUR0000SETA02) through DBnomics, and the CPI releases for [July 2025](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2025.pdf), [July 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2026.pdf) and [November 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--NOVEMBER--2026.pdf), in copies hosted by fedprimerate.com.

**Corrected December 23, 2026:** an earlier version said insurance prices were still rising in 2026. They fell.`,
  },
  {
    id: "usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026",
    slug: "usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026",
    title:
      "Winter Colony Loss Hit 40% as Almond Acres Still Need ~2.8M Rented Hives",
    excerpt:
      "BIP/AIA winter loss reached 40.2% in 2024–25 while California almond bearing acres held near 1.39 million. At a conventional 2 colonies per acre, implied hive demand (~2.78M) now exceeds the USDA Jan-1 U.S. stock (~2.63M).",
    category: "Food & Agriculture",
    themeId: "usda-honey-bee-colonies",
    imageUrl:
      "/images/food-agriculture-usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026-hero.png",
    imageAlt:
      "Dark navy cinematic almond orchard rows meeting migratory hive stacks, amber acreage area and rose winter-loss line overlay, Visual Capitalist-style editorial thumbnail",
    publishedAt: "2026-08-30T20:00:00Z",
    featured: true,
    visualization:
      "usda-honey-bee-colony-loss-versus-almond-pollination-acres-2026",
    layout: "default",
    format: "explainer",
    content: `Every February, California's Central Valley becomes the largest temporary livestock market in American agriculture. Almond bloom still depends on rented honey bee colonies trucked in from across the country. The interactive dashboard above asks a narrow question with two public clocks: **how high are winter and annual colony loss rates**, and **how large is the almond acreage that still needs those rented hives**?

The latest prints do not line up comfortably. The 2024–25 national survey from Auburn University and the Apiary Inspectors of America (continuing the Bee Informed Partnership / AIA loss series) estimated **40.2%** winter loss and **55.6%** annual loss — record or near-record mortality rates. USDA NASS, meanwhile, put California **bearing almond acres at 1.39 million** for the 2025 crop. At the industry's conventional stocking rate of about **two colonies per acre**, that acreage implies roughly **2.78 million** hives for a single crop. USDA NASS counted only about **2.63 million** U.S. colonies on January 1, 2025 for operations with five or more colonies. Loss rates and pollination demand are not the same series — but they now collide in the same winter window.

## Two clocks that share one February

Colony **loss rates** from BIP / AIA are mortality rates, not population change. Beekeepers can lose a third of their stock over winter and still enter almond bloom with a rebuilt inventory if they split, buy packages, or import queens aggressively in the preceding months. High loss therefore does not automatically mean fewer colonies on January 1 — it means more replacement work, more cash burn, and more fragile logistics before the first Nonpareil flowers open.

Almond **bearing acres** are a slower clock. USDA NASS California almond tables show bearing acreage climbing from **950,000** in 2015 to **1.39 million** by 2025 — about a **46%** increase in a decade. Nonbearing plantings have slowed from the mid-2010s boom, but the bearing base that must be pollinated each February remains near its peak. Conventional mature orchards still budget roughly **two hives per acre**; heavier set targets and older varieties can push toward **2.5**. Newer self-fertile plantings can lean lower, which is why the dashboard's stocking ladder shows **1.5 / 2.0 / 2.5** scenarios rather than a single official "hive census."

The policy and market question is whether **rising acreage that still needs rented bees** is compatible with **winter loss rates that keep clearing the ~20–22% "acceptable" threshold** beekeepers themselves report in the same surveys.

## Winter loss versus the almond acreage ramp

Pair each winter season with the almond bloom that follows:

| Bloom year | Winter season | Winter loss | Annual loss | CA bearing acres (000s) | Implied demand @ 2/acre (M) | U.S. Jan-1 colonies (M) | Demand / stock |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2016 | 2015-16 | 28.1% | 40.5% | 970 | 1.94 | 2.59 | 75% |
| 2018 | 2017-18 | 30.7% | 40.1% | 1,090 | 2.18 | 2.64 | 83% |
| 2019 | 2018-19 | 37.7% | 40.4% | 1,180 | 2.36 | 2.67 | 88% |
| 2021 | 2020-21 | 33.5% | 50.8% | 1,310 | 2.62 | 2.92 | 90% |
| 2023 | 2022-23 | 37.4% | 48.2% | 1,380 | 2.76 | 2.70 | 102% |
| 2024 | 2023-24 | 37.3% | 55.1% | 1,380 | 2.76 | 2.67 | 103% |
| 2025 | 2024-25 | 40.2% | 55.6% | 1,390 | 2.78 | 2.63 | 106% |

Two patterns stand out. First, **winter loss is volatile** — 21–23% troughs in 2016–17 and 2019–20, then 37%+ peaks in 2018–19, 2022–23, 2023–24, and a new high at **40.2%** in 2024–25. Second, **almond acres are not volatile downward**. Even after soft almond prices in 2022–23 and grower removals of some young plantings, bearing acres stayed glued near **1.38–1.39 million**. The dual-axis panel in the dashboard makes the asymmetry visible: the rose loss line spikes and dips; the teal acreage area only ratchets up.

## When implied demand crossed the national stock

Hive demand here is a **scenario**, not a USDA contract count. Multiply bearing acres by two colonies per acre and you get a February labor ask. Compare that ask with NASS January 1 colony inventories for operations with five or more colonies — the commercial and serious sideline universe that actually moves for almonds.

Through the late 2010s, implied demand usually sat **under** the national Jan-1 stock: about **75–90%** of inventory. From the **2022–23** season onward, the ratio flips above **100%**. That does not mean California literally needs every U.S. colony. It means the conventional stocking math for one crop now exceeds the published national commercial inventory on the date that matters for bloom logistics. Migratory colonies that NASS attributes to California in January are already mostly almond-bound; colonies still sitting in the Dakotas, Florida, or Texas have to move, and replacements after a 40% winter must be built before trucks roll.

The demand-versus-stock panel plots both levels and the share line. The share crossing 100% is the visual headline: almond acres kept their claim on the national hive pool even as loss rates made that pool more expensive to maintain.

## Annual loss is the quieter, harder number

Winter gets the press. **Annual** loss — April to April — is often worse because summer mortality compounds with winter. AIA's 2023–24 survey put annual loss at **55.1%**, then called 2024–25 at **55.6%**. BIP's 2020–21 print was already **50.8%**. Those rates do not mean the national colony count halves each year; they mean commercial operators are continuously replacing stock through splits, packages, and nucs. Replacement capacity is finite, especially when queens, labor, and feed costs jump in the same seasons Varroa and viruses spike.

For almond desks, annual loss matters because it shapes **how many colonies enter fall** — and therefore how brutal the winter rebuild must be before February contracts. A 55% annual mortality environment with 1.39 million bearing acres is a different risk regime from a 40% annual environment with 950,000 acres a decade earlier.

## Stocking rates still decide the gap

Not every acre needs two hives forever. Self-fertile varieties and thinner bloom sets can cut demand. The stocking ladder panel holds 2025 acres fixed and varies colonies per acre:

- **1.5 / acre** → about **2.09M** colonies (~79% of Jan-1 stock)
- **2.0 / acre** → about **2.78M** (~106%)
- **2.5 / acre** → about **3.48M** (~132%)

Self-fertile adoption is real but incomplete. As long as the bearing base is dominated by varieties that still rent bees at conventional rates, the **2.0** scenario remains the planning default growers and brokers use. The ladder is there to show how sensitive the "shortage" narrative is to agronomy, not to declare a hard physical shortfall.

## What the scatter does not prove

Plot winter (or annual) loss against almond acres and you will see later years clustering at high acres and high loss. That is **not** evidence that almond acres *cause* colony loss. Almond bloom is a concentrated pesticide, forage, and transport stress window, and researchers debate its contribution relative to Varroa, viruses, nutrition, and weather. This post does not estimate a causal elasticity. It documents **coincidence under constraint**: the crop that rents the largest share of U.S. commercial colonies is near peak acreage in the same winters when survey mortality is near peak.

Treat the scatter as a risk map for logistics desks — high-acre, high-loss years are the ones where pollination pricing and trucking scramble hardest — not as a regression claim.

## Caveats and source boundaries

Several boundaries keep the story honest:

1. **BIP / AIA loss rates are survey totals**, not a census. Coverage is a minority of colonies (often mid-teens percent of the honey-producing inventory). Bootstrapped confidence intervals are wide in recent years.
2. **NASS Honey Bee Colonies** covers operations with **five or more** colonies and uses a different questionnaire than BIP. Jan-1 totals are the right stock anchor for commercial logistics, but they are not identical to BIP's "colonies at risk" denominators.
3. **Implied hive demand** assumes a uniform 2 colonies per acre. Actual contracts vary by variety, bloom density, and grower preference. Self-fertile acres pull the true aggregate below the 2.0 line; heavy-set contracts push it above.
4. **Loss ≠ inventory decline.** High mortality with aggressive replacement can leave Jan-1 counts roughly flat — which is exactly what the long NASS series shows around **2.6–2.9 million**. The stress shows up in costs and fragility, not always in the headline colony total.
5. **California acres are not national pollination demand.** Almonds dominate the February peak, but other crops rent bees later. This piece isolates almonds because they set the winter bottleneck.

Sources for the dashboard and table: USDA NASS California Almond Forecast (May 2025 acreage), USDA NASS Honey Bee Colonies reports (Jan-1 inventories), and BIP / AIA published national total loss rates through the 2024–25 survey.

## Why the dual series still matters

If winter loss had drifted back toward the long-run average near **29%** while acres held, the story would be "expensive but manageable replacement." If acres had rolled over while losses spiked, the story would be "beekeeping stress without a growing February ask." The uncomfortable case is the one in the data: **acres near peak, losses at records, and a 2-per-acre demand scenario that now exceeds the published Jan-1 national stock**. That is the chart pair the dashboard is built to keep in view — not as panic copy, but as a measurable tension between a perennial crop's pollination math and a livestock system that must remake itself every year before the first almond bloom.
`,
  },
  {
    id: "domestic-passenger-yield-versus-load-factor-2026",
    slug: "domestic-passenger-yield-versus-load-factor-2026",
    title:
      "Charted: U.S. Domestic Flights Were Less Full in 2025",
    excerpt:
      "The domestic load factor fell to 81.7% from 83.71% in 2024. It was 85.11% in 2019.",
    category: "Transport & Logistics",
    themeId: "airline-fares-jet-fuel",
    imageUrl:
      "/images/transport-logistics-domestic-passenger-yield-versus-load-factor-2026-v2-hero.png",
    imageAlt:
      "Bar chart of U.S. domestic airline load factor by year",
    publishedAt: "2026-08-31T04:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "domestic-passenger-yield-versus-load-factor-2026",
    format: "data-story",
    tags: [
      "passenger yield",
      "load factor",
      "BTS",
      "Form 41",
      "domestic aviation",
      "RPM",
      "PRASM",
      "airline economics",
    ],
    keyPoints: [
      "Domestic load factor was 81.7% in 2025, down from 83.71% in 2024",
      "It was 85.11% in 2019",
      "The fullest month in the series was June 2022, at 89.96%",
      "Through September 2026 it was 81.79%",
    ],
    content: `U.S. airlines filled **81.7%** of their domestic seat miles with passengers in 2025, down from **83.71%** in 2024 and **85.11%** in 2019. This measure is called the **load factor**.

## Year by year

| Year | Domestic load factor, % |
| --- | ---: |
| 2015 | 84.98 |
| 2016 | 84.59 |
| 2017 | 84.57 |
| 2018 | 84.46 |
| 2019 | 85.11 |
| 2020 | 58.63 |
| 2021 | 77.68 |
| 2022 | 84.32 |
| 2023 | 83.53 |
| 2024 | 83.71 |
| 2025 | 81.7 |

## Month by month

| Month | 2019 | 2025 | 2026 |
| --- | ---: | ---: | ---: |
| Jan | 79.06 | 78.12 | 77.6 |
| Feb | 81.84 | 78.41 | 79.28 |
| Mar | 86.45 | 80.9 | 82.47 |
| Apr | 85.64 | 80.44 | 79.59 |
| May | 87.3 | 82.73 | 82.4 |
| Jun | 89.29 | 84.98 | 85.45 |
| Jul | 88.99 | 85.58 | 85.52 |
| Aug | 86.27 | 84.09 | 82.04 |
| Sep | 82.38 | 81.02 | 80.51 |
| Oct | 84.54 | 82.44 |  |
| Nov | 82.03 | 78.67 |  |
| Dec | 85.74 | 81.51 |  |

The fullest month in the series, which starts in late 2002, was **June 2022**, at 89.96%. The emptiest was April 2020, at 13.12%. Through September 2026, the year's load factor was 81.79%.

A lower load factor means more empty seats on average. On its own it does not show why, or what tickets cost.

## Source

Bureau of Transportation Statistics, [domestic load factor, all U.S. and foreign carriers](https://www.transtats.bts.gov/Data_Elements.aspx?Data=5).

**Rewritten December 23, 2026:** an earlier version compared ticket yield with how full planes were. Its monthly yield figures were interpolated and much of its older load data was wrong.`,
  },
  {
    id: "uscis-n-400-pending-forms-versus-completions-2026",
    slug: "uscis-n-400-pending-forms-versus-completions-2026",
    title:
      "N-400 Backlog: Pending Naturalization Forms Hit 660k as Quarterly Completions Lag Receipts",
    excerpt:
      "USCIS civilian N-400 pending inventory climbed from 393,563 in FY2024 Q1 to 648,583 by FY2026 Q2 — a 65% rise — while quarterly completions in that window repeatedly fell short of receipts and median processing time stretched from 4.7 to 7.4 months.",
    category: "Politics",
    themeId: "uscis-naturalization-backlog",
    imageUrl:
      "/images/politics-uscis-n-400-pending-forms-versus-completions-2026-hero.png",
    imageAlt:
      "Dark navy cinematic USCIS naturalization queue with rising amber pending bars and teal completion flow lines, Visual Capitalist-style editorial data visualization",
    publishedAt: "2026-08-31T06:00:00Z",
    featured: true,
    visualization: "uscis-n-400-pending-forms-versus-completions-2026",
    layout: "default",
    content: `Every naturalization story eventually lands on Form N-400 — the Application for Naturalization. For applicants, the form is a threshold: English and civics tests, biometrics, interviews, and the oath ceremony. For agency desks, it is inventory math. **Receipts** add cases to the queue. **Completions** — USCIS counts approvals and denials together in its quarterly workload tables — remove them. **Pending** is the stock left at the end of each fiscal quarter.

The question this cut asks is blunt: **did pending N-400 inventory fall as completions rose, or are receipts still filling the queue?** On the eight quarters USCIS published in its FY2026 Q2 workload file, the answer is the second story. Civilian pending climbed from **393,563** at FY2024 Q1 to **648,583** at FY2026 Q2 — a **65%** increase and the highest point in that published series. Total pending including military naturalization categories reached **660,692**. Quarterly completions in FY2026 Q2 (**95,990** civilian) trailed receipts (**135,586**). Median processing time stretched from **4.7** months at FY2024 Q4 to **7.4** months at FY2026 Q2. The interactive dashboard above maps the dual path of pending versus completions, receipts-versus-outflows flow, military stack, annual fiscal-year context, processing-month drift, a field-office scatter cloud, and denial-share composition so readers can see when the queue drained — and when it refilled anyway.

## Two clocks that do not always agree

Pending inventory and quarterly completions are related but not synchronized. A quarter with strong completions can still leave pending higher if receipts arrive faster. Conversely, completions can dip while pending inches up because cases age in place awaiting interview slots, security checks, or post-adjudicative updates.

USCIS publishes N-400 workload in its **Immigration and Citizenship Data** quarterly extracts — the same files Congress mandated in the Consolidated Appropriations Act reporting line for form-level receipts, approvals, denials, pending counts, and processing times. The FY2026 Q2 file (quarterly_all_forms_fy2026_q2_v1.xlsx) carries eight fiscal quarters for civilian Application for Naturalization, from FY2024 Q1 through FY2026 Q2. (FY2024 Q2 is absent from that published slice — a gap readers should note when comparing year-over-year quarters.)

| Fiscal quarter | Received | Completions | Pending | Median processing |
| --- | ---: | ---: | ---: | ---: |
| FY2024 Q1 | 191,731 | 196,401 | 393,563 | 5.2 mo |
| FY2024 Q4 | 271,180 | 220,503 | 507,412 | 4.7 mo |
| FY2025 Q3 | 245,879 | 260,025 | 519,918 | 5.5 mo |
| FY2026 Q2 | 135,586 | 95,990 | 648,583 | 7.4 mo |

The table’s asymmetry is the headline. Only **FY2024 Q3** and **FY2025 Q3** show completions materially above receipts in the civilian series. **FY2024 Q4** is the inflection: receipts jumped to **271,180** while completions slid to **220,503**, draining net capacity and pushing pending above half a million. After that, pending never retreated below **519,918**, even when individual quarters cleared more cases than they received.

## Annual context: record receipts, softer completions

Quarterly files tell the near-term plumbing. USCIS’s **FY2024 Annual Statistical Report** anchors the longer fiscal-year arc. Agency-wide, USCIS received about **994,100** N-400 filings in FY2024 — **166,500** more than FY2023 — while completing roughly **903,600**, down **74,500** from the prior year. Persons actually naturalized totaled **818,500** in FY2024 versus **878,500** in FY2023, with military naturalizations rising to about **16,300**.

That annual pattern mirrors the quarterly stock story: **FY2022** remains the recent peak for completions (**1,075,700**) against **781,200** receipts — a clearance rate above 130% that would shrink any queue if sustained. By FY2024, receipts outran completions again. The annual panel in the dashboard plots receipts, completions, and naturalized persons for FY2020–FY2024 so readers can see the post-pandemic surge and the more recent softening without mistaking one strong quarter for a structural fix.

Receipts respond to eligibility waves — permanent residents who waited the statutory period, mid-decade surges in green-card grants, election-cycle citizenship drives, and fee-policy changes. Completions respond to adjudicator headcount, interview capacity, field-office geography, and policy shifts on interview waivers and evidence requests. When those two response curves diverge, pending is where the tension shows up first.

## Receipts still win most quarters

The flow-balance view is the mechanical heart of the piece. For each quarter, net drain equals completions minus receipts. Positive net drain shrinks inventory; negative net drain adds to pending even if completions are numerically large.

In the civilian series, **FY2024 Q4**, **FY2025 Q1**, **FY2025 Q2**, **FY2025 Q4**, and **FY2026 Q2** all show receipts exceeding completions. FY2026 Q2 is especially stark: completions collapsed to **95,990** — partly a function of quarter length and reporting cutoffs in USCIS’s published tables — while receipts, though lower than peak 2025 quarters, still outpaced outflows by nearly **40,000** cases. Pending jumped **123,591** from FY2025 Q4 to FY2026 Q2, the largest two-quarter rise in the published window.

That is not the profile of a queue that is “healing because completions rose.” It is a queue that **mostly refilled** once receipts reasserted dominance. Completions did rise in several mid-2025 quarters — FY2025 Q2 completions hit **254,306** — but those bursts were not large enough, or not sustained enough, to reverse the half-million-case plateau established after FY2024 Q4.

## Military naturalization: smaller stack, faster clock, same direction

USCIS separates **Application for Naturalization (Military)** in the same quarterly files. Military pending is far smaller — **12,109** at FY2026 Q2 versus **648,583** civilian — but it follows a similar upward path, from **6,882** at FY2024 Q1. Processing times for military categories often read lower (**2.0** months at FY2025 Q1) because statutory expedite authorities and smaller caseloads can shorten the path for service members.

The stacked-bar panel lets readers toggle civilian-only versus total pending. Including military adds roughly **12k** cases at the latest quarter — not the driver of the national story, but relevant for veterans’ advocates tracking whether expedited channels are themselves congested. FY2024 military naturalizations in the annual report rose **34%** year over year even as overall naturalizations fell, underscoring that growth in one channel does not automatically relieve civilian wait months.

## Field offices: where the inventory sits

National pending is an aggregation of field-office queues, and USCIS’s quarterly N-400 by field office files show uneven geography. The dashboard’s office cloud plots pending inventory against median processing months for a FY2025 Q4 snapshot of the largest stacks — **Miami**, **Los Angeles**, **Queens**, **Houston**, and **San Francisco** among the highest pending counts, with San Francisco carrying some of the longest median clocks (**7.8** months in that quarter).

Regional filters in the chart isolate Northeast, Southeast, Midwest, Southwest, and West offices. The spread matters politically: naturalization backlogs are not only a “border state” phenomenon; high-pending offices sit in coastal metros with large immigrant populations and dense interview schedules. When national completions dip, these offices are where applicants feel the delay first — in biometrics reuse timelines, interview reschedules, and oath ceremony batching.

USCIS’s public **processing-times** tool and office-level workload files are the operational companions to the national quarterly tables. This article does not reproduce every office row; it highlights that **pending concentration** and **processing-month dispersion** can widen even when national receipt counts moderate.

## Denials, completions definition, and what “throughput” means

USCIS quarterly **completions** sum approvals and denials — not approvals alone. Denial shares in the civilian series hover around **10–11%** of completions in most quarters, with slight variation. The denial-share panel stacks approved versus denied counts and plots the denial percentage line so readers do not confuse higher completions with higher naturalization rates.

A quarter with more denials still counts as higher completions in USCIS workload accounting because the case left the pending stack. Policy analysts therefore separate **naturalization ceremonies** (persons sworn in) from **case completions** (administrative closure). The annual naturalized-persons line in the FY panel is the closer proxy for citizenship output; quarterly completions are the better proxy for queue drainage.

## Caveats, gaps, and confidence

Several limits bind this analysis. **First**, the published eight-quarter slice omits FY2024 Q2; year-over-year comparisons that skip from Q1 to Q3 understate or overstate seasonal receipt patterns. **Second**, USCIS revises quarterly files when systems reconcile post-adjudicative outcomes; figures here match the FY2026 Q2 v1 extract retrieved in August 2026. **Third**, pending is a stock at quarter-end, not a flow; big oath batches can temporarily lower pending even when underlying receipt pressure persists. **Fourth**, field-office panels sample top pending offices from one quarterly file — useful for geography, not a census of every USCIS site. **Fifth**, processing time is a published median for the form category; individual cases deviate sharply based on interview waivers, Requests for Evidence, and name-check delays. **Sixth**, this cut is Form N-400 only; it does not capture the I-485 adjustment path to citizenship or consular naturalization of children.

DHS **Yearbook of Immigration Statistics** provides longer-run naturalization counts and demographic detail; USCIS annual and quarterly products remain the authoritative source for operational backlog math. Readers comparing this piece to oath-ceremony headlines should align definitions before inferring “backlog cleared.”

## What to watch next

Three levers will shape the next quarterly print. **Receipt seasonality** — FY2024 Q4’s receipt spike shows how election-adjacent filing waves can refill inventory even when adjudication capacity is flat. **Adjudicator and interview capacity** — without sustained completions above **260k** per quarter nationally, pending near **650k** will not unwind quickly. **Processing-time publication** — median months already rebounded from the FY2024 Q4 trough; further increases would signal that aging cases, not just new receipts, are inflating the stock.

For applicants, the practical read is unchanged: eligibility does not guarantee timeliness. For desks tracking immigration operations, the analytic read is sharper: **pending N-400 inventory did not fall because completions rose** in the recent published window. Receipts and completion shortfalls rebuilt the queue to series highs, and the median clock lengthened again. Until completions consistently outpace receipts for several consecutive quarters — the profile seen briefly in FY2022 at the annual level — the naturalization backlog remains in refill mode, not drain mode.
`,
  },
  {
    id: "structurally-deficient-bridges-versus-daily-traffic-2026",
    slug: "structurally-deficient-bridges-versus-daily-traffic-2026",
    title:
      "Charted: 6.7% of U.S. Bridges Are Rated Poor, and They Carry 164 Million Crossings a Day",
    excerpt:
      "Most Poor bridges by number are on rural local roads, but urban interstates carry far more of the traffic. California leads in daily crossings on Poor bridges.",
    category: "Transport & Logistics",
    themeId: "nbi-deficient-bridges",
    imageUrl:
      "/images/transport-logistics-structurally-deficient-bridges-versus-daily-traffic-2026-v2-hero.png",
    imageAlt:
      "Bar chart of daily traffic on poor bridges by state",
    publishedAt: "2026-08-30T20:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization:
      "structurally-deficient-bridges-versus-daily-traffic-2026",
    layout: "default",
    format: "data-story",
    keyPoints: [
      "41,685 bridges, 6.68% of the inventory, were rated Poor as of June 2025",
      "About 164 million vehicle crossings a day use Poor bridges, 3.27% of bridge traffic",
      "Rural local roads have 20,716 Poor bridges carrying 4.0 million daily crossings; urban interstates have 976 carrying 51.0 million",
    ],
    content: `**41,685** of 624,193 bridges in the National Bridge Inventory were rated **Poor** in the June 2025 data, **6.68%** of the total. About **164 million** vehicle crossings a day use them, 3.27% of all traffic over bridges.

## By count, traffic and deck area

| Condition | % of bridges | % of daily traffic | % of deck area |
| --- | ---: | ---: | ---: |
| Good | 43.7 | 42.41 | 41.6 |
| Fair | 49.62 | 54.32 | 53.54 |
| Poor | 6.68 | 3.27 | 4.86 |

A bridge is **Poor** when its deck, superstructure, substructure or culvert is rated 4 or lower on a scale of 0 to 9. Poor does not by itself mean unsafe to use.

## Count and traffic tell different stories

| Road type | Poor bridges | Daily traffic on them, millions |
| --- | ---: | ---: |
| Urban interstate | 976 | 51.0 |
| Urban principal arterial | 1,356 | 27.3 |
| Urban freeway or expressway | 528 | 21.0 |
| Urban minor arterial | 1,838 | 19.0 |
| Rural interstate | 645 | 10.0 |
| Urban collector | 1,583 | 7.4 |
| Rural major collector | 5,657 | 6.7 |
| Rural principal arterial | 835 | 5.6 |
| Urban local | 2,488 | 5.3 |
| Rural minor arterial | 1,449 | 4.8 |
| Rural local | 20,716 | 4.0 |
| Rural minor collector | 3,614 | 1.9 |

Rural local roads have 20,716 Poor bridges, carrying 4.0 million crossings a day. Urban interstates have only 976, carrying 51.0 million.

## States

| State | Daily traffic on Poor bridges, millions | % of the state's bridges rated Poor |
| --- | ---: | ---: |
| California | 21.9 | 4.9 |
| New York | 15.2 | 9.9 |
| Illinois | 11.7 | 9.5 |
| Pennsylvania | 10.4 | 12.1 |
| Massachusetts | 10.3 | 9.4 |
| New Jersey | 7.1 | 5.7 |
| Tennessee | 6.4 | 4.4 |
| Michigan | 6.1 | 11.0 |
| North Carolina | 5.4 | 7.1 |
| Louisiana | 5.4 | 11.2 |
| Missouri | 4.5 | 8.8 |
| Ohio | 4.5 | 4.7 |

By share of bridges, Iowa (18.6%) and West Virginia (17.8%) ranked highest among the states.

Traffic counts in the inventory are estimates that can be several years old, and one vehicle crossing several bridges is counted each time.

## Sources

U.S. Department of Transportation, [National Transportation Atlas Database, National Bridge Inventory](https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services/NTAD_National_Bridge_Inventory/FeatureServer/0), data as of June 20, 2025.

**Corrected December 23, 2026:** an earlier version put road type labels against the wrong figures, had wrong values for most states and included a long-term traffic trend and a repair cost we could not check. Those have been removed.`,
  },
  {
    id: "va-disability-claims-pending-versus-average-days-to-complete-2026",
    slug: "va-disability-claims-pending-versus-average-days-to-complete-2026",
    title:
      "VA Rating Claims: Pending Inventory Fell 42% From Peak as Average Days to Complete Dropped Below 80",
    excerpt:
      "VBA Monday Morning Workload Reports show rating-bundle pending claims peaking near 1.10 million in October 2023, a backlog crest of about 418,000 in January 2024, and an August 2026 read of roughly 633,000 pending with average days to complete (FYTD) near 76 — well below the PACT Act surge.",
    category: "Politics",
    themeId: "va-disability-claims",
    imageUrl:
      "/images/politics-va-disability-claims-pending-versus-average-days-to-complete-2026-hero.png",
    imageAlt:
      "Dark navy cinematic editorial showing stacked claim folders fading into a descending timeline of average days, amber backlog bars shrinking beside cyan speed markers, Visual Capitalist-style data aesthetic",
    publishedAt: "2026-08-30T21:00:00Z",
    featured: true,
    visualization:
      "va-disability-claims-pending-versus-average-days-to-complete-2026",
    layout: "default",
    format: "explainer",
    content: `The Department of Veterans Affairs rates disability compensation claims on a clock that veterans feel in weeks and Congress tracks in months. Two numbers dominate that clock: **how many rating claims are still pending**, and **how many days, on average, it takes VBA to finish the ones it completes**. After the Honoring our PACT Act of 2022 opened new presumptive toxic-exposure pathways, both series spiked. The question for 2026 is whether the surge left a permanent plateau — or whether inventory and speed have both come back down.

This cut uses the Veterans Benefits Administration **Monday Morning Workload Report (MMWR)** Rating Bundle for **USA – All Missions Total**, plus the Transformation national end-product view for claim mix. Average days pending (ADP) describes how old the open inventory is; average days to complete (ADC) — month-to-date and fiscal-year-to-date — describes how long finished claims took. A claim is **backlogged** once it has sat in inventory more than **125 days**. Those definitions matter because pending can fall while backlog share rises if the remaining stock is older, and early-month ADC MTD can look artificially fast when few claims have completed yet.

The interactive dashboard above walks a dual-axis of pending inventory against ADC, the backlog share of pending, a scatter of pending versus ADC FYTD by phase, end-product ladders from peak to latest, original-versus-supplemental mix, and fiscal-year completion totals. The narrative below anchors the same workbook numbers.

## What the PACT Act surge did to the rating bundle

PACT Act claims did not arrive as a gentle ramp. VBA’s published Rating Bundle inventory climbed from about **709,000** pending in early January 2023 to a series peak of **1,098,487** on **October 7, 2023** — a little more than **1.10 million** open rating-bundle claims. That peak sits roughly **55%** above the January 2023 level in this desk cut. The agency was simultaneously receiving new toxic-exposure filings, completing record volumes, and watching older claims age past the 125-day line.

Inventory is not the same as backlog. Pending peaked in October 2023; the **backlog** crest arrived later, at **417,855** on **January 6, 2024**, when nearly **40%** of pending claims were older than 125 days. That lag is the aging math: even as total pending started to ease after October, a large cohort crossed the backlog threshold in late 2023 and early 2024. Average days to complete followed a similar delayed crest — ADC MTD printed **158.6 days** on that same early-January 2024 workbook, with ADC FYTD near **150 days**.

VA leadership publicly framed the surge as a temporary overload rather than a permanent new normal, citing hiring, automation of rating-bundle steps, and a deliberate choice not to starve non-PACT work. The MMWR series is the ledger that tests that claim: if pending and ADC both compress after the crest, the surge looks like a wave; if either sticks, the wave left a higher waterline.

## Pending inventory: from 1.10 million to about 633,000

By **August 22, 2026**, Rating Bundle pending stood at **632,774** — down **42.4%** from the October 2023 peak. The path was not a straight line. Mid-2024 still showed inventories near **970,000**; December 2024 remained above **950,000**. The steeper descent shows up in 2025: July 2025 pending near **742,000**, September 2025 near **634,000**, and a January 2026 trough around **576,000** before a modest rebound into the low-to-mid 600,000s by late August.

That rebound deserves a caveat. Pending rose from the January 2026 trough even while backlog stayed near decade-low shares. Receipts, seasonal filing patterns, and the mix of supplemental versus original claims can lift inventory without restoring the 2023–2024 backlog crisis. The cleaner story is the peak-to-latest drop: more than **465,000** fewer pending rating-bundle claims than at the October 2023 crest.

| Workbook date | Pending | Backlog (>125d) | Backlog share | ADP (days) | ADC FYTD (days) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Jan 7, 2023 | 709,131 | 200,456 | 28.3% | 109.4 | 129.9 |
| Oct 7, 2023 (peak pending) | 1,098,487 | 306,747 | 27.9% | 104.4 | 140.2 |
| Jan 6, 2024 (peak backlog) | 1,048,765 | 417,855 | 39.8% | 122.4 | 149.9 |
| Sep 27, 2025 | 634,240 | 134,048 | 21.1% | 86.4 | 121.0 |
| Aug 22, 2026 (latest) | 632,774 | 71,364 | 11.3% | 62.9 | 76.2 |

The table’s last row is the headline for backlog pressure: **71,364** claims older than 125 days, or about **11.3%** of pending — versus nearly **40%** at the January 2024 crest. Backlog is down **82.9%** from that peak in this series.

## Average days to complete after the surge

Did speed improve once the surge crest passed? The FYTD ADC series says yes. Pre-surge January 2023 ADC FYTD was already elevated at about **130 days**. During the crest window it ran near **150 days**. By late FY2025 (September 2025 workbook) ADC FYTD had compressed to about **121 days**, and by August 22, 2026 it printed **76.2 days** — roughly **half** the early-2024 FYTD pace and well below the January 2023 baseline in this cut.

ADC MTD is noisier. Early-month prints can swing when the completion base is thin: the August 1, 2026 workbook showed ADC MTD near **48 days** on only a few hundred month-to-date completions, while August 22 MTD settled near **69 days** on a much larger base. Prefer **ADC FYTD** for fiscal-year speed and mid/late-month ADC MTD for point-in-time reads. Average days pending followed a cleaner descent — from **122 days** at the backlog peak to about **63 days** in late August 2026 — meaning the open inventory is not only smaller but younger.

VA press releases in 2025–2026 have highlighted record-low average processing times and backlog milestones under 100,000 and then under 70,000. The MMWR Rating Bundle numbers in this desk cut are consistent with that direction even when the exact press-round figure and the Rating Bundle All Missions Total differ slightly by scope and as-of date. Treat press headlines as communication; treat the workbook as the reproducible series.

## Completions: record throughput, not a quiet year

Inventory falls for two reasons: fewer receipts, or more completions. The fiscal-year completion totals lean hard on the second. VA reported about **2.49 million** compensation and pension completions in FY2024 and a new record of **3,001,734** in FY2025 — more than **3.0 million** decisions in a single fiscal year. That is not a story of a quiet claims shop waiting out the surge; it is a story of output rising enough to chew through an elevated stock while new PACT-related and non-PACT claims continued to arrive.

Throughput does not automatically mean every veteran’s wait fell evenly. Supplemental entitlement claims dominate the Transformation mix — roughly three-quarters of pending in both the October 2023 peak view and the August 2026 latest view. Original entitlement is a smaller slice of inventory but often a larger share of political attention because it is a veteran’s first rating decision. End-product detail shows EP 020 increase claims still the largest pending bucket, with EP 040 AMA supplemental and EP 110/010 originals carrying higher backlog shares than increase work even after the national backlog collapse.

## End products and original-versus-supplemental mix

At the October 28, 2023 Transformation peak view, EP 020 (increases) alone held about **527,000** pending claims. By August 22, 2026 that bucket was about **269,000**. EP 040 AMA supplemental fell from about **269,000** to about **197,000**; EP 110 originals with seven or fewer issues from about **152,000** to about **87,000**. Survivors (EP 140) and pension originals (EP 180) are smaller absolute stocks but still show backlog-share compression.

The mix pie barely moved in percentage terms: original entitlement near **25%** of pending at peak and about **25%** again in August 2026; supplemental near **74–75%**. Absolute levels fell across the board. That stability is useful: the post-surge inventory is smaller, not a radically different species of claim. What changed more is age structure — backlog shares inside each major EP — more than the original/supplemental composition of the pile.

## Caveats, definitions, and what this desk cut does not claim

Several limits keep the story honest. First, **Rating Bundle USA – All Missions Total** is not identical to every public “claims backlog” press figure; press rooms sometimes cite compensation and pension backlog or other inventory frames. Second, **ADC MTD** early in a month is a thin sample — do not treat a single early-August print as the year’s speed. Third, **completed** counts in MMWR are workload metrics, not grant rates; faster average days do not by themselves say approval rates rose or fell. Fourth, PACT-related versus non-PACT splits appear in separate PACT Act dashboards and can show different average days than the all-missions Rating Bundle average. Fifth, fiscal-year completion totals reset each October 1, so mid-year FYTD completion levels are not comparable to full-year records without that calendar in mind.

This post also does not forecast FY2027 receipts. A new legislative expansion, exam-capacity shock, or systems outage could rebuild inventory even with today’s faster ADC. The evidence in the August 2026 workbook is historical: pending well below the 2023 peak, backlog near an **11%** share of pending, and ADC FYTD near **76 days** after a crest near **150**.

## Reading the dashboard and the bottom line

Use the dual-axis panel for the core question — pending (or backlog) against ADC across the full window, the surge window, or since January 2025. Switch ADC FYTD versus ADC MTD to see how much early-month noise matters. The backlog-share area chart isolates aging pressure. The scatter colors phases from pre-surge through post-recovery. The EP ladder and mix panels show *which* claims remain; the FY completions bars show *how much* output cleared the pile.

**Bottom line:** VBA’s Rating Bundle did absorb a PACT Act–era surge that pushed pending near **1.10 million** and backlog near **418,000**. By late August 2026, pending was about **633,000** (−42% from peak), backlog about **71,000** (−83% from peak), and ADC FYTD about **76 days** — substantially faster than the surge crest and faster than the early-2023 baseline in this series. Average days to complete did fall after the PACT Act surge. The remaining question for veterans is distributional — which end products and which stations still sit above the national average — not whether the national inventory is still stuck at the 2023 peak.`,
    keyPoints: [
      "Rating-bundle pending peaked at 1,098,487 on Oct 7, 2023; latest Aug 22, 2026 read is 632,774 (−42.4%).",
      "Backlog (>125 days) peaked at 417,855 on Jan 6, 2024 and stood at 71,364 (11.3% of pending) by Aug 22, 2026 (−82.9%).",
      "ADC FYTD fell from ~150 days near the crest to 76.2 days by Aug 22, 2026 — below the Jan 2023 baseline (~130 days).",
      "FY2025 completions hit a record 3,001,734 compensation and pension claims, helping chew through elevated inventory.",
    ],
  },
  {
    id: "credit-card-interest-rates-versus-new-account-openings-2026",
    slug: "credit-card-interest-rates-versus-new-account-openings-2026",
    title:
      "20.94% Card APR Versus New Accounts Still 17% Below the 2022 Peak",
    excerpt:
      "Commercial-bank all-accounts credit-card APRs print at 20.94% in May 2026 — 6.4 points above the 2021 trough — while large-bank new accounts in 2026 Q1 remain 17.9% below the 2022 quarterly peak.",
    category: "Consumer Finance",
    themeId: "credit-card-delinquency-fed",
    imageUrl:
      "/images/consumer-finance-credit-card-interest-rates-versus-new-account-openings-2026-hero.png",
    imageAlt:
      "Dark navy cinematic dual-path graphic with a rising rose APR curve over teal descending new-account bars and a translucent credit-card silhouette, Visual Capitalist-style editorial thumbnail",
    publishedAt: "2026-08-30T22:00:00Z",
    featured: true,
    visualization: "credit-card-interest-rates-versus-new-account-openings-2026",
    layout: "default",
    content: `The price of revolving credit and the pace of new revolving accounts no longer move together. Federal Reserve G.19 commercial-bank interest rates on credit-card plans print an all-accounts average of **20.94%** in **May 2026** (2026 Q2 survey month) — only **0.82** percentage points below the **21.76%** peak in **2024 Q3**, and still **6.43** points above the **14.51%** trough in **2021 Q4**. Over the same post-hike window, Philadelphia Fed FR Y-14M large-bank originations show quarterly new accounts at **17.12 million** in **2026 Q1**, **17.9%** below the **20.86 million** cycle high in **2022 Q3**. Calendar-year openings fell from **79.2 million** in **2022** to **68.9 million** in **2024** and only edged to **69.6 million** in **2025**. The dashboard above pairs those series: dual-axis path, APR×accounts scatter, annual ladders, underwriting mix, and regime bars.

## What each series actually measures

G.19 **terms of credit** are survey averages of commercial-bank interest rates on credit-card plans. The Board publishes two cuts that matter for this question. **All accounts** (FRED \`TERMCBCCALLNS\`) blends interest-bearing and non-interest-bearing balances; it is the cleaner “sticker APR” path for the industry. **Accounts assessed interest** (\`TERMCBCCINTNS\`) covers only revolvers who paid finance charges — it sits higher, peaking at **23.37%** in **2024 Q3** and printing **22.15%** in **May 2026**. Neither series is a consumer-facing offer distribution; both are bank-reported averages.

New-account volume here is not a household census. The Philadelphia Fed’s Large Bank Credit Card Data aggregates FR Y-14M filings from BHCs, IHCs, and covered savings-and-loan holding companies with **$100 billion** or more in assets that meet card-portfolio materiality thresholds. \`RCCCONUMACT\` counts new accounts; \`RCCCOORG\` sums original credit limits in dollars; \`RCCCOACTPCTSCORELT660\` tracks the share of those new accounts with scores below **660**. The panel is large-bank heavy by design. The New York Fed Consumer Credit Panel supplies stock context — credit-card balances stood near **$1.26 trillion** in **2026 Q2** — but does not replace the Y-14M origination pulse for this dual-axis cut.

## The APR ascent that did not reverse

From **2019** through early **2022**, all-accounts APRs lived in a narrow band around **14.5–15.1%**. The break came with the policy-rate cycle. By **2022 Q3** the all-accounts print was **16.27%**; by **2022 Q4** it was **19.07%**; by **2023 Q4** it was **21.47%**. The peak arrived in **2024 Q3** at **21.76%**. Since then the series has drifted only modestly: **21.47%** (2024 Q4), **21.37%** / **21.16%** / **21.39%** / **20.97%** across **2025**, then **21.00%** and **20.94%** in the first two **2026** prints. That is a plateau, not a unwind. Assessed-interest APRs tell the same story with a higher intercept: they crossed **22%** in **2023 Q2**, topped **23.37%** in **2024 Q3**, and remain above **22%** in the latest print.

For households that revolve, the economic meaning is blunt. A **6-plus** point lift on an interest-bearing balance compounds into larger minimum payments and slower principal paydown even when nominal purchase volume holds up. CFPB market reporting has separately documented that general-purpose purchase volume kept climbing into **2024** even as APRs rose — a reminder that price and activity are not the same object.

## New accounts: peak in 2022, cooler thereafter

Y-14M new-account counts rebuilt quickly after the **2020 Q2** collapse (**9.2 million**). By **2021 Q4** they were **20.58 million**; **2022 Q2–Q4** printed **20.35**, **20.86**, and **20.57 million** — the cycle crest. **2023** stayed hot: four quarters between **18.17** and **19.95 million**, summing to **77.5 million** for the year. The break is **2024**. First-quarter openings fell to **16.80 million** (−**7.4%** year over year and −**15.5%** quarter over quarter), and the rest of **2024** never recovered the **19–21 million** band. Full-year **2024** openings were **68.9 million**, roughly **13%** below **2022**.

**2025** did not restore the prior pace. The year opened at a soft **15.40 million** in Q1 — the weakest post-2021 quarter — then recovered into the mid-to-high teens, finishing at **18.93 million** in Q4. The annual total (**69.6 million**) is essentially flat versus **2024** and still **about 12%** below the **2022** peak year. **2026 Q1** printed **17.12 million**, still **17.9%** under the **2022 Q3** high-water mark. Credit-limit dollars tell a parallel story: peak **$114.8 billion** in **2023 Q2**, softest recent print **$97.1 billion** in **2025 Q1**, latest **$105.5 billion** in **2026 Q1**.

## Underwriting tightened even as sticker APRs stayed high

The composition of who got approved shifted with the rate path. The share of large-bank new accounts with scores below **660** peaked near **25.2%** in **2021 Q4**, then ground down to a trough of **15.6%** in **2024 Q3**. Implied average original limits rose from roughly **$4.5k** in late **2021** to about **$6.1k** by **2026 Q1**. Banks did not simply slam the door; they redirected capacity toward higher-score borrowers with larger assigned lines while the subprime share of *new* accounts compressed. That mix shift helps explain why dollar limit originations fell less than account counts from the **2023** peak: fewer thin-file accounts, larger limits on the accounts that clear.

A modest reopening in the sub-660 share — back to **19.2%** by **2026 Q1** — has not restored **2022**-style volume. The underwriting panel in the dashboard shows the two lines diverging: sub-660 share down, average limit up, through the heart of the high-APR regime.

## Three regimes on one chart

Collapsing the quarterly path into regimes clarifies the answer to the brief. In a **pre-hike plateau** (**2019 Q1–2022 Q1**), average all-accounts APR was about **14.8%** and average quarterly openings about **17.0 million**. During the **APR ascent** (**2022 Q2–2023 Q4**), average APR jumped to roughly **19.2%** while openings stayed near **19.9 million** — price rose first; volume had not yet cooled. In the **high-APR, slower-openings** window (**2024 Q1–2026 Q1**), average APR sits near **21.3%** while average quarterly openings fall to about **17.3 million**. The scatter view makes the same point geometrically: elevated-APR quarters cluster left-of-peak on the account axis.

| Metric | 2021 trough / late-2021 | Cycle peak | Latest print |
| --- | --- | --- | --- |
| All-accounts APR (G.19) | 14.51% (2021 Q4) | 21.76% (2024 Q3) | 20.94% (2026 Q2) |
| Assessed-interest APR | 16.44% (2021 Q4) | 23.37% (2024 Q3) | 22.15% (2026 Q2) |
| Large-bank new accounts / quarter | 20.58M (2021 Q4) | 20.86M (2022 Q3) | 17.12M (2026 Q1) |
| Credit-limit originations / quarter | $93.2B (2021 Q4) | $114.8B (2023 Q2) | $105.5B (2026 Q1) |
| Sub-660 share of new accounts | 25.2% (2021 Q4) | 15.6% trough (2024 Q3) | 19.2% (2026 Q1) |
| Calendar-year new accounts | 73.0M (2021) | 79.2M (2022) | 69.6M (2025) |

## What the dual path means for households and issuers

For issuers, a high APR plateau with cooler origination volume is a portfolio-management equilibrium, not a paradox. Existing revolvers carry finance-charge yields near cycle highs; new-account acquisition can be paced to credit performance and funding costs without chasing **2022** unit volume. For households, the combination is less friendly: fewer new lines at the margin, especially for lower-score applicants during the trough, while the cost of carrying balances on accounts that already exist remains elevated. NY Fed CCP stock still shows a large revolving book — **$1.26 trillion** in **2026 Q2** — so the APR plateau bites a wide stock even when the flow of *new* accounts slows.

Seasonality still matters. First quarters routinely soft-print after holiday openings, and **2025 Q1** / **2026 Q1** fit that pattern. The annual totals remove most of that noise: **2024** and **2025** are both well below **2022–2023**. That is the durable signal.

## Caveats and what this desk is not claiming

Several limits apply. First, Y-14M is a large-bank panel, not the universe of credit unions, smaller banks, or fintech-issued cards outside the reporting perimeter; national CFPB origination charts can diverge in level even when they rhyme in direction. Second, G.19 APRs are commercial-bank averages, not the distribution of offers a shopper sees on comparison sites, and they do not isolate promotional 0% periods. Third, account counts and credit-limit dollars answer different questions — a stable dollar total with fewer accounts is a larger average line, not identical credit supply. Fourth, **2026 Q2** openings are not yet in the Y-14M print used here; the dashboard carries Q1 account and limit levels beside the newer G.19 APR for visual continuity and flags that carry explicitly. Fifth, panel revisions can rewrite history when firms enter or exit FR Y-14M reporting.

This desk also does not equate slower openings with weaker household demand alone. Underwriting, marketing appetite, competitive rewards economics, and charge-off expectations all gate origination. The joint fact remains: **commercial-bank card APRs stayed elevated above 20.9% while large-bank new-account pace cooled from its 2022 peak and has not recovered.** That is the answer to the core question.

## Sources

- Federal Reserve Board, G.19 Consumer Credit (terms of credit at commercial banks)
- FRED series TERMCBCCALLNS and TERMCBCCINTNS
- Federal Reserve Bank of Philadelphia, Large Bank Credit Card and Mortgage Data (FR Y-14M); FRED RCCCONUMACT, RCCCOORG, RCCCOACTPCTSCORELT660
- Federal Reserve Bank of New York, Quarterly Report on Household Debt and Credit (Consumer Credit Panel)
- Consumer Financial Protection Bureau, The Consumer Credit Card Market (2025 report to Congress)

**Corrected December 23, 2026:** the first quarter of 2024 fall from the previous quarter is 15.5%, not 17%.`,
  },
  {
    id: "pet-food-and-pet-care-inflation-versus-all-items-cpi-2026",
    slug: "pet-food-and-pet-care-inflation-versus-all-items-cpi-2026",
    title:
      "Charted: Pet Services Prices Rose Faster Than Pet Food and Inflation",
    excerpt:
      "From 2019 to 2024, pet services including vets rose 35.5%, pet food 23.1% and all consumer prices 22.7%.",
    category: "Economics",
    themeId: "companion-animal-economy",
    imageUrl:
      "/images/economics-pet-food-and-pet-care-inflation-versus-all-items-cpi-2026-v2-hero.png",
    imageAlt:
      "Line chart of pet food, pet service and overall consumer prices since 2019",
    publishedAt: "2026-08-30T22:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "pet-food-and-pet-care-inflation-versus-all-items-cpi-2026",
    layout: "default",
    content: `From 2019 to 2024, U.S. prices for pet services, including veterinary care, rose **35.5%**. Pet food rose **23.1%**, and consumer prices overall 22.7%.

## Price levels

| Year, 2019 = 100 | Pet food | Pet services, incl. vets | Vet services | All consumer prices |
| --- | ---: | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 100.0 | 100.0 |
| 2020 | 100.1 | 103.4 | 103.7 | 101.2 |
| 2021 | 100.8 | 108.1 | 108.1 | 106.0 |
| 2022 | 111.1 | 117.5 | 117.6 | 114.5 |
| 2023 | 122.9 | 127.9 | 128.7 | 119.2 |
| 2024 | 123.1 | 135.5 | 138.2 | 122.7 |

## The latest 12-month changes

| 12 months to, % | July 2025 | July 2026 | November 2026 |
| --- | ---: | ---: | ---: |
| Pet food | 0.1 | 1.3 | 2.5 |
| Pet services, incl. vets | 5.6 | 4.5 | 3.9 |
| Vet services | 6.4 | 4.7 | 5.9 |
| All consumer prices | 2.7 | 3.4 | 3.7 |

In all three of these months, pet food prices rose more slowly than prices overall, and vet services rose faster.

These are price indexes. They do not show what a household spends on a pet.

## Sources

U.S. Bureau of Labor Statistics through [DBnomics](https://api.db.nomics.world/v22/series?series_ids=BLS/cu/CUUR0000SS61031,BLS/cu/CUUR0000SERB02,BLS/cu/CUUR0000SS62054,BLS/cu/CUUR0000SA0&observations=1). CPI releases for [July 2025](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2025.pdf), [July 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2026.pdf) and [November 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--NOVEMBER--2026.pdf), in copies hosted by fedprimerate.com. Index levels rebased to 2019 are our calculation.

**Rewritten December 23, 2026:** an earlier version used the price series for restaurant meals and laundry in place of pet food and pet care. Its pet figures were wrong.`,
  },
  {
    id: "streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026",
    slug: "streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026",
    title:
      "11 Points Closed: Streaming Video CPI Versus Cable and Satellite TV Since 2019",
    excerpt:
      "Cable, satellite, and live-streaming TV CPI is up 27.6% since 2019, while purchase/subscription/rental-of-video CPI is up 14.2%. The stream−cable gap bottomed at −24.4 pp in March 2023 and has closed 11 points to −13.4 as of July 2026.",
    category: "Economics",
    themeId: "streaming-versus-cable-cpi",
    imageUrl:
      "/images/economics-streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026-hero.png",
    imageAlt:
      "Dark navy cinematic dual-path graphic with amber cable-TV dish silhouette and sky-blue streaming play icon flanking a teal closing-gap ribbon, Visual Capitalist-style thumbnail for streaming versus cable CPI",
    publishedAt: "2026-08-30T21:00:00Z",
    featured: true,
    visualization: "streaming-video-cpi-versus-cable-and-satellite-tv-cpi-2026",
    layout: "default",
    content: `Households did not swap one bill for another overnight. They stacked apps on top of broadband while traditional multichannel TV held a large and rising price path. The Bureau of Labor Statistics (BLS) does not publish a single “Netflix CPI,” but it does publish a usable pair: **cable, satellite, and live streaming television service** (CUUR0000SERA02) on one side, and **purchase, subscription, and rental of video** (CUUR0000SERA04) — the closest published proxy for third-party video subscriptions and rentals — on the other. Rebased to 2019 calendar-year averages = 100, **July 2026** prints cable at **127.6** (+**27.6%**) and video purchase/subscription/rental at **114.2** (+**14.2%**). The stream−cable gap is **−13.4** percentage points. That gap bottomed at **−24.4** pp in **March 2023** and has since closed **11** points — a catch-up story, not a completed convergence.

The dashboard above is built for that race: dual indexes, gap area, year-over-year pace, annual ladder, quarterly scatter, and a latest-level bundle bar that also brings in internet services and all-items CPI-U.

## What each BLS series actually prices

**Cable, satellite, and live streaming television service** covers residential TV subscriptions: basic and expanded cable, satellite, live TV delivered on internet-connected devices when it is part of a TV-provider product, premium movie channels, and related equipment and fees. BLS’s residential telecommunications factsheet is explicit about what is **out**: standalone, third-party pre-recorded video-on-demand streaming services (the familiar app stacks) are excluded from that cable index.

**Purchase, subscription, and rental of video** (SERA04) is the recreation-group series that picks up purchases, subscriptions, and rentals of video content outside that cable/satellite live-TV frame. It is imperfect as a pure “streaming-only” meter — physical and transactional rental still exist in the item concept historically — but it is the published index desks can rebase and compare without inventing a private price panel. A sibling entry-level series, **subscription and rental of video and video games** (SS62055), runs hotter (+**46.1%** since 2019 as of July 2026) because games ride along; this brief treats SERA04 as the cleaner video-content comparator and shows SS62055 as a sensitivity check in the bundle panel.

**Internet services** (CUUR0000SEEE03) matter because streaming without broadband is a theoretical product. Internet CPI is up **14.3%** since 2019 on the same rebase — almost identical to SERA04’s **14.2%** — while all-items CPI-U is up **30.6%**. Cable TV service has roughly matched the all-items climb; the video subscription/rental proxy has not.

## The 2019–2023 divergence

Through the pandemic and the early cord-cutting years, the two video paths diverged hard. Cable’s 2019-average-based index climbed steadily: **104.3** in 2020, **108.6** in 2021, **112.9** in 2022, **118.8** in 2023. Video purchase/subscription/rental **fell** in the first three of those years on the same scale — annual averages of **93.0**, **89.2**, and **91.9** — before a modest 2023 rebound to **96.4**. Competitive promotions, expanding library competition, and a still-maturing subscription stack kept measured video-content prices soft even as traditional TV packages kept ratcheting.

The gap (stream index − cable index) opened from near zero in 2019 to an annual average of **−22.4** pp in 2023. The monthly trough was **−24.4** pp in March 2023. That is the arithmetic behind “streaming still looked cheap relative to cable on BLS meters” even as households complained about stacking too many apps: the cable meter rose; the video subscription/rental meter lagged.

Calendar-year averages on the 2019 = 100 scale:

| Year | Cable TV idx | Video sub/rental idx | Gap (pp) | Internet idx | All-items idx |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 0.0 | 100.0 | 100.0 |
| 2020 | 104.3 | 93.0 | −11.4 | 101.4 | 101.2 |
| 2021 | 108.6 | 89.2 | −19.4 | 102.9 | 106.0 |
| 2022 | 112.9 | 91.9 | −21.0 | 104.6 | 114.5 |
| 2023 | 118.8 | 96.4 | −22.4 | 108.5 | 119.2 |
| 2024 | 121.6 | 101.9 | −19.7 | 111.7 | 122.7 |
| 2025 | 124.4 | 106.3 | −18.1 | 111.1 | 125.9 |
| 2026 (Jan–Jul) | 126.5 | 113.2 | −13.3 | 114.1 | 129.5 |

## The catch-up since the 2023 trough

From the March 2023 trough, the story flips from “streaming soft” to “streaming accelerating.” Video purchase/subscription/rental crossed back above its 2019 average in 2024 (annual **101.9**) and kept climbing: **106.3** in 2025, **113.2** for the January–July 2026 average, **114.2** in the July 2026 print. Cable kept rising too — to **127.6** in July — but more slowly on a year-over-year basis.

July 2026 year-over-year rates make the catch-up visible without a long chart: video sub/rental **+7.8%**, cable **+2.8%**, internet **+3.5%**, all-items **+3.4%**. Peak cable YoY in this window was **6.6%** (September 2023). Peak video sub/rental YoY was **10.0%** (December 2025). The gap closed from **−24.4** pp to **−13.4** pp — **11** points of repair — while remaining clearly negative. Streaming has not “caught” cable on the cumulative 2019 base; it has stopped falling further behind at the same pace.

## Internet is the silent co-bill

Any household that cancelled a $80–$120 multichannel package and kept three $12–$18 apps still pays a broadband bill. On the CPI meters, internet services have behaved more like the video subscription/rental proxy than like cable TV: **+14.3%** since 2019 versus cable’s **+27.6%**. That does not mean broadband is cheap in dollars — CPI indexes are not average ticket prices — but it does mean measured internet **price change** has not been the explosive leg of the entertainment stack since 2019. The expensive leg, on BLS’s published paths, remains traditional multichannel TV service.

When the dashboard overlay adds internet and all-items, the visual is consistent: cable tracks near the all-items climb; video sub/rental and internet form a lower pair; the gap ribbon between cable and video is the briefing object.

## Why “closing the gap” is not the same as “streaming got cheap”

Three distinct claims get tangled in consumer commentary. First, **levels**: many households still pay less per month for a few apps than for a full cable tier — that is a bill-composition fact, not what these indexes measure. Second, **cumulative price change since 2019**: cable’s index rose nearly twice as much as the video subscription/rental proxy (**27.6%** vs **14.2%**). Third, **recent acceleration**: since the 2023 trough, video subscription/rental inflation has outrun cable on a YoY basis, closing **11** pp of the gap without erasing it.

If a desk only quotes the third claim (“streaming prices are soaring”), it misses that cable is still higher on the 2019 = 100 ladder. If it only quotes the second (“streaming is still the bargain path”), it misses the post-2023 catch-up that is already in the monthly prints. The honest one-liner for July 2026 is: **streaming’s published proxy remains ~13 pp behind cable on a 2019 base, but that deficit is 11 pp narrower than the March 2023 trough.**

## Caveats that should travel with every gap print

Several caveats belong next to the −13.4 pp headline. First, **SERA04 is not a pure SVOD index** — it is purchase, subscription, and rental of video; transactional and physical residue can still move the series. Second, **cable’s item includes live-streaming TV products sold by TV providers**, so “cable versus streaming” is not a clean brick-versus-app split; it is multichannel/live-TV service versus the broader video purchase/subscription/rental item. Third, BLS **excludes** standalone third-party SVOD from the cable index by design — which is why SERA04 is needed as the comparator, imperfect as it is. Fourth, indexes are **not average household bills**; mix shifts, promotions, and quality adjustments (including telecommunications hedonics BLS documents for bundled plans) can move indexes without matching any one provider’s list price. Fifth, **October 2025** is missing from the published extract used here and is dropped from monthly panels; annual 2025 averages use the eleven available months. Sixth, **SS62055** (video and video games) runs much hotter and should not be substituted silently for SERA04 when the claim is about video content alone.

None of those caveats restore a zero gap or erase the trough-to-latest closure. On the published NSA CPI-U series, rebased to 2019, video purchase/subscription/rental still sits below cable — and closer than it was in early 2023.

## What the comparison is for

The stream-versus-cable CPI gap is a briefing tool for media, broadband, and household-budget desks — not a verdict on which product households “should” buy. It answers a narrow question: since 2019, how far has the published video subscription/rental price path closed on cable and satellite television service? As of **July 2026**, cable is **+27.6%**, video sub/rental is **+14.2%**, the gap is **−13.4** pp, and **11** points of the **−24.4** pp trough have been closed. Use the dashboard’s window and overlay toggles to hold the 2020–23 divergence, the post-2023 catch-up, or the full 2019–2026 race — and keep SERA04, SS62055, and the cable live-streaming item labeled as the distinct BLS concepts they are.
`,
    format: "data-story",
    keyPoints: [
      "Jul 2026: cable CPI +27.6% vs 2019; video purchase/sub/rental +14.2%; gap −13.4 pp",
      "Gap trough −24.4 pp in Mar 2023; 11 pp closed by Jul 2026",
      "Jul 2026 YoY: video sub/rental +7.8% vs cable +2.8%; internet +3.5%",
      "Internet services +14.3% since 2019 — tracks video sub/rental, not cable",
    ],
  },
  {
    id: "high-hazard-potential-dams-without-emergency-action-plans-2026",
    slug: "high-hazard-potential-dams-without-emergency-action-plans-2026",
    title:
      "Charted: About 1 in 7 State-Regulated High-Hazard Dams Has No Emergency Plan",
    excerpt:
      "The national inventory records no emergency action plan for 1,977 of 13,688 such dams. Among those rated poor or unsatisfactory, the share is 22.7%.",
    category: "Global Systems",
    themeId: "nid-high-hazard-dams",
    imageUrl:
      "/images/global-systems-high-hazard-potential-dams-without-emergency-action-plans-2026-v2-hero.png",
    imageAlt:
      "Bar chart of states with the most high-hazard dams lacking an emergency plan",
    publishedAt: "2026-08-30T19:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization:
      "high-hazard-potential-dams-without-emergency-action-plans-2026",
    layout: "default",
    format: "explainer",
    content: `The National Inventory of Dams lists **13,688** state-regulated dams as having high hazard potential. **1,977** of them, or 14.4%, are recorded as having no emergency action plan.

"High hazard potential" describes what would happen if a dam failed: loss of life is likely. It does not mean the dam is in bad condition.

## Plan status

| Status | Dams | Share |
| --- | ---: | ---: |
| Has a plan | 11,492 | 84.0% |
| No plan | 1,977 | 14.4% |
| Plan not required | 205 | 1.5% |
| Not recorded | 14 | 0.1% |

## By condition rating

| Condition | High-hazard dams | Share with no plan |
| --- | ---: | ---: |
| Satisfactory | 4,786 | 4.6% |
| Fair | 4,998 | 16.2% |
| Poor | 2,171 | 22.0% |
| Unsatisfactory | 437 | 25.9% |
| Not Rated | 777 | 36.7% |

Among dams rated poor or unsatisfactory, 591 of 2,608, or 22.7%, have no plan. These are dams where a plan may matter most.

## States with the most dams lacking a plan

| State | Without a plan | High-hazard dams | Share |
| --- | ---: | ---: | ---: |
| North Carolina | 469 | 1,435 | 32.7% |
| Texas | 328 | 1,598 | 20.5% |
| South Carolina | 168 | 625 | 26.9% |
| Indiana | 108 | 244 | 44.3% |
| New Mexico | 105 | 205 | 51.2% |
| West Virginia | 94 | 369 | 25.5% |
| Ohio | 81 | 363 | 22.3% |
| Maryland | 61 | 97 | 62.9% |
| Georgia | 56 | 502 | 11.2% |
| Florida | 53 | 104 | 51.0% |

## What is left out

Only dams regulated by a state are counted here. That excludes federally regulated dams that no state regulates, and all of Alabama's, since the inventory lists none of them as state-regulated. A plan on file also says nothing about how current it is or whether it has been practiced.

## Sources

[U.S. Army Corps of Engineers, National Inventory of Dams](https://nid.sec.usace.army.mil/api/nation/csv), download dated December 17, 2026. The counts and shares are ours.

**Rewritten December 23, 2026:** an earlier version showed regional gaps, state figures and a breakdown by condition that did not come from the inventory. They have been replaced with counts from it.`,
  },
  {
    id: "undergraduate-enrollment-versus-high-school-graduate-cohorts-2026",
    slug: "undergraduate-enrollment-versus-high-school-graduate-cohorts-2026",
    title:
      "−14.8% vs −5.5%: Undergrad Headcount Versus HS Graduate Cohorts",
    excerpt:
      "NCES fall undergraduate enrollment fell from 18.1 million in 2010 to 15.4 million in 2022 while recent high-school completer cohorts stayed near 3.0–3.2 million — the enrollment gap is mostly intensity, not a vanishing graduating class.",
    category: "Economics",
    themeId: "college-enrollment-nces",
    imageUrl:
      "/images/economics-undergraduate-enrollment-versus-high-school-graduate-cohorts-2026-hero.png",
    imageAlt:
      "Dark navy cinematic dual-ribbon graphic with descending teal undergraduate enrollment curve versus a flat amber high-school graduate cohort ribbon, Visual Capitalist-style editorial thumbnail",
    publishedAt: "2026-08-30T18:00:00Z",
    featured: true,
    visualization:
      "undergraduate-enrollment-versus-high-school-graduate-cohorts-2026",
    layout: "default",
    format: "data-story",
    keyPoints: [
      "Fall undergrad headcount: 18.08M (2010) → 15.40M (2022), −14.8% from the peak",
      "CPS recent HS completers: 3.16M (2010) → 2.99M (2022), only −5.5%; 3.22M by 2024",
      "Undergrads per completer: 5.72 → 5.15 — a ~10% compression of intensity",
      "Almost all of the lost headcount sits in 2-year institutions (−39%); 4-year rose +3%",
    ],
    content: `Two series, not one story. The National Center for Education Statistics publishes fall undergraduate enrollment in degree-granting postsecondary institutions through the IPEDS Fall Enrollment component (Digest table 303.70). Separately, the October Current Population Survey counts recent high-school completers ages 16 to 24 and the share enrolled in college by that October (Digest table 302.10). Pair them and the post-2010 campus story stops looking like a simple “fewer graduates.” From **2010 to 2022**, undergrad headcount fell **14.8%** while the completer cohort fell only **5.5%**. The ratio of undergrads to same-year completers compressed from **5.72** to **5.15**.

The interactive dashboard above keeps that pairing open. **Dual track** indexes both series (toggle **2010 = 100** or **2019 = 100**). **Ratio** plots undergrads per completer. **2yr vs 4yr** shows where the headcount left. **Immediate rate** splits October enrollment of recent completers into 2-year and 4-year paths. **Gap** contrasts the 2010 peak, a 2022 counterfactual that holds the 2010 ratio, and the observed 2022 stock. **Scatter** places each year in completer-index × undergrad-index space.

## Peak headcount, softer pipelines

Fall 2010 remains the modern high-water mark for undergraduate enrollment: **18.08 million** students. By fall 2022 — the latest actual IPEDS cut used here — the stock was **15.40 million**, a loss of **2.69 million** seats, or **14.8%**. That decline was not a one-year pandemic shock. Enrollment drifted lower through the 2010s, then stepped down again in **2020–21**. The pandemic years account for a large slice of the cumulative drop from peak, but they sit on top of a decade-long slide rather than inventing it.

High-school completer counts tell a quieter story. CPS estimates put recent completers at **3.16 million** in 2010 and **2.99 million** in 2022 (−5.5%). Completer prints bounce with sampling noise — 2012 printed **3.20 million**, 2021 printed a soft **2.73 million**, and **2024** rebounded to **3.22 million**. The important qualitative point is stability near **three million**, not a collapse that could mechanically explain a **2.7 million** undergrad drawdown on its own.

## The intensity meter: undergrads per completer

Dividing fall undergrad headcount by that year’s completer count is a rough **intensity** meter. It is not a yield rate for a single graduating class: undergrad stock includes continuing students, adult learners, international students, and multi-year spells. It does ask a useful desk question — how many undergrads does the system carry per recent completer?

| Year | Undergrad (M) | HS completers (K) | Ratio | Immediate college % |
| --- | ---: | ---: | ---: | ---: |
| 2010 | 18.08 | 3,160 | 5.72 | 68.1 |
| 2015 | 17.05 | 2,965 | 5.75 | 69.2 |
| 2019 | 16.56 | 3,178 | 5.21 | 66.2 |
| 2020 | 15.88 | 3,118 | 5.09 | 62.7 |
| 2021 | 15.45 | 2,731 | 5.66 | 61.8 |
| 2022 | 15.40 | 2,987 | 5.15 | 62.0 |

From **2010 to 2022** the ratio fell about **10%**. Hold the **2010** ratio against the **2022** completer count and the implied undergrad stock is about **17.1 million**. Observed enrollment was **15.4 million** — a gap near **1.7 million** students relative to that simple counterfactual. Cohort shrinkage explains part of the undergrad decline; the larger remainder is weaker attachment of enrollment to each completer cohort.

## Immediate enrollment softened — mostly at 2-year colleges

CPS immediate college enrollment — the share of recent completers enrolled in a 2- or 4-year institution by October — peaked near **70%** in **2009** and printed **68.1%** in **2010**. By **2022** it was **62.0%**; **2024** recovered only to **62.8%**. The composition shift inside that total is sharper than the headline.

In **2010**, **26.7%** of recent completers were at 2-year colleges and **41.4%** at 4-year institutions. By **2022**, the 2-year immediate rate had fallen to **16.9%** while the 4-year rate rose to **45.1%**. In **2024** the 2-year rate bounced to **20.7%** and the 4-year rate eased to **42.1%**, but the decade-scale pattern remains: **community-college immediate enrollment absorbed most of the rate loss**. That matches the IPEDS level split below.

## Almost all of the lost headcount is 2-year

IPEDS undergrad enrollment by institution level makes the stock story concrete. **2-year** undergrad enrollment fell from **7.68 million** in 2010 to **4.66 million** in 2022 — a **39%** decline. **4-year** undergrad enrollment rose from **10.40 million** to **10.74 million** (+**3.3%**). The national undergrad drawdown is, to a first approximation, a community-college and 2-year-sector story, not a uniform retreat from bachelor’s campuses.

That matters for interpretation. A desk that reads “college enrollment is down 15%” as “selective 4-year demand collapsed” misplaces the geography of the loss. Four-year stocks held or edged up even as total headcount fell. Two-year stocks shed millions of students — the same sector where immediate enrollment rates among recent completers fell hardest.

## Why cohorts alone do not close the gap

Three mechanisms sit between a stable graduating class and a thinner undergrad stock.

**First, participation intensity.** Lower immediate enrollment rates, especially into 2-year colleges, mean fewer completers enter the stock each autumn. Even a flat completer count produces a smaller inflow if the October take-up rate falls five to six percentage points.

**Second, continuing-student dynamics.** Undergrad headcount is a stock. Retention, stop-out, and time-to-degree change how many prior cohorts remain enrolled. A weaker inflow compounds if continuing enrollment also softens.

**Third, composition beyond recent high-school completers.** Adult learners, international undergraduates, and nontraditional pathways are inside IPEDS totals but outside the CPS “recent completer” frame. For-profit and 2-year private segments also reshaped during the 2010s. The ratio compression is therefore a system-wide intensity signal, not a pure high-school-to-college conversion rate.

A useful arithmetic check: if completers had fallen **14.8%** like undergrad headcount, the 2022 completer print would be near **2.69 million**. Actual 2022 completers were **2.99 million**. The cohort did not shrink enough to carry the enrollment decline by itself.

## Caveats and concept bridges

**Completers ≠ public diploma graduates alone.** Table 302.10 counts ages 16–24 who completed high school or an equivalency credential. Public high-school diploma graduates (Digest graduation tables) are a related but narrower series. Treat CPS completers as the cohort companion NCES pairs with immediate enrollment rates.

**Ratio ≠ single-cohort yield.** Dividing a multi-year undergrad stock by one year’s completers produces an intensity index, not the share of that class that eventually enrolls. Use the immediate enrollment rate for the October take-up question.

**IPEDS actuals stop at fall 2022 in this cut.** Digest table 303.70 prints later years as projections. This post does not treat those projected undergrad levels as observed headcount. Completer and immediate-rate series extend through **2024** from Digest 2025 table 302.10.

**Sampling error on CPS.** Completer counts and enrollment rates carry standard errors. Year-to-year jumps (for example 2021’s soft completer print) can reflect noise as well as real demography. Multi-year slopes are the more reliable read.

**Degree-granting perimeter.** IPEDS figures cover degree-granting institutions participating in Title IV aid. Changes in institutional coverage and sector classification over decades can affect long comparisons; the 2010–2022 window used here is the clean post-recession peak-to-trough span.

## What to watch next

Three prints will decide whether the intensity gap narrows. First, whether fall undergrad headcount in subsequent IPEDS actuals climbs back toward the mid-16 millions or stalls near **15.4–16 million**. Second, whether the immediate 2-year enrollment rate sustains its **2024** bounce above **20%** or reverts toward the **2022–23** lows near **16%**. Third, whether completer cohorts stay near **3.2 million** as the smaller birth cohorts of the late 2000s move through high school — a demographic headwind that would make intensity, not cohort size, even more decisive for total enrollment.

Until those prints move, the headline remains a dual meter: **undergraduate headcount down nearly 15% from the 2010 peak** against **high-school completer cohorts that barely shrank**. The graduating class did not disappear. The system’s undergrad intensity did.`,
  },
  {
    id: "hud-point-in-time-sheltered-versus-unsheltered-counts-2026",
    slug: "hud-point-in-time-sheltered-versus-unsheltered-counts-2026",
    title:
      "85% Sheltered: How the Latest HUD PIT Increase Split Between Shelter and the Street",
    excerpt:
      "Of the 118,376 people added to the January 2024 Point-in-Time count, 100,762 were sheltered and 17,614 were unsheltered — about 85% of the jump was emergency shelter, transitional housing, or safe havens.",
    category: "Politics",
    themeId: "hud-pit-homelessness",
    imageUrl:
      "/images/politics-hud-point-in-time-sheltered-versus-unsheltered-counts-2026-hero.png",
    imageAlt:
      "Dark navy cinematic split scene with teal shelter facade and amber street-bench glow flanking a stacked teal-over-amber ribbon, Visual Capitalist-style thumbnail for sheltered versus unsheltered PIT counts",
    publishedAt: "2026-08-30T20:00:00Z",
    featured: true,
    visualization: "hud-point-in-time-sheltered-versus-unsheltered-counts-2026",
    layout: "default",
    content: `When the U.S. Department of Housing and Urban Development (HUD) releases a new Point-in-Time (PIT) total, the headline is almost always the national sum. The operational question underneath is different: **how much of the latest increase was unsheltered people versus people already inside emergency shelter, transitional housing, or safe havens?** On the January **2024** count — still the largest single-year jump in the modern AHAR series — the answer is not close. Of the **118,376** additional people counted versus January **2023**, **100,762** (**85.1%**) were sheltered and **17,614** (**14.9%**) were unsheltered.

That split matters because “homelessness rose 18%” and “street homelessness exploded” are not the same claim. Sheltered growth can reflect new bed capacity, restored congregate density after COVID distancing, disaster-related temporary shelters, asylum-seeker placements into hotel and congregate beds, or simply more people who would otherwise have been outdoors finding a night of shelter. Unsheltered growth is the harder visibility problem: cars, tents, abandoned buildings, and outdoor locations that January volunteers can miss even when CoCs try to cover every known hotspot.

The dashboard above is built for that composition story — stacked national series, increase waterfall, share donut, state shelter mix, emergency shelter versus transitional housing versus street split, and household-type panels — rather than a single KPI strip.

## What the Point-in-Time count measures

HUD’s Annual Homelessness Assessment Report (AHAR) Part 1 aggregates unduplicated one-night estimates from Continuums of Care (CoCs). **Sheltered** homelessness means people staying in emergency shelters, transitional housing programs, or safe havens on the night of the count. **Unsheltered** homelessness means a primary nighttime location that is a public or private place not designed for regular sleeping — streets, vehicles, parks, abandoned buildings, and similar settings.

The legal definition does **not** include doubled-up households, couch surfing, or people who will lose housing tomorrow but still have a lease tonight. Those situations are real housing insecurity; they are outside the PIT frame. The count is also a **lower bound** on street homelessness in any community where outdoor populations are hard to find on a cold January night. HUD itself notes that capacity differences and count methods mean the true unsheltered number can exceed what CoCs report.

Most CoCs run both sheltered and unsheltered counts annually, but HUD only requires an unsheltered count every other year. In **2024**, **22** CoCs conducted a sheltered-only count and carried forward prior-year unsheltered figures. That carry-forward dampens measured change in those geographies; it should travel with any national unsheltered delta.

## The 2023→2024 increase was mostly sheltered

January **2023** printed **653,104** people experiencing homelessness: **396,494** sheltered and **256,610** unsheltered. January **2024** printed **771,480**: **497,256** sheltered and **274,224** unsheltered. The total rose **18.1%**. Sheltered homelessness rose **25.4%**. Unsheltered homelessness rose **6.9%**.

Put another way, for every person added to the unsheltered tally, roughly **six** people were added to the sheltered tally. Communities told HUD the sheltered surge reflected expanded emergency shelter beds, the unwind of eviction moratoria and pandemic prevention programs, scarce affordable housing, disaster displacement, and rising numbers of people immigrating into local shelter systems. Unsheltered increases tracked many of the same housing-market pressures — plus, in some places, insufficient shelter capacity for the people already outdoors.

Composition of the latest large PIT increase:

| Component | People | Share of +118,376 | YoY % |
| --- | ---: | ---: | ---: |
| Sheltered (ES / TH / SH) | +100,762 | 85.1% | +25.4% |
| Unsheltered | +17,614 | 14.9% | +6.9% |
| Total PIT | +118,376 | 100% | +18.1% |

Inside the sheltered bucket, the January **2024** CoC national populations report shows **431,478** people in emergency shelter and **65,778** in transitional housing and safe havens. Emergency shelter now dominates the sheltered stock; transitional housing has been declining for years as programs convert to permanent housing or reclassify as emergency shelter. The “sheltered increase” story is therefore mostly an **emergency shelter** story, not a rebirth of long-stay transitional models.

## January 2025 pulled back — still mostly on the sheltered side

The **2025** AHAR Part 1 (January 2025 count, released May 2026) recorded **745,652** people: **479,332** sheltered and **266,320** unsheltered. That is a **3.3%** decline from the 2024 peak — the first overall reduction since **2016**. Sheltered homelessness fell by about **17,924** people; unsheltered fell by about **7,904**. Roughly **69%** of the national decline was sheltered people leaving the one-night sheltered count, not a collapse of the street tally.

That symmetry is useful for briefing: the largest recent **increase** was majority sheltered, and the first subsequent **decrease** was also majority sheltered. Street counts moved in the same directions, but they were never the majority of the year-over-year arithmetic in either year. Families with children drove much of the 2025 improvement nationally even as individuals remained near record highs — a reminder that household-type mix and shelter status move together, not as independent dials.

## States do not share one shelter mix

National averages hide two Americas of shelter status. California’s January **2024** PIT counted about **187,084** people, with roughly **two-thirds** unsheltered. New York counted about **158,019**, with roughly **96%** sheltered — a system shaped by right-to-shelter norms and a large congregate and hotel inventory, including asylum-seeker placements that CoCs explicitly flagged as drivers of the **53%** statewide increase. Massachusetts and Illinois also printed large percentage jumps that were overwhelmingly sheltered. Oregon, Florida, and Washington sat closer to a half-unsheltered mix.

Hawaii’s **87%** jump after the Maui wildfires is a clean example of why sheltered increments can dominate a statewide total: disaster-related emergency shelter added thousands of people who would not appear in a street-only narrative. Illinois’s triple-digit percentage increase similarly reflected reporting and capacity dynamics concentrated in the sheltered count. Sorting large-count states by unsheltered share in the dashboard makes the policy geography visible without pretending every CoC faces the same bed math.

## Household type reshapes who is outdoors

Families with children are overwhelmingly sheltered when they are counted at all. In January **2024**, about **259,473** people in households with at least one adult and one child were counted; only about **18,557** of them were unsheltered. Individuals without children account for most of the unsheltered population — and for most chronic homelessness. HUD reported about **152,585** individuals with chronic patterns of homelessness in 2024, with roughly **65%** of that group unsheltered.

Age reinforces the pattern. Children and young adults make up a large share of the sheltered population; adults ages **35–54** make up nearly half of people counted outdoors. Any briefing that treats “the unsheltered” as demographically interchangeable with “all homelessness” will mis-specify both shelter demand and outreach staffing.

## Caveats that should travel with every sheltered-share claim

Several caveats belong next to the **85%** headline. First, **PIT is one night in January**, not an annual flow; people who cycle through shelter and the street across a year are undercounted relative to HMIS annual estimates. Second, **unsheltered undercount risk** is structural — cars parked outside survey routes, people who refuse contact, and CoCs that skip a full outdoor enumeration. Third, **22 CoCs** carried forward prior-year unsheltered data in 2024, muting measured outdoor change in those areas. Fourth, **shelter expansion can raise the PIT** even when street conditions improve, because newly available beds pull previously uncounted or previously outdoor people into the sheltered frame. Fifth, **2024 gender and race reporting changes** limit some demographic year-over-year comparisons even when shelter-status totals remain comparable. Sixth, the **2025** decline does not erase the 2024 level; the national total remains far above the **2016** trough of about **550,000**.

None of those caveats reverse the arithmetic of the latest large increase. On HUD’s published national series, **about six in seven** of the people added between January 2023 and January 2024 were counted in shelter or transitional housing, not outdoors.

## What the sheltered-versus-unsheltered split is for

Composition is a briefing tool for budgets, bed inventory, and street outreach — not a verdict on which form of homelessness “matters more.” Sheltered growth asks whether emergency capacity, hotel contracts, and transitional conversions are absorbing demand that housing markets are not. Unsheltered growth asks whether outreach, encampment responses, and permanent housing placements are keeping pace with people who never enter the shelter door. On the narrow question this brief asks — how the latest large PIT increase split — the published answer is clear: **85% sheltered, 15% unsheltered**, with January 2025’s partial pullback still majority sheltered. Use the dashboard’s window and change-focus toggles to hold the 2023→2024 jump, the longer 2007–2025 stack, or the 2025 decline alone.

**Corrected December 23, 2026:** the Hawaii split and the 2012 and 2021 sheltered counts now match HUD's file, and the 65,778 figure is labeled as including safe havens.
`,
    format: "data-story",
    keyPoints: [
      "2023→2024 PIT +118,376: 100,762 sheltered (85%) vs 17,614 unsheltered (15%)",
      "Sheltered rose 25.4%; unsheltered rose 6.9%; total rose 18.1% to 771,480",
      "Jan 2025 pulled back to 745,652 — first overall drop since 2016; ~69% of decline was sheltered",
      "2024 mix: 431,478 emergency shelter, 65,778 transitional housing and safe havens, 274,224 unsheltered",
    ],
  },
  {
    id: "north-america-battery-recycling-capacity-versus-ev-sales-2026",
    slug: "north-america-battery-recycling-capacity-versus-ev-sales-2026",
    title: "Withdrawn: North American battery recycling capacity and EV sales",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Energy",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-30T22:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's capacity total appears to count one British Columbia operation twice, under an old and a new company name, and it mixed pre-processing capacity with recovery capacity. Many plant figures were estimates with no stated source.",
    },
  },
  {
    id: "fema-major-disaster-declarations-versus-public-assistance-dollars-2026",
    slug: "fema-major-disaster-declarations-versus-public-assistance-dollars-2026",
    title:
      "88 Declarations, Not 88 Equal Bills: FEMA Major Disasters vs Public Assistance Dollars",
    excerpt:
      "Unique FEMA major disaster declarations roughly doubled from FY2015 to a FY2024 peak of 88 — but federal Public Assistance dollars did not climb with them. Two declaration years (FY2017 hurricanes at $66B and FY2020 COVID PA at $105B) dominate the decade’s obligations.",
    category: "Politics",
    themeId: "fema-disaster-declarations",
    imageUrl:
      "/images/politics-fema-major-disaster-declarations-versus-public-assistance-dollars-2026-hero.png",
    imageAlt:
      "Dark navy cinematic dual-series graphic with teal stepped declaration bars and amber spike line for Public Assistance dollars, Visual Capitalist-style editorial thumbnail",
    publishedAt: "2026-08-30T20:00:00Z",
    featured: true,
    visualization: "fema-major-disaster-declarations-versus-public-assistance-dollars-2026",
    layout: "default",
    content: `Every Stafford Act major disaster declaration is a binary political and administrative event: the President signs, FEMA opens the programs authorized in the declaration, and counties appear on a map. Dollars are not binary. Federal Public Assistance (PA) obligations arrive through project worksheets that can take months or years to estimate, approve, and fund — and a handful of mega-disasters can outweigh dozens of routine severe-storm declarations.

That is the core finding from an OpenFEMA pull on **2026-08-30**. Counting **unique** disasterNumber values with declarationType = DR by federal fiscal year, major disaster declarations rose from **44** in FY2015 to a window peak of **88** in FY2024. Summing federalObligatedAmount from Public Assistance Funded Projects Summaries by the **declaration** fiscal year of each disaster, PA dollars do **not** follow that climb. They spike: about **$66 billion** for FY2017 declarations (Harvey, Irma, Maria and peers) and about **$105 billion** for FY2020 declarations — of which roughly **$98 billion** is Biological (COVID-19) Public Assistance. Strip those two years and the rest of the decade mostly sits in the low-to-mid single-digit billions.

The interactive dashboard above pairs unique DR counts with PA dollars, lets you exclude Biological events, stacks incident types, maps where the decade's PA concentrated, and shows how two fiscal years capture most of the obligated total.

## How we count declarations (and how not to)

OpenFEMA's Disaster Declarations Summaries file is tempting to misuse. Each row is a **designated area** (typically a county or equivalent), not a unique presidential declaration. FY2024 alone has **1,214** county-level DR rows but only **88** unique disaster numbers. Using raw row counts would invent a phantom surge of "declarations."

This desk counts **distinct disasterNumber** values where declarationType equals DR (major disaster), grouped by fyDeclared. Emergency (EM) and fire management (FM) declarations are excluded so the series matches the Stafford Act instrument that typically unlocks the broadest PA permanent-work authorities. Most unique DRs in the window also have paProgramDeclared = true; the few that do not still appear in the declaration count.

Fiscal years matter. A late-September storm can land in a different FY than a calendar-year NOAA tally. We keep FEMA on federal FY and show NOAA's calendar-year billion-dollar disaster counts as a separate context series — not as a one-to-one match.

## How we attribute Public Assistance dollars

PA dollars come from OpenFEMA Public Assistance Funded Projects Summaries v1. For each applicant-level summary row we take federalObligatedAmount, map declarationDate into a federal fiscal year (October–September), and sum. That attributes money to the **year the disaster was declared**, not the year a particular obligation hit FEMA's books.

Two consequences follow. First, large disasters keep accruing obligations for years; FY2017's **$66B** is the cumulative federal PA attributed to that declaration cohort as of the snapshot, not a single-year cash appropriation. Second, FY2024 and FY2025 are still settling — projects remain open, so those totals will rise. Treat the newest years as incomplete, not as evidence that disasters suddenly got cheap.

We also compute a non-biological series by subtracting Biological incident dollars. That matters almost entirely in FY2020, when COVID PA swamped weather PA.

## Did counts and dollars rise together?

No. The dual-axis panel makes the divergence obvious.

| Fiscal year | Unique major disasters (DR) | Weather/climate DRs | Federal PA ($B) | PA excluding Biological ($B) | PA $M per unique DR |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2015 | 44 | 44 | 1.02 | 1.02 | 23 |
| 2016 | 41 | 41 | 2.37 | 2.37 | 58 |
| 2017 | 60 | 60 | 66.24 | 66.24 | 1,104 |
| 2018 | 55 | 55 | 2.74 | 2.74 | 50 |
| 2019 | 68 | 68 | 7.01 | 7.01 | 103 |
| 2020 | 100 | 43 | 105.07 | 7.06 | 1,051 |
| 2021 | 59 | 57 | 8.25 | 8.25 | 140 |
| 2022 | 52 | 52 | 6.84 | 6.84 | 132 |
| 2023 | 68 | 68 | 3.43 | 3.43 | 50 |
| 2024 | 88 | 88 | 7.82 | 7.82 | 89 |
| 2025 | 61 | 61 | 3.93 | 3.93 | 64 |

Declaration counts trend upward unevenly and peak in **FY2024** at **88**. PA dollars peak in **FY2020** and **FY2017**. FY2023 posted **68** unique major disasters — more than FY2017's **60** — yet carried only about **$3.4B** in attributed PA versus FY2017's **$66B**. Frequency and fiscal severity are different objects.

The scatter view of the same years shows a tight cluster of ordinary years and two extreme outliers. Bubble size scales with dollars per declaration; the outliers are not "busy" years in the sense of many medium bills — they are years where a few events, or one program class, rewrote the total.

## What FY2017 and FY2020 actually were

FY2017's PA total is a hurricane story. OpenFEMA summaries attribute about **$64B** of that year's federal PA to Hurricane incident types — Puerto Rico and the U.S. Virgin Islands alone account for tens of billions across the decade's jurisdiction ranking. The declaration count that year (**60**) was elevated but not unprecedented; the dollars were.

FY2020's declaration count (**100**) looks like a record until you split incident types: **57** of those unique DRs are Biological. Weather/climate major disasters that year number about **43** — closer to FY2015–FY2016 than to FY2024. Of **$105B** in attributed PA, about **$98B** is Biological. Toggle Biological off in the dashboard and FY2020 collapses to roughly **$7B**, near FY2019 and FY2021.

Mixing COVID PA into a "climate disaster cost" narrative therefore manufactures a second climate spike that the weather series does not support. Keeping Biological visible is still useful for Stafford Act fiscal history — Congress and FEMA did route enormous PA through that channel — but it answers a different question than "are storms getting more expensive every year."

## Incident mix: many storms, few dollar drivers

Stacked unique-DR counts by OpenFEMA incidentType show that **severe storms** and **floods** supply most of the declaration volume in ordinary years. Hurricanes are fewer in count but dominate dollars when they arrive. FY2024's declaration peak is mostly severe storms (**39**) and floods (**21**), with tropical storms and hurricanes adding a smaller count share — yet hurricane and tropical-storm PA still lead that year's dollar mix (**$3.3B** and **$3.0B** respectively in the summary cut).

NOAA's calendar-year billion-dollar disaster series (CPI-adjusted) reinforces the same fat-tail intuition from the insurance and loss side: **2017** remains an extreme cost year (~**$396B** in NOAA's all-disaster cost column), while event counts climb later (28 in 2023, 27 in 2024) without automatically matching 2017's damage print. FEMA PA is not NOAA's loss estimate — PA is a federal cost-share program for eligible public and certain nonprofit work — but both series warn against equating "more named events" with "proportionally more money."

## Where the decade's PA concentrated

Jurisdiction rankings for FY2015–FY2025 declaration cohorts put **Puerto Rico** (~**$39B**) and the **Virgin Islands** (~**$22B**) at the top on all-PA dollars, driven by the 2017 hurricane cohort. **California**, **New York**, and **Texas** also clear ~**$19–21B**, but a large share of those totals is Biological. Switch the dashboard to non-biological PA and the ranking reshuffles toward territories and Gulf/Atlantic hurricane states: Puerto Rico and the Virgin Islands stay on top; Florida and Louisiana rise relative to COVID-heavy northeastern and western states.

That geography is a reminder that Stafford Act PA is not a uniform national insurance product. It follows presidential designations, eligible applicants, and project approval — and it can concentrate for a decade on a small set of catastrophic events.

## Caveats and what this desk is not claiming

**Incomplete recent years.** FY2024–FY2025 PA totals will rise as open projects obligate. Do not read a soft FY2025 print as proof that disasters became cheaper.

**Declaration-year attribution is not cash-year spending.** A Maria-related obligation recorded in 2021 still sits in the FY2017 declaration bucket here. Budgeteers watching the Disaster Relief Fund by fiscal year of obligation will see a different path.

**PA is not total federal disaster cost.** Individuals and Households Program, Hazard Mitigation Grant Program, NFIP claims, Small Business Administration disaster loans, and DRF outlays for other purposes are outside this cut. CBO and CRS DRF analyses cover a wider fiscal object.

**Incident type labels are FEMA's.** Severe Storm versus Flood versus Tropical Storm can blur at the margins; we use OpenFEMA's fields as published.

**Unique DR counts still compress severity.** Eighty-eight declarations can be eighty-eight modest events or a mix that includes one catastrophe. Dollars and incident mix are required to read the year.

**NOAA alignment is contextual only.** Calendar years and federal fiscal years differ; NOAA costs are insured and uninsured loss estimates, not PA grants.

## Bottom line for readers and desks

Over FY2015–FY2025, FEMA **major disaster declaration counts** and **Public Assistance dollars** did not rise together. Counts climbed toward a FY2024 peak of **88** unique DRs. Dollars were dominated by **FY2017** hurricane recovery (~**$66B**) and **FY2020** COVID PA (~**$105B**, mostly Biological). In ordinary years, more declarations often mean more paperwork — not a proportional jump in federal PA. For policy debates that start from "disasters are happening more often, therefore the bill must be rising in lockstep," the OpenFEMA record says: check the tails before you trust the trend.`,
  },
  {
    id: "cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026",
    slug: "cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026",
    title:
      "Charted: US Deaths Classed as Heat-Related Reached 2,325 in 2023",
    excerpt:
      "The yearly count averaged 652 from 1999 to 2015 and 1,305 from 2016 to 2023, according to a 2024 study in JAMA.",
    category: "Global Systems",
    themeId: "heat-related-deaths-cdc",
    imageUrl:
      "/images/global-systems-cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026-v2-hero.png",
    imageAlt:
      "Bar chart of US heat-related deaths rising to 2,325 in 2023",
    publishedAt: "2026-08-30T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "cdc-heat-related-deaths-versus-noaa-extreme-heat-days-2026",
    layout: "default",
    content: `In 2023, **2,325 deaths** in the United States were classed as heat-related, the most in a series that starts in 1999, according to a study published in JAMA in 2024. Over the 25 years it counts 21,518.

## Year by year

| Year | Heat-related deaths | Land with unusually hot summer highs | Land with unusually hot summer lows |
| --- | ---: | ---: | ---: |
| 1999 | 1,069 | 4.8% | 3.4% |
| 2006 | 1,009 | 27.4% | 28.3% |
| 2011 | 1,009 | 35.6% | 53.8% |
| 2012 | 840 | 46.3% | 25.2% |
| 2016 | 824 | 24.2% | 49.4% |
| 2019 | 913 | 9.0% | 15.4% |
| 2020 | 1,159 | 32.1% | 46.2% |
| 2021 | 1,602 | 41.4% | 69.3% |
| 2022 | 1,722 | 28.0% | 65.7% |
| 2023 | 2,325 | 21.4% | 33.0% |

## Two periods

The average was **652** deaths a year from 1999 to 2015 and **1,305** from 2016 to 2023. The study found no significant trend from 1999 to 2016, followed by increases of 16.8% a year from 2016 to 2023.

## Deaths and hot summers

The land figures come from an Environmental Protection Agency indicator covering the 48 contiguous states. Across the 25 years, deaths tend to be higher when more land had unusually hot highs (correlation 0.45) or lows (0.57). The link is loose: 2023 had the most deaths, but less of the country was unusually hot than in 2021 or 2022. A correlation between two series that both change over time does not show that one explains the other.

## What this is not

These are deaths classed as heat-related. They are not an estimate of all the additional deaths that hot weather causes.

## Sources

[Howard and colleagues, "Heat-Related Deaths in the US," JAMA, 2024](https://jamanetwork.com/journals/jama/fullarticle/2822854); [EPA, high and low temperatures indicator data](https://www.epa.gov/system/files/other-files/2024-06/high-low-temps_fig-1.csv).

**Rewritten December 23, 2026:** an earlier version showed annual death totals that, for most years, did not match any source. They have been replaced with the published figures.`,
    tags: [
      "heat mortality",
      "CDC WONDER",
      "NOAA CEI",
      "extreme heat",
      "climate health",
    ],
    format: "data-story",
    keyPoints: [
      "2,325 U.S. deaths were classed as heat-related in 2023, the most in a series from 1999",
      "The yearly average was 652 from 1999 to 2015 and 1,305 from 2016 to 2023",
      "These counts are not an estimate of all the additional deaths that hot weather causes",
    ],
  },
  {
    id: "federal-student-loan-balances-versus-borrowers-in-repayment-2026",
    slug: "federal-student-loan-balances-versus-borrowers-in-repayment-2026",
    title:
      "Charted: 41% of Federal Student Loan Dollars Are With Borrowers in Repayment",
    excerpt:
      "That was $687 billion of $1.67 trillion in September 2026. Balances in default more than doubled in 15 months, to over $250 billion.",
    category: "Consumer Finance",
    themeId: "federal-student-loans",
    imageUrl:
      "/images/consumer-finance-federal-student-loan-balances-versus-borrowers-in-repayment-2026-v2-hero.png",
    imageAlt:
      "Bar chart of federal student loan balances by repayment status",
    publishedAt: "2026-08-30T17:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization:
      "federal-student-loan-balances-versus-borrowers-in-repayment-2026",
    layout: "default",
    content: `At the end of September 2026, **$687 billion** of the $1.67 trillion federally managed student loan portfolio was with borrowers in repayment or delinquency. That is **41%** of the dollars.

## Where the balances sat in September 2026

| Loan status | US$ billions |
| --- | ---: |
| Repayment or delinquency | 687 |
| Forbearance | 414 |
| Default (more than) | 250 |
| Deferment | 154 |

About 17.4 million recipients had at least one loan in repayment or delinquency, 7.4 million had one in forbearance, 3.4 million had one in deferment and 9.8 million were in default. A borrower can appear in more than one group, and the statuses listed do not cover the whole portfolio.

## How it has changed

| As of | Portfolio, US$ billions | In repayment | Forbearance | Default | Share in repayment |
| --- | ---: | ---: | ---: | ---: | ---: |
| Jun 2025 | 1,580 | 600 | 582 | 117 | 38% |
| Dec 2025 | 1,610 | 647 | 504 | 180 | 40% |
| Mar 2026 | 1,640 | 633 | 485 | 220 | 39% |
| Sep 2026 | 1,670 | 687 | 414 | over 250 | 41% |

Default balances grew from $117 billion in June 2025 to more than $250 billion, about 15% of the portfolio. Forbearance fell as borrowers in the SAVE repayment plan began moving out of it.

## Sources

Federal Student Aid, U.S. Department of Education, announcements of portfolio data: [June 2025](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2025-08-21/federal-student-aid-posts-updated-reports-fsa-data-center), [December 2025](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-03-13/federal-student-aid-posts-updated-reports-fsa-data-center), [March 2026](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-06-23/federal-student-aid-posts-updated-reports-fsa-data-center) and [September 2026](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-02/federal-student-aid-posts-updated-reports-fsa-data-center).

**Updated and corrected December 23, 2026:** the post now runs through September 2026. An earlier version had the June 2025 repayment and default figures wrong and showed September 2025 values we could not check.`,
  },
  {
    id: "homeownership-rate-under-thirty-five-versus-older-cohorts-2026",
    slug: "homeownership-rate-under-thirty-five-versus-older-cohorts-2026",
    title:
      "Charted: 36.6% of Households Under 35 Own a Home, Against 79.1% of Those 65 and Older",
    excerpt:
      "The gap was 42.5 points in the third quarter of 2026. It averaged 39.1 points in 2001.",
    category: "Real Estate",
    themeId: "homeownership-by-age-census",
    imageUrl:
      "/images/real-estate-homeownership-rate-under-thirty-five-versus-older-cohorts-2026-v2-hero.png",
    imageAlt:
      "Bar chart of U.S. homeownership rates by age of householder",
    publishedAt: "2026-08-30T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "homeownership-rate-under-thirty-five-versus-older-cohorts-2026",
    layout: "default",
    content: `In the third quarter of 2026, **36.6%** of American households headed by someone under 35 owned their home, against **79.1%** of those headed by someone 65 or older, a gap of **42.5 points**. These are Census Bureau estimates.

## The latest quarter by age

| Age of householder | Homeownership rate, July to September 2026 |
| --- | ---: |
| Under 35 | 36.6% |
| 35 to 44 | 60.1% |
| 45 to 54 | 70.4% |
| 55 to 64 | 75.4% |
| 65 and older | 79.1% |

Single quarters move around. The under-35 rate was 35.2% one quarter earlier, when the gap was 43.4 points.

## Over the longer run

| Year | Under 35 | 65 and older | Gap, points |
| --- | ---: | ---: | ---: |
| 1994 | 37.35% | 77.38% | 40.0 |
| 2001 | 41.25% | 80.35% | 39.1 |
| 2004 | 43.08% | 81.03% | 38.0 |
| 2006 | 42.62% | 80.9% | 38.3 |
| 2010 | 39.08% | 80.53% | 41.5 |
| 2016 | 34.55% | 78.8% | 44.2 |
| 2019 | 36.73% | 78.6% | 41.9 |
| 2022 | 38.98% | 79.1% | 40.1 |
| 2024 | 37.1% | 78.97% | 41.9 |
| 2025 | 37.1% | 78.62% | 41.5 |

Among the full years since 1994, the under-35 rate was lowest in 2016, at 34.55%. Annual figures are our averages of the four quarterly estimates.

## A second survey agrees on the pattern

The Census Bureau's larger American Community Survey uses a different method and gives somewhat different levels.

| Year | Under 35 | 65 and older |
| --- | ---: | ---: |
| 2021 | 36.62% | 78.67% |
| 2022 | 36.57% | 78.35% |
| 2023 | 36.09% | 78.52% |
| 2024 | 35.41% | 78.62% |

The two surveys should not be mixed in one series.

## Sources

U.S. Census Bureau, [Housing Vacancies and Homeownership, Table 19](https://www.census.gov/housing/hvs/data/histtab19.xlsx), and American Community Survey one-year table B25007, 2021 to 2024.

**Corrected December 23, 2026:** an earlier version labeled 2002 figures as 2001, gave wrong American Community Survey rates for under-35 households and showed a regional chart that was estimated without a source.`,
    tags: ["homeownership", "census", "housing", "age cohorts", "HVS"],
    format: "data-story",
    keyPoints: [
      "36.6% of households headed by someone under 35 owned their home in the third quarter of 2026",
      "The rate for households 65 and older was 79.1%, a gap of 42.5 points",
      "The under-35 annual rate was 37.1% in 2025, against 43.08% in 2004",
    ],
  },
  {
    id: "cbp-southwest-land-border-encounters-versus-prior-peaks-2026",
    slug: "cbp-southwest-land-border-encounters-versus-prior-peaks-2026",
    title:
      "3.7% of Peak: CBP Southwest Land-Border Encounters Versus 2022–2023 Highs",
    excerpt:
      "U.S. Border Patrol southwest land-border encounters in July 2026 were 9,295 — about 3.7% of the December 2023 peak of 249,740. The interactive below maps monthly totals against those prior highs by calendar month and fiscal year.",
    category: "Politics",
    themeId: "cbp-southwest-encounters",
    imageUrl:
      "/images/politics-cbp-southwest-land-border-encounters-versus-prior-peaks-2026-hero.png",
    imageAlt:
      "Dark navy cinematic border-horizon graphic with a tall crimson peak bar falling to a thin teal floor line, Visual Capitalist-style editorial thumbnail for southwest land-border encounter peaks",
    publishedAt: "2026-08-30T18:00:00Z",
    featured: true,
    visualization: "cbp-southwest-land-border-encounters-versus-prior-peaks-2026",
    layout: "default",
    content: `The operational question for any desk watching southwest land-border enforcement is not whether recent months are “low” in the abstract. It is how low they are **relative to the last two peak years**. U.S. Customs and Border Protection (CBP) publishes monthly southwest land-border encounter totals that combine U.S. Border Patrol (USBP) Title 8 apprehensions between ports of entry with Office of Field Operations (OFO) Title 8 inadmissibles at ports — and, while it was active, Title 42 expulsions. The continuous series that travels cleanly from the 2022–2023 surge into fiscal year 2026 is the **Border Patrol** southwest land-border encounter count. On that series, **July 2026** printed **9,295** encounters. **December 2023**, the highest month in the modern tables used here, printed **249,740**. July sits at roughly **3.7%** of that peak — a **96%** decline on the same metric.

Full CBP southwest land-border encounters (USBP + OFO) ran even higher at the crest: about **302,000** in December 2023 on the compiled demographic totals, consistent with CBP’s own operational update that month. Port-of-entry processing mattered at the peaks. It does not change the directional story for the latest prints: the floor that opened in early 2025 is a different regime from the 200k-per-month world of 2022 and late 2023.

The dashboard above is built for that comparison — peak path, peak-ratio ribbon, same-month ladder, USBP/OFO mix, fiscal-year stack, and calendar overlay — rather than a single KPI strip.

## What “encounters” count — and what they do not

CBP’s southwest land-border **encounter** concept is an **event** count. An individual who is expelled or removed and later re-encountered appears more than once. Unique-person tallies, when CBP publishes them, run lower than raw encounters; they answer a different question. This brief stays with encounters because that is the series CBP updates monthly on the nationwide and southwest land-border pages, and because peak-to-latest ratios need a consistent numerator and denominator.

USBP encounters are primarily between ports of entry. OFO encounters are primarily at ports. Title 42 public-health expulsions ran from March 2020 through **May 11, 2023** and are folded into encounter totals for those months. After Title 42 ended, the mix shifted toward Title 8 processing even as volumes rebounded into the autumn 2023 surge. None of those definitional layers erase the December 2023 crest or the 2025–2026 floor; they do mean year-over-year comparisons across the May 2023 breakpoint should be read with the authority change in view.

Live CBP extracts remain subject to revision until fiscal-year close. The figures here follow published monthly tables and widely used compilations of those tables (including Pew Research Center’s Border Patrol monthly series through late 2025 and CBP’s FY2026 nationwide table through July 2026).

## The 2022–2023 peak months on one ladder

Two calendar peaks dominate the recent record. In **May 2022**, USBP southwest encounters reached **224,370** — the spring crest while Title 42 was still in force — and full CBP encounters (USBP + OFO) were about **241,000**. In **December 2023**, USBP hit **249,740** and full encounters about **302,000**. Between those anchors sat a December 2022 USBP print of **222,018** and a September 2023 print of **218,763**, both still in the same order of magnitude as the later all-time high.

Selected months against the December 2023 USBP peak:

| Month | USBP encounters | Full CBP (USBP+OFO) | Share of Dec 2023 USBP peak |
| --- | ---: | ---: | ---: |
| Dec 2023 (peak) | 249,740 | ~301,982 | 100% |
| May 2022 (spring peak) | 224,370 | ~241,136 | 89.8% |
| Sep 2023 | 218,763 | ~269,735 | 87.6% |
| Jul 2022 | 181,834 | ~200,162 | 72.8% |
| Jul 2023 | 132,642 | ~183,479 | 53.1% |
| Jul 2026 (latest) | 9,295 | 12,732 | 3.7% |

Same-month matching is the cleanest way to strip seasonality out of the narrative. July 2026 is not merely lower than an arbitrary peak month; it is about **5%** of July 2022 and about **7%** of July 2023 on the USBP series. The same-month ladder in the dashboard extends that logic across the calendar.

## From peak to floor: the path after December 2023

The descent was not a single cliff. January 2024 opened at **124,215** USBP encounters — already half the prior month — then drifted through the spring in the 110k–140k band. By July 2024 the print was **56,400**. The second half of calendar 2024 stayed in the mid-tens of thousands. January 2025 printed **29,105**. February 2025 broke into single-digit thousands (**8,349**) and stayed there: every full month from February 2025 through July 2026 has been below **11,000** on the USBP southwest series, with a trough of **4,592** in July 2025.

That floor is lower than the early-pandemic April 2020 USBP print of **16,182** that often served as the previous “how low can it go” reference. It is also lower than typical monthly prints from the late 2010s outside of brief enforcement shocks. Fiscal **2025** closed at **237,538** USBP southwest encounters — the lowest fiscal-year total since **1970** on the Pew/CBP historical compilation — after fiscal years **2022** (**2.21 million**) and **2023** (**2.05 million**) had each cleared two million.

FY2026 year-to-date through July (ten months) sits near **81,000** USBP encounters. Even if the remaining two months doubled the recent monthly pace, the fiscal year would remain an order of magnitude below the 2022–2023 peaks.

## USBP versus ports at the crest

Full CBP southwest land-border encounters matter for resource and asylum-processing stories because OFO volume was not a rounding error at the peaks. In December 2023, OFO accounted for roughly **52,000** of the ~302,000 total — about **17%**. In September 2023 the OFO share was larger still relative to USBP. Stacked bars for May 2022, December 2022, September 2023, and December 2023 show Border Patrol still carrying the majority, but ports absorbing a material minority that pure “gotaways between the ports” rhetoric leaves out.

The FY2026 nationwide table published for this brief’s latest months highlights southwest **Border Patrol** apprehensions. Treating July 2026’s **9,295** as a USBP figure keeps the peak-ratio honest. Readers who need port-of-entry inadmissibles for the floor months should pull the southwest land-border encounters dashboard CSV from CBP’s document library when the OFO breakout is required for a separate claim.

## Fiscal years compress the monthly drama

Monthly charts show the spike and the collapse. Fiscal-year totals show the cumulative load on processing systems. FY2022’s **2.21 million** USBP southwest encounters remain the record in the modern encounter-definition era. FY2023 stayed above **2.0 million**. FY2024 fell to **1.53 million** — still elevated versus the 2010s — before FY2025’s collapse to **0.24 million**. The interactive fiscal-year panel is deliberately a bar stack of annual totals, not another monthly line: desks that staff detention, asylum, and court dockets inherit fiscal-year volumes even when the political conversation latches onto a single month.

A useful ratio for briefings: FY2025’s entire year (**237,538**) is roughly equal to **one peak month** from late 2023. December 2023 alone exceeded that fiscal-year total.

## Caveats that should travel with every peak ratio

Several caveats belong next to the 3.7% headline. First, **encounters ≠ unique people**; recidivism inflates event counts relative to individuals. Second, **Title 42’s end** in May 2023 changed processing pathways even as volumes later rebounded, so mechanism stories differ across the peak era. Third, **OFO-inclusive totals** are shown for peak months where compiled; the latest FY2026 nationwide extract used here is USBP-forward for the southwest border line. Fourth, CBP’s live systems revise; final fiscal-year workbooks can differ slightly from mid-year dashboard extracts. Fifth, enforcement intensity, Mexican interdiction, asylum rule changes, and app-based scheduling all moved during 2024–2026 — this brief measures the **outcome series**, not a single causal weight.

None of those caveats restore a 200k-per-month reading to July 2026. On the published Border Patrol southwest land-border series, the latest month is a few percent of the December 2023 peak, a few percent of the May 2022 spring crest on a same-month basis against 2022, and part of a fiscal-year path that no longer resembles the 2022–2023 load.

## What the peak comparison is for

Peak ratios are a briefing tool, not a policy verdict. They tell operations and politics desks whether the current month is in the same statistical neighborhood as the last crisis window. On that narrow question, the answer is no: July 2026’s **9,295** USBP southwest encounters are **3.7%** of December 2023’s **249,740**, and the calendar overlay shows 2026 months lying almost flat against the 2022 and 2023 seasonal curves. Use the dashboard’s window and metric toggles to hold the peak era, the post-January 2024 descent, or FY2026 alone — and keep USBP and full-encounter claims labeled separately when OFO is in the numerator.


**Updated December 23, 2026:** fiscal 2026 has since ended with 98,705 Border Patrol encounters on the southwest border, or 139,983 counting ports of entry. November 2026 had 8,867 Border Patrol encounters. The July 2026 total including ports, listed as unavailable before, was 12,732. [CBP data file](https://www.cbp.gov/sites/default/files/2026-12/nationwide-encounters-fy24-fy27-nov-aor.csv).`,
    format: "data-story",
    keyPoints: [
      "Jul 2026 USBP SW encounters: 9,295 — 3.7% of Dec 2023 peak (249,740)",
      "Dec 2023 full CBP SW encounters ~302k; May 2022 spring USBP peak 224,370",
      "FY2025 USBP SW total 237,538 — lowest fiscal year since 1970 on Pew/CBP series",
      "Every full month Feb 2025–Jul 2026 printed below 11,000 USBP SW encounters",
    ],
  },
  {
    id: "food-at-home-cpi-versus-typical-worker-wages-2026",
    slug: "food-at-home-cpi-versus-typical-worker-wages-2026",
    title:
      "Charted: Grocery Prices Rose About as Much as Typical Pay From 2019 to 2024",
    excerpt:
      "Food at home rose 26.8% and median weekly pay 26.5%. By 2026, meat and nonalcoholic drinks stood furthest above 2019.",
    category: "Economics",
    themeId: "grocery-at-home-cpi",
    imageUrl:
      "/images/economics-food-at-home-cpi-versus-typical-worker-wages-2026-v2-hero.png",
    imageAlt:
      "Line chart of grocery prices against median weekly pay since 2019",
    publishedAt: "2026-08-30T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "food-at-home-cpi-versus-typical-worker-wages-2026",
    layout: "default",
    content: `From 2019 to 2024, U.S. grocery prices rose **26.8%**. Median weekly pay for full-time workers rose **26.5%**, and consumer prices overall 22.7%.

## Groceries and pay

| Year | Groceries | All consumer prices | Median weekly pay |
| --- | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 100.0 |
| 2020 | 103.5 | 101.2 | 107.3 |
| 2021 | 107.1 | 106.0 | 108.8 |
| 2022 | 119.3 | 114.5 | 115.4 |
| 2023 | 125.3 | 119.2 | 121.7 |
| 2024 | 126.8 | 122.7 | 126.5 |

These are annual averages with 2019 set to 100. Grocery prices jumped in 2022, and pay had not caught up that year or the next.

## Where grocery prices stood in 2026

| Group, 2019 average = 100 | July 2026 | November 2026 |
| --- | ---: | ---: |
| Meat, poultry, fish and eggs | 140.4 | 140.5 |
| Nonalcoholic drinks | 139.0 | 140.0 |
| Other food at home | 134.4 | 135.1 |
| Cereals and bakery | 133.7 | 133.8 |
| Dairy | 124.1 | 123.2 |
| Fruits and vegetables | 122.8 | 125.9 |
| All groceries | 133.0 | 133.8 |

We did not compare these months with pay, because we had no official pay series after 2024.

## Sources

U.S. Bureau of Labor Statistics through DBnomics: [food at home prices](https://db.nomics.world/BLS/cu/CUUR0000SAF11) and [median weekly earnings](https://db.nomics.world/BLS/le/LEU0252881500). CPI releases for [July 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2026.pdf) and [November 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--NOVEMBER--2026.pdf), in copies hosted by fedprimerate.com.

**Corrected December 23, 2026:** an earlier version attached several 2026 figures to the wrong food groups.`,
    tags: ["CPI", "food at home", "wages", "BLS", "grocery inflation"],
    format: "data-story",
    keyPoints: [
      "Grocery prices rose 26.8% from 2019 to 2024",
      "Median weekly pay rose 26.5%",
      "By November 2026 groceries stood 33.8% above their 2019 average",
      "Meat, poultry, fish and eggs were up the most, at 40.5%",
    ],
  },
  {
    id: "median-age-at-first-marriage-versus-never-married-share-2026",
    slug: "median-age-at-first-marriage-versus-never-married-share-2026",
    title:
      "Charted: Most Americans Aged 25 to 34 Have Never Married",
    excerpt:
      "The share was 58.2% in 2025, against 12% in 1960. The median man now marries first at 30.5 and the median woman at 28.6.",
    category: "Economics",
    themeId: "first-marriage-timing",
    imageUrl:
      "/images/economics-median-age-at-first-marriage-versus-never-married-share-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the never-married share of adults aged 25 to 34",
    publishedAt: "2026-08-30T16:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "median-age-at-first-marriage-versus-never-married-share-2026",
    layout: "default",
    content: `The median American man marrying for the first time was **30.5 years old** in 2026, and the median woman **28.6**, according to the Census Bureau. In 1960 the figures were 22.8 and 20.3.

## Later first marriage

| Year | Men | Women |
| --- | ---: | ---: |
| 1950 | 22.8 | 20.3 |
| 1960 | 22.8 | 20.3 |
| 1970 | 23.2 | 20.8 |
| 1980 | 24.7 | 22.0 |
| 1990 | 26.1 | 23.9 |
| 2000 | 26.8 | 25.1 |
| 2010 | 28.2 | 26.1 |
| 2019 | 29.8 | 28.0 |
| 2023 | 30.2 | 28.4 |
| 2024 | 30.2 | 28.6 |
| 2025 | 30.8 | 28.4 |
| 2026 | 30.5 | 28.6 |

These are estimates from a household survey, so a change of a few tenths from one year to the next may not be meaningful.

## More young adults who have never married

Among people aged 25 to 34, **58.2%** had never married in 2025: 62.8% of men and 53.5% of women. Pew Research Center puts the share for that age group at 12% in 1960.

| Year | Men 25 to 34 | Women 25 to 34 | Both |
| --- | ---: | ---: | ---: |
| 2010 | 52.5% | 41.6% | 47.1% |
| 2015 | 57.7% | 47.3% | 52.5% |
| 2019 | 60.7% | 50.1% | 55.5% |
| 2023 | 61.4% | 52.0% | 56.8% |
| 2024 | 62.3% | 52.8% | 57.6% |
| 2025 | 62.8% | 53.5% | 58.2% |

"Never married" includes people who live with a partner.

## It varies by state

In 2024 the median age at first marriage was 30.8 for men and 28.8 for women on the American Community Survey, a different survey from the one behind the national series above.

| State | Men | Women |
| --- | ---: | ---: |
| Massachusetts | 32.4 | 30.9 |
| Connecticut | 32.4 | 30.3 |
| New Hampshire | 32.4 | 30.0 |
| District of Columbia | 32.2 | 32.3 |
| Rhode Island | 32.2 | 30.9 |
| West Virginia | 27.7 | 26.8 |
| Mississippi | 27.5 | 26.5 |
| South Dakota | 27.5 | 26.2 |
| Arkansas | 27.2 | 25.8 |
| Utah | 27.2 | 25.2 |

The table shows the five places with the oldest and the five with the youngest first marriages for men, counting the District of Columbia.

## Sources

U.S. Census Bureau, [Table MS-2, median age at first marriage](https://www2.census.gov/programs-surveys/demo/tables/families/time-series/marital/ms2.xls) and American Community Survey tables B12002 and B12007 ([2025 B12002 file](https://www2.census.gov/programs-surveys/acs/summary_file/2025/table-based-SF/data/1YRData/acsdt1y2025-b12002.dat)); shares for ages 25 to 34 are our calculation. [Pew Research Center, 2014](https://www.pewresearch.org/social-trends/2014/09/24/chapter-4-never-married-young-adults-on-the-marriage-market/) for 1960.

**Rewritten December 23, 2026:** an earlier version showed never-married shares that were too low, wrong figures for most states and a breakdown by education with no source. These have been replaced or removed.`,
    format: "data-story",
    keyPoints: [
      "58.2% of people aged 25 to 34 had never married in 2025, against 12% in 1960",
      "The median age at first marriage was 30.5 for men and 28.6 for women in 2026",
      "In 1960 the medians were 22.8 for men and 20.3 for women",
    ],
  },
  {
    id: "credit-card-90-day-delinquency-versus-revolving-balances-2026",
    slug: "credit-card-90-day-delinquency-versus-revolving-balances-2026",
    title:
      "6.97% vs $1.35T: Card 90+ Delinquency Versus Revolving Credit",
    excerpt:
      "NY Fed credit-card transitions into 90+ day delinquency sit near 7% while Fed G.19 revolving credit outstanding climbs to $1.35 trillion — stress stayed elevated even as the revolving stock kept expanding.",
    category: "Consumer Finance",
    themeId: "credit-card-delinquency-fed",
    imageUrl:
      "/images/consumer-finance-credit-card-90-day-delinquency-versus-revolving-balances-2026-hero.png",
    imageAlt:
      "Dark navy cinematic dual-meter graphic with amber 6.97% credit-card delinquency curve and teal $1.35T revolving credit stock ribbon, Visual Capitalist-style editorial thumbnail",
    publishedAt: "2026-08-30T16:00:00Z",
    featured: true,
    visualization: "credit-card-90-day-delinquency-versus-revolving-balances-2026",
    layout: "default",
    format: "data-story",
    keyPoints: [
          "Card 90+ transition flow: 6.97% in 2026Q2 vs 5.32% in 2019Q4 and a 3.04% trough in 2022Q1",
          "G.19 revolving outstanding: $1.351T in 2026Q2, up ~24% from 2019Q4 and ~42% from the 2021Q1 trough",
          "Peak card stress printed 7.18% in 2024Q2; the latest print is still within 0.21 pp of that high",
          "Cards lead the product ladder for serious-delinquency flow — well above auto (~3%) and mortgage (~1.5%)"
    ],
    content: `Two meters, not one. The New York Fed’s Consumer Credit Panel prints an annualized **flow into serious delinquency** — the share of credit-card balances that newly reach **90 or more days past due** in a quarter. The Federal Reserve’s G.19 release prints **revolving consumer credit outstanding**, the seasonally adjusted stock of revolving balances on lenders’ books. In **2026Q2**, those meters read **6.97%** and **$1.351 trillion**. The first number is near a post-pandemic high. The second is a new high for the modern G.19 revolving series. That pairing is the story: card stress did not fall back to its pre-pandemic lane while the revolving stock kept climbing.

The interactive dashboard above holds the pairing open. Toggle **Stress vs stock** for a dual-axis read of the CCP card 90+ flow against G.19 revolving dollars. Switch to **Indexed gap** to rebase both series to **2019Q4 = 100** and watch the combined elevation. **Product ladder** puts cards beside auto, mortgage, HELOC, and other consumer debt on the same 90+ flow scale. **Balance scatter** plots each quarter as a point in stock–stress space, with bubble size from CCP card balances.

## What “90+ flow” actually measures

The NY Fed’s serious-delinquency transition is **not** the stock share of balances already 90+ days late. It is a **flow**: balances that have newly become at least 90 days late in the reference quarter, divided by balances that were current or less than 90 days past due in the previous quarter, then **annualized**. That definition matters for desks that confuse a transition rate with a backlog rate. A high flow can coexist with a rising or falling stock of seriously delinquent dollars, depending on cure, charge-off, and balance growth.

For credit cards, the flow printed **5.32%** in **2019Q4**, collapsed to a trough of **3.04%** in **2022Q1** during the stimulus and forbearance window, then climbed through **2023–24** to a peak of **7.18%** in **2024Q2** (matched again in **2024Q4**). By **2026Q2** the print was **6.97%** — only **0.21 percentage points** below the peak, and still **1.65 pp** above the 2019Q4 baseline. The rebound from the trough is nearly **four percentage points**.

The same workbook’s **stock** share of card balances already 90+ days delinquent sits near **13%** in the latest quarter. Stock and flow move together directionally, but they are not substitutes. Flow answers “how fast is new serious delinquency arriving?” Stock answers “how thick is the already-late pile?” This post stays with the flow meter the NY Fed headlines in its release tables.

## Revolving stock did not wait for stress to cool

G.19 revolving credit outstanding (FRED **REVOLSL**, seasonally adjusted) is a Board concept that covers revolving consumer credit owned and securitized — mostly credit cards, but not identical to the CCP’s Equifax card-balance perimeter. Treat it as the **stock companion**, not a one-for-one twin of CCP card dollars.

Quarter-end prints tell a clear path. Revolving stood near **$1.09 trillion** in **2019Q4**, fell to about **$952 billion** in **2021Q1** as households paid down revolving lines, then climbed almost without interruption through the hiking cycle. By **2026Q2** the stock was **$1.351 trillion** — roughly **24%** above the pre-pandemic quarter and about **42%** above the trough. CCP card balances show the same shape in Equifax dollars: **$0.93 trillion** in 2019Q4, a pandemic dip, then **$1.26 trillion** by 2026Q2.

The awkward fact for a “stress is healing” narrative is timing. Card 90+ flow peaked in **2024** and has since **leveled near 7%**, not retraced toward 5%. Revolving stock, meanwhile, kept printing new highs into **2026**. The system is carrying more revolving dollars at a still-elevated rate of new serious delinquency.

| Checkpoint | Card 90+ flow | G.19 revolving | CCP cards |
| --- | ---: | ---: | ---: |
| 2019Q4 (pre-pandemic) | 5.32% | $1,092B | $0.93T |
| 2021Q1 / 2022Q1 troughs | 3.04% (stress) | $952B (stock) | $0.77T |
| 2024Q2 (stress peak) | 7.18% | $1,331B | $1.14T |
| 2026Q2 (latest) | 6.97% | $1,351B | $1.26T |

## Indexed: both series above the 2019 tape

Rebasing to **2019Q4 = 100** makes the co-movement easier to see without dual axes. The revolving index sits near **124** in 2026Q2. The card 90+ index sits near **131**. Define **combined elevation** as the sum of those two excesses over 100: about **+55** index points. That is not a causal claim — it is a compact way to say “stock is thicker *and* new serious delinquency is hotter than the eve of the pandemic.”

During the 2020–21 window the indexes diverged the other way: revolving fell and card transitions collapsed, so combined elevation went deeply negative. From **2022** onward both legs turned up. By late **2024** the stress index was already north of **130** while the stock index was still climbing through mid-**120s**. The ribbon panel in the dashboard is that arithmetic over time.

## Cards still lead the product ladder

Serious-delinquency flow is product-conditioned. In **2026Q2**, the NY Fed’s annualized 90+ transitions read roughly:

- Credit cards: **6.97%**
- Other consumer: **5.19%**
- Auto loans: **3.00%**
- Mortgage: **1.52%**
- HELOC: **1.15%**

Cards remain the clear leader for new serious delinquency among major consumer products (student loans are a separate reporting story after the pandemic pause and re-reporting, so they are not the clean comparator here). Auto sits in a middle band near **3%**. Mortgage and HELOC stay far lower on the flow meter even as their transitions have edged up from pandemic floors.

That ladder matters for portfolio desks. A system can look “fine” on mortgage-weighted aggregates while revolving products still dominate the loss-arrival rate. G.19’s revolving stock is the dollar pile those card transitions act on.

## How the path got here

Three phases organize the 2018–2026 tape.

**Phase 1 — Pre-pandemic baseline (2018–2019).** Card 90+ flow hovered in a **4.7–5.3%** band. Revolving stock drifted slowly higher around **$1.0–1.1 trillion**. Nothing in that window looks like either the stimulus trough or the 2024–26 plateau.

**Phase 2 — Paydown and suppressed transitions (2020–2021).** Stimulus checks, forbearance, and a temporary cash buffer drove revolving balances down and cut the arrival rate of new 90+ card balances. The stress trough (**3.04%** in 2022Q1) and the stock trough (**$952B** in 2021Q1) are the clean low points in this cut.

**Phase 3 — Releveraging with sticky stress (2022–2026).** As balances refilled and rates rose, card 90+ flow climbed through **2023** and peaked near **7.2%** in **2024**. Since then the flow has **leveled**, not collapsed. Revolving stock kept growing into **2026Q2**. The desk question is no longer “will stress rise from the trough?” — it already has. The live question is whether a ~**7%** transition rate can coexist with a still-rising revolving stock without forcing a sharper contraction in new credit or a faster charge-off cycle.

## Caveats and concept bridges

**CCP cards ≠ G.19 revolving.** The Equifax-based CCP card balance is a large share of revolving credit, but G.19 includes a broader revolving perimeter and uses a different consolidation of owned and securitized receivables. Directional co-movement is the claim; dollar identity is not.

**Flow ≠ stock delinquency.** The 90+ transition rate annualizes *new* serious delinquency. The percent of balances already 90+ days late is a separate page in the NY Fed report (near **13%** for cards in the latest print). Do not paste a flow print into a stock model.

**Annualization and seasonality.** Transition rates are annualized shares. G.19 levels here are seasonally adjusted quarter-ends. Short-horizon month-to-month noise in revolving can differ from the quarterly CCP cadence.

**Student loans distort “ALL” aggregates.** Re-reporting of federal student loan delinquencies after the pandemic pause lifts some all-product averages. Product-level card and auto prints remain the cleaner stress read for this post.

**Revisions.** G.19 and CCP vintages revise. The figures here follow the **August 2026** HHDC workbook and the **August 7, 2026** G.19 release (June 2026 data). Later prints can restate levels without changing the qualitative pairing.

## What to watch next

Three prints will decide whether this is a plateau or a turn. First, whether the card 90+ flow breaks meaningfully below **6.5%** or re-tests the **7.2%** peak. Second, whether G.19 revolving can keep printing above **$1.35 trillion** if charge-offs accelerate. Third, whether CCP card balances and G.19 revolving continue to climb in parallel, or whether the concept bridge widens as lenders tighten lines.

Until those prints move, the headline remains a dual meter: **card serious-delinquency transitions near 7%** against a **revolving credit stock at $1.35 trillion**. Stress stayed elevated. The stock kept growing. That is the 2026Q2 read from the NY Fed panel and the Board’s G.19 release.`,
  },
  {
    id: "ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026",
    slug: "ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026",
    title:
      "5.2¢ vs. 11.3¢: What a Mile Cost in an Electric and a Gasoline Car in 2025",
    excerpt:
      "At 17.30 cents per kWh and $3.16 a gallon, home charging cost less than half as much per mile under typical efficiency assumptions.",
    category: "Energy",
    themeId: "ev-vs-gasoline-operating-cost",
    imageUrl:
      "/images/energy-ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026-v2-hero.png",
    imageAlt:
      "Bar chart of energy cost per mile for electric and gasoline cars",
    publishedAt: "2026-08-26T20:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ev-electricity-cost-per-mile-versus-gasoline-cost-per-mile-2026",
    layout: "default",
    content: `At 2025 average prices, charging a typical electric car at home cost about **5.2 cents a mile**, and fueling a gasoline car about **11.3 cents a mile**.

## The calculation

- **Electricity:** the U.S. residential average was **17.30 cents per kilowatt-hour** in 2025. We assume the car uses 0.30 kWh per mile, including charging losses.
- **Gasoline:** the average of four quarterly price reports in 2025 was **$3.16 a gallon**. We assume 28 miles per gallon.

The prices are published figures. The two efficiency numbers are our assumptions, and they matter.

## A more or less efficient car

| Electric car's use | Cents per mile |
| --- | ---: |
| 0.25 kWh per mile | 4.3 |
| 0.30 kWh per mile | 5.2 |
| 0.35 kWh per mile | 6.1 |
| 0.45 kWh per mile | 7.8 |

| Gasoline car's economy | Cents per mile |
| --- | ---: |
| 20 mpg | 15.8 |
| 28 mpg | 11.3 |
| 40 mpg | 7.9 |
| 55 mpg | 5.7 |

A gasoline car would need to reach about **61 mpg** to match the electric car at these prices. Electricity would need to cost about 38 cents per kWh for the electric car to lose its advantage over a 28 mpg car.

## Gasoline has moved since

| Price report | Gasoline, US$ per gallon |
| --- | ---: |
| Jan 2025 | $3.06 |
| Apr 2025 | $3.23 |
| Jul 2025 | $3.19 |
| Oct 2025 | $3.14 |
| Jan 2026 | $2.89 |
| Apr 2026 | $4.09 |
| Jul 2026 | $3.84 |

Higher gasoline prices in 2026 widen the gap, all else equal.

## What is left out

These are energy costs only. They exclude purchase price, insurance, maintenance, home charger installation and resale value. Public fast charging usually costs more than charging at home. Prices also differ a great deal from state to state.

## Sources

U.S. Energy Information Administration, [average price of electricity, table 5.3](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3). U.S. Department of Energy, Alternative Fuels Data Center, [average retail fuel prices](https://afdc.energy.gov/data/10326). Lawrence Berkeley National Laboratory, [retail electricity price trends, 2026 edition](https://eta-publications.lbl.gov/sites/default/files/2026-07/retail_price_trends_2026_edition_julyupdate.pdf).

**Corrected December 23, 2026:** an earlier version included a regional chart built on estimated electricity prices with no source, and a multi-year series we could not check. Both have been removed. The gasoline price now comes from the Department of Energy's quarterly reports.`,
    tags: [
      "electric vehicles",
      "gasoline",
      "electricity prices",
      "operating costs",
      "EIA",
      "fuel economy",
    ],
    format: "deep-dive",
    keyPoints: [
      "At 2025 prices, home charging cost about 5.2 cents a mile and gasoline about 11.3 cents",
      "The comparison assumes 0.30 kWh per mile for the electric car and 28 mpg for the gasoline car",
      "A gasoline car would need about 61 mpg to match the electric car at these prices",
    ],
  },
  {
    id: "us-pet-owning-households-versus-veterinary-cpi-2026",
    slug: "us-pet-owning-households-versus-veterinary-cpi-2026",
    title:
      "Pet Households Hold Steady While Veterinary CPI Nearly Quadruples",
    excerpt:
      "AVMA puts dogs in 42.6% of U.S. households and cats in 32.6%. BLS veterinarian-services CPI sits at 393 on a 1997=100 scale versus ~201 for all-items — a 193-point outrun.",
    category: "Economics",
    themeId: "companion-animal-economy",
    imageUrl:
      "/images/economics-us-pet-owning-households-versus-veterinary-cpi-2026-hero.png",
    imageAlt:
      "Dark navy cinematic hero of dog and cat silhouettes beside a clinic window with amber rising price curves, visualizing pet ownership versus veterinary inflation",
    publishedAt: "2026-08-30T16:00:00Z",
    featured: true,
    visualization: "us-pet-owning-households-versus-veterinary-cpi-2026",
    layout: "default",
    content: `The United States is a pet economy. According to the American Veterinary Medical Association’s 2025 Pet Ownership and Demographic Sourcebook, **58.6%** of households — about **77.5 million** homes — keep at least one companion animal. Dogs live in **42.6%** of households (**56.3 million** homes; **87.3 million** animals). Cats live in **32.6%** (**43.1 million** homes; **76.3 million** animals). Those shares answer the first half of the brief: pet ownership is not a niche lifestyle. It is a majority household fact, with dogs still the modal species and cats a large, overlapping second.

The second half of the brief is a price question. The Bureau of Labor Statistics CPI-U item for **veterinarian services** (series **CUUR0000SS62054**, December 1997 = 100) averaged **393.2** in calendar **2025**. Rebased all-items CPI-U (**CUUR0000SA0**) sits near **200.6** on the same 1997 = 100 scale. That is a **193-point** gap: clinic prices have nearly **quadrupled** since the series began, while the broad urban basket has roughly **doubled**. On a shorter 2019 = 100 window the same story softens but does not reverse — veterinary CPI prints about **147** versus **126** for all-items, a **21-point** post-pandemic outrun.

The dashboard above races those CPI series, fills the gap as an area, plots ownership waves, maps species shares on a radar, compares year-over-year inflation bars, and scatters dog-household shares against the veterinary index. Toggle the index base (1997 vs 2019), the ownership frame (AVMA vs APPA), and the species focus without leaving the chart.

## How large is the companion-animal footprint?

AVMA’s 2025 public tables are the cleanest published household shares for dogs and cats. Dogs average **1.6** animals per owning household; cats average **1.8**. Mean veterinary spending reported in the same release is **$598** per dog-owning household per year and **$529** per cat-owning household — not the full cost of petkeeping, but a useful anchor for the services stratum that BLS prices.

Other species remain small in household share but real in absolute counts: fish (**2.6%** of households), reptiles (**1.8%**), birds (**1.6%**), small mammals (**0.8%**), poultry (**0.7%**), rabbits (**0.6%**), and horses (**0.4%**). The radar panel compresses that hierarchy: dogs and cats dominate the household-percent scale; everything else sits near the origin.

APPA’s National Pet Owners Survey / State of the Industry frame runs **higher**. APPA reported **66%** any-pet ownership in the early-2020s wave (**86.9 million** households) and, for 2025, dog ownership at **53%** (**71 million** households) and cat ownership at **39%** (**53 million**). Industry expenditures reached **$158 billion** in 2025. Those numbers are not interchangeable with AVMA’s — different instruments, sampling frames, and species definitions — but they confirm direction: petkeeping is a mass market, and veterinary care is a large share of the wallet (APPA puts vet care near **29%** of dog-owner spend and **28%** of cat-owner spend in recent reports).

## Ownership waves, not a single number

Household ownership is a sparse survey history, not a monthly CPI. AVMA waves used here run **1996 → 2011 → 2016 → 2020 → 2022 → 2024 → 2025**. Dog household share rose from **31.6%** in 1996 to a **45.5%** print in 2024, then eased to **42.6%** in 2025. Cat share fell into the mid-2010s (about **25%** in 2016) before recovering to **32.1%** in 2024 and **32.6%** in 2025. The 2025 dog dip against a still-elevated level is a reminder that survey waves move; it is not proof of a sudden destocking of the national kennel.

What matters for the economics story is the **level**, not the last one-year tick. Even at 42.6%, dog ownership remains more than ten percentage points above the mid-1990s baseline. Cat ownership has regained roughly seven points from its mid-2010s trough. Any-pet ownership at 58.6% (AVMA) or the higher APPA any-pet prints both say the same institutional thing: a large share of U.S. consumer units faces veterinary price growth as a recurring budget line.

## Veterinary CPI versus all-items CPI

BLS began publishing the veterinarian-services item in **1997**. The annual averages climb almost without pause: **100** in 1997, **198** by 2010, **267** in 2019, **314** in 2022, **344** in 2023, **369** in 2024, and **393** in 2025. A provisional 2026 composite near **411** continues the slope. All-items CPI, rebased to 1997 = 100, reaches only about **201** by 2025. Average annual inflation over that span is roughly **5.0%** for veterinary services versus **2.5%** for all-items — veterinary inflation running about **twice** the broad rate.

The post-2019 window isolates the pandemic and reopening shock. Veterinary CPI rose **47%** from 2019 to 2025; all-items rose about **26%**. Year-over-year bars show the acute years: veterinary services jumped **8.8%** in 2022 and **9.4%** in 2023, while all-items peaked at **8.0%** in 2022 and cooled to **4.1%** in 2023. Clinic inflation stayed hot longer.

| Year | Vet CPI (1997=100) | All-items (1997=100) | Gap (pp) | Vet YoY % | All YoY % |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1997 | 100.0 | 100.0 | 0.0 | — | — |
| 2010 | 198.4 | 135.9 | 62.5 | 3.7 | 1.7 |
| 2019 | 267.2 | 159.3 | 107.9 | 4.1 | 1.8 |
| 2022 | 314.3 | 182.4 | 131.9 | 8.8 | 8.0 |
| 2023 | 343.9 | 189.8 | 154.1 | 9.4 | 4.1 |
| 2024 | 369.4 | 195.5 | 173.9 | 7.4 | 3.0 |
| 2025 | 393.2 | 200.6 | 192.7 | 6.5 | 2.6 |

The table is the brief in seven rows: ownership is widespread; veterinary prices have permanently diverged from the all-items path.

## What the price index does — and does not — measure

CPI for veterinarian services tracks the **price of a fixed basket of clinical services**, not the household’s total pet budget and not the quality-adjusted cost of a healthier animal. A higher index can reflect labor costs, pharmaceuticals, imaging, after-hours capacity, malpractice insurance, and the mix of procedures urban consumers buy. It does **not** say every household paid 3.9× more cash for the same visit; substitution, insurance, and deferred care all sit outside the strip.

Nor does CPI measure access. Rural clinic closures, appointment wait times, and the shift toward specialty medicine can raise effective costs without appearing as a separate series. AVMA’s own spending averages ($598 / $529) are survey means, not CPI strata. Treat them as complementary: CPI shows **unit prices**; AVMA shows **reported annual outlays** among owners.

## Why ownership and prices belong on one page

Putting household shares beside veterinary CPI is not a claim that ownership *causes* inflation or that inflation *causes* ownership. It is a demand-context chart. When nearly three in five households keep a pet, veterinary services are a recurring consumer category with political and household salience — closer to dental or auto repair than to a luxury discretionary item. When that category’s CPI outruns all-items by nearly a factor of two in cumulative terms, the distributional question writes itself: who absorbs the gap, who postpones care, and which species and income bands show the sharpest cutbacks.

APPA’s 2025 industry note already hints at behavioral adjustment — more value-seeking, some owners spending less overall even as ownership holds. That is consistent with a world where unit clinic prices rise faster than the broad CPI while households refuse to exit petkeeping entirely. The scatter panel (dog household share vs veterinary index by survey year) is deliberately sparse: it shows coexistence of high ownership with rising prices, not a fitted elasticity.

## Caveats and confidence

- **Survey frames differ.** AVMA and APPA should not be averaged. Use AVMA for the dog/cat household shares featured in the headline; use APPA as a higher parallel estimate and for industry spend.
- **Ownership years are discrete.** Linear lines between waves are visual guides, not continuous official series.
- **2026 CPI is provisional.** Treat the latest composite as directional until BLS publishes a full annual average.
- **CPI ≠ expenditure.** Households can face higher prices and still report stable or falling total spend if they visit less often or shift to lower-intensity care.
- **Species overlap.** Dog and cat household shares are not additive; many homes keep both.
- **Opt-in weighting.** AVMA’s 2025 release notes an opt-in online survey weighted to Census household demographics — better than an unweighted convenience sample, still not a census.

Confidence is **high** on BLS annual CPI levels, **medium-high** on AVMA point estimates, and **medium** on APPA levels used only for contrast.

## Bottom line

**58.6%** of U.S. households own a pet on the AVMA 2025 print; dogs sit in **42.6%** and cats in **32.6%**. Over the same long window in which those shares stayed elevated, BLS veterinarian-services CPI climbed to roughly **3.9×** its 1997 base while all-items CPI climbed to about **2.0×**. The outrun is the story: a mass pet-owning public facing clinic inflation that has systematically beaten the headline consumer price index for nearly three decades.`,
  },
  {
    id: "airline-fares-cpi-versus-jet-fuel-prices-2026",
    slug: "airline-fares-cpi-versus-jet-fuel-prices-2026",
    title:
      "Airline Fares CPI vs Jet-Fuel Prices: How Closely Do Tickets Track Gulf Coast Fuel Since 2019?",
    excerpt:
      "On a 2019 = 100 scale, July 2026 airline fares sit at 117 while U.S. Gulf Coast jet fuel is at 181 — a 64-point gap, with fuel leading fares by about one month (r ≈ 0.77).",
    category: "Transport & Logistics",
    themeId: "airline-fares-jet-fuel",
    imageUrl:
      "/images/transport-logistics-airline-fares-cpi-versus-jet-fuel-prices-2026-hero.png",
    imageAlt:
      "Dark navy editorial graphic with sky-blue airfare and amber jet-fuel trend lines beside a jet wing silhouette",
    publishedAt: "2026-08-30T16:00:00Z",
    featured: true,
    visualization: "airline-fares-cpi-versus-jet-fuel-prices-2026",
    format: "data-story",
    tags: [
      "airline fares",
      "jet fuel",
      "CPI",
      "EIA",
      "BLS",
      "pass-through",
      "aviation costs",
    ],
    keyPoints: [
      "July 2026: airfare CPI index 117.2 vs Gulf Coast jet-fuel index 181.2 (2019 = 100).",
      "Same-month Pearson correlation is 0.72; a one-month fuel lead lifts it to 0.77.",
      "June 2022 jet fuel peaked near $4.12/gal (index 219); fares peaked a month earlier at index 130.",
      "April 2020 inverted the gap: fuel collapsed to $0.61/gal while fares fell less, leaving a +44 pp gap.",
      "Annual pass-through ratios stayed below 100 every year after 2020 — tickets never fully matched fuel’s rebound.",
    ],
    content: `Fuel is the largest variable cost on a commercial airframe, so desks often treat jet-kerosene prices as a near-mechanical driver of ticket prices. The Bureau of Labor Statistics **airline fares** CPI and the Energy Information Administration **U.S. Gulf Coast kerosene-type jet fuel** spot series let us test that intuition with the same calendar: rebase both to their **2019** averages (= 100) and watch whether consumer tickets keep pace with the barrel.

As of **July 2026**, they do not. Airline fares sit at **117.2** on that scale — up about **17%** versus 2019 — while Gulf Coast jet fuel prints **181.2**, up about **81%**, at **$3.403** per gallon. The **fare − fuel** gap is **−64** index points. Same-month Pearson correlation across ninety overlapping months is **0.724**; shifting fuel one month ahead of fares raises it to **0.774**. Tickets move with fuel, but they do not mirror it.

The dashboard above races the dual indexes, paints the gap ribbon, tracks a pass-through ratio, scatters monthly pairs, bars lag correlations, compares epoch averages, and overlays year-over-year swings. What follows is the narrative behind those panels.

## Two series, one 2019 yardstick

Airline fares enter as BLS series **CUUR0000SETG01** — CPI-U airline fares for the U.S. city average, not seasonally adjusted, indexed to 1982–84 = 100 in the agency’s native scale. Jet fuel enters as EIA’s Gulf Coast spot FOB for kerosene-type jet fuel (**EER_EPJK_PF4_RGC_DPG**), also published on FRED as **MJFUELUSGULF**, in dollars per gallon. We average each series over calendar **2019**, then divide every later month by that base and multiply by 100.

That rebase is deliberate. Raw CPI levels and dollar-per-gallon prices are not comparable units. Indexing both to the last “normal” pre-pandemic year puts them on a shared percentage footing without pretending that a one-point move in each series has the same economic weight. The **gap** is simply fare index minus fuel index. The **pass-through ratio** is fare ÷ fuel × 100; values under 100 mean fuel has outrun tickets relative to 2019.

One cell is missing: **October 2025** airline fares CPI was unpublished during the federal appropriations lapse. That month is omitted from pairwise charts; fuel still has a print. Confidence on levels is high — both agencies disclose the source values — while indexes, gaps, and correlations are derived.

## The dual track since 2019

In **2019** both indexes hover near 100 by construction, with seasonal airfare peaks in late spring and early summer and jet fuel near **$1.88**/gal on the year average. **2020** breaks the co-movement. Demand for seats collapses; fares fall to an annual index near **82**. Fuel falls harder, to about **$1.10**/gal on the year (**index 58.6**). April 2020 is the extreme: Gulf Coast jet fuel dips to **$0.606**/gal (**index 32.3**) while fares sit near **76.6**, producing a **+44.3** point gap — the widest *positive* gap in the sample. Fuel cratered faster than published ticket prices.

**2021** is the reopen. Fuel climbs back toward its 2019 dollars (**index ~99** for the year) while fares remain depressed near **82**. The gap flips negative and stays there. By **2022**, Russia’s invasion of Ukraine and a tight refining complex push Gulf Coast jet fuel to a June peak of **$4.12**/gal (**index 219.4**). Airline fares peak a month earlier, in May, at **129.9**. Even at that ticket spike, the gap in April 2022 reaches **−96.5** points — fuel’s indexed surge simply outpaces what consumers saw at the booking engine.

**2023–2024** cool the fuel curve. Annual fuel indexes fall from **179** (2022) toward the mid-**120s**, while fares settle near **100–98** — essentially flat versus 2019 in annual average terms. **2025** keeps fares near **96** on the year even as fuel averages near **114**. **2026 year-to-date** through July reopens the wedge: fares average about **119** while fuel averages about **174**, with spring 2026 again printing fuel above **$3.90**/gal before a June soft patch.

## Pass-through never recovered to parity

If tickets fully absorbed fuel’s path, the pass-through ratio would hover near **100**. After 2020 it does not. Annual ratios land near **140** in the collapse year (fuel fell more), then **83** (2021), **60** (2022), **70** (2023), **80** (2024), **84** (2025), and about **68** for **2026 YTD**. July 2026’s monthly ratio is **64.7**.

That does not mean airlines ignored fuel. Hedging, capacity discipline, ancillary fees outside the CPI basket, and competitive matching all mute the CPI. BLS airline fares measure what urban consumers pay for passenger air transportation in the CPI sample — not jet-A invoices on an airline’s income statement, and not every bag fee. The pass-through chart is therefore a *consumer* pass-through metric, not a cost-accounting identity.

## Fuel leads tickets by about a month

Scatterplots of monthly fuel index against fare index show a clear positive slope with a wide cloud — Pearson **r = 0.724**. Lagging fuel forward by one month lifts correlation to **0.774**; two months stays high at **0.757**; by six months the link fades toward **0.54**. The lag bars in the dashboard highlight that one-month lead as the sample maximum.

A one-month lead is economically plausible. Spot Gulf Coast prices move daily; published fares embed advance bookings, inventory controls, and seasonal schedule banks. Fuel shocks hit cost desks immediately and ticket menus with a delay. The correlation still leaves roughly **40%** of fare-index variance unexplained even at the best lag — demand, competitive intensity, and non-fuel costs matter.

## Year-over-year swings: fuel is the louder series

YoY percentage changes make the asymmetry vivid. Jet fuel’s year-over-year moves routinely exceed **±50%** around the 2020 trough and 2022 spike; airfare CPI YoY also spiked in spring 2022 (reopening plus fuel) but with a narrower amplitude and a faster fade. By 2023–2025, fuel YoY oscillates around a softer mid-cycle while fares often print low-single-digit or negative YoY even when absolute fuel dollars remain well above 2019.

For travelers, that pattern feels like “tickets are expensive” even when the CPI says fares are only modestly above 2019: **absolute** fuel is still roughly **$3.40**/gal versus **$1.88** in 2019, and carriers price into a demand environment that recovered faster than the 2020 trough. The index comparison is about *relative* movement since the base year, not about whether flying feels cheap.

## Annual summary table

| Year | Fare index (2019=100) | Fuel index (2019=100) | Fuel $/gal | Gap (pp) | Pass-through |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 1.878 | 0.0 | 100.0 |
| 2020 | 82.0 | 58.6 | 1.101 | +23.4 | 139.9 |
| 2021 | 82.0 | 98.8 | 1.854 | −16.8 | 83.0 |
| 2022 | 106.7 | 179.3 | 3.368 | −72.6 | 59.5 |
| 2023 | 100.7 | 143.8 | 2.701 | −43.1 | 70.0 |
| 2024 | 98.1 | 122.7 | 2.304 | −24.6 | 80.0 |
| 2025 | 96.2 | 113.8 | 2.137 | −17.6 | 84.5 |
| 2026 YTD | 119.1 | 173.9 | 3.266 | −54.8 | 68.5 |

*2026 YTD uses January–July months present in both series. October 2025 fares omitted from monthly joins.*

## What BTS complaint traffic adds — and does not

The Bureau of Transportation Statistics **Air Travel Consumer Report** tracks mishandled bags, oversales, and consumer complaints. Those operational series are useful context for *service quality* during reopen and schedule recovery, but they are not a price index. We cite the report as a companion public source for aviation consumer conditions; we do **not** fold complaint counts into the fare–fuel correlation. Price pass-through and operational friction can move together in crises without sharing a causal identity.

## Caveats and reading rules

Several limits keep the story honest. First, **NSA** airfare CPI retains strong seasonality; summer peaks can look like “inflation” when they are calendar. Second, Gulf Coast **spot** jet fuel is a benchmark, not every carrier’s hedged average cost. Third, CPI airline fares exclude many ancillaries that have grown as a share of passenger revenue. Fourth, **October 2025** is missing for fares. Fifth, correlation is not a structural pass-through elasticity; a regression of fares on lagged fuel with capacity and demand controls would be a different study. Sixth, rebasing to 2019 makes 2020–21 look like “cheap tickets” relative to fuel — true on this scale, false as a statement that flying was pleasant or available.

## Bottom line for the brief

Has BLS airline fares CPI followed EIA Gulf Coast jet fuel closely since 2019? **Closely enough to show a clear positive link, not closely enough to call them the same story.** Fuel’s indexed path is steeper, spikier, and usually one month ahead. As of July 2026 the gap sits near **−64** points: tickets are higher than 2019, but jet fuel is higher still. Anyone pricing hedges, leisure demand, or CPI contributions from air travel should watch both series — and expect the fuel line to move first.
`,
  },
  {
    id: "motor-vehicle-insurance-cpi-versus-median-weekly-earnings-2026",
    slug: "motor-vehicle-insurance-cpi-versus-median-weekly-earnings-2026",
    title: "Merged: car insurance prices and weekly pay",
    excerpt: "This article was merged into our article on car insurance prices.",
    content: "",
    category: "Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-30T16:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "This article covered the same subject as our car insurance price article, which has the current figures.",
    },
  },
  {
    id: "sports-admissions-cpi-versus-median-weekly-earnings-2026",
    slug: "sports-admissions-cpi-versus-median-weekly-earnings-2026",
    title:
      "Charted: Typical Pay Rose Faster Than Sports Ticket Prices From 2019 to 2024",
    excerpt:
      "Admission to sporting events rose 13.7% while median weekly pay rose 26.4%.",
    category: "Economics",
    themeId: "sports-admissions-cpi",
    imageUrl:
      "/images/economics-sports-admissions-cpi-versus-median-weekly-earnings-2026-v2-hero.png",
    imageAlt:
      "Line chart of sports admission prices against consumer prices and weekly pay",
    publishedAt: "2026-08-26T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "sports-admissions-cpi-versus-median-weekly-earnings-2026",
    layout: "default",
    content: `From 2019 to 2024, the price of admission to U.S. sporting events rose **13.7%**. Median weekly pay for full-time workers rose **26.4%**.

## Tickets, prices and pay

| Year, 2019 = 100 | Sports admissions | All consumer prices | Typical weekly pay |
| --- | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 100.0 |
| 2020 | 104.3 | 101.2 | 107.3 |
| 2021 | 98.1 | 106.0 | 108.8 |
| 2022 | 95.8 | 114.5 | 115.4 |
| 2023 | 103.7 | 119.2 | 121.7 |
| 2024 | 113.7 | 122.7 | 126.4 |

The 2020 ticket figure covers January to June only. Prices for the second half of that year were not published.

## Since 2024

Admission prices fell 1.1% in the 12 months to July 2025 and rose 2.1% in the 12 months to July 2026. Applying both changes to July 2024 puts July 2026 about **11%** above the 2019 average. That is our estimate, and this price series swings widely from month to month. We had no official pay figure after 2024 to set beside it.

The index covers admission prices as the Bureau of Labor Statistics samples them. It is not the price of a seat at any particular team's games.

## Sources

U.S. Bureau of Labor Statistics through [DBnomics](https://api.db.nomics.world/v22/series?series_ids=BLS/cu/CUUR0000SS62032,BLS/cu/CUUR0000SA0,BLS/le/LES1252881500&observations=1). CPI releases for [July 2025](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2025.pdf) and [July 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2026.pdf), in copies hosted by fedprimerate.com.

**Corrected December 23, 2026:** an earlier version led with 2026 figures that we could not trace to a source.`,
  },
  {
    id: "us-caffeine-drink-disappearance-versus-beverage-cpi-2026",
    slug: "us-caffeine-drink-disappearance-versus-beverage-cpi-2026",
    title:
      "Coffee Disappearance Recovered After 1995 — Soft Drinks Peaked, Then Prices Outran Both",
    excerpt:
      "USDA coffee green-bean per capita rose ~30% from its 1995 trough to 2015, still below 1970. Soft-drink gallons peaked at 53 in 1997. Beverage CPI indexed to 1990 hit 229 by 2025.",
    category: "Food & Agriculture",
    themeId: "caffeine-beverage-cpi",
    imageUrl:
      "/images/food-and-agriculture-us-caffeine-drink-disappearance-versus-beverage-cpi-2026-hero.png",
    imageAlt:
      "Dark navy cinematic hero with coffee bag and soda bottle silhouettes, amber volume recovery trail, teal declining soda line, rose CPI climb, bold 10.2 LB and CPI 229 callouts",
    publishedAt: "2026-08-26T22:00:00Z",
    featured: true,
    visualization: "us-caffeine-drink-disappearance-versus-beverage-cpi-2026",
    layout: "default",
    content: `Did Americans keep drinking more coffee and soda while shelf prices jumped? The short answer from USDA disappearance and BLS price indexes is **no — not as a single rising volume story**. Coffee green-bean pounds per capita recovered after a mid-1990s trough but never reclaimed the early-1970s levels. Carbonated soft drinks rose hard through the 1980s–90s, peaked near **53 gallons** per person in **1997** on the USDA Statistical Abstract series, and then drifted lower on the sparse industry extension that fills the gap after ERS removed Beverage Marketing Corporation soft-drink files from the Food Availability system. Meanwhile the BLS **nonalcoholic beverages** CPI (CUUR0000SAF116), rebased to **1990 = 100**, sits near **229** in **2025** — more than double the base year — and coffee’s own item index has accelerated again in 2025–26.

The interactive dashboard above races volume indexes against beverage CPI, then flips through decade bars, a price–volume scatter, era snapshots, volume−price gaps, and a selected-year table. The rest of this piece walks the sources, the split between coffee and soda, and the caveats that keep the story honest.

## What “disappearance” actually measures

USDA Economic Research Service **food availability** (often called disappearance) is a balance-sheet residual: production plus imports and stock changes, minus measurable nonfood uses and exports, divided by population. It is a national **supply available for consumption** proxy, not a household diary or scanner panel. For coffee, ERS converts roasted and instant forms onto a **green-bean equivalent** and also publishes retail-weight pounds. Fluid gallons in this post follow ERS’s documented conversion of **60 six-ounce cups per retail pound** of regular roasted coffee (and the parallel instant factor in the source table), which works out to **2.8125 gallons per retail pound**.

That framing matters when prices enter the frame. CPI tracks what shoppers pay for a fixed market basket. Disappearance tracks how much coffee (or soda) the marketing system absorbs. The two can diverge for years: prices can spike while volume stagnates, or volume can boom while real prices ease. The question here is specifically whether **per-capita volumes kept rising** through the same decades when **beverage CPI** climbed — and especially through the post-2019 inflation spike.

## Coffee: a trough, then a partial climb

On the archived ERS coffee table (series through **2015**), green-bean per capita starts the modern window high: about **13.6 lb** in **1970**. It falls through the frost-shock 1970s, drifts near **10 lb** in the 1980s, then slides to a trough near **7.9 lb** in **1995**. From that low to the last ERS print in **2015** (**10.2 lb**), coffee disappearance rises roughly **30%**. Indexed to **1990 = 100**, 2015 coffee volume sits near **99** — essentially flat versus 1990 — while nonalcoholic beverage CPI on the same base is already near **185**.

So coffee’s post-trough recovery is real, and it is **not** a continuous boom from 1970. Specialty café culture, single-serve pods, and foodservice roast demand can coexist with a per-capita green-bean series that never recovers the Vietnam-era peak. The dashboard’s dual-axis race makes that visible: the amber volume area rebounds after 1995; the rose CPI line keeps walking higher.

ERS has not refreshed the coffee availability workbook past 2015 in the archived FADS download. That is a hard stop for official disappearance, not a claim that Americans stopped drinking coffee. Any 2016–2026 coffee-volume story would need import, roast, or industry panel data with different definitions — outside this post’s USDA spine.

## Soft drinks: the boom that stopped

Carbonated soft drinks tell the opposite mid-period story. The USDA / Statistical Abstract gallons series (sourced to ERS Food Consumption, Prices, and Expenditures and related unpublished worksheets) rises from **24.3 gallons** per capita in **1970** to **46.3** in **1990** and **53.0** in **1997** — the peak year in that published government table. Diet and regular both participated; the Abstract’s diet share grew from a couple of gallons in 1970 to more than **11** by the mid-1990s while regular kept climbing.

Then the official series ends. At Beverage Marketing Corporation’s request, ERS **removed** BMC soft-drink (and related) series from the Food Availability website, and the Census of Manufactures path that briefly replaced BMC also ages out of the Abstract’s annual refresh. For the post-1998 window this post therefore uses **sparse industry-extension markers** (openly cited Beverage Digest / IBISWorld-style levels): roughly **53** around 2000, drifting toward the low-**40s** by the early 2020s (**42.9** in a 2021 print; **41.9** in a 2025 estimate). Those points are labeled as extensions in the dashboard table — useful for direction, not for pretending ERS still publishes annual CSD disappearance.

The directional punchline does not depend on the tenth of a gallon: **soda volumes peaked before the big CPI acceleration of the 2020s**, and the extension sits **below** the 1990 USDA level even as beverage CPI more than doubles.

## Prices: the line that did keep rising

BLS CPI-U **nonalcoholic beverages** (CUUR0000SAF116) annual averages move from **129.3** in **1990** to **252.5** in **2019**, **295.6** in **2025** (eleven published months; October missing during the appropriations lapse), and about **300.1** for the **2026** year-to-date average through July. On a **1990 = 100** scale that is roughly **195** by 2019 and **229** by 2025 — a steady march, then a sharper post-2021 step.

Item indexes sharpen the caffeine lens. **Coffee CPI** (CUUR0000SEFP01) is famously jagged: the mid-1990s commodity spike, the 2011 run-up, a softer late-2010s stretch near the 2019 average of **193**, then a jump to **266** in **2025** and a **2026** YTD average near **298**. **Carbonated drinks CPI** (CUUR0000SEFW01) is smoother: **123.6** in 1990, **230.1** in 2019, **278.5** in 2025. From 2019 to 2025, coffee’s item index rises about **38%**, soda’s about **21%**, and the broader nonalcoholic beverage index about **17%**.

Volumes did not mirror that price path. Coffee disappearance was already flat-to-recovering on a 1990 base when CPI was compounding. Soda disappearance was rolling over while soda CPI kept grinding higher.

## Decade math: when volume and price disagreed

The dashboard’s decade bars summarize the mismatch:

- **1990s:** Coffee volume ends the decade still below the 1990 base after the mid-decade trough; CSD gallons (through the 1997 USDA peak) are up mid-teens percent versus 1990; beverage CPI is up about **31%** by 1999.
- **2000s:** Coffee green-bean per capita edges lower into 2009; the CSD extension falls from the ~53 peak region toward the mid-**40s**; beverage CPI rises another **~26%**.
- **2010s:** Coffee recovers into the 2015 ERS close; CSD extension keeps easing; beverage CPI adds another **~13%** by 2019.
- **2020s (partial):** No ERS coffee print; CSD extension is roughly flat-to-down from 2021 to 2025; beverage CPI rises about **15%** from 2020 to 2025.

That is the opposite of “volumes kept rising while prices jumped.” Prices jumped on a volume path that was **recovering selectively (coffee)** or **already in long decline (soda)**.

## Price–volume scatter and the widening gap

On the scatter panel, each coffee year is a point with beverage CPI index on the X axis and coffee volume index on the Y axis (both 1990 = 100). Early-1990s points cluster near the diagonal. As X marches past **150** and **180**, Y stays near **90–100**. The 45-degree reference line is the “volume kept up with prices” fiction; coffee points fall below it for most of the post-2000 window.

The gap panel subtracts beverage CPI index from volume index. Coffee’s gap deepens into large negative territory by 2015. CSD’s gap turns negative once the boom ends and CPI keeps compounding — and the sparse extension years sit deeper still.

## Selected years at a glance

| Year | Coffee (green-bean lb) | CSD (gal) | CSD source | Bev CPI | Coffee CPI | Soda CPI |
|------|------------------------:|----------:|:-----------|--------:|-----------:|---------:|
| 1970 | 13.63 | 24.3 | USDA/Abstract | — | — | — |
| 1990 | 10.33 | 46.3 | USDA/Abstract | 129.3 | 117.5 | 123.6 |
| 1995 | 7.88 | 51.6 | USDA/Abstract | 153.9 | 163.1 | 143.9 |
| 1997 | 9.10 | 53.0 | USDA/Abstract | 162.8 | 168.0 | 148.2 |
| 2015 | 10.23 | 43.5 | Industry ext. | 239.5 | 205.5 | 215.0 |
| 2019 | — | — | — | 252.5 | 193.2 | 230.1 |
| 2025 | — | 41.9 | Industry ext. | 295.6 | 265.7 | 278.5 |

Coffee gallons (ERS retail conversion) move with retail pounds: about **22 gal** per capita in 1990 and **22 gal** again in 2015 — another reminder that the green-bean recovery from 1995 did not recreate a 1970s fluid boom.

## Caveats and confidence

**Disappearance ≠ intake.** Plate waste, preparation waste, and foodservice vs at-home splits are not fully observed. Coffee’s green-bean series is sensitive to roast and instant conversion factors.

**Soft-drink continuity is broken.** USDA’s published gallons through 1997 are the high-confidence spine. Post-1998 markers are industry composites used only to show direction after ERS removed BMC files. Do not treat 2010 or 2025 CSD cells as ERS official disappearance.

**CPI basket vs volume mix.** Nonalcoholic beverages include juices, bottled water, and other non-caffeine items. Coffee and carbonated item indexes are the tighter caffeine price lenses; the headline beverage CPI is the broad shelf-price context the brief requested.

**Calendar quirks.** 2025 CPI annuals omit October during the appropriations lapse. 2026 figures in the data module are January–July averages, not full-year prints.

**No causal claim.** This post does not estimate demand elasticities or attribute volume decline to sugar taxes, bottled-water substitution, or energy-drink cannibalization. It answers a narrower question: whether the official volume series kept rising through the price climb. They did not — coffee recovered from a trough without reclaiming old highs; soda peaked in the late 1990s; beverage CPI kept rising into 2025–26.

## Bottom line for the aisle

If the mental model is “Americans drank ever more caffeine drinks while prices exploded,” the USDA–BLS tape rejects it. Coffee disappearance **partially healed** after 1995 and then **froze in the official record** after 2015. Soft-drink gallons **topped out** near the turn of the millennium on the government series and look **lower** on the industry extension. Prices, especially the broad nonalcoholic beverage CPI and the coffee item index after 2021, are the series that **kept climbing**. Gallons and pounds did not keep pace with that CPI path.`,
  },
  {
    id: "coffee-and-carbonated-drink-cpi-versus-typical-wages-2026",
    slug: "coffee-and-carbonated-drink-cpi-versus-typical-wages-2026",
    title:
      "Charted: Soft Drink Prices Rose Faster Than Typical Pay From 2019 to 2024",
    excerpt:
      "Carbonated drinks rose 35% and median weekly pay 26%. Coffee was behind pay in 2024, then jumped in 2025.",
    category: "Food & Agriculture",
    themeId: "caffeine-beverage-cpi",
    imageUrl:
      "/images/food-agriculture-coffee-and-carbonated-drink-cpi-versus-typical-wages-2026-v2-hero.png",
    imageAlt:
      "Line chart of soft drink and coffee prices against median weekly pay",
    publishedAt: "2026-08-26T20:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "coffee-and-carbonated-drink-cpi-versus-typical-wages-2026",
    layout: "default",
    content: `From 2019 to 2024, U.S. prices for carbonated soft drinks rose **35%**. Median weekly pay for full-time workers rose **26%**, and coffee prices **22%**.

## Prices and pay, 2019 to 2024

| Year | Soft drinks | Coffee | All consumer prices | Median weekly pay |
| --- | ---: | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 100.0 | 100.0 |
| 2020 | 105.6 | 100.5 | 101.2 | 107.3 |
| 2021 | 109.7 | 103.1 | 106.0 | 108.8 |
| 2022 | 121.3 | 117.9 | 114.5 | 115.4 |
| 2023 | 130.7 | 122.8 | 119.2 | 121.7 |
| 2024 | 134.8 | 121.7 | 122.7 | 126.5 |

All columns are annual averages with 2019 set to 100. Pay is the average of the four quarterly medians, not seasonally adjusted.

## What happened next

| 12 months to | Soft drinks | Coffee | All consumer prices |
| --- | ---: | ---: | ---: |
| July 2025 | +1.4% | +14.5% | +2.7% |
| July 2026 | +3.0% | +10.3% | +3.4% |
| November 2026 | +5.4% | +2.5% | +3.7% |

Coffee, which was behind pay in 2024, rose quickly in 2025 and slowed by late 2026. We did not compare pay for 2025 or 2026.

## Sources

U.S. Bureau of Labor Statistics through DBnomics: price series for [carbonated drinks](https://db.nomics.world/BLS/cu/CUUR0000SEFN01) and [coffee](https://db.nomics.world/BLS/cu/CUUR0000SEFP01), and [median weekly earnings](https://db.nomics.world/BLS/le/LEU0252881500). CPI releases for [July 2025](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2025.pdf), [July 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--JULY--2026.pdf) and [November 2026](https://fedprimerate.com/docs/CPI/Fed-Prime-Rate--Inflation--Consumer-Price-Index-CPI--NOVEMBER--2026.pdf), in copies hosted by fedprimerate.com.

**Corrected December 23, 2026:** an earlier version used the price series for beer and labeled it carbonated drinks. It said soft drink prices trailed pay. They rose faster.`,
  },
  {
    id: "nfip-repetitive-loss-properties-versus-policies-in-force-2026",
    slug: "nfip-repetitive-loss-properties-versus-policies-in-force-2026",
    title:
      "Charted: Unprotected Properties That Keep Flooding Are Up 73% Since 2009",
    excerpt:
      "The count of unmitigated repetitive loss properties reached 227,000 in 2026. About half are insured by the federal flood program.",
    category: "Politics",
    themeId: "nfip-repetitive-loss",
    imageUrl:
      "/images/politics-nfip-repetitive-loss-properties-versus-policies-in-force-2026-v2-hero.png",
    imageAlt:
      "Bar chart of repetitive loss properties rising from 2009 to 2026",
    publishedAt: "2026-08-26T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "nfip-repetitive-loss-properties-versus-policies-in-force-2026",
    layout: "default",
    content: `The number of properties that have flooded repeatedly and have not been protected against it rose by about **73%**, from 131,000 in 2009 to **227,000** in 2026, according to the Government Accountability Office.

## The count

| Year | Unmitigated repetitive loss properties |
| --- | ---: |
| 2009 | 131,000 |
| 2018 | 176,000 |
| 2026 | 227,000 |

"Unmitigated" means a property has not been bought out, raised or otherwise protected.

## Cost to the flood insurance program

Of the 227,000, **112,640** were insured by the National Flood Insurance Program in January 2026. That is about **2.5%** of its 4.58 million policies.

A related figure, often quoted alongside it, is that **48%** of claim dollars had gone to properties with two or more losses, as of December 2021. The two numbers describe groups defined differently and at different dates, so dividing one by the other does not give a reliable ratio.

## Mitigation so far

| Method, 1989 to 2025 | Properties |
| --- | ---: |
| Bought out | 69,415 |
| Elevated | 22,039 |
| Other methods | 4,308 |

These 95,762 properties were protected through federal hazard mitigation grants. Not all of them were repetitive loss properties: 12,972 were.

## Sources

[Government Accountability Office testimony to the House Financial Services Committee, March 2026](https://docs.house.gov/meetings/BA/BA04/20260326/119111/HHRG-119-BA04-Wstate-CackleyA-20260326.pdf).

**Rewritten December 23, 2026:** an earlier version dated the 73% rise to the wrong years, computed a ratio from two figures that cannot be compared and showed state counts we could not verify against federal data. These have been corrected or removed.`,
  },
  {
    id: "cso-communities-versus-remaining-overflow-volume-2026",
    slug: "cso-communities-versus-remaining-overflow-volume-2026",
    title:
      "700 CSO Communities Still Stand — The Last National Overflow Estimate Is 850 Billion Gallons",
    excerpt:
      "EPA still counts about 700 combined-sewer communities, mostly in the Northeast and Great Lakes. The agency’s last national overflow volume — 850 billion gallons in a typical year — dates to 2004. CWNS 2022 books $36.5 billion for Category V CSO correction, 39% less than in 2012.",
    category: "Global Systems",
    themeId: "epa-combined-sewer-overflows",
    imageUrl:
      "/images/global-systems-cso-communities-versus-remaining-overflow-volume-2026-hero.png",
    imageAlt:
      "Dark navy cinematic riverside city at night with amber combined-sewer overflow plumes entering a river, cyan community dots clustered northeast and Great Lakes, bold 700 and 850 BG callouts, Visual Capitalist-style editorial",
    publishedAt: "2026-08-26T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "cso-communities-versus-remaining-overflow-volume-2026",
    layout: "default",
    content: `A combined sewer is a nineteenth-century design choice that still governs wet-weather water quality in much of the industrial Northeast and Great Lakes. One pipe carries sanitary sewage and stormwater. In dry weather it works. In a hard rain, the pipe and the treatment plant run out of headroom, and the system is engineered to spill a mixture of untreated sewage and runoff into rivers, harbors, and lakes through designated outfalls — **combined sewer overflows**, or CSOs.

Two numbers still define the national story. The Environmental Protection Agency’s public program pages continue to say there are **approximately 700 communities** with combined sewer systems that experience CSO discharges. Separately, EPA’s **last national estimate of annual overflow volume** — **850 billion gallons** in a typical year — was published in **2004**. The Government Accountability Office’s 2023 review (GAO-23-105285) confirmed that more recent national volume data are unavailable, even as municipalities have spent decades on long-term control plans (LTCPs), tunnels, storage, and partial separation. The Clean Watersheds Needs Survey (CWNS) 2022 Report to Congress still books **$36.5 billion** in Category V **CSO correction** needs inside a **$630.1 billion** clean-water capital stack.

The dashboard above puts the sourced figures side by side: CSO correction needs across three federal surveys, the 2022 needs stack by category, and published state and basin benchmarks. The point is not that nothing has improved since 2004. It is that **community count and overflow volume are not updated on the same public clock**.

## What a CSO community is — and why ~700 still matter

Under the Clean Water Act’s National Pollutant Discharge Elimination System (NPDES), CSO outfalls are point sources. They require permits, monitoring, and — under EPA’s 1994 CSO Control Policy — the famous “nine minimum controls” plus a long-term control plan aimed at meeting water-quality standards. EPA’s National Combined Sewer Overflow Inventory, published to ECHO in May 2023 and refreshed weekly from ICIS-NPDES, is the current operational map of active outfalls. States are still correcting records; EPA estimated that about **90 percent** of CSO outfalls had been verified by state permitting authorities as of September 2023.

The community count is deliberately approximate. Early-2000s EPA file reviews cited on the order of **859 permits**, **~9,471 outfalls**, and **~772 communities**. Today’s program language rounds to **~700**. That is not a collapse of the problem so much as a slow attrition of systems that fully separated, closed outfalls, or consolidated under regional plants — against a stubborn core of older cities where full separation remains fiscally and physically brutal.

Geography concentrates the risk. EPA states that CSO communities are **mostly located in the Northeast and around the Great Lakes**. The Great Lakes Basin alone accounts for **166 NPDES permits issued to 158 communities** authorizing CSO discharges to the basin. New York’s 2024 CSO annual report lists **42** permitted combined-sewer communities and **799** outfalls, with the New York City, Buffalo, Syracuse, and Albany metros holding roughly three-quarters of those outfalls. Ohio and Indiana’s Great Lakes Basin tabs alone list **42** and **22** basin CSO permits, respectively. The national map is not a thin spray of rural exceptions; it is a dense belt of legacy industrial metros and mill towns.

## The 850-billion-gallon problem that never got a rematch

Volume is the harder ledger. In 2004, EPA estimated that CSOs released **850 billion gallons** of contaminated discharges each year. That figure still appears in GAO’s summary of the national picture. It is not a live telemetry total. It is a **carried national benchmark** — useful as an order of magnitude, dangerous if treated as this year’s measured discharge.

Why no rematch? Overflow volume depends on rainfall intensity, snowmelt, upstream I/I (infiltration and inflow), storage online that year, and how each permittee models or meters events. States publish annual CSO reports with widely different methods. EPA’s Phase 2 NPDES electronic reporting rule is supposed to improve national tracking, with fuller realization still years out on GAO’s monitoring timeline. Until then, the United States has a **community inventory that refreshes weekly** and a **volume census that froze in the mid-2000s**.

That mismatch matters for policy. Ratepayers and bond markets see tunnels and green infrastructure. Beach managers see wet-weather advisories. Neither audience can answer, from a single federal table, whether the country is at 850, 500, or 200 billion gallons in a typical year. The honest national sentence is still: **about 700 communities remain; the last official national volume was 850 billion gallons circa 2004; subsequent reductions are real locally and unsummed nationally**.

## Capital still on the books: $36.5 billion in Category V

CWNS 2022 is the congressional capital needs survey for clean water. Needs are unfunded projects (or portions of projects) addressing water-quality or related public-health problems as of January 1, 2022, or expected within twenty years. Among the published categories:

| CWNS 2022 category | Reported needs |
| --- | ---: |
| Conveyance repair + new conveyance | $151.1B |
| Stormwater management | $115.3B |
| Nonpoint source control | $94.4B |
| Advanced wastewater treatment | $83.6B |
| Decentralized systems | $74.7B |
| Secondary treatment | $66.6B |
| **CSO correction (Category V)** | **$36.5B** |
| Water reuse | $7.7B |
| **Total reported needs** | **$630.1B** |

Category V is not the largest line, but it is the dedicated CSO correction bucket, and it has been falling. In January 2022 dollars, the survey put it at **$84.5 billion in 2008, $59.5 billion in 2012, and $36.5 billion in 2022**, a 39% drop over the last decade. EPA notes that many combined sewer communities invested heavily in reducing discharges during those years. Some wet-weather work also appears under stormwater categories, so $36.5 billion does not cover all capital touching combined systems.

## State benches prove volume can fall without erasing communities

Where states publish consistent annual volume series, the trend is often steeply down even when community counts stay sticky. Maine’s 2024 CSO status report is the clearest public example: statewide untreated combined discharge was about **532.5 million gallons** in 2024, versus roughly **6.2 billion gallons** in 1989 — on the order of a **91 percent** cut. Unitized discharge per inch of precipitation fell from about 128 million gallons per inch to about 11. Progress is real; it is also **weather-dependent**, which is why Maine emphasizes both raw gallons and gallons per inch of rain.

New York’s frame is more about structure than a single statewide gallon total: **42** communities, **799** outfalls, heavy concentration in a handful of metros, and a long roster of LTCP milestones, outfall eliminations, and capture improvements that do not yet roll into a new EPA national volume. The Great Lakes Basin pages give a **community and permit census** (158 / 166) without replacing the 2004 national gallon figure.

These benches support a careful inference: **if national volume tracked the best state-style unit reductions, the residual would be far below 850 billion gallons**. They do not authorize claiming that national figure has already moved. 

## Caveats and what would change the headline

Several caveats should travel with every share of this piece. First, **~700 is an EPA approximate community count**, not a frozen registry ID list; weekly ICIS updates and state corrections move outfall inventories even when the round number holds. Second, **850 billion gallons is a 2004 national estimate**; treating it as 2026 measured discharge would overstate confidence. Third, **CWNS needs are not spent dollars**; they are documented unfunded capital. Fourth, **state annual volumes are not nationally comparable** without harmonizing rainfall normalization, metering coverage, and modeling assumptions. Fifth, some closed outfalls live outside ICIS and enter the national inventory through periodic EPA–state verification rather than continuous electronic reporting.

What would change the headline? A completed Phase 2 e-reporting build that publishes a defensible national annual volume; a new EPA Report to Congress that retires the 2004 gallon figure; or a later CWNS cycle that shows whether Category V keeps falling. Until then, the durable national fact pattern remains: **hundreds of CSO communities are still on the map, the last official national overflow volume is still 850 billion gallons, and tens of billions of Category V capital needs remain on the books.**

## Sources and method notes

Primary sources are EPA’s Combined Sewer Overflows program pages and National CSO Inventory (ECHO / ICIS-NPDES); GAO-23-105285 on national tracking gaps; the CWNS 2022 Report to Congress category totals; EPA’s Great Lakes Basin CSO community and permit counts; the NYSDEC Combined Sewer Overflows 2024 Annual Report; and Maine DEP’s CSO 2024 Status Report. Historical permit and outfall counts lean on EPA’s Report to Congress on Implementation and Enforcement of the CSO Control Policy.

**Correction, December 23, 2026:** an earlier version charted regional shares of overflow volume, volume scenarios, and community counts for some years that no source supports. Those charts have been removed. It also left out that reported CSO correction needs fell 39% between 2012 and 2022.`,
  },
  {
    id: "small-system-pfas-detections-versus-large-utilities-2026",
    slug: "small-system-pfas-detections-versus-large-utilities-2026",
    title:
      "Charted: Large Water Systems Topped PFAS Limits Twice as Often as Small Ones",
    excerpt:
      "15.5% of systems serving more than 10,000 people had results above a federal limit, against 7.1% of those serving fewer than 3,300.",
    category: "Global Systems",
    themeId: "pfas-public-water",
    imageUrl:
      "/images/global-systems-small-system-pfas-detections-versus-large-utilities-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the share of water systems above PFAS limits by system size",
    publishedAt: "2026-08-26T16:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "small-system-pfas-detections-versus-large-utilities-2026",
    layout: "default",
    content: `In the Environmental Protection Agency's final round of national testing, **15.5%** of large water systems, those serving more than 10,000 people, had at least one location averaging above a federal limit for the "forever chemicals" known as PFAS. For systems serving fewer than 3,300 people the figure was **7.1%**.

## By system size

| People served | Systems with full results | Above a limit | Share |
| --- | ---: | ---: | ---: |
| More than 10,000 | 4,277 | 662 | 15.5% |
| 3,300 to 10,000 | 5,077 | 419 | 8.3% |
| Fewer than 3,300 (a sample) | 775 | 55 | 7.1% |

Every system serving 3,300 or more people was meant to test. Smaller ones were tested as a representative sample. Weighting each size group by how many such systems exist, the agency estimates that **7.8%** of all systems covered by the rule were above a limit.

## By chemical

| Chemical | Large | 3,300 to 10,000 | Under 3,300 |
| --- | ---: | ---: | ---: |
| PFOS | 12.2% | 6.0% | 5.8% |
| PFOA | 11.0% | 5.4% | 4.4% |
| Hazard Index | 1.1% | 0.6% | 0.5% |
| PFHxS | 0.9% | 0.4% | 0.5% |
| PFNA | 0.1% | 0.1% | 0.0% |
| HFPO-DA | 0.1% | 0.1% | 0.0% |

PFOS and PFOA account for most of it. Of sampling locations that found at least one PFAS, 66% found more than one.

## What this does and does not show

The test results do not decide whether a system complies with the limits. Compliance will be judged on a running annual average of quarterly samples taken for that purpose. In May 2026 the agency proposed keeping the limits for PFOA and PFOS, with an option of two more years to comply, and rescinding those for PFHxS, PFNA, HFPO-DA and the combined Hazard Index.

## Source

U.S. Environmental Protection Agency, [UCMR 5 Data Summary, July 2026](https://www.epa.gov/system/files/documents/2023-08/ucmr5-data-summary_0.pdf) (EPA 815-S-26-007), Table 4.

**Rewritten December 23, 2026:** an earlier version used a January edition that the final July data replaced, and showed treatment, water source, watershed and population figures that our sources do not support. They have been removed.`,
    keyPoints: [
      "15.5% of systems serving more than 10,000 people had results above a PFAS limit",
      "The share was 8.3% for systems serving 3,300 to 10,000 and 7.1% for smaller ones",
      "EPA's weighted national estimate is 7.8%, and test results do not decide compliance",
    ],
    tags: [
      "PFAS",
      "UCMR 5",
      "drinking water",
      "public water systems",
      "EPA",
      "system size",
      "GAC",
      "SDWIS",
    ],
    format: "data-story",
  },
  {
    id: "forest-service-suppression-spend-versus-fuels-acres-treated-2026",
    slug: "forest-service-suppression-spend-versus-fuels-acres-treated-2026",
    title:
      "Forest Service Suppression Spend Versus Fuels Acres Treated: Dollars Climbed 4.7× While Treatment Acres Rose Only 19%",
    excerpt:
      "From FY2010 to FY2023, USDA Forest Service wildfire suppression outlays rose from $578M to $2.7B (peak $3.74B in FY2021), while hazardous-fuels acres treated moved from 3.26M to 3.89M — so suppression dollars per treated acre jumped from $177 to $693.",
    category: "Global Systems",
    themeId: "wildfire-suppression-budget",
    imageUrl:
      "/images/global-systems-forest-service-suppression-spend-versus-fuels-acres-treated-2026-hero.png",
    imageAlt:
      "Dark navy cinematic forest ridgeline with towering charcoal suppression-cost columns beside a low amber fuels-treatment ridge, Visual Capitalist-style editorial",
    publishedAt: "2026-08-26T07:00:00Z",
    featured: true,
    visualization:
      "forest-service-suppression-spend-versus-fuels-acres-treated-2026",
    layout: "default",
    content: `Two ledgers govern how the USDA Forest Service talks about fire. One is **suppression** — the fiscal-year dollars the agency spends putting fires out, tracked by the National Interagency Fire Center (NIFC) as federal firefighting costs. The other is **hazardous-fuels treatment** — acres where vegetation is thinned, burned under prescription, or otherwise altered so the next fire is less likely to run through communities and timber. Policy rhetoric often pairs them: spend less fighting fire by treating more ground in advance. The dual series since FY2010 tell a harder story. Suppression outlays multiplied; treatment acres mostly stalled, then recovered only modestly.

From FY2010 to FY2023, Forest Service suppression costs rose from **$578 million** to **$2.70 billion** — about **4.7×** the starting level, with a FY2021 spike to **$3.74 billion**. Over the same window, FS hazardous-fuels acres treated moved from **3.26 million** to **3.89 million** — roughly **+19%**. Divide the two series and the intensity metric jumps from about **$177 per treated acre** in FY2010 to **$693** in FY2023, peaking near **$1,116** in the FY2021 mega-year. The interactive dashboard above pairs the dual track, the dollars-per-acre path, era averages, treatment-type mix, WUI versus non-WUI stacks, and a scatter of each fiscal year so readers can see the divergence without pretending the ratio is an official agency KPI.

## Suppression climbed in steps, not a smooth line

NIFC’s Forest Service column is a fiscal-year cost series in **nominal dollars**. It is not the same as the annual Wildland Fire Management appropriation Congress writes into Interior bills, and it is not the same as acres burned. Cost years and fire seasons overlap imperfectly; a late-season megafire can push suppression into the next fiscal year. Even with that caveat, the path is unambiguous.

FY2010 was a relatively quiet cost year at **$578M**. By FY2012 costs had already more than doubled to **$1.44B**. The mid-2010s mega-fire stretch (roughly FY2015–FY2018) pushed the agency past **$2B** in two consecutive years — **$2.41B** in FY2017 and **$2.62B** in FY2018 — before a brief dip to **$1.15B** in FY2019. Then FY2020–FY2021 reopened the gap: **$1.76B** and the **$3.74B** peak. FY2022 and FY2023 settled at **$2.90B** and **$2.70B** — still roughly **five times** the FY2010 baseline, even after the peak.

Indexed to FY2010 = 100, FY2023 suppression sits near **467**. That is the spending side of the brief’s question.

## Fuels acres never matched the spending multiple

Hazardous-fuels accomplishment acres come from the Forests & Rangelands federal fuels-management tables, rooted in the Forest Service’s FACTS tracking system (with NFPORS lineage for interagency reporting). The FS total used here is the WUI + non-WUI designation sum for each fiscal year.

| Fiscal year | FS suppression ($M) | FS fuels acres | $ / fuels acre | Fuels index (FY2010=100) |
| --- | ---: | ---: | ---: | ---: |
| 2010 | 578 | 3,262,000 | 177 | 100 |
| 2015 | 1,713 | 2,317,000 | 740 | 71 |
| 2018 | 2,615 | 3,192,000 | 819 | 98 |
| 2020 | 1,764 | 2,337,857 | 755 | 72 |
| 2021 | 3,741 | 3,353,607 | 1,116 | 103 |
| 2023 | 2,700 | 3,894,062 | 693 | 119 |

The acreage series did **not** scale with suppression. It dipped through the mid-2010s — FY2015’s **2.32M** acres and FY2020’s **2.34M** trough sit well below the FY2010 start — then recovered into the Wildfire Crisis Strategy years. FY2023’s **3.89M** acres is the panel high, and FY2024 still shows **3.68M** NFS acres (with the important note that FY2024 NFS reporting excludes some state-assisted grant acres that earlier vintages may have counted differently). Even the best recent year is only about **one-fifth** higher than FY2010, not four or five times higher.

## Dollars per treated acre is the uncomfortable bridge metric

Suppression dollars and fuels acres answer different operational questions. Suppression pays for aircraft, crews, contracts, and overtime on active incidents. Fuels appropriations and accomplishment acres measure advance work — prescribed fire, mechanical thinning, and related treatments, including some acres where managed wildfire is counted toward fuels objectives. Dividing one by the other does **not** mean each treated acre “buys” a dollar of avoided suppression. It does mean the agency’s reactive cost ledger has grown far faster than its reported treatment footprint.

That bridge metric rose from **$177/ac** in FY2010 to **$1,116/ac** in FY2021 before easing to **$693/ac** in FY2023 — still about **4×** the starting ratio. Era averages make the same point without pinning everything on a single spike year: pre-spike FY2010–14 averages roughly **$400/ac**, mega-fire FY2015–20 about **$700/ac**, and crisis-ramp FY2021–23 about **$930/ac**.

## What “treated acre” actually counts

Treatment-type breakouts matter because not every acre is the same kind of work. In FY2023, prescribed fire was about **half** of the typed acres, mechanical treatments roughly **one-third**, wildfire-counted acres about **16%**, and “other” methods a thin remainder. Counting wildfire acres toward fuels accomplishments is policy-legitimate in some contexts — fire that reduces fuel under the right conditions — but it also means a high-suppression year can partially inflate the fuels ledger with the same fire season that drained the suppression account.

WUI designation shares stay high. Roughly **two-thirds** of FY2023 FS designation acres sat in the wildland–urban interface. That geography is where political demand for protection is strongest and where treatment is often most expensive per acre. A national acre total that mixes cheap remote burns with costly community-edge thinning can look stable even while the hard acres that matter most for structure risk move slowly.

## Why the ledgers diverge

Several structural forces pull the series apart.

**Fire behavior and WUI exposure.** Larger, hotter, longer seasons raise suppression bills even when the agency keeps treating a few million acres a year. More homes in the interface raise both the political mandate to suppress aggressively and the cost of each extended attack.

**Budget architecture.** For years, rising suppression obligations crowded other Forest Service programs — the familiar “fire borrowing” problem that Congress tried to blunt with the wildfire funding fix / disaster-cap adjustment. Hazardous-fuels line items rose in some years and shifted accounts (from Wildland Fire Management into the National Forest System after FY2018), but appropriation tables are not the same as acreage delivered, and acreage delivered is not the same as risk reduced on the highest-priority landscapes.

**Capacity and windows.** Prescribed fire needs weather windows, smoke permits, crews, and public tolerance. Mechanical treatment needs contractors, markets for biomass or sawtimber, and NEPA throughput. Suppression, by contrast, is demand-driven: once a fire escapes initial attack near values at risk, the checkbook opens.

**Strategy lag.** The Wildfire Crisis Strategy and Infrastructure Law infusions aimed to raise the pace and scale of treatments on priority landscapes. FY2023’s record acres in this panel are consistent with that ramp. They still do not erase a decade in which suppression multiples outran treatment multiples.

## Caveats the dashboard cannot paper over

Treat the dual panel as a **desk join**, not an official NIFC–Forest Service product. Suppression dollars are nominal, so some of the rise is inflation; even inflation-adjusted, the multiple remains large. Fuels acres can double-count or reclassify work across systems as reporting rules evolve (Recovery Act acres in FY2009–10, wildfire-as-treatment counting, FY2024 NFS-only extract notes). Acres treated are not acres of risk eliminated, and one pass of thinning does not permanently remove fuels. DOI fuels programs are excluded here so the Forest Service story stays clean; a combined federal picture would show more acres and more suppression on the DOI side without changing the FS-only divergence.

Finally, FY2024 suppression was not yet published in the NIFC table used for this desk at close, so the dual panel stops at FY2023 for the cost series while fuels acres continue one year further as context.

## What the gap implies

If the political goal is to “treat our way out of suppression,” the FY2010–FY2023 record is a warning, not a proof of failure. Treatment acres can rise — they did in FY2023 — without catching a suppression ledger that responds to climate, housing, and fire behavior on a different timescale. The actionable read is narrower: **watch the ratio and the indexes together**. When suppression indexes sit near 450–650 while fuels indexes hover near 70–120, the agency is still living in a world where reactive costs dominate the fiscal narrative, even as fuels programs claim record years.

The dashboard’s scatter view makes that geometry visible: fiscal years drift up the suppression axis faster than they move right on the acres axis. Closing that gap would require treatment pace, treatment quality on the right acres, and fire seasons that stop writing blank checks — three conditions that rarely arrive together.

**Corrected December 23, 2026:** the averages for FY2015 to 2020 and FY2021 to 2023 were misstated in the text. They are about $700 and $930 an acre.`,
    format: "data-story",
    keyPoints: [
      "FS suppression rose from $578M (FY2010) to $2.7B (FY2023), peaking at $3.74B in FY2021",
      "Hazardous-fuels acres rose only ~19% over the same span (3.26M → 3.89M)",
      "Suppression $ per fuels acre climbed from $177 to $693 (peak $1,116 in FY2021)",
      "FY2023 WUI share ~67%; prescribed fire ~50% of typed treatment acres",
    ],
  },
  {
    id: "ucmr5-systems-over-epa-pfas-mcls-2026",
    slug: "ucmr5-systems-over-epa-pfas-mcls-2026",
    title:
      "Charted: About 8% of US Water Systems Tested Above a 2024 PFAS Limit",
    excerpt:
      "EPA's July 2026 summary puts the national estimate at 7.8%, and 15.5% among large systems. PFAS were detected at 34.9% of systems tested.",
    category: "Global Systems",
    themeId: "pfas-public-water",
    imageUrl:
      "/images/global-systems-ucmr5-systems-over-epa-pfas-mcls-2026-v2-hero.png",
    imageAlt:
      "Bar chart of water systems above a PFAS limit by system size",
    publishedAt: "2026-08-26T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ucmr5-systems-over-epa-pfas-mcls-2026",
    layout: "default",
    content: `In a national round of testing, an estimated **7.8%** of public water systems had at least one sampling location whose average was above a limit set in April 2024 for certain PFAS, a group of long-lasting industrial chemicals. The figure comes from the Environmental Protection Agency's July 2026 summary.

## By size of system

| Size | Systems with full results | Above a limit | Share |
| --- | ---: | ---: | ---: |
| Large (over 10,000 people) | 4,277 | 662 | 15.5% |
| Medium (3,300 to 10,000) | 5,077 | 419 | 8.3% |
| Small (under 3,300) | 775 | 55 | 7.1% |

The sample includes only some of the smallest systems, so the national figure is weighted to reflect how many systems of each size exist.

## Which chemicals

| Chemical | Large | Medium | Small |
| --- | ---: | ---: | ---: |
| PFOS | 12.2% | 6.0% | 5.8% |
| PFOA | 11.0% | 5.4% | 4.4% |
| Hazard Index | 1.1% | 0.6% | 0.5% |
| PFHxS | 0.9% | 0.4% | 0.5% |
| PFNA | 0.1% | 0.1% | 0.0% |
| HFPO-DA (GenX) | 0.1% | 0.1% | 0.0% |

PFOS and PFOA account for most of it. In May 2026 the agency proposed to keep the limits for those two, with an option for systems to take two more years, and to **rescind** the limits for PFHxS, PFNA, GenX and the mixture measured by the Hazard Index.

## Detection is much more common than exceedance

PFAS were detected at 3,595 of 10,312 systems, or 34.9%. Detection means at least one result at or above the laboratory reporting level, which can be far below any limit. The highest shares among states with at least 20 systems tested:

| State | Systems with a detection | Systems tested |
| --- | ---: | ---: |
| New Jersey | 65.7% | 265 |
| Connecticut | 63.5% | 63 |
| South Carolina | 55.2% | 165 |
| Massachusetts | 54.8% | 263 |
| Texas | 53.9% | 1154 |
| Rhode Island | 51.7% | 29 |
| North Carolina | 50.2% | 291 |
| Florida | 47.7% | 409 |

## What this is not

Being above a limit in this testing is not by itself a violation. Compliance is judged on running annual averages in later monitoring.

## Sources

EPA, Fifth Unregulated Contaminant Monitoring Rule [data summary](https://www.epa.gov/system/files/documents/2023-08/ucmr5-data-summary_0.pdf) (July 2026) and [occurrence data](https://www.epa.gov/system/files/other-files/2023-08/ucmr5-occurrence-data.zip); detection shares are our count from the raw results, leaving out lithium.

**Corrected December 23, 2026:** the article now uses EPA's July 2026 figures in place of the January ones, adds the May 2026 proposed rules and ranks all states with enough systems.`,
    keyPoints: [
      "An estimated 7.8% of public water systems had an average above a 2024 PFAS limit",
      "PFAS were detected at 3,595 of 10,312 systems tested, or 34.9%",
      "A result above a limit in this testing is not by itself a violation",
    ],
  },
  {
    id: "diesel-share-of-new-school-bus-deliveries-2026",
    slug: "diesel-share-of-new-school-bus-deliveries-2026",
    title: "Charted: About 64% of New School Buses in 2024-25 Were Diesel",
    excerpt:
      "Manufacturers reported 26,677 diesel school buses in the year to October 2025, against 10,326 gasoline and 2,906 electric.",
    category: "Transport & Logistics",
    themeId: "school-bus-fleet-age",
    imageUrl:
      "/images/transport-logistics-diesel-share-of-new-school-bus-deliveries-2026-v2-hero.png",
    imageAlt:
      "Bar chart of new school buses by fuel type",
    publishedAt: "2026-08-26T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "diesel-share-of-new-school-bus-deliveries-2026",
    layout: "default",
    content: `Manufacturers reported building **26,677 diesel school buses** in the year from November 2024 to October 2025, according to the annual survey by School Transportation News. Diesel was **64.2%** of the buses counted by fuel. Electric buses numbered 2,906.

## Buses by fuel

| Production year | Diesel | Gasoline | Electric | Propane | CNG | Diesel share |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2022-23 | 22,970 | 9,671 | 2,902 | 1,814 | 195 | 61.2% |
| 2023-24 | 22,889 | 10,404 | 2,928 | 1,958 | n/a | 60.0% |
| 2024-25 | 26,677 | 10,326 | 2,906 | 1,617 | 6 | 64.2% |

CNG is compressed natural gas. The 2023 to 2024 row is as first reported and did not include a CNG figure, so its diesel share is slightly higher than it would be with one.

## Why there are two answers for the share

The magazine's headline total for 2024 to 2025 is 40,345 buses, while its counts by fuel add up to 41,532. Set against the headline total, diesel would be 66.1%. We use the sum of the fuel counts so that each year's shares add to 100%.

## Sources

School Transportation News annual manufacturer surveys: [2022 to 2023](https://stnonline.com/blogs/uptrend/), [2023 to 2024](https://stnonline.com/news/electric-school-bus-production-remains-flat-mirrors-overall-data/) and 2024 to 2025 ([totals](https://stnonline.com/blogs/signs-point-in-the-right-direction/), [by fuel](https://stnonline.com/blogs/as-school-bus-production-spikes-so-do-alternative-vehicles/)).

**Corrected December 23, 2026:** an earlier version included a 2021 to 2022 row that had no source and a split of fuels by bus body type that was invented. Both have been removed.`,
    keyPoints: [
      "Manufacturers reported 26,677 diesel school buses built in the year to October 2025",
      "Diesel was 64.2% of the buses counted by fuel",
      "Electric school buses numbered 2,906, against 2,928 a year earlier",
    ],
    format: "data-story",
  },
  {
    id: "vehicle-revenue-hours-versus-passenger-trips-2026",
    slug: "vehicle-revenue-hours-versus-passenger-trips-2026",
    title:
      "Charted: Transit Service Is Nearly Back to 2019, but Riders per Hour Are at 83%",
    excerpt:
      "In 2025 U.S. agencies ran 97.6% of their 2019 service hours and carried 81.3% as many trips.",
    category: "Transport & Logistics",
    themeId: "transit-ridership-ntd",
    imageUrl:
      "/images/transport-logistics-vehicle-revenue-hours-versus-passenger-trips-2026-v2-hero.png",
    imageAlt:
      "Bar chart comparing transit service hours and trips in 2025 with 2019",
    publishedAt: "2026-08-26T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "vehicle-revenue-hours-versus-passenger-trips-2026",
    layout: "default",
    content: `U.S. transit agencies ran **97.6%** as many hours of service in 2025 as in 2019, but carried **81.3%** as many trips. Each hour of service carried **83.3%** as many riders as before the pandemic.

## Year by year, 2019 = 100

| Year | Service hours | Trips | Trips per hour |
| --- | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 100.0 |
| 2020 | 81.5 | 46.5 | 57.1 |
| 2021 | 84.1 | 48.3 | 57.4 |
| 2022 | 86.9 | 62.5 | 71.9 |
| 2023 | 91.3 | 72.0 | 78.8 |
| 2024 | 95.0 | 78.6 | 82.8 |
| 2025 | 97.6 | 81.3 | 83.3 |

## By type of service, 2025

| Type | Service hours | Trips |
| --- | ---: | ---: |
| Bus | 95.6 | 83.5 |
| Heavy rail | 112.2 | 79.5 |
| Light rail and streetcar | 100.3 | 78.4 |
| Commuter rail | 104.1 | 78.0 |
| Demand response | 97.0 | 98.4 |
| Ferry | 108.1 | 85.2 |

Heavy rail ran **more** service than in 2019, at 112.2, while its trips were at 79.5.

## Twelve large agencies, 2025

| Agency | Service hours | Trips |
| --- | ---: | ---: |
| San Francisco (BART) | 98.8 | 48.5 |
| Atlanta (MARTA) | 91.1 | 57.8 |
| Chicago (Metra) | 99.6 | 61.9 |
| Portland (TriMet) | 94.0 | 68.1 |
| Philadelphia (SEPTA) | 85.8 | 70.5 |
| Seattle (King County) | 91.6 | 73.4 |
| Chicago (CTA) | 109.4 | 74.2 |
| Boston (MBTA) | 91.1 | 76.5 |
| Los Angeles Metro | 101.4 | 82.6 |
| New Jersey Transit | 101.9 | 83.8 |
| Washington Metro | 97.1 | 84.6 |
| New York City Transit | 102.8 | 87.1 |

BART, the San Francisco Bay Area's rapid transit system, ran 98.8% of its 2019 hours and carried 48.5% of its 2019 trips.

## What the measures mean

**Vehicle revenue hours** count the time vehicles are in service and able to carry passengers. **Unlinked passenger trips** count each boarding, so a ride with one transfer counts twice. The data cover agencies that report monthly to the National Transit Database and include the database's own adjustments and estimates.

## Sources

Federal Transit Administration, [National Transit Database monthly ridership data](https://data.transportation.gov/resource/8bui-9xvu.json). Totals by year, type and agency are our sums.

**Corrected December 23, 2026:** an earlier version had wrong figures for several types of service and agencies, including heavy and commuter rail, and stopped at 2024.`,
  },
  {
    id: "jail-adp-versus-property-crime-after-2019-2026",
    slug: "jail-adp-versus-property-crime-after-2019-2026",
    title:
      "Charted: Jail Populations Have Recovered More Than Property Crime, 90% vs. 85% of 2019",
    excerpt:
      "New figures for 2024 show the average jail population about 10% below its pre-pandemic level and the property crime rate about 15% below.",
    category: "Politics",
    themeId: "incarceration-crime-gap",
    imageUrl:
      "/images/politics-jail-adp-versus-property-crime-after-2019-2026-v2-hero.png",
    imageAlt:
      "Bar chart of jail population and property crime relative to 2019",
    publishedAt: "2026-08-26T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "jail-adp-versus-property-crime-after-2019-2026",
    layout: "default",
    content: `In 2024 the average number of people held in U.S. local jails was **90%** of its 2019 level. The rate of reported property crime was **85%** of its 2019 level. Compared with before the pandemic, jail populations had recovered **more** than property crime.

## Both series, 2019 = 100

| Year | Jail average daily population | Property crime rate |
| --- | ---: | ---: |
| 2015 | 97.0 | 118.6 |
| 2016 | 98.6 | 117.4 |
| 2017 | 100.5 | 112.4 |
| 2018 | 99.5 | 105.0 |
| 2019 | 100.0 | 100.0 |
| 2020 | 88.7 | 92.7 |
| 2022 | 87.9 | 94.7 |
| 2023 | 89.6 | 93.2 |
| 2024 | 90.0 | 84.6 |

A year earlier the order was the other way round: property crime was at 93.2 and jails at 89.6. We leave out 2021, when too few police agencies reported for a reliable national estimate.

## People in jail

Local jails held an average of **667,700** people a day in the year to June 2024, against 741,900 in 2019. There were 7.9 million admissions in 2024.

## Property crime by type

| Offense, per 100,000 residents | 2019 | 2024 | 2025 |
| --- | ---: | ---: | ---: |
| Burglary | 331.1 | 231.0 | 193.6 |
| Larceny-theft | 1,535.0 | 1,274.1 | 1,144.1 |
| Motor vehicle theft | 216.0 | 256.0 | 197.0 |

The property crime rate fell further in 2025, to 1,534.8. Jail figures for 2025 are not yet published.

## What the comparison cannot show

Jails hold people for many reasons, not only property offenses, and reported crime is not all crime. The two lines moving apart or together does not show that one causes the other.

## Sources

Bureau of Justice Statistics, [Jail Inmates in 2024, statistical tables](https://bjs.ojp.gov/document/ji24st.pdf). Federal Bureau of Investigation, [Summary of Reported Crimes in the Nation, 2025](https://cde.ucr.cjis.gov/LATEST/resources/reports/UCR_Summary_of_Reported_Crimes_in_the_Nation_2025.pdf).

**Corrected December 23, 2026:** an earlier version used wrong property crime rates, stopped at 2023 and showed a geographic chart with no source. The 2024 figures reverse its headline.`,
  },
  {
    id: "issuer-count-in-municipal-distress-versus-go-ratings-2026",
    slug: "issuer-count-in-municipal-distress-versus-go-ratings-2026",
    title: "Withdrawn: Municipal issuers in distress versus rating downgrades",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Capital Markets",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The issuer counts and the breakdowns behind them were assembled by hand, and we found no published source that counts them.",
    },
  },
  {
    id: "aging-out-counts-versus-young-adult-housing-instability-2026",
    slug: "aging-out-counts-versus-young-adult-housing-instability-2026",
    title:
      "Charted: About 15,000 Young People Aged Out of Foster Care in 2025",
    excerpt:
      "In a federal follow-up survey of young people who were in care at 17, 26% of 21-year-olds said they had been homeless in the past two years.",
    category: "Politics",
    themeId: "foster-care-exits-afcars",
    imageUrl:
      "/images/politics-aging-out-counts-versus-young-adult-housing-instability-2026-v2-hero.png",
    imageAlt:
      "Bar chart of homelessness among foster youth at ages 17, 19 and 21",
    publishedAt: "2026-08-26T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "aging-out-counts-versus-young-adult-housing-instability-2026",
    layout: "default",
    content: `In federal fiscal year 2025, **15,030** young people left U.S. foster care by **emancipation**, meaning they aged out without being reunified, adopted or placed with a guardian. That was about **9%** of the 169,927 children who left care.

The year before, the count was 15,379.

## Fewer children are leaving care overall

| Fiscal year | Children who exited foster care |
| --- | ---: |
| FY2020 | 223,918 |
| FY2021 | 214,542 |
| FY2022 | 201,372 |
| FY2023 | 186,870 |
| FY2024 | 179,246 |
| FY2025 | 169,927 |

These totals are from the fiscal year 2025 report, which revised earlier years. Washington first reported under the current rules in 2025, so earlier totals leave it out. Figures are preliminary.

## What happens by age 21

A federal survey follows one group of young people who were in foster care at 17. These results are for the group surveyed in fiscal years 2017, 2019 and 2021.

| Age | Homeless | Employed, full or part time | High school diploma or GED |
| --- | ---: | ---: | ---: |
| 17 | 21% (ever) | 18% | 5% |
| 19 | 21% (past 2 years) | 45% | 58% |
| 21 | 26% (past 2 years) | 55% | 71% |

The survey reached 64% of eligible 21-year-olds, and the results are weighted to adjust for who did not answer. It includes young people who left care in different ways, not only those who aged out.

## Sources

U.S. Children's Bureau, AFCARS reports for [fiscal year 2024](https://acf.gov/sites/default/files/documents/cb/2024-afcars-dashboard-printable.pdf) and [fiscal year 2025](https://acf.gov/sites/default/files/documents/cb/2025-afcars-dashboard-printable.pdf), and [National Youth in Transition Database Data Brief 8](https://acf.gov/sites/default/files/documents/cb/national-youth-transition-database-data-brief-8.pdf).

**Updated and corrected December 23, 2026:** the post now includes fiscal year 2025. An earlier version had some exit totals wrong and said aging out had fallen 25% since 2019, a comparison we have not been able to check.`,
  },
  {
    id: "average-school-bus-age-versus-epa-clean-school-bus-awards-2026",
    slug: "average-school-bus-age-versus-epa-clean-school-bus-awards-2026",
    title:
      "Charted: Federal Money Has Been Awarded to Replace About 2% of US School Buses",
    excerpt:
      "The Clean School Bus program had awarded more than 8,500 buses by the end of fiscal 2024. The average bus in a 2026 industry survey was 8.5 years old.",
    category: "Transport & Logistics",
    themeId: "school-bus-fleet-age",
    imageUrl:
      "/images/transport-logistics-average-school-bus-age-versus-epa-clean-school-bus-awards-2026-v2-hero.png",
    imageAlt:
      "Bar chart of average school bus age by survey year",
    publishedAt: "2026-08-26T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization:
      "average-school-bus-age-versus-epa-clean-school-bus-awards-2026",
    layout: "default",
    content: `The average yellow school bus in a trade magazine's 2026 survey was **8.5 years old**, up slightly from 8.3 in 2025. Meanwhile, the federal Clean School Bus program had awarded funding for more than **8,500 replacement buses** by the end of fiscal 2024.

## Age has moved within a narrow range

| Year of survey | Average age (years) |
| --- | ---: |
| 2021 | 9.2 |
| 2022 | 9.3 |
| 2023 | 8.8 |
| 2024 | 9.3 |
| 2025 | 8.3 |
| 2026 | 8.5 |

These come from School Bus Fleet's maintenance survey, which reflects the operators who answered. It is not a census of the national fleet, so changes of a few tenths of a year may not be meaningful.

## The program is small next to the fleet

The Environmental Protection Agency reports almost $3 billion awarded to more than 1,200 school districts. The more than 8,500 buses are about 1.8% of the 483,041 yellow buses that School Bus Fleet counted for 2024-25. Awarded buses are not all delivered.

## States with the most awards

| State | Awarded buses, at least | Fleet | Share of fleet, at least |
| --- | ---: | ---: | ---: |
| Arizona | 1,000 | 6,903 | 14.5% |
| North Carolina | 1,000 | 10,713 | 9.3% |
| Illinois | 1,000 | 26,403 | 3.8% |
| California | 1,000 | 28,594 | 3.5% |
| New York | 1,700 | 50,000 | 3.4% |
| Texas | 1,000 | 45,745 | 2.2% |

The agency gives these as "more than 1,000" and, for New York, "more than 1,700," so the shares are floors. Fleet counts are compiled by the magazine from state reports and are not all measured the same way.

## Sources

[EPA, Clean School Bus Program Fourth Report to Congress](https://www.epa.gov/system/files/documents/2026-04/420r25004.pdf); School Bus Fleet, [2026 maintenance survey](https://www.schoolbusfleet.com/articles/school-bus-maintenance-in-2026-costs-tech-workforce-gaps) and [K-12 transportation statistics](https://www.schoolbusfleet.com/news/k-12-student-transportation-statistics-2024-25).

**Rewritten December 23, 2026:** an earlier version reported that average bus age had fallen to 8.3 years when the 2026 survey showed a rise to 8.5, and showed state figures that were wrong or invented. It has been replaced.`,
  },
  {
    id: "nurse-aide-turnover-versus-five-star-staffing-ratings-2026",
    slug: "nurse-aide-turnover-versus-five-star-staffing-ratings-2026",
    title: "Withdrawn: Nurse aide turnover and staffing star ratings",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T16:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's state staffing ratings did not match CMS data. It gave Montana an average of 2.35 stars, while CMS reports about 3.5. Its headline correlation between turnover and ratings was not supported.",
    },
  },
  {
    id: "deceased-donor-kidney-discard-versus-offer-filters-2026",
    slug: "deceased-donor-kidney-discard-versus-offer-filters-2026",
    title: "Withdrawn: Unused donor kidneys and offer filters",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "A chart of why donor kidneys went unused, attributed to a published study, showed the recipient list being exhausted as the smallest reason. The study says failing to find a recipient was the predominant one. Other chart values were estimates that did not match national registry figures.",
    },
  },
  {
    id: "state-prison-population-versus-violent-crime-rates-2026",
    slug: "state-prison-population-versus-violent-crime-rates-2026",
    title:
      "State Prison Rates Fell 29% After 2010 — Violent Crime Did Not Follow",
    excerpt:
      "BJS imprisonment rates dropped from 500 to 355 per 100,000 while FBI violent crime eased only about 6%. Nineteen states cut prison custody as reported violence rose; nineteen cut both. The custody-to-violence map fractured after 2010.",
    category: "Politics",
    themeId: "incarceration-crime-gap",
    imageUrl:
      "/images/politics-state-prison-population-versus-violent-crime-rates-2026-hero.png",
    imageAlt:
      "Dark navy editorial chart with diverging teal prison-rate and amber violent-crime trend lines over faint US state silhouettes",
    publishedAt: "2026-08-26T09:00:00Z",
    featured: true,
    visualization: "state-prison-population-versus-violent-crime-rates-2026",
    layout: "default",
    content: `At year-end **2010**, the Bureau of Justice Statistics counted **500** sentenced prisoners per 100,000 U.S. residents — roughly one in 200 people under a sentence of more than one year. By year-end **2022**, that national imprisonment rate had fallen to **355** per 100,000: a **29%** decline on the BJS National Prisoner Statistics (NPS) series. FBI estimated violent-crime rates — murder, rape, robbery, and aggravated assault — moved far less. The national violent rate was about **404.5** per 100,000 in 2010 and **380.7** in 2022, a decline of roughly **6%** after a mid-decade trough, a 2020 spike, and a partial retreat.

That gap between custody and reported violence is the core puzzle. If prison stocks and violent offending moved in lockstep, a near-30% custody cut would imply a large violent-crime drop. It did not. The interactive dashboard above joins BJS state imprisonment rates to FBI state violent rates for **2010** and **2022**, classifies each state into a path bucket (±5% as "flat"), and tracks the national dual series year by year.

## The national dual path after 2010

Imprisonment rates began easing before the pandemic. BJS shows the combined state-and-federal sentenced rate sliding from **500** in 2010 to the low **400s** by 2019, then plunging in **2020** as admissions collapsed and emergency releases accelerated. The 2022 rate (**355**) sits only slightly above the 2021 trough (**350**), still far below the 2010 peak decade.

Violent crime did not mirror that glide path. FBI estimated rates fell into the mid-**360s** around 2014, drifted back toward the high **380s–390s** by 2017–2019, jumped in **2020** (**398.5**), then eased to **380.7** in 2022. In other words: custody trended down for a decade; violence oscillated inside a narrower band and finished the window only modestly below its 2010 level.

The dashboard's **national dual path** panel puts both series on one chart with separate axes so the shapes — not the absolute scales — can be compared. The visual punchline is timing, not a claim that one series "caused" the other.

## Nineteen states cut prison as violence rose

Using a ±5% flat band on 2010→2022 percentage changes, **19** states land in the **prison down / crime up** bucket. Their imprisonment rates fell at least 5% while violent rates rose at least 5%. That set includes large systems such as **California** (prison −43%, violent +14%), **New York** (prison −45%, violent +9%), **Colorado** (prison −35%, violent +52%), **Washington** (prison −35%, violent +20%), and **Oregon** (prison −18%, violent +36%).

These are **descriptive** paths, not verdicts on reform statutes. California's Realignment and Proposition 47, New York's bail and discovery debates, and Western property-crime politics all sit in the background of the custody numbers — but the panel only measures year-end sentenced rates and UCR/NIBRS violent rates. A state can cut prison stocks through admissions policy, sentence length, parole, or demographic change; the NPS rate does not diagnose which lever moved.

Still, the bucket count matters for national narrative. Nearly two-fifths of states reduced custody intensity while reported violence climbed. That is the opposite of a simple "crime follows incarceration" storyline for the post-2010 decade.

## Nineteen other states cut both

Another **19** states sit in **both down**: imprisonment and violent rates each fell at least 5%. **Florida** (prison −32%, violent −52%), **Maryland** (prison −35%, violent −27%), **Connecticut** (prison −55%, violent −47%), **New Jersey** (prison −52%, violent −34%), and **Delaware** (prison −39%, violent −38%) illustrate aligned declines — with the caveat that Florida, Illinois, Maryland, and Pennsylvania face **NIBRS coverage** issues in 2021–2022, so their late-window violent rates are flagged estimated in the data module.

Aligned declines do not prove that lower custody "worked." They do show that prison reduction and violence reduction **coexisted** in a large minority of states. The national average therefore mixes two very different state experiences: simultaneous cuts versus custody cuts paired with violence increases.

## Custody intensity: prison rate divided by violent rate

A useful desk index is the **custody-to-violence ratio**: imprisonment rate divided by violent-crime rate. In 2010, **Louisiana** ran near **1.6** prisoners per reported violent offense (rate-on-rate), while **Massachusetts** sat near **0.4**. By 2022, most states' ratios compressed because prison rates fell faster than violence. High-ratio states in 2022 still cluster in the Deep South and Plains — **Mississippi**, **Louisiana**, **Oklahoma**, **Arkansas** — even after large absolute prison declines from extremely high 2010 baselines.

The ratio is **not** an elasticity and **not** a clearance or conviction rate. It simply asks: for a given reported violence level, how much sentenced custody does the state hold? States that cut prison sharply while violence rose show the steepest ratio declines; that is mechanical, but it clarifies why "tough on crime" rhetoric and "soft on crime" rhetoric can both find a state that looks confirming.

## Regional means hide the fracture

Census-region averages of state percentage changes show **Northeast** and **West** prison rates falling hard (often −30% to −40% means) while violent changes are mixed-to-positive in the West and milder in the Northeast. The **South** still houses the highest absolute imprisonment rates in 2022 — Mississippi at **661**, Louisiana **596**, Arkansas **574**, Oklahoma **563** per 100,000 — yet several Southern states still posted double-digit prison declines from 2010 peaks above 600–800.

Mean regional deltas understate within-region splits. The Midwest, for example, contains both Illinois-style both-down paths and Minnesota-style prison-down / crime-up paths. Region filters on the dashboard exist precisely because a single U.S. storyline is the wrong unit of analysis.

## What the 2010–2022 window cannot settle

Several caveats belong in the foreground.

**First**, imprisonment rates count people sentenced to more than one year under jurisdiction, not jails, not community supervision, and not the full "correctional control" stock. Jail churn and probation can move opposite the prison series.

**Second**, FBI violent rates are reported offenses, not victimizations (NCVS) and not arrests. Reporting propensity, definition changes (especially rape), and the **SRS to NIBRS** transition distort 2021–2022 comparisons for incomplete states.

**Third**, crime and custody are **lagged** systems. Today's prison stock reflects admissions and time served from prior years; today's violence reflects street conditions, policing, demographics, and economics. A 2010→2022 stock comparison is a long difference, not a same-year correlation.

**Fourth**, this desk does not estimate causal effects of specific reforms. Path buckets are arithmetic labels on published rates.

## Selected state paths (2010 to 2022)

| State | Prison /100k 2010 | Prison /100k 2022 | Prison %Δ | Violent /100k 2010 | Violent /100k 2022 | Violent %Δ | Path |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| California | 439 | 250 | −43.1% | 439.6 | 499.5 | +13.6% | Prison down / crime up |
| New York | 288 | 159 | −44.8% | 394.4 | 429.3 | +8.8% | Prison down / crime up |
| Colorado | 445 | 288 | −35.3% | 323.7 | 492.5 | +52.1% | Prison down / crime up |
| Florida | 556 | 377 | −32.2% | 541.3 | 258.9 | −52.2% | Both down (est.) |
| Connecticut | 376 | 170 | −54.8% | 282.0 | 150.0 | −46.8% | Both down |
| Louisiana | 867 | 596 | −31.3% | 555.3 | 628.6 | +13.2% | Prison down / crime up |
| Mississippi | 686 | 661 | −3.6% | 269.3 | 245.0 | −9.0% | Crime down / prison flat |
| Texas | 648 | 452 | −30.2% | 448.4 | 431.9 | −3.7% | Prison down / crime flat |
| New Jersey | 286 | 137 | −52.1% | 307.5 | 202.9 | −34.0% | Both down |
| Washington | 269 | 174 | −35.3% | 313.5 | 375.6 | +19.8% | Prison down / crime up |

Florida's 2022 violent rate carries an estimated flag under incomplete NIBRS coverage.

## How to read the dashboard

Use **path buckets** for the national split (19 / 19 and smaller residual classes). Use **delta scatter** to see the cloud of states in percentage-change space — the upper-left quadrant is the prison-down / crime-up set. **Region means** summarize Census regions; **custody intensity** ranks prison-to-violent ratios; **decouple leaders** lists the sharpest violence increases among prison-cutting states. Region and path filters apply across scatter and ratio panels.

## Bottom line for policy desks

After 2010, the United States ran a large **imprisonment drawdown** that the violent-crime series did not match one-for-one. Nationally, custody fell about five times as much as violence in percentage terms. Across states, the map split: roughly equal blocs of **aligned declines** and **custody cuts with rising violence**, plus a thin set of flat or rising-prison paths. Any claim that "prison and crime moved together" after 2010 fails the state panel. Any claim that "cutting prison always raises violence" fails it too. The data support a narrower statement: **year-end custody and reported violence decoupled in a large share of states**, and the national averages hide that fracture.

Sources: BJS *Prisoners in 2010* and *Prisoners in 2022 – Statistical Tables* (NPS); FBI UCR / Crime Data Explorer estimated violent crime; Census resident population denominators as used by BJS and FBI.
`,
    keyPoints: [
      "National imprisonment rate fell 29% from 500 to 355 per 100,000 (2010–2022)",
      "National violent crime rate fell only about 6% over the same window",
      "19 states cut prison rates while violent rates rose (prison down / crime up)",
      "19 other states cut both rates — aligned declines, not a single national story",
    ],
  },
  {
    id: "afcars-exit-reasons-versus-median-time-in-care-2026",
    slug: "afcars-exit-reasons-versus-median-time-in-care-2026",
    title:
      "Charted: Nearly Half of Children Leaving Foster Care Go Back to Their Parents",
    excerpt:
      "In fiscal 2025, 46% of exits were reunifications, 26% adoptions and 9% young people aging out.",
    category: "Politics",
    themeId: "foster-care-exits-afcars",
    imageUrl:
      "/images/politics-afcars-exit-reasons-versus-median-time-in-care-2026-v2-hero.png",
    imageAlt:
      "Bar chart of how children left U.S. foster care",
    publishedAt: "2026-08-26T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "afcars-exit-reasons-versus-median-time-in-care-2026",
    layout: "default",
    content: `In fiscal 2025, **46%** of the 169,927 children who left U.S. foster care went back to a parent or primary caretaker. Another 26% were adopted, and 9% aged out without joining a permanent family. Fiscal years end on September 30.

## How children left

| Fiscal year | Children leaving | Back to parents | Adoption | Guardianship | Aged out | To a relative |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2019 | 248,669 | 47% | 26% | 11% | 8% | 6% |
| 2021 | 214,971 | 47% | 25% | 12% | 9% | 6% |
| 2022 | 201,372 | 46% | 27% | 11% | 9% | 6% |
| 2024 | 176,730 | 45% | 27% | 11% | 9% | 6% |
| 2025 | 169,927 | 46% | 26% | 10% | 9% | 6% |

The shares leave out smaller reasons and missing records, so they do not add to 100%.

## Time in care

The Children's Bureau reported that the median child leaving care had spent **15.5 months** there in 2019, and **17.5 months** in 2021 and 2022. Its 2024 and 2025 summaries do not print a median. In 2025, **36%** of children leaving had been in care for two years or more.

## Read across years with care

States began reporting under new federal rules in 2023, and the Children's Bureau says earlier counts should be treated as a separate series. Washington first reported under them in 2025 and Wyoming in 2024. The 2025 figures are preliminary. We left out 2020 and 2023 because we did not check their detailed tables.

## Sources

U.S. Children's Bureau, AFCARS reports for [2019](https://acf.gov/sites/default/files/documents/cb/afcarsreport27.pdf), [2021](https://acf.gov/cb/report/afcars-report-29) and [2022](https://acf.gov/sites/default/files/documents/cb/afcars-report-30.pdf), and the dashboard printouts for [2024](https://acf.gov/sites/default/files/documents/cb/2024-afcars-dashboard-printable.pdf) and [2025](https://acf.gov/sites/default/files/documents/cb/2025-afcars-dashboard-printable.pdf).

**Corrected December 23, 2026:** an earlier version ended at 2023, plotted an estimated median as if it were published and led with reunification falling to 44%. Newer official figures show 45% in 2024 and 46% in 2025.`,
  },
  {
    id: "emma-defaulted-municipal-par-by-sector-2026",
    slug: "emma-defaulted-municipal-par-by-sector-2026",
    title: "Withdrawn: Defaulted municipal bonds by sector",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Capital Markets",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T14:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article said Puerto Rico had left the stock of defaulted municipal debt and put the total at $4.85 billion. Moody's lists about $8.96 billion of defaulted Puerto Rico Electric Power Authority bonds, and the Congressional Research Service reports the restructuring was still unresolved in 2026. The total and sector shares were wrong.",
    },
  },
  {
    id: "cms-pbj-hours-per-resident-day-versus-the-federal-floor-2026",
    slug: "cms-pbj-hours-per-resident-day-versus-the-federal-floor-2026",
    title: "Withdrawn: Nursing home staffing hours and the federal floor",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T10:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's state shares of nursing homes below the federal staffing floor did not match the underlying facility data. It showed 21% for Delaware, where the data has none below, and 55% for Texas, where the figure is about 72%.",
    },
  },
  {
    id: "stranded-spent-fuel-at-shutdown-reactor-sites-2026",
    slug: "stranded-spent-fuel-at-shutdown-reactor-sites-2026",
    title:
      "Stranded Spent Fuel: 20 Shutdown US Sites Still Host 12,310 MTU with No Repository Path",
    excerpt:
      "PNNL’s end-2022 inventory puts about 12,310 metric tons of uranium at 20 all-shutdown reactor campuses. Eighteen of those sites are dry-storage-only; six EIA-flagged ISFSI-only LWR licenses still hold roughly 1,729 MTU of the oldest stranded fuel while Yucca Mountain and consolidated interim storage remain closed paths.",
    category: "Energy",
    themeId: "spent-nuclear-fuel-storage",
    imageUrl:
      "/images/energy-stranded-spent-fuel-at-shutdown-reactor-sites-2026-hero.png",
    imageAlt:
      "Dark navy cinematic view of dry-cask spent fuel storage pads at a decommissioned reactor site under dusk light",
    publishedAt: "2026-08-26T10:00:00Z",
    featured: true,
    visualization: "stranded-spent-fuel-at-shutdown-reactor-sites-2026",
    layout: "default",
    content: `When a US power reactor permanently shuts down, the electricity stops. The used fuel usually does not leave. Until the federal government opens a geologic repository — or an accepted consolidated interim storage facility that can actually take commercial canisters — that inventory stays on the former generating campus, increasingly in dry casks on an Independent Spent Fuel Storage Installation (ISFSI).

Pacific Northwest National Laboratory’s 2024 inventory report (PNNL-33938 Rev. 1.1), built from DOE’s GC-859 survey through **31 December 2022**, labels these campuses **Group A**: every reactor on the site is permanently shutdown, and spent nuclear fuel (SNF) remains on site. That census counts **25 reactors on 20 sites** holding about **12,310 metric tons of uranium (MTU)** in **39,221 assemblies**. Roughly **13.5%** of the commercial light-water inventory still sitting at nuclear power reactor sites is already stranded at places that no longer make power.

The interactive dashboard above ranks those sites by remaining MTU, maps Census regions, splits license status (classic ISFSI-only versus active decommissioning with an onsite pad), plots years-since-shutdown against mass, and walks the cumulative cohort path as early retirements stack onto the 1990s wave.

## What “stranded” means in this cut

**Stranded** here is an institutional label, not a physics claim. The fuel is cooled, packaged, and regulated. What is missing is an **offsite acceptance path**. The Nuclear Waste Policy Act still points toward a geologic repository; Yucca Mountain’s license process remains unfinished; private consolidated interim storage proposals have faced litigation and have not opened a commercial receiving lane. GAO’s spent-fuel oversight work keeps returning to the same structural fact: utilities (and their ratepayers / DOE judgments) finance onsite storage because the federal disposal system has not taken title and shipped the waste.

We therefore count **Group A sites with remaining SNF** — not every historical reactor that ever closed. Prototype and special cases (Fort St. Vrain’s HTGR fuel under a different custody story; TMI-2 debris) sit outside the LWR Group A MTU totals PNNL publishes. The dashboard’s site ladder is the commercial LWR stranded set as of the inventory date.

## Twenty campuses, two storage postures

PNNL splits Group A by how the fuel is stored at year-end 2022:

| Subgroup | Meaning | Sites (approx.) | Remaining MTU |
| --- | --- | ---: | ---: |
| A1 | Dry storage only | 18 | ~9,683 |
| A2 | Wet pool + dry still present | 2 | ~2,627 (of which ~1,004 still in pools) |
| Group A total | All units shutdown | 20 | ~12,310 |

**A1** is the dominant story. Decommissioning programs move assemblies from spent-fuel pools into dry casks so the pool island can be dismantled. Once that transfer finishes, the site can look like an empty industrial parcel with a fenced pad of vertical or horizontal casks — sometimes under a slimmed **ISFSI-only** materials license after the Part 50 plant license is terminated.

**A2** at the inventory date was a short list: **Indian Point** (New York) and **Palisades** (Michigan) still showed mixed wet-and-dry inventories while decommissioning (and, later, restart talk at Palisades) played out. Those campuses are still “shutdown-site stranded” in the Group A sense for end-2022 even if their next chapter differs from a Maine Yankee–style pad.

## ISFSI-only licenses: the oldest stranded pads

The Energy Information Administration’s shutdown reactor table flags a stricter status: **ISFSI Only** — the generating plant is gone as a licensed reactor; what remains is a storage license. For commercial LWR campuses in that bucket (excluding Fort St. Vrain’s HTGR), the end-2022 inventory still shows fuel at **Big Rock Point**, **Haddam Neck**, **Maine Yankee**, **Rancho Seco**, **Trojan**, and **Yankee Rowe**. Those **six** pads hold about **1,729 MTU** — a minority of Group A mass, but the clearest illustration of the policy failure: communities finished decommissioning decades ago and still host the canisters.

Maine Yankee alone accounts for roughly **542 MTU** in **60** SNF casks. Trojan holds about **359 MTU**; Haddam Neck about **414 MTU**. These are not temporary construction laydown yards. Humboldt Bay’s **1976** shutdown and La Crosse’s **1987** exit show how long “temporary” onsite storage can run even when the license label differs.

## Post-2000 early retirements thickened the pile

Pre-2000 A1 inventory is about **2,815 MTU**. Post-2000 A1 dry inventory is larger — about **6,868 MTU** — because the 2010s wave of economic and steam-generator–era retirements moved big BWR and PWR cores into dry storage quickly: Crystal River, Kewaunee, San Onofre, Vermont Yankee, Fort Calhoun, Oyster Creek, Pilgrim, Three Mile Island Unit 1, Duane Arnold, and peers.

**San Onofre** is the mass outlier among West Coast shutdowns at roughly **1,609 MTU** and **123** SNF casks. **Zion**’s twin units leave about **1,019 MTU** on the Illinois lakeshore. Northeast campuses such as Oyster Creek (~**802 MTU**), Pilgrim (~**735 MTU**), and Vermont Yankee (~**706 MTU**) show how coastal and riverine communities inherit pad security, emergency planning, and local tax-base fights long after megawatts disappear from the grid.

The cohort chart in the dashboard makes the compounding visible: each early retirement adds a step to cumulative stranded MTU. The slope steepens after 2013 even though classic ISFSI-only licenses were mostly locked in during the 1990s.

## Geography is uneven — and politically sticky

Census-region totals (from the site table) concentrate stranded mass in the **Northeast** and **West**, with a substantial **Midwest** share and a thinner **South** footprint dominated by Crystal River. That pattern matters for consent-based siting debates: the communities already hosting shutdown-site ISFSIs are not randomly distributed, and they have spent years arguing that “temporary” storage without a federal offtake is a de facto national policy.

NRC’s decommissioning site finder tracks the active DECON and SAFSTOR dockets — San Onofre, Pilgrim, Indian Point, and others — alongside the quieter ISFSI-only pads. From a fuel-management perspective the distinction is thinner than the license paperwork suggests: both sets need secure dry storage, aging-management programs, and a destination that does not yet exist.

## Caveats and what this cut is not

- **Inventory date.** Figures are **end-2022** GC-859 / PNNL. Transfers after that date, further pool de-inventory, or restart pathways (notably Palisades discussions) can move a site between A1 and A2 or even out of Group A if operations resume.
- **MTU vs. canisters vs. risk.** Heavier MTU sites are not automatically “riskier.” Cask design, seismic setting, coastal exposure, and security posture differ. We chart mass and years stranded because they answer the stranded-count question; they are not a hazard ranking.
- **ISFSI-only vs. DECON-with-ISFSI.** EIA’s ISFSI Only flag is a license-status lens. Many A1 sites still carry broader decommissioning licenses while looking operationally like pads. We show both so readers can toggle the strict versus inclusive stranded set.
- **No repository ≠ unsafe storage.** Dry cask storage is an NRC-licensed activity with decades of operating experience. The policy failure is **disposal and title transfer**, not an implication that pads are failing today.
- **Excluded inventories.** DOE-managed research fuel, Morris away-from-reactor storage, reprocessed West Valley material, Fort St. Vrain HTGR, and TMI-2 debris are outside this LWR Group A campus total.

## Why the count keeps rising until something opens

Every additional permanent shutdown without an offtake path adds a Group A site or thickens an existing pad. Operating fleets still hold the majority of US commercial SNF in pools and at-reactor ISFSIs, but the **shutdown-site share** is the politically sharp edge: neighbors see the plant disappear while the fuel remains, often under a thinner local tax base and a promise of temporary storage that has already lasted a generation.

Until a geologic repository or an actually receiving consolidated interim storage facility opens, the honest headline stays simple. **Twenty** all-shutdown campuses still host on the order of **12,310 MTU**. **Eighteen** of them are already dry-only. **Six** classic ISFSI-only LWR licenses still babysit roughly **1,729 MTU** of the oldest stranded commercial fuel — with nowhere federal to send it.

## Sources and method

Site masses, cask counts, and Group A / A1 / A2 labels come from PNNL-33938 Rev. 1.1 Tables 2.1, 2.5, 2.7, and 2.8. ISFSI Only license labels follow EIA’s U.S. Nuclear Reactor Shutdown List. Decommissioning context is cross-checked against the NRC power-reactor decommissioning finder. Repository-path framing draws on GAO’s commercial spent-fuel management findings. Multi-unit campuses are collapsed to one site row (Indian Point, San Onofre, Zion). Years stranded measure last-unit shutdown through the end-2022 inventory date.`,
  },
  {
    id: "kidney-wait-time-versus-dsa-transplant-rates-2026",
    slug: "kidney-wait-time-versus-dsa-transplant-rates-2026",
    title:
      "Charted: Kidney Waits Fell After the 2021 Rule, but Transplant Centers Still Differ Widely",
    excerpt:
      "Waiting time for recipients went from 61 to 58 months after kidney offers moved to 250-mile circles. Most remaining geographic variation is between centers in the same area.",
    category: "Health Economics",
    themeId: "organ-waitlist-unos",
    imageUrl:
      "/images/health-economics-kidney-wait-time-versus-dsa-transplant-rates-2026-v2-hero.png",
    imageAlt:
      "Bar chart of kidney waiting time before and after the 2021 allocation change",
    publishedAt: "2026-08-26T08:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "kidney-wait-time-versus-dsa-transplant-rates-2026",
    layout: "default",
    content: `In March 2021 the United States changed how deceased-donor kidneys are offered, replacing fixed donation service areas with circles of 250 nautical miles around the donor hospital. Waiting time for transplant recipients then fell from **61 to 58 months** nationally, and from **74 to 69 months** at centers that had long waits.

Those figures come from a [2024 study of national registry data](https://doi.org/10.1016/j.transproceed.2024.08.010) comparing August 2018 to July 2019 with May 2021 to April 2022.

## Areas became more alike, centers much less so

A second group of researchers measured how much transplant rates vary using the median incidence rate ratio. A value of 1.00 means no variation. Higher values mean a larger typical difference between similar patients.

| Variation | Before | After |
| --- | ---: | ---: |
| Between donation areas | 1.35 | 1.17 |
| Between centers in one area | 1.89 | 1.82 |

The variation between donation areas fell sharply. The variation between transplant centers within the same area stayed far larger. Under the new system, it made up 93.4% of the geographic variation, up from 81.7%. The [authors](https://doi.org/10.1111/ctr.70543) linked center rates closely to how often centers accept the kidneys they are offered.

## The national picture in 2024

The [Scientific Registry of Transplant Recipients annual report](https://srtr.hrsa.gov/adr/2024/Kidney/) counted a record 27,660 kidney transplants. There were 143,982 adult candidates listed, and 10.7% of them had been waiting five years or longer. Deaths on the waiting list ran at 4.7 per 100 patient-years, ranging from 2.5 to 7.0 across donation areas. 29.3% of deceased-donor kidneys recovered for transplant were not transplanted.

## Limits

Waiting time among people who received a transplant leaves out those still waiting or who died. The two studies use different methods and periods, and a before-and-after comparison cannot separate the rule change from everything else that changed in those years, including the pandemic.

## Sources

Punjala and colleagues, Transplantation Proceedings, 2024; Liyanage and colleagues, Clinical Transplantation, 2026; SRTR 2024 Annual Data Report.

**Rewritten December 23, 2026:** an earlier version charted donation-area and year-by-year figures that no source had published, and linked to the wrong study. Those have been removed.`,
  },
  {
    id: "dormancy-periods-versus-escheat-inflows-2026",
    slug: "dormancy-periods-versus-escheat-inflows-2026",
    title: "Withdrawn: Dormancy periods and unclaimed property inflows",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Finance",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T08:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article reported that Ohio shortened its dormancy period for bank accounts to three years in 2019. Ohio law sets five years. Remittance and return figures it attributed to state programs also did not match published state figures.",
    },
  },
  {
    id: "hearing-level-allowance-rates-versus-initial-denials-2026",
    slug: "hearing-level-allowance-rates-versus-initial-denials-2026",
    title: "Withdrawn: hearing-level disability allowance rates",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Politics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T08:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "We could not check the main figures against their source tables, and a second chart repeated one set of values under another label.",
    },
  },
  {
    id: "us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026",
    slug: "us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026",
    title:
      "US Spent Fuel: Dry Casks Hold 48,926 MTiHM vs 42,037 Still in Wet Pools",
    excerpt:
      "As of 31 December 2022, commercial light-water spent fuel tipped further into dry ISFSI storage — 53.8% of mass in casks versus 46.2% still cooling in pools — after the first dry-over-pool crossover in 2021.",
    category: "Energy",
    themeId: "spent-nuclear-fuel-storage",
    imageUrl:
      "/images/energy-us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026-hero.png",
    imageAlt:
      "Dark navy editorial split of cyan wet-pool fuel rods versus amber dry storage casks with pool 42,037 and dry 48,926 MTiHM labels",
    publishedAt: "2026-08-26T06:00:00Z",
    featured: true,
    visualization: "us-spent-fuel-in-wet-pools-versus-dry-cask-inventory-2026",
    layout: "default",
    content: `Every commercial reactor in the United States discharges spent nuclear fuel into a water-filled pool. That is not a policy choice so much as physics: assemblies leave the core too hot and radioactive for immediate dry storage. After years of cooling, utilities can load assemblies into thick-walled dry casks and move them onto an Independent Spent Fuel Storage Installation (ISFSI) pad — usually still at the plant fence line. The national question is no longer whether dry storage works. It is **how much metric tonnage of initial heavy metal (MTiHM) still sits in pools versus how much has already crossed into casks** while a geologic repository remains deferred.

This desk anchors on the U.S. Department of Energy Nuclear Fuel Data Survey (EIA Form **GC-859**) through 31 December 2022 and the companion inventory print **PNNL-33938 Rev. 1.1**. Together they report **90,963 MTiHM** of commercial light-water spent fuel at nuclear power reactor sites and licensed ISFSIs, including the Morris, Illinois away-from-reactor pool. Of that mass, **42,037 MTiHM** remain in wet storage and **48,926 MTiHM** sit in dry cask systems — a dry lead of roughly **6,900 MTiHM**, or about **53.8%** of the commercial stock by mass. The interactive dashboard above walks the national crossover path, state-level pool–dry stacks, NRC regional shares, and site-group scatter without treating every reactor as identical.

## Dry mass crossed the pool line in 2021

Pools were the entire story for the first decades of commercial nuclear power. Dry storage at U.S. plants began in earnest in the mid-1980s as pool racks filled and utilities sought licensed overflow capacity. Loading accelerated through the 2000s and 2010s as more sites ran out of practical wet space and as shutdown reactors emptied pools into pads as part of decommissioning.

PNNL’s end-2021 inventory print was the first to show **more commercial spent-fuel mass in dry storage than in pools**: about **44,741 MTiHM dry** versus **44,139 MTiHM wet**, on a commercial total near **88,880 MTiHM**, with **3,563** loaded casks. One year later the gap had widened. End-2022 dry inventory reached **48,926 MTiHM** in **3,862** casks, while pool inventory fell to **42,037 MTiHM**. The dry share of mass moved from a knife-edge plurality to a clear majority. Assembly counts tell the same story in a different unit: **169,181** assemblies in dry storage versus **145,697** still in pools, of **314,878** assemblies reported on GC-859.

The crossover is structural, not a one-year blip. Operating plants continue to discharge roughly two thousand metric tons of heavy metal per year into pools, but annual dry loading has been large enough — especially at shutdown sites emptying pools — that the **stock** balance keeps tilting toward casks. DOE budget materials citing the same inventory family now speak of commercial used nuclear fuel on the order of **~97,000 MTHM** in later snapshots; this article stays with the audited end-2022 GC-859 / PNNL tables so pool-versus-dry shares remain internally consistent.

## What the national split actually means

A 54/46 dry/pool split by mass does **not** mean half the country’s nuclear sites are “done” with wet storage. Operating reactors (PNNL **Group C**) still hold the largest pool stock: about **37,958 MTiHM** wet against **35,945 MTiHM** dry at those sites. In other words, the fleet that is still making electricity remains pool-heavy even while the national total flipped. Shutdown-only sites (**Group A**) look almost the opposite: roughly **11,306 MTiHM** dry and only **1,004 MTiHM** still in pools — the residue of sites that have not finished pool-to-pad campaigns. Mixed-status **Group B** sites sit in between. **Group F** is a special case: Morris holds **674 MTiHM** entirely in an away-from-reactor pool — the only non-DOE pool ISFSI of its kind — and contributes zero dry mass.

Mass and assemblies also diverge because pressurized-water and boiling-water assemblies carry different initial uranium loadings. GC-859 Summary 1 attributes **58,953 MTiHM** to PWR fuel and **32,010 MTiHM** to BWR fuel across all storage modes. PWR assemblies are fewer but heavier on average; BWR counts are larger for a given tonnage. Dashboards that show only assembly percentages therefore understate the PWR share of the waste-management problem measured in heavy metal.

| Storage mode (end-2022) | Assemblies | MTiHM | Share of mass | Loaded casks |
| --- | ---: | ---: | ---: | ---: |
| Wet pool (incl. Morris) | 145,697 | 42,037 | 46.2% | — |
| Dry cask (ISFSI) | 169,181 | 48,926 | 53.8% | 3,862 |
| **Commercial total** | **314,878** | **90,963** | **100%** | **3,862** |

## States where pools still dominate

State tables from PNNL Appendix D make the geography concrete. **Illinois** is the largest commercial host by mass — about **11,577 MTiHM** on site — and remains pool-leaning: **6,607 MTiHM** wet versus **4,971 MTiHM** dry, helped by dense BWR fleets and the Morris pool. **North Carolina** shows an even sharper pool tilt (**3,086** wet vs **1,585** dry). **Texas**, **Ohio**, **Connecticut**, and **Kansas** likewise keep more mass in pools than on pads. Filter the dashboard to “pool only” and those names rise quickly.

Other states have already finished the wet chapter for shutdown units. **Iowa**, **Maine**, **Massachusetts**, **Oregon**, and **Vermont** report **zero pool MTiHM** in the end-2022 state table — their commercial inventories sit entirely in dry casks. **California** and **Virginia** still hold some pool mass but already store most of their commercial inventory dry. **Pennsylvania** is large on both sides (**4,490** dry / **3,882** pool), a reminder that size and storage mode are not the same axis.

NRC regional aggregates reinforce the pattern. **Region I** (Northeast) and **Region II** (Southeast) already keep dry mass ahead of pool mass. **Region IV** (West / South-Central) also tips dry. **Region III** (Midwest) is the outlier that still shows slightly more pool than dry MTiHM — Illinois and neighboring fleets pull the regional average back toward wet storage even as national totals move the other way.

## Why pools empty slowly even after the crossover

Dry storage does not instantly clear pools. Assemblies typically need several years of wet cooling before they meet thermal and dose limits for cask loading. Utilities also pace campaigns around outage schedules, cask-system licensing, crane capacity, and capital budgets. At operating plants, every reload adds new hot assemblies to the pool while older, cooler assemblies leave — so pool inventory can fall even while annual discharges continue.

Shutdown sites behave differently. Once a reactor permanently ceases operation, the economic and regulatory incentive is to empty the pool, demolish wet structures, and leave a dry ISFSI for long-term storage. That is why Group A is nearly dry-only and why the national crossover coincided with a wave of post-2010s retirements moving fuel onto pads. The remaining wet tons at shutdown sites are transitional: they are scheduled for loading, not intended as indefinite wet storage. Caveat: “scheduled” is not the same as “loaded this year.” Licensing amendments, canister fabrication queues, and site-specific hardware can stretch campaigns across multiple seasons.

## Caveats, scope, and what this inventory excludes

These figures are **commercial light-water reactor spent fuel** reported through GC-859 and reconciled in the PNNL inventory. They exclude early fuel reprocessed at West Valley, Three Mile Island Unit 2 debris transferred off-site, Fort St. Vrain high-temperature gas reactor fuel, and most DOE research or defense inventories. Naval fuel and university research reactors are outside the commercial NPR/ISFSI tables used here. Masses are **initial** heavy metal / initial uranium — the uranium (and some plutonium) loaded into the fresh assembly — not the slightly lower heavy-metal mass after burnup, and not a volume or canister count by itself.

Morris is counted under wet storage even though it is an ISFSI, because it is a pool. That classification choice matters for anyone who wants a pure “at-reactor pool versus dry pad” cut; the national pool total would be a few hundred MTiHM lower if Morris were carved out. Cask counts come from StoreFuel-linked sources as cited by PNNL and can lag or lead assembly moves by reporting vintage. Pre-2020 points on the dashboard’s crossover path are desk reconstructions for trend context; the **reported** anchors are end-2021 and end-2022.

Finally, dry storage is **interim** under U.S. statute and licensing practice. Casks are designed for decades of passive cooling, not as a substitute for a repository or consolidated interim storage decision. The inventory numbers answer how the country is managing the waiting room. They do not answer when the waiting room empties into a permanent disposition pathway.

## What to watch next

Three observables will decide whether the dry lead keeps widening. First, **annual dry loading** versus **annual discharges**: if loading stays near recent multi-thousand-MTiHM paces while discharges remain ~2,000 MTiHM per year, pool stocks keep bleeding down. Second, **operating-fleet pool capacity**: Group C still holds nearly **38,000 MTiHM** wet; any slowdown in pad campaigns at large multi-unit sites shows up there first. Third, **shutdown completions**: each Group A pool that goes to zero removes wet inventory permanently from the commercial ledger.

For readers scanning one headline: as of the last full GC-859 / PNNL commercial cut, **dry casks already hold more spent-fuel mass than wet pools** — **48,926** versus **42,037 MTiHM** — and the operating fleet is the main reason pools have not emptied faster. The national majority is dry; the day-to-day nuclear plant still lives with a pool.

### Sources

- [DOE / EIA Form GC-859 Nuclear Fuel Data Survey summaries](https://gc859.pnnl.gov/summary) (assemblies and MTiHM through 31 Dec 2022)
- [PNNL-33938 Rev. 1.1 Spent Nuclear Fuel and Reprocessing Waste Inventory](https://curie.pnnl.gov/system/files/SNF%20and%20Rep%20Waste%20Inventory%20PNNL%2033938%20Rev.%201.1_0.pdf) (pool/dry, state, region, and site-group tables)
- [DOE FY 2027 Nuclear Waste Disposal budget narrative](https://www.energy.gov/documents/doe-fy-2027-volume-3-nwd) (later commercial UNF context)
- [NRC spent fuel storage overview](https://www.nrc.gov/waste/spent-fuel-storage.html) (pool and ISFSI licensing frame)
`,
  },
  {
    id: "state-unclaimed-property-holdings-versus-dollars-returned-2026",
    slug: "state-unclaimed-property-holdings-versus-dollars-returned-2026",
    title: "Withdrawn: State unclaimed property held and returned",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Finance",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T06:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "Several state figures were wrong or estimated from assumed ratios. For Florida the article showed $110 million returned, while the state's claim payments were about $429 million in fiscal 2023-24, which reverses the comparison the article drew.",
    },
  },
  {
    id: "ssa-odar-pending-hearings-versus-average-wait-months-2026",
    slug: "ssa-odar-pending-hearings-versus-average-wait-months-2026",
    title: "Withdrawn: Social Security disability hearing backlog",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Politics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T06:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The office and region figures were unsupported estimates, some yearly totals were worked backward, and we could not confirm the rest against Social Security's own tables.",
    },
  },
  {
    id: "ntd-unlinked-trips-versus-2019-by-agency-size-2026",
    slug: "ntd-unlinked-trips-versus-2019-by-agency-size-2026",
    title:
      "Charted: U.S. Transit Ridership Was 81% of Its 2019 Level in 2025",
    excerpt:
      "Buses recovered more than rail, 83.5% against 79.2%. Only 19 of the 150 largest agencies passed their 2019 ridership.",
    category: "Transport & Logistics",
    themeId: "transit-ridership-ntd",
    imageUrl:
      "/images/transport-logistics-ntd-unlinked-trips-versus-2019-by-agency-size-2026-v2-hero.png",
    imageAlt:
      "Bar chart of U.S. transit ridership by year as a share of 2019",
    publishedAt: "2026-08-26T07:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ntd-unlinked-trips-versus-2019-by-agency-size-2026",
    layout: "default",
    content: `U.S. transit agencies reported **81.3%** as many rides in 2025 as in 2019. Buses were at 83.5% and rail at 79.2%.

A ride here is an unlinked trip: one boarding. A journey with a transfer counts twice.

## By mode

| Year, 2019 = 100 | All modes | Bus | Rail |
| --- | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 100.0 |
| 2020 | 46.5 | 54.4 | 39.0 |
| 2021 | 48.3 | 53.7 | 42.9 |
| 2022 | 62.5 | 64.9 | 60.0 |
| 2023 | 72.0 | 75.4 | 68.5 |
| 2024 | 78.6 | 82.7 | 74.8 |
| 2025 | 81.3 | 83.5 | 79.2 |

## By agency size

| Agency size by 2019 rides | Agencies | Median 2025 level, 2019 = 100 |
| --- | ---: | ---: |
| Under 10 million trips | 396 | 80.8 |
| 10 to 50 million | 60 | 80.3 |
| 50 to 500 million | 27 | 75.2 |

New York City Transit, the only agency above 500 million rides in 2019, was at 87.1. Of the 150 largest agencies in 2019, 19 had more rides in 2025 than in 2019.

## The ten largest agencies

| Agency | 2019 rides, millions | 2025 level, 2019 = 100 |
| --- | ---: | ---: |
| New York City Transit | 3463 | 87.1 |
| Chicago Transit Authority | 456 | 74.2 |
| Los Angeles County Metropolitan Transportation Authority  | 374 | 82.6 |
| Massachusetts Bay Transportation Authority | 366 | 76.5 |
| Washington Metropolitan Area Transit Authority | 365 | 84.6 |
| Southeastern Pennsylvania Transportation Authority | 310 | 70.5 |
| New Jersey Transit Corporation | 268 | 83.8 |
| City and County of San Francisco | 219 | 78.1 |
| MTA Bus Company | 135 | 99.4 |
| King County | 129 | 73.4 |

Size groups cover agencies with rides reported in both 2019 and 2025. The data include the Federal Transit Administration's adjustments and estimates.

## Source

Federal Transit Administration, [National Transit Database, monthly ridership](https://data.transportation.gov/resource/8bui-9xvu.json). Totals, groups and medians are our calculations.

**Rewritten December 23, 2026:** an earlier version gave wrong figures for the size groups and for many individual agencies.`,
    tags: [
      "NTD",
      "transit ridership",
      "unlinked passenger trips",
      "APTA",
      "agency size",
      "bus vs rail",
    ],
    format: "data-story",
    keyPoints: [
      "Transit rides in 2025 were 81.3% of the 2019 level",
      "Bus: 83.5%. Rail: 79.2%",
      "The median agency with 50 to 500 million rides was at 75.2",
      "19 of the 150 largest agencies had more rides than in 2019",
    ],
  },
  {
    id: "time-to-disposition-for-civil-jury-cases-2026",
    slug: "time-to-disposition-for-civil-jury-cases-2026",
    title:
      "Charted: Federal Civil Cases That Reach a Jury Now Take About 37 Months",
    excerpt:
      "The median time from filing to jury trial in federal court was 37.0 months in fiscal 2025, up from 29.1 in 2019.",
    category: "Politics",
    themeId: "state-civil-court-backlogs",
    imageUrl:
      "/images/politics-time-to-disposition-for-civil-jury-cases-2026-v2-hero.png",
    imageAlt:
      "Bar chart of median months to a federal civil jury trial by fiscal year",
    publishedAt: "2026-08-26T05:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "time-to-disposition-for-civil-jury-cases-2026",
    layout: "default",
    content: `A civil case that reached a jury in a federal district court in fiscal 2025 typically did so **37.0 months** after it was filed. In fiscal 2019, the figure was 29.1 months.

These are medians for the small share of cases that end in a completed trial. Most civil cases are settled or dismissed first.

## Four fiscal years

| Fiscal year | Jury trials, months | Nonjury trials, months | Jury trials completed |
| --- | ---: | ---: | ---: |
| 2019 | 29.1 | 25.2 | 1,369 |
| 2021 | 34.0 | 26.7 | 736 |
| 2023 | 37.7 | 30.5 | 1,269 |
| 2025 | 37.0 | 28.6 | 1,042 |

## Where the wait is longest and shortest

The courts publish a median only for districts with at least 10 trials, which leaves 38 districts for 2025.

| District | Months | Jury trials |
| --- | ---: | ---: |
| Eastern New York | 72.4 | 30 |
| Eastern California | 65.5 | 24 |
| Nevada | 60.7 | 10 |
| Northern New York | 60.4 | 20 |
| Connecticut | 56.7 | 10 |
| Western Washington | 24.8 | 18 |
| Southern Florida | 24.8 | 26 |
| Eastern Texas | 24.5 | 31 |
| Northern Texas | 23.0 | 24 |
| Eastern Virginia | 18.6 | 11 |

A median from a few dozen trials can swing from year to year.

## What is not covered

This is federal court only. State courts hear far more civil cases, and there is no single open dataset comparing their time to jury trial. Trials run by magistrate judges are not included. Time is counted to the day the trial began, not to the final judgment.

## Sources

Administrative Office of the U.S. Courts, [Judicial Business, Table T-3](https://www.uscourts.gov/sites/default/files/document/jb_t3_0930.2025.xlsx), for the 12 months ending September 30 of 2019, 2021, 2023 and 2025.

**Rewritten December 23, 2026:** an earlier version ranked state courts using figures that had been reconstructed from estimates. It has been replaced with published federal court data.`,
  },
  {
    id: "usps-cost-coverage-by-product-class-2026",
    slug: "usps-cost-coverage-by-product-class-2026",
    title:
      "USPS Cost Coverage by Class: Periodicals at 74.8%, Flats Still Fail After DFA Reset",
    excerpt:
      "PRC compliance data through FY2025 shows Periodicals remains the only non-compensatory Market Dominant class at 74.8% cost coverage. Marketing Mail flats fell to 73.7% while competitive product failures doubled to 18.",
    category: "Industry",
    themeId: "usps-parcel-mix",
    imageUrl:
      "/images/industry-usps-cost-coverage-by-product-class-2026-hero.png",
    imageAlt:
      "Dark navy cinematic bar chart of USPS product class cost coverage with a red 100% break-even line, flats below threshold in crimson, Visual Capitalist-style data editorial",
    publishedAt: "2026-08-26T04:00:00Z",
    featured: true,
    visualization: "usps-cost-coverage-by-product-class-2026",
    layout: "default",
    content: `Delivering for America promised a leaner postal network, sharper rate design, and products that cover their attributable costs. The Postal Regulatory Commission's Annual Compliance Determination is where that promise meets arithmetic. Each fiscal year the PRC tests whether Market Dominant and Competitive products generate enough revenue to cover the costs the Postal Service can trace to them — and flags the classes and products that do not.

Through FY2025, the headline is not uniform progress. Periodicals remains the only Market Dominant **class** that fails cost coverage, at **74.82%**. Flat-shaped products inside otherwise compensatory classes still leak money: USPS Marketing Mail Flats at **73.7%**, Alaska Bypass at **78.43%**. Aggregate losses from non-compensatory Market Dominant classes and products totaled **$711.6 million** in FY2025 — slightly worse than FY2024's **$705.8 million** despite years of rate authority and network consolidation. On the Competitive side, products failing the cost-coverage test under 39 U.S.C. § 3633(a)(2) jumped from **10** in FY2024 to **18** in FY2025, even though Competitive mail collectively still covers its appropriate share of institutional costs.

The dashboard above maps class trajectories, product-level bars against the 100% break-even line, loss components, and the widening Competitive compliance gap. What follows is the compliance narrative: what cost coverage measures, which classes cleared the bar, where flats still fall short, and why the DFA reset has not yet closed the structural gap.

## What cost coverage measures — and what it does not

Cost coverage is attributable revenue divided by attributable cost, expressed as a percentage. At **100%**, a product or class exactly covers the costs the Postal Service assigns to it through the costing models the PRC reviews. Above 100%, revenue exceeds attributable cost and the product contributes margin toward institutional overhead. Below 100%, the product is **non-compensatory**: it loses money on a fully attributed basis.

That frame differs from the operating profit lines in the USPS Form 10-K. The 10-K reports category revenue and volume; the ACD applies product-level cost models, workshare discount rules, and statutory tests under the Postal Accountability and Enhancement Act. A class can show growing revenue in the 10-K while still failing ACD cost coverage if attributable costs rise faster than rates, if mix shifts toward lower-yield work, or if costing methodology changes reallocate costs across products.

The PRC publishes results in its Annual Compliance Determination, drawing on the Postal Service's Annual Compliance Report and library references (PRC-LR-ACR2025-* for FY2025). Figure III-1 in each ACD is the product report card: green checkmarks for compensatory products, red flags for those below 100%. Class-level tables (III-1 through III-8) provide five-year trajectories. We anchor the analysis on FY2024 and FY2025 — the first full fiscal years after major DFA network and rate actions — with FY2021–FY2023 as context for whether gaps are closing or merely moving.

Caveat: cost coverage is model-dependent. Commenters routinely dispute whether attributable costs for flats reflect true operational efficiency or accounting reallocations after the Flats Study and supplemental plans. Nominal percentages are not inflation-adjusted. Competitive product failures often sit inside Non-Published Rate contracts where list-rate coverage can mask sub-component shortfalls. Treat the ACD as the regulatory scoreboard, not the only economic truth.

## Market Dominant classes: two fully clean, one chronic gap

USPS reports five Market Dominant classes: First-Class Mail, USPS Marketing Mail, Periodicals, Package Services, and Special Services. In FY2025, **two classes were fully compensatory at both the class and every product level**: First-Class Mail and Special Services.

First-Class Mail posted class-level cost coverage of **246.8%** in FY2025, up from **241.6%** in FY2024. Every First-Class product in the FY2024 report card — single-piece letters, presorted letters, flats, international — cleared 100%. That aligns with the broader story of letter-mail yield: volume falls, but price and presort mix lift revenue per piece faster than attributable cost for most letter products. First-Class is not the compliance problem child; it subsidizes the portfolio through positive contribution.

Special Services reached **244.3%** class coverage in FY2025 versus **230.7%** in FY2024. Post office box services, ancillary services, money orders, and address management all show coverage well above break-even. These are not high-volume products, but they are disproportionately profitable on an attributed basis.

Package Services covered costs at the class level (**122.82%** in FY2025, **115.9%** in FY2024) because Bound Printed Matter and Media Mail/Library Mail products compensate. The exception is **Alaska Bypass Service**, which fell to **78.43%** in FY2025 from **99.3%** in FY2024 — narrowly non-compensatory one year, clearly so the next. Unit attributable costs rose **34.2%** in FY2025 while unit revenue grew only **6.0%**. Rural bypass mail is small in volume but symbolic: even within a compensatory class, geographic service obligations can produce persistent gaps.

USPS Marketing Mail is compensatory at the class level (**174.3%** in FY2025) but only because letters, parcels, carrier route, and saturation products over-earn. **USPS Marketing Mail Flats** remain the largest single-product hole: **73.7%** coverage and a **$404 million** negative contribution in FY2025. The class looks healthy; the flat-shaped slice does not.

Periodicals is the sole non-compensatory **class**, at **74.82%** in FY2025 (**73.0%** in FY2024). That is improvement — up from **60.1%** in FY2023 — but still **$297 million** of negative contribution. Both In-County and Outside County products fail individually. The class has failed cost coverage every year in the modern ACD record; DFA cost cuts and maximum rate authority have narrowed the gap without closing it.

## The flats problem: same shape, same shortfall

Flat-shaped mail is the through-line. Periodicals, Marketing Mail Flats, and some Package Services products share processing and delivery paths — bundle preparation, flat sorters, carrier route sequencing — that DFA was supposed to rationalize. The PRC's FY2025 Flats chapter notes improvement at the margin: five of eight flats products covered costs in FY2025 versus three in FY2024, and unit revenue rose across all eight categories. Yet unit costs for **non-compensatory** flats rose sharply, and service performance for most flat categories missed targets.

Marketing Mail Flats illustrates the tension. Cost coverage **improved** from FY2023 to FY2024 (**76.3%**, up **11.8** points) as unit costs fell, then **declined** to **73.7%** in FY2025 when attributable cost per piece jumped from **80¢** to **92¢** — a **14.7%** increase driven by processing and delivery. Volume fell **13.9%**; total revenue fell despite **10.7%** higher unit revenue. The product has cumulatively lost **$10.3 billion** on an attributed basis since FY2008.

Periodicals Outside County — **91.4%** of class volume — saw unit attributable cost hit a five-year high in FY2025. In-County Periodicals coverage slipped as costs rose **13.4%** per piece even while Outside County improved modestly. Weight and advertising content in Outside County mail continue to drift down, limiting yield on heavier-rate schedules.

The regulatory response is repetitive: whenever Marketing Mail rates adjust, flats must increase **at least two percentage points above the class average** (39 C.F.R. § 3030.221). Periodicals can tap an extra **two points** of class rate authority as a non-compensatory class (§ 3030.222). Those tools lift unit revenue but have not yet pushed any chronic flat product above 100%. Commenters from mailer groups argue the Postal Service is pricing flats toward volume collapse; the Postal Service argues volume would be worse without rate authority. The ACD records both views; it does not resolve the elasticity debate.

## Competitive products: collective pass, individual failures

Market Dominant mail is only half the compliance story. Competitive products — Priority Mail, USPS Ground Advantage, international parcels, and contract NSAs — face a different statutory bundle under § 3633: no cross-subsidy from Market Dominant revenue, each product must cover attributable cost, and the Competitive portfolio collectively must cover an appropriate share of institutional costs.

FY2025 passes the collective tests. The PRC found no Market Dominant subsidy of Competitive products (§ 3633(a)(1)) and confirmed Competitive mail met the appropriate share floor (§ 3633(a)(3)). But **18 Competitive products** failed individual cost coverage (§ 3633(a)(2)), up from **10** in FY2024. The failures cluster in Non-Published Rate domestic contracts and international sub-components: five domestic NPR contracts and six international sub-products did not cover costs even when parent products did.

That pattern matters for oversight. A contract can look compensatory in aggregate while individual service tiers inside the contract bleed margin — exactly the kind of intra-product cross-subsidy the statute tries to prevent. Pitney Bowes and other commenters cite the FY2025 data as proof Competitive mail remains broadly compliant; the PRC still names eighteen specific products requiring remediation. Rate filings and NSA renegotiations are the correction channel, not network cuts.

## Five-year trajectory: improvement without resolution

Pulling back to the five-year class paths sharpens the picture. Periodicals climbed from roughly **55%** coverage in FY2021 to **74.8%** in FY2025 — a **20-point** gain — yet remains the only class below 100%. First-Class Mail and Special Services trend upward on coverage as rates outrun attributed cost growth. Package Services and Marketing Mail classes sit comfortably above break-even at the aggregate level even as internal products wobble.

Aggregate non-compensatory losses fell from **$892 million** (FY2021) toward **$706–712 million** (FY2024–FY2025). That is real progress measured in dollars, but the plateau near **$700 million** suggests diminishing returns from price alone. FY2025 losses ticked up slightly despite Periodicals improvement because Marketing Mail Flats worsened and Alaska Bypass crossed below 100%.

| FY2025 snapshot | Cost coverage | Compensatory? | Negative contribution |
| --- | --- | --- | --- |
| Periodicals (class) | 74.82% | No | $297M |
| Marketing Mail flats | 73.7% | No | $404M |
| Alaska Bypass | 78.43% | No | ~$11M |
| Marketing Mail (class) | 174.3% | Yes | — |
| First-Class Mail (class) | 246.8% | Yes | — |
| Package Services (class) | 122.82% | Yes | — |
| Special Services (class) | 244.3% | Yes | — |
| Competitive products failing §3633(a)(2) | — | 18 products | — |

The table is the compliance scoreboard in one view. Letters and ancillary services fund the system; flats and bypass products drain it; Competitive compliance frays at the contract tier even when totals look fine.

## Delivering for America versus the compliance ledger

DFA's operational pillars — consolidating processing facilities, tightening service standards, repositioning flats operations after the Flats Study — were supposed to lower attributable costs for hard-to-handle mail. The FY2025 ACD flats chapter confirms partial success: more flats products crossed above 100%, and compensatory flats saw **22%** higher unit contribution year over year. Non-compensatory flats, however, saw unit contribution fall **13.2%**. Bundle breakage, purchased transportation, and delivery cost inflation ate into savings.

Network consolidation also interacts with cost coverage in ways the 10-K does not capture. Fewer facilities can raise attributed costs for products that still require flat sorting even as letter mail benefits from density. Rate incentives for First-Class and Marketing Mail letters (approved in Docket No. R2023-3) generated additional rate authority by FY2025, but those incentives target letter volume — not flats. Workshare passthrough debates (whether presort discounts sit below avoided cost) continue to draw commenter fire; the PRC notes most high-volume letter passthroughs remain above the **85%** regulatory floor between rate cases, but timing lags mean discounts approved under old avoided costs can slip out of compliance before the next filing.

For congressional and investor readers, the question is not whether USPS revenue grew — it did — but whether each statutory product class covers its attributable cost after the reset. On that test, DFA has delivered letter-mail resilience and Special Services margin, stabilized Periodicals without fixing it, and left flats products in the same structural hole. Competitive mail passed the portfolio tests while failing more individual product lines than the year before.

## What to watch in FY2026 rate proceedings

Three markers will show whether compliance gaps narrow or harden.

First, **Periodicals rate choices** in the next Market Dominant filing. The class can take an extra two points of authority; commenters from publishers argue against using it. Coverage improved to **74.8%** without reaching break-even — another large increase may lift unit revenue but risks accelerating Outside County volume decline.

Second, **Marketing Mail Flats pricing and cost**. The PRC will expect at least class-plus-two-percent increases whenever Marketing Mail adjusts. Watch whether processing and delivery unit costs retreat after supplemental Flats Plan reporting — or whether FY2025's **14.7%** cost spike persists.

Third, **Competitive NPR remediation**. Eighteen failing products require contract-level fixes. The count doubling year over year is a warning that package pricing under DFA is not automatically cost-covering at the finest granularity regulators enforce.

Cost coverage is a dry statistic until you map it to product shape. After the Delivering for America reset, letters and ancillary services carry the portfolio; flats, periodicals, and selected bypass and contract products still do not pay for themselves on attributed costs. The PRC's FY2025 scorecard is improved in places — but not yet a clean sheet.
`,
  },
  {
    id: "ncsc-civil-pending-caseload-per-judge-2026",
    slug: "ncsc-civil-pending-caseload-per-judge-2026",
    title: "Withdrawn: Pending civil cases per judge",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Politics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T04:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The national medians and state ranking were modeled, and no source publishes the series the article showed.",
    },
  },
  {
    id: "school-age-smoke-days-in-western-metros-2026",
    slug: "school-age-smoke-days-in-western-metros-2026",
    title:
      "Charted: Boise Had 24 Days of Unhealthy Fine-Particle Air in the 2024-25 School Year",
    excerpt:
      "Los Angeles had 17, Bakersfield 16 and Fresno 15, while Seattle, Denver and Reno had none, according to EPA daily air quality files.",
    category: "Health Economics",
    themeId: "wildfire-smoke-days",
    imageUrl:
      "/images/health-economics-school-age-smoke-days-in-western-metros-2026-v2-hero.png",
    imageAlt:
      "Bar chart of days with unhealthy fine-particle pollution by Western metro area",
    publishedAt: "2026-08-26T06:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "school-age-smoke-days-in-western-metros-2026",
    layout: "default",
    content: `From September 2024 through May 2025, the Boise area had **24 days** when fine particle pollution reached a level the Environmental Protection Agency calls unhealthy for sensitive groups, a group that includes children. Seattle, Denver and Reno had none.

## Days by metro area and school year

| Metro area | 2023-24 | 2024-25 |
| --- | ---: | ---: |
| Boise | 5 | 24 |
| Los Angeles | 3 | 17 |
| Bakersfield | 11 | 16 |
| Fresno | 14 | 15 |
| Phoenix | 4 | 9 |
| San Diego | 0 | 9 |
| Salt Lake City | 1 | 6 |
| Las Vegas | 3 | 3 |
| Portland | 0 | 2 |
| Sacramento | 1 | 1 |
| Spokane | 1 | 1 |
| Albuquerque | 0 | 1 |
| Denver | 0 | 0 |
| Reno | 0 | 0 |
| Seattle | 0 | 0 |

We counted days with an Air Quality Index of **101 or higher** where fine particles (PM2.5) were the main pollutant, from 1 September to 31 May.

## When the days happened

| Month | Boise | Los Angeles | Bakersfield | Fresno |
| --- | ---: | ---: | ---: | ---: |
| Sep | 11 | 1 | 0 | 1 |
| Oct | 11 | 0 | 0 | 0 |
| Nov | 1 | 1 | 1 | 0 |
| Dec | 1 | 9 | 13 | 9 |
| Jan | 0 | 5 | 2 | 5 |
| Feb | 0 | 1 | 0 | 0 |

Boise's days fell mostly in September and October, and those in the three California areas mostly in December and January.

## What these counts do not show

- **Cause.** The data do not say whether particles came from wildfire smoke, winter stagnation, traffic or anything else.
- **Every bad-air day.** On a day when ozone or another pollutant scored higher, high particle levels would not be counted here.
- **Individual schools.** A metro-area value can come from a single monitor and may not match the air at a particular school.

## Sources

U.S. Environmental Protection Agency, [AirData daily Air Quality Index files by metro area](https://aqs.epa.gov/aqsweb/airdata/download_files.html), 2023 to 2025 files.

**Rewritten December 23, 2026:** an earlier version reported counts that EPA's files do not support. It showed 25 days for Spokane in 2023-24, for example, where the files show 1.`,
    keyPoints: [
      "Boise had 24 days with unhealthy fine-particle air from September 2024 through May 2025",
      "Los Angeles had 17 such days, Bakersfield 16 and Fresno 15",
      "The counts do not identify the cause, so they are not a count of wildfire smoke days",
    ],
    tags: [
      "wildfire smoke",
      "PM2.5",
      "school-age health",
      "EPA AQS",
      "Western metros",
    ],
    format: "data-story",
  },
  {
    id: "ohio-and-mississippi-lock-age-versus-delay-hours-2026",
    slug: "ohio-and-mississippi-lock-age-versus-delay-hours-2026",
    title: "Withdrawn: river lock age and delays",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Industry",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T06:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "We could not trace the lock-by-lock delay figures to any source.",
    },
  },
  {
    id: "library-operating-revenue-per-capita-by-state-2026",
    slug: "library-operating-revenue-per-capita-by-state-2026",
    title:
      "Charted: Library Revenue per Person Differs Sixfold Between States",
    excerpt:
      "Colorado's public libraries took in $113.59 per person in fiscal 2024 and Mississippi's $18.36.",
    category: "Economics",
    themeId: "public-library-use",
    imageUrl:
      "/images/economics-library-operating-revenue-per-capita-by-state-2026-v2-hero.png",
    imageAlt:
      "Bar chart of public library revenue per person by state",
    publishedAt: "2026-08-26T03:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "library-operating-revenue-per-capita-by-state-2026",
    layout: "default",
    content: `Public libraries in **Colorado** took in **$113.59** of operating revenue per person served in fiscal 2024. In **Mississippi** the figure was **$18.36**. That is a **6.19-fold** difference.

## Highest

| State | Fiscal 2024, US$ per person | Fiscal 2022 |
| --- | ---: | ---: |
| Colorado | 113.59 | 78.89 |
| District of Columbia | 110.62 | 110.47 |
| Ohio | 96.28 | 90.44 |
| Illinois | 90.46 | 81.48 |
| New York | 86.01 | 77.98 |
| Oregon | 81.83 | 75.33 |
| Indiana | 77.53 | 68.19 |
| Kansas | 76.65 | 65.09 |
| Washington | 76.1 | 70.73 |
| Louisiana | 71.71 | 66.08 |
| New Jersey | 70.96 | 62.54 |
| Alaska | 68.36 | 56.99 |

## Lowest

| State | Fiscal 2024, US$ per person | Fiscal 2022 |
| --- | ---: | ---: |
| Mississippi | 18.36 | 18.16 |
| Georgia | 23.21 | 20.77 |
| Tennessee | 24.74 | 22.5 |
| Texas | 26.83 | 24.1 |
| West Virginia | 27.08 | 24.28 |
| Alabama | 27.36 | 24.75 |
| Hawaii | 29.24 | 26.47 |
| North Carolina | 29.82 | 27.1 |
| Maryland | 31.48 | 52.94 |
| Arizona | 35.03 | 31.87 |
| Delaware | 36.06 | 35.27 |
| Pennsylvania | 36.38 | 32.23 |

Revenue per person rose in 50 of the 50 states and the District of Columbia between the two years, before adjusting for inflation.

Colorado rose unusually fast. Much of the increase was reported by two library systems, Denver Public Library and High Plains Library District.

## Source

Institute of Museum and Library Services, [Public Libraries Survey, fiscal 2024](https://www.imls.gov/sites/default/files/2026-06/pls_fy2024_csv.zip), and the fiscal 2022 file. State figures are total revenue divided by total population served, calculated by us.

**Corrected December 23, 2026:** an earlier version used fiscal 2022 as the latest year although newer files were out.`,
    format: "data-story",
    keyPoints: [
      "Colorado: $113.59 per person in fiscal 2024",
      "Mississippi: $18.36 per person",
      "The gap is 6.19-fold",
      "Revenue per person rose in 50 of 51 states and DC since fiscal 2022",
    ],
  },
  {
    id: "lead-pipe-replacement-pace-versus-inventory-2026",
    slug: "lead-pipe-replacement-pace-versus-inventory-2026",
    title:
      "Lead Pipes: About 4 Million Service Lines Are Still to Be Replaced",
    excerpt:
      "Meeting a 10% yearly pace across the whole estimate would mean 400,000 replacements a year. Denver and Washington show how far city timelines can differ.",
    category: "Global Systems",
    themeId: "lead-service-lines",
    imageUrl:
      "/images/global-systems-lead-pipe-replacement-pace-versus-inventory-2026-v2-hero.png",
    imageAlt:
      "Bar chart of years to replace 4 million lead lines at different yearly rates",
    publishedAt: "2026-08-26T05:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "lead-pipe-replacement-pace-versus-inventory-2026",
    layout: "default",
    content: `The United States has about **4 million** lead and galvanized service lines to replace, according to the Environmental Protection Agency's 2025 estimate. About 3 million were reported by water systems and another 1 million are projected from lines of unknown material. A service line is the pipe from the water main to a building.

## What a national pace would take

Federal rules finalized in 2024 generally call for systems to replace **10%** a year on average. Applied to the whole estimate, that is 400,000 lines a year.

| Share of 4 million replaced each year | Lines a year | Years to finish |
| --- | ---: | ---: |
| 2% a year | 80,000 | 50 |
| 5% a year | 200,000 | 20 |
| 10% a year | 400,000 | 10 |

This is arithmetic, not a forecast. Some systems have longer deadlines, and estimates of the total have already moved: the previous one was about 9 million.

## Two cities with published numbers

| City | Replaced in the latest year | Remaining | Years at that pace |
| --- | ---: | ---: | ---: |
| Denver | 7,973 (2024) | 29,139 | 3.7 |
| Washington, DC | 2,199 (FY2024) | 34,196 | 15.6 |

Denver's remaining figure is the utility's own estimate. The last column assumes each city keeps the same count every year, which may not happen.

## Elsewhere

- **Newark** replaced 23,190 lines in its program, according to a New Jersey audit.
- **Pittsburgh** replaced 1,370 public-side and 1,255 private-side lines in 2024.
- **Chicago** has the most: an estimated 412,000 of about 491,000 lines are at least partly lead or contaminated with it, and the city did not plan to finish until 2076, [Grist reported](https://grist.org/accountability/chicago-lead-pipe-replacement-map-health/).

## Sources

[EPA 2025 needs survey update](https://www.epa.gov/system/files/documents/2025-11/fact-sheet-2025-7th-dwinsa-update.pdf); [Denver Water 2024 annual report](https://www.denverwater.org/sites/default/files/lead-reduction-program-annual-report-2024.pdf); [DC Water fiscal 2024 summary](https://www.dcwater.com/sites/default/files/Lead-Testing/LFDC%20FY24%20Report%20Summary%20FINAL.pdf); [New Jersey audit of Newark](https://dep.nj.gov/wp-content/uploads/newarklead/docs/newark-lsl-replacement-audit-summary.pdf); [Pittsburgh Water](https://www.pgh2o.com/news-events/news/press-release/2025-02-05-pittsburgh-waters-community-lead-response-reflects).

**Corrected December 23, 2026:** an earlier version nearly doubled Denver's remaining lines, gave Pittsburgh a yearly pace that was not published and included figures for other cities that we could not trace. These have been corrected or removed.`,
    keyPoints: [
      "EPA's 2025 estimate is about 4 million lead and galvanized service lines still to replace",
      "Replacing 10% of that estimate a year would mean 400,000 lines",
      "The estimate has already moved: the previous one was about 9 million",
    ],
    tags: [
      "lead service lines",
      "LCRI",
      "drinking water",
      "infrastructure",
      "EPA DWINSA",
    ],
    format: "data-story",
  },
  {
    id: "homeschool-and-private-share-of-school-age-kids-2026",
    slug: "homeschool-and-private-share-of-school-age-kids-2026",
    title: "Withdrawn: Homeschool and private school share of children",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T05:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article presented a federal figure that includes full-time online students (5.2%) as the homeschool rate. The federal homeschool rate for 2022-23 is 3.4%. Its state enrollment changes also did not match federal tables.",
    },
  },
  {
    id: "usace-lock-unavailability-versus-barge-tonnage-2026",
    slug: "usace-lock-unavailability-versus-barge-tonnage-2026",
    title: "Withdrawn: river lock closures and barge tonnage",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Industry",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T02:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The lock-by-lock hours in the main chart were composites that we could not trace to a source.",
    },
  },
  {
    id: "epa-pm2-5-smoke-days-versus-population-2026",
    slug: "epa-pm2-5-smoke-days-versus-population-2026",
    title: "Withdrawn: Smoke days and the number of people exposed",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T04:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The counts of people exposed to smoke were estimates presented as data. Our own recount from Environmental Protection Agency air quality records could not support totals near that size.",
    },
  },
  {
    id: "nces-public-enrollment-change-by-state-2026",
    slug: "nces-public-enrollment-change-by-state-2026",
    title:
      "Charted: Public School Enrollment Fell 2.8% From 2019 to 2024",
    excerpt:
      "Almost all of the net drop came in fall 2020. West Virginia had the steepest decline, 8.1%.",
    category: "Economics",
    themeId: "k12-enrollment-shift",
    imageUrl:
      "/images/economics-nces-public-enrollment-change-by-state-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the largest state declines in public school enrollment",
    publishedAt: "2026-08-26T04:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "nces-public-enrollment-change-by-state-2026",
    layout: "default",
    content: `U.S. public schools had **49,387,403** students in fall 2024, **2.8% fewer** than in fall 2019. Almost all of that net drop happened in one year: enrollment fell 2.8% in fall 2020 and was about the same in fall 2024.

## The national count

| Fall | Students, millions |
| --- | ---: |
| 2019 | 50.8 |
| 2020 | 49.37 |
| 2021 | 49.43 |
| 2022 | 49.62 |
| 2023 | 49.52 |
| 2024 | 49.39 |

## Largest declines, 2019 to 2024

| State | Change, % |
| --- | ---: |
| West Virginia | -8.1 |
| Hawaii | -7.7 |
| New Hampshire | -7.4 |
| Mississippi | -7.3 |
| New Mexico | -7.3 |
| Maine | -7.2 |
| Oregon | -6.6 |
| Vermont | -6.2 |
| Louisiana | -6.1 |
| New York | -6.1 |
| Wisconsin | -5.8 |
| California | -5.6 |

## Largest gains

| State | Change, % |
| --- | ---: |
| District of Columbia | 4.8 |
| North Dakota | 3.1 |
| Delaware | 1.6 |
| Idaho | 1.5 |
| South Carolina | 1.3 |
| Texas | 0.9 |
| Alabama | 0.9 |
| South Dakota | 0.8 |
| Nebraska | 0.2 |

Of the 50 states and the District of Columbia, 40 had fewer students than in 2019 and 9 had more.

## Is it just fewer children?

From 2020 to 2024, the Census Bureau's estimate of children aged 5 to 17 fell 0.8%, while public enrollment was flat. We can't make the same comparison from 2019, because the population estimates before and after 2020 are built on different bases.

## Sources

National Center for Education Statistics, [Digest of Education Statistics, table 203.20](https://nces.ed.gov/programs/digest/d25/tables/dt25_203.20.asp). U.S. Census Bureau, [population by single year of age, vintage 2024](https://www2.census.gov/programs-surveys/popest/datasets/2020-2024/state/asrh/sc-est2024-agesex-civ.csv), civilian population. Changes are our calculations.

**Corrected December 23, 2026:** an earlier version compared enrollment with population estimates on two different bases and drew a conclusion the figures do not support.`,
  },
  {
    id: "usps-first-class-decline-versus-shipping-packages-2026",
    slug: "usps-first-class-decline-versus-shipping-packages-2026",
    title:
      "USPS First-Class vs Shipping: Pieces at Index 76.5, Package Revenue at 143 — Mix Flip",
    excerpt:
      "Since FY2019, First-Class pieces fell 23.5% while revenue edged up 5.5%. Shipping pieces rose only 11%, but revenue jumped 43% — Shipping now takes 55.8% of the First-Class-plus-Shipping revenue pair.",
    category: "Industry",
    themeId: "usps-parcel-mix",
    imageUrl:
      "/images/industry-usps-first-class-decline-versus-shipping-packages-2026-hero.png",
    imageAlt:
      "Dark navy cinematic split of fading blue letters versus growing amber packages with dual trend lines, Visual Capitalist-style data editorial",
    publishedAt: "2026-08-26T03:00:00Z",
    featured: true,
    visualization: "usps-first-class-decline-versus-shipping-packages-2026",
    layout: "default",
    content: `The United States Postal Service still moves more First-Class pieces than packages by a wide margin. That fact can hide the economic story that matters for rates, network design, and congressional oversight: since fiscal year 2019, First-Class volume has fallen sharply while Shipping and Packages revenue has pulled far ahead of letter mail. Piece mix and revenue mix no longer tell the same tale.

Using USPS service-category tables from Form 10-K and Form 8-K results releases for FY2019 through FY2025, we index First-Class Mail and Shipping and Packages to FY2019 equals 100, then compare whether revenue followed pieces. The short answer is no. First-Class pieces sit near index **76.5** in FY2025 — a **23.5%** decline from **54.9 billion** to **42.0 billion** pieces — while First-Class revenue is still slightly above the 2019 baseline at index **105.5**. Shipping pieces rose only about **11%**; Shipping revenue rose about **43%**, to index **143**. Shipping now claims **55.8%** of the combined First-Class-plus-Shipping revenue pair, up from **48.3%** in FY2019.

The interactive dashboard above walks the same series as dual indexes, stacked mix areas, diverging percent-change bars, revenue-per-piece yields, and year-by-year scatter plots. What follows is the narrative cut: what the category tables measure, where First-Class and Shipping diverged, and why dollars stopped tracking pieces.

## The question the category tables can answer

USPS reports operating revenue and volume by service category: First-Class Mail, Marketing Mail, Shipping and Packages, International, Periodicals, and Other. Those rollups are not product-level RPW detail, but they are the cleanest public frame for asking how far letter mail has fallen relative to packages, and whether dollars moved with pieces.

We treat FY2019 as the pre-pandemic anchor. The pandemic years matter — Shipping surged in FY2020–FY2021 as e-commerce volume jumped — but the endpoint comparison through FY2025 shows the surge did not fully reverse. Shipping revenue stayed elevated even as package pieces cooled from their peak. First-Class pieces kept grinding lower every year in the window.

Caveat: category definitions are not frozen. First-Class Package Service was folded into USPS Ground Advantage during FY2023–FY2024, which reshuffles Shipping sub-lines. Category totals remain the intended comparison frame in USPS releases; sub-product charts would tell a noisier story. RPW reports in thousands of pieces and dollars can also differ slightly from the rounded millions in news-release tables. We stick to the service-category millions for consistency across years. Nominal dollars are not inflation-adjusted; real First-Class revenue would look softer than the nominal index of 105.5.

## First-Class pieces fell; First-Class revenue did not

In FY2019, First-Class Mail brought in **$24.4 billion** on **54.9 billion** pieces. By FY2025, pieces were **42.0 billion** — about **12.9 billion** fewer — yet revenue was **$25.8 billion**. That is the classic postal pricing and mix pattern: fewer letters, higher average yield per piece, and price increases that more than offset volume loss for the category in nominal dollars.

Revenue per First-Class piece rose from about **$0.45** in FY2019 to about **$0.61** in FY2025. That is a yield story, not a volume recovery. Electronic diversion of correspondence, statements, and payments continues. Single-piece letters have fallen faster than some presort streams in recent RPW detail, but the category total is unambiguous: every fiscal year from 2019 through 2025 shows fewer First-Class pieces than the year before in the service-category series we use here.

The dashboard dual-index panel makes the split visible: the piece area sinks below 100 while the revenue line holds or climbs. The FY2025 results release itself framed the same tension — First-Class revenue up about **1.5%** on a **5.0%** piece decline versus FY2024. One year of that pattern is noise; six years of pieces down and revenue flat-to-up is structure.

The policy implication is asymmetric. Volume decline pressures the network on density and delivery-point cost. Revenue resilience from prices can fund operations in the short run while masking how much less letter work remains in the plant and on the street. Piece counts, not just category revenue, still matter for staffing models and facility footprints.

## Shipping grew more in dollars than in pieces

Shipping and Packages started FY2019 at **$22.8 billion** and **6.2 billion** pieces. FY2025 closed at **$32.6 billion** and **6.8 billion** pieces. Piece growth of roughly **11%** looks modest next to a **43%** revenue gain. Revenue per shipping piece rose from about **$3.70** to about **$4.77**.

The path was not linear. FY2020–FY2021 marked the e-commerce spike: Shipping revenue jumped from **$22.8 billion** to **$32.0 billion** in two years, and pieces peaked near **7.6 billion** in FY2021. After that peak, pieces eased — **7.2 billion** in FY2022, **7.1 billion** in FY2023, **7.3 billion** in FY2024, then **6.8 billion** in FY2025 — while revenue stayed near the **$31–$33 billion** band. The FY2025 results release noted Shipping revenue up about **1%** on a **5.7%** piece decline versus FY2024. That is the opposite of First-Class: packages can lose pieces and still hold or grow dollars if mix and rates cooperate.

Competitive intensity from national and regional parcel carriers keeps volume soft even when e-commerce demand is firm. USPS response has emphasized product simplification (Ground Advantage) and network redesign under Delivering for America. Those initiatives show up in the revenue-per-piece climb more clearly than in piece-count records.

## Piece mix barely moved; revenue mix flipped

Among First-Class and Shipping alone, First-Class still dominates pieces — about **90%** of the pair in FY2019 and **86%** in FY2025. Packages remain a thin slice of total piece count. On revenue, the pair flipped toward packages: Shipping rose from **48.3%** to **55.8%** of combined First-Class-plus-Shipping dollars.

Widen the lens to all operating revenue. Shipping share of total operating revenue rose from about **32%** in FY2019 to about **40%** in FY2025, while First-Class slipped from about **34%** to about **32%**. Marketing Mail remains large on pieces and smaller on dollars — still tens of billions of pieces, but only about **$15.7 billion** of revenue in FY2025. The donut view in the dashboard — FY2019 versus FY2025 — shows Shipping as the category that gained weight in the revenue pie.

That divergence is the headline for rate cases and product strategy. A network that is still mostly letter pieces by count is increasingly package dollars by finance. Unit cost allocation, contribution margins, and competitive pricing for Ground Advantage and Priority Mail sit on top of that mix shift. Boards and oversight hearings that quote only total operating revenue miss the internal reallocation: the Postal Service is financing more of itself with packages while still sorting a letter-heavy piece stream.

## Did revenue follow pieces? A category scorecard

| Category | Pieces FY19→FY25 | Revenue FY19→FY25 | Did revenue follow pieces? |
| --- | ---: | ---: | --- |
| First-Class Mail | −23.5% | +5.5% | No — revenue rose while pieces fell |
| Shipping & Packages | +10.9% | +43.0% | No — revenue outran piece growth |
| Marketing Mail | −25.0% | −3.8% | Partially — both down; revenue fell less |
| Total operating | −23.8% | +13.1% | No — system pieces down, dollars up |

The scorecard answers the brief directly. For First-Class, revenue did not follow pieces down. For Shipping, revenue did not merely follow pieces up — it amplified them. System-wide, total mail and package volume fell from **142.6 billion** pieces to **108.7 billion** while operating revenue rose from **$71.1 billion** to **$80.5 billion**. Prices, mix, and package contribution explain the wedge.

Indexes make the same point without percentages. First-Class piece index **76.5** versus revenue index **105.5** leaves a **29-point** gap. Shipping piece index **110.9** versus revenue index **143.0** leaves a **32-point** gap — both categories show revenue outrunning pieces, but First-Class does it while shrinking and Shipping does it while expanding.

## Why the wedge exists

Three mechanisms sit behind the indexes. First, scheduled price authority and market-dominant rate changes lift First-Class yield even as electronic diversion removes pieces. Second, competitive Shipping products reprice more freely and shifted toward higher-yield offerings, including Ground Advantage after the FY2023 launch. Third, the pandemic permanently lifted the package baseline relative to 2019 even after the peak cooled — FY2025 Shipping revenue remains about **$10 billion** above FY2019 despite pieces only about **670 million** above that baseline.

None of those mechanisms requires First-Class volume to stabilize. They require enough remaining volume and enough package demand for yield strategies to work. If First-Class pieces keep falling toward the mid-30 billions over the next decade while Shipping plateaus near seven billion, contribution from letters shrinks as a share of work even if letter revenue stays sticky in nominal terms. Delivery density then becomes the binding constraint: fewer letters per stop does not automatically cut the cost of visiting the stop when packages still require a truck.

A fourth, quieter mechanism is Marketing Mail’s simultaneous piece collapse. Marketing pieces fell about **25%** from FY2019 to FY2025. That removes advertising flats and letters from the same network that still must deliver packages six or seven days a week. The First-Class-versus-Shipping comparison is the cleanest two-category cut; the broader piece drought is the operating backdrop.

## Reading limits and what to watch next

This cut uses category totals, not cost coverage by product. Contribution after attributable cost — the Postal Regulatory Commission and Cost and Revenue Analysis lens — can differ from raw revenue rankings. A high-revenue Shipping category can still show thin contribution on some products after delivery costs. Weight also differs: Shipping pounds dwarf First-Class pounds even when pieces are fewer. A weight-based mix chart would look even more package-heavy than the piece chart.

Product reclassifications inside Shipping mean year-over-year sub-line comparisons around FY2023–FY2024 need care. International and Periodicals continue to shrink and are not the focus here. Marketing Mail’s piece collapse is its own story; we include it only as context for the wider piece drought. Inflation adjustments would compress the First-Class revenue “win” and shrink Shipping’s real gain, but they would not reverse the piece-path divergence.

What to watch in the next RPW and 10-K cycle: whether Shipping pieces stabilize near **7 billion** or keep drifting down; whether First-Class revenue can keep rising with piece indexes still sliding; and whether Shipping’s share of the First-Class-plus-Shipping revenue pair holds above **55%**. Piece mix and revenue mix have already diverged. The open question is how far that wedge widens before network and rate design catch up.
`,
  },
  {
    id: "epa-lead-service-line-unknown-share-by-state-2026",
    slug: "epa-lead-service-line-unknown-share-by-state-2026",
    title:
      "Charted: Illinois Has the Most Lead Water Pipes to Replace",
    excerpt:
      "EPA projects about 4 million lead and galvanized service lines need replacing. Illinois, Ohio and New York have the largest counts.",
    category: "Global Systems",
    themeId: "lead-service-lines",
    imageUrl:
      "/images/global-systems-epa-lead-service-line-unknown-share-by-state-2026-v2-hero.png",
    imageAlt:
      "Bar chart of projected lead and galvanized service lines by state",
    publishedAt: "2026-08-25T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "epa-lead-service-line-unknown-share-by-state-2026",
    layout: "default",
    content: `The Environmental Protection Agency projects that about **4 million** water service lines need replacing because they are lead or galvanized pipe covered by the replacement rule. **Illinois** has the most, **631,642**. A service line is the pipe from the water main to a building.

## The largest counts

| State | Lead | Galvanized to replace | Total | Share of all lines |
| --- | ---: | ---: | ---: | ---: |
| Illinois | 561,532 | 70,110 | 631,642 | 16.5% |
| Ohio | 337,371 | 69,194 | 406,565 | 11.1% |
| New York | 333,779 | 49,611 | 383,390 | 10.1% |
| Michigan | 230,346 | 64,042 | 294,388 | 11.1% |
| Pennsylvania | 167,306 | 97,655 | 264,961 | 6.7% |
| Indiana | 230,380 | 31,517 | 261,897 | 12.5% |
| New Jersey | 103,092 | 103,619 | 206,711 | 8.2% |
| Wisconsin | 179,636 | 13,753 | 193,389 | 13.5% |
| Texas | 6,116 | 137,872 | 143,988 | 1.5% |
| Missouri | 53,871 | 63,402 | 117,273 | 5.3% |
| Minnesota | 86,742 | 21,458 | 108,200 | 7.2% |
| Kansas | 21,490 | 75,931 | 97,421 | 10.3% |

The mix differs a lot. Illinois is mostly lead pipe. **Texas** is almost all galvanized: 137,872 lines against 6,116 lead ones.

## What is still unknown

Water systems had to list what each line is made of. The Environmental Policy Innovation Center counted **23,521,065** lines reported as unknown material, alongside 1,973,932 reported lead lines and 969,771 galvanized lines needing replacement. EPA's projections estimate how many of the unknown lines will turn out to need replacing. We could not find complete unknown counts for every state, so we do not rank states by them.

These are estimates, and they can change as systems dig and check.

## Sources

U.S. EPA, [2025 updated service line projections](https://www.epa.gov/system/files/documents/2025-09/2025-updated-service-line-projections.xlsx). Environmental Policy Innovation Center, [what the best available data tells us about lead service lines](https://www.policyinnovation.org/insights/what-best-available-data-tells-us-about-lead-service-lines).

**Rewritten December 23, 2026:** an earlier version ranked states by the share of unknown pipes using values that mostly had no source, and several state lead counts were far from EPA's.`,
    tags: [
      "lead service lines",
      "EPA LCRR",
      "drinking water",
      "unknown material",
      "infrastructure",
    ],
    format: "deep-dive",
    keyPoints: [
      "EPA projects 3,956,383 lead and galvanized service lines to replace",
      "Illinois has the most, 631,642, followed by Ohio and New York",
      "Texas's total is mostly galvanized pipe: 137,872 lines",
      "Water systems reported 23,521,065 lines of unknown material",
    ],
  },
  {
    id: "imls-library-visits-versus-electronic-circulation-2026",
    slug: "imls-library-visits-versus-electronic-circulation-2026",
    title:
      "Charted: US Library Visits Fell in Every State as Digital Lending Rose in Most",
    excerpt:
      "Visits per resident were 38% lower in fiscal 2023 than in 2019, while electronic circulation was 53% higher. Only Alaska and Arizona fell on both.",
    category: "Economics",
    themeId: "public-library-use",
    imageUrl:
      "/images/economics-imls-library-visits-versus-electronic-circulation-2026-v2-hero.png",
    imageAlt:
      "Bar chart of library visits and electronic circulation by year",
    publishedAt: "2026-08-26T02:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "imls-library-visits-versus-electronic-circulation-2026",
    layout: "default",
    content: `Visits per resident to U.S. public libraries were **38% lower** in fiscal 2023 than in fiscal 2019. Electronic circulation per resident, which counts loans of e-books, downloadable audio and other digital items, was **53% higher**.

Visits fell in all 50 states and the District of Columbia. Electronic circulation rose in 49 of those 51. Only **Alaska** and **Arizona** fell on both.

## The national path

| Fiscal year | Visits per resident (2019 = 100) | Electronic circulation per resident (2019 = 100) |
| --- | ---: | ---: |
| 2018 | 103.5 | 85.6 |
| 2019 | 100.0 | 100.0 |
| 2020 | 58.1 | 122.3 |
| 2021 | 33.0 | 132.1 |
| 2022 | 52.5 | 138.2 |
| 2023 | 62.5 | 153.0 |

In plain numbers, visits went from 3.95 to 2.47 per resident and electronic circulation from 1.1 to 1.68. Visits have been recovering since the 2021 low but remain well short of 2019.

## The largest falls in visits

| State | Visits (2019 = 100) | Electronic circulation (2019 = 100) |
| --- | ---: | ---: |
| Hawaii | 38.3 | 153.7 |
| California | 52.5 | 175.2 |
| Delaware | 57.5 | 151.8 |
| New Mexico | 57.7 | 142.9 |
| Arizona | 58.3 | 87.6 |
| Oregon | 58.9 | 158.1 |
| Michigan | 59.4 | 149.7 |
| Illinois | 59.8 | 151.3 |
| Washington | 59.8 | 146.7 |
| West Virginia | 60.4 | 141.9 |

## The two that fell on both

| State | Visits (2019 = 100) | Electronic circulation (2019 = 100) |
| --- | ---: | ---: |
| Arizona | 58.3 | 87.6 |
| Alaska | 72.0 | 92.2 |

## Reading the figures

The two measures are not interchangeable: a digital loan does not replace a visit for programs, computers or a place to sit. Fiscal years differ among states, and 2020 and 2021 include pandemic closures. The survey's public files include some estimated values where libraries did not report.

## Sources

Institute of Museum and Library Services, [Public Libraries Survey](https://www.imls.gov/research-evaluation/surveys/public-libraries-survey-pls), with data files for [fiscal 2019](https://www.imls.gov/sites/default/files/2021-05/pls_fy2019_csv.zip) and [fiscal 2023](https://www.imls.gov/sites/default/files/2025-08/pls_fy2023_csv.zip). State and national ratios are ours, leaving out territories.

**Rewritten December 23, 2026:** an earlier version said visits and electronic lending both fell in seven states. In all seven, electronic lending rose. The state figures had no source; this version is built from the survey files.`,
    tags: [
      "IMLS",
      "public libraries",
      "electronic circulation",
      "library visits",
      "Public Libraries Survey",
    ],
    format: "deep-dive",
    keyPoints: [
      "Library visits per resident were 38% lower in fiscal 2023 than in fiscal 2019",
      "Electronic circulation per resident was 53% higher",
      "Only Alaska and Arizona fell on both measures",
    ],
  },
  {
    id: "hospital-charity-care-versus-collection-suits-2026",
    slug: "hospital-charity-care-versus-collection-suits-2026",
    title: "Withdrawn: Hospital charity care versus collection suits",
    excerpt: "This article has been withdrawn. Its figures did not come from real records.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-25T19:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article reported findings from a panel of 28 nonprofit hospitals. The hospital names in its data were invented, and its charity-care figures and lawsuit counts were illustrative values, not figures taken from IRS filings or court records. The article did not say so. None of its numbers or conclusions should be cited.",
    },
  },
  {
    id: "cheap-metro-rent-convergence-2026",
    slug: "cheap-metro-rent-convergence-2026",
    title:
      "Charted: Rent Burden in Inland Metros Has Nearly Caught Up With the Coasts",
    excerpt:
      "The gap between the typical coastal and inland metro in this comparison shrank from 3.3 points in 2019 to 0.5 in 2024. The share of burdened renters rose in all 20.",
    category: "Real Estate",
    themeId: "rent-burden-acs",
    imageUrl:
      "/images/real-estate-cheap-metro-rent-convergence-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the share of cost-burdened renters in inland and coastal metros",
    publishedAt: "2026-08-25T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "cheap-metro-rent-convergence-2026",
    layout: "default",
    content: `In 2019, the typical coastal metro in this comparison had a larger share of cost-burdened renters than the typical inland one, by **3.3 percentage points**. By 2024 the gap was **0.5**. A renter household counts as cost-burdened when rent and utilities take 30% or more of its income.

The share rose in all 20 metros. It rose faster inland.

| Median of the group | 2019 | 2024 |
| --- | ---: | ---: |
| 12 inland metros | 46.0% | 51.3% |
| 8 coastal metros | 49.3% | 51.8% |

## Metro by metro

| Metro | Burdened 2019 | Burdened 2024 | Asking rent change |
| --- | ---: | ---: | ---: |
| Miami | 61.6% | 65.8% | 56.7% |
| Tampa | 52.6% | 61.2% | 56.1% |
| San Diego | 55.7% | 58.3% | 43.6% |
| Los Angeles | 56.0% | 57.3% | 29.3% |
| Atlanta | 49.4% | 56.1% | 40.1% |
| Phoenix | 46.6% | 54.0% | 46.6% |
| Nashville | 45.3% | 53.4% | 34.1% |
| Dallas | 46.9% | 52.5% | 29.9% |
| New York | 50.0% | 52.0% | 31.3% |
| Boston | 48.6% | 51.5% | 29.2% |
| Boise | 47.9% | 51.4% | 48.4% |
| Raleigh | 44.6% | 51.3% | 34.8% |
| Salt Lake City | 44.5% | 50.3% | 35.5% |
| Seattle | 47.3% | 50.3% | 27.4% |
| Charlotte | 45.0% | 49.9% | 39.6% |
| Austin | 46.9% | 49.7% | 21.6% |
| Kansas City | 43.4% | 48.5% | 42.0% |
| Washington, DC | 45.9% | 48.4% | 26.4% |
| San Francisco | 43.9% | 48.1% | 9.1% |
| Oklahoma City | 44.9% | 48.0% | 35.1% |

The last column is the change in Zillow's typical asking rent from January 2019 to December 2024. The median rise was 37.5% inland and 29.2% on the coast. Asking rents describe homes listed for rent, while the Census shares describe what tenants already pay, so the two need not move together.

## Limits

The 20 metros were chosen for this comparison and are not a national sample. Census figures are survey estimates with margins of error, so small differences between metros may not be real. Metro boundaries were revised between 2019 and 2024.

## Sources

[Census American Community Survey, table B25070](https://data.census.gov/table/ACSDT1Y2024.B25070), one-year estimates for 2019 and 2024. Shares leave out households for which the Census could not compute a ratio. [Zillow Observed Rent Index](https://www.zillow.com/research/data/).

**Rewritten December 23, 2026:** an earlier version overstated how much the gap had narrowed and showed metro figures that did not match Census or Zillow data.`,
    tags: [
      "rent burden",
      "ACS",
      "ZORI",
      "metros",
      "housing affordability",
      "remote work",
      "Sun Belt",
    ],
  },
  {
    id: "medical-collections-on-consumer-credit-reports-2026",
    slug: "medical-collections-on-consumer-credit-reports-2026",
    title: "Withdrawn: Medical collections on consumer credit reports",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-25T18:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article estimated most state figures instead of using the Urban Institute's published state table, and the estimates did not match it. For Wyoming it showed 4.7%; Urban reports 8.5%.",
    },
  },
  {
    id: "us-farmland-values-usda-nass-2026",
    slug: "us-farmland-values-usda-nass-2026",
    title:
      "Charted: Southern Plains Pasture and Lake States Cropland Rose Fastest in 2026",
    excerpt:
      "U.S. cropland reached $6,020 an acre and pasture $2,000, according to the USDA's annual survey.",
    category: "Food & Agriculture",
    themeId: "farmland-values-usda",
    imageUrl:
      "/images/food-agriculture-us-farmland-values-usda-nass-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the change in cropland values by region in 2026",
    publishedAt: "2026-08-25T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-farmland-values-usda-nass-2026",
    layout: "default",
    content: `U.S. cropland averaged **$6,020 an acre** in 2026, up 3.3% from 2025. Pasture averaged **$2,000**, up 4.2%, and all farm real estate **$4,500**, up 3.4%.

## Five years of national averages

| Year | Farm real estate | Cropland | Pasture |
| --- | ---: | ---: | ---: |
| 2022 | $3,720 | $4,940 | $1,630 |
| 2023 | $3,970 | $5,320 | $1,740 |
| 2024 | $4,170 | $5,570 | $1,830 |
| 2025 | $4,350 | $5,830 | $1,920 |
| 2026 | $4,500 | $6,020 | $2,000 |

## Change from 2025 to 2026 by region

| Region | Cropland | Pasture |
| --- | ---: | ---: |
| Lake States | 4.3% | 4.9% |
| Appalachian | 4.0% | 4.3% |
| Corn Belt | 3.8% | 3.5% |
| Southeast | 3.8% | 3.5% |
| Southern Plains | 3.4% | 5.3% |
| Northern Plains | 3.1% | 5.1% |
| Northeast | 2.9% | 2.9% |
| Delta States | 2.9% | 3.3% |
| Mountain | 2.5% | 3.1% |
| Pacific | 2.5% | 4.1% |

Lake States had the fastest rise in cropland values, at 4.3%. Southern Plains led for pasture, at 5.3%.

## What an acre costs

| Region, 2026 | Cropland | Pasture |
| --- | ---: | ---: |
| Pacific | $10,080 | $2,550 |
| Corn Belt | $9,280 | $3,230 |
| Northeast | $8,140 | $4,890 |
| Lake States | $7,240 | $2,970 |
| Appalachian | $6,190 | $4,880 |
| Southeast | $6,080 | $5,920 |
| Northern Plains | $4,350 | $1,640 |
| Delta States | $3,860 | $3,470 |
| Mountain | $2,880 | $973 |
| Southern Plains | $2,730 | $2,380 |

These are averages of landowners' and operators' estimates from the USDA's annual June survey, not sale prices. **Farm real estate** covers all farmland and buildings. All figures are in current dollars, not adjusted for inflation.

## Sources

USDA National Agricultural Statistics Service, [Land Values 2026 Summary](https://release.nass.usda.gov/reports/land0826.pdf).

**Updated and corrected December 23, 2026:** the post now uses the 2026 survey. An earlier version showed wrong national values for 2015 to 2020 and compared them with farm income and loan rate figures we could not check.`,
    tags: [
      "farmland values",
      "USDA NASS",
      "cropland",
      "pasture",
      "farm income",
      "interest rates",
      "agriculture",
    ],
  },
  {
    id: "job-switcher-premium-across-cohorts-2026",
    slug: "job-switcher-premium-across-cohorts-2026",
    title: "Withdrawn: The job-switcher wage premium across groups",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Labor & Skills",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-25T17:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's figures did not match the Atlanta Fed Wage Growth Tracker it cited. It put the March 2022 premium for job switchers at 2.6 points; the tracker shows 1.3.",
    },
  },
  {
    id: "cash-rents-versus-land-prices-by-state-2026",
    slug: "cash-rents-versus-land-prices-by-state-2026",
    title: "Withdrawn: cash rents and cropland values by state",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Food & Agriculture",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-25T16:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "We could not verify the state rent figures behind the ranking. Current official land values are in our farmland values article.",
    },
  },
  {
    id: "coverage-gaps-in-gig-and-small-firm-work-2026",
    slug: "coverage-gaps-in-gig-and-small-firm-work-2026",
    title:
      "Coverage Gaps in Gig and Small-Firm Work: A 38-Point Offer-Rate Divide",
    excerpt:
      "KFF 2025 firm offer rates run 97% at large employers versus 59% at small firms — a 38-point gap — while MEPS-IC enrollment and Fed SHED gig insurance show how payroll size and platform work reshape employer-coverage access.",
    category: "Health Economics",
    themeId: "coverage-gap-unwinding",
    imageUrl:
      "/images/health-economics-coverage-gaps-in-gig-and-small-firm-work-2026-hero.png",
    imageAlt:
      "Dark navy cinematic illustration of three unequal coverage pillars for gig, small-firm, and large-firm workers with a glowing offer-rate gap",
    publishedAt: "2026-08-25T16:00:00Z",
    featured: true,
    visualization: "coverage-gaps-in-gig-and-small-firm-work-2026",
    layout: "default",
    content: `U.S. health insurance still runs primarily through workplaces — but “workplace” is not a single door. A delivery courier on an app, a bookkeeper at a 20-person shop, and a benefits-eligible analyst at a 2,000-person firm sit in very different offer environments even when their take-home pay looks similar on paper. The core question for this desk is narrow and measurable: **how does employer-coverage access differ between gig workers, small-firm employees, and comparable large-firm staff?**

The short answer is an **offer-rate gap by firm type**. In the 2025 KFF Employer Health Benefits Survey, **97%** of large firms (200+ workers) offer health benefits to at least some employees, versus **59%** of small firms (10–199) — a **38 percentage-point** divide. Zoom into micro employers and the floor drops further: only **51%** of firms with 10–24 workers offer. On the worker side, AHRQ’s MEPS-Insurance Component (fielded by Census) shows private-sector enrollment at **26.8%** in firms under 50 employees versus **54.3%** in firms with 50 or more. Gig activity, measured in the Federal Reserve’s 2024 SHED, does not wipe out insurance entirely — **88%** of gig adults report some coverage — but employer-provided coverage often arrives from a *different* job or a spouse, not from the platform paying the gig.

The interactive dashboard above stacks the KFF offer ladder, MEPS enrollment paths, SHED gig insurance mixes, and the eligibility/take-up cascade that sits between “firm offers” and “worker is covered.” Toggle views and filters before treating any single percentage as the whole story.

## The firm offer ladder is steep before 200 workers

KFF’s 2025 sample covers firms with **10 or more** employees (the survey dropped the 3–9 cut this year). Among that universe, offer rates climb almost monotonically with size:

| Firm size (KFF 2025) | Share of firms offering health benefits |
| --- | ---: |
| 10–24 workers | 51% |
| 25–49 workers | 64% |
| 50–199 workers | 89% |
| 200–999 workers | 96% |
| 1,000+ workers | >99% |
| All small (10–199) | 59% |
| All large (200+) | 97% |

That table is the mechanical heart of the coverage gap. Most *firms* are small, so the employer-weighted offer rate for the whole sample is only **61%**. Most *workers*, however, work at larger employers: **91%** of workers are at a firm that offers health benefits to someone. The distribution produces a familiar paradox — headlines about “most employers don’t offer” can coexist with “most workers are at an offering firm” without contradiction.

Two caveats belong next to the ladder. First, firm-weighted and worker-weighted statistics answer different questions; quoting the 59% small-firm offer rate as if it were the experience of the median worker overstates how often payroll Americans meet a non-offering employer. Second, the 2025 frame excludes the tiniest shops (3–9), which historically offered at even lower rates — so the small-firm print is *higher* than older “3+ employee” vintages, not lower.

## Enrollment gaps survive even when a firm offers

Offer is only the first gate. KFF’s cascade among workers at offering firms shows **80%** eligibility, **76%** take-up among the eligible, and **61%** enrolled at offering firms — collapsing to **55%** of *all* workers covered by their own employer once non-offering firms are included. Part-time status, waiting periods, and temporary classifications punch holes in eligibility; premium contributions punch holes in take-up.

MEPS-IC makes the firm-size story concrete on the enrollment margin. In 2024, private-sector employees in establishments with fewer than 50 workers enrolled at **26.8%**, versus **54.3%** at establishments with 50 or more — a **27.5-point** enrollment gap that has been roughly stable since 2020. That is not the same cut as KFF’s 200-worker large-firm definition, and it should not be averaged with it. What it shows, independently, is that smaller payrolls deliver own-employer coverage to a minority of their workers even in an ESI-dominated system.

Contribution design reinforces the split. Among covered workers in 2025, **29%** at small firms were in plans requiring more than half of the family premium from the worker, versus **5%** at large firms. Small firms are also less likely to extend offers to part-time staff (**18%** of offering small firms vs **27%** of offering large firms). The gap is therefore not only “does a plan exist” but “can a low-hour or dependent-heavy worker afford to use it.”

## Gig work is a coverage channel problem, not a pure uninsured spike

SHED’s 2024 Employment and Gig Work chapter is the right instrument for platform and task-based work because it asks adults about *activities*, not just W-2 class of worker. Adults with any gig activity report **88%** with some health insurance versus **92%** among non-gig adults — a modest any-coverage gap. Employer-provided coverage sits at **53%** for gig adults and **56%** for non-gig adults. Those employer shares include coverage from another job or a spouse’s employer. In other words, gig work often sits *beside* traditional ESI rather than replacing it: **51%** of gig workers also hold a non-gig main job.

The platform cut is sharper. Among people doing short-term tasks found via an app or website, employer-provided coverage falls to **45%**, any insurance to **86%**, and **42%** say they wished they had health insurance from gig work (versus **28%** among all gig workers). Selling and renting activity looks closer to the non-gig insurance mix. The policy implication is segment-specific: broad “gig worker uninsured” slogans overstate the any-insurance shortfall and understate how dependent platform workers are on secondary ESI, Medicaid/Medicare (**35%** in the platform cut), or direct purchase.

Census CPS ASEC population anchors help keep scale honest. Employment-based coverage covered **53.7%** of the U.S. population in 2023; direct-purchase covered **10.2%**. Those are all-ages population rates, not worker rates, but they remind readers that ESI remains the modal private channel even as contingent and small-firm work rearrange who can reach it through their own paycheck.

## Three archetypes, three access stacks

Put the sources side by side without forcing a fake pooled sample:

1. **Platform / app gig (SHED).** Own-platform ESI is generally absent. Insurance, when present, leans on another job, a spouse, public coverage, or the individual market. Employer-provided share: **45%**. Wish-for-benefits intensity is highest here.
2. **Small-firm payroll (KFF + MEPS).** Firm offer is the binding constraint below ~50–200 workers. When offers exist, eligibility and family premium shares still bite. Own-employer enrollment (MEPS <50): **26.8%**.
3. **Large-firm payroll (KFF + MEPS).** Firm offer is near-universal (**96–99%** by size band). The remaining gaps are eligibility, take-up, and cost-sharing design — not whether a plan exists. Own-employer enrollment (MEPS 50+): **54.3%**.

The same adult can rotate across archetypes in a year — a construction tradesperson with seasonal W-2 weeks and weekend platform gigs is not a single row in any survey. That is why the dashboard separates panels instead of inventing a composite index.

## Why the offer-rate gap matters for Marketplace and public spillover

Coverage-gap conversations often start with Medicaid churn or Marketplace subsidy design. Firm-size and gig channels matter because they determine who *never enters* ESI in the first place. When small firms do not offer, workers spill into Medicaid (if eligible), Marketplace plans, spousal ESI, or uninsurance. When platforms do not sponsor benefits, the spillover looks similar — except hours and income volatility can make premium affordability worse even when a Marketplace plan is available.

ICHRA and other individual-coverage reimbursement arrangements appear in KFF as small but non-zero: **4%** of offering firms and **9%** of non-offering firms provide funds for non-group coverage. That is not yet a substitute for the large-firm group market, but it is the pressure valve small and non-offering employers talk about when premiums rise faster than wages. The offer-rate gap is upstream of those spillover markets: every percentage point of non-offering small firms expands the population negotiating coverage outside a W-2 group plan.

## Caveats and what this desk is not claiming

- **Survey frames differ.** KFF’s large/small cut is 200 workers; MEPS-IC’s is 50. SHED’s gig definition is activity-based and includes people with traditional main jobs. Do not average the 38-point KFF offer gap with the 27.5-point MEPS enrollment gap into a single “coverage gap” number.
- **Offer ≠ coverage.** A firm that offers to “some” workers may exclude part-time, temporary, or newly hired staff. Worker-level ACS/CPS class-of-worker crosstabs can diverge from establishment surveys for the same conceptual group.
- **SHED employer coverage is not platform-sponsored ESI.** The 53% employer-provided figure for gig adults is mostly traditional employment or spousal plans.
- **2025 KFF methods.** Dropping firms with 3–9 workers raises the overall firm offer rate relative to older vintages; year-over-year offer comparisons need the methods note.
- **No causal claim** that firm size *causes* coverage solely through preferences — industry mix, unionization, average wages, and state insurance rules co-move with size.

## What to watch next

Watch three prints together: KFF’s next firm offer ladder (especially the 10–24 band), MEPS-IC enrollment by the under-50 / 50+ cut, and SHED’s platform-task insurance rows. If micro-firm offer rates stagnate while platform task work grows as a primary earner activity, the ESI access stack thins at both the small-payroll and contingent margins even if national uninsured rates look stable. The offer-rate gap by firm type is the leading indicator; enrollment and gig insurance mixes are the lagging confirmation.
`,
    keyPoints: [
      "KFF 2025: 97% of large firms (200+) offer health benefits vs 59% of small firms (10–199) — a 38-point offer-rate gap",
      "MEPS-IC 2024 enrollment: 26.8% at firms under 50 employees vs 54.3% at firms with 50+",
      "SHED 2024: gig adults report 88% any insurance and 53% employer-provided coverage, often from another job or spouse — platform-task workers show weaker ESI and stronger benefit wishes",
    ],
    tags: [
      "employer-sponsored insurance",
      "gig work",
      "firm size",
      "health coverage gaps",
    ],
    format: "data-story",
  },
  {
    id: "survival-curves-of-pandemic-era-startups-2026",
    slug: "survival-curves-of-pandemic-era-startups-2026",
    title:
      "Charted: Firms Started in the First Pandemic Year Survived Less Often",
    excerpt:
      "65.6% of employer firms that appeared between April 2020 and March 2021 were still operating two years later, against 70.8% of the group a year earlier.",
    category: "Economics",
    themeId: "business-formation-applications",
    imageUrl:
      "/images/economics-survival-curves-of-pandemic-era-startups-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the two-year survival share of new U.S. employer firms by starting year",
    publishedAt: "2026-08-31T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "survival-curves-of-pandemic-era-startups-2026",
    layout: "default",
    content: `Of the American employer firms that first appeared between April 2020 and March 2021, **65.6%** were still operating two years later. For the group that appeared in the 12 months before the pandemic reached the United States, the figure was **70.8%**. We calculated these from the Census Bureau's Business Dynamics Statistics.

## Survival by starting year

Each year below runs from April to the following March, so "2021" means April 2020 to March 2021.

| Started in | New firms | After 1 year | After 2 years | After 3 years | After 5 years |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2015 | 421,155 | 78.5% | 68.8% | 61.8% | 51.6% |
| 2016 | 442,414 | 78.3% | 68.6% | 61.8% | 51.9% |
| 2017 | 439,859 | 78.3% | 69.1% | 61.7% | 53.6% |
| 2018 | 442,078 | 78.4% | 68.4% | 62.4% | 54.1% |
| 2019 | 453,027 | 77.2% | 69.4% | 64.5% | n/a |
| 2020 | 455,725 | 77.4% | 70.8% | 63.8% | n/a |
| 2021 | 485,256 | 75.4% | 65.6% | n/a | n/a |
| 2022 | 521,312 | 76.9% | n/a | n/a | n/a |
| 2023 | 508,777 | n/a | n/a | n/a | n/a |

The 75.4% one-year rate for the 2021 group was the lowest since the group that started in 2008, during the financial crisis, at 74.6%.

## More firms were started

The number of new employer firms rose from 455,725 in the 2020 group to 485,256 in 2021 and 521,312 in 2022.

## How to read this

The Census Bureau counts firms with paid employees each March and groups them by age. We divided the number of firms of a given age in a later year by the number of new firms in the starting year. Mergers and acquisitions can move firms between age groups, so treat these as close estimates and not as a tracked list of the same businesses. Firms with no employees are not counted. The latest year in this release is 2023.

## Source

U.S. Census Bureau, [Business Dynamics Statistics 2023, firm age table](https://www2.census.gov/programs-surveys/bds/tables/time-series/2023/bds2023_fa.csv).

**Rewritten December 23, 2026:** an earlier version showed survival at ages two to five and a ranking of industries that had been modeled rather than measured. It now uses counts from the Census Bureau.`,
  },
  {
    id: "credit-outcomes-of-gig-dependent-households-2026",
    slug: "credit-outcomes-of-gig-dependent-households-2026",
    title: "Withdrawn: Credit delinquency among gig-dependent households",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Consumer Finance",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-25T21:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "None of the cited sources measures loan delinquency by gig work, so the comparison at the center of the article had no basis.",
    },
  },
  {
    id: "remote-sales-tax-collection-after-wayfair-2026",
    slug: "remote-sales-tax-collection-after-wayfair-2026",
    title: "Withdrawn: Sales tax from remote sellers after the Wayfair ruling",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-31T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "No source publishes the state figures the article showed. Its totals implied far more sales tax than the Census Bureau reports for the same states.",
    },
  },
  {
    id: "health-insurance-coverage-gaps-census-2026",
    slug: "health-insurance-coverage-gaps-census-2026",
    title:
      "Charted: 21.8% of Working-Age Texans Had No Health Insurance in 2025, Against 3.9% in Massachusetts",
    excerpt:
      "Nationally it was 11.8% of adults aged 19 to 64. States that have not expanded Medicaid averaged 16.9%, against 9.8% in those that have.",
    category: "Health Economics",
    themeId: "medicaid-coverage-unwinding",
    imageUrl:
      "/images/health-economics-health-insurance-coverage-gaps-census-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the states with the highest share of uninsured working-age adults",
    publishedAt: "2026-08-25T20:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "health-insurance-coverage-gaps-census-2026",
    layout: "default",
    content: `In 2025, **11.8%** of U.S. adults aged 19 to 64 had no health insurance. The share was **21.8% in Texas** and **3.9% in Massachusetts**, according to the Census Bureau's American Community Survey.

## Where the uninsured share is highest

| State | Uninsured, ages 19 to 64, 2025 |
| --- | ---: |
| Texas | 21.8% |
| Alaska | 17.4% |
| Oklahoma | 17.2% |
| Georgia | 16.4% |
| Arizona | 16.2% |
| Nevada | 16.1% |
| New Mexico | 16.1% |
| Mississippi | 15.4% |
| Florida | 15.1% |
| Montana | 15.0% |
| South Carolina | 15.0% |
| Tennessee | 14.4% |

Seventeen states had rates above the national figure by a statistically meaningful margin. Nine of those had not expanded Medicaid.

## Where it is lowest

| State or district | Uninsured, ages 19 to 64, 2025 |
| --- | ---: |
| Massachusetts | 3.9% |
| District of Columbia | 4.7% |
| Hawaii | 5.9% |
| Vermont | 6.0% |
| Rhode Island | 6.2% |
| New York | 6.7% |
| New Hampshire | 7.7% |
| Minnesota | 7.8% |
| Oregon | 8.0% |
| Michigan | 8.0% |

## Medicaid expansion

Ten states have not expanded Medicaid to more low-income adults under the Affordable Care Act. Their average uninsured rate for working-age adults was **16.9%**, against **9.8%** in states that expanded. The comparison does not isolate the effect of expansion, since states differ in income, jobs and other ways.

## The year before

The national rate for this age group rose from 11.0% in 2023 to 11.3% in 2024. The Census Bureau changed its insurance question and processing in 2025 and advises care in comparing 2025 with earlier years, so we do not draw a line from 2024 to 2025.

## Sources

U.S. Census Bureau, [Health Insurance Coverage by State: 2025](https://www2.census.gov/library/publications/2026/demo/acsbr-027.pdf) and [the 2024 edition](https://www2.census.gov/library/publications/2025/demo/acsbr-024.pdf).

**Updated and corrected December 23, 2026:** the post now uses 2025 data. An earlier version said 18 states had seen increases when the count was 17 states and the District of Columbia, and it had some headcounts, age figures and yearly values wrong.`,
  },
  {
    id: "state-sales-tax-base-erosion-2026",
    slug: "state-sales-tax-base-erosion-2026",
    title: "Withdrawn: State sales tax bases and the service economy",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-30T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's counts of services taxed by each state did not match the Federation of Tax Administrators table it cited (for North Carolina it said 30; the table says 62), and its headline shares had no stated method.",
    },
  },
  {
    id: "high-propensity-applications-vs-employer-firms-2026",
    slug: "high-propensity-applications-vs-employer-firms-2026",
    title:
      "Charted: Likely-Employer Business Applications Outnumbered New Employers 4.5 to 1",
    excerpt:
      "The ratio for 2020 to 2022 ranged from 2.87 in Idaho to 7.74 in Mississippi among 40 states.",
    category: "Economics",
    themeId: "business-formation-applications",
    imageUrl:
      "/images/economics-high-propensity-applications-vs-employer-firms-2026-v2-hero.png",
    imageAlt:
      "Bar chart of business applications per new employer by state",
    publishedAt: "2026-08-25T15:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "high-propensity-applications-vs-employer-firms-2026",
    layout: "default",
    content: `From 2020 through 2022, Americans filed **5,070,913** business applications that the Census Bureau rates as likely to lead to a payroll. **1,130,127** new employer businesses formed within two years of filing, counting all applications from those years. That is **4.49 likely-employer applications for each new employer**.

This is a ratio, not a success rate. The new employers can come from any application, not only the likely ones.

## Where the ratio is highest

| State | Likely-employer applications per new employer |
| --- | ---: |
| Mississippi | 7.74 |
| Delaware | 6.72 |
| Louisiana | 6.67 |
| Georgia | 6.35 |
| Maryland | 6.02 |
| Florida | 5.96 |
| Illinois | 5.64 |
| Michigan | 5.13 |
| New York | 5.08 |
| Ohio | 5.07 |
| Alabama | 4.7 |
| Tennessee | 4.64 |

## Where it is lowest

| State | Likely-employer applications per new employer |
| --- | ---: |
| Idaho | 2.87 |
| Nebraska | 2.91 |
| Oregon | 2.95 |
| Montana | 2.98 |
| Washington | 3.0 |
| Utah | 3.16 |
| Iowa | 3.23 |
| Kansas | 3.52 |
| Massachusetts | 3.59 |
| California | 3.74 |
| Minnesota | 3.82 |
| Missouri | 3.83 |

The median of the 40 states we could calculate is 4.27. The other states and the District of Columbia have months withheld in the Census file, so we left them out.

## Source

U.S. Census Bureau, [Business Formation Statistics, monthly data](https://www.census.gov/econ/bfs/csv/bfs_monthly.csv). Figures are not seasonally adjusted, and the ratios are our calculation.

**Corrected December 23, 2026:** an earlier version used older figures, included a year of projections and ranked a state whose value cannot be reproduced.`,
    keyPoints: [
      "5,070,913 likely-employer applications and 1,130,127 new employers, 2020 to 2022",
      "That is 4.49 applications for each new employer",
      "Mississippi had the highest ratio, 7.74; Idaho the lowest, 2.87",
      "40 states have complete data",
    ],
    tags: [
      "business-formation",
      "census-bfs",
      "entrepreneurship",
      "employer-firms",
    ],
    format: "data-story",
  },
  {
    id: "uninsurance-by-state-after-medicaid-unwinding-2026",
    slug: "uninsurance-by-state-after-medicaid-unwinding-2026",
    title: "Withdrawn: Uninsurance by state after the Medicaid unwinding",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's state uninsured rates did not match the Census American Community Survey it cited. It showed Mississippi's under-65 rate rising by 1.3 points, while the survey shows it falling by about 1.4 points. Its headline conclusion does not hold.",
    },
  },
  {
    id: "cropland-values-versus-farm-incomes-2026",
    slug: "cropland-values-versus-farm-incomes-2026",
    title:
      "Charted: Cropland Hit $6,020 an Acre While Farm Income Is Forecast 21% Below Its 2022 Peak",
    excerpt:
      "U.S. cropland values rose again in 2026. Net farm income is forecast at $143.6 billion, against $182.0 billion in 2022.",
    category: "Food & Agriculture",
    themeId: "farmland-values-usda",
    imageUrl:
      "/images/food-agriculture-cropland-values-versus-farm-incomes-2026-v2-hero.png",
    imageAlt:
      "Bar chart of U.S. cropland value per acre by year",
    publishedAt: "2026-08-25T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "cropland-values-versus-farm-incomes-2026",
    layout: "default",
    content: `U.S. cropland averaged **$6,020 an acre** in 2026, up 3.3% from 2025 and 21.9% from 2022. **Net farm income**, what farming earns after expenses, is forecast at **$143.6 billion** for 2026, **21% below** its 2022 peak of $182.0 billion.

## Land and income, nationally

| Year | Cropland, $ per acre | Net farm income, $ billion |
| --- | ---: | ---: |
| 2021 | $4,350 | 146.4 |
| 2022 | $4,940 | 182.0 |
| 2023 | $5,320 | 146.7 |
| 2024 | $5,570 | 128.1 |
| 2025 | $5,830 | 162.8 |
| 2026 | $6,020 | 143.6 (forecast) |

Income in 2025 was $162.8 billion, 11% below 2022. Figures are in current dollars.

## By region, 2021 to 2025

| Region | Change in cropland value | Change in net farm income |
| --- | ---: | ---: |
| Corn Belt | +32.8% | -17.4% |
| Lake States | +39.6% | -6.7% |
| Appalachian | +35.8% | -8.6% |
| Northern Plains | +46.0% | +4.8% |
| Northeast | +20.9% | -8.3% |
| Delta States | +19.4% | -0.0% |
| Southeast | +33.5% | +42.7% |
| Pacific | +21.5% | +34.6% |
| Southern Plains | +34.7% | +67.4% |
| Mountain | +27.1% | +71.5% |

The gap was widest where the list starts. In the Corn Belt, cropland rose 32.8% while net farm income fell 17.4%. Regional income is our sum of state figures, and one year of weather or prices can swing it sharply.

Land prices reflect more than one year's farm income, including expected future returns and demand from buyers with other uses in mind. A gap between the two does not by itself show that land is overpriced.

## Sources

USDA National Agricultural Statistics Service, [Land Values 2026 summary](https://release.nass.usda.gov/reports/land0826.pdf) and [2025 summary](https://release.nass.usda.gov/reports/land0825.pdf). USDA Economic Research Service, [farm income and wealth statistics](https://www.ers.usda.gov/data-products/farm-income-and-wealth-statistics), December 2, 2026 release.

**Corrected December 23, 2026:** an earlier version showed wrong net farm income figures for every year and a regional comparison that had no source.`,
  },
  {
    id: "investor-home-purchases-vs-first-time-buyers-2026",
    slug: "investor-home-purchases-vs-first-time-buyers-2026",
    title: "Withdrawn: Investor home purchases versus first-time buyers",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Real Estate",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-28T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The first-time buyer and investor shares for individual metro areas were not real, and the national figures we showed did not match the published data.",
    },
  },
  {
    id: "state-sales-tax-bases-vs-the-service-economy-2026",
    slug: "state-sales-tax-bases-vs-the-service-economy-2026",
    title:
      "Charted: Washington Taxes 167 Kinds of Services. Virginia Taxes 17.",
    excerpt:
      "The middle state taxed 63 of 176 services in the latest national survey, while services have grown to 68.9% of consumer spending.",
    category: "Economics",
    themeId: "sales-tax-base-erosion",
    imageUrl:
      "/images/economics-state-sales-tax-bases-vs-the-service-economy-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the number of services each state taxes",
    publishedAt: "2026-08-29T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "state-sales-tax-bases-vs-the-service-economy-2026",
    layout: "default",
    content: `Washington's sales tax reached **167 of 176 services** in the last national survey; Virginia's reached **17**. The middle state among the 45 with a sales tax, plus the District of Columbia, taxed **63**.

## Spending has moved to services

| Year | Goods, % of consumer spending | Services, % |
| --- | ---: | ---: |
| 1970 | 49.3 | 50.7 |
| 1980 | 45.7 | 54.3 |
| 1990 | 39.2 | 60.8 |
| 2000 | 36.3 | 63.7 |
| 2010 | 32.3 | 67.7 |
| 2019 | 31.4 | 68.6 |
| 2025 | 31.1 | 68.9 |

Services made up **68.9%** of U.S. consumer spending in 2025. A sales tax built mainly around goods therefore covers a shrinking part of what people buy.

## Which states tax the most services

| State | Services taxed, of 176 |
| --- | ---: |
| Hawaii | 167 |
| Washington | 167 |
| New Mexico | 164 |
| South Dakota | 152 |
| West Virginia | 115 |
| Connecticut | 99 |
| District of Columbia | 91 |
| Texas | 90 |
| Iowa | 89 |
| Ohio | 86 |

## Which tax the fewest

| State or district | Services taxed, of 176 |
| --- | ---: |
| Virginia | 17 |
| Massachusetts | 19 |
| Colorado | 19 |
| Nevada | 21 |
| California | 21 |
| North Dakota | 22 |
| Missouri | 24 |
| Michigan | 27 |
| Illinois | 29 |
| Idaho | 30 |

## Where the sales tax matters most

| State | General sales tax, % of state tax revenue, FY2025 | Services taxed |
| --- | ---: | ---: |
| Florida | 62.9 | 69 |
| Texas | 62.8 | 90 |
| South Dakota | 61.6 | 152 |
| Washington | 59.4 | 167 |
| Tennessee | 57.5 | 76 |
| Nevada | 52.4 | 21 |
| Arizona | 50.7 | 60 |
| Mississippi | 49.4 | 79 |
| Hawaii | 44.9 | 167 |
| Ohio | 42.6 | 86 |

A count of services is not the same as the share of spending that is taxed. A state may tax many small services and exempt large ones. The service counts come from a **2017** survey, the latest the Federation of Tax Administrators lists, so laws may have changed since. A few states did not respond, and the survey shows their 2007 answers.

## Sources

Federation of Tax Administrators, [state taxation of services, 2017](https://taxadmin.org/state-taxation-of-services-by-category-2017/). U.S. Census Bureau, [State Tax Collections, fiscal year 2025](https://www2.census.gov/programs-surveys/stc/datasets/2025/FY2025-Flat-File.txt). Bureau of Economic Analysis, [national income and product accounts data](https://apps.bea.gov/national/Release/TXT/NipaDataA.txt).

**Rewritten December 23, 2026:** an earlier version said the middle state taxed 40 services when it was 63, gave a share of spending left untaxed that had no source and had many state revenue shares wrong.`,
  },
  {
    id: "platform-earnings-swings-and-household-reliance-2026",
    slug: "platform-earnings-swings-and-household-reliance-2026",
    title:
      "Charted: How Much Gig Platform Workers Relied on the Apps for Income",
    excerpt:
      "Bank records from 2012 to 2015 show one in four active labor platform workers got most of their income from the apps. A 2024 Federal Reserve survey adds how gig workers feel about it.",
    category: "Consumer Finance",
    themeId: "gig-income-volatility",
    imageUrl:
      "/images/consumer-finance-platform-earnings-swings-and-household-reliance-2026-v2-hero.png",
    imageAlt:
      "Bar chart of how much labor platform workers relied on platform income",
    publishedAt: "2026-08-25T16:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "platform-earnings-swings-and-household-reliance-2026",
    layout: "default",
    content: `In September 2015, **one in four** people earning money through labor platforms that month got more than **75%** of their income from them. For most of the others it was a side source. The figures come from Chase bank records studied by the JPMorgan Chase Institute, and they are now more than a decade old.

Labor platforms pay for work, such as driving or delivery. Capital platforms pay for selling goods or renting out property.

## How often the money arrived

After first joining, labor platform participants were paid in **56%** of months, averaging $533 when they were. That was 33% of their income in those months. Capital platform participants were paid in 32% of months, averaging $314, or 20% of income.

## How much people relied on it

Share of platform income in total income, among participants active in September 2015:

| Platform income as share of total | Labor platforms | Capital platforms |
| --- | ---: | ---: |
| Under 25% of income | 54% | 75% |
| 25% to 50% | 13% | 6% |
| 50% to 75% | 8% | 2% |
| Over 75% | 25% | 17% |

Income swung widely even without platforms. Across the institute's sample, total income changed by an average of 40% from one month to the next.

## What gig workers said in 2024

The Federal Reserve's household survey found that 20% of adults had done some gig activity and 4% had done short tasks found through an app or website. Only 21% of those who did gig work called it their main job.

| Agreed with the statement | App task workers | All gig workers |
| --- | ---: | ---: |
| I am my own boss | 61% | 61% |
| Flexible hours | 78% | 55% |
| Wish pay were steadier | 61% | 49% |
| Work-life balance | 52% | 35% |
| Need it to make ends meet | 41% | 31% |
| Wish I got benefits | 42% | 28% |

The survey and the bank records measure different groups in different ways, so they should not be read as a trend.

## Sources

[JPMorgan Chase Institute, Paychecks, Paydays, and the Online Platform Economy](https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/institute/pdf/jpmc-institute-volatility-2-report.pdf); [Federal Reserve, employment and gig work in 2024](https://www.federalreserve.gov/publications/2025-economic-well-being-of-us-households-in-2024-employment-and-gig-work.htm).

**Corrected December 23, 2026:** an earlier version showed pandemic-era series that we had read or estimated ourselves and could not verify, and two reliance figures that were wrong. The series have been removed and the figures corrected.`,
  },
  {
    id: "real-wage-growth-by-wage-quintile-2026",
    slug: "real-wage-growth-by-wage-quintile-2026",
    title:
      "Charted: The Lowest-Paid Workers No Longer Get the Biggest Raises",
    excerpt:
      "In the year to June 2026, raises after inflation were under 1% in every wage group, and the lowest-paid quarter trailed at 0.5%.",
    category: "Labor & Skills",
    themeId: "wage-growth-distribution",
    imageUrl:
      "/images/labor-skills-real-wage-growth-by-wage-quintile-2026-v2-hero.png",
    imageAlt:
      "Line chart of pay raises after inflation for four wage groups",
    publishedAt: "2026-08-25T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "real-wage-growth-by-wage-quintile-2026",
    layout: "default",
    content: `In the 12 months to June 2026, typical pay raises beat inflation by **less than 1 percentage point** in every quarter of the wage scale. The lowest-paid group, which had gained the most in the years around the pandemic, came last at **0.5%**.

## Where things stand

| Wage group | Median pay raise, % | After inflation, % |
| --- | ---: | ---: |
| Lowest paid quarter | 3.6 | 0.5 |
| Second quarter | 4 | 0.9 |
| Third quarter | 3.9 | 0.8 |
| Highest paid quarter | 3.8 | 0.7 |

## How it changed

| 12 months to June | Lowest paid | Second | Third | Highest paid | Inflation |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2020 | 2.9 | 2.0 | 1.9 | 1.6 | 1.57 |
| 2021 | 2.0 | 1.0 | 1.0 | 0.6 | 2.3 |
| 2022 | 0.2 | -0.8 | -2.4 | -3.1 | 7.16 |
| 2023 | 0.2 | 0.3 | -0.5 | -0.7 | 6.31 |
| 2024 | 1.9 | 1.7 | 1.8 | 1.4 | 3.3 |
| 2025 | 0.9 | 1.7 | 1.7 | 2.1 | 2.64 |
| 2026 | 0.5 | 0.9 | 0.8 | 0.7 | 3.07 |

Raises after inflation are in percent. In 2022, when inflation averaged 7.16%, only the lowest-paid group stayed ahead.

## How we calculated this

The Federal Reserve Bank of Atlanta follows the same people a year apart and reports the **median** change in their hourly wage, averaged over 12 months, for four wage groups. We adjusted each figure for average consumer price inflation over the same 12 months. This is our own approximation, not a published measure.

Because it tracks individuals, it includes the raises people get as they gain experience. It is not the change in the wage level of a group, and it leaves out people who were not working in both years.

## Sources

Federal Reserve Bank of Atlanta, [Wage Growth Tracker data](https://www.atlantafed.org/-/media/Project/Atlanta/FRBA/Documents/research-and-data/data/wage-growth-tracker/wage-growth-data.xlsx). Consumer price index from the U.S. Treasury's [reference index for inflation-protected securities](https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/od/tips_cpi_data_detail).

**Rewritten December 23, 2026:** an earlier version showed five wage groups. The source publishes four, and the five-way split was modeled, not measured.`,
  },
  {
    id: "rent-burden-share-of-renter-income-2026",
    slug: "rent-burden-share-of-renter-income-2026",
    title:
      "Charted: Half of U.S. Renters Spend Over 30% of Income on Housing. Which Metros Are Worst?",
    excerpt:
      "49.4% of renter households were cost-burdened in 2024. Among large metros, Miami was highest at 63.3%.",
    category: "Real Estate",
    themeId: "rent-burden-acs",
    imageUrl:
      "/images/real-estate-rent-burden-share-of-renter-income-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the share of cost-burdened renters by metro area in 2024",
    publishedAt: "2026-08-29T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "rent-burden-share-of-renter-income-2026",
    layout: "default",
    content: `In 2024, **49.4%** of U.S. renter households, or **22.7 million**, spent more than 30% of their income on rent and utilities, according to the Harvard Joint Center for Housing Studies. About **12.1 million** (26.2% of renters) spent more than half.

## The metros where the share is highest

Among the 100 metros with the most renter households, these ten had the highest share of cost-burdened renters.

| Metro area | 2019 | 2024 |
| --- | ---: | ---: |
| Miami, FL | 60.2% | 63.3% |
| Orlando, FL | 53.9% | 60.2% |
| Las Vegas, NV | 52.6% | 59.6% |
| Tampa, FL | 50.7% | 59.0% |
| North Port, FL | 52.0% | 58.8% |
| Deltona, FL | 54.7% | 58.7% |
| Riverside, CA | 53.8% | 58.0% |
| New Orleans, LA | 49.3% | 56.7% |
| San Diego, CA | 54.6% | 56.7% |
| Fresno, CA | 53.3% | 56.5% |

48 of the 100 were above 50%, and 88 of the 100 had a higher share in 2024 than in 2019. The lowest was Des Moines, IA, at 39.2%.

## The squeeze has moved up the income scale

| Household income | 2001 | 2019 | 2024 |
| --- | ---: | ---: | ---: |
| Under $15,000 | 82.4% | 83.6% | 85.4% |
| $15,000–29,999 | 75.2% | 80.5% | 80.7% |
| $30,000–44,999 | 57.3% | 68.5% | 72.2% |
| $45,000–74,999 | 24.4% | 39.2% | 48.7% |
| $75,000 and Over | 5.2% | 9.8% | 13.9% |

Among renters earning $45,000 to $74,999, the burdened share went from 24.4% in 2001 to 48.7% in 2024.

## How to read the numbers

A household is **cost-burdened** when housing takes more than 30% of its income, and **severely** burdened above 50%. Households with no income or negative income count as severely burdened. Those paying no cash rent count as not burdened. The figures come from the Census Bureau's American Community Survey.

## Sources

Harvard Joint Center for Housing Studies, [America's Rental Housing 2026, appendix tables](https://www.jchs.harvard.edu/sites/default/files/interactive-item/files/Harvard_JCHS_Americas_Rental_Housing_2026_Appendix_Tables.xlsx).

**Corrected December 23, 2026:** an earlier version used 2023 data where 2024 was available, and showed 2015 metro figures, renter counts and severe-burden shares for many metros that had no source.`,
    keyPoints: [
      "49.4% of U.S. renter households, or 22.7 million, spent more than 30% of income on rent and utilities in 2024",
      "Miami (63.3%), Orlando (60.2%) and Las Vegas (59.6%) led the 100 largest metros",
      "88 of the 100 largest metros had a higher burdened share in 2024 than in 2019",
      "Among renters earning $45,000 to $74,999, the share rose from 24.4% in 2001 to 48.7% in 2024",
    ],
    tags: [
      "rent burden",
      "ACS",
      "JCHS",
      "housing affordability",
      "metros",
    ],
    format: "data-story",
  },
  {
    id: "rural-hospital-closures-and-drive-times-2026",
    slug: "rural-hospital-closures-and-drive-times-2026",
    title: "Withdrawn: Rural hospital closures and drive times",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-28T14:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's yearly closure counts did not match the Sheps Center list it cited, some county rows were placeholders rather than real hospitals, and the added drive times had no calculation behind them.",
    },
  },
  {
    id: "newspaper-employment-vs-hedge-fund-ownership-2026",
    slug: "newspaper-employment-vs-hedge-fund-ownership-2026",
    title: "Withdrawn: Newspaper employment and hedge fund ownership",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Politics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-24T18:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article listed newspapers under the wrong owners. For example, it showed the daily paper of New Castle County, Delaware, as owned by Alden's MediaNews; The News Journal is owned by Gannett. No claim the article made about ownership or related job cuts should be relied on.",
    },
  },
  {
    id: "subsidy-cost-per-converted-apartment-2026",
    slug: "subsidy-cost-per-converted-apartment-2026",
    title:
      "Charted: New York's Office Conversion Tax Break Is Worth About $386,000 per Apartment",
    excerpt:
      "The city's Comptroller values the exemptions at $5.6 billion over about 14,500 homes. Calgary and Washington support conversions in different ways.",
    category: "Real Estate",
    themeId: "office-conversions",
    imageUrl:
      "/images/real-estate-subsidy-cost-per-converted-apartment-2026-v2-hero.png",
    imageAlt:
      "Bar chart of New York's public cost per converted apartment",
    publishedAt: "2026-08-24T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "subsidy-cost-per-converted-apartment-2026",
    layout: "default",
    content: `New York City's tax break for turning offices into apartments is worth about **$386,000 per apartment** in today's money, by our division of figures from the City Comptroller. Calgary and Washington, D.C. support conversions in ways that cannot be reduced to a matching number.

## New York: a long tax exemption

The Comptroller estimated that projects starting by June 2026 could create about **14,500 apartments**, about 3,600 of them income-restricted. The exemptions on them are worth **$5.6 billion** in present value. Compared with what would happen without the program, the city would collect **$5.1 billion** less in property tax.

Dividing gives about $386,000 per apartment for the exemptions, and about **$1.4 million per income-restricted apartment** for the lost revenue. The second figure assigns the whole loss to those units. The Comptroller attributes more than 80% of it to their rent discounts.

| Period, for projects starting by June 2026 | Share of property tax exempted |
| --- | ---: |
| Construction, up to three years | 100% |
| Years 1 to 30 | 90% |
| Years 31 to 35 | 80% falling to 40% |

## Calgary: a grant per square foot

Calgary pays up to **C$75 per square foot** of office space converted to homes. At the time of its latest release, the program supported 21 conversions covering 2.68 million square feet and creating 2,655 homes, alongside 226 hotel rooms. Because the grant money covers hotel and other space too, we do not divide it by the number of homes.

## Washington, D.C.: a yearly cap

The district offers a 20-year tax abatement, limited by a cap on the total given up each year.

| Fiscal year | Cap, US$ millions |
| --- | ---: |
| FY24 to 26, total | 2.5 |
| FY27 | 6.8 |
| FY28 | 41.0 |
| FY29 | 42.6 |

The cap rises 4% a year after FY28. It is an **annual** amount, not the cost of the whole program, so it should not be divided by the number of homes and compared with New York's figure.

## Sources

Office of the New York City Comptroller, [The economics of office-to-residential conversions](https://comptroller.nyc.gov/wp-content/uploads/documents/fn_economics_conversions_july.pdf). Washington, D.C. Office of the Deputy Mayor for Planning and Economic Development, [Housing in Downtown program launch](https://dmped.dc.gov/sites/default/files/dc/sites/dmped/page_content/attachments/Housing%20in%20Downtown_DMPED%20March%202024_Launch.pdf). City of Calgary, [news release on office conversions](https://newsroom.calgary.ca/nine-new-office-conversions-build-on-a-momentous-year-of-downtown-transformation/).

**Corrected December 23, 2026:** an earlier version put Washington's cost at about $5,000 per apartment by treating one year's cap as the total, gave Calgary per-home costs that included hotel space, showed the wrong phase-out years for New York and used construction cost benchmarks with no source.`,
  },
  {
    id: "catalogued-orbital-debris-growth-2026",
    slug: "catalogued-orbital-debris-growth-2026",
    title:
      "Charted: 17,641 of the 35,444 Cataloged Objects in Orbit Are Working Satellites",
    excerpt:
      "About 50% of the objects in the public orbit catalog are working satellites. Debris is most crowded well above the heights where most of them fly.",
    category: "Technology",
    themeId: "orbital-space",
    imageUrl:
      "/images/technology-catalogued-orbital-debris-growth-2026-v2-hero.png",
    imageAlt:
      "Bar chart of cataloged objects in orbit by type",
    publishedAt: "2026-08-24T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "catalogued-orbital-debris-growth-2026",
    layout: "default",
    content: `The public catalog of objects in Earth orbit listed **35,444** of them when we downloaded it on December 23, 2026. **17,641**, or 50%, were satellites marked as working. The rest is debris, dead satellites and spent rocket stages.

## What is up there

| Type | Objects in orbit |
| --- | ---: |
| Working satellites | 17,641 |
| Debris | 12,525 |
| Dead satellites | 2,960 |
| Rocket bodies | 2,310 |
| Unidentified | 8 |

"Working" here means a satellite that CelesTrak marks as operational, partly operational, on standby, spare or on an extended mission.

## Where it is

| Orbit | Objects |
| --- | ---: |
| Low Earth orbit | 29,254 |
| Elliptical and other | 3,795 |
| Medium orbit | 1,170 |
| Geostationary | 892 |

Within low Earth orbit, the two groups sit at different heights. Working satellites are most numerous between 400 and 500 kilometers, with 10,468. Everything else is most numerous between 800 and 900 kilometers, with 2,771.

## What the catalog leaves out

The catalog holds objects large enough to be tracked and whose records are published. Much smaller debris is not in it. The European Space Agency's [2025 environment report](https://www.esa.int/Space_Safety/Space_Debris/ESA_Space_Environment_Report_2025) counted about 40,000 tracked objects, including some that are not in this public list, and estimated more than 1.2 million pieces larger than one centimeter. This article shows a single snapshot, not a trend.

## Sources

[CelesTrak satellite catalog](https://celestrak.org/pub/satcat.csv). Height is the average of each object's highest and lowest points.

**Rewritten December 23, 2026:** an earlier version showed yearly counts, altitude figures and a class breakdown that no source had published. They have been removed.`,
  },
  {
    id: "oecd-strike-days-per-1-000-employees-2026",
    slug: "oecd-strike-days-per-1-000-employees-2026",
    title:
      "Charted: Where Strikes Cost the Most Working Days",
    excerpt:
      "Canada lost 376 days per 1,000 workers in 2023 while Sweden lost about one. The U.S. rate for large strikes spiked in 2023 and fell back in 2024.",
    category: "Economics",
    themeId: "organized-labor",
    imageUrl:
      "/images/economics-oecd-strike-days-per-1-000-employees-2026-v2-hero.png",
    imageAlt:
      "Bar chart of days not worked because of strikes per 1,000 workers by country",
    publishedAt: "2026-08-27T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "oecd-strike-days-per-1-000-employees-2026",
    layout: "default",
    content: `Canada lost **376 days of work per 1,000 workers** to strikes and lockouts in 2023, and Finland **368** in 2022, according to the International Labour Organization's database. Sweden lost about one.

## Latest year for each country

| Country and latest year | Days not worked per 1,000 workers |
| --- | ---: |
| Canada (2023) | 375.9 |
| Chile (2024) | 173.5 |
| Hungary (2024) | 164.0 |
| France (2022) | 99.0 |
| Finland (2024) | 82.1 |
| Spain (2024) | 32.5 |
| United Kingdom (2024) | 22.7 |
| South Korea (2024) | 21.0 |
| Lithuania (2023) | 20.9 |
| Portugal (2022) | 16.2 |
| Germany (2024) | 12.0 |
| Norway (2024) | 10.9 |
| Australia (2024) | 10.5 |
| Israel (2023) | 3.4 |
| Sweden (2023) | 0.8 |
| Switzerland (2024) | 0.8 |
| Poland (2024) | 0.2 |
| Latvia (2024) | 0.0 |
| Slovakia (2024) | 0.0 |

The latest year differs from country to country, shown in brackets, so this is not a single-year ranking. One large dispute can move a country's figure many times over.

## The United States

| Year | Days idle per 1,000 nonfarm employees |
| --- | ---: |
| 2015 | 5.2 |
| 2016 | 10.7 |
| 2017 | 3.0 |
| 2018 | 18.9 |
| 2019 | 21.5 |
| 2020 | 6.8 |
| 2021 | 10.6 |
| 2022 | 14.4 |
| 2023 | 107.0 |
| 2024 | 21.3 |

We calculated the U.S. rate from Bureau of Labor Statistics figures on **stoppages involving 1,000 or more workers**, divided by nonfarm payroll employment. It leaves out smaller strikes, so it is not directly comparable with the other countries, and it is not in the ranking. It rose to 107 in 2023 and fell to 21 in 2024.

## How to read the numbers

National statistics offices differ in which disputes they count. Some exclude small strikes or certain sectors. Gaps in a country's series mean no figure is in the database, not that there were no strikes.

## Sources

International Labour Organization, ILOSTAT, [days not worked due to strikes and lockouts](https://rplumber.ilo.org/data/indicator/?id=STR_DAYS_ECO_RT_A&format=.csv). U.S. Bureau of Labor Statistics work stoppage and employment series, [retrieved through DBnomics](https://db.nomics.world/BLS/ws).

**Corrected December 23, 2026:** an earlier version had wrong U.S. figures for several years, including 12 instead of 21 for 2024, wrong averages for Poland and Latvia, and averages for Denmark and Belgium that the source does not contain.`,
  },
  {
    id: "trade-wages-versus-college-majors-2026",
    slug: "trade-wages-versus-college-majors-2026",
    title:
      "Charted: By Ages 35 to 45, Biology Graduates Out-Earn Electricians by About $10,900",
    excerpt:
      "Census survey data show the two nearly level at ages 22 to 27. By 35 to 45 the median biology graduate earned $83,958 and the median electrician $73,098.",
    category: "Labor & Skills",
    themeId: "skilled-trades-aging",
    imageUrl:
      "/images/labor-skills-trade-wages-versus-college-majors-2026-v2-hero.png",
    imageAlt:
      "Bar chart of median wages at ages 35 to 45 for skilled trades and college majors",
    publishedAt: "2026-08-24T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "trade-wages-versus-college-majors-2026",
    layout: "default",
    content: `Among full-time, year-round workers aged 35 to 45, the median **biology graduate** earned **$83,958** and the median **electrician** without a bachelor's degree earned **$73,098**, a difference of **$10,860** in favor of the biology degree. At ages 22 to 27 the two were nearly level. These are our calculations from the Census Bureau's American Community Survey, 2020 to 2024, in 2024 dollars.

## Electricians and biology graduates by age

| Age | Electricians | Biology graduates |
| --- | ---: | ---: |
| 22 to 27 | $47,730 | $46,922 |
| 28 to 33 | $59,662 | $64,435 |
| 35 to 45 | $73,098 | $83,958 |

At 22 to 27 the electricians were ahead by $808. By 28 to 33 the biology graduates were ahead.

## Ages 35 to 45, four trades and seven majors

| Group | Median annual wage, ages 35 to 45 |
| --- | ---: |
| Mechanical engineering | $122,891 |
| General business | $92,873 |
| Nursing | $88,155 |
| Biology | $83,958 |
| Psychology | $73,321 |
| Electricians | $73,098 |
| Plumbers and pipefitters | $64,976 |
| Heating and cooling techs | $62,563 |
| General education | $59,662 |
| Elementary education | $56,213 |
| Welders | $55,860 |

Electricians were ahead of general and elementary education graduates and about level with psychology graduates. The major matters more than the choice between college and a trade.

## What is being compared

- The **trades** are people currently working in that job who do not have a bachelor's degree.
- The **majors** are people whose first bachelor's degree was in that field and who have no higher degree, whatever job they now hold.
- Each age group is made of different people surveyed in the same years. It is not one group followed over time.
- The figures are wages before tax. They do not subtract tuition, student debt or license costs, or add the years of pay a student gives up.

Leaving out graduate degrees lowers the biology figure. Including them, the median biology graduate aged 35 to 45 earned $112,165.

## A second source

The Federal Reserve Bank of New York publishes wages by college major, for people with a bachelor's degree or higher.

| Major | Early career, 22 to 27 | Mid-career, 35 to 45 |
| --- | ---: | ---: |
| Mechanical engineering | $80,000 | $120,000 |
| General business | $60,000 | $90,000 |
| Nursing | $70,000 | $87,000 |
| Biology | $45,000 | $83,000 |
| Psychology | $45,000 | $72,000 |
| General education | $45,000 | $56,000 |
| Elementary education | $45,000 | $55,000 |

## Sources

U.S. Census Bureau, [American Community Survey public use microdata, 2020 to 2024](https://www2.census.gov/programs-surveys/acs/data/pums/2024/5-Year/). Federal Reserve Bank of New York, [The Labor Market for Recent College Graduates](https://www.newyorkfed.org/medialibrary/research/interactives/data/college-labor-market/college-labor-outcomes-by-major-data.csv).

**Rewritten December 23, 2026:** an earlier version said electricians out-earned biology majors by $12,800 after ten years. That figure came from wage paths we had modeled, not measured, and the survey data show the opposite ranking.`,
  },
  {
    id: "local-police-fire-plan-underfunding-2026",
    slug: "local-police-fire-plan-underfunding-2026",
    title:
      "Charted: Police and Fire Pensions Are Not Worse Funded Than Teacher Plans, but They Vary More",
    excerpt:
      "The median police or fire plan was 78.8% funded in 2024 and the median teacher plan 76.5%. But 9% of police and fire plans were below 40%.",
    category: "Finance",
    themeId: "pension-funding",
    imageUrl:
      "/images/finance-local-police-fire-plan-underfunding-2026-v2-hero.png",
    imageAlt:
      "Bar chart of police and fire pension plans by funded ratio",
    publishedAt: "2026-08-24T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "local-police-fire-plan-underfunding-2026",
    layout: "default",
    content: `Police and fire pension plans are not, as a group, in worse shape than teacher plans. In fiscal 2024, the median police or fire plan in the Public Plans Database held **78.8%** of the assets needed for promised benefits. The median teacher plan held **76.5%**.

## Totals by type of plan

Equable Institute adds up assets and liabilities for each type of plan, so large plans count for more.

| Type of plan | Funded 2023 | Funded 2024 |
| --- | ---: | ---: |
| Statewide police and fire | 75.3% | 82.1% |
| Local police and fire | 75.3% | 76.7% |
| Teachers | 73.1% | 76.4% |
| State employees | 63.3% | 65.7% |

All four improved in 2024. Locally run police and fire plans improved less than statewide ones.

## The spread is what sets police and fire apart

| Funded ratio | Police and fire plans | Teacher plans |
| --- | ---: | ---: |
| Under 40% | 9% | 0% |
| 40% to 60% | 6% | 14% |
| 60% to 80% | 40% | 56% |
| 80% to 100% | 34% | 30% |
| 100% or more | 12% | 0% |

9% of police and fire plans were less than 40% funded, against none of the teacher plans. At the other end, 12% were fully funded, again against none of the teacher plans.

## Limits

The database covers 68 police and fire plans and 43 teacher plans with figures for 2024, mostly large ones. Many small local plans are not in it. Plans use different assumptions about investment returns, which changes their reported ratios.

## Sources

[Equable Institute, State of Pensions 2025](https://equable.org/wp-content/uploads/2026/05/Equable-Institute_State-of-Pensions-2025_Final.pdf) and [State of Pensions 2024](https://equable.org/wp-content/uploads/2024/07/Equable-Institute_State-of-Pensions-2024_FINAL.pdf); [Public Plans Database](https://publicplansdata.org/), accounting-basis assets and liabilities.

**Rewritten December 23, 2026:** an earlier version reported a 30-point gap between police and teacher plans from a hand-built sample with wrong values. That gap does not exist in the database, and the sample has been removed.`,
  },
  {
    id: "global-road-deaths-vs-vehicle-stock-2026",
    slug: "global-road-deaths-vs-vehicle-stock-2026",
    title: "Withdrawn: Road deaths and the growth of vehicle fleets",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Global Systems",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-27T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "Country trends and vehicle paths in the charts had no source and contradicted World Health Organization figures. For Thailand in 2010 the article showed 32.0 deaths per 100,000 people, while the WHO reports 45.8.",
    },
  },
  {
    id: "reinsurance-rate-on-line-vs-residual-take-up-2026",
    slug: "reinsurance-rate-on-line-vs-residual-take-up-2026",
    title: "Withdrawn: Reinsurance prices and insurers of last resort",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Finance",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-24T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The reinsurance price series did not match the broker chart it cited, and several policy counts for the Florida and California insurers of last resort were wrong.",
    },
  },
  {
    id: "social-housing-stock-share-in-oecd-2026",
    slug: "social-housing-stock-share-in-oecd-2026",
    title:
      "Charted: Social Rental Housing Still Tops 20% of Dwellings in Only Three OECD Countries",
    excerpt:
      "OECD PH4.2 puts social rental dwellings at ~7.1% of the OECD housing stock on average. The Netherlands (34%), Austria (24%), and Denmark (21%) still clear 20% — while 18 of 23 countries with a decade pair saw the relative stock shrink.",
    category: "Economics",
    themeId: "housing-permits-supply",
    imageUrl:
      "/images/economics-social-housing-stock-share-in-oecd-2026-hero.png",
    imageAlt:
      "Dark navy cinematic illustration of apartment silhouettes under a descending teal social-housing share bar chart, Visual Capitalist-style data editorial",
    publishedAt: "2026-08-26T12:00:00Z",
    featured: true,
    visualization: "social-housing-stock-share-in-oecd-2026",
    layout: "default",
    content: `Social rental housing is easy to debate in slogans and hard to compare in numbers. The OECD Affordable Housing Database forces a single perimeter: **dwellings rented below market and allocated by rules rather than pure price**. On that definition, social rental stock is still a mainstream tenure in a handful of countries — and a thin residual almost everywhere else.

The latest PH4.2 release (QuASH rounds through 2023, with observations mostly for 2018–2022) puts social rental dwellings at roughly **7.1%** of the OECD housing stock and **8.0%** in the EU [OECD PH4.2]. Absolute scale is not trivial — about **28 million** dwellings — but the distribution is brutally skewed. Toggle the dashboard’s share ladder and three bars jump the 20% line: the **Netherlands (34.1%, 2021)**, **Austria (23.6%, 2019)**, and **Denmark (21.3%, 2022)** [OECD PH4.2]. A second tier — the United Kingdom (England), France, Ireland, Iceland, and Finland — sits between 10% and 17%. Most remaining OECD reporters fall under 5%. Spain, Portugal, the Baltics, Israel, and Colombia sit under 2%.

The second question in the brief matters as much as the first: **is that share still shrinking?** For countries with a ~2010 and a latest observation, the answer is usually yes. In the data charted here, **18 of 23** paired countries posted a lower social-rental share [OECD PH4.2]. Only a short list — Iceland and Korea (up about **2.5 pp** or more, the largest gains), France, the Slovak Republic, and (on a LIHTC-inclusive U.S. definition) the United States — moved the other way.

## Scoreboard: who still has a material social stock

| Country / aggregate | Social rental % of dwellings | Year | ~2010 share | Δ pp |
| --- | ---: | ---: | ---: | ---: |
| Netherlands | **34.1%** | 2021 | 38.3% | **−4.2** |
| Austria | **23.6%** | 2019 | 24.0% | −0.4 |
| Denmark | **21.3%** | 2022 | 21.8% | −0.4 |
| United Kingdom (England) | **16.4%** | 2022 | 17.4% | −1.0 |
| France | **14.0%** | 2018 | 13.5% | **+0.5** |
| Ireland | **12.7%** | 2016 | 12.7% | −0.0 |
| Finland | **10.9%** | 2021 | 13.2% | **−2.3** |
| Korea | **8.9%** | 2018 | 6.3% | **+2.6** |
| OECD average | **7.1%** | — | — | — |
| Poland | **6.6%** | 2020 | 10.1% | **−3.4** |
| United States | **3.6%** | 2019 | 3.4% | +0.3 |
| Germany | **2.6%** | 2021 | 3.7% | −1.1 |
| Spain | **1.1%** | 2019 | — | — |

Read the table as a stock map, not a quality ranking. A 34% Dutch share and a 2.6% German share are not measuring “how generous housing policy is” in the same institutional language. They measure how much of the dwelling stock still sits inside a below-market, rules-allocated rental sector under OECD’s QuASH definition.

## The 20% club is small — and not expanding

Large social sectors are not a Northern European default; they are a **narrow club**. Austria’s limited-profit and municipal stock, Denmark’s *almen bolig* associations, and the Dutch housing-association / below-market rental perimeter remain the only OECD observations above one-fifth of dwellings. Everyone else either never built a mass social rental sector or has already exited most of it.

That matters for housing-supply debates that treat “more social housing” as a continuous dial. In countries already below 5%, scaling social rental to Dutch or Danish levels is not a marginal construction program — it is a multi-decade tenure transformation. In the three large-sector countries, the political question is different: can the relative share hold while total dwellings grow, or does even a stable absolute stock lose ground?

Austria and Denmark illustrate the second path. Absolute social dwellings **rose** in both (Austria from about 869k to 931k; Denmark from 588k to 640k), yet their shares still edged down because the total housing stock grew faster. The Netherlands is harsher: absolute social dwellings **fell** (about 2.83 million to 2.71 million) while the share dropped more than four percentage points.

## Where the share is shrinking fastest

The decade-delta panel sorts countries by percentage-point change. Three cases clear a **two-point** decline: **Poland (−3.4 pp)**, the **Netherlands (−4.2 pp)**, and **Finland (−2.3 pp)**. A longer moderate-decline list includes Australia (−1.2), Germany (−1.1), the United Kingdom/England (−1.0), Italy (−1.8), Portugal (−1.0), and several smaller Northern and Central European stocks.

Mechanisms differ. In England, Right to Buy and related sales move social dwellings into owner-occupation even when new social completions continue. In Germany, many units hold social status only for a limited period after subsidy; when the period expires they convert to market rent without a demolition. In Finland and Poland, the relative stock thinned as regulated rental exited or failed to keep pace with total dwellings. The OECD text is blunt: declines track **slower new social construction** and **privatisation / tenure conversion**, not a single policy instrument.

Small declines (under 0.25 pp) in Belgium, Ireland, Japan, New Zealand, and Estonia look like stability until you remember that total housing stocks are growing. Flat shares can still mean an eroding political commitment if waiting lists lengthen while absolute completions stall.

## The rare expansions: Iceland, Korea, and a few others

The scatter panel’s upper-right quadrant is crowded with declines. The exceptions are instructive. **Korea** lifted its social-rental share from about **6.3% to 8.9%** (2010→2018) while absolute social dwellings jumped from roughly 0.92 million to 1.57 million — one of the clearest expansion episodes in the OECD tape. **Iceland** rose from about **8.6% to 11.1%** (with a caveat that some student or family reduced-rent units may sit inside the count). **France** edged up from 13.5% to 14.0% as HLM stock grew faster than the total dwelling base between 2012 and 2018. The **Slovak Republic** also rose, but from a small base (1.6% → 2.5%).

The United States print (+0.25 pp to 3.6%) is definition-sensitive. OECD’s U.S. series folds in public housing, Section 202/811, and LIHTC income-restricted units after double-count adjustments. That is broader than “public housing alone” and still leaves the U.S. in the small-sector band — useful for international comparison, dangerous if misread as a European-style municipal estate sector.

## Providers: who actually owns the social stock

Share of *total* dwellings answers how large the sector is. Share of the *social* stock by provider answers who runs it. The provider-mix panel (PH4.2.2) shows why large sectors rarely look like a single ministry’s balance sheet.

In the **Netherlands**, non- or limited-profit providers account for roughly **82%** of the social stock, with for-profit below-market rentals filling most of the rest. **Austria** and **England** also lean on limited-profit / housing-association models coexisting with municipal stock. **France** splits between regional/municipal authorities and non-profit HLM providers. **Finland** is heavily municipal (~76%). By contrast, several small-sector countries run almost entirely through national or municipal public agencies (Norway’s municipal-only print; Baltic and Slovak public provision). The **United States** mix is unusual among large OECD economies: for-profit providers dominate the social-unit count once LIHTC is included (~60%), with regional/public agencies a minority share.

The institutional lesson is practical. Countries that rebuilt a mass social rental sector in the mid-20th century usually did it through **limited-profit intermediaries** with long balance sheets, not only through annual budget lines for municipal construction. Countries trying to grow from a 2–4% base while relying solely on direct public builds face a different capital-stack problem.

## What “shrinking share” does — and does not — mean for supply

A falling social-rental share is not automatically a falling affordable-housing effort. Some systems shifted support toward demand-side allowances; some expanded income-restricted private stock that QuASH may classify differently; some simply let market rental and ownership grow faster than social completions. Sweden is the clearest perimeter reminder: large municipal housing associations exist, but rents are not set below market under OECD’s social-rental definition, so Sweden does not appear in PH4.2.

Still, for housing-supply desks the stock share is a useful constraint. Permits and household formation tell you about **flow**. Social-rental share tells you how much of the existing dwelling inventory is still buffered from pure market allocation. When that buffer is under 4% — as in the United States, Canada, Australia, Japan, and much of Southern Europe — shocks to private rents transmit faster to low-income households because there is less non-market stock to absorb them. When the buffer is above 20%, politics centers on allocation rules, renovation backlogs, and whether new market supply cannibalizes the relative share.

## Caveats and comparability

PH4.2 is the cleanest cross-country social-rental stock series available, and it is still messy. Reference years differ (Ireland and Iceland’s latest shares are 2016; France 2018; several others 2021–2022). The Netherlands estimate includes private below-market rentals. Norway’s municipal-only series covers about three-quarters of social housing. New Zealand counts central-government-funded places, not local-authority stock. Canada excludes Québec SHQ units. Spain may include some employer-provided reduced rents. Colombia’s near-zero print reflects a narrow post-2019 programme, not a full historical stock. Chile, Mexico, and Türkiye are out because their “social housing” is primarily owner-occupied sales or otherwise outside the rental definition.

Treat percentage-point changes as directional, especially where absolute counts and total dwelling denominators come from different national offices. Do not convert these shares into “% of households” without checking tenure surveys — HM1.3 subsidised-rent estimates from SILC-style surveys are a related but distinct concept.

## Reading the dashboard

Start on **Share ladder** to see the 20% club and where the OECD/EU averages sit. Flip to **Decade delta** for who is shrinking fastest. Use **Provider mix** when the question is institutional capacity rather than tenure size. **Stock vs change** puts today’s share on the x-axis and the decade move on the y-axis — large sectors that are still declining land lower-right; Korea and Iceland land upper-mid. **Size bands** counts how many QuASH countries sit in each tier so the distribution, not just the leaders, is visible.

The headline to take away is narrow and quantitative: **social rental remains a mass tenure in only three OECD countries above 20% of dwellings, the OECD-average share is about 7%, and most countries with a decade of comparable data are watching that share grind lower.**

Sources:
**Corrected December 23, 2026:** an earlier version said 18 of 25 countries saw a lower share. The data charted here holds 23 countries with both observations.

[OECD PH4.2]: OECD Affordable Housing Database — PH4.2 Social Rental Housing Stock (~7% OECD average, 8% EU; ~28M dwellings; NL 34.1% 2021, AT 23.6% 2019, DK 21.3% 2022; share fell in 18 of the 23 paired countries charted here; Iceland and Korea rose about 2.5 pp or more). https://www.oecd.org/content/dam/oecd/en/data/datasets/affordable-housing-database/ph4-2-social-rental-housing-stock.pdf
[OECD SH Brief 2020]: OECD — Social Housing: A Key Part of Past and Future Housing Policy, 2020 (sector tiers; decline drivers: slower social construction, privatisation/tenure conversion). https://www.oecd.org/content/dam/oecd/en/publications/reports/2020/10/social-housing-a-key-part-of-past-and-future-housing-policy_ef96d6d9/5b54f96b-en.pdf
[Statista OECD]: Statista (OECD data) — Social rental housing as a share of housing stock by country (country-year table incl. UK 16.4% 2022, FR 14% 2018, KR 8.9% 2018, US 3.6% 2019, DE 2.6% 2021, ES 1.1% 2019). https://www.statista.com/statistics/1535909/social-rental-housing-as-share-of-housing-stock-worldwide-by-country/`,
  },
  {
    id: "contract-renewal-season-vs-spot-divergence-2026",
    slug: "contract-renewal-season-vs-spot-divergence-2026",
    title: "Withdrawn: Truckload contract renewals and spot rates",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Transport & Logistics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-26T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's charts showed spot truckload rates far above contract rates in 2022. DAT, the source it cited, shows the reverse: in July 2022 van spot averaged $2.63 a mile against $3.21 for contract. Its sector-by-sector bid figures had no source.",
    },
  },
  {
    id: "medicare-part-d-glp-1-diabetes-spending-2026",
    slug: "medicare-part-d-glp-1-diabetes-spending-2026",
    title:
      "Charted: GLP-1 Diabetes Drugs Took 10.6% of Medicare's Drug Spending in 2025",
    excerpt:
      "Medicare Part D spent $37.2 billion on GLP-1 diabetes drugs in 2025, before rebates, up from $7.0 billion in 2020. Ozempic was its second most expensive drug.",
    category: "Health Economics",
    themeId: "glp1-spending",
    imageUrl:
      "/images/health-medicare-part-d-glp-1-diabetes-spending-2026-v2-hero.png",
    imageAlt:
      "Bar chart of Medicare Part D spending on GLP-1 diabetes drugs, 2020 to 2025",
    publishedAt: "2026-08-24T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "medicare-part-d-glp-1-diabetes-spending-2026",
    layout: "default",
    content: `Medicare's drug benefit, Part D, spent **$37.2 billion** on GLP-1 diabetes drugs in 2025. That was **10.6%** of all Part D drug spending, up from 3.6% in 2020.

These are gross figures: the price paid at the pharmacy before manufacturers' rebates, which lower the net cost considerably and are not published drug by drug.

## Five years of growth

| Year | GLP-1 diabetes drugs | All Part D drugs | Share |
| --- | ---: | ---: | ---: |
| 2020 | $7.0B | $194B | 3.6% |
| 2021 | $10.0B | $214B | 4.7% |
| 2022 | $13.9B | $240B | 5.8% |
| 2023 | $22.2B | $276B | 8.1% |
| 2024 | $27.2B | $289B | 9.4% |
| 2025 | $37.2B | $351B | 10.6% |

The figure for 2025 comes from the government's quarterly file and may still be revised.

## Which drugs

| Drug, 2025 | Spending |
| --- | ---: |
| Ozempic | $16.15B |
| Mounjaro | $14.08B |
| Trulicity | $4.83B |
| Rybelsus | $2.03B |
| Other | $0.14B |

Ozempic was the second most expensive drug in the whole program, after the blood thinner Eliquis. About 2.0 million people in Part D filled it in 2025, and 1.6 million filled Mounjaro. One person can appear in both counts.

## What is left out

The totals above cover drugs sold for diabetes. Wegovy and Zepbound, the brands of the same ingredients sold mainly for weight loss, added another $2.1 billion in 2025, where Part D covers them for other approved conditions. Products that combine a GLP-1 with insulin added $0.3 billion.

## Sources

[CMS Medicare Part D spending by drug, 2020 to 2024](https://data.cms.gov/sites/default/files/2026-06/98218f98-166c-4723-8438-c344a4ef96a6/DSD_PTD_RY26_P04_V10_DY24_BGM.csv); [CMS quarterly Part D spending by drug, with full-year 2025](https://data.cms.gov/sites/default/files/2026-11/QDD_PTD_RQ2604_P01_V10_DQT2602_20261104_0.csv).

**Rewritten December 23, 2026:** an earlier version of this article had wrong totals for Part D spending, for every drug and for the GLP-1 share, and showed a split by plan type that had no source. It has been rebuilt from the government files.`,
  },
  {
    id: "rail-headcount-after-precision-scheduling-2026",
    slug: "rail-headcount-after-precision-scheduling-2026",
    title:
      "Charted: Big U.S. Railroads Cut a Third of Their Jobs From 2015 to 2021",
    excerpt:
      "Employment has only partly recovered. Time spent in rail yards fell from 2017 to 2019, rose again in 2022 and has since come back down.",
    category: "Transport & Logistics",
    themeId: "freight-rail-performance",
    imageUrl:
      "/images/transport-logistics-rail-headcount-after-precision-scheduling-2026-v2-hero.png",
    imageAlt:
      "Bar chart of employment at large U.S. freight railroads since 2015",
    publishedAt: "2026-08-25T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "rail-headcount-after-precision-scheduling-2026",
    layout: "default",
    content: `Five large freight railroads employed **163,053** people in the United States in 2015 and **109,548** in 2021, a fall of **33%**. In 2025 the figure was 112,807.

## Jobs

| Year | Average employees, five railroads |
| --- | ---: |
| 2015 | 163,053 |
| 2016 | 147,128 |
| 2017 | 142,093 |
| 2018 | 141,219 |
| 2019 | 134,502 |
| 2020 | 115,341 |
| 2021 | 109,548 |
| 2022 | 110,697 |
| 2023 | 115,937 |
| 2024 | 115,845 |
| 2025 | 112,807 |
| 2026 (Jan-Nov) | 109,184 |

The five are BNSF, CSX, CN's U.S. lines, Norfolk Southern and Union Pacific. CPKC is left out because it appears in the data only from 2024.

## By railroad, 2015 to 2022

| Railroad | 2015 | 2022 | Change |
| --- | ---: | ---: | ---: |
| CSX | 28,788 | 17,708 | -38.5% |
| Norfolk Southern | 29,957 | 18,814 | -37.2% |
| Union Pacific | 50,653 | 32,441 | -36.0% |
| BNSF | 46,868 | 35,497 | -24.3% |
| CN (U.S. lines) | 6,787 | 6,237 | -8.1% |

## Time spent in yards

**Terminal dwell** is the average number of hours a rail car waits at a yard. Lower is generally better.

| Year | Average dwell, hours, four railroads |
| --- | ---: |
| 2017 | 26.64 |
| 2018 | 26.54 |
| 2019 | 22.8 |
| 2020 | 21.69 |
| 2021 | 23.54 |
| 2022 | 25.22 |
| 2023 | 23.85 |
| 2024 | 23.02 |
| 2025 | 21.56 |
| 2026 | 21.78 |

The average of BNSF, CSX, Norfolk Southern and Union Pacific was **26.64 hours** in 2017 (from late March) and **22.8** in 2019. It rose to 25.22 in 2022 and was 21.78 in 2026. Dwell did not simply move with staffing: it fell from 2017 to 2019 while jobs were being cut, and rose in 2022 when they had leveled off.

## What this does not show

Many of these companies adopted **precision scheduled railroading** in these years, a way of running fewer, longer trains on fixed plans. These figures cannot separate its effect from traffic levels, the pandemic, weather or other changes.

## Sources

Surface Transportation Board, [Class I railroad employment data](https://www.stb.gov/wp-content/uploads/STB-1246-ALL-CARRIERS.csv) and [weekly rail service data](https://www.stb.gov/wp-content/uploads/files/rsir/All%20Class%201%20Railroads/EP724%20Consolidated%20Data%20through%202026-12-16.xlsx).

**Rewritten December 23, 2026:** an earlier version said yard dwell rose by about 4.7 hours by 2019. The Board's data shows it fell from 2017 to 2019.`,
  },
  {
    id: "blast-furnace-vs-eaf-steel-by-country-2026",
    slug: "blast-furnace-vs-eaf-steel-by-country-2026",
    title:
      "Charted: China Makes Most of Its Steel With Oxygen Converters, the US With Electric Furnaces",
    excerpt:
      "Oxygen converters made 90.1% of China's steel in 2023, against 31.7% in the United States and 71.1% worldwide.",
    category: "Industry",
    themeId: "heavy-materials-carbon",
    imageUrl:
      "/images/industry-blast-furnace-vs-eaf-steel-by-country-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the oxygen converter share of steelmaking by country",
    publishedAt: "2026-08-23T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "blast-furnace-vs-eaf-steel-by-country-2026",
    layout: "default",
    content: `China made **90.1%** of its steel in oxygen converters in 2023. The United States made **68.3%** of its steel in electric furnaces. Worldwide, oxygen converters accounted for 71.1% and electric furnaces for 28.6%, out of 1,892 million tonnes.

Oxygen converters are fed mainly with iron from blast furnaces, so the oxygen share is a close stand-in for the blast furnace route. It is not a direct measurement of it. Electric furnaces melt scrap, directly reduced iron or both.

## The largest producers

| Country | Crude steel, million tonnes | Oxygen converter | Electric furnace |
| --- | ---: | ---: | ---: |
| China | 1,019.1 | 90.1% | 9.9% |
| India | 140.8 | 43.6% | 56.4% |
| Japan | 87.0 | 73.8% | 26.2% |
| United States | 81.4 | 31.7% | 68.3% |
| Russia | 76.0 | 65.1% | 32.0% |
| South Korea | 66.7 | 70.5% | 29.5% |
| Germany | 35.4 | 72.3% | 27.7% |
| Türkiye | 33.7 | 28.4% | 71.6% |
| Brazil | 31.8 | 76.2% | 22.5% |
| Iran | 31.0 | 7.9% | 92.1% |
| Italy | 21.1 | 14.2% | 85.8% |
| Taiwan | 19.1 | 59.2% | 40.8% |
| Mexico | 16.2 | 6.6% | 93.4% |
| France | 10.0 | 59.2% | 40.8% |

Russia and Brazil also report small amounts from other processes, so their two columns add to less than 100%. For the 27 countries of the European Union together, the split was 55.2% oxygen and 44.8% electric.

## Why the route matters

The blast furnace route uses coal to turn ore into iron and generally emits much more carbon dioxide per tonne than melting scrap. A country's average also depends on what goes into its electric furnaces and how its power is generated, which these shares do not show.

## The global mix does change

The oxygen converter share was 74.3% in 2015, according to the same association's statistical yearbook, compared with 71.1% in 2023.

## Sources

World Steel Association, [World Steel in Figures 2024](https://worldsteel.org/wp-content/uploads/World-Steel-in-Figures-2024.pdf) and [Steel Statistical Yearbook 2017](https://worldsteel.org/wp-content/uploads/Steel-Statistical-Yearbook-2017.pdf).

**Corrected December 23, 2026:** the chart in an earlier version showed wrong shares for India, Mexico and Iran, included Vietnam, for which the source gives no split, and showed an emissions series with no source. The article also said the global share had held at 70 to 72% since 2010, which was wrong. These have been corrected or removed.`,
  },
  {
    id: "egg-price-shocks-and-pass-through-2026",
    slug: "egg-price-shocks-and-pass-through-2026",
    title:
      "Egg Prices Halved in Two Months at Wholesale. Stores Took at Least Seven",
    excerpt:
      "Wholesale eggs went from $8.22 to $3.72 a dozen between February and April 2025. The average store price stayed above half its peak into the fall.",
    category: "Food & Agriculture",
    themeId: "food-dollar-farm-share",
    imageUrl:
      "/images/food-agriculture-egg-price-shocks-and-pass-through-2026-v2-hero.png",
    imageAlt:
      "Bar chart of egg store prices falling slowly after the March 2025 peak",
    publishedAt: "2026-08-23T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "egg-price-shocks-and-pass-through-2026",
    layout: "default",
    content: `Egg prices peaked in early 2025 and then fell at very different speeds. The wholesale price fell from **$8.22** a dozen in February to **$3.72** in April, less than half in two months. The average store price peaked a month later at **$6.23** and did not drop below half of that for at least seven months.

## Month by month around the peak

| Month | Store price per dozen | Wholesale per dozen |
| --- | ---: | ---: |
| January 2025 | $4.95 | $6.41 |
| February 2025 | $5.90 | $8.22 |
| March 2025 | $6.23 | $5.13 |
| April 2025 | $5.12 | $3.72 |
| June 2025 | $3.77 | $3.01 |
| September 2025 | $3.49 | $2.31 |
| November 2025 | $2.86 | $2.36 |
| April 2026 | $2.25 | $0.63 |
| October 2026 | $2.32 | $0.67 |

By September 2025 the store price was still $3.49. No October 2025 figure was published, and in November it was $2.86. The latest store price, for November 2026, is $2.30; the latest wholesale figure, for October 2026, is $0.67.

## Yearly averages

| Year | Store | Wholesale |
| --- | ---: | ---: |
| 2022 | $2.86 | $2.74 |
| 2023 | $2.80 | $1.94 |
| 2024 | $3.17 | $2.97 |
| 2025 | $4.25 | $3.65 |

## Reading the two prices

The store price is the Bureau of Labor Statistics average for a dozen large grade A eggs in U.S. cities. The wholesale price is the Agriculture Department's combined regional figure for large grade A eggs. They are collected differently, so the difference between them is not a measure of any retailer's profit. The data alone do not explain why store prices moved more slowly.

## Sources

[BLS average price of eggs, via FRED](https://fred.stlouisfed.org/series/APU0000708111); [USDA Economic Research Service wholesale prices](https://www.ers.usda.gov/media/5538/wholesale-prices.xlsx).

**Rewritten December 23, 2026:** an earlier version filled most of the monthly wholesale series with estimates and understated how long store prices took to fall. It has been rebuilt from the published monthly figures.`,
  },
  {
    id: "generic-price-declines-versus-manufacturer-exits-2026",
    slug: "generic-price-declines-versus-manufacturer-exits-2026",
    title: "Withdrawn: generic drug prices and manufacturer exits",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-24T08:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The price indexes and exit counts were composites with no source.",
    },
  },
  {
    id: "us-nevi-corridor-gaps-2026",
    slug: "us-nevi-corridor-gaps-2026",
    title: "Withdrawn: highway fast-charging gaps",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Industry",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-24T08:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "No source publishes the gap figures or the state-by-state values the post showed.",
    },
  },
  {
    id: "us-childcare-price-vs-women-s-prime-age-lfp-2026",
    slug: "us-childcare-price-vs-women-s-prime-age-lfp-2026",
    title:
      "Charted: Infant Care Averages $26,343 a Year in Massachusetts and $7,696 in Mississippi",
    excerpt:
      "Nationally, day care prices rose 21% from 2019 to 2024, a little less than overall inflation, while more women aged 25 to 54 joined the labor force.",
    category: "Economics",
    themeId: "fertility-childcare",
    imageUrl:
      "/images/economics-us-childcare-price-vs-women-s-prime-age-lfp-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the states with the highest infant care prices",
    publishedAt: "2026-08-24T08:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-childcare-price-vs-women-s-prime-age-lfp-2026",
    layout: "default",
    content: `Day care and preschool prices rose **21.2%** from 2019 to 2024, slightly less than prices overall at **22.7%**. Over the same years, the share of women aged 25 to 54 in the labor force rose from **76.0%** to **77.9%**.

## Prices and participation

| Year | Day care price index, 2019 = 100 | All prices, 2019 = 100 | Women 25 to 54 in the labor force, % |
| --- | ---: | ---: | ---: |
| 2019 | 100.0 | 100.0 | 76.0 |
| 2020 | 102.8 | 101.2 | 75.1 |
| 2021 | 104.8 | 106.0 | 75.3 |
| 2022 | 108.9 | 114.5 | 76.4 |
| 2023 | 115.1 | 119.2 | 77.4 |
| 2024 | 121.2 | 122.7 | 77.9 |

These two national trends do not show how child care prices affect any family's decision to work. Participation depends on many things.

## Price levels differ widely by state

| Highest infant prices, 2024 | Infant, US$ a year | Four-year-old |
| --- | ---: | ---: |
| Massachusetts | $26,343 | $20,669 |
| District of Columbia | $26,193 | $20,981 |
| Maryland | $25,321 | $15,601 |
| Hawaii | $24,115 | $13,992 |
| Washington | $21,348 | $16,908 |
| Colorado | $20,978 | $14,800 |
| New York | $20,439 | $17,343 |
| Minnesota | $20,421 | $15,733 |
| New Jersey | $20,213 | $17,503 |
| Illinois | $19,807 | $17,238 |

| Lowest infant prices, 2024 | Infant, US$ a year | Four-year-old |
| --- | ---: | ---: |
| Mississippi | $7,696 | $6,864 |
| South Dakota | $8,632 | $8,070 |
| Alabama | $8,632 | $8,008 |
| Arkansas | $9,178 | $8,320 |
| West Virginia | $10,439 | $9,368 |
| South Carolina | $10,474 | $9,691 |
| Idaho | $10,608 | $9,201 |
| Oklahoma | $10,809 | $9,415 |
| Louisiana | $10,847 | $9,378 |
| Georgia | $11,066 | $9,573 |

These are average prices for full-time, center-based care, from Child Care Aware of America's survey of state networks. It reports infant prices for 47 states and the District of Columbia. Some states supplied older market rate figures, so treat close rankings with care.

## Sources

Child Care Aware of America, [2024 affordability analysis](https://info.childcareaware.org/hubfs/Affordability_Analysis_Updated_2024.pdf). U.S. Bureau of Labor Statistics consumer price and labor force series, [retrieved through DBnomics](https://api.db.nomics.world/v22/series?series_ids=BLS/cu/CUUR0000SEEB03,BLS/cu/CUUR0000SA0,BLS/ln/LNS11300062&observations=1).

**Corrected December 23, 2026:** an earlier version quoted wrong state prices and plotted them against a state participation measure that had no source. That chart has been removed.`,
  },
  {
    id: "electrician-and-plumber-age-cohorts-2026",
    slug: "electrician-and-plumber-age-cohorts-2026",
    title:
      "Charted: About One in Five US Electricians and Plumbers Is 55 or Older",
    excerpt:
      "Census records from 2020 to 2024 put 20.0% of electricians and 20.3% of plumbers at 55 or older, with wide differences between states.",
    category: "Labor & Skills",
    themeId: "skilled-trades-aging",
    imageUrl:
      "/images/labor-skills-electrician-and-plumber-age-cohorts-2026-v2-hero.png",
    imageAlt:
      "Bar chart of states with the highest share of electricians aged 55 and over",
    publishedAt: "2026-08-23T23:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "electrician-and-plumber-age-cohorts-2026",
    layout: "default",
    content: `About **20.0% of electricians** and **20.3% of plumbers** in the United States were 55 or older, according to Census survey records from 2020 to 2024. The plumber group includes pipefitters and steamfitters.

## Where the share is highest and lowest

| Electricians | Aged 55 and over |
| --- | ---: |
| New Jersey | 27.4% |
| Pennsylvania | 26.5% |
| Maine | 25.4% |
| New York | 25.4% |
| Michigan | 24.3% |
| Idaho | 14.6% |
| Kansas | 14.5% |
| Hawaii | 14.4% |
| Colorado | 13.8% |
| Utah | 10.3% |

| Plumbers and pipefitters | Aged 55 and over |
| --- | ---: |
| Connecticut | 25.7% |
| New Mexico | 25.7% |
| Pennsylvania | 24.7% |
| New Jersey | 24.3% |
| Arkansas | 23.7% |
| Idaho | 16.9% |
| Texas | 16.2% |
| Washington | 15.8% |
| Oklahoma | 13.3% |
| Nebraska | 12.2% |

Each table shows the five highest states followed by the five lowest among those with enough records.

## Reading the state figures

These are estimates from a sample. We show a state only when at least 150 survey records were in the trade, which leaves 45 states for electricians and 40 for plumbers, counting the District of Columbia where it qualifies. Even so, a figure for a small state can be off by several points, so nearby ranks should not be read as real differences.

Age alone does not show a shortage. That also depends on when people retire, how many enter the trade and how much work there is.

## Sources

U.S. Census Bureau, [American Community Survey public-use microdata](https://www2.census.gov/programs-surveys/acs/data/pums/2024/5-Year/), 2020 to 2024. Employed people coded as electricians (6355) or plumbers, pipefitters and steamfitters (6442), using person weights.

**Rewritten December 23, 2026:** an earlier version showed state age shares that were modeled and presented as data, along with estimated licensing figures. Several states were badly wrong. All of it has been replaced.`,
  },
  {
    id: "ransomware-payments-vs-uninsured-losses-2026",
    slug: "ransomware-payments-vs-uninsured-losses-2026",
    title: "Withdrawn: Ransomware payments versus uninsured losses",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Finance",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-24T14:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The headline figure, that insurers cover about 32% of ransomware costs, came from a study's figure for all kinds of cyber claims. We found no published figure for ransomware alone.",
    },
  },
  {
    id: "biologically-unsustainable-stocks-share-2026",
    slug: "biologically-unsustainable-stocks-share-2026",
    title:
      "Charted: More Than a Third of Assessed Fish Stocks Are Overfished",
    excerpt:
      "The share reached 37.6% in 2023, up from 10% in 1974. Weighted by how much is landed, most catch comes from stocks fished sustainably.",
    category: "Global Systems",
    themeId: "capture-fisheries",
    imageUrl:
      "/images/global-systems-biologically-unsustainable-stocks-share-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the overfished share of assessed fish stocks since 1974",
    publishedAt: "2026-08-23T23:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "biologically-unsustainable-stocks-share-2026",
    layout: "default",
    content: `In 2023, **37.6%** of the marine fish stocks assessed by the United Nations Food and Agriculture Organization were overfished, meaning their numbers were below the level that can produce the best lasting catch. The other **62.4%** were fished within biologically sustainable limits.

## The long view

| Year | Overfished | Maximally sustainably fished | Underfished |
| --- | ---: | ---: | ---: |
| 1974 | 10% | 50.8% | 39.2% |
| 1980 | 13.3% | 49.2% | 37.5% |
| 1990 | 18.1% | 49.5% | 32.4% |
| 2000 | 27.2% | 47.9% | 24.9% |
| 2010 | 29.7% | 59.6% | 10.7% |
| 2015 | 33.3% | 59.5% | 7.2% |
| 2019 | 35.4% | 57.3% | 7.2% |
| 2021 | 35.5% | 49.4% | 15.1% |
| 2023 | 37.6% | 46.9% | 15.5% |

The 2026 edition of the report also revises the 2021 overfished share to 35.5%, so figures from earlier editions should not be set beside these.

## Counting stocks or counting fish

Each stock counts once in the figures above, whatever its size. Weighted by the amount landed, **72.6%** of landings from assessed stocks came from sustainable ones in 2023. The assessment covers 2,665 stocks. Among tuna stocks, 91.3% were sustainable.

## By ocean area

| FAO major fishing area | Stocks that are sustainable, 2023 |
| --- | ---: |
| Antarctic | 100.0% |
| Northeast Pacific | 89.3% |
| Southwest Pacific | 86.8% |
| Western Central Atlantic | 68.5% |
| Northeast Atlantic | 67.3% |
| Northwest Pacific | 67.0% |
| Eastern Indian | 65.1% |
| Eastern Central Pacific | 64.0% |
| Southeast Atlantic | 60.0% |
| Northwest Atlantic | 58.5% |
| Western Indian | 58.3% |
| Southwest Atlantic | 55.2% |
| Western Central Pacific | 55.1% |
| Southeast Pacific | 52.0% |
| Eastern Central Atlantic | 47.1% |
| Mediterranean and Black Sea | 45.7% |

## Sources

Food and Agriculture Organization, [The State of World Fisheries and Aquaculture 2026, status of fishery resources](https://www.fao.org/3/cd8357en/online/sofia-2026/the-status-fishery-resources.html) and [Figure 1.18 data, 1974 to 2023](https://doi.org/10.4060/cd8357en-fig1.18).

**Rewritten December 23, 2026:** an earlier version treated 2021 as the latest year although the 2026 report had been published, and showed several ocean areas and years with wrong values. It now uses the 2026 report.`,
  },
  {
    id: "instant-domestic-rails-vs-swift-for-retail-2026",
    slug: "instant-domestic-rails-vs-swift-for-retail-2026",
    title: "Withdrawn: Instant payment rails and Swift for retail payments",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Finance",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T23:30:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article's headline split of retail payment value by rail, and the chart series behind it, were estimates presented as data. The cited central bank brief contains no such shares.",
    },
  },
  {
    id: "rare-disease-trial-desert-map-2026",
    slug: "rare-disease-trial-desert-map-2026",
    title: "Withdrawn: rare disease trials by region",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Global Systems",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The regional trial counts could not be reproduced and the patient shares were constructed.",
    },
  },
  {
    id: "global-5g-auction-proceeds-vs-coverage-2026",
    slug: "global-5g-auction-proceeds-vs-coverage-2026",
    title: "Withdrawn: 5G auction prices and network coverage",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Technology",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T23:30:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The coverage figures were our own estimates presented as data, and the text and chart disagreed with each other.",
    },
  },
  {
    id: "us-crushed-stone-vs-construction-put-in-place-2026",
    slug: "us-crushed-stone-vs-construction-put-in-place-2026",
    title:
      "Charted: U.S. Aggregate Tonnage Fell While Construction Spending Kept Rising",
    excerpt:
      "Stone, sand and gravel output was 3.2% lower in 2025 than in 2021, while price-adjusted construction spending was 9.3% higher.",
    category: "Industry",
    themeId: "construction-aggregates",
    imageUrl:
      "/images/industry-us-crushed-stone-vs-construction-put-in-place-2026-v2-hero.png",
    imageAlt:
      "Bar chart of U.S. crushed stone and sand and gravel tonnage by year",
    publishedAt: "2026-08-23T22:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-crushed-stone-vs-construction-put-in-place-2026",
    layout: "default",
    content: `U.S. producers supplied **2,370 million tonnes** of crushed stone and construction sand and gravel in 2025, **3.2% less** than in 2021. Over the same years, construction spending adjusted for prices **rose 9.3%**.

## Tonnage

| Year | Crushed stone, Mt | Sand and gravel, Mt |
| --- | ---: | ---: |
| 2021 | 1,510 | 939 |
| 2022 | 1,540 | 959 |
| 2023 | 1,550 | 967 |
| 2024 | 1,500 | 880 |
| 2025 | 1,500 | 870 |

The 2025 figures are estimates from the U.S. Geological Survey (USGS).

## Spending

| Year | Current dollars, $B | 2019 dollars, $B | Million tonnes per $1B (2019 dollars) |
| --- | ---: | ---: | ---: |
| 2021 | 1,653.4 | 1,493.5 | 1.64 |
| 2022 | 1,902.7 | 1,502.9 | 1.663 |
| 2023 | 2,076.2 | 1,573.7 | 1.599 |
| 2024 | 2,240.4 | 1,666.4 | 1.428 |
| 2025 | 2,244.0 | 1,632.3 | 1.452 |

In current dollars, spending rose 35.7% from 2021 to 2025. Much of that was higher prices.

## About the price adjustment

The 2019-dollar figures are **our own calculation**: Census Bureau construction spending divided by the Bureau of Economic Analysis price index for structures. It is not an official real-spending series, and the two measures do not cover exactly the same things. A different price index would give a somewhat different result.

Spending and tonnage also need not move together. A dollar of chip plant equipment uses much less stone than a dollar of road building.

## Sources

USGS, [Mineral Commodity Summaries 2026](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf). U.S. Census Bureau, [Value of Construction Put in Place](https://www.census.gov/construction/c30/xlsx/total.xlsx). Bureau of Economic Analysis, [national accounts data](https://apps.bea.gov/national/Release/TXT/NipaDataA.txt).

**Corrected December 23, 2026:** an earlier version adjusted spending for prices with figures that had no source.`,
  },
  {
    id: "orbital-launch-cadence-by-operator-2026",
    slug: "orbital-launch-cadence-by-operator-2026",
    title:
      "Charted: SpaceX Made Half of All Orbital Launch Attempts in 2025",
    excerpt:
      "It flew 165 of 324 attempts, up from 25 of 114 in 2020. China went from 39 to 92 over the same years.",
    category: "Technology",
    themeId: "orbital-space",
    imageUrl:
      "/images/technology-orbital-launch-cadence-by-operator-2026-v2-hero.png",
    imageAlt:
      "Bar chart of orbital launch attempts by operator in 2025",
    publishedAt: "2026-08-24T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "orbital-launch-cadence-by-operator-2026",
    layout: "default",
    content: `SpaceX made **165** of the world's **324** orbital launch attempts in 2025, or **50.9%**. In 2020 it made 25 of 114. These counts leave out Starship test flights; including them, SpaceX's 2025 share is 170 of 329.

## Year by year

| Year | All attempts | SpaceX | China | Everyone else |
| --- | ---: | ---: | ---: | ---: |
| 2020 | 114 | 25 | 39 | 50 |
| 2021 | 146 | 31 | 56 | 59 |
| 2022 | 186 | 61 | 64 | 61 |
| 2023 | 221 | 96 | 67 | 58 |
| 2024 | 259 | 134 | 68 | 57 |
| 2025 | 324 | 165 | 92 | 67 |

## Who launched in 2025

| Group | Attempts | Share |
| --- | ---: | ---: |
| SpaceX | 165 | 50.9% |
| China, state (CASC) | 73 | 22.5% |
| China, other | 19 | 5.9% |
| Rocket Lab | 18 | 5.6% |
| All other | 18 | 5.6% |
| Russia | 17 | 5.2% |
| Europe | 8 | 2.5% |
| ULA | 6 | 1.9% |

CASC is China's main state space contractor. Europe's figure includes its own rockets and, in earlier years, Soyuz flights from French Guiana: it made 7 attempts in 2020 and 8 in 2025.

## What a launch count misses

A launch is counted once whether it carries one small satellite or many tonnes. Failures are included, since these are attempts.

## Sources

[J. McDowell, General Catalog of Artificial Space Objects, launch list](https://planet4589.org/space/gcat/tsv/launch/launch.tsv), version updated December 22, 2026. Grouping by rocket family and totals are ours.

**Rewritten December 23, 2026:** an earlier version had wrong 2020 figures, said Europe was launching less when its count had not fallen, and showed payload-mass shares with no source. It has been rebuilt from the launch catalog.`,
  },
  {
    id: "us-housing-permits-vs-household-formation-2026",
    slug: "us-housing-permits-vs-household-formation-2026",
    title:
      "Charted: US Homebuilding Permits Trailed Household Growth From 2019 to 2024",
    excerpt:
      "Permits covered 9.26 million homes while households rose by 10.50 million, a gap of about 1.23 million.",
    category: "Economics",
    themeId: "housing-permits-supply",
    imageUrl:
      "/images/economics-us-housing-permits-vs-household-formation-2026-v2-hero.png",
    imageAlt:
      "Bar chart of homes permitted against households added",
    publishedAt: "2026-08-24T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-housing-permits-vs-household-formation-2026",
    layout: "default",
    content: `From 2019 to 2024, the United States issued permits for **9.26 million** homes while the number of households rose by **10.50 million**. That is 0.88 permits for each added household, a shortfall of about 1.23 million.

## Year by year

| Year | Homes permitted (thousands) | Change in households (thousands) |
| --- | ---: | ---: |
| 2015 | 1,183 | 1,716 |
| 2016 | 1,207 | 1,093 |
| 2017 | 1,282 | 986 |
| 2018 | 1,329 | 2,018 |
| 2019 | 1,386 | 1,603 |
| 2020 | 1,471 | 3,056 |
| 2021 | 1,737 | 691 |
| 2022 | 1,680 | 1,706 |
| 2023 | 1,511 | 1,914 |
| 2024 | 1,478 | 1,525 |
| 2025 | 1,432 | 1,047 |

Single years swing widely because the household figures come from a sample survey. The change was 3,056 thousand in 2020 and 691 thousand in 2021. Totals over several years are more dependable than any one of them.

## Reading the gap

A permit is not a finished home, and some homes replace ones that were demolished, so new supply available to added households is smaller than the permit count in some ways and later in others. Household formation also depends on housing costs: people who cannot afford a home may not form a separate household, so the count is not a pure measure of need. This comparison is national and says nothing about particular cities.

## Sources

U.S. Census Bureau, [Building Permits Survey annual data](https://www.census.gov/construction/nrc/xls/permits_cust.xlsx) and [Housing Vacancy Survey monthly household estimates](https://www.census.gov/housing/hvs/data/histtab13.xlsx). Household change is the difference between annual averages of the monthly estimates.

**Rewritten December 23, 2026:** an earlier version showed city and regional figures that did not match Census data. They have been removed and the national series rebuilt.`,
  },
  {
    id: "us-cyber-insurance-premiums-vs-incurred-losses-2026",
    slug: "us-cyber-insurance-premiums-vs-incurred-losses-2026",
    title:
      "Charted: U.S. Cyber Insurers' Loss Ratio Rose to 53% in 2025",
    excerpt:
      "Losses took a bigger share of premium for a second year, though still less than in 2020 and 2021. Premium growth has largely stalled since 2022.",
    category: "Finance",
    themeId: "cyber-risk-markets",
    imageUrl:
      "/images/finance-us-cyber-insurance-premiums-vs-incurred-losses-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the U.S. cyber insurance loss ratio from 2020 to 2025",
    publishedAt: "2026-08-23T22:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-cyber-insurance-premiums-vs-incurred-losses-2026",
    layout: "default",
    content: `U.S. cyber insurers paid or set aside about **53 cents in losses and defense costs for each dollar of premium earned** in 2025, up from 49 in 2024 and still below the 67 of 2020 and 2021.

## Loss ratio

| Year | Loss ratio, % |
| --- | ---: |
| 2020 | 67 |
| 2021 | 67 |
| 2022 | 45 |
| 2023 | 42 |
| 2024 | 49 |
| 2025 | 53 |

The loss ratio is incurred losses plus defense costs, divided by earned premium. It leaves out commissions and other expenses, so it is not a measure of profit.

## Premiums stopped growing fast

| Year | Direct premium written by U.S. insurers, US$ billions |
| --- | ---: |
| 2020 | 2.74 |
| 2021 | 4.83 |
| 2022 | 7.22 |
| 2023 | 7.25 |
| 2024 | 7.08 |
| 2025 | about 7.5 |

Premiums at U.S.-domiciled insurers went from $2.74 billion in 2020 to $7.22 billion in 2022, then stayed close to that level. Counting surplus lines insurers based abroad, the 2025 total was about $9.5 billion, up 3.5% on 2024.

## Reported cybercrime

The FBI's Internet Crime Complaint Center recorded **$20.9 billion** in reported losses in 2025, including $3.0 billion from business email compromise. These are complaints from the public, not insurance claims, and the two should not be compared directly.

## Sources

Aon, [2024 U.S. cyber market update](https://www.aon.com/getmedia/e8087f7c-d1c0-4d15-af60-f4e3fb72bbe0/2024-US-Cyber-Market-Update.pdf) (2020 to 2024). Insurance Journal, [report on the NAIC's 2025 cyber insurance figures](https://www.insurancejournal.com/news/national/2026/10/27/890440.htm). Federal Bureau of Investigation, [2025 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf).

**Updated and corrected December 23, 2026:** the post now includes 2025. An earlier version showed dollar amounts of incurred losses that nobody publishes, worked out by multiplying two figures with different bases, and built its headline on them.`,
  },
  {
    id: "us-counties-with-no-local-news-outlet-2026",
    slug: "us-counties-with-no-local-news-outlet-2026",
    title:
      "Charted: 212 US Counties Have No Local News Outlet",
    excerpt:
      "Another 1,525 counties have only one, according to Medill's 2025 count. Almost 50 million people live in places with little or no local news.",
    category: "Politics",
    themeId: "local-information",
    imageUrl:
      "/images/politics-us-counties-with-no-local-news-outlet-2026-v2-hero.png",
    imageAlt:
      "Bar chart of people in counties with little local news in four states",
    publishedAt: "2026-08-23T22:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-counties-with-no-local-news-outlet-2026",
    layout: "default",
    content: `In 2025, **212 U.S. counties** had no local news outlet and another **1,525** had only one, according to the Medill School's State of Local News report. Almost 50 million people live in those counties.

## More counties with nothing

| Year | Counties with no local news outlet |
| --- | ---: |
| 2005 | about 150 |
| 2024 | 206 |
| 2025 | 212 |

Since 2005, close to 3,500 newspapers have vanished, a net loss of 3,400 after new ones are counted. Almost 80% of the counties without news are predominantly rural.

## Where the most people are affected

| State | People in counties with zero or one outlet |
| --- | ---: |
| Georgia | 5.0 million |
| Texas | 4.0 million |
| North Carolina | 2.9 million |
| Kentucky | 2.38 million |

These are the four states the report names. In Mississippi, 72% of people live in a county with limited access to local news.

## What may come next

Medill's watch list identifies 249 counties with more than a 40% likelihood of losing their only news source within ten years. That is a model estimate, not a count of closures.

## Sources

[Medill Local News Initiative, The State of Local News](https://localnewsinitiative.northwestern.edu/projects/state-of-local-news/2025/report/), 2025 edition.

**Corrected December 23, 2026:** an earlier version showed state population figures and a year-by-year path that the report does not publish, and understated Kentucky's figure. Those have been removed or corrected.`,
  },
  {
    id: "alliance-capacity-share-on-transpacific-2026",
    slug: "alliance-capacity-share-on-transpacific-2026",
    title:
      "Charted: Ocean Alliance Led Transpacific Shipping Capacity in Early 2026",
    excerpt:
      "Of about 5.2 million containers of capacity in February 2026, Ocean Alliance had 35.3%, Premier 21.4%, Gemini 17% and MSC 16%.",
    category: "Industry",
    themeId: "container-shipping",
    imageUrl:
      "/images/industry-alliance-capacity-share-on-transpacific-2026-v2-hero.png",
    imageAlt:
      "Bar chart of transpacific container capacity shares by shipping alliance",
    publishedAt: "2026-08-23T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "alliance-capacity-share-on-transpacific-2026",
    layout: "default",
    content: `In late February 2026, ships with space for about **5.2 million** standard containers (TEU) were deployed between Asia and North America, on 532 vessels, according to figures from the shipping data firm Alphaliner reported by The Loadstar. The **Ocean Alliance** held the largest share, **35.3%**.

## Who held the capacity

| Group | Share of transpacific capacity |
| --- | ---: |
| Ocean Alliance | 35.3% |
| Premier Alliance | 21.4% |
| Gemini | 17.0% |
| MSC | 16.0% |
| All other | 10.3% |

The three alliances together held 73.7%. "All other" is what remains after the four named groups. Total capacity was 3.2% lower than at the start of 2025, when 554 ships were deployed.

## Carriers moved in opposite directions

| Carrier | Change in transpacific capacity from a year earlier |
| --- | ---: |
| Hapag-Lloyd | +24.3% |
| MSC | +11.7% |
| ONE | +10.3% |
| CMA CGM | -15.2% |
| Maersk | -24.3% |
| Yang Ming | -30% |

Two of these changes have specific explanations. Yang Ming moved 108,600 TEU to the Asia to Europe trades as part of pooling ships within the Premier Alliance. Maersk closed a service to Tacoma and Alaska in February 2025. Maersk's partnership with Hapag-Lloyd, called Gemini, offered 884,500 TEU, about the same as the 883,200 TEU of the 2M agreement it had with MSC.

## The West Coast before and after the 2025 reshuffle

The alliances were reorganized in early 2025. 2M ended, Gemini began, and THE Alliance became the Premier Alliance without Hapag-Lloyd. Sea-Intelligence, another research firm, compared planned capacity from Asia to the North American West Coast.

| Group | March 2024 | March 2025 |
| --- | ---: | ---: |
| Ocean Alliance | 38.6% | 34.5% |
| THE Alliance | 24.1% | — |
| 2M | 14.8% | — |
| Premier Alliance | — | 22.4% |
| MSC | — | 14.3% |
| Gemini | — | 12.3% |
| All other | 22.5% | 16.4% |

These are schedules as planned in early 2025, on one coast only, so they should not be set directly beside the 2026 figures above.

## Sources

The Loadstar, [Post-CNY demand looks weak after transpacific capacity shuffle](https://theloadstar.com/post-cny-demand-looks-weak-after-transpacific-capacity-shuffle/), February 25, 2026, citing Alphaliner. Sea-Intelligence, [Sunday Spotlight 700 data](https://sea-intelligence.com/images/press_docs/ss700/20250204_-_Sea-Intelligence_Sunday_Spotlight_700_Press_Release.xlsx), February 2025.

**Rewritten December 23, 2026:** an earlier version showed capacity and rank for each carrier, a January 2025 split by alliance, East Coast shares and multi-year trend lines that our sources do not contain. They have been removed, and the West Coast figures now match Sea-Intelligence's data.`,
  },
  {
    id: "four-firm-beefpacking-share-2026",
    slug: "four-firm-beefpacking-share-2026",
    title:
      "Charted: Four Firms Slaughtered 81% of U.S. Fed Cattle in 2021",
    excerpt:
      "In some cattle regions buyers are far more concentrated than the national figure suggests, and cash sales have become a small share of the market.",
    category: "Food & Agriculture",
    themeId: "cattle-beef-squeeze",
    imageUrl:
      "/images/food-agriculture-four-firm-beefpacking-share-2026-v2-hero.png",
    imageAlt:
      "Line chart of the four largest packers' share of cattle slaughter",
    publishedAt: "2026-08-23T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "four-firm-beefpacking-share-2026",
    layout: "default",
    content: `Four companies slaughtered **81%** of U.S. steers and heifers in 2021, the cattle that supply most steaks and roasts. In 1980 the figure was **35.7%**.

## National concentration

| Year | Top four share, steers and heifers, % | Top four share, cows and bulls, % |
| --- | ---: | ---: |
| 2012 | 85 | 57 |
| 2013 | 85 | 60 |
| 2014 | 83 | 57 |
| 2015 | 85 | 58 |
| 2016 | 84 | 58 |
| 2017 | 83 | 55 |
| 2018 | 84 | 52 |
| 2019 | 85 | 50 |
| 2020 | 81 | 46 |
| 2021 | 81 | 47 |

The share for steers and heifers had reached 79.3% by 1995 and stayed in the low-to-mid 80s through 2021. Cow and bull slaughter is much less concentrated.

## Regions are tighter than the nation

Cattle are usually sold to plants within trucking distance, so national figures understate how few buyers a seller may have. A concentration index (HHI) rises as fewer firms hold more of a market. For steers and heifers it was **1,687** nationally in 2021. USDA reports that regional values ran from 2,200 to 2,400 in Kansas and Nebraska and above 3,200 in Texas, Oklahoma and New Mexico.

## Fewer cattle sold for cash

| Region, around March 2021 | Cash negotiated share of cattle purchases, % |
| --- | ---: |
| All U.S. | 20 |
| Kansas | 12.5 |
| Colorado | 8.3 |
| Texas, Oklahoma and New Mexico | 2.6 |

Most cattle are now priced by formula agreements, which often take their base price from these thinner cash sales.

## Recent packer margins

| Year | Estimated packer margin, US$ per head |
| --- | ---: |
| 2023 | 114 |
| 2024 | -75 |
| 2025 | -141 |

These are estimates by Sterling Marketing, as reported by the Meat Institute, a trade group. They are not company accounts. A loss in one year does not tell you how much market power packers have.

## Sources

U.S. Department of Agriculture, [Packers and Stockyards report to Congress, 2021 to 2022](https://www.ams.usda.gov/sites/default/files/media/PackersandStockyards2021_2022ReporttoCongress.pdf). USDA, [advance notice on cattle price discovery, Federal Register, October 11, 2024](https://www.govinfo.gov/content/pkg/FR-2024-10-11/pdf/2024-23528.pdf). Meat Institute, [beef cattle market update](https://www.meatinstitute.org/sites/default/files/documents/MI_BeefCattleMarketUpdate.pdf).

**Corrected December 23, 2026:** an earlier version plotted concentration values for Colorado and Iowa-Minnesota that had no source, had three yearly shares wrong and included plant-size and weekly margin figures we could not check.`,
  },
  {
    id: "women-and-men-in-apprentice-trades-2026",
    slug: "women-and-men-in-apprentice-trades-2026",
    title:
      "Charted: Women Are 15% of US Apprentices and Enter Very Different Jobs",
    excerpt:
      "Their share rose from 9.2% in 2014 to 14.8% in 2023. Nursing and child care are mostly women; the construction trades remain mostly men.",
    category: "Labor & Skills",
    themeId: "apprenticeship-pipelines",
    imageUrl:
      "/images/labor-skills-women-and-men-in-apprentice-trades-2026-v2-hero.png",
    imageAlt:
      "Bar chart of women's share of apprentices by occupation",
    publishedAt: "2026-08-23T20:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "women-and-men-in-apprentice-trades-2026",
    layout: "default",
    content: `Women made up **14.8%** of U.S. registered apprentices in fiscal 2023, up from **9.2%** in 2014. Their number rose from 32,766 to 108,140, while the number of men rose from 323,750 to 621,153. The counts include active apprentices and those who completed that year.

## Different jobs

| Occupation | Women | Men | Women's share |
| --- | ---: | ---: | ---: |
| Early childhood education | 3,620 | 97 | 97.4% |
| Medical assistant | 2,132 | 177 | 92.3% |
| Registered nurse | 5,559 | 797 | 87.5% |
| K-12 teacher | 1,487 | 244 | 85.9% |
| Nurse assistant | 7,733 | 1,772 | 81.4% |
| Correction officer | 1,325 | 3,670 | 26.5% |
| Heavy truck driver | 1,371 | 11,234 | 10.9% |
| Laborer | 1,687 | 24,681 | 6.4% |
| Carpenter | 2,004 | 36,205 | 5.2% |
| Electrician | 4,051 | 92,312 | 4.2% |
| Pipefitter | 743 | 20,727 | 3.5% |
| Plumber | 724 | 28,105 | 2.5% |

## Different industries

| Industry | Share of women apprentices | Share of men apprentices |
| --- | ---: | ---: |
| Public administration and military | 38.2% | 24.1% |
| Health and social care | 19.2% | 0.6% |
| Education | 11.1% | 15.4% |
| Construction | 11.0% | 42.6% |
| Other services | 6.1% | 4.1% |
| Manufacturing | 4.1% | 5.7% |

Construction took 42.6% of men and 11.0% of women, and women were 4.4% of construction apprentices. Health and social care was the reverse: 84.7% of its apprentices were women.

## Pay on completion

Across all occupations, the median woman completing an apprenticeship reported an exit wage of $22.00 an hour and the median man $34.00. Much of that reflects which occupations each enters. Within a single occupation the gap runs both ways: women carpenters reported $35.61 against $42.28 for men, and women plumbers $38.75 against $32.00.

## Sources

[Institute for Women's Policy Research](https://iwpr.org/wp-content/uploads/2024/03/IWPR-Apprenticeship-Report-March-2024.pdf), analysis of federal apprenticeship records for fiscal 2023 (Tables 1, 3a, 3b and 4). Occupations shown are among those with the most women apprentices.

**Corrected December 23, 2026:** an earlier version presented per-occupation changes over time that the source does not contain, and trade shares and industry figures that were wrong. Those have been removed or corrected.`,
  },
  {
    id: "office-vacancy-versus-conversion-pipelines-2026",
    slug: "office-vacancy-versus-conversion-pipelines-2026",
    title:
      "Charted: 90,300 Apartments Are in the Pipeline From Former Offices, and New York Leads",
    excerpt:
      "RentCafe counted 28% more units in the conversion pipeline at the start of 2026 than a year earlier. The markets with the most empty office space are not the same ones.",
    category: "Real Estate",
    themeId: "office-conversions",
    imageUrl:
      "/images/real-estate-office-vacancy-versus-conversion-pipelines-2026-v2-hero.png",
    imageAlt:
      "Bar chart of office-to-apartment conversion units by metro area in 2026",
    publishedAt: "2026-08-23T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "office-vacancy-versus-conversion-pipelines-2026",
    layout: "default",
    content: `At the start of 2026, **90,300 apartments** were in the pipeline to be created from office buildings in the United States, up **28%** from a year earlier, according to RentCafe.

## The pipeline has grown every year

| Start of year | Units in the pipeline |
| --- | ---: |
| 2022 | 23,100 |
| 2023 | 45,200 |
| 2024 | 55,300 |
| 2025 | 70,700 |
| 2026 | 90,300 |

A pipeline is not finished housing. It counts projects at various stages, and some will be delayed or dropped.

## Where the projects are

| Metro area | Units in the pipeline, start of 2026 |
| --- | ---: |
| New York | 16,358 |
| Washington, D.C. | 8,479 |
| Chicago | 4,360 |
| Los Angeles | 4,340 |
| Dallas | 3,966 |
| Denver | 2,991 |
| Philadelphia | 2,697 |
| Atlanta | 2,642 |
| Cleveland | 1,771 |
| Cincinnati | 1,770 |

New York's 16,358 units are nearly twice Washington's 8,479.

## Empty offices are not the same list

Cushman & Wakefield measures how much office space in each market is vacant.

| Office market | Vacancy, end of 2025 |
| --- | ---: |
| San Francisco | 33.1% |
| Seattle | 32.3% |
| Austin | 29.0% |
| Denver | 26.3% |
| Dallas | 25.9% |
| Chicago | 25.6% |
| Atlanta | 25.0% |
| Houston | 24.8% |
| Washington, D.C. | 22.8% |
| Philadelphia | 19.7% |
| Boston | 18.2% |
| Cleveland | 10.9% |

The U.S. average was 20.5%. San Francisco and Seattle had the most space empty by this measure, but neither is among RentCafe's 20 leading metros for conversions, the smallest of which had 1,109 units.

We do not divide one list by the other. The two firms draw their market boundaries differently, so a ratio would look more precise than it is.

## Sources

RentCafe, [office-to-apartment conversions, 2026](https://www.rentcafe.com/blog/rental-market/market-snapshots/adaptive-reuse-office-to-apartments-2026/). Cushman & Wakefield, [U.S. office MarketBeat, fourth quarter 2025](https://assets.cushmanwakefield.com/-/media/cw/marketbeat-pdfs/2025/q4/us-reports/national/q4-2025-office-marketbeat.pdf).

**Rewritten December 23, 2026:** an earlier version ranked markets by converted units per vacant square foot, using vacant space that had been estimated and unit counts we could not find for several cities. Its cost and incentive scores had no source.`,
  },
  {
    id: "hospital-system-clout-vs-commercial-prices-2026",
    slug: "hospital-system-clout-vs-commercial-prices-2026",
    title: "Withdrawn: Hospital system market share and commercial prices",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Health Economics",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T18:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The article gave admission shares and price ratios for named health systems with no reproducible method. It described a panel of 48 metros that held 30, and the headline price gap between concentrated and unconcentrated markets does not appear in its own metro figures.",
    },
  },
  {
    id: "institutional-share-of-single-family-rentals-2026",
    slug: "institutional-share-of-single-family-rentals-2026",
    title:
      "Charted: Large Investors Held a Quarter of Atlanta's Single-Family Rentals, but About 3% Nationally",
    excerpt:
      "Owners of more than 1,000 homes are concentrated in a handful of Sun Belt metros, according to a 2022 estimate from the Government Accountability Office.",
    category: "Real Estate",
    themeId: "institutional-landlords",
    imageUrl:
      "/images/real-estate-institutional-share-of-single-family-rentals-2026-v2-hero.png",
    imageAlt:
      "Bar chart of large investors' share of single-family rentals by metro area",
    publishedAt: "2026-08-23T17:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "institutional-share-of-single-family-rentals-2026",
    layout: "default",
    content: `Investors owning more than 1,000 homes held an estimated **25% of single-family rental homes in the Atlanta area** as of 2022. Across the whole country, their share was about **3%**.

## Where large investors are concentrated

| Metro area | Share of single-family rentals held by owners of over 1,000 homes, 2022 |
| --- | ---: |
| Atlanta | 25% |
| Jacksonville | 21% |
| Charlotte | 18% |
| Tampa | 15% |
| Phoenix | 14% |
| Orlando | 13% |
| Raleigh | 13% |
| Indianapolis | 12% |
| Memphis | 11% |
| Nashville | 11% |
| Las Vegas | 10% |
| Birmingham | 10% |
| Seattle | 9% |
| Dallas | 7% |
| Houston | 7% |
| Kansas City | 6% |
| Cincinnati | 5% |
| Miami | 5% |
| St. Louis | 4% |
| Columbus | 2% |

These estimates are from the U.S. Government Accountability Office (GAO), using Urban Institute data. They cover selected areas, not every metro.

## The definition changes the number

A lower threshold counts more owners. John Burns Research and Consulting, as cited by the Georgia Public Policy Foundation, put the Atlanta share for owners of **100 or more** homes at **27.9%**. GAO notes that there is no consistent definition of an institutional investor.

## What the figure is a share of

These are shares of **single-family homes that are rented**, not of all homes. Most single-family homes are lived in by their owners, so the share of all homes is much smaller.

## Sources

GAO, [highlights of report GAO-24-106643](https://www.manufacturedhomepronews.com/wp-content/uploads/2025/03/gao-24-106643-highlightsRentalHousingMarketPercentageOwnedbyInstitutionalInvestors1PagePDF-MHProNews.pdf) (copy hosted by a trade news site). Congressional Research Service, [report R49015](https://www.everycrsreport.com/reports/R49015.html). Georgia Public Policy Foundation, [institutional investors and housing affordability in metro Atlanta](https://www.georgiapolicy.org/publications/institutional-investors-and-housing-affordability-in-metro-atlanta/).

**Corrected December 23, 2026:** an earlier version showed a ZIP code chart and a year-by-year path that we could not find in any source, and gave a national share of 10.7%.`,
  },
  {
    id: "trucking-spot-rates-versus-carrier-exits-2026",
    slug: "trucking-spot-rates-versus-carrier-exits-2026",
    title:
      "Charted: Forced Revocations of Trucking Authority Doubled From 2019 to 2023",
    excerpt:
      "Federal records show 89,471 involuntary revocations in 2023 against 44,438 in 2019, as freight rates fell from their early 2022 high.",
    category: "Transport & Logistics",
    themeId: "trucking-market-churn",
    imageUrl:
      "/images/transport-logistics-trucking-spot-rates-versus-carrier-exits-2026-v2-hero.png",
    imageAlt:
      "Bar chart of involuntary trucking authority revocations by year",
    publishedAt: "2026-08-23T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "trucking-spot-rates-versus-carrier-exits-2026",
    layout: "default",
    content: `The federal trucking regulator involuntarily revoked the operating authority of carriers **89,471** times in 2023, about twice the **44,438** of 2019. The jump came as freight rates fell: the long-haul refrigerated rate tracked by the Agriculture Department went from $1.91 a mile in 2022 Q1 to $1.27 in 2025 Q3.

## Year by year

| Year | Involuntary revocations | Average rate per mile |
| --- | ---: | ---: |
| 2019 | 44,438 | $1.30 |
| 2020 | 41,969 | $1.53 |
| 2021 | 45,593 | $1.81 |
| 2022 | 79,459 | $1.58 |
| 2023 | 89,471 | $1.42 |
| 2024 | 79,855 | $1.47 |
| 2025 | 73,388 | $1.38 |

Rates were not low by past standards in 2023: that year's average, $1.42, was still above the 2019 average of $1.30.

The busiest quarter for revocations was 2023 Q1, with 23,488. In 2025 revocations were still 65% above their 2019 level.

## A revocation is not always a failed business

Authority can be revoked for a lapse in required insurance or other filings, and a carrier can get it back. A carrier revoked in two different months is counted twice. The counts cover common and contract authority and leave out revocations a carrier asked for.

The rate is for refrigerated loads hauled long distances, not for ordinary dry vans. The two series moving in opposite directions does not show that one caused the other; the number of carriers that entered the industry in earlier years matters too.

## Sources

Federal Motor Carrier Safety Administration, [revocation records](https://data.transportation.gov/resource/sa6p-acbp.json), last updated May 14, 2026; USDA Agricultural Marketing Service, [refrigerated truck rates](https://agtransport.usda.gov/resource/8xc6-nwjr.json).

**Rewritten December 23, 2026:** an earlier version showed revocation counts that were far too low, along with fleet concentration and exit-reason figures with no source. They have been removed.`,
  },
  {
    id: "employer-coverage-of-glp-1-weight-loss-drugs-2026",
    slug: "employer-coverage-of-glp-1-weight-loss-drugs-2026",
    title:
      "Charted: Employer Coverage of GLP-1s for Weight Loss Held at About 18% in 2026",
    excerpt:
      "Among firms with 200 or more workers, the share has barely moved in three years. Very few of those without coverage expect to add it soon.",
    category: "Health Economics",
    themeId: "glp1-spending",
    imageUrl:
      "/images/health-economics-employer-coverage-of-glp-1-weight-loss-drugs-2026-v2-hero.png",
    imageAlt:
      "Bar chart of employer coverage of GLP-1 drugs for weight loss by firm size",
    publishedAt: "2026-08-23T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "employer-coverage-of-glp-1-weight-loss-drugs-2026",
    layout: "default",
    content: `In 2026, **18%** of U.S. employers with 200 or more workers that offer health benefits covered GLP-1 drugs when used mainly for weight loss. That was about the same as in 2025 (19%) and 2024 (18%).

## Larger employers are more likely to cover them

| Employer size | Share covering GLP-1s for weight loss, 2026 |
| --- | ---: |
| 200 to 999 workers | 16% |
| 1,000 to 4,999 | 29% |
| 5,000 or more | 33% |

Among employers with 5,000 or more workers, the share was 33% in 2026, against 43% a year earlier. The survey's authors describe the two as similar, meaning the difference is within the range that sampling could produce.

## Cost

Among firms that cover these drugs for weight loss, **29%** said doing so had a significant effect on prescription drug spending. The figure was 61% among firms with 5,000 or more workers.

| Effect on prescription drug spending | Share of covering firms |
| --- | ---: |
| Significant | 29% |
| Moderate | 27% |
| Minor | 23% |
| No impact | 10% |
| Do not know | 11% |

## Who is unlikely to add it

Among firms that do not cover the drugs for weight loss, 1% said they were very likely to start within a year, 13% somewhat likely and 79% not likely. Forty percent of firms that do cover them require enrollees to see a clinician or join a lifestyle program.

These figures are about coverage for **weight loss**. Plans generally cover the drugs for diabetes.

## Sources

KFF, [2026 Employer Health Benefits Survey](https://files.kff.org/attachment/Employer-Health-Benefits-Survey-2026-Annual-Survey.pdf).

**Updated and corrected December 23, 2026:** the post now uses the 2026 survey. An earlier version included figures from other consultancies that we have not been able to check.`,
  },
  {
    id: "farm-share-of-the-food-dollar-2026",
    slug: "farm-share-of-the-food-dollar-2026",
    title:
      "Charted: Farms Got 12.6 Cents of Each U.S. Food Dollar in 2025",
    excerpt:
      "The farm share was 18.9 cents for food eaten at home and 7.5 cents for food away from home. Pay and benefits across the food system took about half.",
    category: "Food & Agriculture",
    themeId: "food-dollar-farm-share",
    imageUrl:
      "/images/food-agriculture-farm-share-of-the-food-dollar-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the farm share of the U.S. food dollar",
    publishedAt: "2026-08-23T16:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "farm-share-of-the-food-dollar-2026",
    layout: "default",
    content: `Of each dollar Americans spent on domestically produced food in 2025, farms received **12.6 cents** for the commodities they sold. The other **87.4 cents** went to processing, transport, wholesaling, retail and food service.

## At home and away from home

| Cents to farms per food dollar | 2024 | 2025 |
| --- | ---: | ---: |
| Food at home | 18.5 | 18.9 |
| All food | 12.4 | 12.6 |
| Food away from home | 7.5 | 7.5 |

Restaurant and other away-from-home meals involve more work after the farm, so the farm's share is much smaller.

## The same dollar, split another way

| Cents per food dollar | 2024 | 2025 |
| --- | ---: | ---: |
| Pay and benefits | 51.4 | 51.9 |
| Property income | 34.7 | 34.5 |
| Output taxes | 7.8 | 7.3 |
| Imported inputs (remainder) | 6.1 | 6.3 |

Pay and benefits took **51.9 cents** in 2025. We calculated the imported inputs line as the remainder of the dollar.

## The totals

Spending on domestically produced food was **$2.08 trillion** in 2025, and farms received **$261.5 billion** from selling commodities used in the food system. The food services industry alone added 35.5 cents of each dollar.

The farm share is what farms take in, not their profit. They pay for seed, feed, fuel and other inputs out of it.

## Sources

U.S. Department of Agriculture, Economic Research Service, [Food Dollar summary findings](https://www.ers.usda.gov/data-products/food-dollar/summary-findings).

**Updated and corrected December 23, 2026:** the post now uses 2025 data and USDA's revised 2024 figures. An earlier version also included product and egg price charts that we have not checked.`,
  },
  {
    id: "us-cattle-herd-at-seventy-year-lows-2026",
    slug: "us-cattle-herd-at-seventy-year-lows-2026",
    title:
      "Charted: The US Beef Cow Herd Is the Smallest Since 1961 and Beef Prices Are Up Sharply",
    excerpt:
      "There were 27.6 million beef cows at the start of 2026. Retail beef averaged $8.84 a pound in 2025, 52% more than in 2019.",
    category: "Food & Agriculture",
    themeId: "cattle-beef-squeeze",
    imageUrl:
      "/images/food-agriculture-us-cattle-herd-at-seventy-year-lows-2026-v2-hero.png",
    imageAlt:
      "Bar chart of retail beef prices rising from 2019 to 2025",
    publishedAt: "2026-08-23T16:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-cattle-herd-at-seventy-year-lows-2026",
    layout: "default",
    content: `On January 1, 2026, the United States had **27.6 million beef cows**, the fewest since 1961. The count of all cattle and calves was 86.2 million, according to the Agriculture Department. Beef cows are the breeding herd, so their number limits how many calves can follow.

## A smaller breeding herd

| January 1 | Beef cows (million) |
| --- | ---: |
| 1975 | 45.7 |
| 1990 | 32.5 |
| 2000 | 33.6 |
| 2015 | 29.3 |
| 2019 | 31.6 |
| 2021 | 30.9 |
| 2023 | 28.9 |
| 2025 | 27.9 |
| 2026 | 27.6 |

## Prices rose sharply

| Year | Wholesale cutout ($ per 100 lb) | Retail beef ($ per lb) |
| --- | ---: | ---: |
| 2014 | 239.21 | 5.60 |
| 2015 | 237.47 | 6.04 |
| 2016 | 206.68 | 5.74 |
| 2017 | 209.74 | 5.65 |
| 2018 | 214.06 | 5.69 |
| 2019 | 222.86 | 5.82 |
| 2020 | 236.36 | 6.38 |
| 2021 | 280.20 | 6.95 |
| 2022 | 263.94 | 7.30 |
| 2023 | 299.02 | 7.60 |
| 2024 | 307.99 | 8.01 |
| 2025 | 359.15 | 8.84 |

From 2019 to 2025 the wholesale value of Choice beef rose 61% and the all-fresh retail price 52%. Tight supply is one reason. Demand, costs and inflation also affect prices, and these figures do not separate them.

## Where the cows are

| State | Share of US beef cows |
| --- | ---: |
| Texas | 14.7% |
| Oklahoma | 7.1% |
| Missouri | 6.5% |
| Nebraska | 5.7% |
| South Dakota | 5.3% |
| Montana | 4.5% |
| Kansas | 4.1% |
| North Dakota | 3.2% |

## Sources

[USDA National Agricultural Statistics Service, Cattle report](https://esmis.nal.usda.gov/sites/default/release-files/795748/catl0126.txt), January 2026; [USDA Foreign Agricultural Service database](https://apps.fas.usda.gov/psdonline/downloads/psd_livestock_csv.zip) for the herd since 1960; USDA Economic Research Service [retail price history](https://www.ers.usda.gov/media/5028/historical-monthly-price-spread-data-for-beef-pork-broilers.csv?v=42616) and [wholesale prices](https://www.ers.usda.gov/media/5538/wholesale-prices.xlsx?v=43346); annual retail prices are averages of the monthly figures.

**Corrected December 23, 2026:** an earlier version had the wholesale price wrong in most years, by about $31 per 100 pounds in 2025, understated recent retail prices and state shares, and showed drought figures with no source. Those have been corrected or removed.`,
  },
  {
    id: "us-generic-sterile-injectable-shortages-2026",
    slug: "us-generic-sterile-injectable-shortages-2026",
    title:
      "Charted: Sterile Injectables Were 71% of U.S. Drug Shortages at the End of 2025",
    excerpt:
      "Of 75 active shortages in the U.S. Pharmacopeia's count, most were injected drugs, and the average shortage had lasted more than five years.",
    category: "Health Economics",
    themeId: "generic-drug-supply",
    imageUrl:
      "/images/health-economics-us-generic-sterile-injectable-shortages-2026-v2-hero.png",
    imageAlt:
      "Bar chart of U.S. drug shortages by dosage form at the end of 2025",
    publishedAt: "2026-08-23T16:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-generic-sterile-injectable-shortages-2026",
    layout: "default",
    content: `At the end of 2025 there were **75** active drug shortages in the United States in the count used by the U.S. Pharmacopeia (USP), and **71%** of them involved **sterile injectable** drugs, according to the organization's annual report.

## By type of medicine

| Dosage form | Share of shortages |
| --- | ---: |
| Sterile injectables | 71% |
| Oral solids | 16% |
| Everything else | 13% |

"Everything else" is what remains after the two named groups.

## Shortages are lasting longer

The average shortage had lasted more than 5 years at the end of 2025, up from 4.3 years in 2024 and about 2 years in 2019. Only 4 of the 75 were first reported in 2025.

Product discontinuations rose from **106** in 2024 to **170** in 2025, the most since 2019. Oral solids made up 55% of them and injectables 29%.

## Where injectables are made

| Where made | Share of injectable volume | Share of injectable volume in shortage |
| --- | ---: | ---: |
| United States | 47% | 57% |
| European Union | 20% | 5% |
| India | 16% | 26% |

The United States makes more of the injectables in shortage than its share of all injectables, so domestic production does not by itself protect supply.

## A different count

The American Society of Health-System Pharmacists counts shortages differently. Its number stood at 225 at the end of the third quarter of 2026, below a high of 323 in early 2024. The two counts should not be compared.

## Sources

USP, [annual drug shortages report announcement](https://www.biospace.com/press-releases/usp-annual-drug-shortages-report-finds-rising-discontinuations-hidden-upstream-risk), and coverage of the report by [Healio](https://www.healio.com/news/hematology-oncology/20260617/drug-shortages-lasting-longer-discontinuations-at-highest-level-since-2019), [Pharmaceutical Commerce](https://www.pharmaceuticalcommerce.com/view/how-drug-discontinuations-surged-despite-shortage-numbers-declining) and [Pharmaceutical Manufacturing](https://www.pharmamanufacturing.com/quality-risk/supply-chain/article/55383266/geographic-distribution-of-manufacturing-remains-a-driver-of-drug-shortages-usp). The pharmacists' count is as reported by [CancerNetwork](https://www.cancernetwork.com/view/flood-damaged-plant-may-prolong-us-chemotherapy-shortages-to-2028).

**Rewritten December 23, 2026:** an earlier version showed a yearly series for the injectable share from 2019 to 2024 and a split by number of suppliers that we could not find in any source. They have been removed.`,
  },
  {
    id: "freight-rail-velocity-versus-shipper-rates-2026",
    slug: "freight-rail-velocity-versus-shipper-rates-2026",
    title:
      "Charted: Freight Cars Waited Longer in Rail Yards in Early 2018 Than in 2022",
    excerpt:
      "Average yard dwell at five large U.S. railroads hit 27.4 hours in early 2018, above the 24.4 hours of 2022. It was 20.8 hours in the third quarter of 2026.",
    category: "Transport & Logistics",
    themeId: "freight-rail-performance",
    imageUrl:
      "/images/transport-logistics-freight-rail-velocity-versus-shipper-rates-2026-v2-hero.png",
    imageAlt:
      "Bar chart of average rail yard dwell hours at selected quarters",
    publishedAt: "2026-08-23T16:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "freight-rail-velocity-versus-shipper-rates-2026",
    layout: "default",
    content: `Terminal dwell is the number of hours a freight car waits in a yard. Averaged across five large railroads, it reached **27.4 hours** in the first quarter of 2018. The better known congestion of 2022 peaked lower, at **24.4 hours**. In the third quarter of 2026 it was 20.8.

## Speed and dwell at key points

| Quarter | Dwell (hours) | Train speed (mph) |
| --- | ---: | ---: |
| 2018 Q1 | 27.4 | 22.5 |
| 2019 Q4 | 20.1 | 24.2 |
| 2020 Q2 | 19.8 | 26.2 |
| 2022 Q1 | 24.4 | 22.5 |
| 2026 Q3 | 20.8 | 23.3 |

Trains were slowest in 2022 at 22.0 mph, in 2022 Q2. In the quarter just before the pandemic they ran at 24.2 mph.

## The railroads did not move together

| Railroad | Dwell 2019 | Dwell 2022 | Dwell 2025 |
| --- | ---: | ---: | ---: |
| BNSF | 28.9 | 27.1 | 21.9 |
| CN (U.S.) | 15.7 | 16.8 | 16.1 |
| CSX | 18.3 | 23.3 | 20.8 |
| Norfolk Southern | 19.4 | 26.2 | 22.5 |
| Union Pacific | 24.6 | 24.3 | 21.0 |

| Railroad | Speed 2019 | Speed 2022 | Speed 2025 |
| --- | ---: | ---: | ---: |
| BNSF | 23.7 | 25.6 | 26.1 |
| CN (U.S.) | 22.3 | 23.0 | 24.4 |
| CSX | 25.3 | 23.3 | 24.5 |
| Norfolk Southern | 22.3 | 19.2 | 22.1 |
| Union Pacific | 23.8 | 23.9 | 24.3 |

## How these figures are built

Each railroad reports weekly to the Surface Transportation Board. We averaged each railroad's systemwide figure by quarter and year, then took a simple average of BNSF, CN's U.S. lines, CSX, Norfolk Southern and Union Pacific, which report throughout. Canadian Pacific and Kansas City Southern are left out because they merged partway through. The average does not weight railroads by size, and each defines its own network, so levels are not strictly comparable between them.

These figures describe operations. They do not show what shippers paid.

## Sources

[Surface Transportation Board rail service data](https://www.stb.gov/reports-data/rail-service-data/), weekly reports from March 2017 to December 2026.

**Rewritten December 23, 2026:** an earlier version showed speed and dwell values that did not match the Board's data and a revenue index with no source. They have been removed.`,
  },
  {
    id: "registered-apprenticeships-vs-trades-retirements-2026",
    slug: "registered-apprenticeships-vs-trades-retirements-2026",
    title: "Withdrawn: Apprenticeships and retirements in the trades",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Labor & Skills",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T16:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The state figures were estimates, and the headline count of states falling short did not follow from the article's own data.",
    },
  },
  {
    id: "plasma-center-density-vs-poverty-2026",
    slug: "plasma-center-density-vs-poverty-2026",
    title: "Withdrawn: Plasma donation centers and poverty",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Global Systems",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T14:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The figures comparing center density with local poverty were estimates with no matching of records behind them, and they contradicted each other.",
    },
  },
  {
    id: "ogallala-aquifer-saturated-thickness-decline-2026",
    slug: "ogallala-aquifer-saturated-thickness-decline-2026",
    title:
      "Charted: The Ogallala Aquifer's Water Level Has Fallen 44 Feet in Texas and 16.5 Feet Overall",
    excerpt:
      "Between about 1950 and 2019 the aquifer lost 286.4 million acre-feet of water, and Texas accounted for about 59% of the net loss.",
    category: "Global Systems",
    themeId: "freshwater-basins",
    imageUrl:
      "/images/global-systems-ogallala-aquifer-saturated-thickness-decline-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the change in Ogallala aquifer water levels by state",
    publishedAt: "2026-08-23T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ogallala-aquifer-saturated-thickness-decline-2026",
    layout: "default",
    content: `Water levels in the High Plains aquifer, often called the Ogallala, fell by an average of **44.1 feet in Texas** between about 1950 and 2019. The average fall across the whole aquifer was **16.5 feet**.

## Change in water level by state

| State | Average change in water level, feet, about 1950 to 2019 |
| --- | ---: |
| Texas | -44.1 |
| Kansas | -27.3 |
| New Mexico | -19.1 |
| Oklahoma | -14.2 |
| Colorado | -14.0 |
| Wyoming | -0.8 |
| Nebraska | -0.4 |
| South Dakota | 0.5 |

These are area-weighted averages over each state's part of the aquifer, leaving out areas where there is little or no water-bearing thickness. Averages hide much larger local declines and some local rises.

## Water lost from storage

| State | Change in recoverable water, million acre-feet |
| --- | ---: |
| Texas | -169.6 |
| Kansas | -72.0 |
| Colorado | -18.3 |
| Oklahoma | -12.1 |
| New Mexico | -11.4 |
| Nebraska | -2.7 |
| Wyoming | -0.5 |
| South Dakota | 0.2 |

The aquifer held about 2.91 billion acre-feet in 2019, **286.4 million acre-feet less** than around 1950. Texas accounted for about 59% of that net loss.

## What we do not show

This post does not estimate how many years of water any county has left. That depends on local thickness, pumping and recharge, and we have not checked county-level data.

## Sources

U.S. Geological Survey, [Water-level and storage changes in the High Plains aquifer, predevelopment to 2019 and 2017 to 2019, Scientific Investigations Report 2023-5143](https://pubs.usgs.gov/sir/2023/5143/sir20235143.pdf).

**Rewritten December 23, 2026:** an earlier version gave county-by-county decline rates and years of water remaining that had no source. They have been removed.`,
  },
  {
    id: "veterinary-antibiotic-sales-vs-human-use-2026",
    slug: "veterinary-antibiotic-sales-vs-human-use-2026",
    title:
      "Charted: In the EU, People Now Use More Antibiotics Than Farm Animals, Kilo for Kilo",
    excerpt:
      "Europe's 2024 figures were 137.6 mg per kg for people and 89.2 for food animals. U.S. farm antibiotic sales rose 16% the same year.",
    category: "Global Systems",
    themeId: "antimicrobial-resistance",
    imageUrl:
      "/images/global-systems-veterinary-antibiotic-sales-vs-human-use-2026-v2-hero.png",
    imageAlt:
      "Bar chart comparing EU antimicrobial use in people and food animals",
    publishedAt: "2026-08-23T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "veterinary-antibiotic-sales-vs-human-use-2026",
    layout: "default",
    content: `In the European Union in 2024, people consumed **137.6 milligrams** of antimicrobials for each kilogram of body weight, and food-producing animals **89.2 milligrams**. Measured this way, the human rate is now the higher one.

## Why measure per kilogram

Farm animals together weigh far more than people, so total tonnes mostly reflect how many animals there are. Dividing by estimated body weight puts the two on a comparable footing. The figures come from a joint report by three European agencies.

| User, EU, 2024 | mg per kg of estimated biomass |
| --- | ---: |
| People | 137.6 |
| Food animals | 89.2 |

## Europe's trend for animals

| Year | Sales for farmed animals, mg/PCU |
| --- | ---: |
| 2018 | 118.3 |
| 2019 | 95.6 |
| 2020 | 101.5 |
| 2021 | 96.9 |
| 2022 | 84.8 |
| 2023 | 85.9 |
| 2024 | 89.9 |
| 2025 | 96.5 |

PCU, or population correction unit, is the older European measure of animal weight. The EU aims for 59.2 mg/PCU by 2030. In the newer per-kilogram measure, 2025 sales were 49.0 mg/kg, up 6.1% from 2024.

## The United States counts tonnes

| Year | Medically important antimicrobials sold for food animals, tonnes |
| --- | ---: |
| 2015 | 9,703 |
| 2016 | 8,356 |
| 2017 | 5,559 |
| 2018 | 6,032 |
| 2019 | 6,189 |
| 2020 | 6,002 |
| 2021 | 5,990 |
| 2022 | 6,246 |
| 2023 | 6,128 |
| 2024 | 7,097 |

U.S. sales rose **16%** in 2024. Swine accounted for 42.7% and cattle 41.1%. **Medically important** means drug classes also used in human medicine. These are sales figures, not a record of what was given to animals, and they are in tonnes, so they cannot be set directly against the European rates.

## Sources

European Medicines Agency with ECDC and EFSA, [JIACRA V report](https://www.ema.europa.eu/en/documents/report/ema-ecdc-efsa-fifth-joint-inter-agency-report-integrated-analysis-antimicrobial-agent-consumption-occurrence-antimicrobial-resistance-bacteria-humans-food-producing-animals-eu-eea-jiacra-v_en.pdf), and [annual veterinary antimicrobial sales report, 2025](https://www.ema.europa.eu/en/documents/report/european-sales-use-antimicrobials-veterinary-medicine-annual-surveillance-report-2025_en.pdf). U.S. Food and Drug Administration, [sales and distribution data, 2015 to 2024](https://www.fda.gov/media/189753/download?attachment).

**Rewritten December 23, 2026:** an earlier version used older editions, showed wrong values for several years in Europe and the United States, and included China and worldwide figures that we have not rechecked. Those have been removed.`,
  },
  {
    id: "single-owner-subsea-cable-risk-2026",
    slug: "single-owner-subsea-cable-risk-2026",
    title: "Withdrawn: Single-owner risk in subsea cables",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Technology",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T14:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The headline share and the route length series had no source, and the article's own data did not add up to the figures in its text.",
    },
  },
  {
    id: "corn-and-soybean-export-chokepoints-2026",
    slug: "corn-and-soybean-export-chokepoints-2026",
    title:
      "Charted: Brazil and the US Ship 83% of the World’s Soybean Exports",
    excerpt:
      "Brazil’s share of soybean exports went from 40.9% to 61.2% in ten years. China buys 59.6% of all soybean imports.",
    category: "Global Systems",
    themeId: "staple-crop-markets",
    imageUrl:
      "/images/global-systems-corn-and-soybean-export-chokepoints-2026-v2-hero.png",
    imageAlt:
      "Bar chart of shares of world soybean exports by country",
    publishedAt: "2026-08-23T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "corn-and-soybean-export-chokepoints-2026",
    layout: "default",
    content: `Two countries supply most of the soybeans traded across borders. In the 2025/26 marketing year, Brazil shipped **61.2%** of world exports and the United States **22.1%**. Ten years earlier they were almost level, at 40.9% and 39.8%.

## Soybeans: Brazil pulled away

| Year | Brazil | United States | Argentina |
| --- | ---: | ---: | ---: |
| 2015/16 | 40.9% | 39.8% | 7.5% |
| 2016/17 | 42.7% | 39.9% | 4.8% |
| 2017/18 | 49.6% | 37.9% | 1.4% |
| 2018/19 | 50.2% | 32.0% | 6.1% |
| 2019/20 | 55.6% | 27.6% | 6.0% |
| 2020/21 | 49.4% | 37.3% | 3.1% |
| 2021/22 | 51.2% | 37.9% | 1.9% |
| 2022/23 | 55.6% | 31.4% | 2.4% |
| 2023/24 | 58.6% | 26.1% | 2.9% |
| 2024/25 | 56.0% | 27.9% | 4.3% |
| 2025/26 | 61.2% | 22.1% | 4.8% |

Demand is concentrated too. China took **59.6%** of world soybean imports in 2025/26.

## Corn: more sellers, and a changing leader

| Year | United States | Brazil | Argentina | Ukraine |
| --- | ---: | ---: | ---: | ---: |
| 2015/16 | 40.0% | 11.6% | 17.9% | 13.8% |
| 2016/17 | 36.0% | 19.5% | 16.1% | 13.2% |
| 2017/18 | 41.4% | 16.1% | 15.0% | 12.1% |
| 2018/19 | 28.7% | 21.7% | 20.4% | 16.6% |
| 2019/20 | 26.1% | 20.3% | 21.0% | 16.7% |
| 2020/21 | 38.1% | 11.4% | 22.4% | 13.0% |
| 2021/22 | 30.3% | 23.3% | 16.8% | 13.0% |
| 2022/23 | 23.4% | 30.0% | 14.0% | 15.0% |
| 2023/24 | 29.7% | 19.8% | 18.8% | 15.3% |
| 2024/25 | 38.9% | 22.4% | 15.5% | 10.7% |
| 2025/26 | 40.3% | 17.6% | 21.3% | 10.3% |

The United States shipped the most corn in 2025/26, 40.3% of the world total, but it has not always led: in 2022/23 Brazil did.

## What this does not show

These are shares by country of origin. They do not show which ports or waterways the grain passes through. The 2025/26 figures are still estimates and can be revised. Each country's marketing year starts in a different month.

## Sources

USDA Foreign Agricultural Service, [Production, Supply and Distribution database](https://apps.fas.usda.gov/psdonline/app/index.html): soybean and corn exports and imports, downloaded December 23, 2026.

**Rewritten December 23, 2026:** an earlier version showed port shares and a year-by-year path that no source had published. They have been removed.`,
  },
  {
    id: "us-work-stoppage-idleness-versus-union-density-2026",
    slug: "us-work-stoppage-idleness-versus-union-density-2026",
    title:
      "Charted: Manufacturing Led 2024 Idle Days at 7.7% Density — Utilities at 17.8% Logged Zero",
    excerpt:
      "BLS major-work-stoppage idle days do not simply track where union coverage is already high. In 2024, manufacturing posted 1.32M idle days at 7.7% membership while utilities — the densest large private industry at 17.8% — had no major-idle table entry.",
    category: "Economics",
    themeId: "organized-labor",
    imageUrl:
      "/images/economics-us-work-stoppage-idleness-versus-union-density-2026-hero.png",
    imageAlt:
      "Dark navy cinematic data-viz of amber idle-day bars rising against teal union-coverage markers with scattered industry nodes",
    publishedAt: "2026-08-23T12:00:00Z",
    featured: true,
    visualization: "us-work-stoppage-idleness-versus-union-density-2026",
    layout: "default",
    content: `Major work stoppages are rare enough that a handful of contracts can rewrite the national idle-day ledger — and common enough that desks still treat “high union density” as a proxy for “where the strikes are.” That proxy fails the 2024–2025 cross-section. The Bureau of Labor Statistics Work Stoppages Program counts stoppages involving **1,000 or more workers** lasting at least one weekday shift [BLS WSP]. Overlay those idle days on CPS union **membership** and **representation (coverage)** rates, and the map is a scatter, not a staircase.

The interactive dashboard above pairs **2024 industry idle days** (BLS Economics Daily industry table) with **2025 CPS coverage** (Union Members Table 3). Toggle **Scatter**, **Rank**, **Timeline**, and **Ownership**; switch the metric between days idle and workers idled; filter goods, services, or infrastructure bands. The headline is deliberately two-sided: **manufacturing** logged **1.32 million** cumulative days idle at **7.7%** membership, while **utilities** — the highest major private membership rate at **17.8%** — do not appear on the 2024 major-idle industry table at all [BLS WSP 2024] [BLS Union Members 2025].

## Scoreboard: idle days versus coverage

| Industry / sector | Days idle (2024) | Workers idled (2024) | Membership % (2025) | Coverage % (2025) |
| --- | ---: | ---: | ---: | ---: |
| Manufacturing | **1,316,000** | 38,000 | 7.7 | 8.4 |
| Educational services | 782,200 | **110,400** | 13.4 | 15.7 |
| Information | 620,800 | 19,600 | 6.6 | 7.6 |
| Accommodation & food | 236,200 | 16,400 | 2.4 | 2.9 |
| Health care & social assistance | 159,900 | 16,100 | 6.8 | 8.0 |
| Transportation & warehousing | 28,000 | 7,000 | 13.6 | 14.9 |
| Construction | 48,000 | 1,000 | 11.1 | 12.0 |
| Utilities | **0** (no table entry) | 0 | **17.8** | **18.8** |
| Private industry (ownership) | 2,997,400 | 158,200 | 5.9 | 6.8 |
| State & local government | 366,700 | 113,300 | ~32 (public) | ~36 (public) |

Read the table as a **mismatch ledger**. Education led **headcount**; manufacturing led **duration-weighted idle days**; utilities led **private density** without a 2024 major-idle footprint. High coverage is neither necessary nor sufficient for a large idle-day print.

## What BLS counts — and what it does not

A “day of idleness” is a scheduled weekday (Monday–Friday, excluding federal holidays) when a counted worker does not work because of a major stoppage. BLS multiplies workers by lost workdays in the reference month [BLS WSP]. The program **does not separate strikes from lockouts**, and it **excludes secondary idleness** at suppliers or customers. Only disputes that clear the **1,000-worker** threshold enter the major series. Shop-floor walkouts below that bar — and many short private disputes — never hit this dashboard.

Union rates come from a different survey. The CPS Union Members release measures wage-and-salary workers who are **members** or **represented** by a union on their principal job. Representation is the broader “coverage” concept used on the scatter’s X-axis [BLS Union Members 2025]. For 2025, BLS warns that annual averages are **11-month** figures excluding October (federal shutdown), so year-to-year CPS comparisons are not strictly clean. That caveat matters for trend chatter; it does not erase the cross-industry ranking that puts utilities atop private membership and finance near the floor.

## The scatter: mid-coverage industries carried the idle-day mass

If idle days simply followed density, the ≥12% coverage cluster (education, construction, transportation, utilities) would dominate the Y-axis. It does not. Summing 2024 idle days into coverage buckets shows the **5–12%** band — manufacturing, information, health care — holding more cumulative idle days than the high-coverage band. Education is the high-density exception that actually shows up: **782,200** idle days at **15.7%** coverage. Transportation sits at **14.9%** coverage with only **28,000** idle days. Utilities sit at **18.8%** coverage with a disclosed zero on the major-idle table.

Information is the other instructive outlier. At **6.6%** membership — near the private average — it still produced **620,800** idle days in 2024, a duration story more than a density story. Accommodation and food services deepen the point from the other side: **2.4%** membership and still **236,200** idle days. Low coverage does not mean an industry is strike-proof on the major series; it means fewer workers are covered, not that every covered dispute is short.

## Education leads people; manufacturing leads days

Workers idled and days idle answer different operational questions. In 2024, educational services involved **110,400** workers — the largest headcount on the industry table — while manufacturing’s **38,000** workers generated **1.32 million** days idle [BLS WSP 2024]. Average duration (days idle ÷ workers) is a desk ratio, not a BLS product, but the arithmetic is blunt: manufacturing disputes that cleared the major threshold lasted much longer on a worker-weighted basis than the education cluster.

That split also explains why ownership totals can look paradoxical. In 2024, **private** employers accounted for most idle days (**3.0 million**) even though **public-sector** membership (**32.2%** in 2024, **32.9%** in 2025) is more than five times the private rate (**5.9%**) [BLS WSP 2024] [BLS Union Members 2025]. Dense public bargaining units can idle many people for shorter calendars; a smaller set of private industrial and media stoppages can dominate the day-count. In 2025 the ownership balance flipped on headcount — state and local government idled **232,800** workers versus **74,000** in private industry — while cumulative days idle stayed closer (**711,600** government vs **784,400** private) [BLS WSP 2025]. Density shapes who can strike; contract calendars and industry structure shape how many days the ledger records.

## The 2023 spike is not the 2025 baseline

Annual idle days jumped to **16.7 million** in 2023 — an order of magnitude above the mid-2010s quiet years — then fell to **3.36 million** in 2024 and **1.99 million** in 2025 [BLS WSP]. Stoppages beginning in the year stayed near **30–33** across 2023–2025; the volatility is duration and who is idled, not a simple explosion in the count of major disputes. The 2023 industry headcount table is dominated by **information** (**171,500** workers), then health care and education, with manufacturing at **61,200** [BLS WSP 2023]. Overlay 2025 membership rates and again the ranking is not density-ordered: information and health care out-idled education on workers despite lower membership rates.

Treat 2023 as a **spike year**, not a new steady state. The dashboard’s timeline panel shows stoppage counts recovering from the 2020 trough while idle-day totals remain noisy. A single long multi-employer stoppage can overwhelm a year of shorter public disputes. That is why “are strikes happening where density is high?” needs a year label and a metric label before it gets a yes or no.

## 2025: service sectors own the worker share

For stoppages beginning in 2025, BLS reports **306,800** workers idled and **1.99 million** cumulative days idle. **Service-providing** industries accounted for **98%** of those workers: education and health services alone **196,500** (**64%**), public administration **82,300**, other services **21,800**, and manufacturing only **6,200** (**2%**) [BLS WSP 2025]. The worker-share chart is therefore a public-services story in 2025 — consistent with elevated public density — even as the private idle-day total still slightly exceeds the state/local day total.

That is the cleanest way to reconcile the two series. **Coverage is highest in government and a few private infrastructure niches. Major idle days in recent years have clustered in education, health, information, and manufacturing — only one of which sits in the top private density tier.** Asking whether strikes “happen where density is already high” gets a partial yes for education and public administration, and a clear no for utilities-versus-manufacturing and for accommodation-and-food’s low-density idle print.

## Caveats and reading rules

- **Threshold bias:** The major series ignores disputes under 1,000 workers. Industry rankings can miss fragmented private organizing.
- **Strike vs lockout:** BLS combines both; idle days are not a pure “worker power” index.
- **Secondary effects:** Supplier and customer downtime is out of scope.
- **CPS vs WSP:** Membership/coverage and idle days come from different instruments and reference periods; the scatter is a joint desk construction.
- **2025 CPS:** Eleven-month averages excluding October; use levels more carefully than one-year deltas.
- **Utilities zero:** Absence from the 2024 industry idle-day table is treated as zero major idle days for that published cut — not proof that no utility dispute existed below the major threshold.
- **Occupation vs industry:** Teachers drive education’s density; CPS industry rows mix public and private employers inside some service sectors.

## Bottom line for the density question

Union coverage tells you where contracts and dues already sit. Major-work-stoppage idle days tell you where large, recorded disputes burned calendar time. In the latest clean industry cross-section, those two maps rhyme only in places — education above all — and diverge sharply where **utilities’ peak private density meets a blank idle-day cell** and **manufacturing’s mid-single-digit density meets the largest idle-day total**. Strikes are not a simple function of how unionized an industry already is; they are a function of bargaining calendars, unit size, duration, and which disputes clear BLS’s major gate.

Sources:
[BLS WSP]: U.S. Bureau of Labor Statistics — Work Stoppages Program. https://www.bls.gov/wsp/
[BLS WSP 2024]: U.S. Bureau of Labor Statistics — Major Work Stoppages in 2024. https://www.bls.gov/news.release/archives/wkstp_02202025.htm
[BLS WSP 2023]: U.S. Bureau of Labor Statistics — Major Work Stoppages in 2023. https://www.bls.gov/news.release/archives/wkstp_02212024.htm
[BLS WSP 2025]: U.S. Bureau of Labor Statistics — Major Work Stoppages in 2025. https://www.bls.gov/news.release/wkstp.htm
[BLS Union Members 2025]: U.S. Bureau of Labor Statistics — Union Members — 2025 (Table 3). https://www.bls.gov/news.release/union2.nr0.htm`,
  },
  {
    id: "us-state-pension-funded-ratios-2026",
    slug: "us-state-pension-funded-ratios-2026",
    title:
      "Charted: Top 5 States Hold 55% of U.S. Public Pension Unfunded Liability",
    excerpt:
      "Equable end-2025 estimates put the national funded ratio at 82.5% with $1.27T still unfunded. California and Illinois alone account for ~36% of that shortfall — while seven jurisdictions sit at or above full funding.",
    category: "Finance",
    themeId: "pension-funding",
    imageUrl:
      "/images/finance-us-state-pension-funded-ratios-2026-hero.png",
    imageAlt:
      "Dark navy cinematic illustration of a US map with rose concentration bars for pension debt and a teal funded-ratio gauge",
    publishedAt: "2026-08-23T09:00:00Z",
    featured: true,
    visualization: "us-state-pension-funded-ratios-2026",
    layout: "default",
    content: `A national average funded ratio of **82.5%** sounds almost healthy — until you notice that **$1.27 trillion** of promised benefits still lack matching assets [Equable Jan 2026], and that a thin slice of states owns most of that gap. Equable Institute’s State of Pensions 2025 January update, read beside Boston College’s Center for Retirement Research (CRR) Public Plans Database path and Pew’s longer funding-gap series, shows a **split map**: seven jurisdictions at or above full funding, three states still below 60%, and a dollar shortfall that is **highly concentrated**.

The dashboard above answers two linked questions. First, what is the **distribution** of statewide funded ratios? Second, how concentrated is **unfunded actuarial accrued liability (UAAL)** — the dollar gap between assets and accrued benefits — in a handful of large systems? Toggle **UAAL share**, **Funded bins**, **Funded × UAAL**, and **National path**; filter by census region; rank by UAAL dollars or funded percent.

## Scoreboard: funded ratio is not the same as UAAL

| Metric (Equable end-2025 est.) | Value | Why it matters |
| --- | ---: | --- |
| National funded ratio | **82.5%** | Up from 78.0% in 2024 |
| National UAAL | **$1.27T** | Down from $1.54T, still >$1T |
| Top-5 states’ UAAL share | **54.6%** | CA, IL, TX, NJ, PA |
| CA + IL UAAL share | **36.4%** | Two states, more than a third of the gap |
| Jurisdictions ≥100% funded | **7** | DC, TN, NE, WI, WA, UT, SD |
| States <60% funded | **3** | MS, KY, IL |
| CRR PPD actuarial funded (FY 2025) | **77.7%** | Different measurement basis |

Funded ratio is assets divided by accrued liabilities. UAAL is the **dollar remainder**. A mid-sized state at 58% funded can look worse on the ratio chart than California at 84% — yet California’s **$256B** shortfall dwarfs Kentucky’s **$36B** because the liability base is so much larger [Equable Jan 2026]. Desks that only rank by percentage miss the fiscal geography of who actually owes the debt.

## The concentration curve: top states own the shortfall

Order states by **positive UAAL** and stack their shares against Equable’s **$1.27T** national shortfall. The cumulative curve rises fast:

- **California** (~$256B) and **Illinois** (~$206B) together are about **36%** of national UAAL.
- Add **Texas**, **New Jersey**, and **Pennsylvania** and the top five reach roughly **55%**.
- The top ten clear about **70%**.

That concentration is the headline for budget officers and rating desks. Improving the *national average* funded ratio can coexist with stubborn stress in a few large systems. Illinois sits at **54%** funded with the second-largest dollar gap; New Jersey is near **60%** funded with ~**$86B** UAAL; California’s statewide average is a more respectable **84%**, but its absolute shortfall still leads the country because CalPERS, CalSTRS, and large municipal plans are enormous.

Texas illustrates the other side of the coin: an **82.5%** funded ratio — right on the national average — still produces ~**$87B** of UAAL simply because the liability stock is large. Ratio and dollars answer different questions; both belong on the same dashboard.

## Distribution: resilient, fragile, and distressed

Equable’s state averages (statewide plans plus large municipally managed plans with at least **$1B** of liabilities) spread across a wide band [Equable Jan 2026]:

- **Resilient (≥90%)**: seventeen jurisdictions, including the fully funded set and strong systems in Minnesota, North Carolina, New York, Virginia, and others.
- **Fragile (60–90%)**: the crowded middle — most of the map.
- **Distressed (<60%)**: Mississippi (**59%**), Kentucky (**59%**), and Illinois (**54%**).

The histogram is not a neat bell curve. A cluster sits in the **80–90%** bin near the national average, another cluster fills **90–100%**, and a long left tail of distressed and near-distressed states pulls attention. CRR’s plan-level terciles sharpen the same story with a different cut: among major Public Plans Database plans in FY 2025, the **top third** aggregates near **95%** funded, the **middle third** near **78%**, and the **bottom third** near **58%** [CRR IB 25-15]. State averages smooth over within-state plan gaps — California’s average hides both well-funded local public-safety plans and thinly funded legacy judge systems — but the tercile split confirms that “the average plan” is not the distressed plan and not the resilient plan.

## Why national progress looks modest on the CRR ledger

Equable’s market/estimated path shows the national funded ratio rising from **78.0%** in 2024 to **82.5%** in 2025 as average investment returns (~**9.5%**) beat the typical assumed return (~**6.9%**) and contributions stayed high [Equable Jan 2026]. CRR’s actuarial aggregate for FY 2025 is lower — **77.7%**, up only about **1.5 points** since 2023 — because actuarial smoothing, liability growth, and mature-plan cash flows blunt the equity rally [CRR IB 25-15].

CRR’s July 2025 brief stresses the mechanics: liabilities still grow roughly **4%** a year; mature plans run **negative net cash flows** near **2%** of assets even when actuarially determined contributions are paid in full; and alternatives-heavy portfolios do not capture a pure equity index’s upside [CRR IB 25-15]. Those features explain why a **40%+** equity rally does not translate into a **40-point** funding jump. Pew’s longer funding-gap work adds the policy layer: states that chronically undershot actuarially required contributions — historically including Illinois, Kentucky, and New Jersey — compounded interest on pension debt even when markets cooperated [Pew Funding Gap].

Together, the sources say the same thing in different dialects: **fundamentals improved**, but the stock of unpaid promises remains large, and **geography still dominates**.

## Large liabilities, thin ratios: the scatter’s outliers

Plot funded ratio against UAAL and four archetypes appear:

1. **High funded, low/negative UAAL** — Wisconsin, Washington, Tennessee, Nebraska, Utah, South Dakota, D.C. These systems are the resilience reference set.
2. **Mid funded, huge UAAL** — California and, to a lesser degree, Texas, Florida, New York, Ohio. Size, not ratio distress, drives the dollar gap.
3. **Low funded, large UAAL** — Illinois and New Jersey. Worst of both worlds for taxpayers.
4. **Low funded, smaller UAAL** — Mississippi and Kentucky. Ratio stress is acute, but absolute dollars are smaller than the coastal and Great Lakes giants.

Region filters matter. The **Northeast** packs New Jersey, Pennsylvania, Connecticut, and Massachusetts into the fragile-to-distressed band with meaningful dollar gaps. The **Midwest** contains both Wisconsin’s surplus and Illinois’s hole. The **South** mixes Tennessee’s overfunding with Mississippi/Kentucky distress and Texas-scale UAAL. The **West** is California’s absolute-dollar story plus a long list of mid-80s funded systems.

## Caveats and how to read the numbers

Treat every figure as a **point-in-time estimate**, not a cash-flow forecast:

- Equable’s 2025 state figures blend reported valuations with **estimated** investment returns for plans that had not closed their fiscal year when the January update was published.
- CRR’s **actuarial** funded ratios are not interchangeable with Equable’s **market/estimated** ratios; the ~five-point gap between **82.5%** and **77.7%** is methodology, not a contradiction.
- Statewide averages weight large plans heavily; a city plan can be far healthier (or weaker) than the state label.
- Assumed returns, amortization methods, and COLA rules differ across systems; a 1-point funded-ratio difference between two states can be smaller than an assumption difference.
- Overfunded states (negative UAAL) do not “cancel” underfunded states in a political sense — assets are siloed by statute and trust.
- UAAL share percentages here use Equable’s **$1.27T** national shortfall as the denominator and **positive** state UAAL only; rounding and plan coverage (Equable covers the large majority, not every small local plan) mean shares are approximate.

## What the map implies for 2026 budgets

Contribution rates near **30%+ of payroll** on average are already a hard claim on general funds, school aid, and city budgets. Equable flags mounting **structural budget gaps** in dozens of states even without a recession. That environment raises the political pressure to pause the contribution discipline that helped lift funded ratios since 2022 — especially in states where UAAL amortization already crowds out other priorities.

For desks tracking fiscal risk, the useful cut is not “is the national average above 80%?” It is: **which five states own half the dollar gap**, **which three remain under 60% funded**, and **whether contribution policy in those systems stays intact when revenues soften**. The distribution has improved at the center; the concentration of unfunded liability has not dissolved.

Sources:
[Equable Jan 2026]: Equable Institute — The State of Pensions 2025, January Update. https://equable.org/wp-content/uploads/2026/01/State-of-Pensions-2025_January-Update_Final.pdf
[Equable States]: Equable Institute — 2025 Pension Funded Status by State. https://equable.org/news/unfunded-liabilities-for-state-pension-plans-in-2025/
[CRR IB 25-15]: Boston College Center for Retirement Research (Aubry & Munnell) — The Funded Status of Public Plans Keeps Improving – Albeit Modestly. https://crr.bc.edu/the-funded-status-of-public-plans-keeps-improving-albeit-modestly/
[Pew Funding Gap]: The Pew Charitable Trusts — State Pension Funding Levels Stayed Stable Despite Volatility. https://www.pew.org/en/research-and-analysis/articles/2025/10/29/state-pension-funding-levels-stayed-stable-despite-volatility`,
  },
  {
    id: "admitted-homeowners-insurers-exiting-coastal-states-2026",
    slug: "admitted-homeowners-insurers-exiting-coastal-states-2026",
    title:
      "Charted: Home Insurers of Last Resort Gained Ground in Florida and California",
    excerpt:
      "Florida's Citizens went from 7% of residential premiums in 2018 to 17% in 2023. California's FAIR Plan went from 1.6% to 3.7% of new and renewed policies.",
    category: "Finance",
    themeId: "property-insurance-retreat",
    imageUrl:
      "/images/finance-admitted-homeowners-insurers-exiting-coastal-states-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the Citizens share of Florida residential premiums from 2018 to 2023",
    publishedAt: "2026-08-23T09:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "admitted-homeowners-insurers-exiting-coastal-states-2026",
    layout: "default",
    content: `When ordinary insurers will not write a home, owners in some states turn to an insurer of last resort. In Florida, that insurer, **Citizens**, took **7%** of personal residential premiums in 2018 and **17%** in 2023. In California, the **FAIR Plan** went from **1.6%** of new and renewed residential policies in 2018 to **3.7%** in 2023.

## Florida, share of premiums

| Year end | Citizens | Admitted insurers | Surplus lines | Citizens policies |
| --- | ---: | ---: | ---: | ---: |
| 2018 | 7.0% | 86.4% | 6.5% | 420,612 |
| 2019 | 6.9% | 86.1% | 6.9% | 436,715 |
| 2020 | 8.7% | 84.9% | 6.3% | 537,487 |
| 2021 | 12.1% | 81.7% | 6.2% | 754,475 |
| 2022 | 17.8% | 76.1% | 6.1% | 1,139,374 |
| 2023 | 16.7% | 77.8% | 5.5% | 1,215,186 |

Admitted insurers, the ordinary state-regulated companies, lost share but not premium: theirs rose from $9.6 billion to $15.5 billion, while Citizens' rose from $783 million to $3.3 billion. Surplus lines insurers, which are less tightly regulated, did not gain share.

## California, share of new and renewed policies

| Year | FAIR Plan | Surplus lines |
| --- | ---: | ---: |
| 2015 | 1.66% | 0.17% |
| 2016 | 1.64% | 0.19% |
| 2017 | 1.62% | 0.2% |
| 2018 | 1.62% | 0.23% |
| 2019 | 2.14% | 0.24% |
| 2020 | 2.52% | 0.31% |
| 2021 | 2.78% | 0.32% |
| 2022 | 3.12% | 0.28% |
| 2023 | 3.75% | 0.48% |

The California figures cover insurers writing at least $5 million in premium, about 98% of the homeowners market, and leave out renters and condominium policies.

## How current this is

Both series end in 2023. We could not get year-end figures for later years, and the Florida market in particular may look different now. The two states measure different things, premiums in one and policy counts in the other, so their percentages should not be compared with each other.

## Sources

Citizens Property Insurance Corporation, [Florida Residential Property Market Share, September 30, 2024](https://www.citizensfla.com/documents/20702/93160/20240930+Market+Share+Report.pdf). California Department of Insurance, [Summary on Residential Insurance Policies and the FAIR Plan](https://www.insurance.ca.gov/01-consumers/200-wrr/upload/CDI-Fact-Sheet-Summary-on-Residential-Insurance-Policies-and-the-FAIR-Plan-v-011325.pdf), January 2025.

**Rewritten December 23, 2026:** an earlier version overstated Florida's Citizens premiums and share, showed surplus lines rising much faster than they did, and included Louisiana and estimated figures that our sources do not support. It also framed the change as premium leaving admitted insurers, whose Florida premiums in fact grew.`,
  },
  {
    id: "us-traffic-deaths-per-vmt-vs-peer-countries-2026",
    slug: "us-traffic-deaths-per-vmt-vs-peer-countries-2026",
    title:
      "Charted: The U.S. Road Death Rate Fell to 1.19 per 100 Million Miles in 2024",
    excerpt:
      "39,254 people died on U.S. roads in 2024. The rate per mile was still above 2019, when it was already higher than the average of 20 other high-income countries.",
    category: "Global Systems",
    themeId: "road-safety",
    imageUrl:
      "/images/global-systems-us-traffic-deaths-per-vmt-vs-peer-countries-2026-v2-hero.png",
    imageAlt:
      "Bar chart of 2019 road deaths per vehicle mile in the United States and other countries",
    publishedAt: "2026-08-23T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-traffic-deaths-per-vmt-vs-peer-countries-2026",
    layout: "default",
    content: `**39,254** people died in motor vehicle traffic crashes in the United States in 2024, according to the National Highway Traffic Safety Administration (NHTSA). That is **1.19** deaths for every 100 million vehicle miles traveled, down from 1.26 in 2023 and from a recent high of 1.38 in 2021, but still above the 1.11 of 2019.

## Since 2014

| Year | Deaths | Deaths per 100 million miles |
| --- | ---: | ---: |
| 2014 | 32,744 | 1.08 |
| 2015 | 35,484 | 1.15 |
| 2016 | 37,806 | 1.19 |
| 2017 | 37,473 | 1.17 |
| 2018 | 36,835 | 1.14 |
| 2019 | 36,355 | 1.11 |
| 2020 | 39,007 | 1.34 |
| 2021 | 43,230 | 1.38 |
| 2022 | 42,721 | 1.34 |
| 2023 | 41,025 | 1.26 |
| 2024 | 39,254 | 1.19 |

## Against other high-income countries, per mile driven

The most recent like-for-like comparison we could read in full is for 2019, published by the Centers for Disease Control and Prevention (CDC). The United States rate was **1.11**, against an average of **0.92** for 20 other high-income countries with mileage data. It was nearly three times Norway's **0.38**, though South Korea, Czechia, Poland and Hungary were higher.

| Country | Deaths per 100 million miles, 2019 |
| --- | ---: |
| Hungary | 2.05 |
| Poland | 1.88 |
| Czechia | 1.73 |
| South Korea | 1.64 |
| New Zealand | 1.16 |
| United States | 1.11 |
| Israel | 0.90 |
| France | 0.85 |
| Japan | 0.85 |
| Austria | 0.79 |
| Netherlands | 0.77 |
| Slovenia | 0.73 |
| Australia | 0.73 |
| Canada | 0.71 |
| Finland | 0.67 |
| Germany | 0.65 |
| Denmark | 0.58 |
| Ireland | 0.48 |
| Switzerland | 0.43 |
| Sweden | 0.42 |
| Norway | 0.38 |

## Per person

Per head of population the gap is wider, partly because people in the United States drive more. In 2019 the rate was **11.1** deaths per 100,000 people, the highest of 29 high-income countries and 2.3 times the average of the other 28.

| Country | 2015 | 2019 |
| --- | ---: | ---: |
| United States | 11.1 | 11.1 |
| Chile | n/a | 10.5 |
| Poland | 7.7 | 7.7 |
| New Zealand | 6.9 | 7.1 |
| Lithuania | 8.2 | 6.7 |
| South Korea | 9.1 | 6.5 |
| Greece | 7.3 | 6.4 |
| Hungary | 6.6 | 6.2 |
| Portugal | 5.7 | 6.0 |
| Czechia | 7.0 | 5.8 |
| Belgium | 6.8 | 5.6 |
| Italy | 5.6 | 5.3 |
| France | 5.4 | 5.0 |
| Slovenia | 5.8 | 4.9 |
| Austria | 5.6 | 4.7 |
| Canada | 5.3 | 4.7 |
| Australia | 5.1 | 4.7 |
| Israel | 4.2 | 3.9 |
| Netherlands | 3.7 | 3.8 |
| Finland | 4.9 | 3.8 |
| Spain | 3.6 | 3.7 |
| Germany | 4.3 | 3.7 |
| Denmark | 3.1 | 3.4 |
| Japan | 3.8 | 3.1 |
| Ireland | 3.5 | 2.9 |
| United Kingdom | 2.8 | 2.7 |
| Switzerland | 3.1 | 2.2 |
| Sweden | 2.7 | 2.2 |
| Norway | 2.3 | 2.0 |

Countries do not all measure mileage the same way, so small differences between them should not be read closely.

## Sources

NHTSA, [Overview of Motor Vehicle Traffic Crashes in 2024](https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813791) and [Summary of Motor Vehicle Traffic Crashes, 2023](https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813762) (2014 to 2022).

CDC, [Motor Vehicle Crash Deaths, United States and 28 Other High-Income Countries, 2015 and 2019](https://doi.org/10.15585/mmwr.mm7126a1), Morbidity and Mortality Weekly Report 71(26). We read it from an [archived copy](https://www.restoredcdc.org/www.cdc.gov/mmwr/volumes/71/wr/mm7126a1.htm).

**Corrected December 23, 2026:** an earlier version listed rates for the United Kingdom (0.45) and Spain (0.48) that are deaths per registered vehicle, not per mile, misstated the Netherlands and left out Slovenia. Its country comparisons for 2021 and 2022 could not be checked and have been removed.`,
  },
  {
    id: "endowment-payout-vs-tuition-dependence-2026",
    slug: "endowment-payout-vs-tuition-dependence-2026",
    title: "Withdrawn: Endowment payout and tuition dependence",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Finance",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T12:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The chart meant to answer the article's central question was synthetic rather than observed data, and the article did not say so. Tuition and endowment shares it gave for named universities did not match their financial reports.",
    },
  },
  {
    id: "oecd-childcare-costs-versus-total-fertility-2026",
    slug: "oecd-childcare-costs-versus-total-fertility-2026",
    title:
      "Charted: OECD Net Childcare Costs vs Fertility — The Scatter Is a Cloud, Not a Slope",
    excerpt:
      "The family-policy slogan says cheaper childcare means more babies. Across 33 countries, dual-earner net childcare averages about 12.5% of average wage while the correlation with TFR is a soft r = 0.24 — and the cheapest-care countries average lower fertility than the most expensive ones.",
    category: "Economics",
    themeId: "fertility-childcare",
    imageUrl:
      "/images/economics-oecd-childcare-costs-versus-total-fertility-2026-hero.png",
    imageAlt:
      "Dark navy data-journalism hero with a teal-and-amber scatter cloud, faint grid, and geometric parent-child silhouette",
    publishedAt: "2026-08-23T08:00:00Z",
    featured: true,
    visualization: "oecd-childcare-costs-versus-total-fertility-2026",
    layout: "default",
    content: `Make childcare cheaper and births should follow — or so the family-policy argument runs. The OECD's TaxBEN net-childcare series lets us test that claim in a hard way: not with a slogan, but with a scatter. For a dual-earner couple on **100% + 67% of average wage** with two toddlers in full-time centre-based care, **net childcare cost averages about 12.5% of average wage** across the 33 OECD countries compared here [OECD TaxBEN]. Join that series to World Bank total fertility rates for 2022 and the cross-section is blunt: **Pearson r = 0.24** across 33 countries [World Bank WDI]. That is a cloud, not a tidy inverse slope. If anything, countries in the **under-8% AW** cost band average **TFR 1.39**, while the **20%+ AW** band averages **1.55**.

The dashboard is built for that discomfort: a country scatter (dual-earner or lone-parent lens), mean TFR by cost band, regional means, and a gross-fee-versus-offset decomposition that makes Italy's near-zero net cost look nothing like Germany's.

## What "net childcare cost" actually measures

OECD TaxBEN does not report the sticker price on a daycare invoice. **Net childcare cost** is the reduction in family disposable income from purchasing full-time centre-based care for two children aged 2–3, after fee rebates, childcare benefits, and tax changes. Where fees are set locally, the model typically uses capital-city schedules. The dual-earner case used here — earnings at **100% and 67% of average wage** — is the standard middle-income couple benchmark in the Family Database.

That definition matters for interpretation. A country can post a **low net cost** either because gross fees are low (Germany's roughly **1% of AW**) or because large benefits nearly cancel a high gross fee (Italy: fee near **38% of AW**, benefits near **−38%**, net near **0%**). Korea sits in the same structural family: gross fee around **16% of AW**, benefits of similar magnitude, **net about 5%** — yet Korea records the sample's lowest fertility at **TFR 0.78**. Net cost is a fiscal outcome, not a guarantee of available places, quality, or evening coverage.

## The scatter is a cloud — and the slope has the wrong sign

Here is where the slogan goes to be tested. Plot dual-earner net cost (% of average wage) on the x-axis and 2022 TFR on the y-axis. New Zealand anchors the high-cost end at **37% of AW** with TFR **1.67**. The United States (**32%**), Canada (**30%**), and Ireland (**30%**) cluster nearby. At the other end, Latvia and Italy sit near **0% net cost** with TFRs of **1.47** and **1.24**. Germany is almost free on this metric (**1%**) at TFR **1.46**. Israel is the fertility outlier: mid-teens net cost (**14%**) with TFR **2.89**.

The Pearson correlation across the 33-country join is **+0.24**. Drop Israel and Korea and it rises to **+0.37** — still positive, still weak. The naive family-policy story predicts a **negative** slope (cheaper care, higher fertility). The OECD/WDI cross-section delivers the opposite sign and a cloud wide enough that no honest analyst would call childcare prices the binding fertility constraint on their own.

## Cost bands: cheaper care, lower mean TFR

Bucket countries by dual-earner net cost. **Under 8% of AW** (10 countries) averages TFR **1.388**. The **8–19%** band (16 countries) averages **1.515**. The **20%+** band (7 countries, mostly Anglophone) averages **1.551**. Mean net cost in those bands is **3.5%**, **11.4%**, and **27.9%** of AW respectively.

That ordering is the chart's quiet rebuke. The cheapest childcare fiscal packages in the OECD sample do **not** deliver the highest fertility. Southern Europe's low-to-moderate net costs sit beside some of the lowest TFRs in the club. East Asia combines moderate-to-low net costs with the sample floor. The Anglosphere pays the highest net bills and still clears a higher mean TFR than the cheap-care South.

## Regions tell different stories with the same metric

Regional means underline composition. **Southern Europe** averages about **5.8% of AW** net cost and TFR **1.29**. **East Asia** averages roughly **8%** net cost and TFR **1.02**. **Nordics** sit near **8.8%** and TFR **1.48**. **Continental Europe** averages about **11.0%** and TFR **1.48**. The **Anglosphere** averages **29.0%** net cost — more than triple the Southern European mean — with TFR **1.56**.

If childcare net cost were destiny, the Anglosphere should be the fertility laggard. It is not. Housing markets, partnership timing, leave entitlements, migrant age structure, and norms around maternal employment all move in the same years as fee schedules. The regional panel is a reminder that **one fiscal ratio cannot carry a demographic regime**.

## Fees versus benefits: why "cheap" countries are not alike

The fee/benefit decomposition separates gross centre fees from the benefit and tax offsets that produce the net figure. New Zealand's gross fee near **50% of AW** is pulled down by benefits around **−14%**, leaving net **37%**. The US shows a high fee with little offset in this dual-earner case (**net 32%**). Canada posts fee near **37%** with modest tax relief and net **30%**.

Contrast Italy and Korea: large gross fees almost fully neutralized by benefits, yielding near-zero or mid-single-digit nets. Germany barely needs offsets because the fee itself is tiny. Reading only the net column collapses those regimes into a false peer group. A parent facing a **38% gross fee** that is later rebated lives a different cash-flow year than a parent whose posted fee was **1%** from day one — even when TaxBEN nets match.

Lone-parent schedules add another lens. At **67% of average wage**, many countries drive lone-parent net costs far below the dual-earner case (the UK and Australia are sharp examples). The United States is the glaring exception in this sample: lone-parent net cost remains about **32% of AW**, matching the dual-earner burden. Canada's lone-parent schedule even flips slightly negative — a net income *gain* relative to the no-care counterfactual under TaxBEN assumptions — while dual earners still face roughly **30%**. Fertility, however, is a population rate, not a lone-parent subsample, so the dual-earner scatter remains the headline test for the "make dual careers affordable" claim.

## Caveats the cloud does not erase

Cross-section is not causation — say it twice before quoting this chart at a policy dinner. Countries that subsidize childcare heavily may already have low desired fertility, aging age structures, or housing markets that dominate the birth decision. TaxBEN assumes full-time centre-based care for two toddlers; many families use informal care, grandparents, or part-time slots. Capital-city fee schedules can misrepresent national averages. TFR is a period rate sensitive to tempo effects — delayed births depress current TFR even when cohort fertility holds up.

None of those caveats rescue the simple slogan. If lower net dual-earner childcare costs were a reliable cross-country predictor of higher fertility in 2022, the scatter would slope down. It does not. The average net cost of about **12.5% of AW** is a useful fiscal fact. The join to TFR is a useful demography fact. Together they say: **price the care, but do not pretend the price tag alone writes the birth rate.** The cloud wins; the slogan goes home.

| Band (dual-earner net cost) | Countries | Mean net cost (% AW) | Mean TFR (2022) |
| --- | ---: | ---: | ---: |
| Under 8% AW | 10 | 3.5 | 1.388 |
| 8–19% AW | 16 | 11.4 | 1.515 |
| 20%+ AW | 7 | 27.9 | 1.551 |

Sources:
[OECD TaxBEN]: OECD — TaxBEN net childcare cost data, 2022 (dual-earner couple, 100%+67% AW, two children aged 2–3). https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NCC@DF_NCC,/all?startPeriod=2022&endPeriod=2022&format=csvfilewithlabels
[World Bank WDI]: World Bank — World Development Indicators, SP.DYN.TFRT.IN (fertility rate, total, births per woman, 2022). https://data.worldbank.org/indicator/SP.DYN.TFRT.IN

**Corrected December 23, 2026:** values for Belgium, Switzerland, Ireland, Italy, Estonia and the United Kingdom were brought in line with the current OECD table, and the cost bands recalculated. The overall conclusion is unchanged.`,
  },
  {
    id: "cement-clinker-process-emissions-by-country-2026",
    slug: "cement-clinker-process-emissions-by-country-2026",
    title:
      "Charted: China's Share of Cement Process CO2 Fell to 40% in 2025",
    excerpt:
      "Heating limestone for cement released 1,477 million tonnes of CO2 in 2025. China's part has shrunk since 2023 while India's has grown.",
    category: "Industry",
    themeId: "heavy-materials-carbon",
    imageUrl:
      "/images/industry-cement-clinker-process-emissions-by-country-2026-v2-hero.png",
    imageAlt:
      "Bar chart of cement process carbon dioxide emissions by country in 2025",
    publishedAt: "2026-08-23T08:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "cement-clinker-process-emissions-by-country-2026",
    layout: "default",
    content: `Making cement releases carbon dioxide twice over: from burning fuel, and from the limestone itself as it is heated into clinker, cement's main ingredient. This second part, the **process emissions**, came to **1,477 million tonnes** worldwide in 2025, according to the Global Carbon Project's cement dataset. **China** produced **39.8%** of it.

## The largest sources in 2025

| Country | Process CO2, million tonnes | Share of world |
| --- | ---: | ---: |
| China | 587.3 | 39.8% |
| India | 204.5 | 13.8% |
| Vietnam | 57.0 | 3.9% |
| Turkey | 45.0 | 3.0% |
| Iran | 40.3 | 2.7% |
| United States | 36.1 | 2.4% |
| Indonesia | 31.2 | 2.1% |
| Egypt | 30.9 | 2.1% |
| Saudi Arabia | 29.3 | 2.0% |
| Brazil | 26.3 | 1.8% |
| Russia | 23.9 | 1.6% |
| South Korea | 20.1 | 1.4% |

## China down, India up

China's process emissions fell from 698 million tonnes in 2023 to 587 million in 2025, and its share from 45.1% to 39.8%. India's rose from 177 million to 204 million. Together, China, India and Vietnam accounted for 57.5% in 2025, against 59.4% two years earlier.

The world total was highest in 2021, at 1,656 million tonnes. The 2025 figure was still about 3 times that of 1990.

| Year | World process CO2, million tonnes | China's share |
| --- | ---: | ---: |
| 1990 | 492 | 16.9% |
| 2000 | 715 | 33.6% |
| 2010 | 1,247 | 50.4% |
| 2015 | 1,435 | 49.2% |
| 2020 | 1,611 | 51.4% |
| 2023 | 1,549 | 45.1% |
| 2024 | 1,490 | 42.6% |
| 2025 | 1,477 | 39.8% |

## Source

Robbie Andrew, Global Carbon Project, [Global CO2 emissions from cement production](https://zenodo.org/records/22178444), release of August 30, 2026. Emissions from fuel and electricity are not included, and world totals here are the sum of the countries in the file.

**Rewritten December 23, 2026:** an earlier version showed country values, a regional split, clinker ratios and an emissions index that had been reconstructed rather than taken from data. The index, for example, was given as 214 for 2023 with 1990 as 100; the dataset gives 315.`,
  },
  {
    id: "colorado-river-compact-vs-actual-flows-2026",
    slug: "colorado-river-compact-vs-actual-flows-2026",
    title: "Charted: Colorado River Compact Allocations vs Actual Flows",
    excerpt:
      "The river keeps the books now. Since 2000, Lees Ferry natural flow has averaged about 12.4 maf — roughly 4.0 maf (24%) below the ~16.4 maf supply the 1922 Compact still budgets against, while paper claims of 16.5 maf leave an even wider gap against millennial-drought hydrology.",
    category: "Global Systems",
    themeId: "freshwater-basins",
    imageUrl:
      "/images/global-systems-colorado-river-compact-vs-actual-flows-2026-hero.png",
    imageAlt:
      "Dark navy Colorado River canyon with turquoise flow line below an amber compact-allocation reference at 16.4 maf",
    publishedAt: "2026-08-23T08:00:00Z",
    featured: true,
    visualization: "colorado-river-compact-vs-actual-flows-2026",
    layout: "default",
    content: `November 1922, Bishop's Lodge near Santa Fe. The light is thin, the whiskey is neat, and seven states are about to divide a river whose gauged record spans barely two decades — years hydrologists would later recognize as unusually wet. The bargain still governs the basin. At Lees Ferry — the Compact Point dividing Upper and Lower Basins — Reclamation's naturalized water-year series shows what the river actually delivers before storage operations and depletion accounting. Since **2000**, that natural flow has averaged about **12.4 million acre-feet (maf)** per year against the **~16.4 maf** supply the Compact-era planners assumed. The gap is about **4.0 maf per year, or 24%** — not a rounding error, and not a single dry winter. In this basin, the past is never dead; it's on the water ledger.

The dashboard frames the problem as a **flow-versus-budget** comparison, with switchable views for natural-flow overlays, era gaps, paper claims, and use-versus-entitlement, and adjustable windows running from the full post-1964 Glen Canyon record down to the last decade. The structural point survives every window: **legal paper still adds to 16.5 maf while recent hydrology clears closer to 12–13**.

## What the Compact actually allocated

The **Colorado River Compact of 1922** split the system at Lees Ferry. Article III(a) apportioned **7.5 maf** of beneficial consumptive use to the Upper Basin and **7.5 maf** to the Lower Basin. Article III(b) then granted the Lower Basin "the right to increase its beneficial consumptive use … by one million acre-feet per annum" — an unconditional statutory increment, though how it interacts with surplus and Mexico's share is still argued today [Colorado Compact 1922]. Article III(d) bound the Upper Division not to deplete Lees Ferry flow below **75 maf in any ten consecutive years** (a **7.5 maf/yr** equivalent floor on *delivered* flow, not on natural runoff).

The Compact did **not** invent Mexico’s share. The **1944 US–Mexico Water Treaty** later set a **1.5 maf** delivery obligation. Stack the two basin compact blocks with Mexico and the familiar **16.5 maf of paper claims** appears. Negotiators in the early 1920s were working from a short, wet gage era; modern summaries put their implied mean near **16–17+ maf**. Reclamation and CRS now publish a **1906–2024** natural average near **14.6 maf** — already below the paper stack before the 21st-century drought [CRS Colorado River].

## Lees Ferry natural flow is the right yardstick

**Naturalized** Lees Ferry flow estimates the runoff that would arrive without upstream storage changes, evaporation from reservoirs, and consumptive depletions. It is the hydrology clock. Gage flow below Glen Canyon Dam is the *operations* clock — releases, equalization, and drought contingency rules can hold gage volumes near 8–9 maf even when natural runoff collapses.

For budget stress, natural flow is the harder truth. A year like **2002** (~5.9 maf natural) or **2021** (~7.2 maf) cannot fund 16.5 maf of simultaneous claims no matter how cleverly Powell and Mead are managed. Wet spikes (**2011** ~20.2 maf, **2023** ~17.4 maf) refill storage and buy political time; they do not rewrite the multi-decade mean.

GCDAMP hydrology tables compiling Reclamation natural-flow accounting put the **2015–2024** ten-year natural average near **12.6 maf** — still about **3.8 maf** under the compact-assumed **16.4** [Reclamation Natural Flow]. The millennial-drought window (**2000–2024**) averages **12.4**. Those are not provisional blog estimates; they are the same order of magnitude Reclamation cites in post-2026 operations materials (stress-test ~13.0; millennial drought ~12.4).

## Paper claims versus observed eras

| Benchmark | Volume (maf/yr) | Gap vs 16.4 assumed | Notes |
| --- | ---: | ---: | --- |
| Compact-era assumed supply | 16.4 | — | Planning hydrology embedded in Law of the River culture |
| Paper claims (UB+LB+MX) | 16.5 | −0.1 (claims above assumed) | 7.5 + 7.5 + 1.5 |
| 1906–2024 natural average | 14.6 | 1.8 (~11%) | Full instrumented-era mean |
| 1988–2024 stress-test average | 13.0 | 3.4 (~21%) | Reclamation stress-test framing |
| 2000–2024 millennial drought | 12.4 | 4.0 (~24%) | Driest multi-decade stretch in the gage era |
| 2015–2024 ten-year average | 12.6 | 3.8 (~23%) | Recent operating decade |

The table is the desk version of the dashboard's **Era gaps** panel. Long-term hydrology was already short of paper; the 21st century opened a **four-maf** hole relative to the Compact's mental model. That hole is larger than Nevada's entire Lower Basin apportionment (**0.3 maf**) by an order of magnitude, and comparable to a large share of Arizona's **2.8 maf**.

## Lower Basin math is fixed; Upper Basin math is residual

The **Boulder Canyon Project Act (1928)** carved the Lower Basin’s **7.5 maf** into fixed state shares: **California 4.4**, **Arizona 2.8**, **Nevada 0.3**. Those numbers are politically sticky because they are *statutes*, not percentages of leftover water. Shortage guidelines and Drought Contingency Plan tiers cut junior users first — Arizona’s Central Arizona Project and Nevada feel curtailment earlier than California’s senior contractors — but the *headline* apportionments do not shrink when Lees Ferry natural flow averages 12.4.

Upper Basin states live under a different geometry. The **1948 Upper Colorado River Basin Compact** assigns **percentages** of whatever remains after Lee Ferry duties (Colorado **51.75%**, Utah **23%**, Wyoming **14%**, New Mexico **11.25%**, plus Arizona’s small fixed **50 kaf** Upper Basin slice). In practice, Upper Basin consumptive use has recently hovered near **~4.5 maf** — well under the **7.5** paper entitlement — precisely because meeting the non-depletion delivery culture and protecting Powell elevations leaves less water to develop. The Lower Basin, by contrast, has historically run much closer to a full **7.5** take before ICS, conservation programs, and shortage tiers forced cuts.

That asymmetry matters for post-2026 talks. A basin that “balances” on paper by leaving Upper Basin entitlement unused is not in surplus; it is using under-development as a hidden buffer. If Upper Basin use rises toward 7.5 while Lower Basin refuses to permanently reduce its take, the **16.5 paper stack** collides harder with **12-ish** hydrology.

## Reservoirs deferred the reckoning — they did not cancel it

Lake Powell and Lake Mead were built as multi-year batteries. When natural flow runs below consumptive use plus losses, storage falls. The 2000s–2020s drawdown sequence — Mead and Powell both visiting elevations that triggered shortage tiers and emergency releases — is the physical expression of the table above. Wet years **2011** and **2023** proved the battery can still charge; they did not prove the Compact’s assumed mean has returned.

Evaporation and system losses add another quiet debit. Basin accounting often treats **~1+ maf** of combined reservoir evaporation and phreatophyte / operational losses as real water that never reaches a contractor. That volume sits outside the neat 7.5 / 7.5 / 1.5 story even when deliveries look “full” on a Lower Basin water-accounting report.

## What the rolling ten-year lens shows

Compact Article III(d)’s **75 maf / 10 yr** floor is a *delivery* constraint on Upper Division depletion, not a promise that nature will supply 7.5 maf of virgin flow forever. The dashboard’s rolling ten-year natural mean stays well above 7.5 in most windows — natural runoff averaged over a decade is usually **12–16 maf** even in drought decades — which is why the non-depletion clause can be met while the *allocation* stack still exceeds supply. The political crisis is not that Upper Basin states failed the letter of III(d); it is that **simultaneous full use of all paper claims is hydrologically impossible** under millennial-drought means.

Desk takeaway: do not confuse "the Compact delivery floor was met" with "the Compact budget is solvent." The first is a legal test on cumulative Lee Ferry volumes. The second is an arithmetic test on whether **16.5** can be satisfied from **12.4**. Out here, arithmetic always collects.

## Caveats and limits

Natural-flow series are **model reconstructions**, revised when consumptive-use-and-losses data are updated. GCDAMP / Reclamation tables can differ slightly from a given Excel vintage; treat individual years as ± a few tenths of an maf and focus on multi-year means. Compact “assumed supply” (~16.4) is a **historiographical** figure — what negotiators thought the river would yield — not a single line in Article III. Mexico’s **1.5 maf** is a treaty delivery with Minute flexibility under extreme shortage; it is not identical to a U.S. state apportionment. Upper Basin “~4.5 maf use” is an approximate recent consumptive band, not a certified CUL year. Shortage tiers, Intentionally Created Surplus, and system-conservation programs change *who* gets cut without rewriting the underlying hydrology gap. This post is an analytical comparison of published flow means against statutory paper — **not** an operating guideline, legal opinion, or forecast of post-2026 alternatives.

## Sources and method

Primary flow path: Reclamation natural-flow accounting as compiled in GCDAMP hydrology tables for Lees Ferry water-year naturalized volumes (1964–2025 sample used in the dashboard). Apportionments: 1922 Compact text; Boulder Canyon Project Act Lower Basin splits; 1944 Mexico Treaty. Era averages: Reclamation / CRS published summaries for 1906–2024 (~14.6), stress-test (~13.0), and millennial drought (~12.4). Gap percentages divide (16.4 − era mean) by 16.4. Use-versus-entitlement bars are illustrative recent levels for Upper Basin under-use versus Lower Basin near-full take — labeled as such in the data module.

Sources:
[Colorado Compact 1922]: Colorado River Compact (1922), Article III — text via US Bureau of Reclamation. https://www.usbr.gov/lc/region/g1000/pdfiles/crcompct.pdf
[Reclamation Natural Flow]: US Bureau of Reclamation — Lees Ferry naturalized flow accounting / GCDAMP hydrology tables. https://www.usbr.gov/lc/region/g4000/NaturalFlow/index.html
[CRS Colorado River]: Congressional Research Service — Colorado River basin reports and 1906–2024 natural-flow summaries. https://www.congress.gov`,
  },
  {
    id: "public-dc-fast-chargers-vs-ev-stock-2026",
    slug: "public-dc-fast-chargers-vs-ev-stock-2026",
    title:
      "Charted: The U.S. Had 33 Electric Vehicles for Every Public Charging Point in 2025",
    excerpt:
      "The world average was about 11 and Korea had about 2. The figures count all public charging points, slow and fast.",
    category: "Industry",
    themeId: "ev-charging",
    imageUrl:
      "/images/industry-public-dc-fast-chargers-vs-ev-stock-2026-v2-hero.png",
    imageAlt:
      "Bar chart of electric vehicles per public charging point by country in 2025",
    publishedAt: "2026-08-23T07:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "public-dc-fast-chargers-vs-ev-stock-2026",
    layout: "default",
    content: `At the end of 2025 the United States had about **33** electric cars and vans for every public charging point, according to the International Energy Agency (IEA). The world average was about **11** and Korea had about **2**. The IEA counts fully electric and plug-in hybrid vehicles, and both slow and fast charging points.

## Vehicles per charging point, and charging power per vehicle

A fast charger can serve many more cars in a day than a slow one, so the IEA also divides the total rated power of public chargers by the number of electric vehicles.

| Country or region | Electric vehicles per public point | Public charging power per vehicle (kW) |
| --- | ---: | ---: |
| New Zealand | 88 | 0.7 |
| Indonesia | 41 | 0.9 |
| Mexico | 40 | 0.7 |
| Australia | 40 | 1.1 |
| Norway | 35 | 1.8 |
| United States | 33 | 1.6 |
| Thailand | 31 | 1.2 |
| Canada | 29 | 1.2 |
| Switzerland | 24 | 1.7 |
| Brazil | 24 | 1.0 |
| United Kingdom | 22 | 1.7 |
| Poland | 21 | 2.3 |
| Malaysia | 20 | 1.4 |
| Japan | 19 | 1.4 |
| Finland | 18 | 3.1 |
| Germany | 16 | 3.0 |
| Sweden | 14 | 3.5 |
| Denmark | 13 | 3.1 |
| France | 13 | 3.1 |
| Spain | 12 | 3.8 |
| Türkiye | 12 | 4.4 |
| European Union | 11 | 3.2 |
| South Africa | 11 | 2.7 |
| World | 11 | 4.5 |
| Italy | 10 | 2.9 |
| Chile | 10 | 3.4 |
| China | 10 | 6.0 |
| Belgium | 8 | 3.1 |
| Greece | 7 | 3.6 |
| Netherlands | 6 | 3.2 |
| India | 5 | 6.2 |
| Korea | 2 | 9.3 |

These values are read from the IEA's chart and rounded. National statistics may differ.

## What changed

- **United States:** the figure was below 20 in 2020. Public points grew 20% in 2025, fast and ultra-fast ones by 30% to nearly 70,000. The country has about 10% of the world's electric light vehicles and 3% of its public charging points.
- **China:** public points rose from nearly 3.4 million to over 4.7 million in 2025, more than 65% of the world's total.
- **Brazil:** vehicles per point went from 17 to 24 in a year, as the number of electric vehicles rose by over 80% and charging points by close to 35%.
- **Mexico:** vehicles per point more than doubled.

A high number does not by itself mean drivers are short of chargers. The IEA notes that owners worldwide charge at home or work almost 75% of the time and use public fast chargers 10% of the time, and that the United States has greater access to home charging. Price matters too: public fast charging can cost up to 240% more than household electricity.

## Source

International Energy Agency, Global EV Outlook 2026, chapter 6 and Figure 6.4. We read it from [this copy of the report](https://www.cleanenergyministerial.org/content/uploads/2026/05/globalevoutlook2026.pdf). CC BY 4.0.

**Rewritten December 23, 2026:** an earlier version compared countries by battery cars per fast charger using vehicle totals that were guesses, and gave wrong per-point figures for several countries, including Mexico, Norway, Japan, the United Kingdom, Germany and India. It now uses the IEA's published comparison.`,
  },
  {
    id: "spot-container-freight-vs-blank-sailings-2026",
    slug: "spot-container-freight-vs-blank-sailings-2026",
    title: "Withdrawn: Container spot rates and canceled sailings",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Industry",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-23T07:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The monthly rates and canceled-sailing shares were made by hand. The article showed rates falling in May 2025 when the Shanghai Containerized Freight Index rose sharply.",
    },
  },
  {
    id: "correspondent-banking-corridor-retreat-2026",
    slug: "correspondent-banking-corridor-retreat-2026",
    title:
      "Charted: Cross-Border Correspondent Banking Links Fell 29% From 2011 to 2022",
    excerpt:
      "The correspondent relationships that carry international payments fell by 29% while payment traffic grew. Latin America and Caribbean lost the most.",
    category: "Finance",
    themeId: "cross-border-payments",
    imageUrl:
      "/images/finance-correspondent-banking-corridor-retreat-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the fall in correspondent banking relationships by region",
    publishedAt: "2026-08-23T07:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "correspondent-banking-corridor-retreat-2026",
    layout: "default",
    content: `A bank that cannot reach another country directly pays through a correspondent: a bank that holds its account and passes payments on. Between January 2011 and December 2022, the number of active correspondent relationships fell from **127,254** to **90,272**, a drop of **29%**.

The number of active corridors, meaning pairs of countries with at least one payment, fell from 10,818 to 8,969, or 17%. These are three-month averages from data on SWIFT messages, published by the central banks' payments committee, the CPMI.

## Fewer links, more payments

Payments did not dry up. They ran through fewer relationships. The table shows both as an index where January 2011 equals 100.

| Year | Correspondent relationships | Payment messages |
| --- | ---: | ---: |
| 2011 | 100 | 108 |
| 2012 | 100 | 117 |
| 2013 | 98 | 122 |
| 2014 | 96 | 122 |
| 2015 | 93 | 125 |
| 2016 | 89 | 128 |
| 2017 | 86 | 133 |
| 2018 | 83 | 139 |
| 2019 | 80 | 144 |
| 2020 | 77 | 143 |
| 2021 | 74 | 155 |
| 2022 | 72 | 161 |

## Where the retreat was deepest

Every region lost correspondents. Latin America and Caribbean lost the most, at 47%, and North America the least, at 19%. The last column counts only relationships handling US dollar payments.

| Region | All currencies | US dollar |
| --- | ---: | ---: |
| Latin America and Caribbean | 47% | 50% |
| Oceania | 38% | 55% |
| Africa | 34% | 41% |
| Rest of Europe | 34% | 41% |
| Eastern Europe | 34% | 46% |
| Asia | 30% | 39% |
| North America | 19% | 19% |

The dollar still carried the largest share of the money sent through these messages, about 51%, followed by the euro at 27%.

## What the data cannot say

The public figures do not name banks or show how much of any single corridor depends on one of them. They count messages on one network, so payments that travel other ways are missing. The series ends with 2022, so it says nothing about the years since.

## Sources

[CPMI correspondent banking chartpack data](https://www.bis.org/pages/statistics/data-2305.xlsx) and [chartpack](https://www.bis.org/pages/statistics/chartpack-2305.pdf). Data relating to SWIFT messaging flows is published with permission of S.W.I.F.T. SCRL.

**Rewritten December 23, 2026:** an earlier version of this article showed bank concentration figures for individual corridors that no source publishes, gave wrong regional declines and filled in values for years after the data ended. Those have been removed.`,
  },
  {
    id: "us-atc-delay-minutes-by-cause-2026",
    slug: "us-atc-delay-minutes-by-cause-2026",
    title:
      "Charted: Weather Caused 61% of U.S. Air Traffic Delay Minutes in 2025",
    excerpt:
      "Delays logged by the FAA rose to 474,835, 33% more than in 2024. Weather has been the largest cause in every year since 2015.",
    category: "Industry",
    themeId: "aviation-ops",
    imageUrl: "/images/industry-us-atc-delay-minutes-by-cause-2026-v2-hero.png",
    imageAlt:
      "Bar chart of U.S. air traffic delay minutes by cause in 2025",
    publishedAt: "2026-08-23T06:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-atc-delay-minutes-by-cause-2026",
    layout: "default",
    content: `Weather accounted for **61.4%** of the delay minutes that the Federal Aviation Administration (FAA) logged in 2025. The FAA's operations database, OPSNET, recorded **474,835 delays** adding up to **22.9 million minutes**, 33% more delays and 44% more minutes than in 2024.

## Causes in 2025

| Cause | Delays | Minutes | Share of minutes |
| --- | ---: | ---: | ---: |
| Weather | 265,584 | 14,067,663 | 61.4% |
| Volume | 116,639 | 3,721,225 | 16.2% |
| Other | 53,552 | 3,133,454 | 13.7% |
| Runway | 34,589 | 1,783,601 | 7.8% |
| Equipment | 4,471 | 217,096 | 0.9% |

The category called "Other" grew from 1.2 million minutes to 3.1 million in a year. The report we used does not break it down.

## Since 2015

| Year | Delays | Delay minutes | Weather share of minutes |
| --- | ---: | ---: | ---: |
| 2015 | 325,381 | 14,445,740 | 75.9% |
| 2016 | 345,466 | 15,797,028 | 78.1% |
| 2017 | 444,928 | 21,664,341 | 70.6% |
| 2018 | 443,533 | 20,711,912 | 80.7% |
| 2019 | 456,011 | 22,468,039 | 80.7% |
| 2020 | 92,387 | 3,670,767 | 65.1% |
| 2021 | 196,386 | 8,021,469 | 62.9% |
| 2022 | 266,883 | 11,564,449 | 65.7% |
| 2023 | 296,844 | 12,601,253 | 69.3% |
| 2024 | 357,089 | 15,913,221 | 61.9% |
| 2025 | 474,835 | 22,923,039 | 61.4% |

Weather was the largest cause in every one of these years, including 2020, when the pandemic cut total delays to 92,387.

## What airlines report

Airlines separately report why their flights arrived late, to the Bureau of Transportation Statistics (BTS). These categories are defined differently from the FAA's, so the two tables should not be added together or compared line by line.

| Cause reported by airlines | Share of delay minutes, 2024 | Share of delay minutes, 2025 |
| --- | ---: | ---: |
| Late-arriving aircraft | 40.8% | 40.0% |
| Airline | 34.1% | 31.8% |
| National Aviation System | 18.7% | 21.6% |
| Extreme weather | 6.2% | 6.5% |
| Security | 0.2% | 0.1% |

Here the largest cause is an aircraft arriving late from its previous flight.

## Sources

FAA, [OPSNET delay reports](https://www.aspm.faa.gov/opsnet/sys/Delays.asp), Delay by Cause, calendar years 2015 to 2025. BTS, [Airline On-Time Statistics and Delay Causes](https://www.transtats.bts.gov/OT_Delay/OT_DelayCause1.asp?20=E), January to December 2024 and 2025.

**Corrected December 23, 2026:** an earlier version stopped at 2024, used a superseded 2024 total, showed an airline-reported breakdown for 2024 that was not in the BTS data, and included figures on controller staffing and individual facilities that we could not verify. Those have been removed.`,
  },
  {
  id: "construction-sand-extraction-and-trade-2026",
  slug: "construction-sand-extraction-and-trade-2026",
  title:
    "Charted: Singapore Imported 39 Million Tonnes of Sand in 2024, Far More Than Anyone Else",
  excerpt:
    "Customs data put Singapore's natural sand imports at more than 3 times those of the next largest buyer, Belgium.",
  category: "Industry",
  themeId: "construction-aggregates",
  imageUrl:
    "/images/industry-construction-sand-extraction-and-trade-2026-v2-hero.png",
  imageAlt:
    "Bar chart of the largest importers of natural sand in 2024",
  publishedAt: "2026-08-23T07:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
  featured: true,
  visualization: "construction-sand-extraction-and-trade-2026",
  layout: "default",
  content: `Singapore imported **38.9 million tonnes** of natural sand in 2024, more than 3 times as much as the next buyer, Belgium. It accounted for **62%** of the total among the ten largest importers.

## The largest importers

| Importer | 2023, million tonnes | 2024, million tonnes |
| --- | ---: | ---: |
| Singapore | 27.4 | 38.9 |
| Belgium | 11.7 | 11.3 |
| Netherlands | 3.0 | 4.8 |
| United States | 2.0 | 1.6 |
| Thailand | 1.6 | 1.5 |
| Switzerland | 1.1 | 1.2 |
| France | 1.2 | 1.1 |
| Germany | 0.9 | 0.9 |
| Hong Kong | 0.3 | 0.6 |
| Luxembourg | 0.9 | 0.6 |

Singapore's imports rose 42% from 2023. The city has long used imported sand to build new land.

## What this trade code covers

These are imports under customs code 250590, natural sands other than silica and quartz sands. Some countries report the value of their imports but not the weight, so they are missing from a ranking by weight. Vietnam is one.

## The United States digs most of its own

| Year | U.S. construction sand and gravel, million tonnes |
| --- | ---: |
| 2021 | 939 |
| 2022 | 959 |
| 2023 | 967 |
| 2024 | 880 |
| 2025 | 870 |

U.S. production in 2025 was about 22 times Singapore's 2024 imports. Sand is heavy and cheap, so most of it is used close to where it is dug, and trade figures show only a small part of what the world uses.

## Sources

World Bank WITS, from UN Comtrade: imports of code 250590 in [2024](https://wits.worldbank.org/trade/comtrade/en/country/All/year/2024/tradeflow/Imports/partner/WLD/product/250590) and [2023](https://wits.worldbank.org/trade/comtrade/en/country/All/year/2023/tradeflow/Imports/partner/WLD/product/250590). U.S. Geological Survey, [Mineral Commodity Summaries 2026](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf).

**Rewritten December 23, 2026:** an earlier version showed wrong European production figures, and an India figure, regional shares and dependence scores that had no source.`,
  },
  {
    id: "who-glass-bloodstream-resistance-2026",
    slug: "who-glass-bloodstream-resistance-2026",
    title:
      "Charted: Over Half of Acinetobacter Bloodstream Infections Resisted a Last-Line Antibiotic",
    excerpt:
      "WHO estimates that 54.3% resisted imipenem in 2023. Resistance to key drugs differs sharply between world regions.",
    category: "Global Systems",
    themeId: "antimicrobial-resistance",
    imageUrl:
      "/images/global-systems-who-glass-bloodstream-resistance-2026-v2-hero.png",
    imageAlt:
      "Bar chart of antibiotic resistance in bloodstream infections by world region",
    publishedAt: "2026-08-23T06:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "who-glass-bloodstream-resistance-2026",
    layout: "default",
    content: `In 2023, **54.3%** of bloodstream infections caused by *Acinetobacter* bacteria resisted imipenem, one of the carbapenems, which are antibiotics usually held back for serious cases. The World Health Organization's estimates come from its global surveillance system.

## Resistance by region

| WHO region, 2023 | Acinetobacter, imipenem | K. pneumoniae, imipenem | E. coli, third-generation cephalosporins | S. aureus, methicillin |
| --- | ---: | ---: | ---: | ---: |
| Global | 54.3% | 16.7% | 44.8% | 27.1% |
| Africa | 55.8% | 15.9% | 70.7% | 44.7% |
| Americas | 54.0% | 32.0% | 35.0% | 34.2% |
| South-East Asia | 62.0% | 41.2% | 68.8% | 39.6% |
| Europe | 49.8% | 11.2% | 19.9% | 9.7% |
| Eastern Mediterranean | 66.5% | 33.1% | 66.9% | 50.3% |
| Western Pacific | 32.4% | 3.8% | 32.8% | 30.4% |

- **Acinetobacter** resistance to imipenem was highest in the Eastern Mediterranean, at 66.5%.
- **Klebsiella pneumoniae** resistance to imipenem was 41.2% in South-East Asia and 3.8% in the Western Pacific.
- **E. coli** resistance to third-generation cephalosporins, common first-choice drugs, was 70.7% in Africa and 19.9% in Europe.
- **MRSA**, meaning *S. aureus* resistant to methicillin, was 50.3% in the Eastern Mediterranean.

## How far to trust the comparisons

The figures are modeled estimates with uncertainty ranges, from the countries that reported data. The number of countries and the quality of their data differ a great deal between regions. The percentages describe infections that were tested, mostly in people ill enough to have a blood sample taken, not all infections.

## Sources

World Health Organization, [Global antibiotic resistance surveillance report 2025](https://iris.who.int/server/api/core/bitstreams/8831cd08-44cc-4741-9e30-5b1293150bda/content), Annex 5, Table A5.1.

**Corrected December 23, 2026:** an earlier version mixed a figure from published studies into the surveillance values, attached some values to the wrong drug and included estimated regional entries. All figures now come from the report's regional table.`,
  },
  {
    id: "fao-capture-vs-aquaculture-tonnage-2026",
    slug: "fao-capture-vs-aquaculture-tonnage-2026",
    title:
      "Charted: Fish Farming Supplied 53% of the World's Seafood Animals in 2024",
    excerpt:
      "Farms produced 102.66 million tonnes and wild fisheries 91.92 million. In 1980 the farmed share was 6.7%.",
    category: "Global Systems",
    themeId: "capture-fisheries",
    imageUrl:
      "/images/global-systems-fao-capture-vs-aquaculture-tonnage-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the farmed share of world aquatic animal production",
    publishedAt: "2026-08-23T06:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "fao-capture-vs-aquaculture-tonnage-2026",
    layout: "default",
    content: `Fish farms produced **102.66 million tonnes** of fish, shellfish and other aquatic animals in 2024, against **91.92 million** caught from the wild. That made farming **52.8%** of the total. In 1980 it was 6.7%.

## The farmed share over time

| Year | Farmed share of world production, % |
| --- | ---: |
| 1950 | 3.2 |
| 1960 | 4.8 |
| 1970 | 4.0 |
| 1980 | 6.7 |
| 1990 | 13.5 |
| 2000 | 25.8 |
| 2010 | 39.9 |
| 2022 | 51.2 |
| 2024 | 52.8 |

## By region, 2024

| Region | Farmed share, % |
| --- | ---: |
| Asia | 65.5 |
| World | 52.8 |
| Latin America and the Caribbean | 24.9 |
| Europe | 20.9 |
| Africa | 18.4 |
| Northern America | 11.9 |
| Oceania | 11.2 |

## The largest producers, 2024

| Country | Million tonnes | Farmed share, % |
| --- | ---: | ---: |
| China | 70.5 | 81.6 |
| India | 18.37 | 65.8 |
| Indonesia | 13.64 | 43.2 |
| Viet Nam | 9.07 | 62.1 |
| Peru | 5.86 | 2.0 |
| Russia | 5.33 | 6.0 |
| Bangladesh | 5.02 | 59.3 |
| United States | 4.22 | 11.1 |
| Norway | 3.82 | 43.6 |
| Chile | 3.51 | 40.1 |

The figures are live weight and leave out seaweed. Production is not the same as food: part of the catch goes to other uses.

## Source

Food and Agriculture Organization of the United Nations, [FishStat global production data, 1950 to 2024](https://www.fao.org/fishery/static/Data/GlobalProduction_2026.1.0.zip). Shares are our calculation.

**Corrected December 23, 2026:** an earlier version stopped at 2022 and had wrong figures for earlier years, some regions and several producers.`,
  },
  {
    id: "pivotal-trial-sites-by-country-2026",
    slug: "pivotal-trial-sites-by-country-2026",
    title:
      "Charted: Two in Five Sites Recruiting for Phase III Cancer Trials Are in the US",
    excerpt:
      "A preprint mapping 6,634 research facilities puts the US at 39.6%, China at 7.0% and Germany at 5.8%. Across all diseases, China's share of trial activity is rising.",
    category: "Global Systems",
    themeId: "clinical-development",
    imageUrl:
      "/images/global-systems-pivotal-trial-sites-by-country-2026-v2-hero.png",
    imageAlt:
      "Bar chart of Phase III cancer trial facilities by country",
    publishedAt: "2026-08-23T06:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "pivotal-trial-sites-by-country-2026",
    layout: "default",
    content: `The United States has **39.6%** of the research facilities that were recruiting for Phase III cancer trials, according to a 2026 preprint that mapped 6,634 of them in 84 countries. China had 7.0% and Germany 5.8%. Together the three hold 52.4%.

A preprint has not been peer reviewed.

## Cancer trial facilities

| Country | Facilities | Share |
| --- | ---: | ---: |
| United States | 2,626 | 39.6% |
| China | 464 | 7.0% |
| Germany | 383 | 5.8% |
| France | 273 | 4.1% |
| Japan | 263 | 4.0% |
| United Kingdom | 230 | 3.5% |
| Italy | 190 | 2.9% |
| Brazil | 157 | 2.4% |
| Australia | 152 | 2.3% |
| Spain | 134 | 2.0% |

By World Bank region:

| Region | Share of facilities |
| --- | ---: |
| North America | 41.1% |
| Europe and Central Asia | 33.0% |
| East Asia and Pacific | 16.5% |
| Latin America and Caribbean | 6.5% |
| South Asia | 1.4% |
| Middle East, North Africa and nearby | 0.9% |
| Sub-Saharan Africa | 0.5% |

The authors worked from ClinicalTrials.gov, a U.S. registry, so trials listed only elsewhere are not counted.

## Across all diseases

Industry analysts at IQVIA count "country-uses," meaning each time a country takes part in a trial. For trials started from 2021 to 2023, the United States had 16% of them and China 13%. The ten most used countries had 58%.

| Region | Share of country-uses, 2019 | 2023 |
| --- | ---: | ---: |
| Western Europe | 32% | 25% |
| North America | 19% | 23% |
| Eastern Europe | 17% | 11% |
| China | 10% | 15% |

## Trials started in 2024

| Country | Industry Phase III trials started |
| --- | ---: |
| China | 494 |
| United States | 489 |
| Spain | 312 |
| Germany | 272 |
| Italy | 268 |
| United Kingdom | 262 |
| France | 261 |
| Canada | 254 |

The three sources count different things, facilities, country participation and trial starts, so their figures should not be added or compared directly.

## Sources

[Preprint on the global distribution of cancer trial research facilities](https://www.medrxiv.org/content/10.64898/2026.02.08.26345855v1.full.pdf) (medRxiv, February 2026); [IQVIA Institute on clinical trial country use](https://www.iqvia.com/insights/the-iqvia-institute/reports-and-publications/reports/rethinking-clinical-trial-country-prioritization); [ABPI report on industry clinical trials, 2025](https://www.abpi.org.uk/media/qdbioymy/abpi_clinical_trials_report_2025.pdf).

**Rewritten December 23, 2026:** an earlier version led with a top-three share and showed therapy, trial-start and disease-burden figures that were unsupported or wrong. They have been removed.`,
  },
  {
    id: "us-share-of-global-source-plasma-2026",
    slug: "us-share-of-global-source-plasma-2026",
    title:
      "Charted: The U.S. Supplied About Two-Thirds of the World's Plasma for Medicines in 2024",
    excerpt:
      "North America collected about 66% of roughly 90 million liters, and the United States is about 99% of North America's total.",
    category: "Global Systems",
    themeId: "blood-plasma",
    imageUrl:
      "/images/global-systems-us-share-of-global-source-plasma-2026-v2-hero.png",
    imageAlt:
      "Bar chart of world plasma collection by region in 2024",
    publishedAt: "2026-08-23T06:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-share-of-global-source-plasma-2026",
    layout: "default",
    content: `In 2024 the world collected about **90 million liters** of plasma for making medicines, and **North America** supplied about **66%** of it, according to the Marketing Research Bureau, a firm that tracks the market. The United States is about 99% of North America's total, which puts its share of the world at roughly **65%**.

## Two kinds of plasma

**Source plasma** is collected on its own by a machine that returns the rest of the blood to the donor. **Recovered plasma** is separated from ordinary blood donations. The figures here cover both together.

## By region

| Region | Share of plasma for fractionation, 2024 |
| --- | ---: |
| North America | 66% |
| Asia and Pacific | 20% |
| Europe | 13% |
| Rest of world | 1% |

China was more than 70% of the Asia and Pacific total. The 2024 world total was up 6% from 2023, and collection has been driven mainly by source plasma, which grew 11% a year on average after 2020.

## The European Union

The European Union collected a little over 10 million liters in 2024, up 7.6% from 2023. **66%** of it was source plasma and 34% recovered. Commercial collectors, which operate in only 4 member countries, gathered 52% of the total.

## Collection centers in the United States

An independent analyst counted **1,247** plasma collection centers in the United States and Puerto Rico at the end of 2025 and estimated that about 62.5 million liters were collected there that year.

## Sources

Marketing Research Bureau, [Global plasma collection: is there enough?](https://ipfa.nl/wp-content/uploads/2025/06/Global-plasma-collection-Is-there-enough-M.-Hotchko.pdf), presented to the International Plasma and Fractionation Association in 2025. Peter Jaworski, [America's plasma contribution to the world](https://peterjaworski.substack.com/p/americas-plasma-contribution-to-the-1d5).

**Rewritten December 23, 2026:** an earlier version put the U.S. share of source plasma at 68%, a figure our sources do not give, and showed yearly volumes and a regional split that were wrong. It also said four European Union countries supply 38% of the bloc's plasma, for which we found no support.`,
  },
  {
    id: "heavy-industrial-capacity-research-2026",
    slug: "heavy-industrial-capacity-research-2026",
    title:
      "Charted: China Delivers 54% of the World's New Ship Tonnage",
    excerpt:
      "China, South Korea and Japan built 94% of new merchant ship tonnage in 2025. Ownership is a different map: Greece builds almost none but owns 16% of world capacity.",
    themeId: "heavy-industrial-capacity",
    content: `China delivered **53.8%** of the world's new merchant ship tonnage in 2025, South Korea **27.3%** and Japan **13.1%**. Together that is **94%**. All of Europe built 3.0%.

Ships, steel and reactor vessels all depend on plant that takes years and large sums to build, so where that plant sits changes slowly.

## Who builds the ships

Share of gross tonnage delivered, by where the ship was built.

| Year | China | South Korea | Japan | Everyone else |
| --- | ---: | ---: | ---: | ---: |
| 2014 | 35.9% | 34.4% | 21.0% | 8.7% |
| 2015 | 37.2% | 35.0% | 19.0% | 8.8% |
| 2016 | 33.5% | 38.1% | 20.0% | 8.4% |
| 2017 | 36.0% | 34.4% | 20.0% | 9.6% |
| 2018 | 40.1% | 25.2% | 24.9% | 9.8% |
| 2019 | 35.0% | 32.9% | 24.6% | 7.5% |
| 2020 | 40.3% | 31.5% | 22.2% | 6.1% |
| 2021 | 44.2% | 32.4% | 17.6% | 5.8% |
| 2022 | 46.6% | 29.2% | 17.2% | 6.9% |
| 2023 | 50.7% | 28.3% | 15.4% | 5.6% |
| 2024 | 54.6% | 28.0% | 12.6% | 4.9% |
| 2025 | 53.8% | 27.3% | 13.1% | 5.7% |

China's share rose from 35.9% in 2014 to 53.8% in 2025. South Korea and Japan both lost ground over the same period.

## Who owns them

Building a ship and owning it are different things. The second column shows each economy's share of world fleet carrying capacity by beneficial owner at the start of 2026.

| Economy | Share of ships built, 2025 | Share of fleet owned, 2026 |
| --- | ---: | ---: |
| China | 53.8% | 15.0% |
| South Korea | 27.3% | 4.0% |
| Japan | 13.1% | 9.7% |
| Greece | 0.0% | 15.8% |
| United States | 0.0% | 1.8% |

Greece builds almost no ships yet owns 15.8% of world capacity. The United States owns 1.8% and builds well under 1%.

## Steel

| Country | Crude steel 2025, million tonnes | World share |
| --- | ---: | ---: |
| China | 960.8 | 52.0% |
| India | 164.9 | 8.9% |
| United States | 81.9 | 4.4% |
| Japan | 80.7 | 4.4% |
| Russia | 67.9 | 3.7% |
| South Korea | 62.2 | 3.4% |

China made more steel in 2025 than the rest of the world combined, although its output fell from 1,005.1 million tonnes in 2024.

## The largest forgings

The biggest reactor pressure vessels need forging presses of about 14,000 to 15,000 tonnes. The World Nuclear Association lists these firms as having very heavy forging capacity in operation:

| Country | Firms |
| --- | --- |
| Russia | OMZ Izhora, Atommash, Petrozavodskmash, ZiO-Podolsk |
| China | China First Heavy Industries, China Erzhong, Shanghai Electric |
| South Korea | Doosan, Taewoong |
| Japan | Japan Steel Works |
| France | Le Creusot |

No US company is on that list. The list is about capability: it does not say how many large forgings each firm can turn out in a year, or how much of its press time goes to other work.

## Aircraft, for scale

Airbus delivered 793 commercial aircraft in 2025 and Boeing 600. Those are company totals. The Airbus release breaks deliveries down by aircraft family, not by assembly site, so this article no longer assigns them to particular plants.

## Sources

[UNCTADstat](https://unctadstat.unctad.org/) (shipbuilding and fleet ownership); [World Steel in Figures 2026](https://worldsteel.org/wp-content/uploads/World-Steel-in-Figures-2026.pdf); [World Nuclear Association on heavy manufacturing](https://world-nuclear.org/information-library/nuclear-fuel-cycle/nuclear-power-reactors/heavy-manufacturing-of-power-plants); [Airbus 2025 deliveries](https://www.airbus.com/en/newsroom/press-releases/2026-01-airbus-reports-793-commercial-aircraft-deliveries-in-2025); [Boeing 2025 deliveries, reported by AIAA](https://aiaa.org/2026/01/14/boeing-delivers-600-jets-in-2025-marking-strongest-year-since-2018/).

**Rewritten December 23, 2026:** an earlier version of this article said only six shops could make nuclear-class forgings, gave dry dock shares for which we found no source, and split aircraft deliveries among assembly sites as if the split were reported. Those claims have been removed or corrected.`,
    category: "Industry",
    imageUrl: "/images/industry-heavy-industrial-capacity-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of shares of merchant ship tonnage delivered in 2025 by builder",
    publishedAt: "2026-08-20T23:45:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "heavy-industrial-capacity-research-2026",
    layout: "default",
  },
  {
    id: "fiscal-plumbing-research-2026",
    slug: "fiscal-plumbing-research-2026",
    title:
      "Charted: US Tax Breaks Are Worth About $2.3 Trillion, More Than Social Security",
    excerpt:
      "Tax breaks, trust funds and federal guarantees in one place. Tax expenditures are about $2.3 trillion in fiscal 2026, and Social Security's retirement fund is projected to use up its reserves in late 2032.",
    themeId: "fiscal-plumbing",
    content: `Federal tax breaks are estimated at about **$2.3 trillion** in fiscal year 2026. That is more than Social Security spent that year, which was **$1.67 trillion**. Much of what the US government does with money shows up outside the annual budget debate: in the tax code, in trust funds and in loans and guarantees.

## Spending through the tax code

These are the ten largest tax expenditures for fiscal 2026 on the Joint Committee on Taxation's estimates, as reported by the Committee for a Responsible Federal Budget.

| Tax break | FY2026 |
| --- | ---: |
| Retirement savings and pensions | $355B |
| Lower rates on dividends and capital gains | $252B |
| Employer health insurance | $240B |
| Child and dependent credits | $128B |
| ACA health subsidies | $105B |
| Charitable deduction | $78B |
| Pass-through business deduction | $76B |
| Stepped-up basis at death | $73B |
| Earned income tax credit | $67B |
| State and local tax deduction | $60B |

The Treasury publishes its own estimates with different definitions. In its latest release, fiscal 2026 figures include $297 billion for employer health insurance, $192 billion for capital gains, $164 billion for defined contribution plans and $148 billion for untaxed imputed rent on owner-occupied homes. The two sets should not be mixed line by line, and neither shows what repeal would raise, because people would change what they do.

## Where the cash goes

| Outlays, fiscal 2026 | Amount | Share of all outlays |
| --- | ---: | ---: |
| Social Security | $1,667B | 23% |
| Medicare | $1,073B | 15% |
| Net interest | $1,052B | 14% |
| National defense | $965B | 13% |

Total outlays were about $7.4 trillion. Net interest passed $1 trillion and was larger than national defense.

## Trust fund dates

| Trust fund | Reserves projected to run out | Held at September 30, 2026 |
| --- | --- | ---: |
| Social Security retirement and survivors (OASI) | Late 2032 | $2.18 trillion |
| Social Security disability (DI) | Not within the 75-year projection | $0.26 trillion |
| Both combined | 2034 | $2.44 trillion |
| Medicare hospital insurance (Part A) | 2033 | |

Running out of reserves does not mean payments stop. Income keeps arriving: the trustees estimate it would cover 78% of retirement and survivor benefits at the OASI date, or 83% of scheduled benefits if the two Social Security funds were combined.

## Loans and guarantees

The government also stands behind large amounts of borrowing that do not appear as annual spending in the same way.

- **Fannie Mae and Freddie Mac**, in federal conservatorship, had a guaranty book and mortgage portfolio of about $4.1 trillion and $3.7 trillion at the end of September 2026.
- **The Federal Housing Administration** had about $1.7 trillion of forward mortgage insurance in force in fiscal 2026.
- **Federal Student Aid** held about $1.6 trillion of direct student loans at the end of September 2026.

These measure different things. A guarantee is only a cost if borrowers default and recoveries fall short, so the amounts are exposure, not expected loss, and they should not be added to the national debt.

## Sources

[CRFB summary of Joint Committee on Taxation estimates](https://www.crfb.org/blogs/jct-projects-tax-expenditures-will-be-23t-2026); [Treasury tax expenditures, FY2028 release](https://home.treasury.gov/system/files/131/Tax-Expenditures-FY2028.pdf); [Monthly Treasury Statement](https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/); [2026 Social Security Trustees Report](https://www.ssa.gov/OACT/TR/2026/II_A_highlights.html); [KFF on the 2026 Medicare Trustees Report](https://www.kff.org/medicare/key-facts-about-medicare-spending-trends-and-projections-from-the-2026-medicare-trustees-report/); [Freddie Mac third quarter 2026 results](https://www.freddiemac.com/investors/financials/pdf/2026er-3q26_release.pdf); [FHA annual report 2026](https://www.hud.gov/sites/default/files/Housing/documents/2026FHAAnnualReportMMIFund.pdf); [Federal Student Aid portfolio](https://studentaid.gov/sites/default/files/fsawg/datacenter/library/PortfolioSummary.xls); Fannie Mae third quarter 2026 results.

**Rewritten December 23, 2026:** an earlier version of this article gave out-of-date trust fund dates, understated Social Security and Medicare spending by about half a trillion dollars, and charted depletion paths and policy scores that no source had published. Those have been corrected or removed.`,
    category: "Global Systems",
    imageUrl: "/images/global-systems-fiscal-plumbing-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart comparing the largest US tax breaks in fiscal year 2026",
    publishedAt: "2026-08-20T22:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "fiscal-plumbing-research-2026",
    layout: "default",
  },
  {
    id: "commercial-aircraft-final-assembly-geography-2026",
    slug: "commercial-aircraft-final-assembly-geography-2026",
    title: "Withdrawn: Where commercial aircraft are assembled",
    excerpt: "This article has been withdrawn. Its claims could not be supported.",
    content: "",
    category: "Industry",
    imageUrl: "",
    imageAlt: "",
    publishedAt: "2026-08-20T22:00:00Z",
    withdrawn: {
      date: "2026-12-23",
      reason:
        "The delivery counts for each assembly site were not real. The largest aircraft family is assembled at several sites, and we found no published count of its deliveries by site.",
    },
  },
  {
    id: "bank-commercial-credit-research-2026",
    slug: "bank-commercial-credit-research-2026",
    title:
      "Charted: Banks Tighten on Commercial Property Again as Late Payments Hold Steady",
    excerpt:
      "The Fed's October 2026 survey shows banks tightening on all three kinds of commercial property loan after easing in July. Delinquency on those loans was 1.48%, no higher than a year earlier.",
    content: `US banks turned more cautious on commercial property lending in the autumn, one survey after they had eased. In the Federal Reserve's October 2026 survey of loan officers, more banks reported tightening than easing for all three kinds of property loan. Yet the share of commercial property loans already behind on payments is no higher than a year ago.

## Who tightened

The survey reports a net percentage: banks that tightened standards minus banks that eased them. A positive number means tightening. A small number means most banks changed nothing or the two groups nearly offset.

| Loan type | July 2026 survey | October 2026 survey |
| --- | ---: | ---: |
| Business, large and mid-size firms | 0.0 | +1.7 |
| Business, small firms | +1.8 | +5.1 |
| Credit cards | +6.7 | +4.0 |
| Nonresidential property | -11.3 | +8.8 |
| Construction and land | -3.7 | +15.5 |
| Apartment buildings | -5.7 | +8.8 |

Construction and land loans saw the clearest change, from -3.7 to +15.5. Standards for business and card loans moved much less.

## Late payments

These are delinquency rates at all US commercial banks, as of the third quarter of each year.

| Loan type | 2019 Q4 | 2025 Q3 | 2026 Q3 |
| --- | ---: | ---: | ---: |
| Credit cards | 2.61% | 2.98% | 2.83% |
| Commercial property | 0.67% | 1.57% | 1.48% |
| Business loans | 1.09% | 1.33% | 1.27% |
| Home mortgages | 2.34% | 1.79% | 1.81% |

Commercial property delinquency was 1.48% in the third quarter, against 1.57% a year earlier and 0.67% at the end of 2019. It is still well above the pre-pandemic level even though it has stopped climbing.

## How much is lent

| Loans at commercial banks | A year earlier | November 2026 | Change |
| --- | ---: | ---: | ---: |
| Commercial property | $3,048B | $3,170B | +4.0% |
| Business (C&I) | $2,700B | $3,019B | +11.8% |
| Credit cards and other revolving | $1,059B | $1,104B | +4.2% |

Banks held $3.17 trillion of commercial property loans in November 2026, so tighter standards there touch a very large book. Loan totals in this release can also shift when banks merge or reclassify loans, so large one-year changes deserve a second look.

## Limits of the data

The survey records how many banks changed their standards, not how far they changed them. Delinquency rates cover bank-held loans only, so they leave out property debt packaged into commercial mortgage-backed securities and loans from non-bank lenders, where results can differ a great deal. Averages across all banks can also hide trouble at individual lenders. Nothing here is investment advice.

## Sources

Federal Reserve data on FRED: [lending standards for nonresidential property](https://fred.stlouisfed.org/series/SUBLPDRCSN), [commercial property delinquency](https://fred.stlouisfed.org/series/DRCRELEXFACBS) and [commercial property loans outstanding](https://fred.stlouisfed.org/series/CREACBM027SBOG), with the matching series for the other loan types.

**Rewritten December 23, 2026:** an earlier version of this article charted a lending-standards series that did not match the Federal Reserve's survey. It has been replaced with the published series.`,
    category: "Finance",
    themeId: "bank-commercial-credit",
    imageUrl: "/images/finance-bank-commercial-credit-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the net share of US banks tightening lending standards by loan type in October 2026",
    publishedAt: "2026-08-20T22:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "bank-commercial-credit-research-2026",
    layout: "canvas",
  },
  {
    id: "consumer-finance-markets-research-2026",
    slug: "consumer-finance-markets-research-2026",
    title:
      "Charted: US Household Debt Reaches $19.1 Trillion",
    excerpt:
      "Households owed $19.1 trillion in September 2026. Credit cards have the highest share of balances 90 days late, at 12.9%, and student loans have climbed to 10.9%.",
    content: `American households owed **$19.1 trillion** at the end of September 2026, according to the Federal Reserve Bank of New York. That is $5.0 trillion more than at the end of 2019.

## What makes up the debt

Mortgages are by far the largest part, at $13.37 trillion, or 70% of the total.

| Type | 2019 Q4 | 2025 Q3 | 2026 Q3 |
| --- | ---: | ---: | ---: |
| Mortgage | $9.56T | $13.07T | $13.37T |
| Home equity lines | $0.39T | $0.42T | $0.48T |
| Auto loans | $1.33T | $1.66T | $1.73T |
| Student loans | $1.51T | $1.65T | $1.66T |
| Credit cards | $0.93T | $1.23T | $1.28T |
| Other | $0.43T | $0.55T | $0.57T |
| **Total** | **$14.15T** | **$18.58T** | **$19.10T** |

The New York Fed notes that about half of the third-quarter rise in mortgage balances came from balances being reported again after a gap in the previous quarter, so read that one-quarter jump with care.

## Who is falling behind

Two measures matter. The first is the share of all balances that are **already 90 or more days late**. The second is the share that **newly became 90 days late**, which the New York Fed publishes as a four-quarter sum.

| Type | 90+ late, 2019 Q4 | 2025 Q3 | 2026 Q3 | Newly 90+ late, 2019 Q4 | 2025 Q3 | 2026 Q3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mortgage | 1.1% | 0.8% | 1.1% | 1.1% | 1.3% | 1.6% |
| Auto loans | 4.9% | 5.0% | 5.7% | 2.4% | 3.0% | 3.0% |
| Credit cards | 8.4% | 12.4% | 12.9% | 5.3% | 7.0% | 6.9% |
| Student loans | 11.1% | 9.4% | 10.9% | 9.2% | 14.3% | 7.7% |

**Credit cards** have the highest share of late balances, 12.9%. The flow of newly late card debt, 6.9%, has been roughly level with a year earlier.

**Student loans** changed the most. Their late share was 0.5% at the end of 2024 and 10.9% in September 2026. The earlier figure was held down by pandemic-era relief that kept missed federal payments off credit reports, so the jump reflects reporting resuming as well as borrowers struggling. For comparison, it was 11.1% at the end of 2019, so the current level is close to where it stood before the pandemic.

**Mortgages** remain low: 1.1% of balances are 90 or more days late, though the flow into late status rose from 1.3% to 1.6% over the year.

## Limits of the data

These figures come from a sample of Equifax credit reports. They describe balances, not households, so they do not show how many families are behind or how stretched they are relative to income. Nothing here is financial advice.

## Source

[New York Fed Quarterly Report on Household Debt and Credit, 2026 Q3 data](https://www.newyorkfed.org/medialibrary/interactives/householdcredit/data/xls/HHD_C_Report_2026Q3.xlsx).

**Rewritten December 23, 2026:** an earlier version of this article had several figures that did not match its sources, including the flow into serious delinquency for auto and student loans and the personal saving rate. It has been replaced with figures from one New York Fed release.`,
    category: "Consumer Finance",
    themeId: "consumer-finance-markets",
    imageUrl:
      "/images/consumer-finance-consumer-finance-markets-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of US household debt by type in 2026 Q3, totaling $19.1 trillion",
    publishedAt: "2026-08-20T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "consumer-finance-markets-research-2026",
    layout: "canvas",
  },
  {
    id: "energy-systems-research-2026",
    slug: "energy-systems-research-2026",
    title:
      "Charted: The EU Imports 57% of Its Energy, Japan 87%, While the US Exports",
    excerpt:
      "How 15 large systems source energy. In 2024 the EU imported 57% of its energy, Japan 87%, and France's power was 68% nuclear.",
    content: `The European Union imported **57%** of the energy it had available in 2024. Japan's figure was **87%** and South Korea's **83%**. The United States was a net exporter. Those gaps shape energy politics as much as the choice between coal, gas and renewables.

## Who depends on imports

| System | Fossil share of all energy | Fossil share of electricity | Net energy imports |
| --- | ---: | ---: | ---: |
| Japan | 83% | 69% | 87% |
| South Korea | 82% | 60% | 83% |
| Germany | 76% | 41% | 67% |
| EU-27 | 68% | 29% | 57% |
| United Kingdom | 74% | 35% | 48% |
| France | 46% | 5% | 40% |
| India | 90% | 78% | 36% |
| China | 80% | 62% | 24% |
| United States | 80% | 58% | Exports (-10%) |
| Brazil | 49% | 11% | Exports (-11%) |
| Russia | 88% | 64% | Exports (-71%) |
| Indonesia | 89% | 82% | Exports (-93%) |
| Canada | 67% | 22% | Exports (-95%) |
| Saudi Arabia | 99% | 98% | Exports (-151%) |
| Australia | 85% | 65% | Exports (-211%) |

A negative figure means a country exports more energy than it imports. Australia and Saudi Arabia export far more than they use. Germany, at 67%, depends on imports much more than France, at 40%.

## What each system burns

| System | Oil | Gas | Coal | Nuclear | Renewables |
| --- | ---: | ---: | ---: | ---: | ---: |
| World | 32% | 24% | 26% | 4% | 15% |
| China | 18% | 9% | 53% | 2% | 18% |
| United States | 38% | 34% | 8% | 8% | 12% |
| EU-27 | 39% | 21% | 8% | 10% | 22% |
| India | 27% | 6% | 57% | 1% | 9% |
| Japan | 37% | 19% | 26% | 4% | 13% |
| Brazil | 37% | 8% | 4% | 1% | 50% |
| France | 31% | 13% | 2% | 37% | 16% |

China drew 53% of its primary energy from coal and India 57%. The United States runs mainly on oil and gas, which together supplied 72%. For the world as a whole, fossil fuels still supplied 81%.

## Power is not the whole economy

Electricity can be much cleaner than a country's total energy use, because transport, heating and industry still burn fuel directly.

- **France** generated 68% of its electricity from nuclear and only 5% from fossil fuels, yet fossil fuels were 46% of its total energy.
- **Brazil** got 11% of its power from fossil fuels against 49% of total energy.

## How to read the numbers

- "Primary energy" here uses the substitution method, which scales up nuclear, hydro, wind and solar so they can be compared with fuels. Other methods give them smaller shares.
- Eurostat and the World Bank measure import dependence on slightly different bases, so treat small differences between European and other figures with care.
- All figures are for 2024.

## Sources

[Our World in Data energy dataset](https://github.com/owid/energy-data), built from the Energy Institute's Statistical Review and Ember; [Eurostat energy imports dependency](https://ec.europa.eu/eurostat/databrowser/view/nrg_ind_id/default/table); [World Bank net energy imports](https://data.worldbank.org/indicator/EG.IMP.CONS.ZS).

**Rewritten December 23, 2026:** an earlier version of this article used hand-rounded mix figures, several of which were off by a few points, and fuel trade shares that had not been checked against a source. The figures now come directly from the datasets above, and the trade shares have been removed.`,
    category: "Energy",
    themeId: "energy-systems",
    imageUrl: "/images/energy-energy-systems-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of net energy import dependence for major economies in 2024",
    publishedAt: "2026-08-20T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "energy-systems-research-2026",
    layout: "default",
  },
  {
    id: "adaptation-economics-research-2026",
    slug: "adaptation-economics-research-2026",
    title:
      "Charted: Adaptation Needs of $305 Billion a Year Dwarf the $28 to $32 Billion That Flowed",
    excerpt:
      "UNEP estimates developing countries will need about $305 billion a year by 2035 to adapt to climate change. International public adaptation finance to them was $28 to $32 billion in 2024.",
    content: `Developing countries will need about **$305 billion a year** by 2035 to adapt to climate change, on the central estimate of the UN Environment Programme's 2026 Adaptation Gap Report. International public finance for adaptation reaching them was **$28 to $32 billion** in 2024, about $1 billion more than the year before.

The estimate of need largely leaves out what the private sector must spend for itself, which UNEP says could almost double the figure.

## How far the targets reach

- The Glasgow Climate Pact asked developed countries to double adaptation finance from 2019 levels, to about $40 billion by 2025. UNEP says growth has been far too slow, though the goal could still be met.
- At COP30 countries called for at least tripling adaptation finance by 2035. UNEP puts that at $85 to $120 billion a year, which after inflation would meet only **20 to 29%** of needs.

## Who provides it

The Climate Policy Initiative tracks a wider total, including domestic spending in all countries. It counted **$64 billion** of adaptation finance in 2024, out of about **$2 trillion** of all climate finance.

| Year | International public | Domestic public | Private |
| --- | ---: | ---: | ---: |
| 2019 | $26B | $19B | $3B |
| 2020 | $36B | $18B | $2B |
| 2021 | $39B | $44B | $2B |
| 2022 | $39B | $35B | $7B |
| 2023 | $40B | $14B | $9B |
| 2024 | $41B | $19B | $4B |

Figures are rounded and leave out money with no identified source. Domestic public spending swings from year to year, and the initiative notes that much of the national development bank share comes from a single lender, the China Development Bank. Private adaptation finance is small and poorly tracked.

These numbers are not comparable with UNEP's: they cover different countries and different kinds of money.

## Who is insured when it goes wrong

Adaptation lowers damage; insurance spreads what is left. Swiss Re's resilience index estimates how much of the needed natural catastrophe protection private insurance provides. In 2025 it was **27.3%** worldwide, up from 25.3% in 2015.

| Region | Protection covered, 2025 |
| --- | ---: |
| Advanced Europe, Middle East and Africa | 41.3% |
| North America | 40-42% |
| Advanced Asia-Pacific | 29.1% |
| World | 27.3% |
| Latin America and emerging EMEA | 8-9% |
| Emerging Asia | 5% |

Swiss Re puts the global protection gap at **$424 billion** in 2025. That is measured in insurance premiums: the difference between premiums written today and those needed to cover expected losses. It is not the value of uninsured damage in a given year. Actual natural catastrophe losses in 2025 were **$220 billion**, of which **$107 billion** was insured.

## Does adaptation pay?

For a set of US projects approved between 2010 and 2022 that published a benefit-cost ratio, Swiss Re found a median of **1.86**, so almost two dollars of expected benefit for each dollar spent. That result is about those US projects and should not be read as a global average.

## Sources

[UNEP Adaptation Gap Report 2026](https://www.unep.org/en/news-and-stories/press-release/world-heads-overshoot-15degc-adaptation-too-slow); [Climate Policy Initiative, Global Landscape of Climate Finance 2026](https://www.climatepolicyinitiative.org/wp-content/uploads/2026/06/Global-Landscape-of-Climate-Finance-2026.pdf); [Swiss Re Institute on the protection gap](https://www.swissre.com/institute/research/topics-and-risk-dialogues/climate-and-natural-catastrophe-risk/growing-exposure/Natcat-protection); [Swiss Re sigma 1/2026](https://www.swissre.com/dam/jcr%3A4b5669a3-b7e2-4682-bf96-a597085958a6/sigma-1-2026-natural-catastrophes-report.pdf).

**Rewritten December 23, 2026:** an earlier version of this article attributed chart figures to these organizations that they had not published, including regional insurance figures and a split of who bears the costs. It also misdescribed the protection gap. Those have been removed or corrected.`,
    category: "Energy",
    themeId: "adaptation-economics",
    imageUrl: "/images/energy-adaptation-economics-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart comparing adaptation finance flows, targets and estimated needs in developing countries",
    publishedAt: "2026-08-01T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "adaptation-economics-research-2026",
    layout: "default",
  },
  {
    id: "chokepoint-commodities-research-2026",
    slug: "chokepoint-commodities-research-2026",
    title:
      "Charted: China Leads Production in 16 of 29 Mineral Stages",
    excerpt:
      "USGS estimates for 2025 put China first in 16 of 29 mineral and metal stages, with at least half of world output in 11. The full table shows each leader and how much the US relies on imports.",
    content: `China is the largest producer in **16 of 29** mineral and metal stages that we ranked from the US Geological Survey's 2026 data. In **11** of them it makes at least half of the world's supply.

The shares below are for 2025, which USGS still labels as estimates. Each one is a country's output divided by world output at that stage. Mining and refining are counted separately where USGS reports both.

## Where China dominates

China supplies 70% or more of gallium (primary) (99%), bismuth (refined) (88%), silicon metal (87%), magnesium metal (86%), tungsten (79%), graphite (natural) (78%), vanadium (75%), titanium sponge (70%).

The copper pair shows why the stage matters. Chile leads copper mining with 23% of world output, while China leads refining with 48%.

## Concentration that is not about China

Other countries hold at least half of world output in several stages: Brazil in niobium (93%), DR Congo in cobalt (mined) (74%), South Africa in platinum (71%), Indonesia in nickel (mined) (67%), DR Congo in tantalum (52%).

## The full table

"US reliance" is the USGS net import reliance: the share of American consumption met by net imports. "E" means the US is a net exporter, and "NA" means no figure is published.

| Stage | Largest producer | Its share | Top three | US reliance (%) |
| --- | --- | ---: | ---: | ---: |
| Gallium (primary) | China | 99% | 100% | 100 |
| Niobium | Brazil | 93% | 99% | 100 |
| Bismuth (refined) | China | 88% | 97% | 92 |
| Silicon metal | China | 87% | 94% | >50 |
| Magnesium metal | China | 86% | 94% | >75 |
| Tungsten | China | 79% | 85% | >50 |
| Graphite (natural) | China | 78% | 86% | 100 |
| Vanadium | China | 75% | 98% | 41 |
| Cobalt (mined) | DR Congo | 74% | 91% | 79 |
| Platinum | South Africa | 71% | 93% | 89 |
| Titanium sponge | China | 70% | 91% | 100 |
| Indium (refined) | China | 69% | 91% | 100 |
| Rare earths (mined) | China | 69% | 90% | 67 |
| Nickel (mined) | Indonesia | 67% | 79% | 41 |
| Fluorspar | China | 60% | 90% | 100 |
| Tantalum | DR Congo | 52% | 84% | 100 |
| Copper (refined) | China | 48% | 64% | 57 |
| Chromium | South Africa | 45% | 76% | 79 |
| Palladium | Russia | 44% | 89% | 57 |
| Phosphate rock | China | 44% | 66% | 16 |
| Helium | United States | 43% | 85% | E |
| Manganese | South Africa | 38% | 73% | 100 |
| Antimony | China | 36% | 85% | 91 |
| Bauxite | Guinea | 34% | 76% | >75 |
| Lithium (mined) | Australia | 32% | 72% | >50 |
| Zinc (mined) | China | 32% | 52% | 73 |
| Potash | Canada | 31% | 64% | 92 |
| Tin (mined) | China | 24% | 57% | 77 |
| Copper (mined) | Chile | 23% | 49% | 57 |

The US relies on net imports for all of its consumption of gallium (primary), niobium, graphite (natural), titanium sponge, indium (refined), fluorspar, tantalum, manganese.

## What the table does not show

- **Reserves and capacity.** These are production shares, not what could be mined or built.
- **Later processing.** Battery anodes, rare-earth separation, magnets and chemicals are not in this table because USGS does not publish comparable country totals for them here.
- **Withheld data.** USGS withholds some US output to protect individual companies, including lithium and antimony, so the US cannot be ranked for those.
- **Where imports come from.** A country can depend heavily on imports and still buy them from several suppliers.
- **Rounding.** World totals are rounded. For gallium the rounded total equals China's own figure, so we summed the country figures instead.

## Source and method

[USGS Mineral Commodity Summaries 2026](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf) and its companion data release. The ranking and shares are our calculation. The choice of stages is ours and is not an official critical-minerals list, so read the count of 16 out of 29 with that in mind.

**Rewritten December 23, 2026:** an earlier version of this article used a hand-built table with several figures that did not match USGS, including China's share of mined antimony and US import reliance for lithium and platinum. It also mixed in processing and export shares we could not verify.`,
    category: "Global Systems",
    themeId: "chokepoint-commodities",
    imageUrl:
      "/images/global-systems-chokepoint-commodities-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the leading producer's share of world output for 29 mineral stages, with China highlighted",
    publishedAt: "2026-08-20T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "chokepoint-commodities-research-2026",
    layout: "default",
  },
  {
    id: "geopolitics-institutions-research-2026",
    slug: "geopolitics-institutions-research-2026",
    title:
      "Charted: The US Holds 16.5% of IMF Votes, Enough to Block Major Decisions",
    excerpt:
      "IMF and World Bank voting shares set against economic weight. China has 6.1% of IMF votes and 19.6% of world GDP, and Russia cast the most Security Council vetoes since 2011.",
    content: `The United States holds **16.49%** of the votes at the International Monetary Fund. The most important decisions need **85%**, so it can block them on its own. China has **6.08%** of the votes and **19.6%** of world GDP measured at purchasing power parity.

## Votes and economic weight

The last column is the IMF vote share minus the GDP share, in percentage points. A negative number means fewer votes than economic size would suggest.

| Country | IMF votes | World Bank (IBRD) votes | World GDP, 2025 | IMF votes minus GDP |
| --- | ---: | ---: | ---: | ---: |
| United States | 16.49% | 15.98% | 14.6% | +1.8 |
| Japan | 6.14% | 6.88% | 3.3% | +2.8 |
| China | 6.08% | 5.75% | 19.6% | -13.5 |
| Germany | 5.31% | 4.09% | 3.0% | +2.3 |
| France | 4.03% | 3.75% | 2.2% | +1.9 |
| United Kingdom | 4.03% | 3.75% | 2.2% | +1.9 |
| Italy | 3.02% | 2.64% | 1.8% | +1.2 |
| India | 2.63% | 2.95% | 8.2% | -5.6 |
| Russia | 2.59% | 2.74% | 3.4% | -0.8 |
| Brazil | 2.22% | 2.20% | 2.4% | -0.1 |
| Saudi Arabia | 2.01% | 2.67% | 1.3% | +0.7 |
| Indonesia | 0.95% | 1.02% | 2.4% | -1.4 |

India is the other large gap, with 2.63% of IMF votes against 8.2% of GDP. Several European economies hold more votes than their GDP share. GDP at purchasing power parity is only one yardstick: the IMF's own quota formula also weighs GDP at market exchange rates, trade and reserves, which give a different picture.

## The quota increase

In December 2023 the IMF's governors approved a **50%** quota increase in proportion to existing shares, so it would not change who holds what. It takes effect only when enough members consent. The deadline for consent was extended to 15 November 2026, and we found no report of what happened after that date.

The IMF has 191 members, and its Executive Board has 25 directors, each elected by a country or a group of countries.

## The Security Council veto

Five permanent members can each veto a substantive resolution. France and the United Kingdom have cast none since 2011.

| Year | United States | Russia | China |
| --- | ---: | ---: | ---: |
| 2011 | 1 | 1 | 1 |
| 2012 | 0 | 2 | 2 |
| 2013 | 0 | 0 | 0 |
| 2014 | 0 | 2 | 1 |
| 2015 | 0 | 2 | 0 |
| 2016 | 0 | 2 | 1 |
| 2017 | 1 | 5 | 1 |
| 2018 | 1 | 2 | 0 |
| 2019 | 0 | 3 | 3 |
| 2020 | 1 | 2 | 2 |
| 2021 | 0 | 1 | 0 |
| 2022 | 0 | 4 | 1 |
| 2023 | 3 | 3 | 1 |
| 2024 | 3 | 4 | 1 |
| 2025 | 2 | 2 | 0 |
| 2026 (to 30 Oct) | 0 | 3 | 2 |

From 2011 through 30 October 2026, Russia cast 38 vetoes, China 16 and the United States 12. A draft vetoed by two members counts once for each.

## Sources

[IMF members' quotas and voting power](https://www.imf.org/en/about/executive-board/members-quotas), read through [a reproduction on Wikipedia](https://en.wikipedia.org/wiki/International_Monetary_Fund) because the IMF page refused automated access; [World Bank IBRD voting table](https://thedocs.worldbank.org/en/doc/a16374a6cee037e274c5e932bf9f88c6-0330032021/original/IBRDCountryVotingTable.pdf); [IMF DataMapper](https://www.imf.org/external/datamapper/PPPSH@WEO); [UN veto data](https://data.humdata.org/dataset/f67cf146-1cda-44e3-b468-2b086d85cb5a); [IMF paper on the consent extension](https://www.imf.org/en/publications/policy-papers/issues/2026/05/13/extension-of-the-period-for-consent-to-increase-quotas-under-the-sixteenth-general-review-576053).

**Rewritten December 23, 2026:** an earlier version of this article had wrong veto counts for most years and GDP shares that did not match the IMF's data. It also described the quota increase as already done, and charted a reform path and seat groupings that no source had published. Those have been corrected or removed.`,
    category: "Politics",
    themeId: "geopolitics-institutions",
    imageUrl:
      "/images/global-systems-geopolitics-institutions-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of IMF voting shares by country",
    publishedAt: "2026-08-20T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "geopolitics-institutions-research-2026",
    layout: "default",
  },
  {
    id: "global-shipbuilding-gt-delivery",
    slug: "global-shipbuilding-gt-delivery-concentration-2026",
    title:
      "Charted: China Delivers 54.6% of World Ship GT — Greece Still Owns More Fleet",
    excerpt:
      "UNCTAD’s 2024 delivery ledger puts China at 54.6% of merchant-ship gross tonnage, with Korea and Japan bringing East Asia to 95%. Greece still tops beneficial ownership at 16.4% of dwt — proof that building steel and owning capacity are different maps.",
    content: `The world’s merchant fleet is financed in Athens, Geneva, and Singapore — and welded in Shanghai, Busan, and Imabari. That split is the industrial story UNCTAD’s *Review of Maritime Transport* keeps reprinting, and 2024 made it sharper: **Chinese yards delivered 54.6% of global gross tonnage (GT)**, the Republic of Korea **28%**, and Japan **12.6%**. Together the East Asian trio shipped **95.2%** of new merchant-ship capacity. Everyone else — Europe’s cruise specialists, Viet Nam, the Philippines, India, the United States — shared the remaining rounding error.

This post asks a two-part question: **who delivers the world’s new merchant-ship capacity, and who owns versus builds?** GT measures the physical size of vessels leaving yards. Deadweight tons (dwt) measure carrying capacity on the water. Beneficial ownership asks which country’s companies control that capacity — regardless of flag. The interactive dashboard above stacks those ledgers so the build map and the own map cannot be confused.

For a parallel in aerospace — high-value assembly with a very different geography — see our [commercial aircraft final-assembly map](/blog/commercial-aircraft-final-assembly-2025).

## The 2024 delivery scoreboard

UNCTAD’s Table II.6 (Clarksons Research underlying) records **71.7 million GT** of propelled seagoing merchant vessels (≥100 GT) delivered in 2024 — roughly **10%** more tonnage than 2023 and **8.8%** more vessels. Country shares:

| Builder | 2024 GT delivered | Share of world |
| --- | ---: | ---: |
| China | 39.1M GT | **54.6%** |
| Republic of Korea | 20.1M GT | **28.0%** |
| Japan | 9.0M GT | **12.6%** |
| Viet Nam | 0.72M GT | 1.0% |
| Philippines | 0.67M GT | 0.9% |
| Europe (aggregate) | 0.62M GT | 0.9% |
| Rest of world | 1.5M GT | 2.0% |
| **World** | **71.7M GT** | **100%** |

China alone out-delivered Korea and Japan *combined*. That is not a soft majority: it is a structural lead. In 2023 China crossed **50%** of world GT for the first time on UNCTAD’s series; 2024 pushed the print to the mid-fifties. Korea held roughly steady near **28%**. Japan slipped from **14.9%** to **12.6%**. The long arc — Japan’s ~50% era in the 1970s–80s, Korea’s mid-2010s peak near **35%**, China’s post-2010 surge — is the industrial succession story of heavy manufacturing.

Minor builders matter as footnotes and as policy aspirations. UNCTAD’s overview table puts the **United States at 0.04%** of 2024 commercial GT output, India at **0.06%**, Italy at **0.64%** (cruise and passenger niches), and Germany at **0.26%**. Naval shipbuilding is a different industry; commercial GT is the ledger that renews the global trading fleet.

## Segment leadership: China everywhere except gas

Gross tonnage is not one market. Containers and bulk carriers dominated 2024 deliveries — **41.3%** and **26.6%** of world GT respectively — with gas carriers at **12.2%** and oil tankers a thin **5.1%**. Inside that mix, leadership flips by segment:

- **Containers:** China led with ~16.6M GT versus Korea’s ~11.3M and Japan’s ~1.7M. China’s container surge also showed up in 2023, when UNCTAD noted China overtaking Korea in the container segment.
- **Bulk carriers:** China ~12.5M GT; Japan a strong second at ~5.7M; Korea’s print is negligible in the published table. Japan’s remaining franchise is still heavily bulker-tilted.
- **Gas carriers:** Korea remains the specialist — ~6.8M GT against China’s ~1.7M and Japan’s ~0.2M. UNCTAD’s contracting narrative for 2024 still flags gas as the segment where China does *not* hold first place.
- **Oil tankers:** A closer China–Korea race (~1.5M vs ~1.3M GT), with Japan a distant third.

The strategic read is simple. China’s lead is broadest in the volume segments that move dry cargo and boxes. Korea’s remaining moat is high-value gas and a deep book in complex hulls. Japan is defending a bulker franchise while losing share overall. Europe’s yards still matter for cruise ships and niche passenger tonnage — visible in vessel counts and value, not in GT share.

## Build versus own: Greece’s ledger is not China’s yard

If you stop at deliveries, you miss the ownership map. As of **1 January 2025**, UNCTAD’s beneficial-ownership ranking (vessels ≥1,000 GT) still puts **Greece first at 16.4% of world dwt** (~398 million dwt), ahead of **China at 14.4%** (~347 million dwt) and **Japan at 9.9%** (~241 million dwt). Singapore, Hong Kong (China), and Korea follow. European owners as a group still control about a third of carrying capacity; Asian owners about half.

That is the core paradox of maritime industrial power:

- **China builds ~55% of new GT and owns ~14% of the fleet.**
- **Korea builds ~28% and owns ~4%.**
- **Japan builds ~13% and owns ~10%** — the closest build/own alignment among the big three.
- **Greece builds essentially nothing commercial at world scale and owns ~16%.**

Ownership is a capital-markets and chartering story. Building is a steel-throughput, labor, and industrial-policy story. Greek owners order in Asia; Chinese state and private owners order preferentially at home; Korean yards sell complex tonnage to global buyers. Flags complicate the picture further: Liberia, Panama, and the Marshall Islands still hold the top three *registers*, with open registries accounting for the majority of world capacity — so “where the ship is flagged” is rarely “where the owner sits” or “where the hull was welded.”

## Orderbook lock-in: deliveries understate the pipeline

Deliveries lag contracts by years. UNCTAD, citing Clarksons, reports that China took **74.4% of contracted GT in 2024** and held **63.7% of the global orderbook by GT at the start of 2025**. Active Chinese yards (~120) hold roughly **45% of global yard capacity** but about **60% of the orderbook** — a mismatch that means Chinese slots are fuller relative to physical capacity than competitors’. The global orderbook stood near **15%** of the active fleet early in 2025 — moderate versus the 2009 bubble (~52%), but concentrated.

Yard consolidation is the other half of concentration. About **348** yards secured contracts or completed deliveries in 2024 — roughly half the **2007** peak near **739**. Fewer yards, more GT in China, and elevated newbuilding prices together raise switching costs for owners who might wish to diversify builders for geopolitical reasons. UNCTAD’s 2025 chapter is explicit: a rapid short-term switch away from Chinese capacity is difficult.

Policy is noticing. The United States has floated port fees aimed at Chinese-linked operators and Chinese-built vessels; India announced a multi-billion-dollar maritime development fund; Korea is relaxing immigration rules and outsourcing some production; Russia is planning a large domestic newbuild program. None of those moves rewrite 2024’s GT shares overnight. They do change the *risk premium* attached to Chinese-built tonnage calling at certain ports — a financial and routing variable, not an instant relocation of dry docks.

## Who wins, who is exposed

**Winners of the current map:** Chinese yards and their domestic supply chains; Korean yards in gas and complex tonnage; Greek and other European owners who can still shop Asia for cheap, fast slots; charterers who benefit from abundant new container and bulker supply.

**Exposed:** owners concentrated in Chinese-built fleets if destination-port fees or insurance differentials widen; Korean and Japanese yards fighting labor and cost inflation while China expands capacity toward ~1,700 ships/year of global nameplate (BRS via UNCTAD); US and Indian commercial ambitions starting from sub-0.1% GT shares; any analyst who treats “China owns shipping” as synonymous with “China builds ships.”

The contrast with [industrial robot installation geography](/blog/industrial-robotics-research-2026) is useful: robots concentrate where factories automate; ships concentrate where steel and wet docks scale. Both are heavy-industrial capacity stories. Only one still has Greece at the top of the ownership table.

## What would change the story

Several observables would force a rewrite:

1. **China’s delivery share falling back below 45%** for two consecutive years — evidence that Korea/Japan (or newcomers) are reclaiming volume, not just niches.
2. **Korea losing gas-carrier leadership in contracting** — the last major segment China does not already lead.
3. **US or Indian commercial GT share rising above 1%** — a real industrial foothold, not a press release.
4. **Greece’s ownership share falling below China’s** while Chinese build share stays above 50% — ownership catching up to yards.
5. **Sustained orderbook diversification** — China’s orderbook share dropping toward its yard-capacity share (~45%) rather than sitting near two-thirds.

Until one of those prints, the default forecast is more of the same: East Asia welds almost everything; Greece and a handful of Asian owners finance and control a surprising share of what floats; open registries fly the flags.

## Caveats and methodology

- **GT ≠ dwt ≠ value.** Gross tonnage measures enclosed volume (useful for shipbuilding output). Deadweight measures cargo capacity (useful for ownership and trade). Fleet *value* rankings can reorder countries — China leads ownership by value in some UNCTAD tables even when Greece leads by dwt.
- **Coverage thresholds differ.** Delivery tables cover merchant vessels ≥100 GT; beneficial-ownership tables typically start at ≥1,000 GT.
- **2023 China “>50%”** is UNCTAD’s milestone language; we chart it as 50.0% for the 2023 milestone point. The precise 2023 decimal is less important than the crossing.
- **Share milestones** (1980 Japan era, 2016 Korea peak) are narrative benchmarks from UNCTAD/BRS citations, not a reconstructed annual series — the dashboard labels them as such.
- **Europe** in the 2024 delivery strip is UNCTAD’s aggregate column, not a single national yard system; Italy and Germany appear separately in the minor-builder overview.
- **Korea bulk-carrier “NA”** in Table II.6 is treated as zero in segment stacks; do not over-read a blank cell as a disclosure of zero capability in other years.
- Clarksons Research underlies UNCTAD’s calculations; revisions in later Clarksons pulls can shift decimals without changing the concentration story.

## The shareable takeaway

In 2024 China delivered **54.6%** of the world’s new merchant-ship GT — more than Korea and Japan combined — while the East Asian trio shipped **95%**. Greece still owns more fleet carrying capacity than China. Building steel and owning ships remain different maps, and the orderbook says China’s build lead is still widening.`,
    category: "Industry",
    themeId: "heavy-industrial-capacity",
    imageUrl:
      "/images/industry-global-shipbuilding-gt-delivery-concentration-2026-hero.png",
    imageAlt:
      "Dark navy shipyard scene with a cargo hull under construction and a dominant red concentration bar exceeding half of global GT deliveries",
    publishedAt: "2026-08-01T06:30:00Z",
    featured: true,
    visualization: "global-shipbuilding-gt-delivery-concentration-2026",
    layout: "default",
  },
  {
    id: "copper-mine-vs-refinery-geography-2026",
    slug: "copper-mine-vs-refinery-geography-2026",
    title:
      "Charted: China Refines 44% of World Copper — and Mines Only 8%",
    excerpt:
      "USGS MCS 2025: China refined ~12 Mt of copper in 2024 (~44% of world) while mining only ~1.8 Mt (~8%). Chile digs 23% of mine tons but refines 7%. The chokepoint is midstream, not the pit.",
    content: `Copper headlines usually start with **Chile**, the **DRC**, or a COMEX spike. Those are mine and price stories. The U.S. Geological Survey’s Mineral Commodity Summaries 2025 tells a different geography story once you put **mine production** next to **refinery production**. In **2024**, the world mined about **23 million metric tons** of copper (copper content) and refined about **27 million tons**. **China** accounted for roughly **1.8 Mt** of mine output — about **8%** of the dug total — and **12 Mt** of refined metal — about **44%** of the refined total. China’s refine share is roughly **5.7×** its mine share.

That gap is the core answer to the question this post asks: **who digs copper versus who refines it?** The interactive dashboard above maps dumbbells of mine vs refine shares, percentage-point gaps, a scatter of the two axes, and US refined-import sources. Pair it with our [natural graphite mine concentration](/blog/natural-graphite-mine-concentration-2024) piece — a one-country *mine* monopoly — and with [phosphate fertilizer export dependence](/blog/phosphate-fertilizer-export-dependence-2026), where the binding constraint is often processed product trade rather than rock alone. Copper’s chokepoint sits in the **smelter–refinery layer**.

## The dig-versus-refine split, in one table

| Country (2024e, USGS) | Mine (kt) | Mine share | Refine (kt) | Refine share | Gap (pp) |
| --- | ---: | ---: | ---: | ---: | ---: |
| China | 1,800 | ~7.8% | 12,000 | ~44.4% | **+36.6** |
| Chile | 5,300 | ~23.0% | 1,900 | ~7.0% | −16.0 |
| Congo (Kinshasa) | 3,300 | ~14.3% | 2,500 | ~9.3% | −5.1 |
| Peru | 2,600 | ~11.3% | 390 | ~1.4% | −9.9 |
| Japan | 0 | 0% | 1,600 | ~5.9% | +5.9 |
| United States | 1,100 | ~4.8% | 890 | ~3.3% | −1.5 |
| World (rounded) | 23,000 | 100% | 27,000 | 100% | — |

Shares use USGS rounded world totals. The refinery world total exceeds the mine total because USGS refinery figures include **secondary** (scrap) refining. That does not erase the China story: even allowing for scrap, no other country comes close to a **12 Mt** refine print while sitting under **2 Mt** of mine output.

## Why mine maps alone mislead

If you ranked countries by mine tons alone, the podium is **Chile → DRC → Peru**. Those three together mined about **11.2 Mt** in 2024 — roughly **49%** of world mine output. That is concentrated, but it is a *plural* concentration across two continents, not a single-jurisdiction monopoly like [natural graphite](/blog/natural-graphite-mine-concentration-2024)’s ~79% Chinese mine share.

Refine the same metal and the podium flips. **China alone** prints **~44%** of world refined copper. Add the DRC and Chile and the top three refine share rises toward **~61%**. Japan, South Korea, and Germany appear on the refine list with **zero** domestic mine tons in the USGS table — pure concentrate (and scrap) import hubs. Peru’s asymmetry is almost as stark as China’s, mirrored: **~11%** of mines, **~1.4%** of refining. The metal leaves the Andes as concentrate; cathode and rod stories happen elsewhere.

Policy debates that cite “critical copper” while pointing only at Chilean pits or Congolese expansions are therefore incomplete. **Concentrate trade and Asian smelting capacity** are the valves that convert dug copper into usable metal for wire rod, brass mills, and EV windings.

## What moved from 2023 to 2024

World mine output edged up from about **22.6 Mt** to **23.0 Mt**. The interesting motion is country-level:

- **DRC** jumped from **2.93 Mt** to **3.30 Mt** (+370 kt) — the largest absolute mine gain among large producers.
- **Indonesia** rose from **0.91 Mt** to **1.10 Mt**, with refine output also climbing (**225 → 350 kt**), consistent with a policy push to keep more metal onshore.
- **Chile** held the mine lead (**5.25 → 5.30 Mt**) while refine output slipped (**2.08 → 1.90 Mt**).
- **China’s** mine estimate was roughly flat (**1.82 → 1.80 Mt**); refine held at **12.0 Mt**.
- **Mexico’s** refine print fell sharply (**509 → 350 kt**) against stable mine tons — a reminder that midstream capacity can move faster than pits.

The dashboard’s gap view sorts countries by refine-share minus mine-share. China’s **+37 pp** lead is not a rounding artifact. Chile’s **−16 pp** and Peru’s **−10 pp** are the mine-heavy mirrors. Those gaps are the shareable geometry: **same metal, two maps**.

## Reserves are not the chokepoint

USGS world copper reserves total about **980 Mt**. Chile holds roughly **190 Mt** (~19%), Peru and Australia about **100 Mt** each, the DRC and Russia about **80 Mt** each. China holds about **41 Mt** — under **5%** of reserves — while refining **~44%** of annual metal. Reserve geography and refine geography barely rhyme.

That mismatch matters for threat models. If your worry is “the world is running out of copper in the ground,” the reserve table says otherwise relative to annual mine rates. If your worry is “usable cathode depends on a narrow set of smelting and refining jurisdictions — especially China — plus seaborne concentrate logistics,” the production table agrees. Reserves are options. **Operating smelters and refineries are capacity.**

## Who is exposed: the United States

The United States mined about **1.1 Mt** and refined about **0.89 Mt** in 2024. Apparent consumption of primary refined copper plus old scrap was about **1.8 Mt**. USGS puts **net import reliance at 45%** of apparent consumption — up from the low-40s in 2022–23. Refined copper import sources (2020–23 average) were **Chile 65%**, **Canada 17%**, **Mexico 9%**, **Peru 6%**, and other **3%**.

Two implications follow. First, US refined imports are **Andean-heavy**, not China-heavy — a different exposure profile than battery graphite. Second, the US still sits inside a global market where **Chinese refining sets marginal midstream capacity**. A shock to Chinese smelter utilization, concentrate import demand, or scrap flows still moves LME/COMEX prices that US consumers pay, even when the shipping documents say Chile.

USGS notes that US mine output slipped in 2024 on lower grades and geotechnical constraints at several operations, while the Kennecott smelter–refinery complex returned toward normal after 2023 rebuilds. Domestic midstream can move — but it does not rewrite the global **44% vs 8%** China split.

## Who wins, who loses, and what would change the map

**Exposed:** fabricators and OEMs that treat refined copper as a globally fungible commodity without modeling smelter bottlenecks; Andes-focused miners whose offtake depends on Asian custom smelting terms; any “friendshoring” plan that funds mines but not refining. **Relative winners under current geography:** Chinese smelters and refiners running imported concentrate and scrap; Japan/Korea/Germany custom-smelting hubs; DRC projects that can place both mine and refine tons on the table.

**What would change the story:** sustained multi-megaton refine capacity outside China that shows up in USGS tables; Indonesian and other producer-country refine ramps that close their own gaps; scrap-collection and secondary-refine growth that reduces primary concentrate dependence; or a demand shock (construction, grid, EVs) that shrinks the call on refined metal. Announced projects matter only when they print as **kt in the MCS table**.

## Caveats and methodology

- **2024 figures are USGS estimates (e).** Minerals Yearbook revisions can move country tons and world totals; shares will shift slightly.
- **Refinery ≠ mine.** World refine (27 Mt) exceeds world mine (23 Mt) because secondary refining is included. Do not interpret the gap as “missing mine tons.”
- **Copper content basis.** Figures are copper content, not ore tonnage. Concentrate trade is invisible in the country mine/refine rows except through the dig–refine mismatch.
- **World totals are rounded.** Country shares are computed against USGS rounded worlds and may not sum to 100% if every row is re-added.
- **US import-source shares are 2020–23 averages** for refined copper — structural dependence, not a 2024 snapshot.
- **Smelting vs electrolytic refining** are collapsed into USGS “refinery production.” Process-route detail is outside this dashboard.

## The shareable takeaway

In **2024**, China refined about **44%** of the world’s copper metal while mining only about **8%** of the dug tons — a **~37 percentage-point** midstream surplus. Chile still leads the mine map at **~23%** but refines only **~7%**. Copper’s chokepoint is not only who owns the pit. It is **who turns concentrate into cathode**.

Related reading: [natural graphite mine concentration](/blog/natural-graphite-mine-concentration-2024) and [phosphate fertilizer export dependence](/blog/phosphate-fertilizer-export-dependence-2026).`,
    category: "Global Systems",
    themeId: "chokepoint-commodities",
    imageUrl:
      "/images/global-systems-copper-mine-vs-refinery-geography-2026-hero.png",
    imageAlt:
      "Dark navy data-viz of copper flowing from orange mine geography to teal refining hubs",
    publishedAt: "2026-08-01T06:00:00Z",
    featured: true,
    visualization: "copper-mine-vs-refinery-geography-2026",
    layout: "default",
  },
  {
    id: "demographic-cash-flows-research-2026",
    slug: "demographic-cash-flows-research-2026",
    title:
      "Charted: Aging Hosts Run 16% of GDP on Pensions While Remittances Hit $685B",
    excerpt:
      "Italy’s public pensions exceed 16% of GDP; Tajikistan’s remittances equal 45% of GDP. Working-age migrants sit between those ledgers — funding host social insurance while sending $685B to younger origin economies.",
    content: `Age structure is usually treated as a soft background variable — something demographers chart and finance ministries footnote. The money says otherwise. In **2024**, officially recorded remittances to low- and middle-income countries (LMICs) reached about **$685 billion**, up **5.8%** after a sluggish **1.2%** in 2023, per the World Bank’s Migration and Development Brief 41. Those dollars are overwhelmingly earned by **working-age migrants** in labor markets that are themselves aging. On the other side of the ledger, public cash pensions already absorb **more than 16% of GDP** in Italy and Greece and about **8.1%** on average across the OECD — while Japan’s old-age dependency ratio (people **65+** per **100** aged **15–64**) sits near **51**, versus roughly **6** in Nigeria.

This post asks a single systems question: **how do age and migration show up in money flows?** The interactive dashboard above maps the answer across five panels — a dependency×remittance scatter, aging cohort paths, ranked dependence metrics, bilateral corridors, and the labor-market engines that push remittance totals. It is deliberately *not* a remake of our [global remittance corridors](/blog/global-remittance-corridors-2026) piece, which ranks country-pair pipes. Here the unit of analysis is the **demographic wedge**: aging hosts with heavy pension bills, younger origins with remittance-heavy current accounts, and the working-age people who move between them.

## The two-ledger problem

Put the cross-section on one screen and the map splits cleanly:

| Economy | Old-age dependency (~2024) | Remittances / GDP | Public pensions / GDP |
| --- | ---: | ---: | ---: |
| Japan | 51 | ~0.1% | 9.3% |
| Italy | 39 | ~0.5% | 16.3% |
| Germany | 37 | ~0.5% | 10.4% |
| United States | 29 | ~0.03% | 7.1% |
| Mexico | 12 | 3.7% | 3.1% |
| India | 11 | 3.4% | — |
| Philippines | 9 | 8.5% | — |
| Tajikistan | 7 | **45%** | — |
| Nigeria | 6 | ~4% | — |

Aging hosts run large **public** intergenerational transfers (pensions). Remittance origins run large **private** cross-border transfers (diaspora cash). A migrant of working age in the United States, Gulf, or EU can contribute payroll taxes or consumption taxes in the host economy **and** send remittances that finance consumption, housing, and education in the origin household. Those are not the same fiscal instrument — remittances are private — but they are the same demographic fact: **prime-age labor is scarce where populations are old and abundant where populations are young**, and money follows that scarcity.

For the US side of the pension ledger, our [Social Security trust-fund depletion path](/blog/us-social-security-trust-fund-depletion-path-2026) puts a clock on the on-budget story: combined OASDI reserves deplete in **2034** under intermediate assumptions, with about **81%** of scheduled benefits payable thereafter. Immigration assumptions are already baked into the Trustees’ demography; the remittance map is the *origin-country* twin of that same working-age mobility.

## Remittances are the largest private external flow

Brief 41’s scale comparison still startles people who think of remittances as a niche development topic. At **$685 billion**, LMIC remittances exceed **FDI (~$470 billion)** and more than triple **ODA (~$210 billion)** in the same narrative comparison. Over the past decade remittances rose roughly **57%** while FDI to LMICs fell about **41%**. That ordering matters for macro stability: remittances are often **counter-cyclical for families** (workers send more when home conditions worsen) while FDI retreats when risk premia rise.

Recipient concentration and dependence tell different stories:

- **Dollar volume:** India (**$129B**), Mexico (**$68B**), China (**$48B**), Philippines (**$40B**), Pakistan (**$33B**)
- **GDP share:** Tajikistan (**45%**), Tonga (**38%**), Nicaragua and Lebanon (**27%** each)

India can absorb a Gulf oil shock better than Tajikistan can absorb a Russian labor-market shock — even if India’s absolute inflow is twenty times larger. The dashboard’s “Dependence ranks” panel lets you toggle **remit/GDP**, **inflow $**, and **pension/GDP** so those three rankings never get conflated.

## Corridors are the plumbing; age is the pressure

Bilateral corridors from the KNOMAD matrix still matter as the physical pipes. **United States → Mexico (~$52B)** remains the world’s largest country-pair flow, ahead of **UAE → India (~$20B)** and **US → Philippines (~$15B)**. Corridor analysis is how you see border enforcement, Gulf visa rules, and payment-rail costs move dollars faster than headline recipient totals.

But corridors alone under-explain *why* the flows persist. UN World Population Prospects paths show Japan, Italy, and Germany climbing toward old-age dependency ratios of **55–75** by **2050**, while Mexico, India, and Nigeria remain far flatter. Host labor markets pull working-age migrants to fill care, construction, logistics, and services gaps; origin households receive the wage surplus. The World Bank’s People Move analysis of US employment after COVID makes the engine visible: **foreign-born employment** recovered to about **11% above** its February 2020 level while **native-born employment** merely returned to flat — a labor-composition shift that supported remittance strength into Latin America and the Caribbean.

## Pensions are the host-side cash flow

OECD Pensions at a Glance puts public cash old-age and survivors’ benefits at an average **8.1% of GDP** in the latest print, up from **6.7%** in 2000. Italy and Greece exceed **16%**. Japan prints about **9.3%** despite (or because of) the world’s most advanced aging profile. Mexico sits near **3%** — a youngish age structure *and* a thinner public pension promise.

Read those percentages beside remittance dependence and the asymmetry sharpens. An Italian or Japanese finance ministry worries about **replacement rates, retirement ages, and contribution bases**. A Tajik or Salvadoran finance ministry worries about **exchange rates, Gulf/US payrolls, and remittance fee corridors**. Both are demographic cash-flow problems. Only one usually appears in G7 communiqués as “aging”; the other appears as “migration and development.”

US politics often splits the same coin into hostile narratives — “immigrants strain entitlements” versus “immigrants save Social Security” — without looking at the joint map. Payroll contributions from working-age immigrants can widen the contribution base even as remittance outflows leave the US current account. Those effects are not contradictory; they are **two simultaneous cash flows from one cohort**.

## What the scatter plot is really saying

The age×remittance scatter is the post’s thesis in one frame. Aging hosts cluster toward **high old-age dependency** and **near-zero remittance/GDP**. Remittance-dependent origins cluster toward **low old-age dependency** and **high remittance/GDP**. Bridge economies (US, China, UAE) sit in between — large absolute remittance *outflows* or mixed inflows, intermediate age structures, and (for the US) material public pension spending.

Three policy mistakes follow from ignoring that geometry:

1. **Treating remittances as aid substitutes.** They are private household transfers. They can finance schooling and buffer shocks, but they do not replace public health systems or pension promises — a point that also sits beside our [OECD DAC aid drop](/blog/oecd-dac-oda-first-drop-2024) and [migration–humanitarian funding gap](/blog/migration-humanitarian-research-2026) posts.
2. **Treating migration as only a border stock.** Hosting refugees and employing labor migrants are different legal categories with different cash signatures. Forced-displacement funding is collapsing while remittance pipes remain resilient — opposite stress tests on the global system.
3. **Treating pensions as closed national accounts.** In open labor markets, contribution bases and remittance outflows co-move with immigration policy. Closing a border changes both ledgers, not one.

## Caveats

- **Remittance totals are official-channel lower bounds.** Brief 41 is explicit that informal flows mean true remittances exceed the recorded **$685B**.
- **Bilateral corridor dollars** (KNOMAD 2021 matrix) are model estimates and are not perfectly contemporaneous with 2024 recipient totals — use them for *ranking pipes*, not for precise YoY corridor growth.
- **Old-age dependency paths** use UN WPP 2024 anchors; intermediate and projection years in the dashboard are interpolated/illustrative for trend shape.
- **Public pension % GDP** comes from OECD latest-available prints (country years differ: often 2019–2023). Cross-country levels are comparable in spirit, not in identical fiscal years.
- **Remittance/GDP ratios** for large economies (India, Mexico) look “small” even when absolute dollars are huge — dependence and volume must stay separate.
- **UAE and other Gulf hosts** have extremely low measured old-age dependency partly because of temporary working-age migrant stocks — demography here is a labor-import statistic as much as a fertility statistic.
- **US employment indices** follow the World Bank narrative (foreign-born ~11% above Feb 2020); treat the annual path as illustrative around that disclosed endpoint.

## Methodology

Country profiles combine UN WPP 2024 old-age dependency and median age with World Bank / Brief 41 remittance inflows and GDP shares, plus OECD Pensions at a Glance public pension expenditure where available. LMIC remittance totals and the FDI/ODA comparison follow Brief 41. Corridor rankings follow the KNOMAD bilateral remittance matrix as cited in World Bank People Move explainers. US OASDI depletion year (**2034**) is from the SSA 2025 Trustees Report intermediate assumptions. Role labels (aging-host / remittance-origin / bridge) are editorial for visualization, not official World Bank categories.

## Bottom line

Demographic cash flows are not a metaphor. They are the joint pattern of **pension shares of GDP in old countries** and **remittance shares of GDP in young ones**, linked by working-age migrants who earn in one place and send to another. **$685 billion** in LMIC remittances, a **US→Mexico $52B** top corridor, Italy’s **~16% of GDP** public pensions, and Japan’s **~51** old-age dependency ratio belong on the same dashboard. Until age structure and migration money are read together, policy will keep debating borders and entitlements as if they were separate planets.

Related reading: [Global remittance corridors](/blog/global-remittance-corridors-2026) and [US Social Security trust-fund depletion](/blog/us-social-security-trust-fund-depletion-path-2026).

**Correction, December 23, 2026:** earlier old-age dependency ratios ran high for several countries (Japan was shown as 54). They now match the World Bank's 2024 series.`,
    category: "Global Systems",
    themeId: "demographic-cash-flows",
    imageUrl: "/images/global-systems-demographic-cash-flows-research-2026-hero.png",
    imageAlt:
      "Dark navy data visualization of remittance arcs from aging host economies to younger origin countries with age-structure motifs",
    publishedAt: "2026-08-01T10:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "demographic-cash-flows-research-2026",
    layout: "default",
  },
  {
    id: "measurement-science-research-2026",
    slug: "measurement-science-research-2026",
    title:
      "Charted: US + China Fund 57% of Global R&D — Science Concentrates",
    excerpt:
      "Global GERD reached about $3.1T PPP in 2022. The US (30%) and China (27%) together hold 57%; the top eight economies hold 82%. Six countries produce more than half of S&E publications — China leads volume since 2016.",
    content: `Science is often narrated as a borderless commons — open journals, shared methods, collaborative labs. The **funding and publication ledgers** tell a tighter story. In 2022, gross domestic expenditure on R&D (GERD) across the OECD-coverage world totaled about **$3.1 trillion** in purchasing-power-parity dollars. The United States performed **30%** of that stack and China **27%**. Together, the two largest systems fund **57%** of measured global research. The top eight individual performers — adding Japan, Germany, South Korea, the UK, France, and Taiwan — account for **82%**.

That is the core answer to this post's question: **where is progress funded and published, and is it concentrating?** Funding is concentrating into a **US–China duopoly sitting on a thin high-income tier**. Publication volume has concentrated even faster toward Asia: China alone produced **27%** of peer-reviewed science and engineering articles in 2022, versus **14%** for the United States, after overtaking US article counts around **2016**. Citation *impact*, however, still favors established producers — volume leadership is not the same as influence leadership.

The interactive dashboard above is the map: a **GERD share streamgraph**, a **publication-rank bump chart**, 2022 dollar volumes, an **impact-versus-volume scatter**, and R&D intensity bars. Pair the global research ledger with our [OECD DAC aid drop](/blog/oecd-dac-oda-first-drop-2024) — another concentration story about who pays for public goods — and with [who owns AI compute](/blog/ai-compute-demand-research-2026), where capital concentration in a different stack (chips and data centers) is even sharper.

## What GERD actually measures

GERD is the Frascati-manual total of R&D performed inside an economy in a year — business, government, higher education, and private nonprofits — converted for cross-country comparison with PPP. NSF's Science & Engineering Indicators, drawing on OECD Main Science and Technology Indicators, is the framing used here. A few measurement rules matter before any chart:

1. **PPP dollars are not market-exchange dollars.** China's GERD looks closer to the US in PPP than it does at market rates; both comparisons are used in the literature, and they answer different questions.
2. **The "world" total is OECD-coverage, not every UN member.** NSF's 2022 global figure (~$3.1T) covers OECD members plus a set of non-member reporters including China and Taiwan. Missing economies bias the denominator slightly.
3. **US GERD in OECD tables is adjusted for international comparability** (capital treatment, depreciation, some foreign-funding adjustments) and can differ from domestic NCSES totals printed elsewhere in the same reports.
4. **Mid-path share years between disclosed anchors (2000, 2010, 2022) are estimated** for shape. Treat the streamgraph as a concentration narrative, not a basis-point time series.

WIPO's end-of-year R&D blog puts 2023 spending near **$3 trillion** in current dollars, with the US near **$784B** and China near **$723B**. Those are useful current-dollar cross-checks; they are **not** mixed into the PPP share charts here.

## The concentration table

| Meter | Value | Source framing |
| --- | ---: | --- |
| Global GERD (2022, PPP) | **~$3.1T** | NSF / OECD coverage |
| US GERD share (2022) | **30%** | NSF Discovery |
| China GERD share (2022) | **27%** | NSF Discovery |
| US + China | **57%** | Sum of shares |
| Top-8 individual performers | **82%** | NSF Discovery |
| EU-27 as a bloc | **18%** | NSF Discovery |
| US share (2000 → 2022) | **39% → 30%** | NSF Discovery |
| China share (2000 → 2022) | **~5% → 27%** | NSF / WIPO framing |
| China S&E pubs share (2022) | **27%** | NSF publications |
| US S&E pubs share (2022) | **14%** | NSF publications |
| Top-6 publication producers | **>50%** | NSF State of S&E 2024 |
| Publication volume lead flip | **~2016** | NSF |

Read the table as one sentence: **research funding is a duopoly-plus-tier story; publication volume is an Asia-shift story; citation impact is still a quality-weighted story.**

## The funding stream: from US plurality to US–China parity

In 2000 the United States performed roughly **two-fifths** of measured global R&D. China's share was a mid-single-digit footnote. By 2010 the US share had already fallen to about **31%** as China's climb and Korea's intensity pushed the Asian share up. By 2022 the US is still first at **30%**, but China is a near peer at **27%**. The EU-27 as a bloc is **18%** — larger than Japan (**~$201B**, roughly **6–7%**) but no longer a rival to either superpower on dollars alone.

Absolute volumes make the duopoly visceral. NSF/OECD 2022 GERD prints put the United States at about **$923 billion** PPP and China at about **$812 billion**. Japan (**$201B**), Germany (**$175B**), and South Korea (**$139B**) are the next tier — each less than a quarter of China's stack. The UK, France, and Taiwan round out the top eight. Toggle the dashboard's **US–China duopoly** view: the two leaders' combined share rises from the mid-40s in 2000 toward the high-50s by 2022, while the "rest of world" ribbon compresses.

Concentration here is **not** "everyone stopped researching." Global GERD grew. What concentrated is **share**: a larger fraction of a larger pie sits in two systems. That matters for standards-setting, talent magnets, dual-use technology races, and the bargaining power of research universities and corporate labs inside those systems.

For a parallel look at how **growth and trade** redistribute economic weight — the demand side that funds much business R&D — see our [macro growth, trade & prices research](/blog/macro-growth-trade-research-2026).

## Publication volume: China leads; the pack reshuffles

Peer-reviewed article counts are an early output meter of the research system. NSF's publications framing (Scopus-based fractional counts) shows China at **27%** of world S&E articles in 2022 and the United States at **14%**. India is third at about **6%**. Germany, the UK, and Japan each sit near **3%**. Six countries combined clear **half** of global output.

The **bump chart** is the cleanest visual of the flip. The United States led volume until roughly **2016**, after which China took first place and never looked back. Japan fell from a top-two producer in the early 2000s toward sixth by 2020 as its article counts stagnated while China's rose roughly **tenfold** from 2003–2022 and India's about **eightfold**. US output grew only about **a third** over the same window — respectable in absolute papers, catastrophic as a share.

Field mix matters. In 2022, health sciences dominated US, UK, German, and Japanese portfolios; engineering dominated China's; computer and information sciences dominated India's. Counting "papers" without field weights is like counting ships without distinguishing freighters from destroyers — useful for scale, incomplete for capability.

## Impact is not volume: the HCA caveat

Citation impact still separates the story. NSF's highly cited article (HCA) index sets the world baseline at **1.0**. Around 2020 the United Kingdom printed the highest large-producer HCA near **2.2**; the United States and Germany were near **1.7**. China's index rose from 0.4 in 2006 to **1.3** in 2022 as volume exploded, above the world level though still short of the United States. India also moved above the world level, reaching **1.1** in 2022.

The dashboard's **impact-versus-volume scatter** puts that tension on one plane: China far right on share, above baseline but below the US on HCA; the UK and US higher on HCA with smaller (UK) or mid (US) volume shares. **Caveat:** HCA is field- and database-sensitive; open-access shifts and language coverage change who looks "highly cited." Treat the scatter as a directional warning against equating article counts with scientific influence — not as a precise league table of national genius.

## Intensity: small systems punch above their weight

Dollar shares reward large economies. **GERD as a percent of GDP** rewards commitment. In 2022 Israel led at about **6.0%** of GDP and South Korea at **5.2%**. Taiwan printed near **4.0%**. The United States sat near **3.6%**, Japan **3.4%**, Germany **3.1%**, China **2.6%**, and the EU-27 about **2.1%**.

China's intensity is still below the US even while its PPP dollar total rivals the US. That is the arithmetic of a still-poorer-per-capita but enormous economy running a sustained industrial-science strategy. Korea and Israel show the other extreme: mid-sized economies that treat R&D intensity as a national survival parameter. Intensity leaders are often the same places that show up in advanced manufacturing, semiconductors, and defense-tech ecosystems — see also our [IRENA renewable capacity record](/blog/irena-renewable-capacity-record-2024) for how capital-intensive technology buildouts concentrate geographically once learning curves and industrial policy lock in.

## Who funds inside the big systems

Across the top performers, **business** is the largest performer and usually the largest funder of R&D. NSF notes that for five of the top eight, businesses perform more than three-fourths of R&D. Government funding shares in the high teens to low twenties of GERD appear in Korea, the UK, the US, and China. Higher education's performing share is double-digit mainly in China, Germany, and France among the largest systems with OECD detail.

Industry focus diverges. US business R&D leans hard into information and communication services and pharmaceuticals; Germany and Japan put large slices into motor vehicles; the UK and France put more into scientific R&D services; aerospace shares are notable in France and the US. Those sectoral fingerprints explain why "national R&D" debates so often collapse into chip fabs, auto platforms, or drug pipelines — the ledger is already specialized.

## Is it concentrating — and what that means

**Yes on funding share and publication volume; partially on impact; no on the idea that only two countries do science.** The rest of the world still performs hundreds of billions of dollars of research and millions of papers. What changed is the **center of gravity**: a late-20th-century US-and-allies plurality has become a **US–China bipolar funding core**, with Europe and Japan as large but relatively shrinking share holders, Korea and Taiwan as intensity specialists, and India as the fastest-rising publication volume story after China.

Policy implications follow without a sermon:

- **Talent and immigration policy** in the US and Europe is a research-capacity lever, not only a labor-market lever.
- **Research security and collaboration rules** now operate inside a bipolar funding map; decoupling cuts collaboration bandwidth where the papers and labs actually are.
- **Quality metrics** (citations, reproducibility, standards) matter more as volume floods; raw article counts are a poor scoreboard for national strategy.
- **Allied intensity** (Korea, Israel, Taiwan, parts of Europe) is a force multiplier for open scientific ecosystems even when absolute GERD is smaller.

## Caveats and what we are not claiming

We are **not** claiming Chinese science is "better" or US science is "done." We are claiming the **budget and bibliography** have concentrated. We are not equating GERD with innovation outcomes (startups, patents, productization). We are not treating PPP and market-exchange rankings as interchangeable. Mid-path streamgraph and bump years are **estimated** between disclosed anchors. Publication databases undercount some languages and overcount some conference-heavy fields. HCA indices move with database vintages.

The honest headline remains quantitative and narrow: **in 2022, two countries funded 57% of measured global R&D, eight countries funded 82%, and six countries wrote more than half the papers — with China leading volume since 2016 while citation impact still favors older scientific powers.**

## Sources and further reading

Primary framing: NSF NCSES / National Science Board Science & Engineering Indicators (Discovery R&D chapter; State of US S&E 2024 publications section; Publications Output reports). Cross-checks: OECD MSTI GERD tables; WIPO Global Innovation Index R&D blog for 2023 current-dollar levels. Method notes are in the dashboard source line and in the measurement section above.

**Correction, December 23, 2026:** earlier versions understated citation impact for China (shown as 1.0) and India (shown as 0.8, below the world level). NSF reports 1.3 and 1.1 for 2022.`,
    category: "Global Systems",
    themeId: "measurement-science",
    imageUrl: "/images/global-systems-measurement-science-research-2026-hero.png",
    imageAlt:
      "Dark navy cinematic streamgraph of global R&D funding concentration with bump-chart ranking paths",
    publishedAt: "2026-08-01",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "measurement-science-research-2026",
  },
  {
    id: "us-tax-expenditure-catalog-2026",
    slug: "us-tax-expenditure-catalog-2026",
    title:
      "Charted: US Tax Expenditures Run About 7.2% of GDP — Hidden Spending via Credits",
    excerpt:
      "JCT projects $2.3 trillion in federal tax expenditures for FY2026 — about 7.2% of GDP. Credits in the top-10 catalog alone (CTC, ACA, EITC) total $300B. The off-budget ledger is larger than Social Security.",
    content: `Congress argues endlessly about discretionary appropriations and the debt ceiling. A parallel ledger rarely gets a floor vote: **tax expenditures** — revenue the federal government deliberately does not collect because the tax code carves out exclusions, deductions, preferential rates, deferrals, and credits. The Joint Committee on Taxation (JCT) projects those provisions will cost about **$2.3 trillion in FY2026**, up from **$2.2 trillion in FY2025**, or **$11.7 trillion over 2025–2029**. Against FY2026 GDP of about **$31.8 trillion**, as implied by CBO's February 2026 baseline, that is about **7.2% of GDP**.

That share is the core answer to the question this post asks: **how large is hidden spending via the tax code — especially credits?** The interactive catalog above maps the JCT top-10 ranking, Treasury’s published FY2026 headline items, an Urban Institute–anchored path of tax expenditures as a percent of GDP, and a radar that puts the tax-code ledger next to Social Security, discretionary spending, and corporate tax receipts.

This is **fiscal plumbing**, not a partisan scorecard. Pair it with our [Social Security trust-fund depletion path](/blog/us-social-security-trust-fund-depletion-path-2026) — on-budget mandatory outlays with a depletion clock — and with [US industrial subsidies versus tariffs](/blog/us-industrial-subsidies-vs-tariffs-30-years), which tracks the industrial slice of Treasury tax expenditures against customs duties. Same balance sheet, different valves.

## What “tax expenditure” actually means

A tax expenditure is a deviation from a baseline income-tax system that reduces someone’s liability — or, for refundable credits, can produce a cash payment that shows up as an outlay. Treasury’s Office of Tax Analysis defines them as special exclusions, exemptions, deductions, credits, preferential rates, or deferrals. JCT publishes a parallel catalog for Congress. The two offices **do not package provisions identically**, which is why the dashboard lets you toggle JCT’s top-10 catalog against Treasury’s published FY2026 largest items.

Three measurement rules matter before any chart:

1. **Do not sum line items as a repeal score.** Provisions interact. Repealing two overlapping preferences does not recover the sum of their standalone estimates.
2. **Income-tax estimates often omit payroll-tax effects.** The employer-sponsored health exclusion looks smaller on an income-tax-only basis than when Social Security and Medicare payroll taxes are included.
3. **Agencies refuse a single official “grand total” in their PDFs** for interaction reasons — yet CRFB and others report JCT’s aggregate ($2.3T in FY2026) because budget debates need a scale anchor. We use that aggregate with the interaction caveat in the source note.

## The headline table: catalog vs GDP

| Meter | FY2026 print | Source |
| --- | ---: | --- |
| JCT tax expenditures (aggregate) | **$2.3T** | JCT via CRFB |
| Share of GDP (yardstick) | **~7.2%** | $2.3T / ~$31.8T |
| JCT FY2025 aggregate | $2.2T (~7.3% of GDP) | JCT via CRFB |
| Five-year total (2025–2029) | $11.7T | JCT via CRFB |
| Top-10 items combined | >$1.4T (~⅔ of total) | JCT via CRFB |
| CTC + ACA + EITC (credits in top-10) | **$300B** | JCT top-10 |
| Treasury ESI exclusion | $296B | Treasury OTA FAQ |
| Urban peak share of GDP (2017) | ~8.5% | Urban Institute |
| Urban trough (2024–25 framing) | ~6% | Urban Institute |
| Urban projection for 2029 (made before the 2025 tax law) | ~7.6% | Urban Institute |

Read the table as one sentence: **the off-budget tax ledger is a mid-single-digit share of the entire economy**, dominated by a handful of exclusions and preferential rates, with **credits now large enough to rival major spending programs** even before you leave the top-10 list.

## Tax expenditures % GDP: the path, not just the snapshot

Dollar totals rise with the economy and with legislative expansions. **Percent of GDP** strips out scale and shows whether the tax code is becoming a larger or smaller shadow budget.

Urban Institute’s update on tax-expenditure trends puts the sum of estimated costs near **8.5% of GDP in FY2017**, down toward about **6% in FY2024–2025** as Tax Cuts and Jobs Act (TCJA) design compressed several itemized-deduction and rate-related preferences, then **rebounding toward ~7.6% by 2029** under the then-current-law framing in which many individual TCJA provisions expire. The 2025 tax law extended those provisions, so treat that rebound as a superseded forecast. Our dashboard stitches those Urban anchors to **JCT’s disclosed dollar aggregates for 2025–26**, converted with round CBO/BEA GDP yardsticks. Values for years between those anchors are Theta Scribe interpolations, not published figures. They are labeled **estimated** and show shape only.

The 2025–26 JCT prints sit near **7.2–7.3% of GDP** even while Urban’s trough language still described the mid-2020s near 6%. That gap is mostly **methodology and packaging** (which provisions are in the sum, how interactions are handled, which GDP denominator), not a claim that one office “got the arithmetic wrong.” Always read share-of-GDP charts as **order-of-magnitude fiscal weight**, not as a CBO baseline line item.

## The catalog: ten provisions that dominate

JCT’s largest FY2026 items are not obscure energy riders. They are the architecture of the middle-class and capital-income tax base:

1. **Retirement / pension exclusions — $355B.** Employer contributions and earnings inside qualified plans are the single largest preference.
2. **Preferential rates on dividends and long-term capital gains — $252B.** A rate structure, not a credit — but economically a spending-like preference for capital income.
3. **Employer-sponsored health insurance exclusion — $240B (JCT) / $296B (Treasury).** Packaging differs; both offices put ESI at the top of the health stack.
4. **Child Tax Credit and other dependent credit — $128B.** The largest pure **credit** in the top-10.
5. **ACA health insurance subsidies — $105B.** Mostly delivered through the tax system; partly outlay-like when refundable.
6. **Charitable deduction — $78B.**
7. **Pass-through deduction (§199A) — $76B.**
8. **Stepped-up basis at death — $73B.** A deferral / basis rule with estate-planning bite.
9. **Earned Income Tax Credit — $67B.** Classic refundable wage subsidy administered by the IRS.
10. **SALT deduction — $60B.** Cap-sensitive and geographically skewed.

The top ten alone exceed **$1.4 trillion** — nearly **two-thirds** of JCT’s aggregate. Concentration is the point: reforming “tax expenditures” is not a thousand equal nibbles; it is a negotiation over pensions, health exclusions, capital gains, and family credits.

Treasury’s FAQ list for FY2026 largest items highlights **employer medical exclusions ($296B)**, **imputed rental income ($157B)**, **defined-contribution employer plans ($156B)**, and **narrow capital gains ($135B)**. Imputed rent appears in Treasury’s framing and not in JCT’s top-10 table above — another reminder that **catalog scope is a choice**, not a natural fact.

## Hidden spending via credits

Exclusions and preferential rates are large, but **credits are the clearest “spending through the IRS” channel** because many are refundable: filers with little or no income-tax liability still receive cash. In the JCT top-10 alone, **CTC ($128B) + ACA subsidies ($105B) + EITC ($67B) = $300B**. That is roughly one-third of annual defense outlays and larger than many Cabinet departments’ discretionary budgets.

Credits also change the **instrument mix** over time. COVID-era expansions temporarily lifted the credit share of the catalog; IRA clean-energy credits and ongoing ACA premium tax credits keep credits from collapsing back to a rounding error. The dashboard’s line panel shows an **estimated** rise in the credit slice of the summed catalog from the late 2010s into 2026, while exclusions remain the plurality. Treat the mix percentages as **editorial packaging of families**, not an official JCT pie chart — the official reports warn against naive addition.

Refundability matters for deficit arithmetic. A nonrefundable credit that only offsets positive liability is pure revenue loss. A refundable credit’s excess over liability is scored as an **outlay**. The political branding stays “tax cut”; the budget tables partly call it spending. That dual identity is why credits are the sharpest answer to “how large is hidden spending via credits?”

## If the catalog were on the budget radar

CRFB’s framing of the JCT aggregate is blunt: at **$2.3T**, tax expenditures in FY2026 are larger than **all discretionary spending**, larger than **Medicare and Medicaid combined** in rough terms, and larger than **Social Security**. They dwarf **corporate income-tax receipts**. The radar panel normalizes those yardsticks so the tax-code spoke sits at the outer edge.

That comparison is intentionally provocative and intentionally imperfect. Tax expenditures are not a single appropriated account; many preferences are popular across parties; and some “expenditures” (imputed rent, for example) are conceptual baseline debates as much as cash programs. Still, if the question is **scale**, the radar is the honest answer: **the shadow budget is first-tier fiscal size**.

For another country’s on-budget revenue composition — a useful contrast to US off-budget preferences — see our [China fiscal revenue breakdown](/blog/china-fiscal-revenue-all-budgets-2024).

## Why JCT and Treasury disagree on packaging

Switch the dashboard scope from JCT to Treasury and the ranking reshuffles. Employer health is larger under Treasury’s FY2026 FAQ print. Capital gains looks smaller when Treasury shows a **narrow** CG line while JCT combines **preferential rates on CG and dividends**. Retirement preferences are split across defined-contribution and related lines rather than a single “pensions” bucket.

None of that is a scandal. It is **two professional scorekeepers with different baseline traditions and table designs**. Analysts who cite only one office can cherry-pick. The catalog view is meant to make the packaging choice visible.

## Policy levers without the sermon

If Congress wanted a smaller tax-expenditure share of GDP, the levers are concentrated:

- **Narrow or cap the ESI exclusion** — the largest health preference, with payroll-tax spillovers outside these income-tax tables.
- **Raise capital-gains and dividend rates toward ordinary income** — or broaden the base with fewer preferential-rate cliffs.
- **Revisit §199A and SALT** — deduction design that is geographically and organizationally skewed.
- **Retarget refundable credits** — CTC, EITC, and ACA subsidies are the credit core; changing them is explicit distributional policy, not a technical cleanup.
- **Clean-energy and industrial credits** — smaller than the top-10 giants today in many prints, but the fastest-growing industrial-policy channel on the tax side (see our subsidies/tariffs industrial series).

Every lever has incidence stories — workers vs firms, homeowners vs renters, parents vs non-parents, pass-through owners vs wage earners. The catalog does not resolve those fights; it sizes them.

## Caveats

- **Do not sum tax-expenditure line items** as the revenue from simultaneous repeal — interactions and behavioral responses matter
- **JCT and Treasury package provisions differently** — rankings are not interchangeable
- **Share-of-GDP series mixes Urban disclosed anchors with JCT $/GDP conversions** — mid years are estimated
- **Payroll-tax effects on ESI are excluded** from the income-tax estimates shown here
- **Budget yardsticks (SS, discretionary, defense) are approximate** round numbers for scale, not CBO score sheets
- **Instrument-mix percentages are editorial** — useful for composition viz, not an official JCT table
- **Refundable credits blur revenue loss and outlays** — deficit impact is real either way

## Methodology

**JCT aggregates and top-10 FY2026 ranking** follow the Committee for a Responsible Federal Budget summary of JCT estimates (February 2026): $2.2T in FY2025, $2.3T in FY2026, $11.7T over 2025–2029, with the ten largest items as listed in the catalog data file. **Treasury largest items** are from the Office of Tax Analysis Tax Expenditures FAQ using FY2026 estimates (employer medical exclusion, imputed rent, DC plans, capital gains). **Percent-of-GDP path** uses Urban Institute disclosed anchors for 2017 (~8.5%), mid-2020s trough (~6%), and 2029 rebound (~7.6%), with 2025–26 shares computed as JCT aggregates divided by round GDP yardsticks (~$30.3T / ~$31.8T). Instrument-mix and radar panels are derived visualizations for exploration.

**Correction, December 23, 2026:** an earlier version put tax expenditures at 7.6% of GDP, using GDP figures that were too low. The corrected figure is about 7.2% for FY2026. The discretionary spending comparison was also raised from $1.7 trillion to $1.9 trillion.

**Unlike our Social Security trust-fund post, this piece measures off-budget revenue preferences and credit-delivered spending — not OASDI reserve depletion.**`,
    category: "Global Systems",
    themeId: "fiscal-plumbing",
    imageUrl: "/images/global-systems-us-tax-expenditure-catalog-2026-v2-hero.png",
    imageAlt:
      "Dark navy data visualization of US tax expenditures as hidden budget spending with 7.2% of GDP callout",
    publishedAt: "2026-08-01T08:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "us-tax-expenditure-catalog-2026",
    layout: "default",
  },
  {
    id: "migration-humanitarian-research-2026",
    slug: "migration-humanitarian-research-2026",
    title:
      "Charted: 117.8 Million People Were Displaced, and 2025 Aid Appeals Were About a Third Funded",
    excerpt:
      "Displacement eased in 2025 to 117.8 million people, but UN humanitarian appeals for that year have received only about 35% of what they asked for.",
    content: `**117.8 million** people were forcibly displaced at the end of 2025, according to UNHCR. That was 5.4 million fewer than a year earlier. The money to help them fell short by far more: the humanitarian appeals in the United Nations' 2025 overview have received about **35%** of what they asked for.

## Which appeals went short

| Appeal, 2025 | Required | Received | Share |
| --- | ---: | ---: | ---: |
| Syria region refugees | $4.70B | $0.59B | 13% |
| Sudan | $4.16B | $1.66B | 40% |
| Occupied Palestinian Territory | $4.07B | $2.74B | 67% |
| Syria | $3.19B | $1.37B | 43% |
| Ukraine | $2.63B | $1.66B | 63% |
| DR Congo | $2.54B | $0.68B | 27% |
| Yemen | $2.48B | $0.70B | 28% |
| Afghanistan | $2.42B | $1.01B | 42% |
| South Sudan | $1.69B | $0.79B | 46% |
| Chad | $1.45B | $0.45B | 31% |
| Somalia | $1.42B | $0.42B | 29% |
| Venezuela region | $1.40B | $0.14B | 10% |

These are the twelve largest plans. Across all of them in the overview, donors gave $16.1 billion of $45.5 billion. The totals are our sum of figures in OCHA's Financial Tracking Service on December 23, 2026, and can still change as late money is recorded. When OCHA reported on 31 October 2025, the figure stood at 23.4%.

For 2026, OCHA's latest overview puts funding at 45%. The appeal for 2027, launched on 7 December, asks for **$37 billion** to reach 148 million people.

## Where refugees are

Refugees and other people in need of international protection, by host country at the end of 2025.

| Host country | People |
| --- | ---: |
| Colombia | 2.81M |
| Germany | 2.66M |
| Türkiye | 2.39M |
| Uganda | 1.94M |
| Iran | 1.65M |
| Chad | 1.50M |
| Pakistan | 1.30M |
| Bangladesh | 1.18M |
| Peru | 1.10M |
| Ethiopia | 1.01M |

Most large host countries are not rich. At the end of 2024, 73% of refugees and others in need of protection lived in low- and middle-income countries, and 67% lived in a country next to their own.

## Counting people

Most displaced people never cross a border: they are displaced inside their own country. The displacement chart shows UNHCR's year-end figures by category since 2019. Those categories overlap in places and leave out Palestine refugees registered with UNRWA, so they do not add up to the headline total.

## Sources

[UNHCR Global Trends](https://www.unhcr.org/global-trends) and [population data](https://api.unhcr.org/population/v1/population/); [UN News on Global Trends 2025](https://news.un.org/en/story/2026/06/1167693); [OCHA Financial Tracking Service](https://fts.unocha.org/); [OCHA on the 2027 appeal](https://www.unocha.org/news/un-and-partners-launch-37-billion-aid-appeal-2027-imploring-world-choose-solidarity).

**Rewritten December 23, 2026:** an earlier version of this article used a mid-2025 estimate as the 2025 total and a funding share from October 2025. Several host country figures, regional funding shares and one interpolated year were wrong, and some donor figures could not be checked. Those have been updated or removed.`,
    category: "Politics",
    themeId: "migration-humanitarian",
    imageUrl: "/images/politics-migration-humanitarian-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of the share of 2025 humanitarian appeals funded, by crisis",
    publishedAt: "2026-07-31T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "migration-humanitarian-research-2026",
    layout: "default",
  },
  {
    id: "fiscal-industrial-policy-research-2026",
    slug: "fiscal-industrial-policy-research-2026",
    title: "Charted: Subsidy Jurisdictions Nearly Doubled as Industrial Policy Went Global",
    excerpt:
      "IMF–Global Trade Alert NIPO data: jurisdictions using trade-distorting subsidies rose from 36% in 2009 to 59% in 2023. Over 2,500 measures in 2023 alone — and the toolkit is tilting from grants toward coercive trade tools.",
    content: `Industrial policy never left. What changed is **who** uses it, **how often**, and **which instruments** do the work. The IMF’s collaboration with the Global Trade Alert — the New Industrial Policy Observatory (NIPO) and its Historical extension (H-NIPO) — turns that anecdote into a countable ledger: **34,248** distinct interventions from **2009 through 2023**, of which **85%** were trade-distorting. China, the European Union, and the United States alone account for roughly **53%** of the historical stock.

The interactive dashboard above is built for the question this theme asks: **how do subsidies, tariffs, and industrial policy reshape economies?** The short answer in the data is that subsidies remain the workhorse, tariff-style trade tools are rising inside advanced-economy toolkits, and since **2020** the motives have shifted toward **supply-chain resilience, national security, and geopolitics** — a shift Global Trade Alert’s late-2025 briefing describes as a turn toward more coercive, externally oriented industrial policy.

Unlike our [US industrial subsidies vs tariffs](/blog/us-industrial-subsidies-vs-tariffs-30-years) post — which tracks *dollar* outlays and customs revenue on the US federal ledger — this piece tracks *policy activity* worldwide: how many jurisdictions intervene, with which instruments, and under which stated motives. Dollar packages still matter; they appear in the fiscal-war-chest panel. Counts matter more for tit-for-tat dynamics.

## The extensive margin: more countries subsidize

| Indicator (NIPO / H-NIPO) | 2009 | 2023 | Peak |
| --- | ---: | ---: | ---: |
| Jurisdictions with any trade-distorting IP | 56% | 63% | 75% (2020) |
| Jurisdictions using distorting subsidies | 36% | 59% | ~COVID-era highs |
| Jurisdictions using localization rules | 6% | 12% | Rising trend |
| Import/export measures (share of jurisdictions) | ~26–32% | ~26–32% | ~70%+ in 2020 |

The headline is not that every capital suddenly discovered industrial policy. It is that **subsidy use nearly doubled at the extensive margin**: from a little over one-third of monitored jurisdictions in 2009 to nearly three-fifths in 2023. Localization policies doubled from **6% to 12%**. Trade barriers as a *jurisdiction share* look flat across endpoints — until you look at **2020**, when pandemic emergency measures pushed import/export tool use into the majority of both advanced and emerging economies.

Toggle the coverage metric in the dashboard. Subsidies tell a structural story. “Any distorting IP” tells a crisis-and-persistence story: the share reached up to **75%** in **2020**, then eased to **63%** in 2023 — still above the 2009 baseline. The post-pandemic world did not revert to the 2010s.

## Inside the toolkit: AE–EMDE convergence on subsidies

Instrument *shares within* industrial-policy measures tell a different story from jurisdiction coverage. Advanced economies entered the sample already subsidy-heavy: **84%** of AE industrial-policy measures in 2009 were subsidies, falling to **75%** by 2023 as **trade measures rose from 3% to 8%** and localization edged up. Emerging and developing economies moved the other way: subsidies rose from **56% to 71%** of their IP measures, while trade measures fell from **27% to 18%**.

That is convergence toward a **subsidy-led global norm**, not a return to 1970s-style tariff walls as the primary tool — even as tariffs re-enter Western politics. The GTA’s 2025 “Security First” briefing warns that early-2025 data show Western interventions tilting *back* toward coercive trade tools relative to domestic financial support. The H-NIPO 2009–2023 ledger captures the long climb of subsidies; the 2025 briefing captures the next turn of the screw.

For US readers who only watch CHIPS and IRA press releases, the AE trade-share rise from **3% to 8%** looks small. It is not small in political economy terms: it is the thin edge of export controls, local-content rules, and trade-defence actions sitting *inside* the same industrial-policy category as grants.

## The 2023 wave: 2,580 measures, 71% distorting

The original NIPO snapshot for calendar **2023** recorded **2,580** interventions: **98** plans and strategies (**3.8%**), **1,451** policies and regulations (**56%**), and **1,031** firm-specific awards (**40%**). Roughly **71%** were trade-distorting. China, the EU, and the US again dominated — about **48%** of that year’s measures.

Two implications follow. First, industrial policy is mostly **implementation**, not communiqués: firm awards and regulations outnumber strategy documents roughly **twenty-five to one**. Second, a subset of **882** import-restrictive measures with identifiable trade coverage touched at least **22%** of global trade. That is not a niche steel case; it is a measurable wedge through the trading system.

Pair this count-based view with our [China fiscal revenue breakdown](/blog/china-fiscal-revenue-all-budgets-2024) when you care about how another major industrial-policy actor actually books revenue on the fiscal ledger. NIPO counts selective interventions; budget breakdowns show the cash room that makes subsidy races feasible.

## Motives: from climate and competitiveness to security

Before 2020, competitiveness and climate dominated stated motives in the H-NIPO narrative. After 2020, **supply-chain resilience, national security, and geopolitics** move to the foreground. Inside the national-security / geopolitics motive class, the instrument mix itself mutated:

- **Export barriers** rose from **7% to 22%** of those measures.
- **Import barriers** fell from **28% to 11%**.
- **Localization / procurement** fell from **30% to 9%**.
- **FDI measures** fell from **24% to 11%**.
- **Other / unconventional** instruments jumped from **5% to 37%**.

Read that carefully. Security-motivated industrial policy did not simply “add tariffs.” It **reweighted toward export controls and unconventional tools** — technology denial, outbound investment screens, entity lists — while classic localisation and import-barrier shares *within that motive* declined. GTA’s 2025 briefing adds that more than half of recent US industrial-policy measures explicitly cite national security or geopolitics, with security-of-supply motives pushing Western interventions toward a security-centred regime that is harder to reverse once framed that way.

## Fiscal packages: the war chests behind the counts

Counts do not show fiscal scale. The dashboard’s package panel puts statutory and mobilisation headlines side by side:

- **US CHIPS Act** semiconductor appropriations: **$52.7B** (including **$39B** for manufacturing incentives).
- **CHIPS advanced manufacturing ITC**: often scored near **$24B**, with upside scenarios far higher.
- **European Chips Act**: roughly **€43B (~$47B)** mobilised public-and-private investment target — not a single EU cheque.
- **EU IPCEIs** for microelectronics, batteries, and hydrogen: on the order of **€37B+ (~$40B)** approved state aid.
- **IRA** clean-energy tax expenditures: original headline near **$370B**, with independent uptake estimates often much larger.
- **China’s Big Fund III**, **Japan**, and **Korea** semiconductor packages: tens of billions each on reported envelopes.

These figures are **not comparable outlays**. Appropriations, tax-credit scores, state-aid approvals, and equity-fund raises answer different budget questions. They *are* comparable as political commitments: every major manufacturing power is putting nine- and ten-figure claims on semiconductor and clean-tech geography. Our [commercial aircraft final-assembly](/blog/commercial-aircraft-final-assembly-2025) map shows what decades of subsidy competition look like in a mature dual-use industry; chips and batteries are earlier innings of the same game.

## Who is exposed — and what would change the story

**Exposed:** export-oriented manufacturers in jurisdictions that cannot match subsidy intensity or that sit downstream of new export controls; WTO dispute settlement, which was not designed for simultaneous security-framed industrial policies across dozens of capitals; climate coalitions that assumed green industrial policy would stay cooperative rather than become a subsidy race with local-content tripwires; EMDE governments that converge on subsidy tools without AE-scale fiscal space.

**Relative winners under current rules of the game:** firms that can collect overlapping grants, credits, and procurement preferences across CHIPS/IRA/IPCEI-style regimes; capitals that combine fiscal capacity with export-control leverage; sectors already inside strategic product lists (semiconductors, critical minerals, dual-use, low-carbon tech).

**What would change the story:** a sustained drop in new NIPO interventions back toward pre-2019 rates; a negotiated subsidy code that bites on security-framed measures; or a fiscal crunch that forces AE governments to choose between industrial credits and other mandatory spending. None of those appear in the 2023–2025 ledgers.

## Caveats and methodology

- **Counts ≠ dollars.** One firm-specific award and one multi-year strategy both count as interventions; fiscal impact differs by orders of magnitude.
- **Trade coverage is a lower bound.** The **22%** of global trade figure applies only to the **882** import measures with identifiable coverage — not the full distorting set.
- **Intermediate coverage years are interpolated** between disclosed endpoints and peak years; confidence flags in the data file mark disclosed vs estimated points.
- **Package USD figures mix metrics** (appropriations, mobilisation targets, state-aid totals, tax-credit scores) and FX conversions; treat them as order-of-magnitude war chests.
- **EU is often coded as a single actor** in NIPO summaries even though member-state aid drives much of the fiscal reality.
- **2025 instrument-mix claims** from GTA’s Security First briefing are directional early-year evidence, not a full-year census matching the 2023 NIPO table.
- **H-NIPO uses LLM-assisted motive tagging** for 2009–2022; misclassification risk is real even when aggregates are robust.

## The shareable takeaway

From **2009 to 2023**, the share of jurisdictions using trade-distorting **subsidies** rose from **36% to 59%**, while **34,248** industrial-policy interventions accumulated — **85%** of them distorting, and more than half from China, the EU, and the US. The **2023** wave alone logged **2,580** measures, and security-framed policy increasingly reaches for **export barriers** and unconventional tools. Subsidies still dominate the toolkit; tariffs and controls are how the same agenda becomes coercive.

Related reading: [US industrial subsidies vs tariffs (30 years)](/blog/us-industrial-subsidies-vs-tariffs-30-years) and [China fiscal revenue breakdown](/blog/china-fiscal-revenue-all-budgets-2024).

**Correction, December 23, 2026:** an earlier version said the share of jurisdictions with trade-distorting industrial policy returned to 75% in 2022. The cited paper does not report that, so the point has been removed.`,
    category: "Politics",
    themeId: "fiscal-industrial-policy",
    imageUrl: "/images/politics-fiscal-industrial-policy-research-2026-hero.png",
    imageAlt:
      "Dark navy data-visualization hero of global subsidy flows and tariff barriers reshaping industrial policy",
    publishedAt: "2026-07-31T19:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "fiscal-industrial-policy-research-2026",
    layout: "default",
  },
  {
    id: "ai-power-grid-research-2026",
    slug: "ai-power-grid-research-2026",
    title:
      "Charted: Data Centres Hit 415 TWh in 2024 — Can the Grid Keep Pace to 945 TWh?",
    excerpt:
      "IEA Energy and AI: global data-centre electricity doubles to ~945 TWh by 2030 in the Base Case. Renewables meet ~half the incremental load; ~20% of planned projects sit at grid-delay risk. The constraint is local queues and clusters, not global averages.",
    content: `The AI buildout is often framed as a race for chips. It is equally a race for **electrons that arrive on time**. The International Energy Agency’s *Energy and AI* assessment puts a hard global meter on the load: data centres consumed about **415 TWh** in **2024** — roughly **1.5%** of world electricity — and the Base Case roughly **doubles** that to about **945 TWh** by **2030** (just under **3%** of global demand). An IEA follow-up (*Key Questions on Energy and AI*) already sees **485 TWh** in **2025**, with AI-focused sites growing faster than the sector average.

That is the wrong number to panic over if you stop at the global share. Three percent of world electricity is still smaller than the stories about “AI eating the grid” imply. The right number is **where** those terawatt-hours land, **how fast** generation and wires can follow, and **which fuels** fill the gap while transmission queues crawl. This post is the global IEA frame for that question. For who is installing renewable gigawatts while local grids choke, pair this with [IRENA’s 2024 renewable capacity record](/blog/irena-renewable-capacity-record-2024).

## The headline ledger

| Metric | Value | Source framing |
| --- | --- | --- |
| Global DC electricity, 2024 | 415 TWh (~1.5% of world) | IEA Energy and AI |
| Global DC electricity, 2025 | 485 TWh (+17% y/y) | IEA Key Questions update |
| Base Case, 2030 | ~945 TWh (~3%) | IEA Base Case |
| Base Case, 2035 | ~1,200 TWh | IEA Base Case |
| Scenario fan, 2035 | ~700–1,700 TWh | Headwinds → Lift-Off |
| US / China / Europe share, 2024 | 45% / 25% / 15% | IEA regional split |
| US + China share of growth to 2030 | ~80% | IEA regional outlook |
| Renewables’ share of incremental supply | ~50% to 2030 | IEA supply chapter |
| Fossil share of incremental supply | >40% (gas + coal) | IEA supply chapter |
| Planned DC projects at delay risk | ~20% | IEA grid risk estimate |
| US capacity in five clusters | ~half | IEA concentration note |
| US active generation in queues (end-2025) | 1,312 GW | LBNL Queued Up 2026 |
| Median US IR → COD (2025 builds) | >5 years | LBNL Queued Up 2026 |

The non-obvious cut is not “data centres use electricity.” It is **pace mismatch**: a sector that can stand up a campus in two to three years colliding with interconnection and transmission clocks measured in half-decades — while the fuel mix that actually serves those sites still leans on coal and gas for a large slice of both the stock and the growth.

## Global demand doubles; local markets absorb the spike

From 2017 through the early 2020s, data-centre electricity grew about **12% per year** — more than four times the growth rate of total electricity demand. The Base Case keeps the sector running hot at roughly **15% per year** from 2024 to 2030. Inside that aggregate, **accelerated servers** (the AI stack) grow about **30% per year**, while conventional servers grow closer to **9%**. Accelerated servers account for nearly half of the *net increase* in global data-centre electricity; cooling and site infrastructure take roughly another fifth; conventional servers another fifth; other IT the remainder.

Regionally, the United States already held about **45%** of 2024 data-centre electricity, China **25%**, and Europe **15%**. Absolute growth to 2030 is similarly concentrated: the US adds about **240 TWh** (+130% from 2024), China about **175 TWh** (+170%), Europe more than **45 TWh** (+70%). Together the US and China deliver nearly **80%** of global growth. Japan’s absolute add is smaller (~**15 TWh**) but still an **80%** lift from a smaller base. Southeast Asia is flagged as a doubling market by 2030 around hubs such as Singapore and southern Malaysia.

Per-capita intensity makes the geography visceral. The IEA puts US data-centre electricity near **540 kWh per person** in 2024, rising above **1,200 kWh** by 2030 — on the order of **10%** of an American household’s annual electricity use, and an order of magnitude above other regions. Africa sits below **1 kWh** per capita today. Global averages flatten a story that is really a handful of metro clusters.

## Supply can grow — but fossils still cover the near-term surge

Generation dedicated to serving data centres rises from about **460 TWh** in 2024 to **over 1,000 TWh** by 2030 in the Base Case (and toward **1,300 TWh** by 2035). That is the supply twin of the demand doubling. The **physical** mix serving those loads today — not the contractual PPA mix operators advertise — still has **coal near 30%**, **renewables near 27%**, **natural gas near 26%**, and **nuclear near 15%**.

On the *incremental* path to 2030, renewables are the fastest-growing slice, expanding about **22% per year** in generation tied to data centres and meeting nearly **half** of additional demand. Natural gas and coal together still cover **over 40%** of the added megawatt-hours. After 2030, small modular reactors enter the narrative: hyperscalers have publicly backed plans north of **20 GW** of SMRs, but that is a 2030s baseload story, not a 2026 interconnection cure.

National colour matters. In the United States, gas is already the largest source for data-centre electricity (**over 40%**), with renewables about **24%** and nuclear and coal near **20%** and **15%**. Through 2030, gas adds over **130 TWh** of annual generation for US data centres; renewables add about **110 TWh**. In China, coal still dominates the stock (**near 70%**), and coal and renewables each add nearly **90 TWh** of annual generation for data centres by 2030. Europe is the cleaner incremental path: renewables plus nuclear are set to supply most of the additional electricity, with a combined share rising toward **85%** by 2030.

CO₂ from electricity generation for data centres peaks around **320 Mt** by 2030 in the Base Case before a shallow decline toward **300 Mt** by 2035. Even after the doubling, data centres remain a small slice of global power-system emissions — the stress is operational and local, not a climate pie-chart takeover.

## Grid queues and clusters are the binding constraint

A data centre can be useless without a firm interconnection. The IEA estimates that unless grid risks are addressed, around **20%** of planned data-centre projects could face delays. Building new transmission in advanced economies can take **four to eight years**. Wait times for transformers and cables have **doubled** in three years. Nearly **half** of US data-centre capacity sits in **five regional clusters**, and about **50%** of US data centres under development remain inside those pre-existing large clusters — exactly where local congestion risk compounds.

LBNL’s *Queued Up* 2026 edition (data through end-2025) shows the supply-side mirror: roughly **8,200** active projects seeking interconnection, representing about **1,312 GW** of generation and **749 GW** of storage. Median time from interconnection request to commercial operation exceeded **five years** for projects built in 2025. Only **13%** of capacity that entered queues from 2000–2020 had reached commercial operation by end-2025; most of the rest withdrew. That is the clock hyperscalers are racing against when they announce multi-gigawatt campuses on two-to-three-year construction schedules.

Flexibility is theoretically available — spare server capacity, backup generation, non-firm connections, siting away from saturated hubs — but an AI-focused campus is capital-intensive enough that voluntary curtailment is expensive. The IEA’s own warning is that these tools remain underexplored relative to the urgency of the queues.

## Scenario fan: 700 to 1,700 TWh by 2035

Uncertainty after 2030 is large enough that a single line chart is propaganda. The IEA’s sensitivity cases sketch the fan:

- **Base Case** — ~945 TWh in 2030, ~1,200 TWh in 2035.
- **Lift-Off** — stronger AI uptake and fewer bottlenecks; 2035 demand around **45%** above Base, exceeding **1,700 TWh** (~**4.4%** of global electricity). Fossil generation for data centres rises faster; long connection queues push more of the upside onto gas and coal.
- **High Efficiency** — same digital services with sharper hardware/software/infrastructure efficiency; more than **15%** energy savings versus Base by 2035 (~**970 TWh**).
- **Headwinds** — slower AI uptake and tighter bottlenecks; demand plateaus near **700 TWh**, keeping the sector under **2%** of global electricity by 2035.

The practical reading for grid planners is not to pick a favourite scenario. It is to notice that **even the Headwinds case** keeps absolute demand well above 2024, while **Lift-Off** turns interconnection reform and gas/coal build decisions into first-order energy-security questions in the US and China.

## Historical context and what would change the story

The last decade taught a false comfort: workloads rose while power flatlined thanks to efficiency. That era is over for AI-dense sites. Power density per rack, accelerated-server shipments, and geographic clustering flipped the relationship. The 2010s efficiency dividend still exists at the margin — it is the High Efficiency case — but it is no longer the base assumption.

Several developments would rewrite the interpretation. A sustained **collapse in AI model training and inference intensity** (algorithmic efficiency beating parameter scale) would drag outcomes toward Headwinds without any grid reform. A **wave of successful SMR and firm clean power** online before 2032 would change the post-2030 fuel mix faster than the Base Case. Aggressive **siting outside saturated clusters**, plus faster transformer manufacturing and interconnection process reform, would cut the 20% delay-risk estimate. Conversely, if speculative queue filings continue to swamp study processes, published gigawatt pipelines will keep overstating deliverable capacity. And if US or Chinese peak-load forecasts keep revising upward the way regional planners have already done, the “3% of global electricity” comfort statistic will coexist with local brownout politics.

## Caveats and methodology

- **Global share ≠ local stress.** A 3% world share can still dominate Northern Virginia, Dublin, or Frankfurt substations. Cluster concentration is the analytically relevant unit.
- **Physical mix ≠ contractual mix.** Supply shares here follow the IEA’s physical generation serving data centres (grid fuel mix plus onsite), not corporate PPA claims.
- **Scenario intermediates are estimated.** Disclosed anchors include 2024 (415 TWh), 2025 update (485 TWh), 2030 Base (~945 TWh), and 2035 case endpoints. Mid-path points in the dashboard are linear interpolations for visualization, not IEA year-by-year publications.
- **Regional residuals are estimated.** Japan and “rest of world” levels are reconciled to IEA growth deltas and 2024 share residuals; treat them as order-of-magnitude, not census counts.
- **Queue GW ≠ built GW.** LBNL active queue volumes include projects that will withdraw. Completion rates historically are low; use queues as a congestion signal, not a capacity forecast.
- **Generation vs consumption.** IEA reports both demand (~415 TWh in 2024) and generation serving data centres (~460 TWh); the gap reflects losses and accounting boundaries — do not force them to match digit-for-digit.

## The shareable takeaway

Data centres used **415 TWh** in 2024 and are on track, in the IEA Base Case, for about **945 TWh** by 2030 — a doubling that still leaves them near **3%** of global electricity. The binding constraint is not that global percentage. It is that **US and China drive ~80% of the growth**, **~half of US capacity sits in five clusters**, **renewables cover only about half of incremental supply** while gas and coal cover most of the rest, and **~20% of planned projects** sit at grid-delay risk while US interconnection medians stretch past **five years**. Electricity *can* be built for AI. The open question is whether wires, transformers, and interconnection processes will let it show up where the GPUs actually plug in.

Related reading: [record renewable capacity additions in 2024](/blog/irena-renewable-capacity-record-2024).

**Updated December 23, 2026:** the scenario chart used to draw in-between years that the IEA had not published. It now shows only published points.`,
    category: "Energy",
    themeId: "ai-power-grid",
    imageUrl: "/images/energy-ai-power-grid-research-2026-hero.png",
    imageAlt:
      "Dark navy cinematic visualization of AI data-center load racing ahead of transmission grid build-out",
    publishedAt: "2026-07-31T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ai-power-grid-research-2026",
    layout: "default",
  },
  {
    id: "ai-financing-research-2026",
    slug: "ai-financing-research-2026",
    title: "Charted: Big Tech's Spending Has Overtaken the Cash Its Businesses Bring In",
    excerpt:
      "Amazon, Microsoft, Alphabet, Meta and Oracle spent $560B on property and equipment in the first nine months of 2026, 103% of operating cash flow, and sold $288B of bonds by mid-December.",
    content: `In the first nine months of 2026, Amazon, Microsoft, Alphabet, Meta and Oracle spent **$560 billion** on property and equipment. Their operations brought in **$543 billion**. In 2023 the same spending took 41% of operating cash flow. It now takes **103%**.

## Cash flow against spending

| Period | Operating cash flow | Capital spending | Spending as share of cash flow |
| --- | ---: | ---: | ---: |
| 2023 | $378B | $154B | 41% |
| 2024 | $478B | $239B | 50% |
| 2025 | $603B | $412B | 68% |
| 2026 Q1-Q3 | $543B | $560B | 103% |

The figures come from each company's cash-flow statements. They cover all capital spending, including warehouses and other things unrelated to AI.

## Company by company

First three quarters of 2026:

| Company | Operating cash flow | Capital spending | Share |
| --- | ---: | ---: | ---: |
| Amazon | $114B | $176B | 154% |
| Microsoft | $160B | $106B | 66% |
| Alphabet | $127B | $132B | 104% |
| Meta | $97B | $83B | 86% |
| Oracle | $45B | $64B | 142% |

Microsoft still covered its spending with room to spare. Amazon and Oracle were furthest past the line. The [quarterly spending of the same five companies](/blog/ai-capex-spend-research-2026) shows how fast it has risen.

## The bond market fills part of the gap

The five sold **$288.5 billion** of SEC-registered bonds in 2026 up to 15 December, against $108.5 billion in all of 2025, according to Yield Theory's count. The total leaves out private deals, such as Amazon's $13 billion convertible notes, and bank loans.

| Company | Bonds, 2025 | Bonds, 2026 to 15 Dec |
| --- | ---: | ---: |
| Amazon | $15.0B | $94.6B |
| Alphabet | $37.7B | $83.8B |
| Meta | $30.0B | $50.1B |
| Oracle | $25.8B | $35.0B |
| Microsoft | $0.0B | $25.0B |

In July, Goldman Sachs had [forecast about $250 billion](https://finance.yahoo.com/markets/article/big-tech-will-fund-more-than-a-third-of-its-ai-investments-with-debt-in-2027-goldman-sachs-predicts-145136150.html) of investment-grade issuance from these companies for 2026, and about $400 billion for 2027. The measures differ, so they are not directly comparable with the count above.

## What it costs

Borrowing was getting dearer by mid-year. A [Reuters analysis published in late July](https://www.channelnewsasia.com/business/hyperscaler-debt-binge-pushes-yields-up-investor-demand-cools-6286196) found that 78 of 91 comparable bonds issued by these companies in 2026 were trading at wider spreads than at issue. In July, S&P cut Oracle's rating to BBB-, one step above junk.

Debt is not the only source. [FactSet reported](https://insight.factset.com/hyperscalers-tap-external-financing-as-ai-capex-outruns-cash-flow) that Alphabet priced an $84.75 billion share sale in June, of which $40 billion is a gradual market program mainly covering employee tax bills. It also found that new debt had risen from 9% of the five companies' capital spending in fiscal 2024 to 32% in the year to mid-2026, a balance-sheet shift from paying almost entirely out of cash flow.

## Sources

SEC EDGAR filings of [Amazon](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1018724), [Microsoft](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=789019), [Alphabet](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1652044), [Meta](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1326801) and [Oracle](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1341439); [Yield Theory on hyperscaler bond issuance](https://www.yieldtheory.app/research/hyperscaler-bond-issuance); Goldman Sachs as reported by Yahoo Finance; Reuters as reported by CNA; FactSet.

**Rewritten December 23, 2026:** an earlier version of this article gave a funding mix that no source had published, understated 2024 and 2025 cash flow, misstated the currency of one bond sale and treated a 2026 forecast as current after it had been passed. It has been rebuilt from filings and dated sources.`,
    category: "Capital Markets",
    themeId: "ai-financing",
    imageUrl: "/images/capital-markets-ai-financing-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of capital spending as a share of operating cash flow, 2023 to 2026",
    publishedAt: "2026-07-31T14:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ai-financing-research-2026",
    layout: "default",
  },
  {
    id: "ai-compute-demand-research-2026",
    slug: "ai-compute-demand-research-2026",
    title: "Charted: Five Companies Hold About 69% of Tracked AI Computing Power",
    excerpt:
      "Google, Microsoft, Amazon, Meta and Oracle owned about 69% of tracked AI chip capacity at the end of 2025, on Epoch AI's estimates. Google alone held 24%.",
    content: `Five American companies, Google, Microsoft, Amazon, Meta and Oracle, held about **69%** of the world's tracked AI computing power, often just called compute, at the end of 2025. The estimate comes from Epoch AI, which reconstructs who owns which chips from company disclosures, financial filings and other evidence.

The total was about **20.9 million H100-equivalents**, 3.1 times the figure a year earlier. An H100-equivalent expresses different chips as a number of Nvidia H100s with the same computing power.

## Who owns it

| Owner | H100-equivalents | Share |
| --- | ---: | ---: |
| Google | 5.05M | 24.1% |
| Microsoft | 3.42M | 16.3% |
| Everyone else | 3.36M | 16.1% |
| Amazon | 2.45M | 11.7% |
| Meta | 2.30M | 11.0% |
| China | 1.16M | 5.5% |
| Oracle | 1.14M | 5.5% |
| CoreWeave | 0.83M | 4.0% |
| China (smuggled) | 0.66M | 3.2% |
| xAI | 0.55M | 2.6% |

Google leads with 24.1%, helped by the chips it designs for itself. Microsoft follows at 16.3%.

## How the shares moved

| End of quarter | Total | Google | Microsoft | Amazon | Meta | Oracle |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2024 Q1 | 2.4M | 20.6% | 18.7% | 8.3% | 10.4% | 3.8% |
| 2024 Q2 | 3.5M | 20.3% | 18.5% | 8.9% | 10.9% | 4.2% |
| 2024 Q3 | 4.9M | 19.7% | 17.7% | 9.4% | 10.8% | 4.2% |
| 2024 Q4 | 6.8M | 20.4% | 18.2% | 11.3% | 11.4% | 4.6% |
| 2025 Q1 | 9.4M | 21.4% | 18.0% | 11.9% | 11.7% | 5.1% |
| 2025 Q2 | 12.4M | 22.9% | 17.6% | 12.3% | 11.5% | 5.4% |
| 2025 Q3 | 16.4M | 23.4% | 16.8% | 11.9% | 11.1% | 5.4% |
| 2025 Q4 | 20.9M | 24.1% | 16.3% | 11.7% | 11.0% | 5.5% |

## Who made the chips

By computing power at the end of 2025: Nvidia 67.4%, Google 18.2%, AMD 5.9%, Amazon 4.9%, Huawei 3.4%, Cambricon 0.2%.

## How much to trust these figures

- **They are estimates.** Epoch publishes a range around each value; the figures here are the medians.
- **Ownership is not use or location.** A company can rent its chips to others, so a cloud owner's share is not the share of computing it consumes. The data records who owns chips, not where they sit. "China" groups Chinese owners, and Epoch lists smuggled chips separately.
- **Coverage is incomplete.** Chips Epoch does not track are not in the total.
- **The data gets revised.** Earlier Epoch summaries put the five companies' share nearer 71%; the current file gives 68.6%.
- **2026 is left out** because the file does not yet cover every chip maker for this year.

## Source

[Epoch AI, Data on AI chip owners](https://epoch.ai/data/ai-chip-owners), used under the Creative Commons Attribution license. Shares are our calculation from the published file.

**Rewritten December 23, 2026:** an earlier version of this article estimated company shares that Epoch publishes, and overstated some. It also presented a figure for all data center electricity as the US share of AI capacity, and included regional figures with no source. Those have been removed.`,
    category: "Technology",
    themeId: "ai-compute-demand",
    imageUrl: "/images/technology-ai-compute-demand-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of estimated AI computing power by owner at the end of 2025",
    publishedAt: "2026-07-31T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ai-compute-demand-research-2026",
    layout: "default",
  },
  {
    id: "industrial-robotics-research-2026",
    slug: "industrial-robotics-research-2026",
    title:
      "Charted: A Record 603,000 Industrial Robots Were Installed in 2025, 59% of Them in China",
    excerpt:
      "Global robot installations rose 11% in 2025 as Asia and the Americas grew and Europe fell 14%. South Korea still has by far the most robots per factory worker.",
    content: `Factories installed **603,307 industrial robots** in 2025, according to the International Federation of Robotics (IFR). That is 11% more than in 2024 and 9% above the previous record, set in 2022. China alone took **354,226**, or 59% of the total.

## Where the robots went

| Year | Asia | Europe | Americas |
| --- | ---: | ---: | ---: |
| 2015 | 160k | 50k | 38k |
| 2016 | 199k | 56k | 41k |
| 2017 | 280k | 67k | 46k |
| 2018 | 284k | 76k | 55k |
| 2019 | 254k | 74k | 47k |
| 2020 | 273k | 66k | 39k |
| 2021 | 384k | 82k | 52k |
| 2022 | 404k | 85k | 56k |
| 2023 | 381k | 92k | 55k |
| 2024 | 401k | 85k | 50k |
| 2025 | 457k | 73k | 57k |

Asia received 76% of new robots in 2025. Europe went the other way, falling 14% to 73,054, which the IFR links partly to weak demand from carmakers. The Americas rose 14% to a record 57,044, of which the United States took 38,428.

Chinese suppliers held around 30% of their home market from 2019 to 2021. Their share then climbed quickly, and they have supplied more than half of China's installations since 2024.

## Who buys them

Electrical and electronics makers bought **142,235** robots in 2025, just ahead of carmakers at **138,429**. Metal and machinery firms were third at **108,571**, after growing 22% in a year.

## Robots per worker

Robot density counts the robots in use for every 10,000 people employed in manufacturing. It measures something different from annual sales: China buys the most robots but is far down this ranking.

| Country, 2025 | Robots per 10,000 workers |
| --- | ---: |
| South Korea | 1,066 |
| Singapore | 873 |
| Germany | 469 |
| Japan | 452 |
| United States | 323 |
| Canada | 242 |
| China | 193 |
| World average | 152 |
| Mexico | 64 |

China ranks 19th. The IFR's China figure now uses employment data from that country's National Economic Census, so it should not be compared with the much higher figure published a year earlier.

## What comes next

There were about **5.08 million** industrial robots in operation in 2025. The IFR forecasts 655,000 installations in 2026 and 806,000 in 2029. These are forecasts, not orders. The IFR also says most humanoid robots are still prototypes or pilots.

## Sources

[World Robotics 2026 executive summary](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf); [IFR robot density release](https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany).

**Rewritten December 23, 2026:** an earlier version of this article treated 2025 as a forecast of 575,000 after the actual figure had been published. It also had wrong industry shares for 2022, gave Mexico another economy's installation figure and reversed the forecast direction for Europe. It has been rebuilt from the IFR's 2026 publications.`,
    category: "Industry",
    themeId: "industrial-robotics",
    imageUrl: "/images/industry-industrial-robotics-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of industrial robot installations in Asia by year",
    publishedAt: "2026-07-31T21:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "industrial-robotics-research-2026",
    layout: "default",
  },
  {
    id: "ai-supply-chain-research-2026",
    slug: "ai-supply-chain-research-2026",
    title:
      "Charted: Chipmaking Equipment Sales Are Forecast to Hit $182 Billion in 2026",
    excerpt:
      "The industry group SEMI expects equipment sales to rise 35% this year and reach $279 billion in 2028, with memory and chip testing growing fastest.",
    themeId: "ai-supply-chain",
    content: `Sales of chipmaking equipment are forecast to reach **$182 billion** in 2026, up 35.1% from 2025, according to the industry group SEMI. Its December forecast has sales rising to $240 billion in 2027 and $279 billion in 2028.

## The forecast

| Year | Wafer fab equipment | Test | Assembly and packaging |
| --- | ---: | ---: | ---: |
| 2025 | $116.9B | $11.7B | $6.1B |
| 2026 forecast | $156.7B | $17.7B | $7.7B |
| 2027 forecast | $206.8B | $23.5B | $9.6B |
| 2028 forecast | $239.6B | $27.9B | $11.2B |

Wafer fab equipment, the machines that build circuits on silicon, is most of the money. The back end, where chips are tested and packaged, is smaller, and testing in particular is growing fast: SEMI expects a 50.8% rise in 2026.

Memory is the fastest-growing part. SEMI forecasts DRAM equipment sales up 65% to $46.1 billion in 2026, supported by high-bandwidth memory for AI chips. These are forecasts, and SEMI has revised them sharply: in July it expected $165.9 billion for 2026.

## Where the machines went

Billings for 2025, the latest full year, were $135.1 billion.

| Region | 2024 | 2025 |
| --- | ---: | ---: |
| China | $49.5B | $49.3B |
| Taiwan | $16.6B | $31.5B |
| Korea | $20.5B | $25.8B |
| North America | $13.7B | $10.9B |
| Japan | $7.8B | $9.5B |
| Rest of world | $4.2B | $5.2B |
| Europe | $4.9B | $2.9B |

China, Taiwan and Korea took 79% of the 2025 total, up from 74% in 2024. Taiwan's spending rose 90%. Europe's fell 41% and North America's 20%.

## Packaging is still tight

Advanced packaging joins AI processors to their memory. In June, [TrendForce reported](https://www.trendforce.com/news/2026/06/15/news-tsmc-cowos-supply-demand-gap-reportedly-seen-narrowing-from-20-to-10-by-end-2026-as-capacity-expands/) an estimate from institutional investors that demand for TSMC's version, known as CoWoS, exceeded supply by about 20%, with the gap expected to narrow to about 10% by the end of 2026. TSMC has not published those figures.

## Sources

[SEMI year-end forecast, December 2026](https://aapnews.aap.com.au/aapreleases/cision20261208AE14413); [SEMI 2025 billings release](https://aap.com.au/aapreleases/cision20260407ae27726/); [SEMI mid-year forecast, July 2026](https://www.semiconductor-digest.com/global-semiconductor-equipment-sales-forecast-to-reach-a-record-229-billion-in-2028-semi-reports/). The first two are syndicated copies of SEMI's releases.

**Rewritten December 23, 2026:** an earlier version of this article used a forecast that SEMI had replaced, charted test and packaging series and 2026 regional values that no source had published, and scored supply bottlenecks without a method. Its chart also did not appear on the page. All of this has been corrected or removed.`,
    category: "Industry",
    imageUrl: "/images/industry-ai-supply-chain-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of chipmaking equipment sales, 2025 to 2028",
    publishedAt: "2026-07-31T18:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ai-supply-chain-research-2026",
  },
  {
    id: "us-billion-dollar-weather-disasters-ms94skof",
    slug: "us-billion-dollar-weather-disasters-ms94skof",
    title:
      "Charted: US Billion-Dollar Disasters Average $149B a Year — and Decade Increments Keep Widening",
    excerpt:
      "NOAA’s CPI-adjusted ledger shows 2020–24 averaging $149.3B per year in billion-dollar weather disasters — 6.8× the 1980s — while each decade’s added cost/year is larger than the last.",
    content: `## Start with the inflation-adjusted annual total

The right headline for US extreme-weather economics is not last year’s viral storm. It is the **CPI-adjusted annual total** on NOAA NCEI’s Billion-Dollar Weather and Climate Disasters ledger.

In **2020–2024**, events that individually clear **$1 billion** (2024 dollars) averaged **$149.3 billion per year**. In the **1980s** the same yardstick averaged **$22.0 billion**. That is a **6.8×** rise in the inflation-adjusted annual bill — before any argument about attribution, insurance, or federal outlays.

Frequency moved with cost: **23.0** billion-dollar events per year in 2020–24 versus **3.3** in the 1980s (**~7×**). Across **1980–2024**, NOAA counts **403** such disasters and roughly **$2.915 trillion** in cumulative CPI-adjusted damage.

**Unlike our [global electricity generation mix](/blog/global-electricity-generation-mix-2024) post, this is not a fuel-share snapshot — it is the rising damage ledger coasts, floodplains, and grids keep paying.**

## Acceleration is about first differences

A high level is not the same as accelerating. The sharper test is whether **decade-to-decade increments** in annual cost keep getting larger.

| Step | Change in cost / year (2024$) |
|------|-------------------------------|
| 1980s → 1990s | **+$11.5B** |
| 1990s → 2000s | **+$28.7B** |
| 2000s → 2010s | **+$37.3B** |
| 2010s → 2020–24 | **+$49.8B** |

Every step’s increment exceeds the prior one. That is the acceleration signal in the official series: not only “costs are elevated,” but “the climb itself is steepening.” The **2010s** already averaged **$99.5B/year**; the partial **2020–24** window runs **$149.3B/year**. The **2022–24** three-year average is hotter still at **$153.9B/year**.

The dashboard’s waterfall panel encodes those first differences as amber rises stacked on an invisible pedestal — a visual that levels charts alone cannot give you.

## CPI dollars and GDP shares tell different stories

CPI adjustment strips general inflation. It does **not** strip the fact that the US capital stock and economy are far larger than in 1980. Dividing decade average disaster cost by a BEA nominal-GDP midpoint is a second, rougher normalization:

| Period | Cost / year (2024$) | ≈ GDP midpoint | Cost share of GDP |
|--------|---------------------|----------------|-------------------|
| 1980s | $22.0B | ~$4.3T | **0.51%** |
| 1990s | $33.5B | ~$7.6T | **0.44%** |
| 2000s | $62.2B | ~$13.1T | **0.48%** |
| 2010s | $99.5B | ~$18.2T | **0.55%** |
| 2020–24 | $149.3B | ~$25.7T | **0.58%** |

On CPI dollars the 2020–24 average indexes to about **679** if the 1980s equal **100**. On GDP share the rise is real but slower — from roughly half a percent of GDP to a bit under **0.6%**. Spike years still puncture the average: **2017** alone approached **~2% of that year’s GDP** when Harvey, Irma, and Maria stacked.

Toggle the dashboard’s **Normalize** control between CPI dollars, index (1980s=100), and % of GDP. The dual-line panel is built for that comparison: same decades, two meters.

Climate.gov’s per-capita framing is harsher than GDP share. Five-year-average disaster cost per US resident rose from about **$150** in the early 2000s to above **$400** by the late 2010s and has stayed elevated. Population growth alone does not absorb the CPI climb.

## 2024: busy on counts, concentrated on dollars

**2024** logged **27** billion-dollar disasters and **$182.7 billion** in CPI-adjusted damage — second only to **2023’s record 28 events**, and fourth on the cost ranking behind **2017** ($395.9B), **2005** ($268.5B), and **2022** ($183.6B). Fatalities tied to these events reached **568**.

Severe storms dominate the **count** (17 of 27 in the Climate.gov grouping). Hurricanes dominate the **bill**: Helene (~$78.7B) and Milton ($34.3B) alone topped **$100B** across the Southeast in roughly two weeks. Beryl added another **$7.2B**; a May tornado outbreak added **$6.6B**.

That split is the adaptation-economics problem in miniature. A year can look “busy” because localized convective storms keep clearing the $1B threshold, while the fiscal and insurance shock concentrates in a handful of tropical cyclones.

The US has now posted **14 consecutive years** (2011–2024) with **10 or more** billion-dollar events. Over **2015–2024**, Climate.gov counts **190** separate billion-dollar disasters and about **$1.4 trillion** in damage.

## Hazard mix: frequency engine vs severity engine

Over **1980–2024**, **severe storms** lead event counts (**203**) but average only about **$2.5B** each. **Tropical cyclones** are rarer (**67**) yet average about **$23B** and account for roughly **$1.54 trillion** — more than half of cumulative cost. Drought (~$368B), inland flooding (~$203B), wildfire (~$148B), and winter storms (~$104B) fill out the ledger.

So “is disaster risk rising?” depends on which series you watch:

- **Frequency:** severe storms are the volume engine that pushes more years over the artificial $1B line.
- **Severity of the bill:** hurricanes still write the largest checks.
- **Human cost:** tropical cyclones also lead cumulative deaths in the NOAA table, with drought/heat close behind.

For insurers and federal disaster budgets, the portfolio is many mid-size convective losses plus fat-tailed hurricane years — not a single smooth trend.

## Where the exposure sits

Climate.gov’s state narrative concentrates cumulative cost in the Gulf and Atlantic hurricane corridor: **Florida** leads at roughly **$450B** since 1980; **Texas** is close behind (~$436B) with the highest event count; **Louisiana** is third (~$314B). Inland floodplains and the Western wildland–urban interface fill the rest of the map.

NOAA is explicit that rising losses mix **exposure** (more assets in harm’s way), **vulnerability** (how we build and insure), and **climate-driven extremes**. This post does **not** attribute shares among those drivers; attribution science and building-code studies sit outside the NCEI ledger.

Readers tracking fiscal pressure from another angle may want our [US industrial subsidies vs tariffs](/blog/us-industrial-subsidies-vs-tariffs-30-years) piece — adaptation and disaster outlays compete in the same long-run budget with industrial policy, interest, and tax expenditures. For a power-system contrast rather than a damage ledger, see [IRENA renewable capacity](/blog/irena-renewable-capacity-record-2024).

## What would change the story

The interactive dashboard is built to stress-test the acceleration claim: waterfall first differences, dual-line CPI vs GDP normalization, and an annual band against the **$64.8B** 45-year average and the **$149.3B** five-year average.

What would reverse the working conclusion:

- A sustained multi-year stretch back toward the long-run **9.0 events / $64.8B** averages without a compensating mega-hurricane year.
- Material downward revisions to 2020–24 costs as claims settle the other way (historically revisions more often rise).
- A GDP boom that outruns CPI-adjusted losses enough to push cost/GDP share back toward 1990s levels even if dollar losses stay high.

None of those appears in the January 2025 Climate.gov / NCEI update. The working answer to the core question — **is normalized disaster cost accelerating?** — is **yes on CPI-adjusted annual totals and decade increments**, while GDP-normalized shares are elevated and slowly rising rather than exploding.

## Caveats and methodology

- **Threshold artifact:** Events just under $1B (2024$) are excluded; 57 older events crossed the line only after CPI adjustment.
- **Partial decade:** 2020–24 is five years, not ten — comparisons use per-year averages.
- **Cost revisions:** 2024 totals (analysis through early January 2025) can still rise as claims data settle.
- **GDP shares are estimated:** NOAA costs are disclosed; dividing by BEA nominal GDP midpoints is our normalization, not an NCEI field.
- **No driver split:** The series does not isolate climate change vs exposure vs vulnerability.
- **Direct damages only:** Broader macroeconomic and health costs are out of scope.
- **State figures are approximate:** Climate.gov narrative roundings (~$450B / ~$436B / ~$314B), not a full NCEI state download.

**Primary sources:** [NOAA NCEI Billion-Dollar Disasters](https://www.ncei.noaa.gov/access/billions/) and [Climate.gov’s 2024 wrap-up](https://www.climate.gov/news-features/blogs/beyond-data/2024-active-year-us-billion-dollar-weather-and-climate-disasters); GDP context from [BEA](https://www.bea.gov/data/gdp/gross-domestic-product).`,
    category: "Energy",
    themeId: "adaptation-economics",
    imageUrl: "/images/energy-us-billion-dollar-weather-disasters-ms94skof-hero.png",
    imageAlt:
      "Dark navy data visualization of rising US billion-dollar weather disaster costs with $149B/yr callout and storm motifs",
    publishedAt: "2026-07-31T16:10:00.000Z",
    featured: true,
    visualization: "billion-dollar-disasters",
    layout: "fullscreen",
  },
  {
    id: "macro-growth-trade-research-2026",
    slug: "macro-growth-trade-research-2026",
    title: "Charted: Trade Outgrew GDP in 2025 — Then Both Slow Into a War Shadow",
    excerpt:
      "WTO: merchandise trade volume +4.6% in 2025, Asia contributing 71% of the lift. IMF: world GDP 3.4% → 3.1% in 2026 while CPI ticks up to 4.4%. The soft-landing triangle of growth, trade, and prices is tilting.",
    content: `Most macro narratives pick one meter — growth, inflation, or trade — and declare a cycle. The 2025–26 data refuse that shortcut. **World merchandise trade volume rose 4.6% in 2025** per the WTO’s March 2026 Global Trade Outlook, while **PPP-weighted world GDP grew about 3.4%** in the IMF’s April 2026 World Economic Outlook. Trade outran output. Asia alone contributed **3.2 percentage points** of that 4.6% merchandise lift — **71%** of the entire increase — even as US tariffs, front-loading, and supply-chain rewiring scrambled bilateral maps.

Into **2026**, both institutions slow the tape. WTO merchandise volume cools to **1.9%** (baseline). IMF goods-and-services trade volume falls from **5.1%** to **2.8%**. World GDP (PPP) eases to **3.1%**. And global headline CPI, after falling more than two points over two years, is projected to **rise to 4.4%** — an upward revision tied to the Middle East conflict’s commodity channel. Growth, trade, and prices are no longer co-moving on the soft-landing script that markets priced through early 2025.

This post maps that triangle with IMF and WTO source tables — not with a single-country GDP race (see our [China–US–India GDP comparison](/blog/china-us-india-gdp-30-years)) and not with the special case of economies that grew while CPI went negative (see [deflationary-growth economies in 2025](/blog/deflationary-growth-economies-2025)). The question here is global: **how are economies growing, trading, and experiencing price dynamics at the same time?**

## The 2025 surprise: trade beat GDP

| Meter (2025) | Print | Source |
| --- | ---: | --- |
| World GDP (PPP) | +3.4% | IMF WEO Apr 2026 |
| World GDP (market FX) | +2.9% | IMF / WTO |
| Merchandise trade volume | +4.6% | WTO GTOS Mar 2026 |
| Goods + services trade volume | +5.1% | IMF WEO |
| Commercial services volume | +5.3% | WTO |
| World headline CPI | +4.1% | IMF WEO |
| Merchandise trade value | $26.26T (+7%) | WTO |
| Services trade value | $9.56T (+8%) | WTO |

Volume and value diverge for a reason. China’s **export volume** rose about **9.2%** while export *prices* fell — so China contributed roughly **1.3 percentage points** to global export growth (~30% of the total) even as the US-bound China export *value* dropped about **20%**. That is the opposite of a simple “tariffs killed trade” story. Tariffs and uncertainty reshaped *routes* and *timing*; AI-related goods and redirected Chinese shipments to ASEAN, Africa, Europe, and Latin America kept *volumes* expanding.

North America’s import spike was concentrated in **2025 Q1** — gold, pharmaceuticals, and front-loading ahead of anticipated reciprocal tariffs — then cooled after mid-year without collapsing, partly because AI-enabling imports kept arriving. Europe contributed positively to world trade growth after two years of contraction. The dashboard’s regional panel ranks those contributions: Asia’s **3.2 pp** bar dominates; Europe, North America, and the rest of the world fill the residual.

## The 2026 reference path: slower trade, firmer prices

The IMF no longer labels its central case a traditional “baseline.” April 2026 publishes a **reference forecast** that assumes the Middle East conflict has limited duration and intensity, fading by mid-2026 in line with commodity futures as of March 10. Under that path:

- **World GDP (PPP):** 3.1% in 2026, 3.2% in 2027 — down from ~3.4% in 2024–25 and below the 2000–19 average of 3.7%.
- **World trade volume (goods + services):** 2.8% in 2026, then 3.8% in 2027.
- **World CPI:** 4.4% in 2026, 3.7% in 2027 — **upward** revisions versus January.
- **Oil assumption:** about **$82** per barrel in 2026 (from $68 in 2025), then ~$76 in 2027.

WTO’s merchandise path is sharper on the goods side: **1.9%** in 2026 and **2.6%** in 2027. An oil-price shock scenario shaves that to **1.4%**; an AI-goods upside scenario lifts it toward **2.4%**. Services volume stays firmer (**4.8%** / **5.1%**) — the mode split panel in the dashboard shows services continuing to outpace merchandise even as both cool from 2025.

The non-obvious reading: **2026 is not a trade collapse**. It is a normalization from a tariff-front-loaded, AI-goods-boosted 2025, *plus* a conflict-driven inflation uptick that interrupts the disinflation narrative. Combined goods-and-services volume (~2.7% on WTO arithmetic) and market-rate GDP (~2.8%) nearly converge — trade stops outgrowing output.

## Country trajectories: who still grows, who still overheats

IMF Table 1.1’s major-economy GDP path is uneven:

- **United States:** 2.1% (2025) → **2.3%** (2026) → 2.1% (2027). Fiscal support and lagging rate cuts offset tariff drag; US CPI assumptions stay **above target** at **3.2%** in 2026 before **2.1%** in 2027.
- **Euro area:** 1.4% → **1.1%** → 1.2%, with assumed CPI **2.6%** / **2.2%**.
- **China:** 5.0% → **4.4%** → 4.0%. Exports still carry activity while domestic demand — especially housing — lags.
- **India:** **7.6%** → 6.5% → 6.5% (fiscal-year basis).
- **Japan:** 1.2% → **0.7%** → 0.6%, with CPI assumed near **2.2–2.3%**.
- **Saudi Arabia:** 4.5% → **3.1%** (−1.4 pp vs January Update) → 4.5% — the conflict channel bites energy exporters’ growth prints even when prices rise.
- **Middle East and North Africa** aggregate growth drops to **1.1%** in 2026 from 3.2% in 2025 — the sharpest regional soft patch in the reference table.

The growth×CPI scatter makes the geometry visible. Toggle 2025 vs 2026f: China stays in the low-inflation / mid-growth quadrant; India anchors the high-growth edge; the US remains the large advanced economy still fighting above-target prices. That scatter is the opposite of 2022’s synchronized overheating — and different from the [18 deflationary-growth cases](/blog/deflationary-growth-economies-2025) where CPI printed negative while GDP expanded.

## Asia’s 71% of the trade lift — and China’s diversion math

WTO staff estimate Asian economies contributed **71%** of 2025 merchandise trade volume growth. China’s volume surge and AI-related value chains were central. Destination math matters as much as the headline:

- China merchandise **exports** rose **5.5%** in *value* to **$3.77T**, but **9.2%** in *volume*.
- Exports to the **United States fell ~20%** (~$105B).
- Exports to **other destinations rose ~$301B** — nearly **3×** the US decline — led by ASEAN (+13.4%), Africa (+25.8%), the EU (+8.4%), and South America (+11.8%).

That pattern is **trade diversion plus excess capacity**, not a one-for-one swap. Flat Chinese imports (−0.01% in value) alongside booming exports also widen China’s surplus and export disinflation into partner CPIs — one mechanism behind the low-inflation growth cases we charted elsewhere, and a reason global goods prices can cool even when US core PCE remains sticky.

US effective statutory tariffs in the IMF’s projection set sit near **13.5%** (down from the October 2025 assumption of 18.7%), with rest-of-world tariffs on US goods around **3.5%**. Policy is still restrictive relative to the 2010s, but the *realized* 2025 trade volume outcome was far stronger than October’s **2.4%** WTO merchandise forecast — AI goods and front-loading closed the gap.

## Prices: disinflation interrupted

WTO notes that global headline inflation fell **more than two percentage points in two years**, supporting real incomes and trade demand in 2025. The IMF’s 2026 reference path **reopens** that channel: world CPI **4.4%**, advanced-economy CPI **2.8%**, emerging-market CPI **5.5%**. Oil futures jump; nonfuel commodities also rise sharply in the 2026 row.

Country inflation is not synchronized. US core PCE was still near **3.1%** YoY in January 2026; Japan briefly printed below 2% after a gasoline-tax abolition; China remains the low-inflation large economy. The dashboard’s dual-axis triad chart puts world CPI on the right axis against GDP and merchandise volume on the left — 2022’s CPI spike, 2023–25’s retreat, and 2026’s projected bounce are visible in one panel.

Absent the war, IMF staff say 2026 growth would have been revised *up* slightly. The reference forecast’s modest growth downgrade (−0.2 pp vs January) therefore understates how much conflict risk is already in the inflation and commodity lines. Adverse and severe scenarios in the WEO cut emerging-market growth much harder than advanced-economy growth — a reminder that “global” averages hide who absorbs the oil shock.

## What would rewrite the story

Several observables would force a rewrite of this triangle:

1. **AI-related goods trade** stays at 2025 intensity through 2026 — WTO flags that AI-enabling products contributed almost **half** of merchandise volume growth last year. Sustained strength is the main upside to the 1.9% goods path.
2. **Conflict duration** exceeds the mid-2026 fade assumption — oil stays elevated, services (transport/travel) take a larger hit than goods, and the CPI uptick persists into 2027.
3. **US tariff legal instruments** change the effective rate materially above or below the 13.5% IMF assumption after Section 122 / USMCA review deadlines.
4. **China’s domestic demand** finally matches export strength — which would lift Chinese imports and shrink the diversion/excess-capacity impulse into partner markets.
5. **Services decoupling** continues: if commercial services hold near 5% volume growth while merchandise stalls below 2%, the “trade” aggregate becomes a services story with a goods drag.

Until those resolve, the shareable framing is narrow: **2025 was a trade-outperformance year powered by Asia and AI goods; 2026 is a slower, slightly re-inflationary reference path under a war shadow — not a depression in either GDP or trade.**

## Caveats and methodology

- **Reference ≠ certainty.** The IMF’s April 2026 central case is explicitly a *reference* forecast conditioned on a limited conflict; adverse/severe scenarios are worse on growth and inflation.
- **PPP vs market GDP.** Trade elasticities look different against 3.4% PPP growth than against 2.9% market-rate growth; we show both where sources publish them.
- **Merchandise (WTO) vs goods+services (IMF).** These are related but not identical meters — do not treat 4.6% and 5.1% as interchangeable.
- **Country CPI rows** for several emerging markets in the scatter are **estimated** from WEO narrative alignment; US, euro area, and Japan 2026–27 CPI assumptions are **disclosed** in Table 1.1 footnote 7.
- **Regional contribution residuals** for Europe / North America / ROW beyond Asia’s disclosed 3.2 pp are allocated from WTO qualitative shares and may revise with final WTO statistical appendices.
- **India** is on a fiscal-year basis per WEO notes; calendar-year comparisons to China/US are approximate.
- **2022–24 global path points** in the triad chart for some series are historical estimates bridging published WTO/IMF prints; 2025–27 headline cells are disclosed reference figures.

## The shareable takeaway

In **2025**, world merchandise trade volume rose **4.6%** — with **Asia contributing 71%** of the increase — while PPP GDP grew **3.4%** and CPI cooled to **4.1%**. In the **2026** IMF/WTO reference path, trade slows toward **~2–3%**, GDP eases to **3.1%**, and CPI **rises to 4.4%** as conflict risk re-enters commodity prices. The soft landing is not canceled. It is no longer a three-meter glide path.

Related reading: [China–US–India GDP over 30 years](/blog/china-us-india-gdp-30-years) and [18 economies that grew while prices fell in 2025](/blog/deflationary-growth-economies-2025).`,
    category: "Economics",
    themeId: "macro-growth-trade",
    imageUrl: "/images/economics-macro-growth-trade-research-2026-hero.png",
    imageAlt:
      "Dark navy data visualization of global growth, trade volume, and inflation trajectories",
    publishedAt: "2026-07-31T20:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "macro-growth-trade-research-2026",
    layout: "default",
  },
  {
    id: "natural-graphite-mine-concentration",
    slug: "natural-graphite-mine-concentration-2024",
    title: "Charted: China Mined 79% of the World’s Natural Graphite in 2024",
    excerpt: "USGS MCS 2025: China alone produced 1.27 of 1.60 Mt of natural graphite. Top-3 countries hit ~90%. The US mined zero tons — and ran 100% net import reliance — while Brazil’s reserves rival China’s but its mine share does not.",
    content: `Battery narratives talk endlessly about lithium, nickel, and cobalt. The anode feedstock that actually coats most lithium-ion cells gets quieter press: **natural graphite**. The U.S. Geological Survey’s Mineral Commodity Summaries 2025 puts a hard number on the geography. In **2024**, world mine production of natural graphite was an estimated **1.60 million metric tons**. **China** accounted for **1.27 Mt** — about **79%** of the global total. Madagascar and Mozambique filled most of what remained. The **top three** producers together supplied roughly **90%**.

Unlike our [copper mine vs refinery](/blog/copper-mine-vs-refinery-geography-2026) piece — which splits *who digs* from *who refines* the red metal — this post focuses on **natural graphite mine output**, where a single country already owns nearly four-fifths of the dug tons. Unlike our helium supply concentration map — a two-country US–Qatar story — graphite’s chokepoint is a **one-country mine dominance** paired with a United States that mined **zero** tons and posted **100%** net import reliance.

## The 79% number, not the “critical mineral” slogan

| Producer (2024e, USGS) | Mine output | Share of world |
| --- | --- | --- |
| China | 1,270,000 t | ~79% |
| Madagascar | 89,000 t | ~5.6% |
| Mozambique | 75,000 t | ~4.7% |
| Brazil | 68,000 t | ~4.3% |
| India | 27,800 t | ~1.7% |
| Tanzania | 25,000 t | ~1.6% |
| Canada | 20,000 t | ~1.3% |
| Russia | 20,000 t | ~1.3% |
| World total (rounded) | 1,600,000 t | 100% |

Shares use the USGS rounded world total. The headline is not that graphite is “strategic.” It is that **mine geography is already more concentrated than most readers’ mental model of battery metals**. Copper mining, for comparison, has Chile as a leader but nowhere near a four-fifths share. Cobalt mining is also extreme — Congo (Kinshasa) near three-quarters — but cobalt’s public narrative *already* centers on a single African producer. Natural graphite’s equivalent concentration sits mostly in China and still travels under the radar of social feeds that prefer lithium price charts.

USGS notes that Chinese output is roughly **85% flake** and **15% amorphous**. Flake and high-purity grades are the grades that matter for spherical graphite going into battery anodes. Amorphous grades feed refractories and other industrial uses. The 79% figure is for **all natural graphite** mined; the battery-relevant flake subset is not less concentrated — if anything, downstream spherical and synthetic battery graphite, per the IEA’s Global Critical Minerals Outlook 2025, is even more geographically tight at the processing stage. We treat that IEA processing claim as **secondary context**, not as a substitute for the USGS mine table.

## What changed from 2023 to 2024

World mine output rose from about **1.53 Mt** in 2023 to **1.60 Mt** in 2024. China’s own estimate moved from **1.21 Mt** to **1.27 Mt** — still the overwhelming block. The interesting motion is in the second tier:

- **Madagascar** jumped from **63 kt** to **89 kt** (+26 kt), the largest absolute gain outside China.
- **Tanzania** nearly doubled from **13.2 kt** to **25 kt**, consistent with USGS notes on the Lindi Jumbo ramp (nameplate capacity cited around 40 kt/yr).
- **Canada** more than tripled from **5.5 kt** to **20 kt**small in global share, large in percentage terms, and politically salient for North American supply-chain rhetoric.
- **Mozambique** slipped from **98 kt** to **75 kt**, losing the #2 slot to Madagascar.
- **Brazil** was roughly flat (~66–68 kt) despite holding one of the world’s largest disclosed reserve stocks.

The dashboard’s slope view sorts countries by absolute change. The story it tells is not “diversification solved concentration.” It is that **Africa’s flake producers are reshuffling rank under a Chinese ceiling that barely moved as a share of world output**. Even after Madagascar’s jump, China’s share remains near four-fifths.

## The reserves gap: Brazil’s quiet mismatch

USGS world reserves of natural graphite total about **290 Mt**. **China** holds roughly **81 Mt** (~28%). **Brazil** holds about **74 Mt** (~26%) — nearly China’s reserve stock — yet Brazil mined only **~4%** of 2024 world output. Madagascar (~27 Mt) and Mozambique (~25 Mt) also hold large reserve bases relative to their current tons.

That mismatch is the non-obvious chart. If your threat model is “graphite is scarce,” the reserve table disagrees. If your threat model is “graphite mine *capacity in production today* is concentrated,” the mine table agrees violently. Reserves are not tonnes on a ship. They are geological and economic claims that require capital, permitting, power, offtake contracts, and processing routes into spherical grades. Brazil’s reserve parity with China is a **future option**, not a present substitute for Chinese flake.

Vietnam, Turkey, and Mexico show milder versions of the same pattern: non-trivial reserves, tiny 2024 mine shares. The scatter in the dashboard — reserves share on one axis, mine share on the other — puts China in the upper-right and Brazil far to the right but low on the mine axis. That geometry is the diversification problem in one glance.

## Who is exposed: the United States mined nothing

The United States produced **no** natural graphite from mines in 2024. USGS estimates **apparent consumption** at **52,000 t**, down from **65,700 t** in 2023 (−21%), with imports around **60,000 t**. Net import reliance is **100%** of apparent consumption. Import sources (2020–23 average) were **China 43%**, then **Canada, Mexico, and Mozambique at 13% each**, with **18%** other.

Two implications follow. First, even a US consumer that “diversifies away from China” on paper still faces a market where **China sets the marginal mine supply**. Second, 2024’s drop in US apparent consumption tracks USGS commentary on softer battery demand and more available **synthetic** graphite battery material from China — meaning the US dependence story is not only about natural flake mines, but about a broader anode complex still dominated by Chinese processing. Policy has noticed: USGS cites temporary US EV tax-credit rule extensions on graphite, a scheduled tariff path on Chinese natural graphite, Defense Production Act and Bipartisan Infrastructure Law awards for Canadian mining and US spherical/recycling capacity, and multiple US exploration projects (Alabama, Alaska, Montana, New York). Those are **real industrial-policy bets**. They are not yet visible as mine tons in the 2024 USGS table — the US row is still zero.

Pair this with our [phosphate rock supply concentration](/blog/phosphate-fertilizer-export-dependence-2026) post: fertilizer phosphate and battery graphite are different molecules, but they share the chokepoint logic — **a handful of jurisdictions control the dug feedstock** that every downstream narrative assumes will keep arriving.

## Who wins, who loses, and what “diversification” would require

**Exposed:** anode and cell makers outside China that price as if flake is a globally contestable commodity; OEMs whose IRA / local-content clocks assume North American graphite will appear on schedule; any security analysis that treats “critical mineral list membership” as equivalent to “supply is diversified.” **Relative winners under current geography:** Chinese flake miners and processors; African projects that can sell into non-China offtake at competitive cash costs; synthetic-graphite producers who steal share when natural flake prices or export licenses wobble.

**What would change the story:** a sustained multi-hundred-kiloton ramp in Brazil, Tanzania, Mozambique, Canada, and the US that actually shows up in USGS mine tables; successful spherical capacity outside China at cost parity; or a demand shock (LFP mix, silicon-dominant anodes, slower EV sales) that shrinks natural-flake call on the market. The IEA’s 2025 outlook argues that refining/processing concentration for battery-grade graphite remains extreme and that diversification through 2035 is slow under announced projects — secondary to our USGS mine focus, but directionally consistent with the idea that **digging more outside China is necessary but not sufficient**.

China’s own export licensing for flake and spherical grades, noted by USGS for 2024, already showed how quickly shipped volumes can dip when permits lag. That is a processing/trade valve on top of the mine concentration — another reason the 79% mine share understates full supply-chain fragility for importers.

## Historical context and the battery-metal peer set

Natural graphite is an old industrial mineral (refractories, brake linings, steelmaking) that acquired a new identity as EV anode feedstock. The USGS end-use note for the US still lists batteries among major uses alongside traditional categories. That dual identity matters: steel and refractory demand will not disappear if EV growth slows, so mine investment cases are not pure battery call options. It also means price signals mix industrial and energy-tech cycles.

Among USGS battery-adjacent minerals, graphite’s mine concentration sits in the same “extreme” bucket as Congo-dominated cobalt, not in the more plural lithium club (Australia, Chile, China, Argentina, Zimbabwe). Nickel’s 2024 story is Indonesia-dominated at the mine and increasingly at the refined stage — different geography, similar chokepoint math. Copper, as our earlier post showed, splits mine leadership (Chile, DRC, Peru) from refine leadership (China). Graphite’s 2024 mine table does not need that split to look alarming: **the dug tons are already one-country heavy**.

## Caveats and methodology

- **2024 figures are USGS estimates (e).** Final Minerals Yearbook revisions can move country tons and the world total; shares will shift slightly.
- **Natural ≠ battery-ready.** Mine tons include amorphous and flake grades; spherical purification and coating are additional steps. IEA processing shares are cited as secondary context, not as USGS-disclosed mine statistics.
- **Reserves ≠ production capacity.** Large Brazilian or Tanzanian reserves do not imply 2025–26 tonnes without capital and offtake.
- **World totals are rounded.** Country shares are computed against USGS rounded world figures (1.53 Mt / 1.60 Mt) and may not sum to 100% if you re-add every row.
- **US import-source shares are 2020–23 averages**, not a 2024 snapshotuseful for structural dependence, not for one-year trade spikes.
- **Synthetic graphite** competes in batteries and is outside this natural-mine dashboard; USGS attributes part of the 2024 US consumption drop to synthetic availability.

## The shareable takeaway

In **2024**, China mined about **79%** of the world’s natural graphite, the top three producers cleared roughly **90%**, and the United States mined **zero** while running **100%** import reliance — even as Brazil sat on reserves nearly as large as China’s with only a mid-single-digit mine share. Battery security talk that skips anode feedstock is skipping the mineral whose mine map is already a near-monopoly.

Related reading: [copper mine vs refinery geography](/blog/copper-mine-vs-refinery-geography-2026) and global helium supply concentration.`,
    category: "Global Systems",
    themeId: "chokepoint-commodities",
    imageUrl: "/images/global-systems-natural-graphite-mine-concentration-2024-hero.png",
    imageAlt: "Dark navy data visualization of global natural graphite mine concentration",
    publishedAt: "2026-07-31T18:00:00Z",
    featured: true,
    visualization: "natural-graphite-mine-concentration",
    layout: "default",
  },
  {
    id: "bank-loan-chargeoffs",
    slug: "bank-loan-chargeoffs-2026",
    title: "Charted: Credit-Card Charge-Offs Run 23× Commercial Real Estate",
    excerpt: "Fed SA data for 2026 Q1: net charge-offs hit 3.84% on credit cards versus 0.17% on CRE. Delinquency headlines about office loans miss the loss ledger — cards still dominate realized bank credit costs.",
    content: `Banking commentary still orbits **commercial real estate**. Office vacancies, regional-bank CRE shares, and “extend and pretend” dominate the narrative. The Federal Reserve’s own charge-off table tells a different loss story. In **2026 Q1**, seasonally adjusted **net charge-offs** on credit cards were **3.84%** of average card loans. On commercial real estate loans booked in domestic offices, the same meter printed **0.17%**. Cards write off roughly **23×** what CRE does.

Unlike our [CRE delinquency by bank size](/blog/bank-commercial-credit-research-2026) piece — which charts *past-due* rates and the top-100 vs smaller-bank split — this post focuses on **realized losses**: net charge-offs (charge-offs minus recoveries, annualized). Unlike our [household debt delinquency split](/blog/consumer-finance-markets-research-2026) — NY Fed borrower-side transitions — this is the **bank Call Report** loss ledger that hits provision expense and capital.

## The loss ledger, not the past-due headline

| Category (2026 Q1, Fed SA) | Net charge-off % | Delinquency % |
| --- | --- | --- |
| Credit cards | 3.84 | 2.92 |
| Other consumer | 1.17 | 2.28 |
| C&I loans | 0.59 | 1.34 |
| Leases | 0.37 | 1.16 |
| Commercial RE | 0.17 | 1.56 |
| Agricultural | 0.13 | 1.12 |
| Residential RE | ~0.00 | 1.89 |
| Total loans & leases | 0.56 | 1.48 |

Two facts jump out. First, **cards dominate the charge-off ranking** and have for every year-end snapshot in our heatmap from 2019 through 2025. Second, **CRE’s delinquency (1.56%) is nearly 10× its charge-off rate (0.17%)** — a classic “past due but not yet written off” gap. Residential mortgages show an even starker version: nearly **1.9%** delinquent with essentially **zero** net charge-offs, because recovery values and workout norms keep losses off the annualized meter.

The shareable cut is not “banks have credit risk.” It is that the **loss machine** and the **headline stress machine** are different categories. CRE can look stressed on delinquency slides while cards quietly generate most of the realized credit cost.

## What charge-offs measure (and why the multiple matters)

Net charge-off rates are annualized write-offs net of recoveries, divided by average loans. They are closer to an **income-statement loss rate** than delinquency, which is a **stock of past-due balances**. A loan can sit delinquent for quarters — especially secured real estate with collateral and forbearance — before a charge-off. Unsecured revolving credit moves from late to loss much faster.

That mechanics gap is why **3.84% vs 0.17%** is not a quirk of one quarter. Cards peaked recently at **4.64%** in **2024 Q3**, still well below the GFC card peak near **10.5%**, but high enough that consumer credit — not office towers — has been the primary source of bank credit costs in this cycle. CRE charge-offs did rise from near-zero in 2021–22 to a local crest around **0.26%** in 2023–24, then eased to **0.14–0.17%**. That is a real uptick from a trough; it is not remotely card-scale.

Total loans and leases charge off at **0.56%** — pulled up by consumer books and diluted by the huge mortgage and CRE stocks that barely write off. Portfolio mix, not just underwriting skill, determines how painful a “1% delinquency” world feels in earnings.

## Path since the pandemic trough

From the **2021 Q4** trough — cards at **1.63%**, CRE at **0.02%**, C&I at **0.12%** — every major category except residential climbed. Cards more than doubled to the mid-4s before drifting to **3.84%**. Other consumer loans moved from **0.36%** to about **1.2%**. C&I rose into the mid-0.5s. CRE’s path is the one markets watch, but on the charge-off scale it remains a thin amber line under a blazing card series.

The dashboard’s post-trough path and year-end heatmap make the same point in two shapes: **cards never leave rank #1**, and the color intensity on consumer rows dwarfs CRE and residential. If your mental model of “bank credit stress 2023–26” is office CMBS and regional CRE concentrations, you are describing a **collateral and funding narrative**. The Fed’s charge-off table is describing a **consumer revolving-credit loss narrative**.

Pair this with [credit card APR vs fed funds](/blog/consumer-finance-markets-research-2026): sticky ~21–23% APRs coexist with elevated charge-offs. Issuers price for loss content; the loss content is still concentrated in cards even as policy rates ease.

## Delinquency vs charge-offs: the scatter that breaks the story

Plot each category’s **delinquency** against its **charge-off** and the CRE/residential outliers appear immediately. CRE sits rightward (higher delinquency) but low on the loss axis. Residential is extreme: high past-due stock, ~zero net charge-offs. Cards sit high on *both* axes — and uniquely, **charge-offs (3.84%) exceed delinquency (2.92%)** in 2026 Q1, consistent with a fast flow of accounts through the delinquency pipeline into write-off (and with how annualized flows relate to end-of-period stocks).

That scatter is the analytical heart of the post. **Delinquency rankings ≠ loss rankings.** CRE ranks near the middle of delinquency and near the bottom of charge-offs. Cards rank #1 on losses and near the top on delinquency. Commentators who treat “rising CRE delinquency” as synonymous with “banks are eating CRE losses at scale” are conflating two Fed tables that disagree on magnitude by an order of magnitude.

Our [CRE size-split](/blog/bank-commercial-credit-research-2026) analysis showed the **100 largest banks** printing **higher** CRE delinquency than smaller banks — already a counter-narrative to the regional-bank-only story. Charge-offs add a second counter-narrative: even where CRE is past due, **realized industry losses remain small** relative to consumer credit.

## Who wins, who is exposed

**Exposed:** monoline and heavy card issuers whose earnings track the 3–5% charge-off band; households already stressed in the NY Fed transition data; equity narratives that treat CRE as the sole “credit cycle” proxy and miss consumer loss content. **Less exposed than headlines imply (on this meter):** the banking system’s CRE book *as a source of current charge-off expense* — still low in absolute SA rates, even after the post-2022 rise. That does **not** mean CRE is safe: concentrated exposures, collateral gaps on office, and future charge-off catch-up remain live risks. It means **today’s P&L loss rate** is still a consumer story.

**Winners of the framing:** analysts who separate **stock stress** from **flow losses**; risk managers who provision off category-specific loss curves rather than a single “credit” dial; readers of both Fed tables instead of one.

## Historical context and what would change the story

GFC peaks still dwarf today’s readings: cards near **10.5%**, CRE near **2.9%**. The current cycle is elevated consumer normalization after the 2021 trough, not a 2009 remake. Cards have already rolled over from **4.64%** toward **3.84%** — a soft landing signal *within* consumer credit — while CRE charge-offs remain contained.

Several developments would rewrite the interpretation. A **CRE charge-off breakout** toward 1%+ would finally align the office narrative with the loss ledger. A **renewed card spike** above 5% would reopen recession-loss fears even if CRE stays quiet. A **residential charge-off surge** would signal that mortgage forbearance and home equity cushions had failed — currently the opposite of what the table shows. Changes in **recovery rates** (charge-offs are net) can move the meter without changing gross defaults. And **portfolio mix shifts** — banks exiting cards or growing CRE — change how total charge-offs map to category rates.

## Caveats and methodology

- **Net of recoveries.** Negative or near-zero rates (especially residential) can reflect recoveries exceeding new charge-offs in a quarternot “perfect credit.”
- **All banks, SA.** Size splits and NSA series can differ; our CRE delinquency post covers the size cut on the *delinquency* table.
- **Category definitions.** CRE here is commercial real estate booked in domestic offices (construction, multifamily, nonfarm nonresidential), matching the Fed footnotenot every CRE-adjacent exposure on bank balance sheets.
- **Rates ≠ dollars.** A low CRE charge-off *rate* on a large stock can still be material dollars; cards’ high *rate* on a smaller stock can also be large. This post ranks rates, not dollar loss totals.
- **Timing.** Charge-offs lag delinquency; today’s CRE past-dues may become tomorrow’s charge-offs. The gap is the point, not proof that CRE losses will never rise.

## The shareable takeaway

In **2026 Q1**, US banks charged off credit cards at **3.84%** and CRE at **0.17%** — about a **23×** gap — while CRE delinquency (**1.56%**) still looks more alarming than CRE losses. Cards never leave the top of the charge-off ranking. The banking stress story that fits the Fed’s **loss** table is still **consumer revolving credit**, not office towers. Watch both meters; do not let the louder headline overwrite the quieter P&L.

Related reading: [CRE delinquency by bank size](/blog/bank-commercial-credit-research-2026) and [household debt’s two-speed delinquency](/blog/consumer-finance-markets-research-2026).`,
    category: "Finance",
    themeId: "bank-commercial-credit",
    imageUrl: "/images/finance-bank-loan-chargeoffs-2026-hero.png",
    imageAlt: "Dark navy chart of US bank loan charge-off rates by category",
    publishedAt: "2026-07-31T17:30:00Z",
    featured: true,
    visualization: "bank-loan-chargeoffs",
    layout: "default",
  },
  {
    id: "irena-renewable-capacity",
    slug: "irena-renewable-capacity-record-2024",
    title: "Charted: Renewables Added a Record 585 GW in 2024 — China Took 64%",
    excerpt: "IRENA’s 2025 capacity highlights: world renewable power stock hit 4,448 GW after +15.1% growth. Solar alone was 77% of additions; Africa got 0.7%. Even repeating 2024’s pace still misses the COP28 tripling path.",
    content: `Energy headlines love generation mix pie charts — who burned what last year. IRENA’s Renewable Capacity Highlights for 2024 force a different meter: **who is installing gigawatts now**. The world added a record **585 GW** of renewable power capacity in 2024, lifting the stock to **4,448 GW** (+**15.1%**). Solar alone supplied **452 GW** — **77.3%** of renewable additions — and **China alone accounted for 63.9%** of the global renewable build.

Unlike our [global electricity generation mix](/blog/global-electricity-generation-mix-2024) map — which shows *how countries generate TWh today* — this post tracks *capacity additions and stocks*: the industrial pipeline that will shape tomorrow’s mix. Unlike our nuclear under-construction ledger — which counts reactors being poured — this is the intermittent-plus-hydro buildout that now dominates *all* power-capacity expansion (**92.5%** of total new power capacity in 2024, up from **85.8%** in 2023).

## The headline ledger

| Metric (2024, IRENA) | Value |
| --- | --- |
| Renewable stock, end-2024 | 4,448 GW |
| Net renewable additions | 585 GW |
| Stock growth | +15.1% |
| Solar additions | 452 GW (77.3%) |
| Wind additions | 113 GW |
| Solar + wind share of renewables adds | 96.6% |
| Renewables’ share of *all* power capacity expansion | 92.5% |
| China’s share of renewable additions | 63.9% (373.6 GW) |
| Africa’s share of renewable additions | 0.7% (4.2 GW) |
| COP28 2030 triple path (IRENA) | ~11.2 TW |
| Path if 2024 growth persists | ~10.4 TW |

The non-obvious cut is not “renewables are rising” — everyone already knows that. It is **concentration plus shortfall**: a record year that is still *too China-centric* and *still short* of the COP28 tripling arithmetic IRENA publishes alongside the celebration.

## Solar ate the year

Technology composition in 2024 was almost a single-fuel story. Solar’s **452 GW** dwarfed wind’s **113 GW**. Hydropower (excluding pure pumped storage) added about **15 GW**; bioenergy **4.6 GW**; geothermal **0.4 GW**; marine effectively **0**. Solar plus wind were **96.6%** of renewable additions. Everything else is rounding error on the flow — even though hydro remains a large *stock* (**1,283 GW**, **29%** of renewable capacity).

That flow-vs-stock gap is the first analytical fork. End-2024 renewable stock is still a three-pillar mix: **solar 42% / hydro 29% / wind 25%**, with other renewables about **4%**. Solar has overtaken hydro as the largest renewable stock, but hydro’s installed base still stabilizes grids that solar’s annual torrent has not yet replaced. Debates that treat “renewables” as synonymous with “solar farms” are describing the *addition* curve, not the *fleet* that actually exists.

Wind’s **11.1%** stock growth looks healthy in isolation and small next to solar’s **32.2%**. Policy narratives that bundle “solar and wind” as one growth machine obscure a solar monopoly on *incremental* GW. If your mental model of the energy transition is a balanced solar–wind–storage triad, 2024’s addition ledger says the world is mostly buying solar modules at industrial scale — and China is selling and installing most of them.

## China is the buildout; Africa is the footnote

Asia took **421.5 GW** of renewable additions — **72%** of the world total — on a stock of **2,382 GW** (**53.6%** of global renewable capacity). Inside that Asia number, China’s **373.6 GW** is the system. Europe added **70.1 GW**; North America **45.9 GW**; South America **22.5 GW**. Africa added **4.2 GW** — **0.7%** of global renewable additions — on a stock of only **67 GW**.

That is the shareable geopolitical cut. A continent with enormous solar resource and rising electricity demand received less than one percent of the world’s renewable capacity growth in the record year. Middle East additions (**3.3 GW**) were in the same rounding-error band. Oceania’s **8.7 GW** on a small base produced a **13.3%** regional growth rate — faster than Europe — without changing the global concentration story.

Country solar leaders make the China outlier visceral: China **278 GW** of solar alone, then the United States **38.3**, India **24.5**, Brazil **15.2**, Germany **15.1**, South Korea **3.1**. China added more solar than the next five countries *combined*. Our nuclear construction piece showed China holding roughly half the world’s reactor build pipeline; IRENA shows China holding roughly two-thirds of renewable *capacity* additions. Different technologies, same industrial-scale concentration.

## Renewables now dominate *all* expansion — and still miss the path

IRENA’s second chart that markets under-read is the renewable share of *total* power capacity expansion: **85.8% in 2023 → 92.5% in 2024**. Fossil and other non-renewable capacity additions have been crowded to the margin of the *flow*. That does not mean fossil fleets are gone — stocks linger for decades — but it does mean the *new* machine the world is buying is overwhelmingly renewable, and overwhelmingly solar.

Yet IRENA’s own COP28 tripling arithmetic remains unmet on current trajectories. The published path needs roughly **11.2 TW** of renewable capacity by 2030. End-2024 stock is **4.45 TW**. Even if the world *repeats* 2024’s **15.1%** growth every year through 2030, IRENA’s published arithmetic lands near **10.4 TW** — still about **0.8 TW short**. Persist at the slower 2018–23 CAGR and the shortfall widens toward an **8 TW** world. Record years can be both historically large and strategically insufficient.

That dual message is why this post pairs celebration panels with a path panel. “Record additions” without the 2030 gap is marketing. “Missed path” without the 92.5% expansion share is doom without industrial evidence. Both are in the same IRENA release.

## Who wins, who is exposed

**Winners of the 2024 capacity machine:** Chinese module makers, EPC contractors, and grid operators absorbing hundreds of GW; countries and firms that can finance and interconnect solar at multi-GW annual rates; hydro-heavy systems that still provide the stock ballast while solar scales. **Exposed:** African grids and industry that remain off the addition map; European and US narratives that treat domestic GW as the global story when they are single-digit shares of the world flow; climate diplomacy that counts pledges in TWh rhetoric while GW concentration sits in one national industrial system; and any planner who assumes wind and hydro will co-expand with solar at similar rates — 2024 says they will not.

Pair this with [US data-center power vs grid capacity](/blog/ai-power-grid-research-2026): demand spikes in one country can still outrun local interconnection even while *global* renewable additions set records. Global GW and local electrons are different constraints.

## Historical context and what would change the story

Renewable capacity growth at **15.1%** in 2024 is not a gentle continuation of the 2010s. Solar’s cost collapse and China’s manufacturing scale turned capacity addition into a volume industry. The renewable share of *all* expansion climbing into the low-90s means the remaining non-renewable additions are a thin residual — interesting for peaking and backup debates, less interesting as the growth engine.

Several developments would rewrite the interpretation. A **collapse in Chinese additions** without offsetting US/India/EU growth would puncture both the record and the tripling path. A **sustained African GW ramp** into double-digit global shares would change the equity reading without necessarily changing the China stock lead. A **wind rebound** that rebalances the 96.6% solar–wind solar monopoly would reopen the “balanced portfolio” narrative. Faster **storage and transmission** deployment would convert capacity GW into firmer energy services — IRENA’s capacity meter deliberately does not measure that conversion. And if 2025–26 additions *accelerate* above 15.1%, the 10.4 TW path arithmetic moves; if they decelerate, the shortfall compounds.

## Caveats and methodology

- **Capacity ≠ generation.** IRENA reports installed power capacity (GW), not energy produced (TWh). Capacity factors differ enormously across solar, wind, and hydro; our [generation mix](/blog/global-electricity-generation-mix-2024) post is the complementary ledger.
- **Hydropower definition.** Stock figures exclude pure pumped storage (**142 GW** additional in IRENA’s note). Including pumped storage changes the hydro stock without changing the solar-addition story.
- **Estimated path anchors.** 2018–22 renewable shares of total expansion in the dashboard are trend anchors around disclosed 2023–24 endpoints, not a full year-by-year IRENA reconstructiontreat pre-2023 path points as estimated.
- **Net additions.** Figures are net capacity changes; retirements and repowering affect interpretation at the margin.
- **COP28 path is arithmetic, not a forecast model.** IRENA’s “if 2024 growth persists” line is compounding math on the published stock, not a probabilistic scenario with policy shocks.

## The shareable takeaway

2024 was a record renewable year — **585 GW** added, stock **4,448 GW**, renewables **92.5%** of all power-capacity expansion — and still a China story (**64%** of additions) with Africa nearly absent (**0.7%**). Solar ate **77%** of renewable additions. Even repeating that record pace leaves IRENA’s COP28 tripling path short by about **0.8 TW** by 2030. The world is installing green GW faster than ever, in fewer places than the speeches imply, and still not quite fast enough on the path it published.

Related reading: [how major economies generate power today](/blog/global-electricity-generation-mix-2024) and who is building nuclear reactors now.`,
    category: "Energy",
    themeId: "energy-systems",
    imageUrl: "/images/energy-irena-renewable-capacity-record-2024-hero.png",
    imageAlt: "Dark navy visualization of record renewable capacity additions",
    publishedAt: "2026-07-31T17:00:00Z",
    featured: true,
    visualization: "irena-renewable-capacity",
    layout: "default",
  },
  {
    id: "oecd-dac-oda",
    slug: "oecd-dac-oda-first-drop-2024",
    title: "Charted: Rich-Country Aid Fell 7.1% in 2024 — Only 4 Donors Hit the 0.7% Target",
    excerpt: "OECD DAC members provided $212.1B in official development assistance in 2024 — the first real drop in six years. The US still supplies 30% of the pile at 0.22% of GNI; Norway, Luxembourg, Sweden, and Denmark alone clear 0.7%.",
    content: `Foreign-aid debates usually start with moral language or with a single country's budget cut. The OECD's preliminary 2024 numbers force a different framing: **rich-country official development assistance (ODA) fell 7.1% in real terms** to **$212.1 billion** — the first decline after five consecutive years of growth — and still only **four** Development Assistance Committee (DAC) members cleared the long-standing UN target of **0.7% of GNI**.

Unlike our [global refugee hosting burden](/blog/global-refugee-hosting-burden-2024) map — which asks who shelters displaced people — this post asks who *funds* development and humanitarian systems on the donor ledger, and how volume rankings diverge from effort-as-a-share-of-income. Unlike our SIPRI military expenditure chart, the unit here is grant-equivalent ODA, not defense outlays.

## The headline: $212B and the first drop in six years

| Metric (2024, preliminary) | Value |
| --- | --- |
| DAC total ODA (grant-equivalent) | $212.1B |
| DAC ODA / combined GNI | 0.33% |
| Real change vs 2023 | −7.1% |
| Still above 2019 | +23% |
| Countries hitting 0.7% of GNI | 4 |
| US share of DAC ODA | 30% |
| Top-5 donor share | 69% |
| G7 share | 75% |

The drop is not a return to pre-pandemic scarcity. OECD notes that even after the decline, 2024 ODA remained **23% above 2019**. The 2019–23 expansion (+33% in real terms) was crisis mathematics: COVID response, then Ukraine. 2024 is the first year the crisis premium partially unwound — multilateral contributions fell **10.9%**, bilateral ODA fell **5.8%**, and several of the valves that inflated totals (in-donor refugee costs, Ukraine bilateral, humanitarian) moved lower together.

## Volume kings vs intensity kings

The United States remains the largest DAC donor by dollars at **$63.3 billion** — **30%** of the total — yet posts just **0.22% of GNI**. Germany is second at **$32.4B** and **0.67% of GNI**, a hair under the UN line after a **−17.2%** real drop. The United Kingdom (**$18.0B**, **0.50%**), Japan (**$16.8B**, **0.39%**), and France (**$15.4B**, **0.48%**) complete a top five that supplies **69%** of DAC ODA.

Flip the axis to ODA/GNI and the leaderboard rearranges. **Norway (1.02%)**, **Luxembourg (1.00%)**, **Sweden (0.79%)**, and **Denmark (0.71%)** are the only countries above **0.7%**. None of them cracks the top five by volume. Norway's **$5.2B** is less than one-twelfth of US ODA; Luxembourg's **$0.6B** is a rounding error on the US ledger and still a full percentage point of Luxembourgish GNI.

That dual ranking is the shareable insight. Volume concentration is a G7 story (**75%** of DAC ODA). Intensity compliance is a Nordic-plus-Luxembourg story (**four countries**). Debates that treat "largest donor" as synonymous with "most generous" are mixing two different units.

## What fell inside the total

Three pressure lines explain much of the 2024 air coming out of the balloon:

- **In-donor refugee costs** fell **17.3%** to **$27.8B**still **13.1%** of DAC ODA, down from **14.6%** in 2023. For five countries, those costs still exceeded a quarter of their ODA.
- **Humanitarian aid** fell **9.6%** to **$24.2B**.
- **Net bilateral ODA to Ukraine** fell **16.7%** to **$15.5B** (**7.4%** of total net ODA).

Program-and-project bilateral ODA excluding refugees and humanitarian aid also edged down (**−1.2%**). Contributions to international organisations' core budgets fell sharply on a net-flow basis (**−19.1%**), after a 2023 bulge tied partly to IDA and IMF trust funding. The composition of the remaining pile is still grant-heavy: bilateral grants about **$144B**, multilateral channels about **$51B**, loan grant-equivalents about **$13B**, and private-sector instruments about **$4B**.

Japan's profile remains distinctive inside that mix: more than half of its bilateral ODA is still loan grant-equivalents in the OECD note's country detail — a reminder that the headline "ODA dollar" is not always a pure grant. France and Canada also lean more on loan grant-equivalents than the Nordic peers, which tilts their grant-equivalent totals relative to a pure cash-flow reading.

## Who wins, who is exposed

**Relative winners of the dual ledger:** Nordic donors and Luxembourg, whose intensity still clears the UN line even as some volumes dipped; Korea (**+24.8%** real), one of the few large risers; Italy and Spain among G7/EU peers that grew. **Exposed:** any narrative that treats 2022–23 ODA peaks as a permanent floor; least-developed-country programs if bilateral LDC flows keep softening (**−3%** real to **$35B** net bilateral to LDCs); humanitarian agencies staring at a smaller envelope into 2025; and middle-power donors whose totals were inflated by in-donor refugee accounting that is now normalizing downward (Poland **−26.8%**, Czechia **−29.1%**).

G7 countries still dominate dollars at **$160B** (**0.32%** of their combined GNI). DAC-EU countries supply **$88.7B** at a higher **0.47%** of GNI — more intense as a bloc than the G7 average, still below 0.7%. EU Institutions add another **$27.7B** on the memo line (not double-counted into the DAC country total).

## Historical context: crisis ODA, then the unwind

From 2019 to 2023, DAC ODA rose every year in real terms (**+4.0%, +8.3%, +16.8%, +1.2%**). That path was not a sudden conversion to the 0.7% norm — it was stacked crisis response. The 2024 **−7.1%** is the first break in that streak, and OECD survey-based simulations already point to a further **9–17%** drop from 2024 to 2025 depending on announced budget cuts. If those scenarios land near the high end, the post-2019 gain could compress quickly.

Average country effort across DAC members (the unweighted mean of national ODA/GNI ratios) was **0.40%** in 2024 — higher than the GNI-weighted DAC total of **0.33%**, because smaller high-intensity donors pull the average up while the US volume weight pulls the combined ratio down. That gap between average effort and aggregate effort is another way of saying concentration: a few large, low-ratio donors dominate the dollars.

Read this next to NATO's 2% of GDP defense guideline: alliance military targets have been *gaining* compliance, while the ODA 0.7% target still has almost no volume-weighted compliance. The same capitals can clear a defense-share line and miss a development-share line in the same fiscal year.

## What would change the story

A **US ODA collapse** beyond the preliminary **−4.4%** would move the global total mechanically — 30% concentration cuts both ways. A **German return above 0.7%** would add a volume-scale country to the intensity club. A **renewed Ukraine or climate-finance surge** booked as ODA could reverse the 2024 dip without raising the number of 0.7% hitters. A **redefinition fight** over in-donor refugee costs could shrink reported ODA without changing transfers to developing countries. Final December 2025 OECD detail could revise preliminary country rows — treat April 2025 figures as the best current public ledger, not scripture.

## Caveats and methodology

- **Preliminary data (April 2025).** Final activity-level ODA for 2024 was scheduled for December 2025; country totals can revise.
- **Grant-equivalent headline.** Since 2018, ODA performance is measured on grant-equivalents of loans, not cash-basis net flows. Cash-basis DAC ODA was **$209.8B** (**−9.3%** real)a parallel series, not the headline.
- **In-donor refugee costs** are ODA-eligible under DAC rules but are spent inside donor countries; stripping them changes both levels and rankings.
- **DAC path years 2019–23** in the dashboard are estimated from OECD-published real growth rates anchored on the disclosed 2024 total; they are not a substitute for each year's published grant-equivalent table.
- **EU Institutions** appear as a memo item and are not added on top of DAC country totals when citing the **$212.1B** headline.

## The shareable takeaway

Rich-country aid fell **7.1%** in 2024 to **$212.1B** — still above 2019, but no longer on an unbroken up-ramp. The United States still supplies **30%** of DAC ODA at **0.22% of GNI**. Only **Norway, Luxembourg, Sweden, and Denmark** clear **0.7%**. Volume is a G7 story. Intensity is a four-country story. Conflating the two is how aid debates talk past the data.

Related reading: [Who hosts the world's refugees](/blog/global-refugee-hosting-burden-2024) and SIPRI world military expenditure.`,
    category: "Politics",
    themeId: "geopolitics-institutions",
    imageUrl: "/images/politics-oecd-dac-oda-2024-hero.png",
    imageAlt: "Dark navy chart of OECD DAC aid volumes and ODA/GNI intensity",
    publishedAt: "2026-07-31T16:30:00Z",
    featured: true,
    visualization: "oecd-dac-oda",
    layout: "default",
  },
  {
    id: "money-market-funds-deposits",
    slug: "money-market-funds-vs-deposits-2026",
    title: "Charted: $7.85T Sits in Money Market Funds — Still 3.3 pp Above Bank Savings Yields",
    excerpt: "ICI puts US money market fund assets at $7.85 trillion as of late July 2026. Government funds are 82% of the pile, and YE 2025 taxable MMF yields still beat money-market deposit accounts by about 3.3 percentage points.",
    content: `Bank deposit rates get the headlines when the Federal Reserve cuts. The quieter cash story is where households and institutions actually parked money during — and after — the hiking cycle. As of the week ended **29 July 2026**, the Investment Company Institute puts US money market fund (MMF) assets at **$7.85 trillion**. That is more than double the **$3.63 trillion** year-end 2019 stock. Government funds alone are **$6.47 trillion** — **82.4%** of the total.

Unlike our personal saving rate piece — which tracks the *flow* of saving out of disposable income — this post maps the *stock* of cash that left (or never entered) bank checking and savings books and instead sat in money market share classes. The Fed’s own November 2025 FEDS Note on deposit–MMF substitution is the bridge: when policy rates rose, deposits excl. large time deposits stalled near **$15 trillion** while MMF AUM kept climbing, and the MMF share of the combined cash pile jumped from the low-20s into the low-30s.

## The headline pile: $7.85T and still growing

| Slice (29 Jul 2026) | Assets | Share |
| --- | --- | --- |
| Government MMFs | $6.47T | 82.4% |
| Prime MMFs | $1.23T | 15.7% |
| Tax-exempt MMFs | $0.15T | 1.9% |
| Total | $7.85T | 100% |
| Retail share classes | $3.08T | 39.2% |
| Institutional share classes | $4.78T | 60.8% |

The composition is the first non-obvious fact. Retail brokerage UIs make prime and “cash” sweep products feel ubiquitous, but the dollar majority of US MMFs is **government** — funds that hold Treasuries, agency paper, and repo against government collateral. That matters for stress narratives: the 2026 cash pile is not a return of 2008-style prime commercial-paper risk at the same scale. It is a government-dominated parking lot that grew because yields cleared bank deposit pricing.

Institutional share classes still outweigh retail (**$4.78T vs $3.08T**). Both nearly doubled since 2019 YE (**retail $1.37T → $3.08T**; **institutional $2.26T → $4.78T**). The retail boom is real — app-based brokerage cash and high-yield savings alternatives pulled household dollars — but the institutional channel remains the larger ledger.

## Two cash piles: MMFs rose while deposits stalled

The Fed FEDS Note (Im, Li, and Wang, November 2025) frames the substitution cleanly. Domestically chartered bank deposits *excluding large time deposits* sat near **$15 trillion** as of May 2025, while MMFs were about **$7 trillion**. In our dual-path series, MMF AUM rises from **$3.63T** (2019 YE) to **$7.85T** (Jul 2026) while the deposit pile — after the COVID stimulus peak — flattens in the mid-teens. The MMF share of the combined pile moves from roughly **23%** pre-hike into the **low-30s**, hitting about **34%** by mid-2026 on our estimated deposit path.

That share shift is the monetary-policy transmission story banks underplay. When the Fed hiked, wholesale funding costs rose immediately; many banks lagged on retail deposit betas. Money market funds, by design, pass through higher short-rate income quickly. Households and corporates that could move cash did. The FEDS Note estimates a substitution elasticity around **−0.21** on weekly growth — not one-for-one, but large enough that deposit franchise value and MMF AUM became two sides of the same rate-cycle coin.

Pair this with our [credit-card APR](/blog/consumer-finance-markets-research-2026) chart: cards stuck near **21%** while policy rates fell. Banks can be slow to cut lending rates *and* slow to raise deposit rates. The MMF industry is the residual claimant on that stickiness — it harvests the yield gap households notice when they open a brokerage cash screen.

## The yield gap that pulled the cash

Year-end 2025 ICI Fact Book commentary puts the average taxable MMF yield near **3.9%** versus about **0.6%** on money-market deposit accounts — a **3.3 percentage-point** gap. Earlier in the hiking cycle the gap was wider still; our estimated path peaks near **4.6 pp** around 2023 as policy rates crested and deposit betas lagged. Even after the first cuts, the gap did not collapse to zero. That is why AUM kept rising into 2026 instead of reversing the moment the Fed pivoted.

The gap is not a mystery of “financial literacy.” It is industrial organization. MMFs compete on yield and same-day liquidity within a regulated wrapper. Banks compete on branch networks, payment rails, FDIC insurance framing, and relationship pricing that often underpays the marginal cash saver. As long as the overnight complex clears above what banks choose to pay on MMDAs and savings, the cash will keep a toehold in fund share classes — even if some dollars eventually rotate into T-bills or short bond ETFs.

Government-fund dominance reinforces the point. Investors did not need to take prime credit risk to earn a competitive cash yield. They could buy government MMFs and still beat the bank quote by hundreds of basis points at the cycle peak.

## Who wins and who is exposed

**Winners:** MMF complexes and the brokerages that distribute them; Treasury and agency markets that absorb government-fund demand; households and CFOs who moved cash and captured the gap. **Exposed:** regional and community banks whose deposit betas stayed low and whose funding mix leaned on non-maturity deposits that proved rate-sensitive once alternatives were one click away; any soft-landing narrative that treats “deposits stable” as proof households are flush when a large cash stock simply relocated.

The exposure is asymmetric. A $15T deposit pile that is flat is still enormous. But *marginal* funding — the next dollar of loan growth — got more expensive when the alternative yield was visible. That is how a 3.3 pp MMDA-vs-MMF gap shows up in loan officer surveys and in net interest margin compression even when headline deposit levels look calm.

Institutional cash managers matter for market plumbing. When institutional MMF assets grow by trillions, overnight repo and Treasury bill markets deepen as absorption valves. When they shrink, the reverse can tighten funding. The 2026 stock is large enough that any future rapid reverse — a sudden deposit-rate war or a flight into duration — would move short-rate markets, not just fund marketing decks.

## Historical context: from COVID cash to hike-era parking

2019 YE MMFs at **$3.63T** were already a mature industry. COVID fiscal and monetary stimulus then flooded bank deposits; MMF totals rose more modestly into 2021 as yields collapsed toward zero and the opportunity cost of leaving cash in a checking account vanished. The regime change was 2022–23: policy rates ripped higher, MMF yields followed within weeks, and bank deposit pricing followed slowly. That is when AUM accelerated — **$4.79T** (2022) → **$5.92T** (2023) → **$6.85T** (2024) → **$7.75T** (2025 YE) → **$7.85T** (Jul 2026 weekly).

The composition shift toward government funds is itself a post-2010 regulatory legacy. Reform after the financial crisis made prime funds less convenient for many investors; government funds became the default institutional cash sleeve. The hike cycle poured gasoline on that already-preferred wrapper. So the 2026 chart is not “speculation returned to prime” — it is “safe cash got paid.”

## What would change the story

A **sustained bank deposit-rate war** that closes the MMDA–MMF gap under 1 pp would slow inflows and could reverse some retail AUM. A **sharp Fed easing cycle** that drives taxable MMF yields toward 1% would shrink the opportunity cost of inertia — cash might stay put in funds out of habit, or rotate into short-duration bond products. A **regulatory shock** to MMF liquidity fees or gates could temporarily push cash back to insured deposits. A **Treasury bill shortage** that compresses government-fund yields relative to bank specials would flip relative pricing. None of those are in the Jul 2026 weekly snapshot — the snapshot still shows a wide gap and a rising stock.

## Caveats and methodology

- **Deposit path points outside May 2025 are estimated** from the FEDS Note narrative and H.8 trends; only the May 2025 ~$15T deposits excl. large time deposits figure is treated as disclosed in that note. MMF totals from ICI weekly and Fact Book year-ends are disclosed.
- **Yield gap history before YE 2025** uses estimated anchors; the **3.9% vs 0.6%** YE 2025 comparison follows ICI Fact Book commentary and should not be read as a daily mark-to-market series.
- **MMF share of the combined pile** depends on the deposit definition (excl. large time). Including large time deposits would shrink the MMF share; the FEDS Note’s definition is the relevant one for substitution analysis.
- **2026 composition** is a mid-year weekly snapshot, not a year-end Fact Book totallevels can move week to week with bill supply and rate expectations.
- **Retail vs institutional** is share-class reporting, not a perfect household-vs-corporate split; some household cash sits in institutional channels via advisers.

## The shareable takeaway

US money market funds hold **$7.85 trillion** — with **government funds at 82%** — and YE 2025 taxable yields still cleared bank money-market deposit accounts by about **3.3 percentage points**. Deposits excl. large time deposits stalled near **$15 trillion** while the MMF share of the combined cash pile climbed into the **low-30s**. The hiking cycle did not just raise loan rates; it relocated a multi-trillion-dollar cash stock into a yield-sensitive wrapper banks were slow to match.

Related reading: US personal saving rate and [credit card APRs vs fed funds](/blog/consumer-finance-markets-research-2026).`,
    category: "Consumer Finance",
    themeId: "consumer-finance-markets",
    imageUrl: "/images/consumer-finance-money-market-funds-vs-deposits-2026-hero.png",
    imageAlt: "Dark navy chart of money market fund assets versus bank deposits",
    publishedAt: "2026-07-31T16:00:00Z",
    featured: true,
    visualization: "money-market-funds-deposits",
    layout: "canvas",
  },
  {
    id: "commercial-aircraft-assembly",
    slug: "commercial-aircraft-final-assembly-2025",
    title: "Charted: Airbus Runs 12 Final-Assembly Lines Across Continents — Boeing’s Stay in the US",
    excerpt: "In 2025 Airbus delivered 793 jets to Boeing’s 600. The industrial map underneath is starker: Airbus spreads 12 FALs across Europe, China, and Alabama — Boeing still finishes commercial jets only in America.",
    content: `Airline headlines obsess over orders, MAX grounding lore, and whether COMAC will “break the duopoly.” The quieter industrial fact is *where the last bolt turns*. Airbus discloses **12 final assembly lines (FALs) at five locations** spanning France, Germany, China, and the United States. Boeing’s commercial FALs — Renton, Everett, Charleston — remain **entirely inside the United States**. In calendar **2025**, that geographic split sat under a delivery scoreboard of **793 Airbus jets versus 600 Boeing**, with COMAC’s C919 still a rounding error at **15** handovers.

Unlike our [global shipbuilding concentration](/blog/global-shipbuilding-gt-delivery-concentration-2026) chart — which maps *gross tonnage* delivered by East Asian yards — this post maps *large commercial jet* final assembly: fewer sites, higher value per unit, and a duopoly that still finishes most of the world’s airliners even as Airbus deliberately diversifies the map.

## Deliveries first: the 2025 scoreboard

| Manufacturer | 2025 deliveries | Share of trio |
| --- | --- | --- |
| Airbus | 793 | 56.4% |
| Boeing | 600 | 42.6% |
| COMAC (C919) | 15 | 1.1% |

FlightGlobal’s year wrap puts Airbus’s book at **1,000 gross orders** and Boeing’s at **1,175** — so Boeing won the *order* year while Airbus won the *delivery* year. That split matters for backlog math and cash conversion; it does not erase the industrial geography beneath both ledgers. Airbus’s mix was dominated by the **A320neo family (607)** — **64% of those were A321neos** — plus **93 A220s**, **57 A350s**, and **36 A330neos**. Boeing’s handovers were **447 737 MAX**, **88 787s**, **35 777Fs**, and **30 767s**, with **777X still at zero** deliveries.

COMAC’s **15** C919s are strategically loud and numerically quiet. They prove a Chinese single-aisle can leave a Shanghai hangar; they do not yet rewrite who finishes the world’s jets.

## The Airbus map: the sun never sets on FALs

Airbus’s own production narrative is blunt: **“the sun never sets on Airbus’ aircraft assembly sites.”** The disclosed footprint is **12 FALs** across:

- **Toulouse, France**A320 family (including the Lagardère hall converted from the A380 line), plus A330 and A350 widebody lines
- **Hamburg, Germany****four** A320 Family FALs, the densest single-aisle campus on Earth
- **Tianjin, China**A320 Family, with a **second FAL inaugurated October 2025**
- **Mobile, Alabama, USA**A320 Family and A220, with a **second A320 FAL also inaugurated October 2025**

That is not tourism. It is industrial statecraft. European political economy still hosts the majority of Airbus FAL *lines* (Toulouse + Hamburg = **8 of 12**). But **one-third of Airbus FAL lines** now sit outside Europe — **two in Tianjin, two in Mobile** — aimed at the two largest airline markets of the 2030s. Airbus says more than **20 manufacturing sites** feed those FALs, and suppliers build roughly **80%** of the aircraft before final assembly. Final assembly is the *visible* chokepoint; the supplier web is the *invisible* one.

The rate target makes the geography urgent: Airbus is driving toward **75 A320 Family jets per month in 2027**. Second lines in Mobile and Tianjin are not branding exercises — they are capacity math for a single-aisle program that already accounts for most of Airbus’s deliveries.

## The Boeing map: three US campuses, zero overseas FALs

Boeing’s commercial geography is the mirror image. **Renton** finishes the 737 MAX. **Everett** remains the widebody / 777 campus and is adding 737 capacity as production recovers. **Charleston** consolidated **787** final assembly after Everett’s Dreamliner line closed. Industry tallies put Boeing near **six FALs** soon expanding further — still **all inside the United States**.

That concentration is a feature and a risk. Feature: one regulatory jurisdiction, one labor-relations theater, shorter political exposure to foreign industrial policy. Risk: every quality escape, strike, or supplier meltdown hits the *only* geography that can finish the jet. When Airbus opens a second line in Tianjin, it is buying political access *and* operational redundancy. When Boeing adds a line in Everett, it is buying rate — still on American soil.

The contrast with [shipbuilding](/blog/global-shipbuilding-gt-delivery-concentration-2026) is instructive. Ships concentrated in China/Korea/Japan because labor cost and steel throughput dominated. Jets concentrate where certification regimes, skilled assembly labor, and political trust in airworthiness authorities dominate. Boeing’s US-only FAL map is a bet that those advantages still outweigh geographic diversification. Airbus’s multi-continent map is a bet that market access and rate require planting hangars where the airlines are.

## Family mix: single-aisle is the industrial center of gravity

Widebody stories sell magazines. Single-aisle lines pay the bills. In 2025, **607 of Airbus’s 793 deliveries** were A320neo-family jets; **447 of Boeing’s 600** were 737 MAX. That is **~76%** and **~75%** single-aisle, respectively. The A321neo’s share inside Airbus’s narrowbody mix (**64%**) is itself a geographic story: longer-range single-aisles cannibalize some thin widebody routes and force every FAL to handle a physically longer aircraft — which is why Airbus adapted **all** its A320 FALs for A321neo production.

Boeing’s **787** deliveries (**88**) and freighter-heavy **777F/767** mix show a different recovery shape: widebody and freighter cash while the MAX rate climbs from the post-grounding valley. **777X at zero** deliveries in 2025 is the hole in that story — a certified-but-not-yet-flowing flagship that keeps Everett’s narrative unfinished.

## Who wins, who is exposed

**Winners of multi-continent FALs:** Airbus’s market access in China and North America; local supplier ecosystems in Alabama and Tianjin; airlines that can take delivery closer to home bases. **Winners of US concentration:** Boeing’s simpler political map; US labor and aerospace-industrial constituencies that keep final assembly domestic. **Exposed:** any OEM whose *rate* aspirations outrun *supplier* readiness — both duopolists still fight engines, interiors, and fuselage quality; COMAC, whose delivery count is still a rounding error against a **1,393-jet** Airbus–Boeing year; and analysts who treat “China builds jets” as equivalent to “China finishes the world’s jets.”

Embraer’s São José dos Campos E-Jet campus reminds us the regional-jet tier has its own geography — important for route structure, not yet a threat to A320/737 FAL economics.

## What would change the story

A **Boeing FAL outside the United States** would be a regime change in industrial strategy, not a footnote. An **Airbus miss on rate-75** would turn the new Mobile and Tianjin halls into underutilized political assets. A **COMAC jump from 15 toward 100+ annual C919s** would still be small versus the duopoly but would start to matter for Chinese domestic replacement of A320/737 slots. A **sustained Boeing delivery lead** without geographic diversification would validate the US-only bet. A **European political shock** that constrained Toulouse/Hamburg output would suddenly make Airbus’s non-European third look like insurance rather than expansion.

## Caveats and methodology

- **FAL counts ≠ deliveries.** A campus can host multiple lines; annual output depends on rate, not just line count.
- **Manufacturer disclosures differ in granularity.** Airbus publishes a clean “12 FALs / five locations” framing; Boeing site descriptions are program-centricour Boeing line tallies are campus-level approximations consistent with public reporting of ~six commercial FALs.
- **2025 delivery figures** follow FlightGlobal’s commercial wrap and may include military/VIP conversion footnotes in source tableswe use the published program totals as stated.
- **A320 monthly rate path** before the **2027 target of 75** uses approximate ramp waypoints; only the target is a hard Airbus disclosure in this module.
- **Embraer** appears on the site map for geographic completeness; we do not rank an Embraer delivery total in the OEM bars without a matching FlightGlobal wrap line.

## The shareable takeaway

Airbus finishes jets on a **four-country, 12-line** map that now puts **one-third of its FAL lines** in China and the US. Boeing still finishes commercial jets **only in America** — and in 2025 still delivered **600** of them against Airbus’s **793**. The duopoly remains intact on volumes. On *industrial geography*, it has already split in two.

Related reading: [Global shipbuilding concentration](/blog/global-shipbuilding-gt-delivery-concentration-2026) and [China’s industrial robot installations](/blog/industrial-robotics-research-2026).`,
    category: "Industry",
    themeId: "heavy-industrial-capacity",
    imageUrl: "/images/industry-commercial-aircraft-final-assembly-2025-hero.png",
    imageAlt:
      "Dark navy cinematic map of Airbus and Boeing commercial aircraft final-assembly sites worldwide",
    publishedAt: "2026-07-31T15:30:00Z",
    featured: true,
    visualization: "commercial-aircraft-assembly",
    layout: "default",
  },
  {
    id: "ai-capex-intensity-research-2026",
    slug: "ai-capex-intensity-research-2026",
    title: "Charted: Oracle's Capital Spending Is Now Bigger Than Its Revenue",
    excerpt:
      "In the latest twelve months, capital spending reached 121% of revenue at Oracle and 43% at Meta. Five companies compared with fiscal 2020.",
    content: `Oracle spent **$94 billion** on property and equipment in the year to November 2026 and took in **$78 billion** of revenue. Its capital spending was **121%** of sales. In fiscal 2020 it was 4%.

## The latest twelve months

Capital intensity is capital spending divided by revenue. The last column is what was left of operating cash flow after that spending, also as a share of revenue.

| Company | Capital spending | Revenue | Intensity | In fiscal 2020 | Free cash flow margin |
| --- | ---: | ---: | ---: | ---: | ---: |
| Oracle | $94B | $78B | 121% | 4% | -56% |
| Meta | $104B | $242B | 43% | 18% | 12% |
| Microsoft | $136B | $346B | 39% | 11% | 17% |
| Alphabet | $160B | $471B | 34% | 12% | 4% |
| Amazon | $215B | $798B | 27% | 10% | -6% |

The twelve months end on 30 September 2026, except Oracle's, which end on 30 November. The other four spent between 27 and 43 cents of every revenue dollar on property and equipment. Microsoft kept the widest free cash flow margin, at 17%. Alphabet's was 4%, and Amazon and Oracle spent more than their operations brought in.

## How it got here

| Company | FY2020 | FY2021 | FY2022 | FY2023 | FY2024 | FY2025 | FY2026 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Microsoft | 11% | 12% | 12% | 13% | 18% | 23% | 35% |
| Alphabet | 12% | 10% | 11% | 10% | 15% | 23% | not yet filed |
| Amazon | 10% | 13% | 12% | 9% | 13% | 18% | not yet filed |
| Meta | 18% | 16% | 27% | 20% | 23% | 35% | not yet filed |
| Oracle | 4% | 5% | 11% | 17% | 13% | 37% | 83% |

These are each company's own fiscal years, which do not line up: Microsoft's ends in June, Oracle's in May and the others in December. These figures cover all capital spending, not only AI. Amazon's includes warehouses and logistics.

A ratio this far above its own history does not show whether the spending will pay off. It shows how much new revenue would be needed to bring the ratio back down at the same level of spending. The dollar amounts are charted in [quarterly capital spending for the same five companies](/blog/ai-capex-spend-research-2026).

## Sources

SEC EDGAR filings of [Microsoft](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=789019), [Alphabet](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1652044), [Amazon](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1018724), [Meta](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1326801) and [Oracle](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1341439); [Oracle revenue history](https://stockanalysis.com/stocks/orcl/revenue/) from stockanalysis.com.

**Rewritten December 23, 2026:** an earlier version of this article had many wrong figures, including free cash flow margins that did not follow from any filing and a positive margin for Oracle in a year when it was negative. It also compared the companies with industry benchmarks we could not source. It has been rebuilt from filings.`,
    category: "Finance",
    imageUrl: "/images/finance-ai-capex-intensity-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of capital spending as a share of revenue at five technology companies",
    publishedAt: "2026-07-31T11:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ai-capex-intensity-research-2026",
    layout: "default",
  },
  {
    id: "ai-capex-spend-research-2026",
    slug: "ai-capex-spend-research-2026",
    title: "Charted: Five Tech Giants Spent $560B on Capital Projects in Nine Months",
    excerpt:
      "Amazon, Microsoft, Alphabet, Meta and Oracle paid $560B for property and equipment from January through September 2026, about double the $281B of a year earlier, according to their SEC filings.",
    content: `Amazon, Microsoft, Alphabet, Meta and Oracle paid **$560B** for property and equipment from January through September 2026. In the same nine months of 2025 they paid **$281B**. The new total is already larger than the $412B the five spent in all of 2025.

Every figure here comes from the companies' own quarterly and annual reports to the Securities and Exchange Commission. It is money that has been spent, not guidance or an analyst forecast.

## Quarter by quarter

The five spent $37B in the first quarter of 2023 and **$230B** in the third quarter of 2026, more than six times as much. A year earlier, the third-quarter figure was $106B. Over the four quarters to September 2026 the total was **$691B**.

## Company by company

| Company | 2023 | 2024 | 2025 | Jan–Sep 2025 | Jan–Sep 2026 | Change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Amazon | $53B | $83B | $132B | $92B | $176B | +90% |
| Microsoft | $35B | $56B | $83B | $53B | $106B | +99% |
| Alphabet | $32B | $53B | $91B | $64B | $132B | +107% |
| Meta | $27B | $37B | $70B | $48B | $83B | +72% |
| Oracle | $7B | $11B | $35B | $23B | $64B | +171% |
| **Five together** | **$154B** | **$239B** | **$412B** | **$281B** | **$560B** | **+100%** |

Amazon is the largest, at 31% of the 2026 total. Oracle grew fastest, up 171% on a year earlier, and Meta grew slowest, up 72%. Oracle has since reported the quarter that ended November 30, 2026: $31B, which is not included above.

## What these numbers do and do not measure

- **The whole company, not only AI.** The filings do not split AI from other spending. Amazon's figure, for example, also covers its warehouses and delivery network.
- **Cash paid for property and equipment.** Assets acquired through finance leases are not in this line, so the total understates the capacity some companies are adding.
- **Before offsets.** Proceeds from sales of equipment and incentives are not subtracted.
- **Calendar quarters.** Microsoft's fiscal year ends in June; its quarters line up with the calendar and are regrouped here. Oracle's quarters end a month early (February, May, August, November) and are placed in the calendar quarter that holds their middle.
- **Differenced quarters.** Companies report year-to-date totals, so each quarter is one filing's total minus the previous one.

Spending money is not the same as switching on capacity. Our [global AI data center build tracker](/blog/global-ai-data-center-build-tracker) looks at that gap. This article is not investment advice.

## Sources

SEC EDGAR XBRL data for Amazon (PaymentsToAcquireProductiveAssets) and for Microsoft, Alphabet, Meta and Oracle (PaymentsToAcquirePropertyPlantAndEquipment), retrieved December 23, 2026.

**Rewritten December 23, 2026:** an earlier version of this article labeled 2025 figures as actual that did not match the companies' filings (Amazon was shown as $104B; it filed $132B), and charted 2027 and 2028 amounts for each company with no traceable source. It has been replaced with filed figures only.`,
    category: "Finance",
    imageUrl: "/images/finance-ai-capex-spend-research-2026-v2-hero.png",
    imageAlt:
      "Bar chart of capital spending by five technology companies, January to September: $281B in 2025 and $560B in 2026",
    publishedAt: "2026-07-31T12:00:00Z",
    updatedAt: "2026-12-23T00:00:00Z",
    featured: true,
    visualization: "ai-capex-spend-research-2026",
  },
  {
    id: "global-remittance-corridors",
    slug: "global-remittance-corridors-2026",
    title:
      "Charted: US→Mexico Moves $52B — the World's Largest Remittance Corridor",
    excerpt:
      "KNOMAD's bilateral matrix puts US→Mexico at ~$52B, ahead of UAE→India ($20B). Country totals tell another story: India takes $129B of $685B LMIC remittances in 2024.",
    content: `## The corridor answer first

Ask which **country pair** moves the most remittance dollars and the World Bank / KNOMAD bilateral remittance matrix gives a clear answer: **United States → Mexico at about $52 billion** (2021 model estimate). That single pipe is larger than the next Gulf corridor into India (**UAE → India ~$20 billion**) and larger than **Saudi Arabia → India (~$13 billion)** or **US → Philippines (~$15 billion)**.

Those corridor estimates allocate each recipient's recorded inflows across source countries using migrant stocks and PPP-adjusted incomes — the Ratha–Shaw methodology — not SWIFT wire counts. Treat them as **disclosed model estimates**, not transaction ledgers. Still, the ranking is stable enough to answer the core question: the densest dollar corridor on the planet runs from the US labor market into Mexico.

Country **totals** tell a different story. Officially recorded remittances to low- and middle-income countries (LMICs) are expected to reach **$685 billion** in **2024**, per the World Bank's Migration and Development Brief 41. India has been the **largest recipient since 2008** and is projected at **$129 billion** — roughly **19%** of all LMIC inflows — more than Mexico (**$68 billion**) and the Philippines (**$40 billion**) combined.

## India's $129 billion country anchor

Growth reaccelerated to **5.8%** after a sluggish **1.2%** in 2023. That rebound matters because remittances to LMICs now exceed **FDI (~$470 billion)** and more than triple **ODA (~$210 billion)** in the same Brief 41 comparisons. Diaspora cash is not a side story in global macro; it is one of the largest cross-border capital flows on Earth.

China (**$48 billion**) and Pakistan (**$33 billion**) round out the top five recipients. Dollar volume is Gulf-and-US-skewed: skilled and semi-skilled migration into OECD labor markets plus long-standing South Asian diasporas in the Middle East. For a parallel view of how India's scale shows up in aggregate growth — not just remittance receipts — see our [China–US–India GDP comparison](/blog/china-us-india-gdp-30-years).

## Two leaderboards: dollars vs dependence

The top-recipient chart is not the vulnerability chart. World Bank figure 2 in Brief 41 ranks countries where remittances dominate national output:

| Country | 2024 inflow (est.) | Share of LMIC total | Remittances / GDP |
|---------|-------------------|---------------------|-------------------|
| India | $129B | 18.8% | modest (large economy) |
| Mexico | $68B | 9.9% | ~4% |
| China | $48B | 7.0% | low |
| Philippines | $40B | 5.8% | ~8% |
| Pakistan | $33B | 4.8% | ~6% |
| Tajikistan | small | — | **45%** |
| Tonga | tiny | — | **38%** |
| Nicaragua | small | — | **27%** |

**Tajikistan** tops the dependence list at **45% of GDP** — remittances effectively fund the current account and buffer fiscal gaps. **Tonga** (**38%**) and **Nicaragua** (**27%**) follow. Lebanon also hits **27%**, overlapping humanitarian stress with remittance reliance. A shock to Gulf payrolls or a US downturn hits Tajikistan and Tonga differently than it hits India: the dollar loss is smaller, but the macro share is existential.

The scatter panel in the dashboard makes the split visual: India and Mexico sit far right on dollar volume with modest GDP shares; Tajikistan and Tonga sit high on the dependence axis with tiny absolute inflows.

## Bilateral corridors — where money actually moves

Aggregate country totals hide the pipes. Filter the corridor chart by **US only** or **Gulf only** and the structure jumps out:

- **US → Mexico ~$52B** — largest bilateral corridor globally in the 2021 KNOMAD matrix
- **UAE → India ~$20B** — GCC corridor; dirham–rupee interlinks later boosted formalization
- **US → Philippines ~$14.8B** — roughly 40% of Philippines receipts in earlier Brief commentary
- **Saudi Arabia → India ~$13B** — second Gulf pipe into South Asia
- **US → India ~$6B** (KNOMAD 2021) — **understates** recent RBI source-mix data where the US share of India's inflows rose sharply

Corridor analysis matters for policy: payment-system interlinks, migration enforcement at the US southern border (which also affects transit-country flows through Mexico and Guatemala), and Gulf visa rules all move bilateral splits faster than headline recipient totals. Remittance Prices Worldwide still shows average sending costs above the SDG **3%** target — high bank fees push informal channels, which Brief 41 reminds us means **true flows exceed official $685 billion**.

## Regional growth in 2024

Brief 41 regional growth rates show **South Asia leading at 11.8%** — driven by India, Pakistan, and Bangladesh — after **5.2%** growth in 2023. **Middle East and Africa** combined rebounded an estimated **5.4%** after Egypt's 2023 slump. Latin America benefits from a strong US job market for migrant workers but slowed from **7.5%** to roughly **4.8%**. Europe and Central Asia post moderate gains as Ukrainian displacement and Russian corridor flows evolve.

Stacked regional history clarifies the base: South Asia climbed from **$115 billion** in 2019 to an estimated **$199 billion** in 2024. Latin America and the Caribbean rose from **$96 billion** to **~$152 billion** — US labor demand shows up here. East Asia and Pacific totals look flatter in dollar terms because China's large inflow share has stagnated or fallen in some years while the Philippines grows steadily.

That regional resilience sits beside a different macro story in our [deflationary-growth economies](/blog/deflationary-growth-economies-2025) piece: remittance-heavy LMICs can keep consuming even when local price signals and investment cycles weaken.

## Remittances vs FDI and aid — the scale comparison

LMIC remittances at **$685 billion** exceed **FDI (~$470 billion)** and **ODA (~$210 billion)** in 2024 World Bank comparisons. That ordering is not new, but the 2024 rebound underscores resilience: remittances are often counter-cyclical for families (workers send more when home-country conditions worsen) while FDI retreats when risk premia rise.

For fiscal planners, the implication is blunt: diaspora transfers finance consumption, housing, and local investment in ways aid cannot match at scale — but they are **private, volatile, and poorly captured** in quarterly GDP nowcasts. They do not appear on a single government's balance sheet the way aid does.

## Who wins, who is exposed, and what could change the story

**Winners in 2024:** India's formal-channel share rises with payment digitization and Gulf interlinks; Mexico and Central America capture US labor-market strength; Philippines OFW remittances hold despite tourism recovery competing for foreign exchange.

**Exposed:** High GDP-share economies (Tajikistan, Tonga, Nicaragua, Lebanon, Samoa) face asymmetric risk — a 10% drop in inflows can mean a 4–5 point GDP hit. Pakistan and Egypt sit between scale and stress: large recipient totals with recurring current-account pressure.

**Migration politics:** US border policy affects not only US-bound flows but **transit remittances** through Mexico and Guatemala (Brief 41 notes migrant passage from Cuba, Haiti, Venezuela, and others). EU and UK corridors into India gained share in RBI data even as Gulf shares moderated — a diversification trend worth watching.

Remittances sit beside our [refugee hosting burden](/blog/global-refugee-hosting-burden-2024) map — who physically hosts displaced populations. Refugees and labor migrants are different legal categories, but both reshape cross-border money flows. Hosting burden is a stock of people; remittance corridors are a flow of dollars that follow diaspora networks, sometimes years after the initial move.

## Caveats

- **Official vs true flows:** Brief 41 states informal channels mean actual remittances exceed recorded **$685 billion** — magnitude unknown
- **Bilateral corridors are modeled:** KNOMAD 2021 splits use migrant-stock allocation; they are **not** SWIFT-level bilateral reporting and can understate fast-shifting US→India shares
- **2024 figures are estimates (e):** December 2024 Brief projections may revise when balance-of-payments data settle
- **Regional 2024 splits:** Sub-regional totals in our dashboard are scaled from 2023 disclosed bases using published growth rates — not separately disclosed line items
- **GDP-share and inflow leaders use different country sets:** Tajikistan's 45% is not comparable to India's $129B without per-capita context
- **China inclusion:** China is an upper-middle-income economy in World Bank groupings; LMIC totals exclude high-income recipients by definition

## Methodology

Primary source: World Bank Migration and Development Brief 41 (December 2024) blog and tables — LMIC total, top-five recipients, GDP-share leaders, regional growth rates. Historical regional totals through 2023 from Brief 40. Bilateral corridors from KNOMAD bilateral remittance matrix (2021), World Bank People Move blog (December 2022). FDI/ODA comparison figures from Brief 41 narrative.

**Unlike our electricity generation mix map, this post tracks people-linked money flows — not physical power systems.**`,
    category: "Global Systems",
    themeId: "demographic-cash-flows",
    imageUrl: "/images/global-systems-global-remittance-corridors-2026-hero.png",
    imageAlt:
      "Dark navy visualization of global remittance corridors highlighting the US→Mexico $52B top corridor and India as the $129B largest recipient",
    publishedAt: "2026-07-31T10:00:00Z",
    featured: true,
    visualization: "global-remittance-corridors",
    layout: "default",
  },
  {
    id: "phosphate-fertilizer-export",
    slug: "phosphate-fertilizer-export-dependence-2026",
    title:
      "Charted: Morocco, China, and Saudi Arabia Control 67% of Phosphate Fertilizer Exports",
    excerpt:
      "Processed phosphate fertilizers — not just rock — are a seaborne chokepoint. TFI puts Morocco, China, and Saudi Arabia at 67% of MAP/DAP/TSP exports; add Russia and the top four clear ~82%. India's, Kenya's, and Brazil's DAP origins show which food systems sit downstream.",
    content: `## The nutrient that has to arrive on a ship

Phosphorus has no agricultural substitute. Farmers can stretch nitrogen with better timing and they can recycle some organic matter, but commercial grain systems still depend on **processed phosphate fertilizers** — chiefly **monoammonium phosphate (MAP)**, **diammonium phosphate (DAP)**, and **triple superphosphate (TSP)** — to replace what each harvest removes from soil. More than half of those finished products enter international trade. That is the chokepoint this post maps: **who exports the bags**, not who digs the rock.

USGS mine and reserve tables show a related split: Morocco owns the geologic inventory, while China digs the most rock. This dashboard answers a different question — **which food systems depend on a short list of phosphate fertilizer exporters** — with shares from The Fertilizer Institute (TFI), corridor evidence from IFPRI, and trade-context from FAO and UN Comtrade patterns.

## Top-3 exporter share: 67%

TFI's 2025 phosphorus brief ranks **22 exporting countries** for processed phosphates and finds a brutal concentration at the top:

| Rank | Exporter | Export share | Production share |
|---|---|---:|---:|
| 1 | Morocco | **30%** | 14% |
| 2 | China | **21%** | 44% |
| 3 | Saudi Arabia | **16%** | 9% |
| 4 | Russia | 15% | 9% |
| 5 | United States | 4% | 8% |
| — | Other | 14% | 16% |

**Morocco + China + Saudi Arabia = 67% of world exports.** Add Russia and the **top four reach about 82%** — the same ballpark IFPRI cites when it says China, Morocco, Russia, and Saudi Arabia constitute roughly **80% of global DAP and MAP exports**. Production is also tight: TFI puts the **top five producers above 80%** of MAP/DAP/TSP output among roughly **30 producing countries**, with **China alone at 44%**.

The scatter and gap charts above make the asymmetry visible. **China produces far more than it exports** — a food-security state that keeps nutrient tons at home when domestic rice and maize affordability stays tight. **Morocco and Saudi Arabia export well above their production shares** — they are the seaborne swing suppliers when Chinese licensing bites.

## China closed the tap; the rest did not refill it

IFPRI's March 2025 review is blunt about the 2021–2024 shock path. China exported an average of about **9 million metric tons** of ammoniated phosphates in 2019–2020, hit a record **10 Mt in 2021**, then used export restrictions and licensing to prioritize the domestic market. By **2024**, Chinese exports were only **6.6 Mt** — roughly a **one-third cut** from the peak.

Russia and Saudi Arabia were already near capacity; IFPRI expects little volume relief until new plants arrive around **2027–2028**. Morocco raised exports after 2022, but gradually, and diverted more of its processed mix into **TSP**, which many DAP/MAP-habituated farmers treat as a second-best product. The stacked area in the dashboard shows the shape of that story: China's band shrinks after 2021; peers inch up without restoring the old seaborne surplus.

FAO's fertilizer focus note puts global phosphate trade near **30.4 Mt in 2023** — a rebound of about 1 Mt year-over-year, yet still **more than 4 Mt below 2021**. TFI adds that **2024 processed-phosphate exports were about 7% below 2021** even though **global production exceeded 2021 by roughly 4%**. Tons were made. They were not all allowed onto the water.

## Which food systems sit downstream

Export concentration becomes a food-system risk only when importers cannot diversify origins. IFPRI's corridor work shows how thin that diversification often is:

- **India (2023 DAP):** China about **39%**, Saudi Arabia ~18%, Morocco ~13%, Russia ~10%. China's share of Indian DAP swung from **19% in 2022 to 39% in 2023** as licensing eased — proof that New Delhi's planting calendar still tracks Beijing's permit desk.
- **Brazil (2023 DAP):** a more plural mix, but still dominated by Morocco, Russia, and China (China alone ~**20%**, down from 27% in 2021 and up from 14% in 2022). Stocks looked healthier than in South Asia, yet much of the inventory was high-priced material that deterred farmer purchases.
- **Kenya (2023 DAP):** a **two-origin market** — Saudi Arabia **83%**, Morocco **17%**. Russia held an 11% share in 2021 and then disappeared. That is not a contestable commodity market; it is a bilateral logistics relationship.
- **European Union:** Morocco remains the primary origin, with Russia still material because fertilizers were exempted from EU sanctions — a political carve-out that keeps European phosphorus exposed to a sanctioned-state exporter.

Toggle the **Food-system importers** lens above to see origin donuts and single-origin dominance bars. The pattern repeats: large agrarian importers do not face "the world phosphate market." They face **two to four state-linked supply systems**.

## Rock chokepoint vs fertilizer chokepoint

Readers who know the USGS rock table sometimes assume fertilizer trade mirrors mine ranks. It does not. China's **44% production / 21% export** split is the clearest proof: the largest processor can starve the seaborne market while still running plants. Morocco's **14% production / 30% export** split is the mirror: OCP's integrated system is built to ship. Saudi Arabia punches similarly above its production weight.

 Rock reserves answer "who owns the century." Fertilizer exports answer "who can cancel next season's application rates in India, Kenya, or Bangladesh." The same molecule; different binding constraint.

For another physical chokepoint with a dig-versus-process split, see [copper mine vs refinery geography](/blog/copper-mine-vs-refinery-geography-2026). For a one-country mine monopoly in battery anodes, see [natural graphite](/blog/natural-graphite-mine-concentration-2024). Phosphate fertilizer is closer to copper's midstream logic than to graphite's mine monopoly — except the "midstream" here is acidulation and ammoniation of rock into MAP/DAP, and the customers are food systems rather than cable mills.

## Prices, affordability, and the slow yield risk

All fertilizer prices fell from 2022 peaks, but IFPRI notes phosphate remains roughly **double** early-2020 levels while urea is closer to **1.5×**. Affordability — phosphate cost relative to crop prices — deteriorated because crop prices retreated faster than phosphate. IFA's November 2024 update revised phosphate demand growth down for 2024–2025 versus earlier forecasts.

The failure mode is slow. Skipping nitrogen shows up in the next harvest. Skipping phosphate can look fine for a season or two because soils buffer phosphorus — until they do not. IFPRI flags historical-low stocks in major markets by end-2024 and DAP scarcity protests during Indian sowing windows. Sub-Saharan application rates start low; Kenya still saw phosphate use contract about **42%** over 2020–2022. The global calorie system can absorb a one-year skim. A multi-year skim is how you bake lower yields into food prices.

## Who is exposed, who benefits, what would change the story

**Exposed:** South Asian and East African DAP buyers with two-to-four origin lists; any importer that treated 2019–2020 Chinese export volumes as a permanent feature of the market; US growers facing AD/CVD duties on Moroccan and Russian phosphates since 2019 that shifted imports toward costlier origins while domestic Florida plants took hurricane hits.

**Relative beneficiaries under current geography:** Morocco/OCP as the scalable seaborne alternative; Saudi and Russian exporters running near capacity into a short market; traders who can arbitrate TSP versus DAP acceptance.

**What would change the story:** Chinese licensing that returns exports toward the **9–10 Mt** band; greenfield capacity in Saudi Arabia, Morocco, and elsewhere that IFPRI dates to **2027–2028**; a lasting shift in farmer acceptance of TSP/NPKs; or phosphorus recycling at a scale that actually dents primary MAP/DAP demand — still small relative to tens of millions of nutrient tons.

## Caveats

- **Export and production shares are TFI aggregates for MAP/DAP/TSP**, not USGS phosphate-rock mine shares; do not mix the two tables.
- **China export Mt figures are IFPRI-reported ammoniated phosphate exports**; product definitions can differ slightly from TFI share denominators.
- **Importer corridor percentages** are IFPRI DAP-origin shares for cited years; Bangladesh is an illustrative South Asian pattern, not a primary IFPRI table reprint.
- **Stacked volume history** anchors IFPRI's China 10→6.6 Mt path and interpolates peer volumes for visualization — treat peer Mt as approximate, not customs microdata.
- **UN Comtrade HS codes** for phosphatic fertilizers fragment across DAP, MAP, and other headings; we use secondary research syntheses rather than a raw Comtrade scrape for headline shares.
- **Western Sahara / Morocco** reporting conventions in rock statistics can differ from fertilizer-brand export statistics; TFI exporter shares follow commercial trade practice.

## Methodology

Headline top-3 and top-4 export shares and production shares: TFI Phosphorus/phosphate one-pager (2025). China export volumes 2019–2024 and qualitative capacity notes: IFPRI (March 2025). Importer DAP origin shares for India, Brazil, Kenya, and EU context: IFPRI fertilizer-trade analyses (2021–2023 updates). Global phosphate trade tonnage: FAO Focus on Fertilizers. Dashboard gaps and scatter positions are derived from the disclosed TFI share pairs. This post is about **processed fertilizer trade dependence**; rock geology remains covered in the linked USGS-based companion.

**Unlike our helium supply concentration map — a two-country industrial-gas bottleneck — phosphate fertilizer exports are a four-country food-system bottleneck whose binding constraint is often an export license, not a depleted mine.**`,
    category: "Global Systems",
    themeId: "chokepoint-commodities",
    imageUrl:
      "/images/global-systems-phosphate-fertilizer-export-dependence-2026-hero.png",
    imageAlt:
      "Dark navy data-viz hero of phosphate fertilizer export routes dominated by Morocco, China, and Saudi Arabia with a 67% top-3 callout",
    publishedAt: "2026-07-31T10:00:00Z",
    featured: true,
    visualization: "phosphate-fertilizer-export",
    layout: "default",
  },
  {
    id: "billion-dollar-disasters",
    slug: "us-billion-dollar-weather-disasters-2026",
    title: "Charted: US Billion-Dollar Disasters Now Cost $149B a Year — and the Increments Keep Growing",
    excerpt:
      "NOAA’s CPI-adjusted ledger shows annual US billion-dollar disaster costs averaging $149.3B in 2020–24 — 6.8× the 1980s — while decade-to-decade cost increments keep widening.",
    content: `## The inflation-adjusted total is the right headline

Everyone remembers the year a hurricane breaks the damage record. Fewer people ask whether **normalized** disaster cost is still accelerating after you strip out general inflation — and after you scale by the size of the economy.

NOAA NCEI’s Billion-Dollar Weather and Climate Disasters series answers the first half cleanly. All costs are **CPI-adjusted to 2024 dollars**. On that yardstick, the **2020–2024** average is **$149.3 billion per year** in direct damages from events that individually clear **$1 billion**. In the **1980s** the average was **$22.0 billion**. That is a **6.8×** jump in the annual CPI total — not a media-cycle illusion.

Event frequency moved in parallel: **23.0** billion-dollar disasters per year in 2020–24 versus **3.3** in the 1980s (**~7×**). Over the full **1980–2024** window NOAA counts **403** such events and **$2.915 trillion** in cumulative CPI-adjusted cost.

**Unlike our [electricity generation mix](/blog/global-electricity-generation-mix-2024) map, this post is not about how grids are fueled — it is about the rising damage ledger those grids, coasts, and floodplains keep paying.**

## Acceleration means first differences, not just levels

A level can be high without still accelerating. The sharper test is whether the **decade-to-decade increment** in annual cost keeps getting larger.

| Step | Change in cost / year (2024$) |
|------|-------------------------------|
| 1980s → 1990s | **+$11.5B** |
| 1990s → 2000s | **+$28.7B** |
| 2000s → 2010s | **+$37.3B** |
| 2010s → 2020–24 | **+$49.8B** |

Each step’s increment is larger than the last. That is the acceleration signal in the official ledger: not merely “costs are high,” but “the climb itself is steepening.” The **2010s** already averaged **$99.5B/year**; the partial **2020–24** decade is running **$149.3B/year** — and the **2022–24** three-year average is even hotter at **$153.9B/year**.

Frequency tells the same story at the count level. The US has now posted **14 consecutive years** (2011–2024) with **10 or more** billion-dollar events. Over the last ten years (**2015–2024**), NOAA’s Climate.gov wrap counts **190** separate billion-dollar disasters and roughly **$1.4 trillion** in damage.

## 2024: second-most events, fourth-costliest year

**2024** logged **27** billion-dollar disasters and **$182.7 billion** in CPI-adjusted damage — second only to **2023’s record 28 events**, and fourth on the cost ranking behind **2017** ($395.9B), **2005** ($268.5B), and **2022** ($183.6B). Fatalities tied to these events reached **568**, among the higher years in the 45-year record.

Severe storms dominated the **count** (17 of 27 when tornado outbreaks and hail/wind events are grouped with the broader severe-weather category in Climate.gov’s narrative). Hurricanes dominated the **bill**: Helene (~$78.7B) and Milton ($34.3B) alone topped **$100B** across the Southeast in roughly two weeks. Beryl added another **$7.2B**; a May tornado outbreak added **$6.6B**.

That split matters for adaptation economics. A year can look “busy” on the event counter because localized severe storms keep clearing the $1B threshold, while the fiscal and insurance shock still concentrates in a handful of tropical cyclones.

## Count vs dollars: two different hazard regimes

Over **1980–2024**, **severe storms** lead event counts (**203**) but average only about **$2.5B** each. **Tropical cyclones** are rarer (**67**) yet average about **$23B** and account for roughly **$1.54 trillion** of cumulative cost — more than triple severe-storm dollar totals. Drought (~$368B cumulative), inland flooding (~$203B), wildfire (~$148B), and winter storms (~$104B) fill out the ledger.

So “is disaster risk rising?” depends on which series you watch:

- **Frequency:** severe storms are the volume engine pushing more years over the artificial $1B line.
- **Severity of the bill:** hurricanes still write the largest checks.
- **Human cost:** tropical cyclones also lead cumulative deaths in the NOAA table, with drought/heat close behind.

For insurers, municipalities, and federal disaster budgets, the practical implication is portfolio-shaped: many mid-size convective losses plus fat-tailed hurricane years — not a single smooth trend line.

## GDP normalization softens the story — it does not erase it

CPI adjustment removes general inflation. It does **not** remove the fact that the US economy and capital stock are much larger than in 1980. Dividing decade average disaster cost by a BEA nominal-GDP midpoint is a rough second normalization:

| Period | Cost / year (2024$) | ≈ GDP midpoint | Cost share of GDP |
|--------|---------------------|----------------|-------------------|
| 1980s | $22.0B | ~$4.3T | **0.51%** |
| 1990s | $33.5B | ~$7.6T | **0.44%** |
| 2000s | $62.2B | ~$13.1T | **0.48%** |
| 2010s | $99.5B | ~$18.2T | **0.55%** |
| 2020–24 | $149.3B | ~$25.7T | **0.58%** |

On this yardstick the rise is real but slower than the raw CPI multiple: from about **half a percent of GDP** in the 1980s to a bit under **0.6%** in 2020–24. Spike years still puncture the average — **2017** alone was on the order of **2% of that year’s GDP** when Harvey, Irma, and Maria stacked.

Climate.gov’s per-capita framing is harsher than the GDP share: five-year-average disaster cost per US resident rose from roughly **$150** in the early 2000s to above **$400** by the late 2010s and has stayed elevated. Population growth alone does not absorb the CPI-adjusted climb.

Readers tracking fiscal pressure from another angle may want our [US industrial subsidies vs tariffs](/blog/us-industrial-subsidies-vs-tariffs-30-years) piece — adaptation and disaster outlays compete in the same long-run budget with industrial policy, interest, and tax expenditures.

## Who is exposed — and what would change the story

Exposure concentrates where people and property keep filling hazard zones: Gulf and Atlantic hurricane coasts (Florida’s cumulative cost leads the state map at roughly **$450B** since 1980; Texas is close behind on both cost and event count), inland floodplains, and the Western wildland–urban interface. NOAA is explicit that rising losses mix **exposure** (more assets in harm’s way), **vulnerability** (how we build and insure), and **climate-driven extremes**. This post does **not** attribute shares among those drivers; attribution science and building-code studies sit outside the NCEI ledger.

The interactive dashboard above is built to stress-test the acceleration claim: toggle the rolling average between **CPI dollars**, **event counts**, and **GDP share**, and switch the window between **5** and **10** years. CPI dollars and counts rise steeply; GDP share rises more slowly — which is exactly why “normalized” needs a definition before the headline.

What would change the story:

- A sustained multi-year stretch back toward the long-run **9.0 events / $64.8B** averages without a compensating mega-hurricane year.
- Material downward revisions to 2020–24 costs as claims settle the other way (historically revisions more often rise).
- A GDP boom that outruns CPI-adjusted losses enough to push the cost/GDP share back toward 1990s levels even if dollar losses stay high.

None of those is visible in the January 2025 Climate.gov update. The working conclusion: **yes — inflation-adjusted annual totals are still accelerating on a decade-difference basis**, while GDP-normalized shares are elevated and slowly rising rather than exploding.

## Caveats and methodology

- **Threshold artifact:** Events just under $1B (2024$) are excluded; 57 older events crossed the line only after CPI adjustment.
- **Partial decade:** 2020–24 is five years, not ten — comparisons use per-year averages.
- **Cost revisions:** 2024 totals (analysis through early January 2025) can still rise as claims data settle.
- **GDP shares are estimated:** NOAA costs are disclosed; dividing by BEA nominal GDP midpoints is our normalization, not an NCEI field.
- **No driver split:** The series does not isolate climate change vs exposure vs vulnerability.
- **Direct damages only:** Broader macroeconomic and health costs are out of scope.

**Primary sources:** [NOAA NCEI Billion-Dollar Disasters](https://www.ncei.noaa.gov/access/billions/) and [Climate.gov’s 2024 wrap-up](https://www.climate.gov/news-features/blogs/beyond-data/2024-active-year-us-billion-dollar-weather-and-climate-disasters); GDP context from [BEA](https://www.bea.gov/data/gdp/gross-domestic-product).

**Unlike our [Goldman Sachs AI capex](/blog/goldman-sachs-ai-capex-chips-data-centers-2027-2028) scenario stack, this post tracks realized weather losses — not forward infrastructure spend.**`,
    category: "Energy",
    themeId: "adaptation-economics",
    imageUrl: "/images/energy-us-billion-dollar-weather-disasters-2026-hero.png",
    imageAlt:
      "Dark navy data visualization of rising US billion-dollar weather disaster bars morphing into storm systems with $149B/yr callout",
    publishedAt: "2026-07-31T11:20:00.000Z",
    featured: true,
    visualization: "billion-dollar-disasters",
    layout: "fullscreen",
  },
  {
    id: "social-security-trust-fund",
    slug: "us-social-security-trust-fund-depletion-path-2026",
    title: "Charted: Social Security Reserves Hit Zero in 2034 — One Year Sooner",
    excerpt:
      "SSA’s 2025 Trustees Report projects combined OASDI reserves deplete in 2034 with only 81% of scheduled benefits payable — OASI alone runs dry in 2033 at 77%.",
    content: `## The clock moved up again

The Social Security Board of Trustees released its **2025 annual report** on June 18. The headline number for policymakers and retirees alike is unchanged in shape but worse in timing: the **combined Old-Age, Survivors, and Disability Insurance (OASDI) trust funds** are projected to become **depleted in 2034** — **one year earlier** than in the 2024 report.

At depletion, continuing dedicated tax revenue would cover only **81%** of scheduled benefits. That is not a forecast of a total program shutdown. Payroll taxes, taxation of benefits, and other statutory income keep flowing. What stops is the ability to redeem the **$2.72 trillion** in accumulated reserves — special-issue Treasury securities built up over decades — to fill the gap between income and cost.

## Two funds, one combined story

Social Security is legally **two separate trust funds**:

| Fund | Role | Reserves end-2024 | Depletion (intermediate) | Payable at depletion |
|------|------|-------------------|--------------------------|----------------------|
| **OASI** | Retirement & survivors | $2,538B | **2033** (Q1) | **77%** |
| **DI** | Disability | $183B | Not in 75-year window | 100% |
| **OASDI** (hypothetical combined) | Illustrative total | $2,722B | **2034** (Q3) | **81%** |

The combined OASDI figures are **hypothetical** — Congress has never merged the funds — but they are the standard way to summarize program-wide solvency. The split matters politically: **retirement benefits face the earlier cliff**; **disability financing looks stable** under current law and disability-incidence trends.

## From $2.72 trillion to $214 billion in nine years

Trustees publish reserves at the **beginning of each calendar year**. Under intermediate assumptions:

- **Start of 2025:** **$2,721 billion** (169% of annual cost — the “trust fund ratio”)
- **Start of 2034:** **$214 billion** (9% of annual cost)
- **Third quarter 2034:** combined reserves reach **zero**

The drawdown is not linear. Annual deficits widen as the baby-boom cohort ages and as the ratio of workers to beneficiaries falls. Net reserve reductions accelerate from **$181 billion** in 2025 to more than **$400 billion** by 2033.

In 2024, combined reserves **fell $67 billion** — income including interest was **$1,418 billion** against cost of **$1,485 billion**. Cost has exceeded **non-interest income every year since 2010**; total income fell below cost starting in **2021** once interest could no longer fully bridge the gap.

## Trust fund ratio: the “months of runway” metric

Actuaries track the **trust fund ratio** — reserves at January 1 divided by that year’s projected cost. **100%** means one full year of benefits could be paid from the trust fund alone.

The combined ratio slides from **169%** in 2025 to **95%** by 2029 (already below the short-range adequacy threshold), then **26%** at the start of 2033, and **9%** at the start of 2034. **OASI** hits **89%** in 2029 and **3%** at the start of 2033 — functionally empty a year before the combined funds.

**DI** moves the opposite direction: from **106%** in 2025 to **116%** by 2034, with the ratio projected to reach **777%** by 2099 under intermediate assumptions — a post-reform recovery that contrasts sharply with the retirement fund’s path.

## What “81% payable” actually means

After depletion, Social Security does **not** stop mailing checks. Benefits are limited to **amounts that incoming revenue can support on a pay-as-you-go basis**. The Trustees estimate **81%** of scheduled benefits for the combined funds at the 2034 depletion point, drifting to **72%** by 2099 unless law changes.

For **OASI** at its **2033** depletion, the figure is **77%**. The gap between 77% and 81% reflects DI’s continuing surplus temporarily subsidizing the combined picture — another reason separate-fund accounting matters.

Scheduled benefits include **cost-of-living adjustments (COLAs)** and benefit formulas written into current law. Payable benefits would be whatever tax inflows allow under those formulas — a mechanical cut, not a negotiated political choice, unless Congress intervenes.

## Why the date moved up one year

The **2024 report** pointed to **2035** for combined depletion. The **2025 report** pulls that to **2034**. The **OASI** depletion year is **unchanged at 2033**.

Drivers in the Trustees’ reconciliation include:

- **Slightly weaker near-term economic assumptions** — including a lower assumed labor share of GDP (61.2% vs 62.8% in the prior report’s long-run path)
- **Updated starting values** from 2024 operations
- A **75-year valuation window** extended through **2099**, which mechanically worsens the long-range actuarial deficit to **3.82%** of taxable payroll (from 3.50%)

The **open-group unfunded obligation** — the present value of scheduled costs minus income over 75 years — is **$25.1 trillion** as of January 1, 2025, or **3.64%** of taxable payroll over the period.

## Scenario spread: 2032 to 2051

Trustees publish **low-cost** and **high-cost** alternatives, not probabilities. For combined OASDI depletion:

| Scenario | Combined OASDI | OASI | DI |
|----------|----------------|------|-----|
| High-cost | 2032 | 2031 | 2044 |
| Intermediate | **2034** | **2033** | Not depleted |
| Low-cost | 2051 | 2036 | Not depleted |

Stochastic simulations in the report suggest a **95% confidence band** for combined depletion between **2032 and 2039** — tighter on the late side than last year’s band (2032–2043). The central message: depletion before mid-century is **very likely** without legislative changes to revenue or benefits.

## Who is exposed — and what Congress could change

Roughly **67.6 million** people received Social Security benefits at the end of 2024. **60.1 million** were OASI beneficiaries; **8.3 million** received DI. Benefits are **progressive** by design — lower earners receive higher replacement rates — so a uniform across-the-board reduction to 77–81% would hit **middle-income retirees** who depend on Social Security for most of their cash income.

Policy levers are well mapped: raise the payroll tax rate (currently **12.4%** split between worker and employer), increase or eliminate the **taxable maximum** ($176,100 in 2025), raise the **full retirement age** further, change **COLA** indexing, or tax a larger share of benefits. Each option has distributional winners and losers — the Trustees do not recommend a package.

Unlike discretionary federal spending, Social Security operates as **mandatory spending** financed by dedicated taxes. Depletion is a **cash-flow constraint inside a trust-fund accounting framework**, not a federal debt default. Treasury would still honor the special-issue securities until reserves are gone — then benefit payments shrink to incoming receipts.

## Links to the wider fiscal picture

This is domestic **fiscal plumbing** — how a dedicated revenue stream meets a mandated spending line. For a different lens on government cash flows, see our [China fiscal revenue breakdown](/blog/china-fiscal-revenue-all-budgets-2024), which maps how another major economy’s budget lines shifted in 2024.

Industrial and trade policy also compete for the same federal balance sheet. Pair this trust-fund path with our long-run chart of [US industrial subsidies versus tariffs](/blog/us-industrial-subsidies-vs-tariffs-30-years) — on-budget market support and customs duties are the cousin of dedicated payroll taxes: different statutes, same question of whether current law matches current obligations.

For another structural pressure on public finances, see [global electricity generation mix](/blog/global-electricity-generation-mix-2024) — energy transition capital needs sit outside Social Security’s trust funds but still shape the broader fiscal environment in which Congress will eventually rewrite payroll-tax and benefit formulas.

## Historical context: from surplus to structural deficit

The trust funds accumulated large surpluses from the **1983 reforms** through the mid-2010s as the baby-boom generation paid in more than the system paid out. Those surpluses were invested in Treasury securities — the “lockbox” debate of the 1990s and 2000s asked whether that accounting truly prefunded future benefits or simply reduced measured federal deficits.

By **2010**, **non-interest income** no longer covered annual cost. By **2021**, even **total income including interest** fell short. The system is now in **drawdown mode** — selling securities back to Treasury to pay beneficiaries. That worked while reserves were large; it stops when reserves hit zero.

The **1983 bipartisan fix** combined tax increases, benefit adjustments, and a gradual rise in the full retirement age. The magnitude of today’s **3.82% of payroll actuarial deficit** is in the same ballpark as the gap that reform closed — but the political coalition for a similar bargain is harder to assemble in a polarized Congress.

## What would change the story

Several developments could push the depletion date **later** without legislation: stronger-than-assumed **productivity and wage growth**, higher **fertility**, lower **disability incidence**, or more **immigration** of working-age contributors. Conversely, **recession**, **higher inflation** without matching wage growth, or **rising longevity** could pull depletion **earlier**.

Legislative action remains the only lever that directly resets payable benefits. Past Congresses have acted **close to deadlines** — the 1983 reforms passed with the trust fund weeks from inability to pay full benefits. Whether that pattern repeats before **2033–2034** is a political forecast, not an actuarial one.

## Caveats

- **Intermediate assumptions are one scenario** — low-cost and high-cost bounds differ by nearly two decades on combined depletion
- **OASDI combined figures are hypothetical** — OASI and DI are separate legal entities; only Congress can reallocate or merge them
- **Payable-benefit percentages apply at depletion** — they drift lower over the 75-year window (81% → 72% for OASDI by 2099)
- **Trust fund “reserves” are Treasury securities** — redemption affects federal unified budget accounting but is not the same as an external sovereign default
- **Projections incorporate current law** — no assumed future reforms unless explicitly modeled in alternative scenarios
- **Economic and demographic sensitivity is large** — the stochastic depletion band spans 2032–2039 for combined funds

## Methodology

All reserve levels, trust fund ratios, depletion years, and payable percentages are from the **Social Security Administration, 2025 Annual Trustees Report** (released June 18, 2025), intermediate assumptions. Annual reserve paths from Tables IV.A2 (OASI), IV.A4 (DI), and IV.A3 (combined OASDI). Prior-year comparison uses the 2024 Trustees Report combined depletion year of 2035.

**Unlike our China fiscal revenue piece, this post tracks US Social Security trust-fund depletion timing and payable-benefit mechanics — not general-government revenue composition.**`,
    category: "Global Systems",
    themeId: "fiscal-plumbing",
    imageUrl: "/images/global-systems-us-social-security-trust-fund-depletion-path-2026-hero.png",
    imageAlt:
      "Dark navy visualization of declining Social Security trust fund reserves toward a 2034 depletion cliff with benefit percentage gauge",
    publishedAt: "2026-07-31T10:00:00Z",
    featured: true,
    visualization: "social-security-trust-fund",
    layout: "default",
  },
  {
    id: "goldman-sachs-ai-capex",
    slug: "goldman-sachs-ai-capex-chips-data-centers-2027-2028",
    title: "Charted: Goldman Sachs Puts 2027 AI Capex at $961B — Chips and Data Centers",
    excerpt:
      "Goldman's Tracking Trillions model: $661B on compute and $300B on data centers in 2027, rising to $808B and $353B in 2028. A scenario framework — not a forecast — but the clearest public split of the AI build-out.",
    content: `## The direct answer from Goldman

Goldman Sachs Global Institute published the most detailed public breakdown of global AI infrastructure spending in **[Tracking Trillions: The Assumptions Shaping the Scale of the AI Build-Out](https://www.goldmansachs.com/insights/articles/tracking-trillions-the-assumptions-shaping-scale-of-the-ai-build-out)** (April 2026, authors George Lee and Lucas Greenbaum).

The interactive chart above maps their baseline scenario model. For the years most investors ask about:

| Year | Compute / chips | Data centers | Chips + DC | Total incl. power |
|------|-----------------|--------------|------------|-------------------|
| **2027** | **$661B** | **$300B** | **$961B** | **$1,011B** |
| **2028** | **$808B** | **$353B** | **$1,161B** | **$1,220B** |

"Compute" is accelerators and systems (GPUs and ASICs including node costs) — the closest line to **chips**. "Data centers" is shell, cooling, and fit-out at a baseline **$15M per MW**. Power generation is reported separately and remains small relative to the other two layers.

## Not a forecast — read the disclaimer first

Goldman is explicit that this is **not a house forecast**. The report describes itself as a *scenario-based framework* to explore how infrastructure assumptions affect aggregate capital requirements. The disclaimer states it was prepared by the **Goldman Sachs Global Institute** and **is not a product of Goldman Sachs Global Investment Research**.

That distinction matters because a different Goldman number circulates constantly: **~$1.14 trillion in hyperscaler capex for 2027** (Investment Research base case, strategist Ryan Hammond, June 2026). That figure is **narrower** — hyperscaler spending only, not all-in global AI infrastructure. Street consensus on hyperscaler capex sits near **$920B**. Do not mix the scopes.

## What drives the data center line

The data center capex figure is the most assumption-sensitive piece. Goldman's baseline uses **$15M/MW**. Legacy hyperscale cloud was built around **$10M/MW**; next-generation AI facilities are running **$15–20M/MW** with upside as density and redundancy rise.

At **$11M/MW**, 2027 data center capex drops to **$220B** and 2028 to **$259B**. At **$19M/MW**, those rise to **$380B** and **$447B**. The compute line is unchanged — only the facility cost assumption moves.

## Cumulative build-out: $7.6 trillion

Across **2026–2031**, the baseline model totals:

- **$5.1T** compute
- **$2.1T** data centers
- **$358B** power
- **$7.6T** all-in

Compute alone crosses **$1T annually by 2030** ($1,073B) in the baseline path.

## Chip stack: top-down model vs bottom-up checks

Tracking Trillions does **not** roll compute into a single semiconductor industry revenue forecast. Global Institute builds the **$661B / $808B** compute lines top-down from accelerator shipments; equity research sizes suppliers separately. Those bottom-up figures — Broadcom AI silicon, HBM, MediaTek ASICs, TSMC capex — are in the **chip & component table** in the chart above, not in the main scenario model.

Worth noting outside that table: Goldman **raised its 2027 HBM market estimate from $75B to $116B**, a signal that memory is tightening faster than earlier assumptions.

## What actually moves the total

Goldman ranks four assumptions as decisive:

1. **Economic useful life of AI silicon** — does not change annual compute capex but swings implied depreciation by hundreds of billions
2. **Data center cost per MW** — the biggest lever on the facility line
3. **Chip and architecture mix**
4. **Elongation from power, labor, and equipment bottlenecks**

It argues three widely debated factors — training vs inference mix, per-chip memory growth, and behind-the-meter vs grid power — affect returns and value distribution but **do not materially change aggregate capital required**.

## Methodology

All figures from Goldman Sachs Global Institute, **Tracking Trillions** (April 2026). Baseline assumptions: NVIDIA forward data center revenue estimates (March 3, 2026), 75% NVIDIA share of compute, VR200 at $80.5K/GPU and 3,000W, $15M/MW data center cost, $2,500/kW new power, PUE 1.2, 15–30% brownfield space exclusion rising through 2031. Hyperscaler cross-check figures from GS Investment Research via public reporting, June 2026. Chip/component rows in the dashboard from GS equity research (Broadcom, MediaTek, TSMC) and Lee/Schneider memory research, 2026.

**Primary source:** [Tracking Trillions: The Assumptions Shaping the Scale of the AI Build-Out](https://www.goldmansachs.com/insights/articles/tracking-trillions-the-assumptions-shaping-scale-of-the-ai-build-out)`,
    category: "Technology",
    imageUrl: "/images/technology-goldman-sachs-ai-capex-hero.png",
    imageAlt:
      "Goldman Sachs AI capex forecast 2027 2028 — stacked bar chart of compute chips and data center spending on dark navy background",
    publishedAt: "2026-07-28T22:30:00Z",
    featured: true,
    visualization: "goldman-sachs-ai-capex",
    layout: "canvas",
  },
  {
    id: "last-mile-delivery-robotics",
    slug: "global-last-mile-delivery-robotics-2026",
    title: "Charted: 60,000 Delivery Robots — and China Owns 88% of Them",
    excerpt:
      "Neolix and Zelos operate 45,000 road-legal robovans while Starship, Serve, and Coco fight over 7,500 sidewalk bots. The global last-mile robotics race looks nothing like Western headlines suggest.",
    content: `## Two industries, one label

Western coverage frames last-mile delivery robotics as a race between **Starship**, **Serve Robotics**, and **Coco** — each operating 1,000–3,000 sidewalk bots in US and European cities. That story is real, but it describes a **rounding error** in the global fleet.

The interactive chart above tracks **12 operators** with disclosed fleet counts totaling **~60,600 vehicles** as of July 2026. **Chinese robovans** — road-legal vans carrying 200–500 kg for parcel carriers — account for **~53,000 units (88%)**. The entire sidewalk-class fleet worldwide is **~7,600**.

**Neolix** alone fields **25,000+ vehicles** across 300 cities. **Zelos** (merged with Alibaba's Cainiao AV unit in January 2026) operates **20,000+**. Together they outnumber every Western sidewalk operator combined by roughly **six to one**.

## Why China chose a bigger vehicle

The Chinese winners skipped the sidewalk entirely. Instead of 10 kg of takeout for consumers, they built **road-legal vans** for **B2B parcel contracts** with SF Express, China Post, JD Logistics, and DiDi Freight.

That choice changes the economics:

- **Route density** — one van replaces dozens of sidewalk trips
- **Revenue per vehicle** — B2B parcel fees dwarf per-delivery food commissions
- **Regulatory path** — ~300 Chinese cities had unmanned-vehicle frameworks by February 2026

Neolix reported **~$140M revenue** in FY2025 and monthly profitability in H1'25. Zelos signed a **7,000-unit order** with China Post. Serve Robotics — the only listed Western pure-play — guided **$26M revenue** on **~2,000 deployed bots**.

## The Western sidewalk story

Sidewalk-class operators are not idle. **Starship** claims **3,000+ robots** across 300 service areas and says it is profitable. **Serve** is public on Nasdaq (SERV) with **812 daily-active robots** averaging Q1 2026. **Coco** targets **10,000 units** with a **1,000/month production** goal after an **$80M round** in June 2025.

But capital markets have soured. Serve fell from an **$18.64** 52-week high to roughly **$4.81** — a **~$372M market cap** — even as revenue grew **578% year over year**. Investors price the gap between fleet size and revenue: roughly **$13,000 annual revenue per robot**.

## Platforms hold the leverage

Almost no Western operator owns its customer. **Uber Eats** runs Serve, Coco, Cartken, Avride, and historically Nuro. **DoorDash** runs both Coco and Serve. Multi-sourcing is deliberate — it caps per-order pricing and means **no robot vendor can hold a platform hostage**.

Barclays sizes the profit unlocked for delivery platforms at roughly **$16B per year**. ABI Research puts robotic last-mile **revenue** at only **~$260M in 2025** growing to **$1.74B by 2032**. The value accrues to platforms, not robot builders.

## Consolidation and the graveyard

The sector is consolidating fast:

- **Alibaba's Cainiao** folded its AV unit into **Zelos** (Jan 2026)
- **Amazon** bought **RIVR** (Mar 2026), re-entering delivery robotics 3.5 years after killing Scout
- **Serve** acquired **Vayu Robotics** and **Diligent Robotics** (hospital bots)
- **Grab** bought **Infermove/Carri** for Singapore's Punggol testbed (late 2026)

**23 companies** that appear on "top robotics startup" lists are now **acquired, dead, or repositioned** — including programs from **Amazon, FedEx, Waymo, and Alibaba**. Sidewalk-robot VC funding collapsed from **~$1.09B in 2021** to **~$86M in 2025** (Tracxn).

## Where robots actually deploy

City-level counts are rarely published. The best-documented deployments:

| City | Robots | Operators |
|------|--------|-----------|
| Qingdao | 1,200 | Neolix |
| Los Angeles | 800 | Serve, Coco |
| Shenzhen | 432 | Neolix, MINIEYE, White Rhino |
| Abu Dhabi | ~300 | Neolix, Zelos |
| Tokyo | 24 | Rakuten, Panasonic, LOMBY |

Japan remains **demo-scale** — Rakuten's **10 robots** in Chuo Ward is the largest disclosed fleet. Korea is the only APAC market outside China with genuine commercial consumer robot delivery via **Yogiyo/Neubility** and **Baemin/Dilly**.

## What to watch

- **Neolix HK IPO** — targeting 2026 at a **$10–15B** analyst corridor
- **Serve unit economics** — can revenue per robot close the gap with Chinese robovans?
- **Chicago pilot expiry** — May 2027; one alderman froze expansion after **83.7%** ward opposition
- **UK legislation** — Starship says it would place **10,000+ robots** and build a UK factory if pavement law is clarified
- **Grab/Carri Singapore testbed** — eight-operator government program launching late 2026

## Methodology

Fleet counts from company press releases, SEC filings (Serve), Estonian Business Register (Starship subsidiary), and trade press (Caixin, 36Kr, SCMP, TechCrunch) as of **28 July 2026**. Sidewalk class = 10–30 kg PDDs; robovan class = 200–500 kg road-legal vehicles. Drone delivery and indoor-only robots excluded. City counts mix disclosed figures and allocations from company totals (±40% where estimated). Revenue in USD; Chinese figures converted at approximate prevailing rates where cited in RMB.`,
    category: "Technology",
    imageUrl: "/images/technology-last-mile-delivery-robotics-hero.png",
    imageAlt:
      "Global last-mile delivery robotics fleet comparison — Chinese robovans dwarf Western sidewalk robots on a dark navy data visualization",
    publishedAt: "2026-07-28T20:00:00Z",
    featured: true,
    visualization: "last-mile-delivery-robotics",
    layout: "canvas",
  },
  {
    id: "china-fiscal-revenue",
    slug: "china-fiscal-revenue-all-budgets-2024",
    title: "Breaking down China's state revenue",
    excerpt:
      "China raised $5.68T across four parallel budgets in 2024 — land sales, SOE profits, and social insurance sit beside taxes in ways the US system does not. High-level summary and line-by-line breakdown.",
    content: `## The headline number

In 2024, China's Ministry of Finance (MOF) collected **¥408,710 billion** in operating revenue across **four parallel budget systems** — equivalent to roughly **$5.68T in 2025 USD** at ¥7.2/$. That is not one tax code and one treasury. It is a stacked fiscal machine: core taxes, land-finance, state-owned enterprise dividends, and social insurance premiums each run on separate ledgers but all count toward what the Chinese state actually takes in.

The interactive chart above maps all **55 named revenue lines**, normalized to MOF official totals. Hover any row for stream-by-stream commentary.

## Four buckets, one country

- **General Public — $3.05T (54%)** — VAT, income tax, consumption tax, fines, fees
- **Social Insurance — $1.67T (29%)** — Pensions, medical, unemployment, work injury
- **Gov. Funds — $862B (15%)** — Land sales, highway tolls, lottery, earmarked levies
- **State Capital — $94B (2%)** — Central and local SOE profit remittances

Within the general public budget alone, **net tax revenue** is **$2.43T** (after export VAT rebates) and **non-tax revenue** adds **$621B** — much of that from state asset fees and SOE remittances that would look alien on a US Treasury statement.

## What actually drives the number

Three lines account for more than **40%** of all government revenue:

1. **Domestic VAT** (~$833B, 14.7%) — China's single largest tax, shared 50/50 between Beijing and provinces under the 1994 tax-sharing reform. Down 3.8% in 2024 as consumption and industrial output softened.
2. **Enterprise employee pension** (~$791B, 13.9%) — premiums from employers and workers plus **~$1.1T in central fiscal subsidies** embedded in the social insurance budget, not the general public ledger.
3. **Land use rights transfer** (~$676B, 11.9%) — local governments selling 70-year land leases to developers. Down **16%** year over year as the property crisis cut developer demand. This one line is larger than most countries' entire defense budgets.

After that tier: corporate income tax (~$568B), employee medical insurance (~$329B), state asset monetization fees (~$264B), and individual income tax (~$202B) round out the top eight.

## Central vs local: a split the US does not mirror

The 1994 **分税制** (tax-sharing) reform permanently divided China's revenue geography. VAT and income taxes are shared; import duties and most consumption taxes are **100% central**; land sales, deed taxes, and most property levies are **almost entirely local**.

That is why land sales collapsed in 2024 but Beijing's core tax lines held up better — local governments bore the property downturn directly, while the center still collected import VAT, tariffs, and tobacco excise.

Each row in the chart includes an estimated central vs local split based on MOF collection patterns.

## How this differs from the United States

Americans usually think of "government revenue" as **federal receipts** (~$4.9T in FY2024) plus separate state and local taxes (~$2.3T combined). China's **$5.68T figure already embeds all four national budget systems** — it is closer to a consolidated view of what the Chinese state collects than any single US line item.

Several structural differences stand out:

### 1. Land finance has no US equivalent at this scale

**~$676B** from land lease sales sits in the government funds budget — roughly **78% of that entire budget**. US local governments rely on **property tax** (annual levy on assessed value), not the sale of 70-year land rights to developers. China's model tied local infrastructure spending to a property boom; when that boom ended, land revenue fell 16% while Washington's tax base looked different.

### 2. Social insurance is a separate fiscal universe

China's **$1.67T social insurance budget** is a standalone ledger — enterprise pensions, government employee pensions, urban and rural medical funds, unemployment, and work injury. Premiums and employer contributions flow in; Beijing also sends **direct fiscal subsidies** (e.g. ~$115B into the enterprise pension fund alone in 2024).

In the US, **payroll taxes** (Social Security and Medicare) are collected by the federal government and credited to trust funds, but they appear in unified federal budget presentations. Medicare and Social Security are not separate "budget systems" with their own MOF-style execution reports. China's four-budget architecture makes the **scale of social contributions visible as its own fiscal pillar** — nearly 30% of all state revenue.

### 3. The state owns the economy's commanding heights — and collects rent

The **State Capital budget** ($94B) captures dividends and profit income from central SOEs — tobacco, oil, telecom, power, construction. Separately, the general public budget records **~$87B in SOE remittances** and **~$264B in state asset and resource use fees** as non-tax revenue.

The US federal government collects corporate income tax (~$530B FY2024) from all corporations, public and private. It does **not** operate a parallel pipeline where the Treasury directly absorbs profits from hundreds of centrally controlled firms in tobacco, energy, and telecom — because those firms are private. China's fiscal architecture treats **state corporate ownership as a revenue line**, not just a regulatory relationship.

### 4. VAT-first vs income-tax-first

**Domestic VAT** alone is ~17% of China's general public tax haul. The US has **no federal VAT**; state sales taxes total roughly $500B across all states. China's consumption tax architecture front-loads revenue at production and import stages, producing a tax base that tracks industrial output as much as household spending.

Corporate income tax (~$568B in China vs ~$530B federal in the US) looks comparable in dollars, but China's CIT is split 60/40 central/local and heavily influenced by SOE and property-sector cycles.

### 5. One MOF, four books — vs federalism without a consolidated view

The US fiscal picture requires adding **federal + 50 state + thousands of local** jurisdictions, each with different accounting standards, and even then land-lease finance and SOE dividends do not exist at China's scale.

China's MOF publishes **four budget execution reports** that sum to a single national operating total. That transparency is unusual — and it reveals revenue streams (land, SOE, social premiums) that are **economically material but invisible** in a US Treasury-only framing.

## What is missing from this total

This dataset is **operating revenue only**. It excludes **¥49,000B (~$680B) in bond proceeds** from special treasury and ultra-long bonds issued in 2024 — financing inflows, not recurring receipts.

It also excludes **off-balance local government financing vehicle (LGFV) activity**, hidden subsidies, and quasi-fiscal credit — the shadow balance sheet that makes China's true fiscal footprint larger than MOF tables alone.

## How to use the chart

- **Bar width** = each line's share of the full **$5.68T** total across all four budgets
- **Bar color** = which budget system the revenue belongs to
- **Hover** any row for analyst commentary, central/local split, and 2024 context

## Methodology

All figures from MOF **2024 budget execution reports** (published March 2025). Source amounts in **亿元** (CNY 100M). Converted to **2025 USD** at **¥7.2/$** (2024 annual average). Line items normalized to official MOF totals (¥219,702B general public · ¥62,090B gov. funds · ¥6,783B state capital · ¥120,135B social insurance). Export VAT rebates netted from gross positive tax lines. US comparison figures from CBO FY2024 actuals and Census state/local summary for orientation — not a strict apples-to-apples consolidation.`,
    category: "Politics",
    imageUrl: "/images/finance-china-state-revenue-hero-v2.png",
    imageAlt: "Breaking down China's state revenue — yuan, gold, and sovereign fiscal power",
    publishedAt: "2026-07-06T01:00:00Z",
    featured: true,
    visualization: "china-fiscal-revenue",
    layout: "canvas",
  },
  {
    id: "ccp-nomenklatura",
    slug: "ccp-nomenklatura-hierarchy-2026",
    title: "Inside the CCP's Nomenklatura — From 2,300 Delegates to 7 Power Brokers",
    excerpt:
      "From 2,300 National Congress delegates to the seven-member Politburo Standing Committee — an interactive map of who holds power, what they control, and how the Party staffs the Chinese state.",
    content: `## Methodology

Leadership roster compiled from CRS IF12505 (Apr 2026), 20th Central Committee plenum records, and official state media as of **April–July 2026**. Status flags reflect publicly reported investigations and expulsions. Employee headcount and budget estimates in the source research use MOHRSS civil-service statistics, IISS military data, and MOF central department reports where available.`,
    category: "Politics",
    imageUrl: "/images/politics-ccp-nomenklatura-hero.png",
    imageAlt: "CCP nomenklatura hierarchy — from National Congress delegates to the seven-member Politburo Standing Committee",
    publishedAt: "2026-07-06T00:00:00Z",
    featured: true,
    visualization: "ccp-nomenklatura",
    layout: "canvas",
  },
  {
    id: "ai-data-centers",
    slug: "global-ai-data-center-build-tracker",
    title: "Mapped: The Global AI Data Center Boom — 107 Megaprojects Racing for Power",
    excerpt:
      "Stargate, Meta Hyperion, xAI Colossus, and 100+ more — every major AI data center build tracked by site, country, cost, IT load, and completion timeline.",
    content: `## The terawatt arms race

Hyperscalers and neoclouds are building AI infrastructure faster than the grid can keep up. OpenAI's **Stargate** program alone spans multiple gigawatt-scale campuses across Texas, Michigan, and the UAE. Meta is planning **5 GW at Hyperion** in Louisiana. xAI's **Colossus** campuses in Memphis and Mississippi are already live while Colossus 3 ramps in 2026.

The interactive tracker above maps **107 publicly announced AI-focused sites** across seven regions — from 38 MW in Lagos to 15 GW in China's national AI grid program. Filter by region and status, sort by IT load or estimated cost, and explore regional share in the charts.

## North America dominates planned load

The US and Canada account for the bulk of tracked megawatt capacity: Stargate, Fairwater, Project Rainier, Meta Prometheus/Hyperion, CoreWeave, Crusoe, and dozens of greenfield gigasites in Wyoming, Utah, and Indiana. BloombergNEF counted **~16 GW under construction in the US alone** as of late 2025 — this tracker captures the named projects driving that figure.

## Power is the product

Annual energy in the table assumes **90% capacity factor** on disclosed IT load (MW × 8,760 hours × 0.9). A single 1 GW campus can draw nearly **8 TWh per year** — comparable to a small country's electricity consumption. That is why developers are signing nuclear PPAs, building behind-the-meter gas, and siting in Malaysia, India, and Poland where grid queues are shorter.

## Cost estimates are messy

Disclosed capex ranges from **$720M** (Ascenty São Paulo) to **$400B** (Stargate program-level). Many rows show "Part of …" or "Undisclosed" because hyperscalers bundle shell, power, and GPU fit-out differently. The cost rollup chart sums only rows with parseable dollar figures — umbrella programs are excluded to avoid double counting.

## What to watch

- **2026 completions:** Stargate Abilene, Fairwater Wisconsin, AWS Rainier phases, and dozens of neocloud halls targeting H2 2026
- **Grid bottlenecks:** Tokyo and Seoul queues stretch 7–10 years — pushing builds to Southeast Asia and the Middle East
- **China's parallel build:** NDRC's **$295B** national AI infrastructure program targets 15 GW across Guizhou, Inner Mongolia, and Ningxia hubs

## Methodology

Site list compiled from public announcements, SEC filings, press releases, and industry trackers (BNEF, McKinsey/JLL) as of **June 2026**. IT load figures reflect developer-disclosed peak capacity, not always energization dates. Status: Operational, Partially Live, Under Construction, or Planned. This is not exhaustive of every colocation or enterprise facility globally.`,
    category: "Technology",
    imageUrl: "/images/technology-ai-data-centers-hero.png",
    imageAlt: "107 AI megaprojects — the global race for terawatts of data center power",
    publishedAt: "2026-07-05T23:30:00Z",
    featured: true,
    visualization: "ai-data-centers",
    layout: "canvas",
  },
  {
    id: "ai-packaging-bottleneck",
    slug: "ai-gpu-packaging-memory-bottleneck-2025",
    title: "Charted: The Real AI GPU Bottleneck — HBM Memory & CoWoS Packaging, Not 3nm Fabs",
    excerpt:
      "TSMC CoWoS is sold out through 2026 while HBM hits $46.7B — SK hynix, Amkor, and OSAT partners matter more than another fab line. 27 sourced supply-chain records across capacity, demand, and allocation.",
    content: `## The bottleneck moved downstream

Headlines still obsess over **3nm and 2nm wafer capacity** at TSMC and Samsung. But in 2025 the binding constraint on AI accelerator shipments shifted to **two packaging layers**: **High Bandwidth Memory (HBM)** stacked beside the GPU die, and **CoWoS** (Chip-on-Wafer-on-Substrate) — the only production-proven 2.5D integration technology that wires them together.

TSMC Chairman C.C. Wei said CoWoS was **sold out through 2025 and into 2026**. Every NVIDIA Blackwell, AMD MI300, and Google TPU needs both a CoWoS slot and an HBM allocation. Without both, a finished AI GPU cannot ship — no matter how many front-end wafers exist.

The interactive chart above tracks **27 sourced supply-chain records** across HBM vendors, CoWoS capacity, customer allocations, and OSAT outsourcing.

## HBM: a $46.7B market sold out

TrendForce projects the global HBM market reaches **$46.7 billion in 2025** — up **156%** from $18.2B in 2024. HBM will account for **34% of total DRAM revenue** and **85% of HBM shipments will be HBM3E**, driven by NVIDIA Blackwell.

The supplier hierarchy is stark:

- **SK hynix — 52.3%** HBM market share (TrendForce, Aug 2025); sold out for 2025, taking 2026 orders
- **Samsung — 28.7%**; down from 41% as 12-hi HBM3E NVIDIA verification lagged
- **Micron — 19.0%**; ramping Idaho and Malaysia lines toward 20–25% share

NVIDIA alone drove an estimated **27% of SK hynix total revenue** in 1H25 — more than any other customer in the company's history. BofA forecasts HBM TAM reaches **$54.6B in 2026** (+58% YoY).

## CoWoS: capacity doubles, demand triples

TSMC expanded CoWoS from roughly **37,500 wpm at end-2024** to a target of **75,000 wpm by end-2025** — nearly doubling output via AP8 (ex-Innolux) and Taichung lines. The 2026 target: **120,000–130,000 wpm**.

Yet demand outruns supply:

| Year | CoWoS demand | TSMC capacity (annualized) |
|------|-------------|---------------------------|
| 2024 | ~370K wafers | ~450K wafers |
| 2025 | ~670K wafers | ~900K wafers |
| 2026 | ~1.0M wafers | ~1.5M wafers (target) |

Even at the 2026 capacity target, lines stay **fully booked** with **52–78 week lead times**. Capacity growth ≠ availability when demand grows faster.

## Who gets the slots?

**NVIDIA** dominates allocation: an estimated **400,000 CoWoS wafers in 2025** (~60% of TSMC output), rising to **700,000 in 2026** as Blackwell Ultra and Vera Rubin ramp. The remainder is split among AMD (~55K), Google (~80K rising to 240K target), Broadcom custom ASICs (~40K), and Marvell.

Google's TPU v7 push illustrates the squeeze: target demand of **240,000 wafers in 2026**, but GlobalSemiResearch estimates TSMC can deliver only **150,000–180,000** — enough for ~3.2M TPUs against a ~6M unit goal.

## OSAT: TSMC's relief valve

TSMC is outsourcing a growing share of CoWoS workload to OSAT partners:

- **Amkor — 180,000–190,000 wafers/yr** (2026), Arizona and Vietnam
- **SPIL/ASE — 60,000–80,000 wafers/yr** (2026), Taiwan
- **Combined OSAT — 240,000–270,000 wafers/yr**

NVIDIA reportedly outsources **50% of CoWoS in 2025** and **70–80% in 2026** as CoWoS-L complexity rises. OSAT is not a full substitute — TSMC retains CoWoS-L with silicon bridge interposers — but it relieves CoWoS-S substrate bottlenecks.

## Why this is not a fab problem

Leading-edge **N2 and A16 nodes** at TSMC are also tight, but the queue mechanics differ. Fab capacity expands on predictable cadences; CoWoS requires **specialized cleanroom bays, interposer fabs, and substrate supply chains** that cannot be cloned in 12 months. HBM needs **TSV drilling, stacking, and logic-die proximity** that conventional DRAM lines cannot produce.

The compound constraint: a single B200 module needs **~192GB HBM3E** (8 stacks × 24GB) **and** a CoWoS-L package **and** a reticle-limited 4NP logic die. Missing any one component zeros the shipment.

## What to watch in 2025–2026

- **HBM4 qualification** for NVIDIA Vera Rubin — SK hynix and Samsung both qualified by mid-2026
- **CoWoS-L to CoPoS transition** — TSMC's next-gen panel-level packaging for 2027+
- **Amkor Arizona ramp** — first major US advanced-packaging volume for AI chips
- **Samsung HBM recovery** — whether 12-hi HBM3E share recovers or Micron takes slot 3 permanently
- **Custom ASIC HBM demand** — Goldman projects +82% YoY for ASIC-attached HBM, diversifying beyond NVIDIA
- **CoWoS pricing** — packaging BOM reportedly +20% on AI accelerator builds in 2026

## Methodology

Supply-chain records compiled from **TrendForce** (HBM market sizing, supplier share, CoWoS capacity), **TSMC investor disclosures** (C.C. Wei, Jun He), **SK hynix** investor materials, **Silicon Analysts** CoWoS capacity tracker, and **GlobalSemiResearch** customer allocation estimates. Primary data year **2025**; 2026 figures are publicly sourced forecasts and capacity targets, not realized output. CoWoS capacity in wafer starts per month (wpm); annual demand in wafers per year. HBM market share figures are TrendForce revenue-based estimates (Aug 2025). OSAT outsourcing figures trace to GlobalSemiResearch sell-side models — medium confidence, single-source. This dataset tracks the packaging/memory bottleneck specifically; it does not include leading-edge fab utilization or substrate (ABF) supply, which are separate constraints.`,
    category: "Technology",
    imageUrl: "/images/technology-ai-packaging-bottleneck-hero.png",
    imageAlt:
      "HBM memory stacks and CoWoS packaging wafer — the binding AI GPU supply-chain bottleneck beyond 3nm fabs",
    publishedAt: "2026-07-11T00:00:00Z",
    featured: true,
    visualization: "ai-packaging-bottleneck",
    layout: "canvas",
  },
  {
    id: "ai-token-consumption",
    slug: "major-ai-brands-token-consumption-2022-2026",
    title:
      "Charted: Chinese Models Now Process More AI Tokens Than American Ones (Updated November 2026)",
    excerpt:
      "19 providers, 836 records, refreshed November 16. China's national count now tops 500 trillion tokens a day, Google's API is running at about 46 trillion tokens a day, and the gap between what companies claim and what the market pays for is still the real story.",
    content: `## November 2026 update: what changed since June

This piece was first published on July 10 and refreshed on November 16 with every new disclosure we could verify. The model below still ends in June 2026: apart from Google, no provider has published a comparable figure since, and extrapolating the other eighteen would mean inventing data. The new evidence sits on top of it instead.

- **China's national count now tops 500 trillion tokens a day.** It was reported as of June 2026 ([TechNode](https://technode.com/2026/08/28/chinas-daily-ai-token-usage-tops-500-trillion-as-compute-demand-grows/), citing CCTV) and repeated in October by Tencent Cloud's Dowson Tong, who dated it to July. The March figure was 140 trillion a day. That is a 3.6x jump in one quarter, faster than any single provider disclosed, and the counting rules are unpublished. It does soften the puzzle below: ByteDance's 180 trillion a day is now about 36% of the national figure instead of exceeding it.
- **Google's API is running at about 46 trillion tokens a day.** Alphabet's [Q3 call](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/) on October 28 put first-party model APIs at roughly 46 trillion tokens a day (Google quotes the meter per minute; this is the same rate over a day): up 40% in a quarter and more than 4x in a year.
- **Most labs stayed quiet.** ByteDance's newest figure is still June's 180 trillion a day. OpenAI's DevDay and Alibaba's Apsara conference produced no new throughput number in the coverage we reviewed.

## The blind spot in every Western token chart

Tokens are the atomic unit of AI economics — they drive inference cost, API pricing, and data center power draw. Almost no lab publishes a clean "tokens processed" figure, so most public estimates are built from whatever US companies happen to mention on stage.

That produces a badly distorted picture. An earlier version of this dataset tracked eight American and Canadian brands and put global volume near 127 trillion tokens a day. **It was missing the single largest token processor on earth, and eight more Chinese providers behind it.**

The rebuilt dashboard above tracks **836 records** across **19 providers** — ten Chinese, seven American, plus Mistral and Cohere — from November 2022 through June 2026. Rows sitting on a published figure are flagged **disclosed**; the rest are interpolated between anchors.

## The numbers do not reconcile, and that is the story

China's National Data Administration said the **entire country** processed 140 trillion tokens a day in March 2026. Three months later ByteDance said **one of its model families** does 180 trillion a day. Both could not be true on a common basis, and then the national figure was restated at more than 500 trillion a day, a 3.6x jump in a quarter that no provider's disclosures explain. The arithmetic now works; the definitions still do not, because nobody publishes counting rules.

At Volcano Engine's FORCE conference in June 2026, president Tan Dai disclosed that the **Doubao model family processes over 180 trillion tokens per day** — 1,500x its May 2024 launch volume of 120 billion a day. ByteDance has published a figure at nearly every FORCE conference since December 2024, which makes it the fullest public series of any provider on earth:

| Date | Tokens per day | Multiple of launch |
|------|----------------|--------------------|
| May 2024 (launch) | 120B | 1x |
| Dec 2024 | 4T | 33x |
| Mar 2025 | 12.7T | 106x |
| Sep 2025 | 30T | 250x |
| Dec 2025 | 50T | 417x |
| Mar 2026 | 120T | 1,000x |
| **Jun 2026** | **180T** | **1,500x** |

Tan Dai also confirmed the crucial caveat himself: the figure **"includes both internal and external use, as well as usage within the Doubao App itself."** It is a company-wide inference meter, not a sales figure.

That makes it comparable to exactly one Western number. Google disclosed about **107 trillion tokens per day** at I/O 2026 — also all-surfaces, spanning Search, YouTube, Workspace and Gemini — up almost 7x from roughly 16 trillion a day a year earlier. OpenAI and Anthropic disclose nothing at all; OpenAI's only public throughput figure is about **22 trillion API tokens per day** as of March 2026 (OpenAI quotes the meter per minute).

Doubao's claim exceeding Google's, on a far smaller user base, should not be read as a clean result. ByteDance credits AI **video generation** for much of the growth, and video tokenizes into enormous counts. The company has not published its counting rules.

## What the market actually pays for

Set the headline claims aside and look at what customers buy. IDC measures public-cloud model services sold to **external customers only**, explicitly excluding first-party calls from Douyin, the Doubao app and Jimeng. On that basis China averaged about **5.3 trillion tokens a day** across 2025, against headline claims 10 to 20 times larger.

The revenue attached to that volume is the most striking number in the dataset. China's entire public-cloud model market earned **RMB 3.07 billion (~$430 million)** in 2025. That works out to roughly **22 cents per million tokens**, blended nationwide.

A useful rule of thumb: **divide Chinese headline figures by five to ten** to approximate commercially-served tokens.

## Why Chinese volume runs so high

Price helped Chinese labs win developers, but that edge is eroding.

**But the "China is cheap" story is inverting, and almost nobody has written it.** Zhipu raised API prices **83%** cumulatively and still reports customers queuing. Alibaba told analysts its "ability to supply this demand is not able to keep up" and expects to **raise** prices while costs fall. Kimi K3 launched in July 2026 at premium pricing rather than undercutting. Alibaba Cloud raised AI compute prices up to 34% in March 2026. The 2024–25 price war is over; the binding constraint has moved from demand to supply.

Two structural factors still amplify Chinese volume. **Open weights** mean DeepSeek, Qwen and GLM run on hardware their authors do not own and cannot meter — Qwen passed **1 billion cumulative Hugging Face downloads** in January 2026, overtaking Llama, with 200,000+ derivative models. Every Chinese token figure is therefore a floor. And **agentic workloads** multiply consumption: the open-source agent framework OpenClaw, which spread across every Chinese cloud in weeks from February 2026, can burn 200,000 tokens in a single session.

## The official Chinese numbers

China is the only country publishing an official national series:

- **Early 2024:** ~100 billion tokens/day
- **June 2025:** over 30 trillion/day
- **End 2025:** 100 trillion/day
- **March 2026:** over 140 trillion/day
- **Mid-2026:** over 500 trillion/day (reported as of June by state media; Tencent Cloud's Dowson Tong later dated it to July)

Frost & Sullivan's enterprise study — which includes private and on-premises deployment — found corporate calls rising from 10.2T/day in H1 2025 to **37.0T/day in H2 2025**, with Alibaba Qwen at 32.1% share, Doubao at 21.3% and DeepSeek at 18.4%.

Note that IDC and Frost & Sullivan rank different leaders and **both are correct**. IDC covers external public cloud only and puts Volcano Engine first at 49.5%. Frost & Sullivan includes private deployment, where open-weight Qwen dominates. The two share tables must never be combined.

## Read these numbers carefully

1. **Headline figures are company-wide meters, not sales.** ByteDance's own executives say so. Only ByteDance and Google publish on a comparable all-surfaces basis.
2. **Summing providers no longer matches the national total in either direction.** Against March's 140 trillion a day the provider stack overshot, partly because open weights get re-served by third-party clouds and counted twice; against the 500 trillion a day reported for mid-2026 it falls about 24% short.
3. **Chinese tokenization is a red herring.** Measured on identical meaning, Chinese needs only 8–12% more tokens on Chinese-native tokenizers. It explains almost none of the volume gap.
4. **The unit itself is unstable.** Reasoning models emit far more tokens per answer than 2023-era chat, and agentic requests use roughly 15x more tokens than human chat. A meaningful part of the "1,000x growth" is redefinition, not usage.
5. **A brief lead, then a durable one.** DeepSeek's R1 moment briefly put Chinese providers ahead in early 2025 before US providers regained the lead; the durable crossover in this dataset is January 2026.

## What to watch

- **Whether US labs start disclosing** — Google publishes throughput every quarter (about 46 trillion API tokens a day at Q3 2026); OpenAI and Anthropic still do not
- **Huawei's memory supply** — DeepSeek has said further price cuts depend on Ascend 950 supernodes scaling. The real ceiling is CXMT's HBM stacking yield, not logic dies, which makes Chinese token prices a function of Chinese memory yield
- **Whether rising prices slow adoption** — the switching argument weakens if the 30x spread compresses
- **DeepSeek's shape** — its curve is non-monotonic, and charts drawing it as smooth exponential growth are wrong
- **A standardized metric** — an audited "tokens served" definition would resolve most of the ambiguity here
- **A definition for China's 500 trillion a day** — until the national count says what a "call" is, it cannot be reconciled with provider meters
- **ByteDance's next disclosure** — its newest figure is still June's 180 trillion a day`,
    category: "Technology",
    imageUrl: "/images/technology-major-ai-brands-token-consumption-2022-2026-hero.png",
    imageAlt:
      "Global AI token consumption 2022–2026 — Chinese providers led by ByteDance Doubao overtake US providers in token volume",
    publishedAt: "2026-07-10T18:00:00Z",
    updatedAt: "2026-11-16T18:00:00Z",
    featured: true,
    visualization: "ai-token-consumption",
    layout: "canvas",
  },
  {
    id: "deflationary-growth-2025",
    slug: "deflationary-growth-economies-2025",
    title: "Charted: 18 Economies That Grew in 2025 While Prices Fell",
    excerpt:
      "Real GDP expanded and CPI YoY went negative — from China and Taiwan to Ireland and Hong Kong. 18 sourced economy records challenge the idea that growth requires inflation.",
    content: `## Growth without inflation?

Textbook macroeconomics links **strong GDP growth** to **rising prices** — demand pulls output up, wages follow, and CPI climbs. 2025 broke that pattern in **18 major economies** where **real GDP grew** while **headline CPI YoY turned negative**.

The interactive chart above maps each economy on GDP growth vs CPI deflation, sized by export share of GDP. Hover any point for source attribution and strategy notes.

## Who made the list?

The pattern is not random. **14 of 18** economies in the dataset export more than **50% of GDP**. The fastest growers were not inflation hawks — they were **export-heavy economies cutting prices to grab market share**:

| Economy | GDP 2025 | CPI YoY | Export share |
|---------|----------|---------|--------------|
| Vietnam | +6.5% | −0.1% | 86% |
| Macao SAR | +5.8% | −0.5% | 85% |
| China | +5.0% | −0.2% | 19% |
| Ireland | +4.8% | −0.4% | 125% |
| Taiwan | +4.6% | −0.3% | 63% |

Hong Kong posted the **deepest deflation** (−0.8% CPI) alongside **+2.5% GDP** — rent collapse met re-export trade recovery. Switzerland and Ireland show the European variant: strong franc/euro purchasing power imported disinflation while financial and pharma exports kept output growing.

## Three mechanisms, one theme

1. **Export pricing wars** — Taiwan semiconductors, Korean memory, Vietnamese assembly: volumes up, unit prices down
2. **Imported disinflation** — Gulf states, Singapore, Luxembourg: pegged or open economies pass through global goods deflation
3. **Base-effect normalization** — Thailand, Czech Republic, Poland: energy and food prices fell after 2022–23 spikes while real activity recovered

None of these look like **demand-collapse deflation** (1930s or Japan 1990s). Output expanded. Employment held. Prices fell because producers **chose** to compete on cost.

## Methodology

Records compiled from **IMF WEO Oct 2025**, **World Bank Global Economic Prospects 2025**, **OECD Economic Outlook 2025**, and **national statistics offices**. Inclusion requires **gdpGrowthPct2025 > 0** and **cpiYoYPct2025 < 0** (Dec 2025 vs Dec 2024 unless noted). Rows flag **disclosed** (official final print) vs **estimated** (IMF/OECD projection where national CPI final pending).

## The unintuitive takeaway

Here is the punchline textbooks skip: in 2025, **deflation was not the villain — it was the weapon**. The economies that grew fastest did not inflate their way to prosperity; they ** grew by getting cheaper**. Export champions from Vietnam to Taiwan treated falling prices as a **competitive strategy**, not a symptom of collapse — undercutting rivals, filling shipping containers, and letting volume make up for margin. So the next time someone says you cannot have growth without inflation, ask which century's supply chain they are modeling — because 18 countries just did exactly that, and their factories were running overtime while CPI printed red.`,
    category: "Economics",
    imageUrl: "/images/economics-deflationary-growth-economies-2025-hero.png",
    imageAlt:
      "Deflationary growth economies 2025 — scatter chart of GDP growth versus falling CPI across 18 export-heavy countries",
    publishedAt: "2026-07-11T03:00:00Z",
    featured: true,
    visualization: "deflationary-growth-2025",
    layout: "canvas",
  },
  {
    id: "brokerage-bonuses",
    slug: "us-brokerage-fintech-investing-bonuses",
    title: "US Finance Referral Programs — Master Table",
    excerpt:
      "663 referral programs across banks, credit cards, investing, crypto, lending, and more — who pays what, payout tiers, requirements, and annual cost.",
    content: "",
    category: "Finance",
    imageUrl: "/images/finance-referral-programs-hero.png",
    imageAlt: "663 US finance referral programs — who pays you to refer friends",
    publishedAt: "2026-07-05T22:30:00Z",
    featured: true,
    visualization: "brokerage-bonuses",
    layout: "fullscreen",
  },
  {
    id: "subsidies-tariffs",
    slug: "us-industrial-subsidies-vs-tariffs-30-years",
    title: "Charted: 30 Years of US Industrial Subsidies vs Tariff Revenue",
    excerpt:
      "From farm bills to CHIPS and IRA: how much Washington spends distorting markets through subsidies and tax breaks — and whether tariff collections are starting to catch up.",
    content: `## Two sides of industrial policy

For three decades, the federal government has used two blunt instruments to reshape American industry: **direct subsidy outlays** (grants, loan programs, farm payments) and **industrial tax expenditures** (R&D credits, oil-and-gas preferences, clean-energy credits, manufacturing ITCs). On the other side of the ledger sits **customs-duty revenue** — what importers pay when goods cross the border.

The interactive charts above compare both sides in real 2025 US dollars, year by year from 1996 through 2025. Toggle components to isolate BEA outlays, Treasury tax breaks, or housing subsidies.

## The long subsidy lead

For most of this period, total market-distorting support **far exceeded** tariff collections. In the late 1990s, federal support ran roughly **3.6×** customs duties. Direct outlays and industrial tax breaks were each near **$35–40B** annually — tariffs hovered around **$20B**.

Tax expenditures did much of the heavy lifting. Treasury estimates for R&D credits, energy preferences (fossil and clean), agriculture deductions, and manufacturing depreciation consistently outpaced visible grant programs. Housing and community-service subsidies also appear in the BEA outlay totals — use the **Industrial (excl. housing)** preset if you want a tighter industrial lens.

Over the full 1996–2025 window, total support averaged **3.5×** tariff revenue.

## Trade war tariffs

The first major break in the tariff series came in **2018**, when Section 301 duties on China pushed customs revenue up **38%** year over year. By **2019**, tariffs reached **$78B** — the highest level before 2025 — yet total support still exceeded collections by roughly **1.7×**.

Tariffs are a tax on imports; they do not directly subsidize domestic production. But they raise revenue that can, in theory, offset the fiscal cost of industrial support. For most of the 2010s, that offset was modest.

## CHIPS, IRA, and the new industrial stack

**2022** marked a structural shift. The CHIPS and Science Act and Inflation Reduction Act did not create standalone Treasury line items — they flow into shared tax-expenditure buckets:

- **§48D** semiconductor fab ITC → Treasury commerce/manufacturing tax expenditures
- **IRA** clean-energy credits → Treasury energy tax expenditures
- **IRA** manufacturing and domestic-content credits → Treasury commerce/manufacturing

From 2022 onward, energy and commerce tax-expenditure toggles show visible ramps as credits take effect. Direct CHIPS manufacturing grants are not included in this dataset — only the tax-credit side is captured here.

## 2025: tariffs overtaking support?

BEA's latest estimate puts **2025** customs duties at **~$265B** under expanded tariff policies — **exceeding total support (~$187B) for the first time in this 30-year window**. That flips the net gap to roughly **−$78B**: tariffs collecting more than subsidies and tax breaks cost, before counting broader fiscal effects.

This is preliminary. BEA tariff estimates move with trade volumes, duty rates, and legal challenges. Support totals also shift as IRA and CHIPS credits ramp and as Congress extends or lets expire existing preferences.

### Pivotal years

- **2005:** Energy Policy Act locks in future energy tax credits; farm outlays spike
- **2009:** ARRA adds renewable-energy tax credits; tariffs fall with import collapse
- **2017:** Tax Cuts and Jobs Act reshapes corporate depreciation and energy credits
- **2018:** Section 301 tariffs on China — first major tariff surge
- **2020:** COVID recession — tariff collections dip on lower import volumes
- **2022:** CHIPS Act and IRA enacted — industrial support enters a new era
- **2025 (est.):** Expanded tariffs exceed total support for the first time

## What to watch next

Three dynamics will define the next chapter:

- **Tariff regime durability:** Court challenges, trade negotiations, and retaliatory duties will move the revenue line faster than subsidy outlays
- **IRA/CHIPS credit uptake:** Treasury tax-expenditure estimates will rise as fabs come online and clean-energy projects reach COD
- **Fiscal trade-offs:** If tariffs stay elevated, Congress faces less pressure to offset industrial support with new revenue — or more pressure to expand subsidies to protect domestic firms hit by retaliation

## Methodology

**Subsidy outlays** — BEA federal current expenditure subsidies by function (G17098 housing · G17093 agriculture · G17095 natural resources · G17096 transportation). **Industrial tax expenditures** — U.S. Treasury Tax Expenditure reports, Table 1 industrial categories (R&D, energy, natural resources, agriculture, commerce/manufacturing, transportation). **Tariff revenue** — BEA customs duties (B235RC1A027NBEA). All figures rebased to real 2025 US dollars using US CPI (World Bank FPCPITOTLZGUSA). Tax expenditure subcategories cannot be summed perfectly due to interaction effects (Treasury warning). This measures federal cash flows and revenue foregone, not full economic incidence on consumers or exporters.`,
    category: "Politics",
    imageUrl: "/images/politics-subsidies-tariffs-hero.png",
    imageAlt: "30 years of US industrial subsidies versus tariff revenue — tariffs overtake in 2025",
    publishedAt: "2026-07-05T22:00:00Z",
    featured: true,
    visualization: "subsidies-tariffs",
  },
  {
    id: "gdp-analysis",
    slug: "china-us-india-gdp-30-years",
    title: "Charted: 30 Years of GDP — China, the US & India",
    excerpt:
      "From $738B to $20T: how China closed the gap with America, why India is rising, and what per-capita income reveals about the real story.",
    content: `## The great divergence

The line chart above tells a story of two speeds. America's economy grew steadily — tech booms, housing busts, pandemic stimulus — but never at the breakneck pace of an industrializing China. From WTO accession in 2001 through the 2008 stimulus and the 2010s property boom, China repeatedly posted double-digit real growth that translated into massive USD gains.

India's arc is quieter but unmistakable. Liberalization in the 1990s, the IT services revolution, and a young demographic profile pushed GDP from $760B to $4T. In several recent years, India has actually outpaced China in growth rate — a shift visible in the growth-gap charts.

## China closing the gap

Perhaps the most striking single metric is China's GDP as a percentage of America's. It crossed the halfway mark around 2011–2012, peaked near 70% in 2020, and has moderated slightly as China's property sector cooled and the yuan softened.

Absolute convergence does not mean parity. American GDP per capita remains roughly **6× higher** than China's and **8× higher** than India's. Population is the denominator that changes everything: China peaked at 1.41 billion and is now declining; India surpassed China as the world's most populous nation in 2023.

## Growth rate face-off

Who outgrew whom, year by year? Over the full 30-year window, China beat US growth by an average of **+5.8 percentage points** per year. India beat the US by **+3.2 pp**. China beat India by **+2.6 pp** — but that gap has narrowed dramatically in the 2020s.

### Pivotal years

- **2001:** China joins the WTO — locks in lower tariffs and becomes the anchor of global manufacturing supply chains
- **2008:** Financial crisis — China launches a $586B stimulus; USD GDP spikes 25% YoY while the US contracts
- **2020:** COVID — China is the only major economy with positive growth; China reaches 70% of US GDP
- **2023:** India overtakes the UK as fifth-largest economy; China reopens after zero-COVID but consumer confidence stays weak
- **2026 (est.):** IMF projects China at $20.9T, US at $32.4T, India at $4.2T — together representing roughly half of world GDP

## Per-capita: the human scale

Aggregate GDP dazzles, but per-capita income tells you how ordinary people live. In 2026 (est.):

- **United States:** ~$91,000 per person
- **China:** ~$14,400 per person
- **India:** ~$2,700 per person

China's middle class is real and growing — hundreds of millions lifted out of poverty since 1995. But the average Chinese citizen still earns a fraction of their American counterpart. India's challenge is scale: enormous growth potential, but starting from a much lower base.

## What to watch next

Three forces will shape the next decade of this rivalry:

- **Demographics:** China's shrinking workforce vs India's youth bulge
- **Technology:** AI, semiconductors, and export controls reshaping who captures value
- **Property & debt:** China's real estate slump and local-government debt remain unresolved headwinds

Absolute GDP parity between China and the US could arrive by the 2030s if current trajectories hold. Per-capita parity is a story for mid-century — if it happens at all.

## Methodology

All GDP figures are rebased to constant 2025 US dollars using the US CPI (World Bank FPCPITOTLZGUSA). Year-over-year growth rates are computed from those rebased levels. Population data from World Bank WDI; 2025–2026 GDP from IMF WEO April 2026. Exchange-rate movements still affect how foreign economies appear in USD, but inflation is stripped out for apples-to-apples comparison.`,
    category: "Economics",
    imageUrl: "/images/economics-gdp-china-us-india-hero.png",
    imageAlt: "China, US, and India GDP race over 30 years — who wins next",
    publishedAt: "2026-07-05T17:00:00Z",
    featured: true,
    visualization: "gdp-analysis",
  },
  {
    id: "electricity-generation-mix",
    slug: "global-electricity-generation-mix-2024",
    title: "Mapped: How Every Major Economy Powers Its Grid in 2024",
    excerpt:
      "Coal still supplies a third of world electricity — but France runs on nuclear, Brazil on hydro, and the US on gas. Compare generation mix across 21 economies totaling 30.9 PWh.",
    content: `## The global split

In 2024 the world generated **30.9 PWh** of electricity. Fossil fuels still account for **59.1%** of that total — coal alone delivers **34.3%**, more than hydro, nuclear, solar, and wind combined. Yet the picture varies wildly by country: Norway and Sweden exceed **98% low-carbon** generation, while India and South Africa remain above **75% fossil**.

The interactive chart above compares **21 major economies** plus the world aggregate. Filter by region, sort by total generation or coal share, and inspect source-by-source breakdowns for each grid.

## Coal's last strongholds

Coal remains the dominant fuel in **China (58%)**, **India (75%)**, **Indonesia (61%)**, **Poland (54%)**, and **South Africa (82%)**. China alone produced **10.1 PWh** in 2024 — roughly one-third of global output — and still relies on coal for nearly three-fifths of its mix despite record solar and wind installations.

The US has moved faster: coal fell to **14.9%** of American generation in 2024, displaced by **42.5% gas** and rising wind and solar. The UK is effectively off coal (**0.8%**), leaning on **30% wind**, **30% gas**, and **14.5% nuclear**.

## Gas, hydro, and nuclear anchors

Natural gas is the backbone of several large grids:

- **Mexico:** 60.8% gas — cheap US pipeline imports and peaker plants
- **Russia:** 44.4% gas — domestic reserves feed both export and home demand
- **Saudi Arabia:** 63.3% gas plus **34.5% oil** — almost entirely fossil
- **United States:** 42.5% gas — the shale revolution reshaped the fuel mix this century

Hydro defines **Brazil (55.7%)**, **Canada (55.3%)**, **Norway (88.7%)**, and **Vietnam (31.3%)**. Nuclear anchors **France (68%)** and **South Korea (30.3%)**, while Germany exited nuclear entirely in 2023 and replaced capacity with **28% wind** and **15% solar**.

## Renewables acceleration

Solar and wind are no longer niche. **Germany** gets **43%** of generation from wind and solar combined. **Australia** reaches **29.5%**. Even **China** — often framed as a coal story — generated more absolute wind and solar TWh than any other country in 2024 because of scale.

Globally, solar reached **6.9%** and wind **8.1%** of generation. Add hydro and the low-carbon share crosses **40.9%** — a milestone, but still short of what IPCC pathways require for a 1.5°C-aligned power sector by mid-century.

## Why the mix matters

Electricity is the lever for decarbonizing transport, buildings, and industry. A grid dominated by coal — as in India or South Africa — means every new EV or heat pump inherits a carbon-intensive upstream fuel. Conversely, France and Sweden offer near-zero-carbon power for electrification.

For investors and policymakers, generation mix signals:

- **Energy security:** gas-importing Europe vs. resource-rich North America and Middle East
- **Transition speed:** UK and Germany retiring coal; Asia-Pacific still building coal capacity
- **AI and data centers:** hyperscale siting decisions increasingly hinge on available clean power and interconnection queues

## What to watch in 2025–2026

- **China's coal plateau:** whether absolute coal TWh peaks as renewable additions accelerate
- **India's solar surge:** 280 GW target and rising share from 6.5% solar in 2024
- **US IRA effects:** tax credits pushing solar/wind share above 25% nationally
- **European gas displacement:** LNG dependence vs. offshore wind build-out in the North Sea
- **Nuclear restarts:** Japan and South Korea extending reactor lifetimes; SMR pilots in the US

## Methodology

Country-level data from **Our World in Data** (Ember & Energy Institute energy mix dataset), year **2024**. Generation totals in terawatt-hours; source shares as percent of national generation. Renewables aggregate includes hydro, solar, wind, and biofuels per OWID definitions. Regions assigned for dashboard grouping. World total is the OWID global aggregate row, not a sum of listed countries.`,
    category: "Economics",
    imageUrl: "/images/economics-electricity-generation-mix-hero.png",
    imageAlt:
      "Stacked bar chart of 2024 electricity generation mix across 21 major economies — coal, gas, nuclear, hydro, solar, and wind shares on a dark navy data-viz background",
    publishedAt: "2026-07-10T22:00:00Z",
    featured: true,
    visualization: "electricity-generation-mix",
    layout: "canvas",
  },
  {
    id: "refugee-hosting-burden",
    slug: "global-refugee-hosting-burden-2024",
    title: "Mapped: Who Actually Hosts the World's Refugees — Not Where Headlines Point",
    excerpt:
      "73% of refugees live in low- and middle-income countries — Iran, Türkiye, Colombia, and Uganda outrank the US. Lebanon hosts 1 in 8 residents; Germany is the only top host with no border crisis next door.",
    content: `## The narrative gap

Most Western audiences assume refugees cluster in wealthy destination countries — Germany, the United States, or EU border states. UNHCR's **Global Trends 2024** report tells a different story: at end-2024, **73%** of refugees and other people in need of international protection lived in **low- and middle-income countries**, and **67%** stayed in countries **neighbouring** their homeland.

The interactive chart above compares **25 major host countries** on absolute numbers and per-capita burden. Filter by income level or region, sort by total hosted or share of population, and inspect origin-country context for each row.

## The real top hosts

The five largest hosts at end-2024 were not EU members or the United States:

1. **Iran — 3.5 million** — overwhelmingly Afghans across a long shared border
2. **Türkiye — 2.9 million** — mostly Syrians, down 22% since 2021 but still the largest Syrian-hosting state
3. **Colombia — 2.8 million** — Venezuelans granted temporary protection, not classical asylum cases
4. **Germany — 2.7 million** — the only top-five host without a bordering displacement crisis; Ukrainians, Syrians, and Afghans
5. **Uganda — 1.8 million** — South Sudanese and Congolese refugees in rural settlements

**Pakistan** (1.6M), **Chad** (1.1M), **Peru** (1.1M), and **Bangladesh** (1.1M Rohingya) round out the next tier — none are G7 economies.

## Per-capita: where the burden actually bites

Absolute headcount understates strain. Relative to national population:

- **Lebanon — 1 in 8** residents is a refugee or person in need of international protection (755,400 registered Syrians plus other nationalities; government estimates are higher)
- **Chad — 1 in 16** — absorbing Sudan's war across a desert border
- **Jordan — 1 in 18** — 611,500 Syrian refugees on top of 2.4 million Palestine refugees under UNRWA
- **Uganda — 1 in 27** — one of the world's most generous refugee policies, on a low-income budget

The **United States** hosted roughly **435,000** refugees under UNHCR mandate at end-2024 — about **1 in 790** residents. **Australia** hosted **29,500** — roughly **1 in 900**.

## Income level mismatch

High-income countries account for roughly **64% of global GDP** but hosted only **27%** of refugees and other people in need of international protection at end-2024. The split by World Bank income group:

- **Upper-middle income — 37%** (Türkiye, Colombia, Iran reclassified in 2024, Peru)
- **Low income — 19%** (Uganda, Chad, Ethiopia)
- **High income — 27%** (Germany, Poland, Chile)
- **Lower-middle income — 17%** (Pakistan, Bangladesh, Egypt)

**Least Developed Countries** — 44 states with 1.4% of global GDP — hosted **23%** of the world's refugees. That is a tenfold overrepresentation relative to economic weight.

## Regional patterns

- **Latin America** absorbed the Venezuelan exodus: Colombia, Peru, Brazil, Chile, and Ecuador together host millions under temporary-protection frameworks
- **East Africa and the Sahel** carry South Sudanese, Sudanese, and Somali displacement — often in camps with minimal international funding
- **Europe's role** is real but narrower than perceived: Germany and Poland host large Ukrainian populations, but EU-wide totals are still below Iran or Türkiye alone
- **Neighbouring-country hosting** persists: 67% of refugees remain next to their country of origin, consistent with a decade of UNHCR reporting

## What changed in 2024

Several forces reshaped the map:

- **Sudan's war** pushed Sudanese refugee totals above **2.1 million**; Chad (+20%) and South Sudan (+36%) absorbed the surge
- **Afghan returns** from Iran (-7%) and Pakistan (-22%) lowered Afghan-hosting totals amid deportation policies
- **Venezuelan flows** stabilised in Colombia and Peru but remain the largest displacement crisis in the Americas
- **Syrian returns** accelerated after the fall of the Assad government in December 2024, especially from Lebanon
- **Ukrainian refugees** in Germany (+10%) and Poland (+4%) kept both in the global top ten

## What to watch in 2025

- **Iran–Afghanistan returns** after Tehran ended headcount-slip extensions in March 2025
- **Pakistan's repatriation plan** for undocumented Afghans and its effect on Peshawar/Quetta hosting corridors
- **Lebanon–Syria border dynamics** as spontaneous returns interact with new displacement from Israeli airstrikes
- **Sudan spillover** into Chad, Egypt, and South Sudan as the world's largest displacement crisis grinds on
- **EU burden-sharing debates** versus the statistical reality that most refugees never reach Europe

## Methodology

**Primary stock figures** (16 countries) from **UNHCR Global Trends Report 2024** (published June 2025), covering refugees, people in a refugee-like situation, and other people in need of international protection at **31 December 2024**. This is UNHCR's headline hosting metric — broader than "refugees under mandate" alone, and necessary to capture Venezuelans in Colombia and Afghans in Iran/Pakistan.

**Supplementary comparison rows** (9 countries) use **Our World in Data** extracts of UNHCR Refugee Population Statistics — refugees under mandate only, end-2024 — for high-income states where Global Trends does not publish standalone totals in the main country table. These rows are flagged in the dataset as \`refugees_mandate_only\` and should not be summed with OPNIIP rows without deduplication.

**Population denominators** from Our World in Data (UN World Population Prospects), year **2023** (latest in source extract). Per-capita ratios are illustrative hosting burden, not UNHCR official "1 in N" figures (which use slightly different population bases and inclusion rules for Lebanon/Jordan).

**Income classifications** follow World Bank FY2024–2025 country income groups as cited in UNHCR Table 2. Iran's reclassification to upper-middle income in 2024 shifted regional shares materially.

**Regional groupings** are editorial assignments for dashboard filters, not UNHCR geographic regions. Palestine refugees under UNRWA mandate (5.9M) are excluded from country hosting totals in this dataset; Jordan and Lebanon per-capita figures in UNHCR's public materials include UNRWA populations separately.`,
    category: "Politics",
    imageUrl: "/images/politics-refugee-hosting-burden-hero.png",
    imageAlt:
      "Bar chart of global refugee hosting burden by country — Iran, Türkiye, and Colombia outrank the United States; Lebanon and Jordan show highest per-capita strain",
    publishedAt: "2026-07-10T23:00:00Z",
    featured: true,
    visualization: "refugee-hosting-burden",
    layout: "canvas",
  },
];
