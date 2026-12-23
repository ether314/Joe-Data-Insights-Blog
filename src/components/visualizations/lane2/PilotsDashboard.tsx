"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { AGE, AGE_GROUPS, HELD, ISSUED, RETRIEVED, WOMEN } from "@/data/lane2/pilots.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = HELD[HELD.length - 1];
const base = HELD.find((r) => r.year === 2016)!;
const num = (v: number) => v.toLocaleString("en-US");
const CLASSES = [
  { key: "student", label: "Student", color: SERIES[0] },
  { key: "private", label: "Private", color: SERIES[1] },
  { key: "commercial", label: "Commercial", color: SERIES[2] },
  { key: "airline", label: "Airline transport", color: SERIES[3] },
  { key: "rest", label: "Other", color: SERIES[4] },
] as const;

export default function PilotsDashboard() {
  const [students, setStudents] = useState<"with" | "without">("with");
  const [kind, setKind] = useState<"all" | "student" | "private" | "commercial" | "airline">("private");
  const [who, setWho] = useState<"all" | "women">("all");
  const classes = CLASSES.filter((c) => students === "with" || c.key !== "student");
  const held = HELD.map((r) => ({ ...r, rest: r.all - r.student - r.private - r.commercial - r.airline }));
  // Student figures for 2016 are partly estimates that include renewals, so they are left blank.
  const issued = ISSUED.map((r) => ({ year: r.year, value: r.year === 2016 && (kind === "student" || kind === "all") ? null : r[kind] }));
  const women = WOMEN.map((w) => {
    const all = HELD.find((r) => r.year === w.year)!;
    return { year: w.year, withStudents: Math.round((1000 * w.all) / all.all) / 10, withoutStudents: Math.round((1000 * (w.all - w.student)) / (all.all - all.student)) / 10 };
  });
  const groups = AGE_GROUPS.map((g) => ({ name: g.age === "80 and over" ? "80+" : g.age.replace("-", "–"), value: who === "all" ? g.all : g.women }));
  const womenNow = women[women.length - 1];

  return (
    <VizShell
      slug="l2-pilots"
      title="Who holds a U.S. pilot certificate"
      deck={`Estimated active pilot certificates, ${HELD[0].year}–${last.year}.`}
      source={`Source: Federal Aviation Administration, U.S. Civil Airmen Statistics. Each pilot is counted under their highest certificate; drone certificates are not included. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `All holders, ${last.year}`, value: compact(last.all), note: `${compact(base.all)} in 2016` },
          { label: "Students", value: compact(last.student), note: `${compact(base.student)} in 2016` },
          { label: "Everyone else", value: compact(last.all - last.student), note: `${compact(base.all - base.student)} in 2016` },
          { label: `Women, ${last.year}`, value: `${womenNow.withStudents.toFixed(1)}%`, note: `${womenNow.withoutStudents.toFixed(1)}% excluding students` },
        ]}
      />
      <Panel
        title="Certificates held"
        subtitle="At December 31; new student certificates stopped expiring in April 2016"
        controls={<Segmented label="Students" options={[{ value: "with", label: "Include" }, { value: "without", label: "Leave out" }]} value={students} onChange={setStudents} />}
        legend={classes.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <AreaChart data={held} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            {classes.map((c) => <Area key={c.key} dataKey={c.key} name={c.label} stackId="held" stroke="#fff" strokeWidth={1} fill={c.color} fillOpacity={1} isAnimationActive={false} />)}
          </AreaChart>
        </Chart>
      </Panel>
      <Panel
        title="First-time certificates issued"
        subtitle="Per calendar year; student and all-pilot figures start in 2017"
        controls={<Segmented label="Type" options={[{ value: "private", label: "Private" }, { value: "commercial", label: "Commercial" }, { value: "airline", label: "Airline transport" }, { value: "student", label: "Student" }, { value: "all", label: "All pilot" }]} value={kind} onChange={setKind} />}
      >
        <Chart height={250}>
          <BarChart data={issued} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={12} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            <Bar dataKey="value" name="Issued" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Women's share" subtitle="Percent of pilot certificate holders" legend={[{ label: "All holders", color: SERIES[0] }, { label: "Excluding students", color: SERIES[1] }]}>
        <Chart height={220}>
          <LineChart data={women} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={32} domain={[0, 12]} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <Line dataKey="withStudents" name="All holders" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="withoutStudents" name="Excluding students" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Age of certificate holders"
        subtitle={`End of ${last.year}, students included`}
        controls={<Segmented label="Show" options={[{ value: "all", label: "Everyone" }, { value: "women", label: "Women" }]} value={who} onChange={setWho} />}
      >
        <Chart height={240}>
          <BarChart data={groups} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="name" {...AXIS} minTickGap={4} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => num(Number(v))} />
            <Bar dataKey="value" name="Holders" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Average age" subtitle="Years, at December 31; student certificate rules changed in 2010 and 2016" legend={[{ label: "All pilots", color: SERIES[0] }, { label: "Students", color: SERIES[1] }, { label: "Airline transport", color: SERIES[3] }]}>
        <Chart height={220}>
          <LineChart data={AGE} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={32} domain={[25, 55]} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v} years`} />
            <Line dataKey="all" name="All pilots" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="student" name="Students" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="airline" name="Airline transport" stroke={SERIES[3]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Certificates held by year"
        head={["Year", "All", "Student", "Private", "Commercial", "Airline transport"]}
        rows={[...HELD].reverse().map((r) => [String(r.year), num(r.all), num(r.student), num(r.private), num(r.commercial), num(r.airline)])}
      />
    </VizShell>
  );
}
