import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { ASSETS, BENEFITS, LIABILITIES, TOTALS } from "../pentagon-balance-sheet.data.ts";

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const trillions = (billions: number) => `$${(billions / 1000).toFixed(1)} trillion`;
const asset = (name: string) => ASSETS.find((a) => a[0] === name)![1];
const net = TOTALS.assets - TOTALS.liabilities;
const treasury = asset("Treasury securities held") + asset("Cash balance with the Treasury");
const [benefits, benefitsBefore] = [LIABILITIES[0][1], LIABILITIES[0][2]];
const setAside = sum(BENEFITS.map((b) => b[2]));

claim(Math.abs(sum(ASSETS.map((a) => a[1])) - TOTALS.assets) < 0.3, "asset lines add to the total");
claim(Math.abs(sum(LIABILITIES.map((a) => a[1])) - TOTALS.liabilities) < 0.3, "liability lines add to the total");
claim(Math.abs(sum(BENEFITS.map((b) => b[1])) - benefits) < 0.3, "benefit lines add to the total");
claim(treasury / TOTALS.assets > 0.7, "Treasury balances and securities are over 70% of assets");
claim(benefits / TOTALS.liabilities > 0.95, "benefits are over 95% of liabilities");

const content = `
The Department of Defense, which its own documents now call the Department of War, reported **${trillions(TOTALS.assets)} in assets** and **${trillions(TOTALS.liabilities)} in liabilities** on September 30, 2026. On paper it owes about $${Math.round(-net)} billion more than it owns.

One thing comes first: the auditors issued a **disclaimer of opinion**, the ninth department-wide audit in a row without a clean result. They could not get enough evidence to say whether these statements are right. Treat every figure below as reported, not verified.

## The assets are mostly government IOUs, not weapons

Treasury securities plus the department's cash balance with the Treasury come to $${Math.round(treasury).toLocaleString("en-US")} billion, about **${Math.round((100 * treasury) / TOTALS.assets)}% of all assets**. Most of the securities belong to two retiree funds: the Military Retirement Fund ($2,010 billion) and the fund for Medicare-age retiree health care ($469 billion).

| Asset | Sep. 30, 2026 | Sep. 30, 2025 |
| --- | ---: | ---: |
${ASSETS.map(([name, now, before]) => `| ${name} | $${now.toFixed(1)}B | $${before.toFixed(1)}B |`).join("\n")}

Property, plant and equipment, the line where ships, aircraft and buildings sit, is carried at $${asset("Property, plant and equipment").toFixed(0)} billion after depreciation. That is an accounting value, not what it would cost to replace the force. Land is no longer given a value at all from fiscal 2026.

## The liabilities are mostly people

Pensions, retiree health care and other benefits are $${Math.round(benefits).toLocaleString("en-US")} billion, about **${Math.round((100 * benefits) / TOTALS.liabilities)}% of all liabilities**, up $${Math.round(benefits - benefitsBefore)} billion in a year. Of that increase, $264 billion came from changes in actuarial assumptions.

About $${Math.round(setAside).toLocaleString("en-US")} billion has been set aside against these benefits, leaving $${Math.round(benefits - setAside).toLocaleString("en-US")} billion unfunded. Health care for retirees under 65 has no fund at all.

| Benefit | Owed | Set aside |
| --- | ---: | ---: |
${BENEFITS.map(([name, owed, set]) => `| ${name} | $${owed.toFixed(1)}B | $${set.toFixed(1)}B |`).join("\n")}

The report also discloses an error in its own numbers: a discount rate of 3.3% was used for Medicare-age retiree health where 3.4% was documented, which overstates that liability by $33.2 billion.

## What is not on the balance sheet

* **Orders placed but not yet delivered:** $854.5 billion.
* **Deferred building maintenance:** $321.5 billion, plus $3.5 billion for equipment.
* **Possible legal losses not booked:** between $0.9 billion and $23.2 billion.
* **PFAS cleanup:** costs beyond investigation are not estimated.

## Why the auditors could not sign

The auditors reported 14 material weaknesses. Among the balances they say may be wrong are most of the $204 billion of operating materials and supplies, and more than $600 billion of property at the Army, Navy and Air Force. Spare parts and equipment for the F-35 program are missing from the statements entirely, as is a full accounting of property held by contractors.

A gap between assets and liabilities also does not mean the department is about to run out of money. Congress funds it each year, and future benefit payments do not all fall due at once.

Sources:

[AFR]: Department of War, Agency Financial Report, fiscal 2026, Financial Section https://comptroller.war.gov/Portals/45/Documents/afr/fy2026/4_Financial_Section.pdf
[DOWIG]: Inspector General, Independent Auditor's Reports on the FY 2026 and FY 2025 Financial Statements, DOWIG-2027-032 https://media.defense.gov/2026/Nov/17/2004027998/-1/-1/1/INDEPENDENT%20AUDITOR%C3%A2%E2%82%AC%E2%84%A2S%20REPORTS%20ON%20THE%20DOW%20FY%202026%20AND%20FY%202025%20FINANCIAL%20STATEMENTS%20(REPORT%20NO.%20DOWIG-2027-032).PDF
`;

export const post: Post = {
  id: "pentagon-balance-sheet-fy2026",
  slug: "pentagon-balance-sheet-fy2026",
  title: `The Pentagon Reports ${trillions(TOTALS.assets)} in Assets. Most of It Is Not Weapons`,
  excerpt: `The fiscal 2026 balance sheet: ${trillions(TOTALS.liabilities)} owed, mostly to retirees, and auditors who could not vouch for the numbers.`,
  content,
  category: "Finance",
  themeId: "fiscal-plumbing",
  imageUrl: "/images/thumbs/pentagon-balance-sheet-fy2026.jpg",
  imageAlt: `Photo: a US Navy radar plane on the flight deck of a museum aircraft carrier, with "$4.9T", the assets the Department of Defense reported for fiscal 2026`,
  publishedAt: "2027-01-01T12:00:00Z",
  visualization: "story-pentagon-balance-sheet",
  format: "data-story",
  tags: ["Pentagon", "defense", "balance sheet", "audit"],
  keyPoints: [
    `Reported assets were ${trillions(TOTALS.assets)} and liabilities ${trillions(TOTALS.liabilities)} on September 30, 2026.`,
    `Retiree and employee benefits are about ${Math.round((100 * benefits) / TOTALS.liabilities)}% of the liabilities.`,
    "Auditors issued a disclaimer of opinion, so the figures are not verified.",
  ],
};
