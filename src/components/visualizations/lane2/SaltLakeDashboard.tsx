"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, MONTHLY, NOW, PLAN, RETRIEVED, SEASONS } from "@/data/lane2/salt-lake.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const ft = (v: unknown) => `${Number(v).toLocaleString("en-US", { maximumFractionDigits: 2 })} ft`;
const whole = (v: number) => v.toLocaleString("en-US");
const USES = [
  { name: "Agriculture", value: PLAN.agriculture },
  { name: "Cities, industry", value: PLAN.cities },
  { name: "Wetlands", value: PLAN.wetlands },
  { name: "Minerals", value: PLAN.minerals },
  { name: "Reservoir loss", value: PLAN.reservoirs },
];
const ELEVATION = ["auto", "auto"] as const;

export default function SaltLakeDashboard() {
  const [from, setFrom] = useState<"1847" | "1990">("1847");
  const [arms, setArms] = useState<"south" | "both">("south");
  const [since, setSince] = useState<"2000" | "2019">("2000");
  const [move, setMove] = useState<"fall" | "rise">("fall");
  const annual = ANNUAL.filter((r) => r.year >= Number(from));
  const months = MONTHLY.filter((m) => m.month >= `${since}-01`).map((m) => ({ ...m, t: Number(m.month.slice(0, 4)) + (Number(m.month.slice(5)) - 0.5) / 12 }));

  return (
    <VizShell
      slug="l2-salt-lake"
      title="Great Salt Lake's water level"
      deck={`Feet above sea level (NGVD 1929), ${NOW.first.slice(0, 4)} to ${NOW.date}. South arm unless noted.`}
      source={`Source: U.S. Geological Survey gauges 10010000 and 10010100; Great Salt Lake Commissioner's 2024 plan. Recent readings are provisional. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "2026 low", value: ft(NOW.low2026.feet), note: NOW.low2026.date },
          { label: "Latest", value: ft(NOW.south), note: NOW.date },
          { label: "Record low", value: ft(NOW.record.feet), note: NOW.record.date },
          { label: "Below healthy range", value: ft(Math.round((PLAN.healthyLow - NOW.south) * 10) / 10), note: `range starts at ${whole(PLAN.healthyLow)} ft` },
        ]}
      />
      <Panel
        title="Highest and lowest reading each year"
        subtitle={`Feet; dashed line marks ${whole(PLAN.healthyLow)} ft, the bottom of the healthy range. Early years have only a few readings; the latest year runs through ${NOW.date}.`}
        controls={<Segmented label="From" options={[{ value: "1847", label: "1847" }, { value: "1990", label: "1990" }]} value={from} onChange={setFrom} />}
        legend={[{ label: "Highest", color: SERIES[0] }, { label: "Lowest", color: SERIES[1] }]}
      >
        <Chart height={250}>
          <LineChart data={annual} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={["dataMin", "dataMax"]} {...AXIS} ticks={from === "1847" ? [1860, 1900, 1940, 1980, 2020] : [1995, 2005, 2015, 2025]} />
            <YAxis {...AXIS} width={44} domain={[4185, 4215]} ticks={[4185, 4195, 4205, 4215]} tickFormatter={whole} />
            <Tooltip {...TOOLTIP} formatter={ft} />
            <ReferenceLine y={PLAN.healthyLow} stroke="#64748b" strokeDasharray="4 4" />
            <Line dataKey="high" name="Highest" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="low" name="Lowest" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Monthly average level"
        subtitle={`Feet; dashed line marks ${whole(PLAN.healthyLow)} ft, the bottom of the healthy range`}
        controls={
          <>
            <Segmented label="From" options={[{ value: "2000", label: "2000" }, { value: "2019", label: "2019" }]} value={since} onChange={setSince} />
            <Segmented label="Arms" options={[{ value: "south", label: "South" }, { value: "both", label: "Both" }]} value={arms} onChange={setArms} />
          </>
        }
        legend={[{ label: "South arm", color: SERIES[0] }, ...(arms === "both" ? [{ label: "North arm", color: SERIES[2] }] : [])]}
      >
        <Chart height={240}>
          <LineChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="t" type="number" domain={["dataMin", "dataMax"]} {...AXIS} ticks={since === "2000" ? [2005, 2010, 2015, 2020, 2025] : [2020, 2022, 2024, 2026]} />
            <YAxis {...AXIS} width={44} domain={[...ELEVATION]} tickFormatter={whole} />
            <Tooltip {...TOOLTIP} formatter={ft} labelFormatter={(t) => `${Math.floor(Number(t))}-${String(Math.floor((Number(t) % 1) * 12) + 1).padStart(2, "0")}`} />
            <ReferenceLine y={PLAN.healthyLow} stroke="#64748b" strokeDasharray="4 4" ifOverflow="extendDomain" />
            <Line dataKey="south" name="South arm" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            {arms === "both" && <Line dataKey="north" name="North arm" stroke={SERIES[2]} strokeWidth={2} dot={false} isAnimationActive={false} />}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title={move === "fall" ? "Fall from spring peak to autumn low" : "Rise from previous autumn to spring peak"}
        subtitle="Feet, south arm"
        controls={<Segmented label="Show" options={[{ value: "fall", label: "Fall" }, { value: "rise", label: "Rise" }]} value={move} onChange={setMove} />}
      >
        <Chart height={220}>
          <BarChart data={SEASONS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={28} domain={[0, 6]} ticks={[0, 2, 4, 6]} />
            <Tooltip {...TOOLTIP} formatter={ft} />
            <Bar dataKey={move} name={move === "fall" ? "Fall" : "Rise"} fill={move === "fall" ? SERIES[1] : SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Where water is used up in the basin" subtitle="Acre-feet a year, average 2017–2021">
        <Chart height={220}>
          <BarChart data={USES} layout="vertical" margin={{ top: 0, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={(v) => `${v / 1e6}M`} />
            <YAxis type="category" dataKey="name" {...AXIS} width={92} interval={0} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${whole(Number(v))} acre-feet`} />
            <Bar dataKey="value" name="Depletion" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Spring peak and autumn low by year, south arm (feet)"
        head={["Year", "Spring peak", "Autumn low", "Rise", "Fall"]}
        rows={[...SEASONS].reverse().map((s) => [String(s.year), `${s.peak} (${s.peakDate})`, `${s.low} (${s.lowDate})`, s.rise.toFixed(1), s.fall.toFixed(1)])}
      />
    </VizShell>
  );
}
