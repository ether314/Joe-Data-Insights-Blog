import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { CITIES } from "../low-income-cities.data.ts";

const dollars = (v: number) => `$${v.toLocaleString("en-US")}`;
const [top, second] = CITIES;
const last = CITIES[CITIES.length - 1];
const island = CITIES.find((c) => c.state === "VT")!;
const cumberland = CITIES.find((c) => c.state === "MD")!;
const place = (c: (typeof CITIES)[number]) => `${c.city}, ${c.state}`;

claim(top.state === "MO" && second.state === "IA", "Jefferson City then Waterloo lead");
claim(top.left - second.left < 100, "the top two are nearly tied");
claim(CITIES.every((c) => c.left === c.beforeRent - 12 * c.rent), "each result is the money before rent less a year of rent");
claim(island.beforeRent === Math.max(...CITIES.map((c) => c.beforeRent)), "Island Pond has the most before rent");

const content = `
Suppose one adult with no children earns $20,000 a year and rents a one-bedroom. Where is the most money left after the bills that differ from place to place?

In our screen the answer is a near tie: **${place(top)}** with about **${dollars(top.left)}** a year left, and **${place(second)}** with about ${dollars(second.left)}. At the bottom of this short list, ${place(last)} leaves about ${dollars(last.left)}.

## Twelve places, priced at the same year's rent

| Place | One-bedroom rent, per month | Left before rent, per year | Left after rent, per year |
| --- | ---: | ---: | ---: |
${CITIES.map((c) => `| ${place(c)} | ${dollars(c.rent)} | ${dollars(c.beforeRent)} | ${dollars(c.left)} |`).join("\n")}

"Left after rent" still has to cover food beyond food aid, a phone, clothing, car payments, fuel, repairs and everything else.

## Cheap rent is not the whole story

${place(island)} has the most money before rent of the twelve, ${dollars(island.beforeRent)}, but its rent of ${dollars(island.rent)} a month pushes it to ${dollars(island.left)} after rent. ${place(cumberland)} is hurt mostly by having less to start with: ${dollars(cumberland.beforeRent)} before rent.

Big metros are much harder. In the wider 51-state screen, Washington, DC came out thousands of dollars short, and Hawaii's cheapest metro came out short too.

## What went into it

* **Income and benefits:** $20,000 in wages, food aid (SNAP), state cash credits and, where they exist, renter credits.
* **Costs:** rent, state and local income and payroll taxes, federal taxes, grocery and sales tax, utilities after low-income discounts, the cheapest internet plan, health coverage and car insurance.
* **Health coverage:** in states that expanded Medicaid the model charges no premium. In states that did not, including Georgia and Wyoming here, it uses the cheapest marketplace plan after subsidy plus out-of-pocket costs.
* **Rent:** HUD's fiscal 2027 one-bedroom Fair Market Rent for the county, taken from fmr.fyi, which republishes HUD's figures. It is a program benchmark, not a listing you can sign today.

## Read this before moving

**This is a screen, not a verdict.** We picked these twelve from a model run across all 50 states and DC, then repriced only these twelve at the fiscal 2027 rent. A state outside the list, such as South Dakota or Idaho, could move into it if repriced the same way.

**The non-rent figures are estimates.** Utilities, car insurance, local taxes and marketplace premiums are approximations, and benefit rules were read in December 2026. Food aid and renter credits were not recalculated for the repriced rents.

**Rules can change.** A federal proposal from November 2026 could limit states' ability to waive the SNAP asset test.

**Jobs are not in the model.** It assumes you can earn $20,000 wherever you live. Check that first, then check real listings.

Sources:

[HUD FMR]: HUD Fair Market Rents https://www.huduser.gov/portal/datasets/fmr.html
[fmr.fyi]: County Fair Market Rents, fiscal 2027 https://fmr.fyi/county/cole-county-mo
[USDA SNAP]: Supplemental Nutrition Assistance Program eligibility https://www.fns.usda.gov/snap/recipient/eligibility
[HealthCare.gov]: Medicaid expansion and coverage https://www.healthcare.gov/medicaid-chip/medicaid-expansion-and-you/
`;

export const post: Post = {
  id: "where-20000-dollars-goes-furthest-2027",
  slug: "where-20000-dollars-goes-furthest-2027",
  title: `Earning $20,000? Where a Single Adult Keeps the Most After Rent`,
  excerpt: `${place(top)} and ${place(second)} come out nearly tied at about $7,500 a year left, in a screen of rents, taxes, benefits and bills.`,
  content,
  category: "Consumer Finance",
  themeId: "consumer-finance-markets",
  imageUrl: "/images/thumbs/where-20000-dollars-goes-furthest-2027.jpg",
  imageAlt: `Photo: a small town main street with shops and parked cars, with "$7,526", the yearly money left after rent and bills in the top place`,
  publishedAt: "2027-01-01T12:15:00Z",
  visualization: "story-low-income-cities",
  format: "data-story",
  tags: ["cost of living", "rent", "low income", "SNAP"],
  keyPoints: [
    `${place(top)} and ${place(second)} leave about ${dollars(top.left)} and ${dollars(second.left)} a year after rent and bills.`,
    "Rent is HUD's fiscal 2027 one-bedroom benchmark for each county.",
    "Only these twelve places were repriced; other costs are modeled estimates.",
  ],
};
