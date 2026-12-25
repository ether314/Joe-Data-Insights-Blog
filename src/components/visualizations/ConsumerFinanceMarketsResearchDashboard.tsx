"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BALANCES,
  LATE,
  NEWLY_LATE,
  SOURCE_NOTE,
} from "@/data/consumer-finance-markets-research-2026-data";

type Panel = "balances" | "late" | "newly-late";

const PANELS: Record<Panel, { label: string; title: string }> = {
  balances: { label: "Balances", title: "Household debt by type, $ trillions" },
  late: { label: "90+ days late", title: "Share of balances 90 or more days late, %" },
  "newly-late": { label: "Newly late", title: "Balances newly 90 days late, % (four-quarter sum)" },
};

const DEBT_KEYS = ["Mortgage", "HELOC", "Auto", "Card", "Student", "Other"] as const;
const LATE_KEYS = ["Mortgage", "Auto", "Card", "Student"] as const;
const COLORS: Record<string, string> = {
  Mortgage: "#2563eb",
  HELOC: "#0ea5e9",
  Auto: "#f59e0b",
  Card: "#dc2626",
  Student: "#7c3aed",
  Other: "#94a3b8",
};
const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function ConsumerFinanceMarketsResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("balances");
  const latest = BALANCES[BALANCES.length - 1];

  return (
    <div className="w-full space-y-4" data-viz="consumer-finance-markets-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          US household debt · New York Fed
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          ${latest.Total.toFixed(1)} trillion in {latest.quarter}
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
        <div className="h-[400px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            {panel === "balances" ? (
              <AreaChart data={BALANCES} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="quarter" tick={TICK} minTickGap={32} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}T`} />
                <Legend />
                {DEBT_KEYS.map((k) => (
                  <Area key={k} dataKey={k} stackId="debt" stroke={COLORS[k]} fill={COLORS[k]} fillOpacity={0.75} />
                ))}
              </AreaChart>
            ) : (
              <LineChart
                data={panel === "late" ? LATE : NEWLY_LATE}
                margin={{ top: 8, right: 8, left: 0, bottom: 8 }}
              >
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="quarter" tick={TICK} minTickGap={32} />
                <YAxis tick={TICK} unit="%" />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                {LATE_KEYS.map((k) => (
                  <Line key={k} dataKey={k} stroke={COLORS[k]} strokeWidth={2.5} dot={false} />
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
