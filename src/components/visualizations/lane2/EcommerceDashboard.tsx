"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ADJUSTED, BY_KIND, RETRIEVED, UNADJUSTED, type Group } from "@/data/lane2/ecommerce.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const share = (r: { total: number; online: number }) => (100 * r.online) / r.total;
const label = (r: { year: number; quarter: number }) => `${r.year} Q${r.quarter}`;
const billions = (v: number) => `$${Math.round(v).toLocaleString("en-US")} billion`;
const GROUPS: { key: Group; label: string; color: string }[] = [
  { key: "nonstore", label: "Nonstore retailers", color: SERIES[0] },
  { key: "general", label: "Clothing and general merchandise", color: SERIES[1] },
  { key: "home", label: "Furniture, building materials, electronics", color: SERIES[2] },
  { key: "other", label: "Food, health, gas, sporting and other", color: SERIES[3] },
  { key: "motor", label: "Motor vehicles and parts", color: SERIES[4] },
];
const LEGEND = GROUPS.map(({ label: l, color }) => ({ label: l, color }));
const sum = <T,>(rows: T[], f: (r: T) => number) => rows.reduce((a, r) => a + f(r), 0);
/** Years with all four quarters. */
const ANNUAL = [...new Set(UNADJUSTED.map((r) => r.year))].flatMap((year) => {
  const rows = UNADJUSTED.filter((r) => r.year === year);
  return rows.length === 4 ? [{ year, total: sum(rows, (r) => r.total) / 1000, online: sum(rows, (r) => r.online) / 1000 }] : [];
});
const KIND_ANNUAL = [...new Set(BY_KIND.map((r) => r.year))].flatMap((year) => {
  const rows = BY_KIND.filter((r) => r.year === year);
  if (rows.length !== 4) return [];
  return [{ year, groups: Object.fromEntries(GROUPS.map((g) => [g.key, { total: sum(rows, (r) => r.groups[g.key].total), online: sum(rows, (r) => r.groups[g.key].online) }])) as Record<Group, { total: number; online: number }> }];
});

