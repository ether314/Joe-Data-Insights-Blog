"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RETRIEVED, YEARS } from "@/data/lane2/moving.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

type Row = (typeof YEARS)[number];
const KINDS = [
  { key: "sameCounty", label: "Within a county", color: SERIES[0] },
  { key: "otherCounty", label: "Other county, same state", color: SERIES[1] },
  { key: "otherState", label: "Other state", color: SERIES[2] },
  { key: "abroad", label: "From abroad", color: SERIES[3] },
] as const;
type Kind = (typeof KINDS)[number]["key"];
const first = YEARS[0];
const last = YEARS[YEARS.length - 1];
const round1 = (v: number) => Math.round(v * 10) / 10;
const rate = (r: Row, key: Kind | "movers" = "movers") => round1((100 * r[key]) / r.population);
const top = YEARS.reduce((a, b) => (rate(b) > rate(a) ? b : a));
// Every calendar year, so that years without a comparable survey show as gaps.
const SPAN = Array.from({ length: last.year - first.year + 1 }, (_, i) => first.year + i);
const byYear = new Map(YEARS.map((r) => [r.year, r]));
const TICKS = [1948, 1965, 1985, 2000, 2023];

export default function MovingDashboard() {
  const [measure, setMeasure] = useState<"rate" | "count">("rate");
  const [basis, setBasis] = useState<"population" | "movers">("population");
  const [kind, setKind] = useState<Kind>("sameCounty");
  const [compare, setCompare] = useState<"1951" | "1990" | "2000">("1990");
  const overall = SPAN.map((year) => {
    const r = byYear.get(year);
    return { year, value: r ? (measure === "rate" ? rate(r) : r.movers * 1000) : null };
  });
  const mix = YEARS.map((r) => ({
    year: r.year,
    ...Object.fromEntries(KINDS.map((k) => [k.key, basis === "population" ? rate(r, k.key) : round1((100 * r[k.key]) / r.movers)])),
  }));
  const one = SPAN.map((year) => {
    const r = byYear.get(year);
    return { year, value: r ? rate(r, kind) : null };
  });
  const chosen = KINDS.find((k) => k.key === kind)!;
  const then = byYear.get(Number(compare))!;
  const pairs = KINDS.map((k) => ({ name: k.label, then: rate(then, k.key), now: rate(last, k.key) }));

  return (
    <VizShell
      slug="l2-moving"
      title="How often Americans move"
      deck={`Share of people living somewhere else a year earlier, surveys of ${first.year}–${last.year}.`}
      source={`Source: U.S. Census Bureau table A-1, Current Population Survey. No comparable annual figures for 1972–75 and 1977–80; question wording changed in 2004. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Moved, ${last.year} survey`, value: `${rate(last)}%`, note: "lowest in this series" },
          { label: `Moved, ${top.year} survey`, value: `${rate(top)}%`, note: "highest in the series" },
          { label: `Local moves, ${first.year}`, value: `${rate(first, "sameCounty")}%`, note: "within a county" },
          { label: `Local moves, ${last.year}`, value: `${rate(last, "sameCounty")}%`, note: "within a county" },
        ]}
      />
      <Panel
        title={measure === "rate" ? "Share of the population that moved" : "Number of people who moved"}
        subtitle={measure === "rate" ? "Percent" : "People aged one and older"}
        controls={<Segmented label="Show" options={[{ value: "rate", label: "Percent" }, { value: "count", label: "People" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={270}>
          <LineChart data={overall} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={[first.year, last.year]} ticks={TICKS} {...AXIS} />
            <YAxis {...AXIS} width={44} domain={[0, "auto"]} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={measure === "count" ? (v) => compact(Number(v)) : undefined} />
            <Line dataKey="value" name={measure === "rate" ? "Moved (%)" : "People"} stroke={SERIES[0]} strokeWidth={2} dot={{ r: 1.5 }} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Moves by type"
        subtitle={`${basis === "population" ? "Percent of the population" : "Percent of all movers"}. Survey years only; 1972–75 and 1977–80 are not shown. Use caution comparing move types for 2000–2005.`}
        controls={<Segmented label="Show" options={[{ value: "population", label: "Of population" }, { value: "movers", label: "Of movers" }]} value={basis} onChange={setBasis} />}
        legend={KINDS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <BarChart data={mix} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={20} />
            <YAxis {...AXIS} width={36} domain={basis === "movers" ? [0, 100] : [0, "auto"]} allowDataOverflow={basis === "movers"} />
            <Tooltip {...TOOLTIP} />
            {KINDS.map((k) => <Bar key={k.key} dataKey={k.key} name={k.label} stackId="s" fill={k.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="One kind of move"
        subtitle="Percent of the population; the scale changes with the choice. Use caution comparing move types for 2000–2005."
        controls={<Segmented label="Kind" options={KINDS.map((k) => ({ value: k.key, label: k.label }))} value={kind} onChange={setKind} />}
      >
        <Chart height={220}>
          <AreaChart data={one} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={[first.year, last.year]} ticks={TICKS} {...AXIS} />
            <YAxis {...AXIS} width={36} domain={[0, "auto"]} />
            <Tooltip {...TOOLTIP} />
            <Area dataKey="value" name={`${chosen.label} (%)`} stroke={chosen.color} fill={chosen.color} fillOpacity={0.25} isAnimationActive={false} />
          </AreaChart>
        </Chart>
      </Panel>
      <Panel
        title={`Then and ${last.year}`}
        subtitle="Percent of the population making each kind of move. Use caution comparing move types for 2000–2005."
        controls={<Segmented label="Compare with" options={[{ value: "1951", label: "1951" }, { value: "1990", label: "1990" }, { value: "2000", label: "2000" }]} value={compare} onChange={setCompare} />}
        legend={[{ label: compare, color: "#94a3b8" }, { label: String(last.year), color: SERIES[0] }]}
      >
        <Chart height={260}>
          <BarChart data={pairs} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={120} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="then" name={compare} fill="#94a3b8" isAnimationActive={false} />
            <Bar dataKey="now" name={String(last.year)} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every survey year as a table"
        head={["Survey year", "Moved", "Within county", "Other county", "Other state", "Abroad"]}
        rows={[...YEARS].reverse().map((r) => [String(r.year), `${rate(r)}%`, `${rate(r, "sameCounty")}%`, `${rate(r, "otherCounty")}%`, `${rate(r, "otherState")}%`, `${rate(r, "abroad")}%`])}
      />
    </VizShell>
  );
}
