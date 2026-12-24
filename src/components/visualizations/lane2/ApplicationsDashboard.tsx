"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { LAST_FULL_YEAR, LATEST_MONTHS, LATEST_YEAR, MONTHLY, RETRIEVED, SECTORS, STATES, YEARS } from "@/data/lane2/applications.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const SHORT = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const num = (v: number) => v.toLocaleString("en-US");
const at = (year: number) => YEARS.find((r) => r.year === year)!;
const last = at(LAST_FULL_YEAR);
const now = at(LATEST_YEAR);
const change = (a: number, b: number) => Math.round(100 * (b / a - 1));
const signed = (v: number) => `${v > 0 ? "+" : ""}${v}%`;
const TYPES = [
  { key: "all", label: "All applications", color: SERIES[0] },
  { key: "likely", label: "High-propensity", color: SERIES[1] },
  { key: "wages", label: "Planned wages", color: SERIES[2] },
] as const;

export default function ApplicationsDashboard() {
  const [basis, setBasis] = useState<"full" | "same">("full");
  const [since, setSince] = useState<"2005" | "2018">("2005");
  const [measure, setMeasure] = useState<"percent" | "count">("percent");
  const [end, setEnd] = useState<"top" | "bottom">("top");
  const annual = YEARS.filter((r) => basis === "same" || r.year <= LAST_FULL_YEAR).map((r) =>
    basis === "same" ? { year: r.year, all: r.sameMonths, likely: r.sameLikely, wages: r.sameWages } : { year: r.year, all: r.all, likely: r.likely, wages: r.wages },
  );
  const monthly = MONTHLY.filter((m) => m.month >= since);
  const sectors = SECTORS.map((s) => ({ name: s.name, value: measure === "percent" ? change(s.then, s.now) : s.now - s.then })).sort((a, b) => b.value - a.value);
  const ranked = STATES.map((s) => ({ name: s.code, value: change(s.then, s.now) })).sort((a, b) => b.value - a.value);
  const states = end === "top" ? ranked.slice(0, 10) : ranked.slice(-10).reverse();
  const period = `January–${SHORT[LATEST_MONTHS - 1]}`;

  return (
    <VizShell
      slug="l2-applications"
      title="New business applications"
      deck={`Applications for U.S. employer identification numbers, ${YEARS[0].year}–${LATEST_YEAR}.`}
      source={`Source: U.S. Census Bureau Business Formation Statistics. An application is not a business; recent months can be revised. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Applications, ${last.year}`, value: compact(last.all), note: `${signed(change(at(2019).all, last.all))} from 2019` },
          { label: `Planned wages, ${last.year}`, value: compact(last.wages), note: `${signed(change(at(2019).wages, last.wages))} from 2019` },
          { label: `${period} ${now.year}`, value: compact(now.all), note: `${signed(change(at(now.year - 1).sameMonths, now.sameMonths))} on a year earlier` },
          { label: `High-propensity, ${last.year}`, value: compact(last.likely), note: `${Math.round((100 * last.likely) / last.all)}% of all` },
        ]}
      />
      <Panel
        title="Applications by type"
        subtitle={`${basis === "full" ? "Full calendar years" : `${period} of each year`}; planned wages is part of high-propensity, which is part of all applications`}
        controls={<Segmented label="Period" options={[{ value: "full", label: "Full years" }, { value: "same", label: period }]} value={basis} onChange={setBasis} />}
        legend={TYPES.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <LineChart data={annual} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={44} domain={[0, "auto"]} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            {TYPES.map((t) => <Line key={t.key} dataKey={t.key} name={t.label} stroke={t.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Month by month"
        subtitle="Seasonally adjusted"
        controls={<Segmented label="From" options={[{ value: "2005", label: "2005" }, { value: "2018", label: "2018" }]} value={since} onChange={setSince} />}
        legend={TYPES.slice(0, 2).map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={250}>
          <LineChart data={monthly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} minTickGap={48} tickFormatter={(m: string) => m.slice(0, 4)} />
            <YAxis {...AXIS} width={44} domain={[0, "auto"]} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            <Line dataKey="all" name="All applications" stroke={SERIES[0]} strokeWidth={1.5} dot={false} isAnimationActive={false} />
            <Line dataKey="likely" name="High-propensity" stroke={SERIES[1]} strokeWidth={1.5} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Change by industry"
        subtitle={`All applications, 2019 to ${last.year}`}
        controls={<Segmented label="Show" options={[{ value: "percent", label: "Percent" }, { value: "count", label: "Applications" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={440}>
          <BarChart data={sectors} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={compact} />
            <YAxis type="category" dataKey="name" {...AXIS} width={130} interval={0} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            <Bar dataKey="value" name={measure === "percent" ? "Change (%)" : "Added applications"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Change by state"
        subtitle={`Percent change, 2019 to ${last.year}`}
        controls={<Segmented label="Show" options={[{ value: "top", label: "Largest 10" }, { value: "bottom", label: "Smallest 10" }]} value={end} onChange={setEnd} />}
      >
        <Chart height={300}>
          <BarChart data={states} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={40} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="value" name="Change (%)" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every year as a table"
        head={["Year", "All", "High-propensity", "Planned wages"]}
        rows={[...YEARS].reverse().map((r) => [r.months === 12 ? String(r.year) : `${r.year} (${period})`, num(r.all), num(r.likely), num(r.wages)])}
      />
    </VizShell>
  );
}
