"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  COMPANIES,
  COMPANY_COLORS,
  QUARTERS,
  SOURCE_NOTE,
  nineMonths,
  quarterTotal,
} from "@/data/ai-capex-spend-research-2026-data";

type Panel = "quarterly" | "nine-months";

const PANELS: Record<Panel, { label: string; title: string }> = {
  quarterly: { label: "By quarter", title: "Quarterly capital spending, $ billions" },
  "nine-months": { label: "2025 vs 2026", title: "January to September, $ billions" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function AiCapexSpendResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("quarterly");
  const latest = QUARTERS[QUARTERS.length - 1];
  const before = nineMonths(2025);
  const now = nineMonths(2026);
  const compare = COMPANIES.map((c) => ({ company: c, "2025": before[c], "2026": now[c] }));
  const total2026 = COMPANIES.reduce((s, c) => s + now[c], 0);

  return (
    <div className="w-full space-y-4" data-viz="ai-capex-spend-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          Big-5 hyperscaler capex stack
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          ${Math.round(total2026)}B from January to September 2026
        </p>
        <p className="mt-2 text-sm text-sky-100/80">
          Latest quarter ({latest.quarter}): ${Math.round(quarterTotal(latest))}B, as filed with the SEC.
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
        <div className="h-[400px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            {panel === "quarterly" ? (
              <BarChart data={QUARTERS} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="quarter" tick={TICK} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}B`} />
                <Legend />
                {COMPANIES.map((c) => (
                  <Bar key={c} dataKey={c} stackId="capex" fill={COMPANY_COLORS[c]} />
                ))}
              </BarChart>
            ) : (
              <BarChart data={compare} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="company" tick={TICK} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}B`} />
                <Legend />
                <Bar dataKey="2025" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="2026" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
