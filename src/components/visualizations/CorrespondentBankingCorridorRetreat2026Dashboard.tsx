"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  HEADLINE,
  REGIONS,
  SOURCE_NOTE,
  TRAFFIC,
} from "@/data/correspondent-banking-corridor-retreat-2026-data";

type Panel = "traffic" | "regions";

const PANELS: Record<Panel, { label: string; title: string }> = {
  traffic: { label: "Links vs payments", title: "Index, January 2011 = 100" },
  regions: { label: "By region", title: "Fall in active correspondents, 2011 to 2022, %" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function CorrespondentBankingCorridorRetreat2026Dashboard() {
  const [panel, setPanel] = useState<Panel>("traffic");

  return (
    <div className="w-full space-y-4" data-viz="correspondent-banking-corridor-retreat-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Cross-border payments</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Active correspondent links</p>
        <p className="mt-1 text-sm text-slate-300">
          Down {HEADLINE.linksDeclinePct}% and corridors down {HEADLINE.corridorDeclinePct}%, 2011 to 2022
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
            {panel === "traffic" ? (
              <LineChart data={TRAFFIC} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} domain={[50, "auto"]} />
                <Tooltip contentStyle={TOOLTIP} />
                <Legend />
                <Line dataKey="Correspondent relationships" stroke="#dc2626" strokeWidth={2} />
                <Line dataKey="Payment messages" stroke="#2563eb" strokeWidth={2} />
              </LineChart>
            ) : (
              <BarChart layout="vertical" data={REGIONS} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} unit="%" />
                <CategoryYAxis type="category" dataKey="region" width={140} interval={0} tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                <Bar dataKey="all" name="All currencies" fill="#2563eb" />
                <Bar dataKey="usd" name="US dollar" fill="#f59e0b" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
