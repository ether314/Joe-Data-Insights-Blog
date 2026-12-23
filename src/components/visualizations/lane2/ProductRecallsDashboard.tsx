"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { HAZARD_LABELS, RETRIEVED, YEARS } from "@/data/lane2/product-recalls.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const num = (v: number) => v.toLocaleString("en-US");
const last = YEARS[YEARS.length - 1];
const share = (part: number, whole: number) => Math.round((1000 * part) / whole) / 10;
const COUNTRY = [
  { key: "china", label: "Lists China", color: SERIES[0] },
  { key: "other", label: "Lists only other countries", color: SERIES[1] },
  { key: "missing", label: "No country listed", color: "#cbd5e1" },
];
const TRAITS = [
  { key: "amazon", label: "Mentions Amazon as a seller", color: SERIES[0] },
  { key: "violation", label: "Cites a rule or violation", color: SERIES[1] },
];

export default function ProductRecallsDashboard() {
  const [mode, setMode] = useState<"count" | "share">("count");
  const [compare, setCompare] = useState<"2007" | "2015" | "2024">("2024");
  const [size, setSize] = useState<"all" | "2007">("all");

  const origin = YEARS.map((y) => {
    const v = { china: y.china, other: y.total - y.china - y.noCountry, missing: y.noCountry };
    return { year: y.year, ...(mode === "count" ? v : { china: share(v.china, y.total), other: share(v.other, y.total), missing: share(v.missing, y.total) }) };
  });
  const base = YEARS.find((y) => y.year === Number(compare))!;
  const hazards = HAZARD_LABELS.map((label, i) => ({ label, then: base.hazards[i], now: last.hazards[i] })).sort((a, b) => b.now - a.now);
  const sizes = YEARS.filter((y) => size === "all" || y.year >= 2007).map((y) => ({ year: y.year, median: y.medianUnits }));
  const traits = YEARS.filter((y) => y.year >= 2007).map((y) => ({ year: y.year, amazon: share(y.amazon, y.total), violation: share(y.violation, y.total) }));

  return (
    <VizShell
      slug="l2-product-recalls"
      title="How product recalls have changed"
      deck={`U.S. Consumer Product Safety Commission recalls, ${YEARS[0].year}–${last.year}.`}
      source={`Source: CPSC recall database. Units are those announced in each notice, not units returned. Hazard and seller groups come from key words. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Recalls, ${last.year}`, value: num(last.total), note: "most since 2007" },
          { label: "Median units", value: num(last.medianUnits), note: `per recall, ${last.year}` },
          { label: "Listing China", value: `${Math.round((100 * last.china) / last.total)}%`, note: `${num(last.china)} recalls` },
          { label: "Mentioning Amazon", value: `${Math.round((100 * last.amazon) / last.total)}%`, note: `${num(last.amazon)} recalls` },
        ]}
      />
      <Panel
        title="Recalls per year, by where products were made"
        subtitle={mode === "count" ? "Number of recalls" : "Percent of each year's recalls"}
        controls={<Segmented label="Show" options={[{ value: "count", label: "Recalls" }, { value: "share", label: "Percent" }]} value={mode} onChange={setMode} />}
        legend={COUNTRY.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <BarChart data={origin} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} domain={mode === "share" ? [0, 100] : [0, "auto"]} />
            <Tooltip {...TOOLTIP} />
            {COUNTRY.map((c) => <Bar key={c.key} dataKey={c.key} name={c.label} stackId="s" fill={c.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Hazards named in recall notices"
        subtitle="Number of recalls; one notice can name several"
        controls={<Segmented label={`Compare ${last.year} with`} options={[{ value: "2007", label: "2007" }, { value: "2015", label: "2015" }, { value: "2024", label: "2024" }]} value={compare} onChange={setCompare} />}
        legend={[{ label: compare, color: "#94a3b8" }, { label: String(last.year), color: SERIES[0] }]}
      >
        <Chart height={460}>
          <BarChart data={hazards} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="label" {...AXIS} width={140} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="then" name={compare} fill="#94a3b8" isAnimationActive={false} />
            <Bar dataKey="now" name={String(last.year)} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Size of the typical recall"
        subtitle="Median units per recall"
        controls={<Segmented label="Years" options={[{ value: "all", label: "Since 2000" }, { value: "2007", label: "Since 2007" }]} value={size} onChange={setSize} />}
      >
        <Chart height={240}>
          <LineChart data={sizes} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={40} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="median" name="Median units" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Two things notices increasingly say" subtitle="Percent of each year's recalls, since 2007" legend={TRAITS.map(({ label, color }) => ({ label, color }))}>
        <Chart height={240}>
          <LineChart data={traits} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={40} domain={[0, 100]} />
            <Tooltip {...TOOLTIP} />
            {TRAITS.map((t) => <Line key={t.key} dataKey={t.key} name={t.label} stroke={t.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every year as a table"
        head={["Year", "Recalls", "Listing China", "No country", "Median units", "Mentioning Amazon", "Refund offered"]}
        rows={[...YEARS].reverse().map((y) => [String(y.year), num(y.total), num(y.china), num(y.noCountry), num(y.medianUnits), num(y.amazon), y.remedyListed > 0.95 * y.total ? num(y.refund) : ""])}
      />
    </VizShell>
  );
}
