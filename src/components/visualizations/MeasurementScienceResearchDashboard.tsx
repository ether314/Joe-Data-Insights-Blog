"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import { CITED, PUBLICATIONS, SHARES, SOURCE_NOTE, SPEND } from "@/data/measurement-science-research-2026-data";

type Panel = {
  label: string;
  title: string;
  kind: string;
  data: Record<string, string | number | null>[];
  category: string;
  unit: string;
  series: string[][];
};

const PANELS: Panel[] = [
  { label: "Spending", title: "R&D spending, 2022, US$ billion", kind: "hbar", data: SPEND, category: "economy", unit: "", series: [["US$ billion", "#2563eb"]] },
  { label: "Intensity", title: "R&D spending as a share of GDP, %", kind: "hbar", data: SPEND, category: "economy", unit: "%", series: [["% of GDP", "#0d9488"]] },
  { label: "World share", title: "Share of world R&D spending, %", kind: "bar", data: SHARES, category: "region", unit: "%", series: [["2000", "#94a3b8"], ["2010", "#f59e0b"], ["2022", "#2563eb"]] },
  { label: "Papers", title: "Science and engineering articles, 2002-2024", kind: "line", data: PUBLICATIONS, category: "year", unit: "", series: [["China", "#dc2626"], ["United States", "#2563eb"], ["India", "#f59e0b"], ["Germany", "#94a3b8"], ["United Kingdom", "#7c3aed"], ["Japan", "#0d9488"]] },
  { label: "Citations", title: "Index of top 1% most cited articles (world = 1)", kind: "line", data: CITED, category: "year", unit: "", series: [["United States", "#2563eb"], ["European Union", "#7c3aed"], ["China", "#dc2626"], ["India", "#f59e0b"], ["Japan", "#0d9488"]] },
];

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function MeasurementScienceResearchDashboard() {
  const [index, setIndex] = useState(0);
  const current = PANELS[index];
  const tall = current.kind === "hbar" && current.data.length > 10;

  return (
    <div className="w-full space-y-4" data-viz="measurement-science-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Science</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Where research is funded and published</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PANELS.map((panel, i) => (
          <button
            aria-pressed={index === i}
            key={panel.label}
            type="button"
            onClick={() => setIndex(i)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              index === i ? "bg-blue-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {panel.label}
          </button>
        ))}
      </div>

      <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <h3 className="mb-3 text-lg font-bold text-slate-900">{current.title}</h3>
        <div className={`w-full min-w-0 ${tall ? "h-[760px]" : "h-[420px]"}`}>
          <ResponsiveContainer width="100%" height="100%">
            {current.kind === "line" ? (
              <LineChart data={current.data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey={current.category} tick={TICK} minTickGap={24} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} />
                <Legend />
                {current.series.map(([key, color]) => (
                  <Line key={key} dataKey={key} stroke={color} strokeWidth={2} dot={false} />
                ))}
              </LineChart>
            ) : (
              <BarChart
                layout={current.kind === "hbar" ? "vertical" : "horizontal"}
                data={current.data}
                margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                {current.kind === "hbar" ? (
                  <XAxis type="number" tick={TICK} unit={current.unit} />
                ) : (
                  <XAxis dataKey={current.category} tick={TICK} minTickGap={8} />
                )}
                {current.kind === "hbar" ? (
                  <CategoryYAxis type="category" dataKey={current.category} width={120} interval={0} tick={TICK} />
                ) : (
                  <YAxis tick={TICK} unit={current.unit} />
                )}
                <Tooltip contentStyle={TOOLTIP} />
                <Legend />
                {current.series.map(([key, color]) => (
                  <Bar key={key} dataKey={key} fill={color} />
                ))}
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
