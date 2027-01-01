"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  CREDIT,
  OUTLAYS,
  SOURCE_NOTE,
  TAX_BREAKS,
} from "@/data/fiscal-plumbing-research-2026-data";

type Panel = "breaks" | "outlays" | "credit";

const PANELS: Record<Panel, { label: string; title: string }> = {
  breaks: { label: "Tax breaks", title: "Largest tax expenditures, FY2026, $ billions" },
  outlays: { label: "Outlays", title: "Selected federal outlays, FY2026, $ billions" },
  credit: { label: "Loans and guarantees", title: "Federal credit exposure, 2026, $ trillions" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function FiscalPlumbingResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("breaks");
  const data = panel === "breaks" ? TAX_BREAKS : panel === "outlays" ? OUTLAYS : CREDIT;
  const unit = panel === "credit" ? "T" : "B";

  return (
    <div className="w-full space-y-4" data-viz="fiscal-plumbing-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          Fiscal plumbing — trust funds, tax breaks and guarantees
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          About $2.3 trillion of tax breaks in FY2026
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
            <BarChart
              layout="vertical"
              data={data as Record<string, string | number>[]}
              margin={{ top: 8, right: 24, left: 0, bottom: 8 }}
            >
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis type="number" tick={TICK} />
              <CategoryYAxis type="category" dataKey="name" width={130} interval={0} tick={TICK} />
              <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`$${v}${unit}`, "Amount"]} />
              <Bar dataKey={panel === "credit" ? "trillions" : "billions"} fill="#2563eb" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
