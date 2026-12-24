"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RETRIEVED, STATES, YEARLY } from "@/data/lane2/bankruptcy.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = YEARLY[YEARLY.length - 1];
const base = YEARLY.find((r) => r.year === 2019)!;
const num = (v: number) => v.toLocaleString("en-US");
const change = (a: number, b: number) => `${b >= a ? "+" : "−"}${Math.abs(100 * (b / a - 1)).toFixed(0)}%`;
const PLACES = STATES.filter((s) => !["PR", "GU", "VI", "MP"].includes(s.code));
const CHAPTERS = [
  { key: "ch7", label: "Chapter 7", color: SERIES[0] },
  { key: "ch13", label: "Chapter 13", color: SERIES[1] },
  { key: "ch11", label: "Chapter 11", color: SERIES[2] },
] as const;

export default function BankruptcyDashboard() {
  const [kind, setKind] = useState<"all" | "nonbusiness" | "business">("all");
  const [metric, setMetric] = useState<"share" | "change">("share");
  const [end, setEnd] = useState<"high" | "low">("high");
  const counts = YEARLY.map((r) => ({ year: r.year, value: r[kind] }));
  const indexed = YEARLY.map((r) => ({
    year: r.year,
    business: Math.round((100 * r.business) / base.business),
    nonbusiness: Math.round((100 * r.nonbusiness) / base.nonbusiness),
  })).filter((r) => r.year >= 2015);
  const mix = YEARLY.map((r) => ({ year: r.year, ch7: r.ch7, ch13: r.ch13, ch11: r.ch11 }));
  const ranked = PLACES.map((s) => ({
    name: s.name,
    value: Math.round(10 * (metric === "share" ? (100 * s.ch13) / s.nonbusiness : 100 * (s.nonbusiness / s.nonbusiness2019 - 1))) / 10,
  })).sort((a, b) => (end === "high" ? b.value - a.value : a.value - b.value)).slice(0, 12);
  const label = { all: "All cases", nonbusiness: "Nonbusiness cases", business: "Business cases" }[kind];

  return (
    <VizShell
      slug="l2-bankruptcy"
      title="Who is filing for bankruptcy"
      deck={`Cases filed in U.S. bankruptcy courts, 12 months to September 30, ${YEARLY[0].year}–${last.year}.`}
      source={`Source: Administrative Office of the U.S. Courts, table F-2. Business and nonbusiness follow the predominant nature of the debt. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `All cases, ${last.year}`, value: compact(last.all), note: `${change(base.all, last.all)} against 2019` },
          { label: "Business", value: compact(last.business), note: `${change(base.business, last.business)} against 2019` },
          { label: "Nonbusiness", value: compact(last.nonbusiness), note: `${change(base.nonbusiness, last.nonbusiness)} against 2019` },
          { label: "Chapter 13 share", value: `${((100 * last.ch13) / last.nonbusiness).toFixed(1)}%`, note: "of nonbusiness cases" },
        ]}
      />
      <Panel
        title="Cases filed each year"
        subtitle={`${label}, years ending September 30`}
        controls={<Segmented label="Show" options={[{ value: "all", label: "All" }, { value: "nonbusiness", label: "Nonbusiness" }, { value: "business", label: "Business" }]} value={kind} onChange={setKind} />}
      >
        <Chart height={260}>
          <BarChart data={counts} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={14} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            <Bar dataKey="value" name={label} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Measured against 2019" subtitle="Cases each year, with 2019 set to 100" legend={[{ label: "Business", color: SERIES[1] }, { label: "Nonbusiness", color: SERIES[0] }]}>
        <Chart height={230}>
          <LineChart data={indexed} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={14} />
            <YAxis {...AXIS} width={32} domain={[0, 140]} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="business" name="Business" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="nonbusiness" name="Nonbusiness" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Nonbusiness cases by chapter" subtitle="Years ending September 30" legend={CHAPTERS.map(({ label: l, color }) => ({ label: l, color }))}>
        <Chart height={240}>
          <AreaChart data={mix} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={14} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            {CHAPTERS.map((c) => <Area key={c.key} dataKey={c.key} name={c.label} stackId="ch" stroke="#fff" strokeWidth={1} fill={c.color} fillOpacity={1} isAnimationActive={false} />)}
          </AreaChart>
        </Chart>
      </Panel>
      <Panel
        title="Nonbusiness cases by state"
        subtitle={metric === "share" ? `Percent filed under chapter 13, ${last.year}` : `Percent change in cases, 2019 to ${last.year}`}
        controls={
          <>
            <Segmented label="Measure" options={[{ value: "share", label: "Chapter 13 share" }, { value: "change", label: "Change since 2019" }]} value={metric} onChange={setMetric} />
            <Segmented label="Show" options={[{ value: "high", label: "Highest 12" }, { value: "low", label: "Lowest 12" }]} value={end} onChange={setEnd} />
          </>
        }
      >
        <Chart height={330}>
          <BarChart data={ranked} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} domain={metric === "share" ? [0, 80] : [(min: number) => Math.floor(Math.min(min, 0) / 10) * 10, (max: number) => Math.ceil(Math.max(max, 0) / 10) * 10]} />
            <YAxis type="category" dataKey="name" {...AXIS} width={120} interval={0} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <Bar dataKey="value" name={metric === "share" ? "Chapter 13 share" : "Change since 2019"} fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Cases filed by year"
        head={["Year", "All", "Business", "Nonbusiness", "Nonbusiness ch. 7", "Nonbusiness ch. 13"]}
        rows={[...YEARLY].reverse().map((r) => [String(r.year), num(r.all), num(r.business), num(r.nonbusiness), num(r.ch7), num(r.ch13)])}
      />
    </VizShell>
  );
}
