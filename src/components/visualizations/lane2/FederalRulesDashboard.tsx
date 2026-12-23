"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { AGENCIES, DETAIL, RETRIEVED, YEARS } from "@/data/lane2/federal-rules.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const num = (v: number) => v.toLocaleString("en-US");
const first = YEARS[0];
const last = YEARS[YEARS.length - 1];
const TYPES = [
  { key: "rules", label: "Final rules", color: SERIES[0] },
  { key: "proposed", label: "Proposed rules", color: SERIES[1] },
  { key: "notices", label: "Notices", color: SERIES[2] },
] as const;
const WRITERS = [
  { key: "faa", label: "Aviation (FAA)", color: SERIES[0] },
  { key: "coastGuard", label: "Coast Guard", color: SERIES[1] },
  { key: "epa", label: "Environment (EPA)", color: SERIES[2] },
  { key: "rest", label: "All others", color: "#cbd5e1" },
] as const;
const AGENCY_NAMES: Record<string, string> = { "federal-aviation-administration": "Aviation", "coast-guard": "Coast Guard", "environmental-protection-agency": "Environment" };

export default function FederalRulesDashboard() {
  const [measure, setMeasure] = useState<"rules" | "notices" | "index">("rules");
  const [split, setSplit] = useState<"count" | "share">("count");
  const [detail, setDetail] = useState(DETAIL[0].slug);
  const [top, setTop] = useState<"10" | "20">("10");

  const series = YEARS.map((y) => ({
    year: y.year,
    ...Object.fromEntries(TYPES.map((t) => [t.key, measure !== "index" ? y[t.key] : Math.round((100 * y[t.key]) / first[t.key])])),
  }));
  const lines = TYPES.filter((t) => measure === "index" || (measure === "notices") === (t.key === "notices"));
  const writers = YEARS.filter((y) => y.year >= 2000).map((y) => {
    const rest = Math.max(0, y.rules - y.faa - y.coastGuard - y.epa);
    const v = { faa: y.faa, coastGuard: y.coastGuard, epa: y.epa, rest };
    return { year: y.year, ...Object.fromEntries(Object.entries(v).map(([k, n]) => [k, split === "count" ? n : Math.round((1000 * n) / y.rules) / 10])) };
  });
  const leaders = AGENCIES.slice(0, Number(top)).map((a) => ({ name: a.name, count: a.count }));
  const chosen = DETAIL.find((d) => d.slug === detail)!;

  return (
    <VizShell
      slug="l2-federal-rules"
      title="What the Federal Register publishes"
      deck={`Documents per year, ${first.year}–${last.year}.`}
      source={`Source: Federal Register API. Counts are documents, not requirements or costs. Agency labels are incomplete before 2000. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Final rules, ${first.year}`, value: num(first.rules), note: "documents" },
          { label: `Final rules, ${last.year}`, value: num(last.rules), note: "fewest in the series" },
          { label: "Proposed rules", value: num(last.proposed), note: `in ${last.year}` },
          { label: "Aviation safety directives", value: num(DETAIL[0].kinds[0].count), note: `of ${num(DETAIL[0].total)} aviation rules` },
        ]}
      />
      <Panel
        title="Documents per year"
        subtitle={measure !== "index" ? "Number of documents" : `${first.year} = 100`}
        controls={<Segmented label="Show" options={[{ value: "rules", label: "Rules" }, { value: "notices", label: "Notices" }, { value: "index", label: "Change since 1995" }]} value={measure} onChange={setMeasure} />}
        legend={lines.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <LineChart data={series} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            {lines.map((t) => <Line key={t.key} dataKey={t.key} name={t.label} stroke={t.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Who writes the final rules"
        subtitle="Since 2000"
        controls={<Segmented label="Show" options={[{ value: "count", label: "Documents" }, { value: "share", label: "Percent" }]} value={split} onChange={setSplit} />}
        legend={WRITERS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <BarChart data={writers} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} domain={split === "share" ? [0, 100] : [0, "auto"]} />
            <Tooltip {...TOOLTIP} />
            {WRITERS.map((w) => <Bar key={w.key} dataKey={w.key} name={w.label} stackId="s" fill={w.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title={`What three of them wrote in ${last.year}`}
        subtitle="Final rules sorted by the opening words of their titles"
        controls={<Segmented label="Writer" options={DETAIL.map((d) => ({ value: d.slug, label: AGENCY_NAMES[d.slug] }))} value={detail} onChange={setDetail} />}
      >
        <Chart height={220}>
          <BarChart data={chosen.kinds} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="label" {...AXIS} width={150} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="count" name="Final rules" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title={`Largest rule writers, ${last.year}`}
        subtitle="Whole departments left out"
        controls={<Segmented label="Show" options={[{ value: "10", label: "Top 10" }, { value: "20", label: "Top 20" }]} value={top} onChange={setTop} />}
      >
        <Chart height={top === "10" ? 340 : 600}>
          <BarChart data={leaders} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={170} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="count" name="Final rules" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every year as a table"
        head={["Year", "Final rules", "Proposed rules", "Notices"]}
        rows={[...YEARS].reverse().map((y) => [String(y.year), num(y.rules), num(y.proposed), num(y.notices)])}
      />
    </VizShell>
  );
}
