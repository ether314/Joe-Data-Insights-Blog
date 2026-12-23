"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { FIRST_BASE, LAST_YEAR, RETRIEVED, STATES, YEARS } from "@/data/lane2/bank-counts.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const num = (v: number) => v.toLocaleString("en-US");
const at = (year: number) => YEARS.find((y) => y.year === year)!;

export default function BankCountsDashboard() {
  const [range, setRange] = useState<"all" | "recent">("all");
  const [flow, setFlow] = useState<"exits" | "charters">("exits");
  const [branches, setBranches] = useState<"total" | "perBank">("total");
  const [order, setOrder] = useState<"size" | "share">("size");

  const base = at(FIRST_BASE);
  const last = at(LAST_YEAR);
  const since = YEARS.filter((y) => y.year > FIRST_BASE);
  const counts = range === "all" ? YEARS : YEARS.filter((y) => y.year >= FIRST_BASE);
  const exits = since.map((y) => ({ year: y.year, merged: y.voluntaryMergers, failed: y.failureMergers + y.payoffs, charters: y.newCharters }));
  const offices = YEARS.filter((y) => y.year >= FIRST_BASE).map((y) => ({
    year: y.year,
    all: y.allBranches,
    commercial: y.commercialBranches,
    perBank: Math.round((10 * y.commercialBranches) / y.banks) / 10,
  }));
  const states = [...STATES]
    .sort((a, b) => (order === "size" ? b.then - a.then : a.now / a.then - b.now / b.then))
    .slice(0, 15)
    .map((s) => ({ name: s.name, then: s.then, now: s.now }));
  const years = [{ label: `${FIRST_BASE}`, color: SERIES[0] }, { label: `${LAST_YEAR}`, color: SERIES[1] }];

  return (
    <VizShell
      slug="l2-bank-counts"
      title="Where the banks went"
      deck={`Insured U.S. commercial banks at year-end, ${YEARS[0].year}–${LAST_YEAR}.`}
      source={`Source: FDIC BankFind Suite annual summary data. Commercial banks only, except where branches of savings institutions are added. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Commercial banks, ${FIRST_BASE}`, value: num(base.banks), note: "the high point" },
          { label: `Commercial banks, ${LAST_YEAR}`, value: num(last.banks), note: "year-end" },
          { label: "Voluntary mergers", value: num(since.reduce((s, y) => s + y.voluntaryMergers, 0)), note: `${FIRST_BASE + 1}–${LAST_YEAR}` },
          { label: "New charters", value: num(last.newCharters), note: `in ${LAST_YEAR}` },
        ]}
      />
      <Panel
        title="Number of commercial banks"
        controls={<Segmented label="Years" options={[{ value: "all", label: `Since ${YEARS[0].year}` }, { value: "recent", label: `Since ${FIRST_BASE}` }]} value={range} onChange={setRange} />}
      >
        <Chart height={260}>
          <LineChart data={counts} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="banks" name="Commercial banks" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Departures and arrivals each year"
        subtitle="Commercial banks; conversions and other changes are not shown"
        controls={<Segmented label="Show" options={[{ value: "exits", label: "Mergers and failures" }, { value: "charters", label: "New charters" }]} value={flow} onChange={setFlow} />}
        legend={flow === "exits" ? [{ label: "Voluntary mergers", color: SERIES[0] }, { label: "Failures", color: SERIES[1] }] : undefined}
      >
        <Chart height={260}>
          <BarChart data={exits} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={44} />
            <Tooltip {...TOOLTIP} />
            {flow === "exits" ? <Bar dataKey="merged" name="Voluntary mergers" stackId="s" fill={SERIES[0]} isAnimationActive={false} /> : null}
            {flow === "exits" ? <Bar dataKey="failed" name="Failures" stackId="s" fill={SERIES[1]} isAnimationActive={false} /> : null}
            {flow === "charters" ? <Bar dataKey="charters" name="New charters" fill={SERIES[2]} isAnimationActive={false} /> : null}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Branches"
        subtitle="Offices other than each bank's main office"
        controls={<Segmented label="Show" options={[{ value: "total", label: "Total branches" }, { value: "perBank", label: "Per commercial bank" }]} value={branches} onChange={setBranches} />}
        legend={branches === "total" ? [{ label: "Commercial banks and savings institutions", color: SERIES[0] }, { label: "Commercial banks only", color: SERIES[1] }] : undefined}
      >
        <Chart height={260}>
          <LineChart data={offices} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            {branches === "total" ? <Line dataKey="all" name="Both types" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} /> : null}
            {branches === "total" ? <Line dataKey="commercial" name="Commercial banks" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} /> : null}
            {branches === "perBank" ? <Line dataKey="perBank" name="Branches per bank" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} /> : null}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Headquartered banks by state"
        subtitle="Fifteen states, commercial banks only"
        controls={<Segmented label="Order by" options={[{ value: "size", label: `Most in ${FIRST_BASE}` }, { value: "share", label: "Biggest share lost" }]} value={order} onChange={setOrder} />}
        legend={years}
      >
        <Chart height={520}>
          <BarChart data={states} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={compact} />
            <YAxis type="category" dataKey="name" {...AXIS} width={92} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="then" name={`${FIRST_BASE}`} fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="now" name={`${LAST_YEAR}`} fill={SERIES[1]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every year as a table"
        head={["Year", "Commercial banks", "New charters", "Voluntary mergers", "Failures"]}
        rows={[...YEARS].reverse().map((y) => [String(y.year), num(y.banks), num(y.newCharters), num(y.voluntaryMergers), num(y.failureMergers + y.payoffs)])}
      />
    </VizShell>
  );
}
