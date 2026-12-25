"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  BONDS,
  COMPANIES,
  HEADLINE,
  SOURCE_NOTE,
  YEARS,
} from "@/data/ai-financing-research-2026-data";

type Panel = "years" | "companies" | "bonds";

const PANELS: Record<Panel, { label: string; title: string }> = {
  years: { label: "Cash vs spending", title: "Five companies combined, US$ billions" },
  companies: { label: "By company", title: "First three quarters of 2026, US$ billions" },
  bonds: { label: "Bonds sold", title: "SEC-registered bonds, US$ billions" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function AiFinancingResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("years");
  const data = (panel === "years" ? YEARS : panel === "companies" ? COMPANIES : BONDS) as Record<
    string,
    string | number
  >[];
  const series =
    panel === "years"
      ? [
          { key: "Operating cash flow", name: "Operating cash flow", color: "#2563eb" },
          { key: "Capital spending", name: "Capital spending", color: "#f59e0b" },
        ]
      : panel === "companies"
        ? [
            { key: "ocf", name: "Operating cash flow", color: "#2563eb" },
            { key: "capex", name: "Capital spending", color: "#f59e0b" },
          ]
        : [
            { key: "2025", name: "2025", color: "#94a3b8" },
            { key: "2026 to 15 Dec", name: "2026 to 15 Dec", color: "#2563eb" },
          ];

  return (
    <div className="w-full space-y-4" data-viz="ai-financing-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          How the AI build-out is paid for
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          Capital spending at {HEADLINE.pct2026}% of operating cash flow (2026, Q1-Q3)
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.keys(PANELS) as Panel[]).map((id) => (
          <button
            aria-pressed={panel === id}
            key={id}
            type="button"
            onClick={() => setPanel(id)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              panel === id ? "bg-blue-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {PANELS[id].label}
          </button>
        ))}
      </div>

      <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <h3 className="mb-3 text-lg font-bold text-slate-900">{PANELS[panel].title}</h3>
        <div className="h-[420px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis dataKey={panel === "years" ? "period" : "company"} tick={TICK} />
              <YAxis tick={TICK} />
              <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}B`} />
              <Legend />
              {series.map((s) => (
                <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
