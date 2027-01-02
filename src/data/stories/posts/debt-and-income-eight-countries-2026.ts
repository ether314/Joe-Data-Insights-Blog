import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { DEBT } from "../debt-income.data.ts";

const dollars = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
const of = (name: string) => {
  const rows = DEBT.find((c) => c.country === name)!.rows;
  const first = rows.find((r) => r[1] !== null)!;
  const now = rows[rows.length - 1];
  return { name, first, now, start: rows[0] };
};
const all = DEBT.map((c) => of(c.country));
const fr = of("France");
const debtTimes = fr.now[1]! / fr.first[1]!;
const gdpGrowth = Math.round(100 * (fr.now[2] / fr.start[2] - 1));
const [cn, ind, us, it, se, ae] = ["China", "India", "United States", "Italy", "Sweden", "United Arab Emirates"].map(of);

claim(it.now[3]! > us.now[3]! && us.now[3]! > fr.now[3]!, "Italy, the US and France are the three highest ratios, in that order");
claim(all.every((c) => c.now[3]! <= it.now[3]!), "Italy has the highest ratio");
claim(se.now[1]! < se.first[1]!, "Sweden's debt per person fell");
claim(ae.now[2] < ae.start[2], "UAE real GDP per person fell");
claim(debtTimes > 5 && gdpGrowth < 70, "French debt grew far faster than French income");

const table = all
  .map((c) => `| ${c.name} | ${dollars(c.now[1]!)} | ${dollars(c.now[2])} | ${c.now[3]!.toFixed(0)}% | ${c.first[3]!.toFixed(0)}% (${c.first[0]}) |`)
  .join("\n");

const content = `
In 1986 French government debt came to ${dollars(fr.first[1]!)} for each person in the country, in today's money. The IMF's forecast for 2026 is **${dollars(fr.now[1]!)}**, about **${debtTimes.toFixed(1)} times** as much. Over the same 40 years, real GDP per person rose **${gdpGrowth}%**, from ${dollars(fr.start[2])} to ${dollars(fr.now[2])}.

As a share of the economy, French debt went from ${fr.first[3]!.toFixed(0)}% of GDP to **${fr.now[3]!.toFixed(0)}%**.

## Eight countries side by side

All figures are in 2026 US dollars per person. The 2026 column is a forecast, and the last column shows where each country started.

| Country | Debt per person | Real GDP per person | Debt, % of GDP | Where it started |
| --- | ---: | ---: | ---: | ---: |
${table}

## Three patterns

**Rich countries where debt outran income.** Italy has the highest ratio of the eight at ${it.now[3]!.toFixed(0)}% of GDP, followed by the United States at ${us.now[3]!.toFixed(0)}% and France at ${fr.now[3]!.toFixed(0)}%. American debt per person is the largest in dollars, ${dollars(us.now[1]!)}, against real GDP per person of ${dollars(us.now[2])}.

**Fast growers that borrowed as they grew.** China's real GDP per person is about ${Math.round(cn.now[2] / cn.start[2])} times its 1986 level, and its debt per person about ${Math.round(cn.now[1]! / cn.first[1]!)} times its ${cn.first[0]} level. India's income and debt rose at nearly the same pace: about ${(ind.now[2] / ind.start[2]).toFixed(1)} times since 1986 for income and ${(ind.now[1]! / ind.first[1]!).toFixed(1)} times since ${ind.first[0]} for debt.

**The exceptions.** Sweden owes less per person than it did in ${se.first[0]} while real GDP per person grew ${Math.round(100 * (se.now[2] / se.start[2] - 1))}% since 1986. Germany's ratio, ${of("Germany").now[3]!.toFixed(0)}% of GDP, is about half of France's. The United Arab Emirates is the one country where real GDP per person is lower than in 1986, during decades when its population grew about eightfold.

## How to read these figures

* **Exchange rates, not purchasing power.** Each country's national-currency series is adjusted for its own inflation and converted at one set of 2026 exchange rates. At purchasing power, China's 2026 GDP per person is about $31,800 and India's about $13,000, far above the figures here.
* **China's narrower measure.** The figure here is general government debt. The IMF's broader measure, which adds local government financing vehicles and other off-budget borrowing, was 126.6% of GDP for 2025.
* **Gross, not net.** Debt is general government gross debt. It does not subtract government assets.
* **Missing years.** Debt series begin at different dates. Germany's GDP before 1991 is an estimate built from real GDP and consumer prices.

Sources:

[IMF WEO]: International Monetary Fund, World Economic Outlook database, October 2026 https://www.imf.org/en/Publications/WEO
[IMF China]: IMF Executive Board concludes 2025 Article IV consultation with China https://www.imf.org/en/news/articles/2026/02/18/pr-26053-china-imf-executive-board-concludes-2025-article-iv-consultation
[ECB]: European Central Bank, euro reference exchange rates https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
`;

export const post: Post = {
  id: "debt-and-income-eight-countries-2026",
  slug: "debt-and-income-eight-countries-2026",
  title: `French Debt per Person Is Up ${debtTimes.toFixed(1)}-Fold Since 1986. Income Is Up ${gdpGrowth}%`,
  excerpt: "Government debt and real GDP per person for eight countries, 1986 to 2026, in the same dollars.",
  content,
  category: "Economics",
  themeId: "fiscal-plumbing",
  imageUrl: "/images/thumbs/debt-and-income-eight-countries-2026.jpg",
  imageAlt: `Photo: Paris seen from above around the Arc de Triomphe, with "5.9X", how many times French government debt per person grew from 1986 to 2026`,
  publishedAt: "2027-01-01T12:05:00Z",
  visualization: "story-debt-income",
  format: "data-story",
  tags: ["government debt", "GDP per capita", "France", "IMF"],
  keyPoints: [
    `French government debt per person went from ${dollars(fr.first[1]!)} to ${dollars(fr.now[1]!)} in 2026 dollars.`,
    `Italy (${it.now[3]!.toFixed(0)}% of GDP), the United States (${us.now[3]!.toFixed(0)}%) and France (${fr.now[3]!.toFixed(0)}%) have the highest ratios of the eight.`,
    "Conversions use market exchange rates, not purchasing power.",
  ],
};
