"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  DENSITY,
  HEADLINE,
  INDUSTRIES,
  REGIONS,
  SOURCE_NOTE,
} from "@/data/industrial-robotics-research-2026-data";

type Panel = "regions" | "industries" | "density";

const PANELS: Record<Panel, { label: string; title: string }> = {
  regions: { label: "Regions", title: "Annual installations, thousand units" },
  industries: { label: "Industries", title: "2025 installations by industry, thousand units" },
  density: { label: "Density", title: "Robots per 10,000 manufacturing workers, 2025" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function IndustrialRoboticsResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("regions");

  return (
    <div className="w-full space-y-4" data-viz="industrial-robotics-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Industrial robots</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          {HEADLINE.installations2025.toLocaleString("en-US")} installed in 2025, {HEADLINE.chinaSharePct}% in China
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
        <div className="h-[440px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            {panel === "regions" ? (
              <BarChart data={REGIONS} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}k`} />
                <Legend />
                <Bar dataKey="Asia" fill="#2563eb" />
                <Bar dataKey="Europe" fill="#f59e0b" />
                <Bar dataKey="Americas" fill="#0d9488" />
              </BarChart>
            ) : (
              <BarChart
                layout="vertical"
                data={(panel === "industries" ? INDUSTRIES : DENSITY) as Record<string, string | number>[]}
                margin={{ top: 8, right: 24, left: 0, bottom: 8 }}
              >
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} />
                <CategoryYAxis
                  type="category"
                  dataKey={panel === "industries" ? "industry" : "country"}
                  width={130}
                  interval={0}
                  tick={TICK}
                />
                <Tooltip
                  contentStyle={TOOLTIP}
                  formatter={(v) =>
                    panel === "industries" ? [`${v}k`, "Installations"] : [`${v}`, "Robots per 10,000"]
                  }
                />
                <Bar dataKey={panel === "industries" ? "thousands" : "robots"} fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
