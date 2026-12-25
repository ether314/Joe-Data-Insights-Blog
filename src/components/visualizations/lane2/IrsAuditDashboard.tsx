"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { FY2025, RETRIEVED, YEARS } from "@/data/lane2/irs-audits.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

type Key = keyof (typeof YEARS)[number]["classes"];
const rate = (r: (typeof YEARS)[number], k: Key) => (100 * r.classes[k].examined) / r.classes[k].filed;
const percent = (v: unknown) => `${Number(v).toFixed(2)}%`;
const count = (v: unknown) => Number(v).toLocaleString("en-US");
const GROUPS: { key: Key; label: string }[] = [
  { key: "none", label: "No income" },
  { key: "u25", label: "$1–25k" },
  { key: "u50", label: "$25–50k" },
  { key: "u75", label: "$50–75k" },
  { key: "u100", label: "$75–100k" },
  { key: "u200", label: "$100–200k" },
  { key: "u500", label: "$200–500k" },
  { key: "u1m", label: "$500k–1M" },
  { key: "u5m", label: "$1–5M" },
  { key: "u10m", label: "$5–10M" },
  { key: "top", label: "$10M+" },
];
const SETTLED = YEARS.filter((r) => r.year <= 2021);
const year = (y: number) => YEARS.find((r) => r.year === y)!;

type Focus = "lower" | "upper";
type Compare = "2010" | "2015";

export default function IrsAuditDashboard() {
  const [focus, setFocus] = useState<Focus>("lower");
  const [compare, setCompare] = useState<Compare>("2010");
  const [picked, setPicked] = useState<"2019" | "2021">("2019");

  const lines: { key: Key; label: string }[] =
    focus === "lower"
      ? [{ key: "all", label: "All individual" }, { key: "eitc", label: "EITC claims" }, { key: "u200", label: "$100–200k" }]
      : [{ key: "u1m", label: "$500k–1M" }, { key: "u5m", label: "$1–5M" }, { key: "top", label: "$10M+" }];
  const trend = SETTLED.map((r) => ({ year: String(r.year), ...Object.fromEntries(lines.map((l) => [l.key, rate(r, l.key)])) }));
  const groups = GROUPS.map((g) => ({ group: g.label, before: rate(year(Number(compare)), g.key), after: rate(year(Number(picked)), g.key) }));
  const counts = SETTLED.map((r) => ({ year: String(r.year), examined: r.classes.all.examined }));
  const activity = [
    { item: "Mail exams", value: FY2025.mail },
    { item: "Field exams", value: FY2025.field },
    { item: "Underreporter", value: FY2025.underreporter },
    { item: "Math notices", value: FY2025.mathNotices },
  ];

  return (
    <VizShell
      slug="l2-audits"
      title="How often the IRS audits returns"
      deck="Share of individual income tax returns examined, by tax year 2010 to 2021."
      source={`Source: IRS Data Book. Includes examinations still in process. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Tax year 2010", value: percent(rate(year(2010), "all")), note: "of individual returns" },
          { label: "Tax year 2019", value: percent(rate(year(2019), "all")), note: "of individual returns" },
          { label: "$10M or more", value: percent(rate(year(2019), "top")), note: "tax year 2019" },
          { label: "EITC claims", value: percent(rate(year(2019), "eitc")), note: "tax year 2019" },
        ]}
      />
      <Panel
        title="The rate over time"
        subtitle="Percent of returns examined, by tax year"
        legend={lines.map((l, i) => ({ label: l.label, color: SERIES[i] }))}
        controls={<Segmented label="Returns" options={[{ value: "lower", label: "Most filers" }, { value: "upper", label: "High incomes" }]} value={focus} onChange={setFocus} />}
      >
        <Chart height={220}>
          <LineChart data={trend} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={34} />
            <Tooltip {...TOOLTIP} formatter={percent} />
            {lines.map((l, i) => <Line key={l.key} dataKey={l.key} name={l.label} stroke={SERIES[i]} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="By income"
        subtitle="Percent examined, by total positive income"
        legend={[{ label: `Tax year ${compare}`, color: SERIES[0] }, { label: `Tax year ${picked}`, color: SERIES[1] }]}
        controls={
          <>
            <Segmented label="From" options={[{ value: "2010", label: "2010" }, { value: "2015", label: "2015" }]} value={compare} onChange={setCompare} />
            <Segmented label="To" options={[{ value: "2019", label: "2019" }, { value: "2021", label: "2021" }]} value={picked} onChange={setPicked} />
          </>
        }
      >
        <Chart height={330}>
          <BarChart data={groups} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="group" {...AXIS} width={72} interval={0} />
            <Tooltip {...TOOLTIP} formatter={percent} />
            <Bar dataKey="before" name={compare} fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="after" name={picked} fill={SERIES[1]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Returns examined" subtitle="Individual returns, examined or in process">
        <Chart height={190}>
          <BarChart data={counts} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={48} tickFormatter={(v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : `${Math.round(v / 1000)}k`)} />
            <Tooltip {...TOOLTIP} formatter={count} />
            <Bar dataKey="examined" name="Returns" fill={SERIES[5]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Exams and other checks" subtitle="Individual returns: cases closed or notices sent, fiscal year 2025">
        <Chart height={180}>
          <BarChart data={activity} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} />
            <YAxis type="category" dataKey="item" {...AXIS} width={92} interval={0} />
            <Tooltip {...TOOLTIP} formatter={count} />
            <Bar dataKey="value" name="Count" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every tax year, including open ones"
        head={["Tax year", "All", "$1–25k", "$10M+", "EITC claims"]}
        rows={[...YEARS].reverse().map((r) => [r.year >= 2022 ? `${r.year} (open)` : String(r.year), percent(rate(r, "all")), percent(rate(r, "u25")), percent(rate(r, "top")), percent(rate(r, "eitc"))])}
      />
    </VizShell>
  );
}
