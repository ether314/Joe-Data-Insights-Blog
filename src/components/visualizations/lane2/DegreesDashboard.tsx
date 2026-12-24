"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { COMPUTING_YEARS, FIELDS, LONG, RECENT, RETRIEVED } from "@/data/lane2/degrees.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const num = (v: number) => v.toLocaleString("en-US");
const school = (year: number) => `${year - 1}–${String(year).slice(2)}`;
const first = RECENT[0];
const last = RECENT[RECENT.length - 1];
type Key = (typeof FIELDS)[number]["key"];
const change = (key: Key) => Math.round(100 * (last[key] / first[key] - 1));
const round1 = (v: number) => Math.round(v * 10) / 10;
const PICKS = [
  { value: "computing", label: "Computing" },
  { value: "health", label: "Health" },
  { value: "engineering", label: "Engineering" },
  { value: "english", label: "English" },
  { value: "education", label: "Education" },
] as const;

export default function DegreesDashboard() {
  const [measure, setMeasure] = useState<"percent" | "count">("percent");
  const [field, setField] = useState<(typeof PICKS)[number]["value"]>("computing");
  const [basis, setBasis] = useState<"count" | "share">("count");
  const [year, setYear] = useState<"2012" | "2024">("2024");
  const changes = FIELDS.map((f) => ({ name: f.label, value: measure === "percent" ? change(f.key) : last[f.key] - first[f.key] })).sort((a, b) => b.value - a.value);
  // Computing has a figure for every year; the other fields are sampled before 2011–12.
  const annual = field === "computing" && basis === "count";
  const trend = annual
    ? [...COMPUTING_YEARS.map((r) => ({ year: r.year, value: r.degrees })), ...RECENT.map((r) => ({ year: r.year, value: r.computing }))]
    : [...LONG, ...RECENT].map((r) => ({ year: r.year, value: basis === "count" ? r[field] : round1((100 * r[field]) / r.total) }));
  const pair = RECENT.map((r) => ({ year: school(r.year), computing: r.computing, english: r.english }));
  const chosen = RECENT.find((r) => r.year === Number(year))!;
  const sizes = FIELDS.map((f) => ({ name: f.label, value: chosen[f.key] })).sort((a, b) => b.value - a.value);

  return (
    <VizShell
      slug="l2-degrees"
      title="What college graduates majored in"
      deck={`U.S. bachelor's degrees by field, ${school(first.year)} to ${school(last.year)}, with a longer view.`}
      source={`Source: NCES IPEDS completions files and Digest table 322.10. First majors only; fields follow federal classification codes. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Computing, ${school(last.year)}`, value: num(last.computing), note: `+${change("computing")}% since ${school(first.year)}` },
          { label: `English, ${school(last.year)}`, value: num(last.english), note: `${change("english")}% since ${school(first.year)}` },
          { label: "All degrees", value: num(last.total), note: school(last.year) },
          { label: "Largest field", value: num(last.business), note: "business" },
        ]}
      />
      <Panel
        title="Change by field"
        subtitle={`${school(first.year)} to ${school(last.year)}`}
        controls={<Segmented label="Show" options={[{ value: "percent", label: "Percent" }, { value: "count", label: "Degrees" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={420}>
          <BarChart data={changes} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={compact} />
            <YAxis type="category" dataKey="name" {...AXIS} width={130} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="value" name={measure === "percent" ? "Change (%)" : "Change in degrees"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="One field over time"
        subtitle={annual ? "Every year since 1970–71" : "Five-year steps to 2005–06, then every year from 2011–12; swings between points are not shown"}
        controls={
          <>
            <Segmented label="Field" options={PICKS.map((p) => ({ value: p.value, label: p.label }))} value={field} onChange={setField} />
            <Segmented label="Measure" options={[{ value: "count", label: "Degrees" }, { value: "share", label: "% of all" }]} value={basis} onChange={setBasis} />
          </>
        }
      >
        <Chart height={260}>
          <LineChart data={trend} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={[1971, 2024]} ticks={[1971, 1981, 1991, 2001, 2012, 2024]} {...AXIS} />
            <YAxis {...AXIS} width={40} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} labelFormatter={(v) => school(Number(v))} />
            <Line dataKey="value" name={basis === "count" ? "Degrees" : "% of all degrees"} stroke={SERIES[0]} strokeWidth={2} dot={{ r: 2 }} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Computing and English" subtitle="Bachelor's degrees each year" legend={[{ label: "Computing", color: SERIES[0] }, { label: "English", color: SERIES[1] }]}>
        <Chart height={250}>
          <LineChart data={pair} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="computing" name="Computing" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="english" name="English" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="How large each field is"
        subtitle={`Degrees in ${school(Number(year))}`}
        controls={<Segmented label="School year" options={[{ value: "2012", label: "2011–12" }, { value: "2024", label: "2023–24" }]} value={year} onChange={setYear} />}
      >
        <Chart height={420}>
          <BarChart data={sizes} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={compact} />
            <YAxis type="category" dataKey="name" {...AXIS} width={130} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="value" name="Degrees" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every field as a table"
        head={["Field", school(first.year), school(last.year), "Change"]}
        rows={FIELDS.map((f) => [f.label, num(first[f.key]), num(last[f.key]), `${change(f.key)}%`])}
      />
    </VizShell>
  );
}
