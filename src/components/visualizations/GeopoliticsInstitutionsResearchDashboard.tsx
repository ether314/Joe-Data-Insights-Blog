"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  MEMBERS,
  SOURCE_NOTE,
  VETOES,
} from "@/data/geopolitics-institutions-research-2026-data";

type Panel = "votes" | "vetoes";

const PANELS: Record<Panel, { label: string; title: string }> = {
  votes: { label: "Votes vs GDP", title: "Voting shares and share of world GDP, %" },
  vetoes: { label: "Vetoes", title: "Security Council vetoes by year (2026 to October 30)" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function GeopoliticsInstitutionsResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("votes");

  return (
    <div className="w-full space-y-4" data-viz="geopolitics-institutions-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Global institutions</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          Who holds the keys: voting power vs economic weight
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
        <div className="h-[520px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            {panel === "votes" ? (
              <BarChart layout="vertical" data={MEMBERS} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} unit="%" />
                <CategoryYAxis type="category" dataKey="name" width={96} interval={0} tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                <Bar dataKey="imf" name="IMF votes" fill="#2563eb" />
                <Bar dataKey="ibrd" name="World Bank votes" fill="#0d9488" />
                <Bar dataKey="gdp" name="World GDP (PPP), 2025" fill="#f59e0b" />
              </BarChart>
            ) : (
              <BarChart data={VETOES} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} allowDecimals={false} />
                <Tooltip contentStyle={TOOLTIP} />
                <Legend />
                <Bar dataKey="United States" stackId="v" fill="#2563eb" />
                <Bar dataKey="Russia" stackId="v" fill="#dc2626" />
                <Bar dataKey="China" stackId="v" fill="#f59e0b" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
