"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { LIFESPANS, RETRIEVED, YEARS, type Denominations } from "@/data/lane2/banknotes.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const first = YEARS[0];
const last = YEARS[YEARS.length - 1];
const GROUPS = [
  { key: "g1", label: "$1 and $2", color: SERIES[0], of: (d: Denominations) => d.d1 + d.d2 },
  { key: "g5", label: "$5 and $10", color: SERIES[1], of: (d: Denominations) => d.d5 + d.d10 },
  { key: "g20", label: "$20", color: SERIES[2], of: (d: Denominations) => d.d20 },
  { key: "g50", label: "$50", color: SERIES[3], of: (d: Denominations) => d.d50 },
  { key: "g100", label: "$100", color: SERIES[4], of: (d: Denominations) => d.d100 },
];
const NOTES = [["d1", "$1"], ["d2", "$2"], ["d5", "$5"], ["d10", "$10"], ["d20", "$20"], ["d50", "$50"], ["d100", "$100"]] as const;
const LEGEND = GROUPS.map(({ label, color }) => ({ label, color }));
type Basis = "count" | "value";
const OPTIONS: { value: Basis; label: string }[] = [{ value: "count", label: "Number of notes" }, { value: "value", label: "Dollar value" }];
const amount = (basis: Basis, v: number) => (basis === "count" ? `${v.toFixed(1)} billion notes` : `$${Math.round(v).toLocaleString("en-US")} billion`);

export default function BanknotesDashboard() {
  const [level, setLevel] = useState<Basis>("count");
  const [mix, setMix] = useState<Basis>("value");
  const levels = YEARS.map((r) => ({ year: r.year, ...Object.fromEntries(GROUPS.map((g) => [g.key, Math.round(g.of(r[level]) * 10) / 10])) }));
  const shares = YEARS.map((r) => {
    const sum = GROUPS.reduce((a, g) => a + g.of(r[mix]), 0);
    return { year: r.year, ...Object.fromEntries(GROUPS.map((g) => [g.key, (100 * g.of(r[mix])) / sum])) };
  });
  const growth = NOTES.map(([k, label]) => ({ name: label, value: Math.round(100 * (last.value[k] / first.value[k] - 1)) }));

  return (
    <VizShell
      slug="l2-banknotes"
      title="U.S. paper money by denomination"
      deck={`Currency in circulation at December 31, ${first.year}–${last.year}.`}
      source={`Source: Federal Reserve Board. In circulation means issued and not returned, wherever the note is held. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `$100 notes, ${last.year}`, value: `${last.count.d100.toFixed(1)}B`, note: `$1 notes: ${last.count.d1.toFixed(1)}B` },
          { label: "$100 share of value", value: `${Math.round((100 * last.value.d100) / last.value.total)}%`, note: `${Math.round((100 * first.value.d100) / first.value.total)}% in ${first.year}` },
          { label: `Total value, ${last.year}`, value: `$${(last.value.total / 1000).toFixed(2)}T`, note: `$${(first.value.total / 1000).toFixed(2)}T in ${first.year}` },
          { label: `All notes, ${last.year}`, value: `${last.count.total.toFixed(1)}B`, note: `${first.count.total.toFixed(1)}B in ${first.year}` },
        ]}
      />
      <Panel title="Outstanding by denomination" subtitle={level === "count" ? "Billions of notes" : "Billions of dollars"} controls={<Segmented label="Show" options={OPTIONS} value={level} onChange={setLevel} />} legend={LEGEND}>
        <Chart height={280}>
          <LineChart data={levels} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={44} />
            <Tooltip {...TOOLTIP} formatter={(v) => amount(level, Number(v))} />
            {GROUPS.map((g) => <Line key={g.key} dataKey={g.key} name={g.label} stroke={g.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="The mix" subtitle={`Share of ${mix === "count" ? "notes" : "value"}, percent; notes of $500 and more left out`} controls={<Segmented label="Share of" options={OPTIONS} value={mix} onChange={setMix} />} legend={LEGEND}>
        <Chart height={260}>
          <AreaChart data={shares} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={36} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} allowDataOverflow />
            <Tooltip {...TOOLTIP} formatter={(v) => `${Number(v).toFixed(1)}%`} />
            {GROUPS.map((g) => <Area key={g.key} dataKey={g.key} name={g.label} stackId="mix" stroke="#fff" strokeWidth={1} fill={g.color} fillOpacity={1} isAnimationActive={false} />)}
          </AreaChart>
        </Chart>
      </Panel>
      <Panel title="Growth by note" subtitle={`Percent change in notes outstanding, ${first.year} to ${last.year}, computed from dollar values`}>
        <Chart height={240}>
          <BarChart data={growth} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="name" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <Bar dataKey="value" name="Change" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="How long a note lasts" subtitle="Estimated lifespan in years, as of May 2025; none published for the $2">
        <Chart height={220}>
          <BarChart data={LIFESPANS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="note" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={32} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v} years`} />
            <Bar dataKey="years" name="Lifespan" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Number of notes by year, billions"
        head={["Year", ...NOTES.map(([, l]) => l), "Total"]}
        rows={[...YEARS].reverse().map((r) => [String(r.year), ...NOTES.map(([k]) => r.count[k].toFixed(1)), r.count.total.toFixed(1)])}
      />
    </VizShell>
  );
}
