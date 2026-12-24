"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RETRIEVED, STATES, US } from "@/data/lane2/population.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const now = US[US.length - 1];
const YEAR = now.year;
const full = (v: unknown) => Number(v).toLocaleString("en-US");
const rate = (r: { change: number; previous: number }) => Math.round((10000 * r.change) / r.previous) / 100;
const PARTS = [
  { key: "natural", label: "Births minus deaths", color: SERIES[2] },
  { key: "international", label: "Net international migration", color: SERIES[1] },
  { key: "domestic", label: "Moves between states", color: SERIES[0] },
] as const;
type Measure = "change" | "percent" | "international" | "domestic";

export default function PopulationDashboard() {
  const [measure, setMeasure] = useState<Measure>("change");
  const [end, setEnd] = useState<"top" | "bottom">("bottom");
  const [name, setName] = useState("California");
  const lost = STATES.filter((s) => s.years[s.years.length - 1].change < 0).length;
  const rates = US.map((r) => ({ year: r.year, pct: rate(r) }));
  const value = (s: (typeof STATES)[number]) => {
    const y = s.years[s.years.length - 1];
    return measure === "percent" ? rate({ change: y.change, previous: s.previous }) : y[measure];
  };
  const sorted = STATES.map((s) => ({ name: s.name === "District of Columbia" ? "D.C." : s.name, value: value(s) })).sort((a, b) => b.value - a.value);
  const ranked = end === "top" ? sorted.slice(0, 10) : sorted.slice(-10).reverse();
  const picked = STATES.find((s) => s.name === name)!;
  const show = (v: unknown) => (measure === "percent" ? `${v}%` : full(v));

  return (
    <VizShell
      slug="l2-population"
      title="How the U.S. population changed"
      deck={`Years run July 1 to July 1, ${US[0].year - 1} to ${YEAR}.`}
      source={`Source: U.S. Census Bureau, Vintage ${YEAR} population estimates. Estimates are revised with each release. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Growth, ${YEAR}`, value: `${rate(now)}%`, note: `${full(now.change)} people` },
          { label: "Net international migration", value: full(now.international), note: `year to July ${YEAR}` },
          { label: "Births minus deaths", value: full(now.natural), note: `year to July ${YEAR}` },
          { label: "Lost population", value: `${lost - 1} states`, note: `plus D.C., year to July ${YEAR}` },
        ]}
      />
      <Panel title="What changed the population" subtitle="People per year" legend={PARTS.slice(0, 2).map(({ label, color }) => ({ label, color }))}>
        <Chart height={250}>
          <BarChart data={US} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} domain={[-250000, 3000000]} ticks={[0, 1000000, 2000000, 3000000]} />
            <Tooltip {...TOOLTIP} formatter={full} />
            <ReferenceLine y={0} stroke="#64748b" />
            {PARTS.slice(0, 2).map((p) => <Bar key={p.key} dataKey={p.key} name={p.label} fill={p.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Annual growth rate" subtitle="Percent">
        <Chart height={190}>
          <LineChart data={rates} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={32} domain={[0, 1.2]} ticks={[0, 0.4, 0.8, 1.2]} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <Line dataKey="pct" name="Growth" stroke={SERIES[0]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title={`States and D.C. in ${YEAR}`}
        subtitle={`${end === "top" ? "Ten highest" : "Ten lowest"}; ${measure === "percent" ? "percent change" : "people"}`}
        controls={
          <>
            <Segmented
              label="Measure"
              options={[{ value: "change", label: "Change" }, { value: "percent", label: "Percent" }, { value: "international", label: "International" }, { value: "domestic", label: "Domestic moves" }]}
              value={measure}
              onChange={setMeasure}
            />
            <Segmented label="Show" options={[{ value: "bottom", label: "Lowest" }, { value: "top", label: "Highest" }]} value={end} onChange={setEnd} />
          </>
        }
      >
        <Chart height={300}>
          <BarChart data={ranked} layout="vertical" margin={{ top: 0, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={measure === "percent" ? (v) => `${v}%` : compact} />
            <YAxis type="category" dataKey="name" {...AXIS} width={96} interval={0} />
            <Tooltip {...TOOLTIP} formatter={show} />
            <ReferenceLine x={0} stroke="#64748b" />
            <Bar dataKey="value" name={measure === "percent" ? "Percent change" : "People"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="One state, year by year"
        subtitle="People per year"
        controls={
          <label className="flex items-center gap-2 text-sm">
            State
            <select value={name} onChange={(e) => setName(e.target.value)} className="rounded-md border border-slate-300 bg-white px-2 py-1">
              {STATES.map((s) => <option key={s.name}>{s.name}</option>)}
            </select>
          </label>
        }
        legend={PARTS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={250}>
          <BarChart data={picked.years} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={full} />
            <ReferenceLine y={0} stroke="#64748b" />
            {PARTS.map((p) => <Bar key={p.key} dataKey={p.key} name={p.label} fill={p.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary={`States and D.C., year to July ${YEAR}`}
        head={["State", "Population", "Change", "Births − deaths", "International", "Domestic"]}
        rows={STATES.map((s) => {
          const y = s.years[s.years.length - 1];
          return [s.name, full(s.population), full(y.change), full(y.natural), full(y.international), full(y.domestic)];
        })}
      />
    </VizShell>
  );
}
