"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import {
  BUILD_OWN,
  SHIP_HISTORY,
  SOURCE_NOTE,
  STEEL,
} from "@/data/heavy-industrial-capacity-research-2026-data";

type Panel = "ships" | "ownership" | "steel";

const PANELS: Record<Panel, { label: string; title: string }> = {
  ships: { label: "Shipbuilding", title: "Share of new ship tonnage delivered, %" },
  ownership: { label: "Built vs owned", title: "Ships built (2025) and fleet owned (2026), world share %" },
  steel: { label: "Steel", title: "Crude steel output, 2025, million metric tons" },
};

const BUILDERS = [
  ["China", "#dc2626"],
  ["South Korea", "#2563eb"],
  ["Japan", "#0d9488"],
  ["Everyone else", "#94a3b8"],
] as const;

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function HeavyIndustrialCapacityResearch2026Dashboard() {
  const [panel, setPanel] = useState<Panel>("ships");

  return (
    <div className="w-full space-y-4" data-viz="heavy-industrial-capacity-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
          Heavy industrial capacity
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Ships, steel and who owns the fleet</p>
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
            {panel === "ships" ? (
              <AreaChart data={SHIP_HISTORY} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={TICK} />
                <YAxis tick={TICK} unit="%" domain={[0, 100]} allowDataOverflow />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                {BUILDERS.map(([name, color]) => (
                  <Area key={name} dataKey={name} stackId="ships" stroke={color} fill={color} fillOpacity={0.75} />
                ))}
              </AreaChart>
            ) : panel === "ownership" ? (
              <BarChart data={BUILD_OWN} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="economy" tick={TICK} />
                <YAxis tick={TICK} unit="%" />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
                <Legend />
                <Bar dataKey="built" name="Built, 2025" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="owned" name="Owned, 2026" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <BarChart layout="vertical" data={STEEL} margin={{ top: 8, right: 24, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis type="number" tick={TICK} />
                <CategoryYAxis type="category" dataKey="country" width={96} interval={0} tick={TICK} />
                <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`${v} Mt`, "Output"]} />
                <Bar dataKey="mt" fill="#475569" radius={[0, 4, 4, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
