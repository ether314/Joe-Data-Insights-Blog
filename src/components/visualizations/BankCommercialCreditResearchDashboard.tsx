"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  LATE,
  LOANS,
  LOANS_MONTH,
  SOURCE_NOTE,
  STANDARDS,
} from "@/data/bank-commercial-credit-research-2026-data";

type Panel = "standards" | "late" | "loans";

const PANELS: Record<Panel, { label: string; title: string }> = {
  standards: { label: "Lending standards", title: "Net share of banks tightening, % (above zero = tighter)" },
  late: { label: "Late payments", title: "Delinquency rate at commercial banks, %" },
  loans: { label: "Loans outstanding", title: "Loans at commercial banks, $ billions" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

const STANDARD_LINES = [
  ["Nonresidential", "Nonresidential property", "#dc2626"],
  ["Construction", "Construction and land", "#f59e0b"],
  ["Multifamily", "Apartment buildings", "#7c3aed"],
  ["BusinessLarge", "Business, larger firms", "#2563eb"],
  ["Cards", "Credit cards", "#059669"],
] as const;

const LATE_LINES = [
  ["CommercialProperty", "Commercial property", "#dc2626"],
  ["Cards", "Credit cards", "#059669"],
  ["Business", "Business loans", "#2563eb"],
  ["Mortgage", "Home mortgages", "#7c3aed"],
] as const;

export function BankCommercialCreditResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("standards");
  const latest = STANDARDS[STANDARDS.length - 1];
  const lines = panel === "standards" ? STANDARD_LINES : LATE_LINES;

  return (
    <div className="w-full space-y-4" data-viz="bank-commercial-credit-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          US bank lending · Federal Reserve
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          Construction loans: +{latest.Construction}% net tightening ({latest.quarter})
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
            {panel === "loans" ? (
              <BarChart data={LOANS} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={TICK} />
                <YAxis tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `$${v}B`} />
                <Legend />
                <Bar dataKey="before" name="A year earlier" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="now" name={`Month of ${LOANS_MONTH.slice(0, 7)}`} fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart
                data={(panel === "standards" ? STANDARDS : LATE) as Record<string, string | number>[]}
                margin={{ top: 8, right: 8, left: 0, bottom: 8 }}
              >
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="quarter" tick={TICK} minTickGap={32} />
                <YAxis tick={TICK} unit="%" />
                <ReferenceLine y={0} stroke="#475569" />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                {lines.map(([key, name, color]) => (
                  <Line key={key} dataKey={key} name={name} stroke={color} strokeWidth={2} dot={false} />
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
