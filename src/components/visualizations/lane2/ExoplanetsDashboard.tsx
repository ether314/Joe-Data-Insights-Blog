"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, FACILITIES, GRID as CELLS, HEADLINE, METHODS, PERIOD_EDGES, RADIUS_EDGES, RETRIEVED } from "@/data/lane2/exoplanets.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, Select, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const KINDS = [
  { key: "Transit", label: "Transit", color: SERIES[0] },
  { key: "Radial Velocity", label: "Radial velocity", color: SERIES[1] },
  { key: "Microlensing", label: "Microlensing", color: SERIES[2] },
  { key: "Imaging", label: "Direct imaging", color: SERIES[3] },
  { key: "Other", label: "Other", color: SERIES[4] },
] as const;
const n = (v: number) => v.toLocaleString("en-US");
const edge = (edges: number[], i: number) => (i === edges.length - 1 ? `${compact(edges[i])}+` : `${edges[i]}–${compact(edges[i + 1])}`);
const shade = (t: number) => (t === 0 ? "#f8fafc" : `rgba(180, 60, 12, ${(0.12 + 0.88 * Math.sqrt(t)).toFixed(3)})`);

function SizeGrid({ grid }: { grid: number[][] }) {
  const [active, setActive] = useState<[number, number]>([3, 2]);
  const max = Math.max(1, ...grid.flat());
  const [r, c] = active;
  const rows = grid.map((_, i) => i).reverse();
  return (
    <div>
      <p className="text-xs text-slate-600" aria-live="polite">
        <span className="font-semibold text-slate-900">{edge(RADIUS_EDGES, r)} Earth radii, orbit {edge(PERIOD_EDGES, c)} days</span>: {n(grid[r][c])} planets
      </p>
      <div className="mt-2 grid gap-px" style={{ gridTemplateColumns: `3.2rem repeat(${PERIOD_EDGES.length}, minmax(0, 1fr))` }}>
        {rows.map((row) => (
          <div key={row} className="contents">
            <span className="text-[10px] leading-7 text-slate-600">{edge(RADIUS_EDGES, row)}</span>
            {grid[row].map((value, col) => (
              <button
                key={col}
                type="button"
                aria-label={`${edge(RADIUS_EDGES, row)} Earth radii, ${edge(PERIOD_EDGES, col)} days: ${value} planets`}
                onMouseEnter={() => setActive([row, col])}
                onFocus={() => setActive([row, col])}
                onClick={() => setActive([row, col])}
                className={`h-7 rounded-[2px] border border-slate-100 ${row === r && col === c ? "ring-2 ring-slate-900" : ""}`}
                style={{ background: shade(value / max) }}
              />
            ))}
          </div>
        ))}
        <span />
        {PERIOD_EDGES.map((_, i) => (
          <span key={i} className="text-center text-[9px] text-slate-500">{i % 2 === 0 ? compact(PERIOD_EDGES[i]) : ""}</span>
        ))}
      </div>
      <p className="mt-1 text-center text-[10px] text-slate-500">Rows: radius (Earth radii). Columns: shortest orbit in each column, in days.</p>
    </div>
  );
}

