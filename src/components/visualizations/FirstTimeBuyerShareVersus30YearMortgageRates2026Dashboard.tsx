"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import { ROWS, SOURCE_NOTE } from "@/data/first-time-buyer-share-versus-30-year-mortgage-rates-2026-data";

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
  { label: "Share", title: "First-time buyers as a share of purchases, %", kind: "bar", data: ROWS, category: "year", unit: "%", series: [["First-time share", "#2563eb"]] },
  { label: "Age", title: "Median age of first-time buyers", kind: "bar", data: ROWS, category: "year", unit: "", series: [["Median age", "#0d9488"]] },
  { label: "Mortgage rate", title: "Average 30-year rate, July to June, %", kind: "bar", data: ROWS, category: "year", unit: "%", series: [["Average rate", "#f59e0b"]] },
];

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function FirstTimeBuyerShareVersus30YearMortgageRates2026Dashboard() {
  const [index, setIndex] = useState(0);
  const current = PANELS[index];
  const tall = current.kind === "hbar" && current.data.length > 10;

  return (
    <div className="w-full space-y-4" data-viz="first-time-buyer-share-versus-30-year-mortgage-rates-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Home buying</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">First-time buyers and mortgage rates</p>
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
            {(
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
