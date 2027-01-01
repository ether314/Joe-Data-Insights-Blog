"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  ACTIVE,
  RELIANCE,
  SOURCE_NOTE,
  SURVEY,
} from "@/data/platform-earnings-swings-and-household-reliance-2026-data";

type Panel = "reliance" | "active" | "survey";

const PANELS: Record<Panel, { label: string; title: string; category: string; series: [string, string][] }> = {
  reliance: {
    label: "Reliance",
    title: "Active participants by platform share of income, % (September 2015)",
    category: "band",
    series: [["Labor platforms", "#2563eb"], ["Capital platforms", "#f59e0b"]],
  },
  active: {
    label: "How often paid",
    title: "Months with pay and share of income, % (2012 to 2015)",
    category: "measure",
    series: [["Labor platforms", "#2563eb"], ["Capital platforms", "#f59e0b"]],
  },
  survey: {
    label: "2024 survey",
    title: "Agreed with the statement, % (2024)",
    category: "statement",
    series: [["App task workers", "#0d9488"], ["All gig workers", "#94a3b8"]],
  },
};

const DATA: Record<Panel, Record<string, string | number>[]> = {
  reliance: RELIANCE,
  active: ACTIVE,
  survey: SURVEY,
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function PlatformEarningsSwingsAndHouseholdReliance2026Dashboard() {
  const [panel, setPanel] = useState<Panel>("reliance");
  const current = PANELS[panel];

  return (
    <div className="w-full space-y-4" data-viz="platform-earnings-swings-and-household-reliance-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Gig platform income</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">How much households rely on platforms</p>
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
        <h3 className="mb-3 text-lg font-bold text-slate-900">{current.title}</h3>
        <div className="h-[420px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={DATA[panel]} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis type="number" tick={TICK} unit="%" />
              <CategoryYAxis type="category" dataKey={current.category} width={130} interval={0} tick={TICK} />
              <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
              <Legend />
              {current.series.map(([key, color]) => (
                <Bar key={key} dataKey={key} fill={color} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
