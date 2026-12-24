"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { COUNTS, RATES, RETRIEVED } from "@/data/lane2/drivers.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const first = RATES[0];
const last = RATES[RATES.length - 1];
const TEENS = [
  { key: "16", label: "Age 16", color: SERIES[0] },
  { key: "17", label: "Age 17", color: SERIES[1] },
  { key: "18", label: "Age 18", color: SERIES[2] },
  { key: "19", label: "Age 19", color: SERIES[3] },
];
const COUNT_KEYS = [
  { key: "age16", label: "Age 16", color: SERIES[0] },
  { key: "age17", label: "Age 17", color: SERIES[1] },
  { key: "age18", label: "Age 18", color: SERIES[2] },
  { key: "age19", label: "Age 19", color: SERIES[3] },
] as const;
const BANDS = ["16", "17", "18", "19", "20-24", "25-29", "30-34", "35-39", "40-44", "45-49", "50-54", "55-59", "60-64", "65-69", "70-74", "75-79", "80-84", "85 AND OVER"];
const bandLabel = (b: string) => (b === "85 AND OVER" ? "85+" : b.replace("-", "–"));
type Sex = "total" | "male" | "female";
const SEXES: { value: Sex; label: string }[] = [{ value: "total", label: "Everyone" }, { value: "male", label: "Male" }, { value: "female", label: "Female" }];
const pct = (v: unknown) => `${Number(v).toFixed(1)}%`;

export default function DriversDashboard() {
  const [sex, setSex] = useState<Sex>("total");
  const [show, setShow] = useState<"profile" | "change">("profile");
  const [since, setSince] = useState<"1963" | "2000">("1963");
  // One row per calendar year, so years without a table leave a visible break.
  const teens = Array.from({ length: last.year - first.year + 1 }, (_, i) => {
    const year = first.year + i;
    const found = RATES.find((r) => r.year === year);
    return { year, ...Object.fromEntries(TEENS.map((t) => [t.key, found ? found[sex][t.key] : null])) };
  });
  const profile = BANDS.map((b) => ({ name: bandLabel(b), then: first[sex][b], now: last[sex][b], change: Math.round((last[sex][b] - first[sex][b]) * 10) / 10 }));
  const counts = COUNTS.filter((r) => r.year >= Number(since));
  const sexNote = SEXES.find((s) => s.value === sex)!.label.toLowerCase();

  return (
    <VizShell
      slug="l2-drivers"
      title="Who holds a driver's license"
      deck={`Licensed drivers in the United States by age, to ${last.year}.`}
      source={`Source: Federal Highway Administration, Highway Statistics, tables DL-20 and DL-220. State-reported license counts; shares use Census population estimates. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Age 16, ${last.year}`, value: pct(last.total["16"]), note: `${pct(first.total["16"])} in ${first.year}` },
          { label: `Age 19, ${last.year}`, value: pct(last.total["19"]), note: `${pct(first.total["19"])} in ${first.year}` },
          { label: `Ages 25–29, ${last.year}`, value: pct(last.total["25-29"]), note: `${pct(first.total["25-29"])} in ${first.year}` },
          { label: `Ages 70–74, ${last.year}`, value: pct(last.total["70-74"]), note: `${pct(first.total["70-74"])} in ${first.year}` },
        ]}
      />
      <Panel
        title="Teenagers with a license"
        subtitle={`Percent of each age, ${sexNote}; no tables used for 2002–2006`}
        controls={<Segmented label="Show" options={SEXES} value={sex} onChange={setSex} />}
        legend={TEENS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={270}>
          <LineChart data={teens} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={32} domain={[0, 90]} />
            <Tooltip {...TOOLTIP} formatter={pct} />
            {TEENS.map((t) => <Line key={t.key} dataKey={t.key} name={t.label} stroke={t.color} strokeWidth={2} dot={{ r: 2 }} connectNulls={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Across all ages"
        subtitle={show === "profile" ? `Percent of each age group, ${sexNote}` : `Change in percentage points, ${first.year} to ${last.year}, ${sexNote}`}
        controls={<Segmented label="View" options={[{ value: "profile", label: "Both years" }, { value: "change", label: "Change" }]} value={show} onChange={setShow} />}
        legend={show === "profile" ? [{ label: String(first.year), color: SERIES[1] }, { label: String(last.year), color: SERIES[0] }] : undefined}
      >
        <Chart height={440}>
          <BarChart data={profile} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={48} interval={0} />
            <Tooltip {...TOOLTIP} formatter={(v) => (show === "profile" ? pct(v) : `${Number(v).toFixed(1)} points`)} />
            {show === "profile" && <Bar dataKey="then" name={String(first.year)} fill={SERIES[1]} isAnimationActive={false} />}
            {show === "profile" && <Bar dataKey="now" name={String(last.year)} fill={SERIES[0]} isAnimationActive={false} />}
            {show === "change" && <Bar dataKey="change" name="Change" fill={SERIES[0]} isAnimationActive={false} />}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Licensed drivers aged 16 to 19"
        subtitle="Thousands, stacked by age"
        controls={<Segmented label="From" options={[{ value: "1963", label: "1963" }, { value: "2000", label: "2000" }]} value={since} onChange={setSince} />}
        legend={COUNT_KEYS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={260}>
          <AreaChart data={counts} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={44} tickFormatter={(v: number) => v.toLocaleString("en-US")} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${Number(v).toLocaleString("en-US")} thousand`} />
            {COUNT_KEYS.map((c) => <Area key={c.key} dataKey={c.key} name={c.label} stackId="teen" stroke="#fff" strokeWidth={1} fill={c.color} fillOpacity={1} isAnimationActive={false} />)}
          </AreaChart>
        </Chart>
      </Panel>
      <Panel title="All licensed drivers" subtitle="Millions, all ages">
        <Chart height={220}>
          <LineChart data={COUNTS.map((r) => ({ year: r.year, all: Math.round(r.all / 100) / 10 }))} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v} million`} />
            <Line dataKey="all" name="Licensed drivers" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Share of each teenage year with a license"
        head={["Year", "16", "17", "18", "19"]}
        rows={[...RATES].reverse().map((r) => [String(r.year), ...TEENS.map((t) => pct(r.total[t.key]))])}
      />
    </VizShell>
  );
}
