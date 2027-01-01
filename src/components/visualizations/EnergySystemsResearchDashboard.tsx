"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import { SOURCE_NOTE, SYSTEMS } from "@/data/energy-systems-research-2026-data";

type Panel = "mix" | "power" | "imports";

const PANELS: Record<Panel, { label: string; title: string }> = {
  mix: { label: "Energy mix", title: "Primary energy by source, 2024, %" },
  power: { label: "Power vs all energy", title: "Fossil share: all energy and electricity, 2024, %" },
  imports: { label: "Imports", title: "Net energy imports, 2024, % (below zero = exporter)" },
};

const SOURCES = [
  ["Oil", "#92400e"],
  ["Gas", "#f59e0b"],
  ["Coal", "#94a3b8"],
  ["Nuclear", "#7c3aed"],
  ["Hydro", "#0284c7"],
  ["Other renewables", "#22c55e"],
] as const;

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };
const IMPORTS = SYSTEMS.filter((s) => s.importDependence !== null).sort(
  (a, b) => (b.importDependence ?? 0) - (a.importDependence ?? 0),
);

export function EnergySystemsResearchDashboard() {
  const [panel, setPanel] = useState<Panel>("mix");

  return (
    <div className="w-full space-y-4" data-viz="energy-systems-research-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Energy systems</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          How countries source, mix, and trade energy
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
        <div className="h-[560px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={panel === "imports" ? IMPORTS : SYSTEMS}
              margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis
                type="number"
                tick={TICK}
                unit="%"
                domain={panel === "imports" ? ["auto", "auto"] : [0, 100]}
                allowDataOverflow={panel === "mix"}
              />
              <CategoryYAxis type="category" dataKey="name" width={96} interval={0} tick={TICK} />
              <Tooltip contentStyle={TOOLTIP} formatter={(v) => `${v}%`} />
              {panel !== "imports" && <Legend />}
              {panel === "mix" &&
                SOURCES.map(([key, color]) => <Bar key={key} dataKey={key} stackId="mix" fill={color} />)}
              {panel === "power" && <Bar dataKey="primaryFossil" name="All energy" fill="#475569" />}
              {panel === "power" && <Bar dataKey="powerFossil" name="Electricity" fill="#38bdf8" />}
              {panel === "imports" && <ReferenceLine x={0} stroke="#475569" />}
              {panel === "imports" && <Bar dataKey="importDependence" name="Net imports" fill="#2563eb" />}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
