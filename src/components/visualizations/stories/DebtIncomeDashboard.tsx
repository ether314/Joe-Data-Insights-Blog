"use client";

import { DEBT } from "@/data/stories/debt-income.data";
import { Lines, StoryPanel } from "./StoryPanel";

const COLORS = ["#22d3ee", "#fb923c", "#a78bfa", "#fb7185", "#4ade80", "#fde047", "#60a5fa", "#f9a8d4"];
const dollars = (v: number) => `$${Math.round(v / 1000)}k`;
const percent = (v: number) => `${Math.round(v)}%`;

const series = (column: 1 | 2 | 3) =>
  DEBT.map((c, i) => ({
    name: c.country,
    color: COLORS[i],
    points: c.rows.filter((r) => r[column] !== null).map((r) => [r[0], r[column] as number] as [number, number]),
  }));

export default function DebtIncomeDashboard() {
  const chart = (column: 1 | 2 | 3, format: (v: number) => string, label: string) => (
    <Lines series={series(column)} from={1986} to={2026} format={format} label={label} />
  );
  return (
    <StoryPanel
      title="Debt and income, eight countries"
      sub="1986–2026. Tap a country to pick out its line. 2026 is an IMF forecast."
      tabs={[
        { key: "ratio", label: "Debt % of GDP", body: chart(3, percent, "Government debt as a share of GDP, 1986 to 2026"), note: "Lines start where the IMF series starts for that country." },
        { key: "debt", label: "Debt per person", body: chart(1, dollars, "Government debt per person in 2026 US dollars, 1986 to 2026"), note: "2026 US dollars, adjusted for each country's inflation, at 2026 exchange rates." },
        { key: "gdp", label: "Real GDP per person", body: chart(2, dollars, "Real GDP per person in 2026 US dollars, 1986 to 2026"), note: "2026 US dollars at 2026 exchange rates, not purchasing power." },
      ]}
      source="Source: IMF World Economic Outlook, October 2026 (general government gross debt, GDP, population); exchange rates from the ECB, the IMF and FRED. Germany's GDP before 1991 is an estimate."
    />
  );
}
