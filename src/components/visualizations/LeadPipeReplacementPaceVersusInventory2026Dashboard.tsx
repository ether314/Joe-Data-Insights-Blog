"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CITY, PACE, SOURCE_NOTE } from "@/data/lead-pipe-replacement-pace-versus-inventory-2026-data";

type Panel = "pace" | "city";

const PANELS: Record<Panel, { label: string; title: string }> = {
  pace: { label: "National pace", title: "Years to replace 4 million lines, by share replaced each year" },
  city: { label: "Two cities", title: "Years left at the latest year's pace" },
};

const TICK = { fontSize: 11, fill: "#64748b" };
const TOOLTIP = { borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 };

export function LeadPipeReplacementPaceVersusInventory2026Dashboard() {
  const [panel, setPanel] = useState<Panel>("pace");
  const data = (panel === "pace" ? PACE : CITY) as Record<string, string | number>[];

  return (
    <div className="w-full space-y-4" data-viz="lead-pipe-replacement-pace-versus-inventory-2026">
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Drinking water</p>
        <p className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Lead service lines left to replace</p>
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
        <div className="h-[380px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis dataKey={panel === "pace" ? "rate" : "city"} tick={TICK} />
              <YAxis tick={TICK} />
              <Tooltip contentStyle={TOOLTIP} formatter={(v) => [`${v} years`, "Time to finish"]} />
              <Bar dataKey="years" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500">{SOURCE_NOTE}</p>
    </div>
  );
}
