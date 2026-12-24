# Corrected copy: humanoid-robot-platforms-compared-2026

Prepared December 24, 2026, for use if the owner restores the article. **Not wired in.** Based on lane 1's saved page in `recovered/humanoid-robot-platforms-compared-2026/` on `claude/zealous-rubin-538sq1`; the findings are in `lane3-review-humanoid.md`. No new requests were made: sources are those opened for that review.

## Text changes

### 1. Title

Old:

> Charted: The Whole History of Humanoid Robots, 361 Versions Since 2005 and Only 91 Shipping Today

New:

> Charted: 361 Humanoid Robot Versions, and Only 91 Shipping Today

Source: The article's own dashboard data: Honda's ASIMO is absent

### 2. Description and standfirst

Old:

> Every humanoid robot version on record, from the 2005 research walkers to 100 new versions unveiled in 2026: 361 versions

New:

> Humanoid robot versions from 2005 research walkers to 100 new ones unveiled in 2026: 361 versions

Source: The article's own dashboard data: Honda's ASIMO is absent

### 3. Scope paragraph, after the existing last sentence

Old:

> so this is the history of the versions on record, not of every humanoid ever built.

New:

> so this is the history of the versions on record, not of every humanoid ever built. Honda's ASIMO is not included.

Source: The article's own dashboard data, maker census entry for Honda

### 4. Takeaway, prices

Old:

> 216 of 361 have no public price at all.

New:

> 216 of 361 have no dollar price.

Source: The article's own dashboard data: 10 of the 216 have lease, target, quote or estimate pricing

### 5. Prices section

Old:

> Of 361 versions, 216 have no public price at all.

New:

> Of 361 versions, 216 have no dollar price; 206 have no public price of any kind.

Source: The article's own dashboard data

### 6. Takeaway, evidence

Old:

> 14 versions have independent verification and 53 have a named customer deployment.

New:

> 14 versions have independent verification, and for another 53 the strongest evidence is a customer deployment.

Source: The article's own dashboard data: 7 of the 53 name no customer

### 7. Evidence section

Old:

> 14 versions have independent verification and 53 have a named customer deployment. 149 rest

New:

> By the strongest evidence for each version, 14 have independent verification and 53 a customer deployment. Across both groups, 58 name a customer. 149 rest

Source: The article's own dashboard data

### 8. Chips section

Old:

> and ended LPDDR4 modules on April 30, 2026;

New:

> and announced on April 30, 2026 that it will end its LPDDR4 modules, with last shipments in July 2027;

Source: [CNX Software](https://www.cnx-software.com/2026/04/30/nvidia-phases-out-several-jetson-modules-due-to-high-lpddr4-memory-pricing/)

### 9. Volume section

Old:

> Unitree says it has shipped 18,000 bipeds through July 2026 and AgiBot says 20,000 units of all forms through September 2026

New:

> Unitree says it has produced 18,000 bipeds through July 2026 and AgiBot says it has produced 20,000 units of all forms through September 2026

Source: [Humanoids Daily, Unitree](https://www.humanoidsdaily.com/companies/unitree-robotics); [Humanoids Daily, AgiBot](https://www.humanoidsdaily.com/companies/agibot)

### 10. Volume section

Old:

> Ten of the 26 shipment rows name a maker without a usable unit count

New:

> Eight of the 26 shipment rows name a maker without a usable unit count

Source: The article's own dashboard data

### 11. Valuations

Old:

> followed by Hugging Face including Pollen Robotics ($12.9B), AgiBot ($7.1B) and NEURA Robotics ($7.0B).

New:

> followed by AgiBot (about $9B, reported) and NEURA Robotics ($7.0B, a Bloomberg report the company has not confirmed). Hugging Face, which owns Pollen Robotics, is left out: its $12.9B is the price Nvidia agreed to pay for the whole AI company.

Source: [TechNode, December 2, 2026](https://technode.com/2026/12/02/agibot-reportedly-raises-billions-of-yuan-at-valuation-above-9-billion/); The article's own dashboard data, Hugging Face and NEURA rows

## Data changes

Names are the dataset keys in `dashboard-data.json`. The page runs a compiled script, so apply these wherever the restored build gets its data. The takeaway strings in the data repeat text changes 4 and 6.

| Where | Old | New | Source |
| --- | --- | --- | --- |
| `I[21].p` | Unitree (bipeds, cumulative to Jul 2026) | Unitree (bipeds produced, cumulative to Jul 2026) | [Humanoids Daily, Unitree](https://www.humanoidsdaily.com/companies/unitree-robotics) |
| `I[22].p` | AgiBot (all forms, cumulative to Sep 2026) | AgiBot (all forms produced, cumulative to Sep 2026) | [Humanoids Daily, AgiBot](https://www.humanoidsdaily.com/companies/agibot) |
| `A[1].val` | 7100000000 | 9000000000 | [TechNode, December 2, 2026](https://technode.com/2026/12/02/agibot-reportedly-raises-billions-of-yuan-at-valuation-above-9-billion/) |
| `A[55].val` | 12930300000 | remove the field, so it is not ranked | The article's own dashboard data: the row says Nvidia is acquiring the company |
| `U[1].item` | LPDDR4 Jetson end-of-life, 30 Apr 2026 | LPDDR4 Jetson end-of-life announced, 30 Apr 2026 | [CNX Software](https://www.cnx-software.com/2026/04/30/nvidia-phases-out-several-jetson-modules-due-to-high-lpddr4-memory-pricing/) |

## Still to decide

- **Hero image** says "The whole history of humanoid robots". It needs a new headline to match the title, or ASIMO needs adding with sourced specifications.
- **Photos:** 293 of the 349 are marked all rights reserved. Showing them is the owner's decision.
- **Unchanged and unconfirmed:** Omdia's 13,318 (the cited article says about 13,000), Unitree near $42B (fits a November 10 close), and the individual robot specifications, which were not checked.
