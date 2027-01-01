"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  HEADLINE,
  HISTORY,
  MAKERS,
  OWNERS,
  SOURCE_NOTE,
} from "@/data/ai-compute-demand-research-2026-data";

type Panel = "owners" | "history" | "makers";

const PANELS: Record<Panel, { label: string; title: string }> = {
  owners: { label: "Owners", title: "Share of tracked AI computing power, %" },
  history: { label: "Since 2024", title: "Ownership share by quarter, %" },
  makers: { label: "Chip makers", title: "Share by chip designer, %" },
};

const SERIES = [
  ["Google", "#22c55e"],
  ["Microsoft", "#0ea5e9"],
  ["Amazon", "#f59e0b"],
  ["Meta", "#6366f1"],
  ["Oracle", "#ef4444"],
  ["All other owners", "#94a3b8"],
] as const;

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function AiComputeDemandResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("owners");

  return (
    <div className="w-full space-y-4" data-viz="ai-compute-demand-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Who owns AI compute</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          Five companies: {HEADLINE.fiveShare}% of {HEADLINE.totalMillions}M H100-equivalents ({HEADLINE.quarter})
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
            {panel === "history" ? (
              <AreaChart data={HISTORY} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="quarter" tick={TICK} />
                <YAxis tick={TICK} unit="%" domain={[0, 100]} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                {SERIES.map(([name, color]) => (
                  <Area key={name} dataKey={name} stackId="share" stroke={color} fill={color} fillOpacity={0.75} />
                ))}
              </AreaChart>
            ) : (
              <BarChart
                layout="vertical"
                data={panel === "owners" ? OWNERS.map((o) => ({ name: o.owner, share: o.share })) : MAKERS.map((m) => ({ name: m.maker, share: m.share }))}
                margin={{ top: 8, right: 24, left: 0, bottom: 8 }}
              >
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} unit="%" />
                <CategoryYAxis type="category" dataKey="name" width={112} interval={0} tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`${v}%`, "Share"]} />
                <Bar dataKey="share" fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
