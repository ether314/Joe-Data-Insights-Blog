"use client";

import { ASSETS, BENEFITS, LIABILITIES, TOTALS } from "@/data/stories/pentagon-balance-sheet.data";
import { Bars, Legend, StoryPanel } from "./StoryPanel";

const money = (billions: number) =>
  billions >= 1000 ? `$${(billions / 1000).toFixed(2)}T` : `$${billions.toFixed(1)}B`;

const lines = (rows: [string, number, number][], total: number, color: string) =>
  rows.map(([label, now, before]) => ({
    label,
    parts: [{ value: now, color }],
    text: money(now),
    sub: `${((100 * now) / total).toFixed(1)}% of the total · a year earlier ${money(before)}`,
  }));

export default function PentagonBalanceSheetDashboard() {
  return (
    <StoryPanel
      title="The Pentagon balance sheet"
      sub="What the Department of Defense reported it owned and owed on September 30, 2026."
      tabs={[
        { key: "assets", label: "Assets", body: <Bars bars={lines(ASSETS, TOTALS.assets, "#22d3ee")} />, note: `Total reported assets: ${money(TOTALS.assets)}.` },
        { key: "liabilities", label: "Liabilities", body: <Bars bars={lines(LIABILITIES, TOTALS.liabilities, "#fb7185")} />, note: `Total reported liabilities: ${money(TOTALS.liabilities)}.` },
        {
          key: "benefits",
          label: "Retiree benefits",
          body: (
            <>
              <Legend items={[{ name: "Money set aside", color: "#22d3ee" }, { name: "Not yet funded", color: "#fb7185" }]} />
              <Bars
                bars={BENEFITS.map(([label, owed, set]) => ({
                  label,
                  parts: [
                    { value: set, color: "#22d3ee", name: "Money set aside" },
                    { value: owed - set, color: "#fb7185", name: "Not yet funded" },
                  ],
                  text: money(owed),
                  sub: `${money(set)} set aside, ${money(owed - set)} unfunded`,
                }))}
              />
            </>
          ),
        },
      ]}
      source="Source: Department of Defense Agency Financial Report, fiscal 2026, financial section. The auditors gave a disclaimer of opinion, so these are reported figures, not audited ones."
    />
  );
}
