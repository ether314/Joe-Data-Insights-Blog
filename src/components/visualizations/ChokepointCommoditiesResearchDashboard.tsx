"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  COMMODITIES,
  HEADLINE,
  SOURCE_NOTE,
} from "@/data/chokepoint-commodities-research-2026-data";

type Filter = "all" | "china" | "other";

const FILTERS: Record<Filter, string> = {
  all: "All stages",
  china: "China leads",
  other: "Others lead",
};

const CHINA = "#dc2626";
const OTHER = "#2563eb";

export function ChokepointCommoditiesResearchDashboard() {
  const [filter, setFilter] = useState<Filter>("all");
  const rows = COMMODITIES.filter(
    (c) => filter === "all" || (c.leader === "China") === (filter === "china"),
  );

  return (
    <div className="w-full space-y-4" data-viz="chokepoint-commodities-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Where supply is thin</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          China leads {HEADLINE.chinaLeads} of {HEADLINE.stages} stages
        </p>
        <p className="mt-2 text-sm text-sky-100/80">
          Largest producer&apos;s share of world output, 2025 estimates. Red bars are China.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.keys(FILTERS) as Filter[]).map((id) => (
          <button
            aria-pressed={filter === id}
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              filter === id ? "bg-blue-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {FILTERS[id]}
          </button>
        ))}
      </div>

      <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="w-full min-w-0" style={{ height: rows.length * 26 + 60 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={rows} margin={{ top: 8, right: 24, left: 0, bottom: 8 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: "#64748b" }} />
              <CategoryYAxis type="category" dataKey="label" width={128} interval={0} tick={{ fontSize: 11, fill: "#334155" }} />
              <Tooltip
                cursor={{ fill: "#f1f5f9" }}
                content={({ active, payload }) => {
                  const row = payload?.[0]?.payload as (typeof COMMODITIES)[number] | undefined;
                  if (!active || !row) return null;
                  return (
                    <div className="max-w-[240px] rounded-lg border border-slate-200 bg-white p-3 text-xs shadow">
                      <p className="font-bold text-slate-900">{row.label}</p>
                      <p>{row.leader}: {row.top1}% of world output</p>
                      <p>Top three ({row.top3Names}): {row.top3}%</p>
                      <p>US net import reliance: {row.usReliance}</p>
                      {row.note ? <p className="text-slate-500">Note: {row.note}</p> : null}
                    </div>
                  );
                }}
              />
              <Bar dataKey="top1" radius={[0, 4, 4, 0]}>
                {rows.map((r) => (
                  <Cell key={r.label} fill={r.leader === "China" ? CHINA : OTHER} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