export default function ExoplanetsDashboard() {
  const [mode, setMode] = useState<"annual" | "cumulative">("annual");
  const [gridMethod, setGridMethod] = useState("All");
  const [measure, setMeasure] = useState<"periodDays" | "distanceParsecs">("periodDays");

  const annual = ANNUAL.map((row, i) => {
    if (mode === "annual") return row;
    const out = { ...row };
    for (const k of KINDS) out[k.key] = ANNUAL.slice(0, i + 1).reduce((s, r) => s + r[k.key], 0);
    return out;
  });
  const medians = METHODS.filter((m) => m[measure] !== null).map((m) => ({ name: KINDS.find((k) => k.key === m.name)!.label, value: m[measure]! }));
  const transit = METHODS.find((m) => m.name === "Transit")!;

  return (
    <VizShell
      slug="l2-exoplanets"
      title="Found by looking a certain way"
      deck={`${n(HEADLINE.planets)} confirmed exoplanets, by the method that found them.`}
      source={`Source: NASA Exoplanet Archive, Planetary Systems Composite Parameters. Calculated planet sizes excluded. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Confirmed planets", value: n(HEADLINE.planets), note: RETRIEVED },
          { label: "Found by transit", value: `${Math.round((100 * transit.planets) / HEADLINE.planets)}%`, note: n(transit.planets) },
          { label: "Transit size and orbit", value: n(HEADLINE.plotted), note: "shown in the grid" },
          { label: "Calculated sizes left out", value: n(HEADLINE.radiusCalculated), note: "not measurements" },
        ]}
      />
      <Panel
        title="Planets by discovery year"
        subtitle={`${RETRIEVED.slice(0, 4)} is incomplete: it runs to the retrieval date.`}
        controls={<Segmented label="Show" options={[{ value: "annual", label: "Each year" }, { value: "cumulative", label: "Running total" }]} value={mode} onChange={setMode} />}
        legend={[...KINDS]}
      >
        <Chart>
          {mode === "annual" ? (
            <BarChart data={annual} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} minTickGap={16} />
              <YAxis {...AXIS} width={40} tickFormatter={compact} />
              <Tooltip {...TOOLTIP} />
              {KINDS.map((k) => (
                <Bar key={k.key} dataKey={k.key} name={k.label} stackId="m" fill={k.color} isAnimationActive={false} />
              ))}
            </BarChart>
          ) : (
            <AreaChart data={annual} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} minTickGap={16} />
              <YAxis {...AXIS} width={40} tickFormatter={compact} />
              <Tooltip {...TOOLTIP} />
              {KINDS.map((k) => (
                <Area key={k.key} dataKey={k.key} name={k.label} stackId="m" stroke={k.color} fill={k.color} fillOpacity={0.8} isAnimationActive={false} />
              ))}
            </AreaChart>
          )}
        </Chart>
      </Panel>
      <Panel
        title="Size against orbit"
        subtitle="Darker means more planets (square-root scale). Point at or tab to a cell."
        controls={<Select label="Method" options={[{ value: "All", label: "All methods" }, ...KINDS.map((k) => ({ value: k.key, label: k.label }))]} value={gridMethod} onChange={setGridMethod} />}
      >
        {CELLS[gridMethod].flat().some((v) => v > 0) ? (
          <SizeGrid grid={CELLS[gridMethod]} />
        ) : (
          <p className="text-sm text-slate-600">No planet found this way has a size measured from a transit.</p>
        )}
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title={measure === "periodDays" ? "Median orbital period" : "Median distance from Earth"}
          subtitle={measure === "periodDays" ? "Days, log scale. Few microlensing and imaged planets have a known period; the imaging median is likely too low." : "Parsecs, log scale. One parsec is about 3.26 light-years."}
          controls={<Segmented label="Show" options={[{ value: "periodDays", label: "Orbit" }, { value: "distanceParsecs", label: "Distance" }]} value={measure} onChange={setMeasure} />}
        >
          <Chart height={280}>
            <BarChart data={medians} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" scale="log" domain={[1, 100000]} ticks={[1, 10, 100, 1000, 10000, 100000]} allowDataOverflow {...AXIS} tickFormatter={compact} />
              <YAxis type="category" dataKey="name" {...AXIS} width={92} />
              <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
              <Bar dataKey="value" name={measure === "periodDays" ? "Days" : "Parsecs"} fill={SERIES[0]} radius={[0, 4, 4, 0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel title="Where they were found" subtitle="Ten largest observatories and missions in the archive">
          <Chart height={280}>
            <BarChart data={FACILITIES.map((f) => ({ ...f, short: f.name.replace("Transiting Exoplanet Survey Satellite (TESS)", "TESS") }))} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} tickFormatter={compact} />
              <YAxis type="category" dataKey="short" {...AXIS} width={128} interval={0} />
              <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
              <Bar dataKey="planets" name="Planets" fill={SERIES[0]} radius={[0, 4, 4, 0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        summary="Every discovery year as a table"
        head={["Year", "All", ...KINDS.map((k) => k.label)]}
        rows={[...ANNUAL].reverse().map((r) => [r.year, r.total, ...KINDS.map((k) => r[k.key])])}
      />
    </VizShell>
  );
}
