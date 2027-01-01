"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  APPEALS,
  HEADLINE,
  HISTORY,
  HOSTS,
  SOURCE_NOTE,
} from "@/data/migration-humanitarian-research-2026-data";

type Panel = "appeals" | "hosts" | "history";

const PANELS: Record<Panel, { label: string; title: string }> = {
  appeals: { label: "Funding", title: "2025 appeals: share funded, %" },
  hosts: { label: "Host countries", title: "Refugees and others needing protection, end 2025, millions" },
  history: { label: "Displacement", title: "Displaced people by category, year end, millions" },
};

const CATEGORIES = [
  ["Internally displaced", "#475569"],
  ["Refugees", "#2563eb"],
  ["Asylum seekers", "#0d9488"],
  ["Others needing protection", "#f59e0b"],
] as const;

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function MigrationHumanitarianResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("appeals");

  return (
    <div className="w-full space-y-4" data-viz="migration-humanitarian-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          Displacement and the aid funding gap
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          {HEADLINE.displacedMillions2025} million displaced, appeals {HEADLINE.appealFundedPct2025}% funded (2025)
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
        <div className="h-[460px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            {panel === "history" ? (
              <BarChart data={HISTORY} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}M`} />
                <Legend />
                {CATEGORIES.map(([name, color]) => (
                  <Bar key={name} dataKey={name} stackId="p" fill={color} />
                ))}
              </BarChart>
            ) : (
              <BarChart
                layout="vertical"
                data={(panel === "appeals" ? APPEALS : HOSTS) as Record<string, string | number>[]}
                margin={{ top: 8, right: 24, left: 0, bottom: 8 }}
              >
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} />
                <CategoryYAxis
                  type="category"
                  dataKey={panel === "appeals" ? "appeal" : "country"}
                  width={130}
                  interval={0}
                  tick={TICK}
                />
                <Tooltip
                  contentStyle={TOOLTIP}
                  formatter={(v) => (panel === "appeals" ? [`${v}%`, "Funded"] : [`${v}M`, "People"])}
                />
                <Bar dataKey={panel === "appeals" ? "pct" : "millions"} fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
