"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { DISTRIBUTION, FEATURES, RETRIEVED, SIZES, type Region } from "@/data/lane2/home-size.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const first = SIZES[0];
const last = SIZES[SIZES.length - 1];
const peak = SIZES.reduce((a, b) => (b.median.us > a.median.us ? b : a));
const num = (v: number) => v.toLocaleString("en-US");
const REGIONS: { value: Region; label: string; color: string }[] = [
  { value: "northeast", label: "Northeast", color: SERIES[0] },
  { value: "midwest", label: "Midwest", color: SERIES[1] },
  { value: "south", label: "South", color: SERIES[2] },
  { value: "west", label: "West", color: SERIES[3] },
];
const BANDS = ["Under 1,400", "1,400–1,799", "1,800–2,399", "2,400–2,999", "3,000–3,999", "4,000 or more"];
const FEATURE_SERIES = [
  { key: "fourBedrooms", label: "4+ bedrooms", color: SERIES[0] },
  { key: "threeBaths", label: "3+ bathrooms", color: SERIES[1] },
  { key: "threeCarGarage", label: "3+ car garage", color: SERIES[2] },
  { key: "cooling", label: "Air conditioning", color: SERIES[3] },
] as const;
const sqft = (v: unknown) => `${num(Number(v))} sq ft`;

export default function HomeSizeDashboard() {
  const [measure, setMeasure] = useState<"median" | "average">("median");
  const [region, setRegion] = useState<Region>("us");
  const sizes = SIZES.map((r) => ({ year: r.year, ...r[measure] }));
  const mix = DISTRIBUTION[region].map((r) => ({ year: r.year, ...Object.fromEntries(r.shares.map((v, i) => [`b${i}`, v])) }));
  const changes = [{ value: "us" as Region, label: "U.S." }, ...REGIONS].map((r) => ({ name: r.label, change: Math.round(1000 * (last[measure][r.value] / peak[measure][r.value] - 1)) / 10 }));

  return (
    <VizShell
      slug="l2-home-size"
      title="Size of new American homes"
      deck={`New single-family houses completed, ${first.year}–${last.year}.`}
      source={`Source: U.S. Census Bureau, Characteristics of New Housing. Sample estimates; apartments and condominiums in multifamily buildings are not included. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Median, ${last.year}`, value: num(last.median.us), note: "square feet" },
          { label: `Median, ${peak.year} (peak)`, value: num(peak.median.us), note: "square feet" },
          { label: "Change since peak", value: `−${Math.round(100 * (1 - last.median.us / peak.median.us))}%`, note: `${peak.year} to ${last.year}` },
          { label: `Median, ${first.year}`, value: num(first.median.us), note: "square feet" },
        ]}
      />
      <Panel
        title="Floor area over time"
        subtitle={`${measure === "median" ? "Median" : "Average"} square feet; thick line is the United States`}
        controls={<Segmented label="Measure" options={[{ value: "median", label: "Median" }, { value: "average", label: "Average" }]} value={measure} onChange={setMeasure} />}
        legend={[{ label: "United States", color: "#101828" }, ...REGIONS.map(({ label, color }) => ({ label, color }))]}
      >
        <Chart height={300}>
          <LineChart data={sizes} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={20} />
            <YAxis {...AXIS} width={44} domain={[1000, "auto"]} tickFormatter={num} />
            <Tooltip {...TOOLTIP} formatter={sqft} />
            <Line dataKey="us" name="United States" stroke="#101828" strokeWidth={3} dot={false} isAnimationActive={false} />
            {REGIONS.map((r) => <Line key={r.value} dataKey={r.value} name={r.label} stroke={r.color} strokeWidth={1.5} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Homes by size band"
        subtitle="Percent of completions, square feet; published shares are rounded"
        controls={<Segmented label="Region" options={[{ value: "us", label: "U.S." }, ...REGIONS.map(({ value, label }) => ({ value, label }))]} value={region} onChange={setRegion} />}
        legend={BANDS.map((label, i) => ({ label, color: SERIES[i] }))}
      >
        <Chart height={280}>
          <AreaChart data={mix} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={20} />
            <YAxis {...AXIS} width={36} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} allowDataOverflow />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            {BANDS.map((label, i) => <Area key={label} dataKey={`b${i}`} name={label} stackId="mix" stroke="#fff" strokeWidth={1} fill={SERIES[i]} fillOpacity={1} isAnimationActive={false} />)}
          </AreaChart>
        </Chart>
      </Panel>
      <Panel title="Features of new homes" subtitle="Percent of completions, United States" legend={FEATURE_SERIES.map(({ label, color }) => ({ label, color }))}>
        <Chart height={260}>
          <LineChart data={FEATURES} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={20} />
            <YAxis {...AXIS} width={36} domain={[0, 100]} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            {FEATURE_SERIES.map((f) => <Line key={f.key} dataKey={f.key} name={f.label} stroke={f.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title={`Change since ${peak.year}`} subtitle={`Percent change in ${measure} floor area, ${peak.year} (the national peak) to ${last.year}`}>
        <Chart height={220}>
          <BarChart data={changes} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="name" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <Bar dataKey="change" name="Change" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="National floor area by year"
        head={["Year", "Median sq ft", "Average sq ft"]}
        rows={[...SIZES].reverse().map((r) => [String(r.year), num(r.median.us), num(r.average.us)])}
      />
    </VizShell>
  );
}
