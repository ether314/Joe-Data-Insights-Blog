"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, CURVE, DESIGNATIONS, HEADLINE, RETRIEVED, SINCE_2024, SITES } from "@/data/lane2/park-visits.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, Select, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
type Measure = "visits" | "sitesForHalf" | "top10Share" | "sites";
const MEASURES: { value: Measure; label: string }[] = [
  { value: "visits", label: "Visits" },
  { value: "sites", label: "Sites" },
  { value: "sitesForHalf", label: "Sites holding half" },
  { value: "top10Share", label: "Ten busiest, %" },
];

export default function ParkVisitsDashboard() {
  const [measure, setMeasure] = useState<Measure>("visits");
  const [type, setType] = useState("all");
  const [code, setCode] = useState(SITES.find((s) => s.name === "Yellowstone NP")?.code ?? SITES[0].code);

  const ranked = SITES.filter((s) => type === "all" || s.designation === type)
    .slice(0, 15)
    .map((s) => ({ name: s.name, visits: s.visits }));
  const picked = SITES.find((s) => s.code === code)!;
  const pickedMonths = picked.months.map((v, i) => ({ month: MONTH[i], visits: v }));
  const system = SINCE_2024.months.map((m) => ({ month: MONTH[m.month - 1], y2024: m.then, y2025: m.now }));
  const top10 = ANNUAL.at(-1)!.top10Share;

  return (
    <VizShell
      slug="l2-park-visits"
      title="Where the visits go"
      deck={`Recreation visits to National Park Service sites, ${HEADLINE.year} unless a panel says otherwise.`}
      source={`Source: National Park Service Visitor Use Statistics. A recreation visit is an entry, not a person. A 43-day partial federal shutdown fell in late 2025. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Recreation visits", value: compact(HEADLINE.visits), note: String(HEADLINE.year) },
          { label: "Sites with visits", value: String(HEADLINE.sites) },
          { label: "Sites holding half", value: String(HEADLINE.sitesForHalf), note: "the busiest ones" },
          { label: "Ten busiest", value: `${top10.toFixed(0)}%`, note: "of all visits" },
        ]}
      />
      <Panel title="How fast the total adds up" subtitle="Sites ranked from busiest, left to right, against their combined share of visits">
        <Chart height={260}>
          <AreaChart data={CURVE} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis type="number" dataKey="sites" domain={[1, CURVE.length]} ticks={[1, 100, 200, 300, CURVE.length]} {...AXIS} />
            <YAxis {...AXIS} width={40} unit="%" domain={[0, 100]} />
            <Tooltip {...TOOLTIP} labelFormatter={(v) => `${v} busiest sites`} />
            <Area dataKey="share" name="Share of visits (%)" stroke={SERIES[0]} strokeWidth={2} fill={SERIES[0]} fillOpacity={0.15} isAnimationActive={false} />
          </AreaChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Busiest sites"
          controls={<Select label="Type" options={[{ value: "all", label: "All types" }, ...DESIGNATIONS.map((d) => ({ value: d.name, label: d.name }))]} value={type} onChange={setType} />}
        >
          <Chart height={440}>
            <BarChart data={ranked} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} tickFormatter={compact} />
              <YAxis type="category" dataKey="name" {...AXIS} width={150} interval={0} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="visits" name="Visits" fill={SERIES[0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title="One site, month by month"
          subtitle={`${HEADLINE.year}`}
          controls={<Select label="Site" options={[...SITES].sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({ value: s.code, label: s.name }))} value={code} onChange={setCode} />}
        >
          <Chart height={440}>
            <BarChart data={pickedMonths} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="month" {...AXIS} />
              <YAxis {...AXIS} width={44} tickFormatter={compact} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="visits" name={picked.name} fill={SERIES[0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <Panel
        title={`The system since ${ANNUAL[0].year}`}
        controls={<Segmented label="Show" options={MEASURES} value={measure} onChange={setMeasure} />}
      >
        <Chart height={250}>
          <LineChart data={ANNUAL} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey={measure} name={MEASURES.find((m) => m.value === measure)!.label} stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="By month, 2024 and 2025"
        subtitle="Only sites counted in both years, so the newly counted Appalachian Trail is left out."
        legend={[{ label: "2024", color: SERIES[1] }, { label: "2025", color: SERIES[0] }]}
      >
        <Chart height={240}>
          <LineChart data={system} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="y2024" name="2024" stroke={SERIES[1]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
            <Line dataKey="y2025" name="2025" stroke={SERIES[0]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="The fifty busiest sites as a table"
        head={["Site", "Type", "Visits"]}
        rows={SITES.slice(0, 50).map((s) => [s.name, s.designation, s.visits.toLocaleString("en-US")])}
      />
    </VizShell>
  );
}
