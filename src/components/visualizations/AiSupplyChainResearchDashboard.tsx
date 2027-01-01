"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import { FORECAST, GROWTH, REGIONS, SOURCE_NOTE } from "@/data/ai-supply-chain-research-2026-data";

type Panel = "forecast" | "regions" | "growth";

const PANELS: Record<Panel, { label: string; title: string }> = {
  forecast: { label: "Forecast", title: "Equipment sales, US$ billions" },
  regions: { label: "Regions", title: "Billings by region, US$ billions" },
  growth: { label: "2026 growth", title: "Forecast change in 2026, %" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function AiSupplyChainResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("forecast");

  return (
    <div className="w-full space-y-4" data-viz="ai-supply-chain-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">AI hardware supply chain</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Chipmaking equipment sales</p>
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
            {panel === "forecast" ? (
              <BarChart data={FORECAST} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}B`} />
                <Legend />
                <Bar dataKey="Wafer fab" stackId="s" fill="#2563eb" />
                <Bar dataKey="Test" stackId="s" fill="#f59e0b" />
                <Bar dataKey="Assembly and packaging" stackId="s" fill="#0d9488" />
              </BarChart>
            ) : panel === "regions" ? (
              <BarChart layout="vertical" data={REGIONS} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} />
                <CategoryYAxis type="category" dataKey="region" width={100} interval={0} tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}B`} />
                <Legend />
                <Bar dataKey="2024" fill="#94a3b8" />
                <Bar dataKey="2025" fill="#2563eb" />
              </BarChart>
            ) : (
              <BarChart layout="vertical" data={GROWTH} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} unit="%" />
                <CategoryYAxis type="category" dataKey="segment" width={140} interval={0} tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`${v}%`, "Forecast change"]} />
                <Bar dataKey="pct" fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
