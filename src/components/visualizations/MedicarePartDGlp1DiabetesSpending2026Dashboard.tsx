"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  BY_YEAR,
  DRUGS_2025,
  SOURCE_NOTE,
  TOP_DRUGS_2025,
} from "@/data/medicare-part-d-glp-1-diabetes-spending-2026-data";

type Panel = "years" | "drugs" | "top";

const PANELS: Record<Panel, { label: string; title: string }> = {
  years: { label: "By year", title: "GLP-1 diabetes drug spending in Part D, US$ billions" },
  drugs: { label: "GLP-1 drugs", title: "2025 spending by GLP-1 drug, US$ billions" },
  top: { label: "Top Part D drugs", title: "Largest drugs in Part D, 2025, US$ billions" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function MedicarePartDGlp1DiabetesSpending2026Dashboard() {
  const [panel, setPanel] = useState<Panel>("years");
  const data = (panel === "years" ? BY_YEAR : panel === "drugs" ? DRUGS_2025 : TOP_DRUGS_2025) as Record<
    string,
    string | number
  >[];

  return (
    <div className="w-full space-y-4" data-viz="medicare-part-d-glp-1-diabetes-spending-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Medicare Part D</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">GLP-1 share of Part D spend</p>
        <p className="mt-1 text-sm text-slate-300">
          {BY_YEAR[BY_YEAR.length - 1].share}% of gross drug spending in 2025, up from {BY_YEAR[0].share}% in 2020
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
              <XAxis
                dataKey={panel === "years" ? "year" : "drug"}
                tick={TICK}
                interval={0}
                angle={panel === "top" ? -30 : 0}
                textAnchor={panel === "top" ? "end" : "middle"}
                height={panel === "top" ? 70 : 30}
              />
              <YAxis tick={TICK} />
              <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`$${v}B`, "Gross spending"]} />
              <Bar dataKey="spend" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
