"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  CSO_NEEDS_BY_SURVEY,
  CWNS_CATEGORIES,
  HEADLINE,
  SOURCE_NOTE,
  STATE_BENCHMARKS,
} from "@/data/cso-communities-versus-remaining-overflow-volume-2026-data";

type Panel = "survey" | "cwns" | "state-bench";

const PANELS: Record<Panel, { label: string; title: string; subtitle: string }> = {
  survey: {
    label: "Needs since 2008",
    title: "CSO correction needs by survey",
    subtitle: "Clean Watersheds Needs Survey Category V, billions of January 2022 dollars",
  },
  cwns: {
    label: "CWNS needs",
    title: "CWNS 2022 capital needs by category",
    subtitle: "Category V CSO correction is $36.5B of a $630.1B clean-water total",
  },
  "state-bench": {
    label: "State benches",
    title: "Disclosed state and basin benchmarks",
    subtitle: "Great Lakes communities, New York permits, Maine volume since 1989",
  },
};

const CSO_COLOR = "#dc2626";
const OTHER_COLOR = "#94a3b8";
const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function CsoCommunitiesVersusRemainingOverflowVolume2026Dashboard() {
  const [panel, setPanel] = useState<Panel>("survey");
  const categories = [...CWNS_CATEGORIES].sort((a, b) => b.needsBb - a.needsBb);

  return (
    <div className="w-full space-y-4" data-viz="cso-communities-versus-remaining-overflow-volume-2026">
      <div className="rounded-xl border border-cyan-900/20 bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300/90">
          Combined sewer overflows · communities vs volume
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          ~{HEADLINE.communitiesRemaining} communities · {HEADLINE.nationalVolumeBgY} BG/yr (2004) · $
          {HEADLINE.cwnsCsoNeedsBb}B Cat. V needs
        </p>
        <p className="mt-2 max-w-3xl text-sm text-cyan-100/80">
          EPA still counts roughly seven hundred combined-sewer communities. The last national
          overflow volume estimate, 850 billion gallons in a typical year, dates to 2004.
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
              panel === id ? "bg-cyan-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {PANELS[id].label}
          </button>
        ))}
      </div>

      <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
          <h3 className="text-lg font-bold text-slate-900">{PANELS[panel].title}</h3>
          <p className="mt-1 text-sm text-slate-500">{PANELS[panel].subtitle}</p>
        </div>
        <div className="p-4 sm:p-6">
          {panel === "survey" && (
            <div className="h-[380px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CSO_NEEDS_BY_SURVEY} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis dataKey="survey" tick={TICK} />
                  <YAxis tick={TICK} unit="B" />
                  <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`$${v}B`, "CSO correction"]} />
                  <Bar dataKey="needsBb" fill={CSO_COLOR} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {panel === "cwns" && (
            <div className="h-[420px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={categories} margin={{ top: 8, right: 24, left: 8, bottom: 8 }}>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis type="number" tick={TICK} unit="B" />
                  <CategoryYAxis type="category" dataKey="label" width={160} tick={TICK} />
                  <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`$${v}B`, "Needs"]} />
                  <Bar dataKey="needsBb" radius={[0, 4, 4, 0]}>
                    {categories.map((row) => (
                      <Cell key={row.id} fill={row.isCso ? CSO_COLOR : OTHER_COLOR} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {panel === "state-bench" && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {STATE_BENCHMARKS.map((b) => (
                <div key={b.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{b.label}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {b.value}
                    <span className="ml-1 text-sm font-medium text-slate-500">{b.unit}</span>
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{b.metric}</p>
                  {b.compareValue != null && b.compareLabel ? (
                    <p className="mt-2 text-xs text-cyan-800">
                      vs {b.compareValue} {b.compareLabel}
                    </p>
                  ) : null}
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{b.note}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
