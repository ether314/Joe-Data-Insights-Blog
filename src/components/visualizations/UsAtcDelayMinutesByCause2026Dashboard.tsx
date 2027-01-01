"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import { AIRLINE, ANNUAL, BY_CAUSE, CAUSES, SOURCE_NOTE } from "@/data/us-atc-delay-minutes-by-cause-2026-data";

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
  { label: "Causes in 2025", title: "FAA delay minutes by cause, millions, 2025", kind: "hbar", data: CAUSES, category: "cause", unit: "", series: [["millions", "#2563eb"]] },
  { label: "Delays by year", title: "Delays logged by the FAA", kind: "bar", data: ANNUAL, category: "year", unit: "", series: [["Delays", "#2563eb"]] },
  { label: "Minutes by cause", title: "FAA delay minutes by cause, millions", kind: "line", data: BY_CAUSE, category: "year", unit: "", series: [["Weather", "#2563eb"], ["Volume", "#f59e0b"], ["Runway", "#0d9488"], ["Other", "#dc2626"], ["Equipment", "#94a3b8"]] },
  { label: "Airline reports", title: "Share of airline-reported delay minutes, %", kind: "hbar", data: AIRLINE, category: "cause", unit: "%", series: [["2024", "#94a3b8"], ["2025", "#2563eb"]] },
];

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function UsAtcDelayMinutesByCause2026Dashboard() {
  const [index, setIndex] = useState(0);
  const current = PANELS[index];
  const tall = current.kind === "hbar" && current.data.length > 10;

  return (
    <div className="w-full space-y-4" data-viz="us-atc-delay-minutes-by-cause-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Aviation</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">What delays U.S. air traffic</p>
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
