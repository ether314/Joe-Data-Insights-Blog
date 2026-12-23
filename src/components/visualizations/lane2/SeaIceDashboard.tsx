"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RETRIEVED, YEARS } from "@/data/lane2/sea-ice.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const at = (year: number) => YEARS.find((y) => y.year === year)!;
const first = YEARS[0];
const last = YEARS[YEARS.length - 1];
const two = (v: number) => Math.round(v * 100) / 100;
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const DECADES = [[1979, 1988], [1989, 1998], [1999, 2008], [2009, 2018], [2019, 2026]] as const;
const COMPARE = [
  { value: "1980", color: "#94a3b8" },
  { value: "2012", color: SERIES[1] },
  { value: "2025", color: SERIES[2] },
] as const;

export default function SeaIceDashboard() {
  const [which, setWhich] = useState<"both" | "max" | "min">("both");
  const [other, setOther] = useState<"1980" | "2012" | "2025">("1980");
  const [period, setPeriod] = useState<"min" | "max">("min");
  const series = YEARS.map((y) => ({ year: y.year, max: two(y.max), min: two(y.min) }));
  const season = SHORT.map((month, i) => ({ month, chosen: at(Number(other)).months[i], current: last.months[i] }));
  const periods = DECADES.map(([from, to]) => ({ period: `${from}–${String(to).slice(2)}`, value: two(mean(YEARS.filter((y) => y.year >= from && y.year <= to).map((y) => y[period]))) }));
  const loss = YEARS.map((y) => ({ year: y.year, loss: two(y.max - y.min) }));
  const color = COMPARE.find((c) => c.value === other)!.color;
  const best = Math.min(...YEARS.map((y) => y.min));

  return (
    <VizShell
      slug="l2-sea-ice"
      title="Arctic sea ice since 1979"
      deck="Extent in millions of square kilometers."
      source={`Source: NSIDC Sea Ice Index daily extent (at least 15% ice cover). Maximum and minimum are five-day averages; instruments changed over the record. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Winter peak, ${last.year}`, value: last.max.toFixed(2), note: "tied for lowest" },
          { label: `September low, ${last.year}`, value: last.min.toFixed(2), note: `record is ${best.toFixed(2)}` },
          { label: `Winter peak, ${first.year}`, value: first.max.toFixed(2), note: "start of record" },
          { label: `September low, ${first.year}`, value: first.min.toFixed(2), note: "start of record" },
        ]}
      />
      <Panel
        title="Winter peak and September low"
        subtitle="Million square kilometers"
        controls={<Segmented label="Show" options={[{ value: "both", label: "Both" }, { value: "max", label: "Winter peak" }, { value: "min", label: "September low" }]} value={which} onChange={setWhich} />}
        legend={[{ label: "Winter peak", color: SERIES[0] }, { label: "September low", color: SERIES[1] }]}
      >
        <Chart height={280}>
          <LineChart data={series} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={36} domain={which === "max" ? [13, 17] : [0, "auto"]} />
            <Tooltip {...TOOLTIP} />
            {which !== "min" && <Line dataKey="max" name="Winter peak" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />}
            {which !== "max" && <Line dataKey="min" name="September low" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title={`The seasons of ${last.year} against an earlier year`}
        subtitle="Monthly average extent"
        controls={<Segmented label="Compare with" options={COMPARE.map((c) => ({ value: c.value, label: c.value }))} value={other} onChange={setOther} />}
        legend={[{ label: other, color }, { label: String(last.year), color: SERIES[0] }]}
      >
        <Chart height={250}>
          <LineChart data={season} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="chosen" name={other} stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="current" name={String(last.year)} stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Averages by period"
        subtitle="Million square kilometers; the last period is eight years"
        controls={<Segmented label="Measure" options={[{ value: "min", label: "September low" }, { value: "max", label: "Winter peak" }]} value={period} onChange={setPeriod} />}
      >
        <Chart height={230}>
          <BarChart data={periods} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="period" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="value" name="Million sq km" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Ice lost between the winter peak and the September low" subtitle="Million square kilometers">
        <Chart height={220}>
          <BarChart data={loss} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="loss" name="Seasonal loss" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every year as a table"
        head={["Year", "Winter peak", "Peak date", "September low", "Low date"]}
        rows={[...YEARS].reverse().map((y) => [String(y.year), y.max.toFixed(2), y.maxDay, y.min.toFixed(2), y.minDay])}
      />
    </VizShell>
  );
}
