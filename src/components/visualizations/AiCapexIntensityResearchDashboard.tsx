"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { HISTORY, LATEST, SOURCE_NOTE } from "@/data/ai-capex-intensity-research-2026-data";

type Panel = "latest" | "history";

const PANELS: Record<Panel, { label: string; title: string }> = {
  latest: { label: "Latest 12 months", title: "Percent of revenue, latest twelve months" },
  history: { label: "Since fiscal 2020", title: "Capital spending as a share of revenue, %" },
};

const COLORS = {
  Oracle: "#dc2626",
  Meta: "#7c3aed",
  Microsoft: "#2563eb",
  Alphabet: "#0d9488",
  Amazon: "#f59e0b",
} as const;

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function AiCapexIntensityResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("latest");

  return (
    <div className="w-full space-y-4" data-viz="ai-capex-intensity-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Five technology companies</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          Capital spending as a share of revenue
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
            {panel === "latest" ? (
              <BarChart data={LATEST} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="company" tick={TICK} />
                <YAxis tick={TICK} unit="%" />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                <Bar dataKey="intensity" name="Capital spending" fill="#2563eb" />
                <Bar dataKey="fcf" name="Free cash flow margin" fill="#94a3b8" />
              </BarChart>
            ) : (
              <LineChart data={HISTORY} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} unit="%" />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                {(Object.keys(COLORS) as (keyof typeof COLORS)[]).map((name) => (
                  <Line key={name} dataKey={name} stroke={COLORS[name]} strokeWidth={2} />
                ))}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
