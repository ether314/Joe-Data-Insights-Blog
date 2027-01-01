"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  BY_SOURCE,
  COVERAGE,
  NEED_VS_FLOWS,
  SOURCE_NOTE,
} from "@/data/adaptation-economics-research-2026-data";

type Panel = "need" | "sources" | "insurance";

const PANELS: Record<Panel, { label: string; title: string }> = {
  need: { label: "Need vs flows", title: "Developing countries: adaptation finance, $ billions a year" },
  sources: { label: "Who provides it", title: "Adaptation finance by source, $ billions (2021 international public read from the bar)" },
  insurance: { label: "Insurance cover", title: "Share of catastrophe protection need covered, 2025 (North America: range since 2015)" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };
const KIND_COLOR: Record<string, string> = { actual: "#0ea5e9", goal: "#94a3b8", need: "#dc2626" };

export function AdaptationEconomicsResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("need");

  return (
    <div className="w-full space-y-4" data-viz="adaptation-economics-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          Adaptation economics — who pays before policy catches up
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          $305 billion a year needed by 2035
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
            {panel === "sources" ? (
              <BarChart data={BY_SOURCE} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}B`} />
                <Legend />
                <Bar dataKey="International public" stackId="s" fill="#2563eb" />
                <Bar dataKey="Domestic public" stackId="s" fill="#0d9488" />
                <Bar dataKey="Private" stackId="s" fill="#f59e0b" />
              </BarChart>
            ) : panel === "need" ? (
              <BarChart layout="vertical" data={NEED_VS_FLOWS} margin={{ top: 8, right: 24, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} />
                <CategoryYAxis type="category" dataKey="name" width={130} interval={0} tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`$${v}B`, "A year"]} />
                <Bar dataKey="billions" radius={[0, 4, 4, 0]}>
                  {NEED_VS_FLOWS.map((d) => (
                    <Cell key={d.name} fill={KIND_COLOR[d.kind]} />
                  ))}
                </Bar>
              </BarChart>
            ) : (
              <BarChart layout="vertical" data={COVERAGE} margin={{ top: 8, right: 24, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} unit="%" />
                <CategoryYAxis type="category" dataKey="region" width={130} interval={0} tick={TICK} />
                <Tooltip
                  contentStyle={TOOLTIP}
                  formatter={(_v, _n, item) => [(item?.payload as { label: string }).label, "Covered"]}
                />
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