export default function EcommerceDashboard() {
  const [basis, setBasis] = useState<"adjusted" | "unadjusted">("adjusted");
  const [since, setSince] = useState<"1999" | "2018">("1999");
  const [dollars, setDollars] = useState<"online" | "both">("both");
  const [mix, setMix] = useState<"dollars" | "percent">("percent");
  const quarterly = (basis === "adjusted" ? ADJUSTED : UNADJUSTED).filter((r) => r.year >= Number(since)).map((r) => ({ name: label(r), share: Math.round(share(r) * 100) / 100 }));
  const annual = ANNUAL.map((r) => ({ year: r.year, online: Math.round(r.online), other: Math.round(r.total - r.online) }));
  const within = KIND_ANNUAL.map((r) => ({ year: r.year, ...Object.fromEntries(GROUPS.map((g) => [g.key, Math.round(share(r.groups[g.key]) * 10) / 10])) }));
  const made = KIND_ANNUAL.map((r) => {
    const all = sum(GROUPS, (g) => r.groups[g.key].online);
    return { year: r.year, ...Object.fromEntries(GROUPS.map((g) => [g.key, mix === "percent" ? (100 * r.groups[g.key].online) / all : Math.round(r.groups[g.key].online / 1000)])) };
  });
  const latest = ADJUSTED[ADJUSTED.length - 1];
  const spike = ADJUSTED.find((r) => r.year === 2020 && r.quarter === 2)!;
  const lastYear = ANNUAL[ANNUAL.length - 1];

  return (
    <VizShell
      slug="l2-ecommerce"
      title="Online share of U.S. retail"
      deck={`E-commerce as a part of retail trade sales, ${ADJUSTED[0].year}–${latest.year}.`}
      source={`Source: U.S. Census Bureau, Quarterly Retail E-Commerce Sales. Retail trade only, businesses with paid employees; dollars of each period. The latest quarter is preliminary. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Share, ${label(latest)}`, value: `${share(latest).toFixed(1)}%`, note: "seasonally adjusted, preliminary" },
          { label: `Share, ${label(spike)}`, value: `${share(spike).toFixed(1)}%`, note: "the 2020 spike" },
          { label: `Online sales, ${lastYear.year}`, value: `$${(lastYear.online / 1000).toFixed(2)}T`, note: `${share(lastYear).toFixed(1)}% of retail` },
          { label: `Share, ${label(ADJUSTED[0])}`, value: `${share(ADJUSTED[0]).toFixed(1)}%`, note: "first quarter in series" },
        ]}
      />
      <Panel
        title="Share by quarter"
        subtitle={`Percent of retail sales, ${basis === "adjusted" ? "seasonally adjusted" : "not seasonally adjusted"}`}
        controls={
          <>
            <Segmented label="Series" options={[{ value: "adjusted", label: "Adjusted" }, { value: "unadjusted", label: "Unadjusted" }]} value={basis} onChange={setBasis} />
            <Segmented label="From" options={[{ value: "1999", label: "1999" }, { value: "2018", label: "2018" }]} value={since} onChange={setSince} />
          </>
        }
      >
        <Chart height={280}>
          <LineChart data={quarterly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="name" {...AXIS} minTickGap={36} tickFormatter={(n: string) => n.slice(0, 4)} />
            <YAxis {...AXIS} width={32} domain={[0, 20]} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${Number(v).toFixed(1)}%`} />
            <Line dataKey="share" name="Online share" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Dollars by year"
        subtitle="Billions of dollars, full years"
        controls={<Segmented label="Show" options={[{ value: "both", label: "All retail" }, { value: "online", label: "Online only" }]} value={dollars} onChange={setDollars} />}
        legend={dollars === "both" ? [{ label: "Online", color: SERIES[0] }, { label: "Not online", color: SERIES[1] }] : [{ label: "Online", color: SERIES[0] }]}
      >
        <Chart height={260}>
          <BarChart data={annual} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={12} />
            <YAxis {...AXIS} width={44} tickFormatter={(v: number) => v.toLocaleString("en-US")} />
            <Tooltip {...TOOLTIP} formatter={(v) => billions(Number(v))} />
            <Bar dataKey="online" name="Online" stackId="d" fill={SERIES[0]} isAnimationActive={false} />
            {dollars === "both" && <Bar dataKey="other" name="Not online" stackId="d" fill={SERIES[1]} isAnimationActive={false} />}
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Online share within each group" subtitle="Percent of the group's own sales, full years" legend={LEGEND}>
        <Chart height={260}>
          <LineChart data={within} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={32} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            {GROUPS.map((g) => <Line key={g.key} dataKey={g.key} name={g.label} stroke={g.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Who makes the online sales"
        subtitle={mix === "percent" ? "Percent of all online retail sales" : "Billions of dollars"}
        controls={<Segmented label="Show" options={[{ value: "percent", label: "Percent" }, { value: "dollars", label: "Dollars" }]} value={mix} onChange={setMix} />}
        legend={LEGEND}
      >
        <Chart height={260}>
          <AreaChart data={made} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis key={mix} {...AXIS} width={40} domain={mix === "percent" ? [0, 100] : [0, "auto"]} allowDataOverflow={mix === "percent"} />
            <Tooltip {...TOOLTIP} formatter={(v) => (mix === "percent" ? `${Number(v).toFixed(1)}%` : billions(Number(v)))} />
            {GROUPS.map((g) => <Area key={g.key} dataKey={g.key} name={g.label} stackId="mix" stroke="#fff" strokeWidth={1} fill={g.color} fillOpacity={1} isAnimationActive={false} />)}
          </AreaChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Online and total retail sales by year, billions of dollars"
        head={["Year", "Online", "All retail", "Share"]}
        rows={[...ANNUAL].reverse().map((r) => [String(r.year), Math.round(r.online).toLocaleString("en-US"), Math.round(r.total).toLocaleString("en-US"), `${share(r).toFixed(1)}%`])}
      />
    </VizShell>
  );
}
