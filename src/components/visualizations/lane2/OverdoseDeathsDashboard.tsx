"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, Scatter, ScatterChart, XAxis, YAxis, ZAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { DRUGS, HEADLINE, RETRIEVED, SERIES as NATIONAL, STATES } from "@/data/lane2/overdose-deaths.data";
import { AXIS, Chart, compact, DataTable, GRID, MUTED, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const WEST = ["AK", "AZ", "CA", "CO", "HI", "ID", "MT", "NV", "NM", "OR", "UT", "WA", "WY"];
const CLASSES = [
  { key: "synthetic", label: "Synthetic opioids", color: SERIES[0] },
  { key: "stimulants", label: "Stimulants", color: SERIES[1] },
  { key: "cocaine", label: "Cocaine", color: SERIES[2] },
  { key: "natural", label: "Natural opioids", color: SERIES[3] },
  { key: "heroin", label: "Heroin", color: SERIES[4] },
];
const n = (v: number) => v.toLocaleString("en-US");
const pct = (from: number, to: number) => Math.round((1000 * (to - from)) / from) / 10;
const signed = (v: number) => `${v > 0 ? "+" : ""}${v}%`;

export default function OverdoseDeathsDashboard() {
  const [range, setRange] = useState<"2015" | "2019">("2015");
  const [measure, setMeasure] = useState<"since2019" | "fromPeak">("since2019");
  const [region, setRegion] = useState<"all" | "west" | "other">("all");
  const inRegion = (code: string) => region === "all" || WEST.includes(code) === (region === "west");

  const national = NATIONAL.filter((m) => m.month >= `${range}-01`);
  const drugs = DRUGS.filter((m) => m.month >= `${range}-01`);
  const states = STATES.map((s) => ({
    ...s,
    since2019: pct(s.y2019, s.latest),
    fromPeak: s.change,
    surge: pct(s.y2019, s.peak),
  }));
  const bars = states.filter((s) => inRegion(s.code)).sort((a, b) => b[measure] - a[measure]);
  const atOrAbove = STATES.filter((s) => s.latest >= s.y2019).length;

  return (
    <VizShell
      slug="l2-overdose-deaths"
      title="Down from when?"
      deck={`U.S. drug overdose deaths, 12-month totals through ${HEADLINE.latest.month}. National decline, uneven by state.`}
      source={`Source: CDC/NCHS VSRR provisional drug overdose death counts, adjusted for reporting delay. Oregon's recent data are unusually incomplete. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Deaths, latest 12 months", value: compact(HEADLINE.latest.predicted), note: `to ${HEADLINE.latest.month}` },
          { label: "Below the peak", value: `${HEADLINE.fallPct}%`, note: `peak ${HEADLINE.peak.month}` },
          { label: "Versus 2019", value: signed(pct(HEADLINE.y2019.predicted, HEADLINE.latest.predicted)), note: "national" },
          { label: "States at or above 2019", value: `${atOrAbove} of ${STATES.length}`, note: "includes D.C." },
        ]}
      />
      <Panel
        title="Deaths in the previous 12 months"
        controls={<Segmented label="Since" options={[{ value: "2015", label: "2015" }, { value: "2019", label: "2019" }]} value={range} onChange={setRange} />}
        legend={[{ label: "Adjusted for delay", color: SERIES[0] }, { label: "Reported so far", color: SERIES[1] }]}
      >
        <Chart>
          <LineChart data={national} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} minTickGap={40} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
            <ReferenceLine y={HEADLINE.y2019.predicted} stroke={MUTED} strokeDasharray="4 4" label={{ value: "2019", position: "insideTopLeft", fill: MUTED, fontSize: 11 }} />
            <Line dataKey="predicted" name="Adjusted for delay" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="reported" name="Reported so far" stroke={SERIES[1]} strokeWidth={2} strokeDasharray="5 3" dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Drug groups involved" subtitle="Groups overlap: one death can appear in several" legend={CLASSES}>
        <Chart>
          <LineChart data={drugs} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} minTickGap={40} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
            {CLASSES.map((c) => (
              <Line key={c.key} dataKey={c.key} name={c.label} stroke={c.color} strokeWidth={2} dot={false} isAnimationActive={false} />
            ))}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title={measure === "since2019" ? "Change since 2019, by state" : "Change from each state's peak"}
        controls={
          <>
            <Segmented label="Compare with" options={[{ value: "since2019", label: "2019" }, { value: "fromPeak", label: "Own peak" }]} value={measure} onChange={setMeasure} />
            <Segmented label="States" options={[{ value: "all", label: "All" }, { value: "west", label: "West" }, { value: "other", label: "Rest" }]} value={region} onChange={setRegion} />
          </>
        }
        legend={[{ label: "Higher", color: SERIES[1] }, { label: "Lower", color: SERIES[0] }]}
      >
        <Chart height={Math.max(300, bars.length * 17 + 40)}>
          <BarChart data={bars} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} unit="%" />
            <YAxis type="category" dataKey="code" {...AXIS} width={30} interval={0} />
            <Tooltip {...TOOLTIP} formatter={(v) => signed(Number(v))} labelFormatter={(code) => STATES.find((s) => s.code === code)?.name ?? code} />
            <ReferenceLine x={0} stroke={MUTED} />
            <Bar dataKey={measure} name="Change" isAnimationActive={false} radius={[0, 3, 3, 0]}>
              {bars.map((s) => (
                <Cell key={s.code} fill={s[measure] > 0 ? SERIES[1] : SERIES[0]} />
              ))}
            </Bar>
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="How high it climbed, how far it fell"
        subtitle="Each dot is a state or D.C. Across: how far its peak, in any year, sits above its 2019 level. Down: change from that peak to now."
        legend={[{ label: "Western states", color: SERIES[1] }, { label: "Other states and D.C.", color: SERIES[0] }]}
      >
        <Chart height={320}>
          <ScatterChart margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
            <CartesianGrid stroke={GRID} />
            <XAxis type="number" dataKey="surge" name="Peak above 2019" unit="%" {...AXIS} domain={[0, 250]} ticks={[0, 50, 100, 150, 200, 250]} />
            <YAxis type="number" dataKey="fromPeak" name="Change from peak" unit="%" {...AXIS} width={48} />
            <ZAxis type="category" dataKey="name" name="State" range={[60, 60]} />
            <Tooltip {...TOOLTIP} cursor={{ stroke: GRID }} />
            <Scatter data={states.filter((s) => !WEST.includes(s.code))} fill={SERIES[0]} stroke="#fff" isAnimationActive={false} />
            <Scatter data={states.filter((s) => WEST.includes(s.code))} fill={SERIES[1]} stroke="#fff" isAnimationActive={false} />
          </ScatterChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every state as a table"
        head={["State", "2019", "Peak", "Peak month", "Latest", "Since 2019", "From peak"]}
        rows={states.map((s) => [s.name, n(s.y2019), n(s.peak), s.peakMonth, n(s.latest), signed(s.since2019), signed(s.fromPeak)])}
      />
    </VizShell>
  );
}
