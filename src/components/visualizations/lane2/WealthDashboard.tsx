"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { GROUPS, LABELS, QUARTERS, RETRIEVED } from "@/data/lane2/wealth.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = QUARTERS[QUARTERS.length - 1];
const one = (v: unknown) => `${Number(v).toFixed(1)}%`;
const usd = (v: number) => (v === 0 ? "$0" : v >= 1e6 ? `$${(v / 1e6).toFixed(1)}M` : `$${Math.round(v / 1000)}K`);
const COLORS = [SERIES[0], SERIES[1], SERIES[2], SERIES[3]];
const MIX = [
  { key: "homes", label: "Homes", color: SERIES[0] },
  { key: "stocks", label: "Stocks and funds", color: SERIES[1] },
  { key: "pensions", label: "Pensions", color: SERIES[2] },
  { key: "deposits", label: "Deposits", color: SERIES[3] },
  { key: "business", label: "Unincorporated businesses", color: SERIES[4] },
  { key: "other", label: "Other", color: SERIES[5] },
] as const;

type Asset = "wealth" | "stocks" | "homes";
type Span = "all" | "2015";
type Measure = "average" | "gain";

export default function WealthDashboard() {
  const [asset, setAsset] = useState<Asset>("wealth");
  const [span, setSpan] = useState<Span>("all");
  const [measure, setMeasure] = useState<Measure>("average");

  const rows = QUARTERS.filter((r) => span === "all" || r.q >= "2015").map((r) => ({
    q: r.q,
    g0: r[asset][0],
    g1: r[asset][1],
    g2: r[asset][2],
    g3: r[asset][3],
    stocks: r.stocksOfAssets,
    homes: r.homesOfAssets,
  }));
  const mix = GROUPS.map((g) => ({ name: g.label, ...g.mix }));
  const perGroup = GROUPS.map((g) => ({ name: g.label, value: measure === "average" ? g.average : g.gain }));
  const legend = LABELS.map((label, i) => ({ label, color: COLORS[i] }));
  const year = (q: unknown) => String(q).slice(0, 4);

  return (
    <VizShell
      slug="l2-wealth"
      title="Who holds U.S. household wealth"
      deck={`Households ranked by net worth, ${QUARTERS[0].q} to ${last.q}.`}
      source={`Source: Federal Reserve Board, Distributional Financial Accounts. Quarters after 2025 Q3 are model estimates. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Top 10% share", value: one(last.wealth[0] + last.wealth[1]), note: `of net worth, ${last.q}` },
          { label: "Bottom 50% share", value: one(last.wealth[3]), note: "of net worth" },
          { label: "Household net worth", value: `$${last.netWorth.toFixed(0)}T`, note: "all households" },
          { label: "Top 10% of stocks", value: one(last.stocks[0] + last.stocks[1]), note: "excluding 401(k)-type plans" },
        ]}
      />
      <Panel
        title="Shares by wealth group"
        subtitle={asset === "wealth" ? "Percent of all household net worth" : asset === "stocks" ? "Percent of stocks and mutual funds, excluding 401(k)-type plans (IRAs included)" : "Percent of owner-occupied real estate"}
        legend={legend}
        controls={
          <>
            <Segmented label="Show" options={[{ value: "wealth", label: "Net worth" }, { value: "stocks", label: "Stocks" }, { value: "homes", label: "Homes" }]} value={asset} onChange={setAsset} />
            <Segmented label="From" options={[{ value: "all", label: "1989" }, { value: "2015", label: "2015" }]} value={span} onChange={setSpan} />
          </>
        }
      >
        <Chart height={260}>
          <AreaChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="q" {...AXIS} tickFormatter={year} minTickGap={28} />
            <YAxis {...AXIS} width={36} domain={[0, 100]} allowDataOverflow />
            <Tooltip {...TOOLTIP} formatter={one} />
            {LABELS.map((label, i) => (
              <Area key={label} dataKey={`g${i}`} name={label} stackId="s" stroke="#ffffff" strokeWidth={1} fill={COLORS[i]} fillOpacity={1} isAnimationActive={false} />
            ))}
          </AreaChart>
        </Chart>
      </Panel>
      <Panel
        title="What each group owns"
        subtitle={`Percent of the group's assets, ${last.q}`}
        legend={MIX.map((m) => ({ label: m.label, color: m.color }))}
      >
        <Chart height={220}>
          <BarChart data={mix} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} domain={[0, 100]} allowDataOverflow />
            <YAxis type="category" dataKey="name" {...AXIS} width={80} interval={0} />
            <Tooltip {...TOOLTIP} formatter={one} />
            {MIX.map((m) => (
              <Bar key={m.key} dataKey={m.key} name={m.label} stackId="m" fill={m.color} stroke="#ffffff" strokeWidth={1} isAnimationActive={false} />
            ))}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Stocks against homes"
        subtitle="Percent of all household assets"
        legend={[{ label: "Stocks and funds", color: SERIES[1] }, { label: "Owner-occupied real estate", color: SERIES[0] }]}
      >
        <Chart height={220}>
          <LineChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="q" {...AXIS} tickFormatter={year} minTickGap={28} />
            <YAxis {...AXIS} width={36} domain={[0, 40]} />
            <Tooltip {...TOOLTIP} formatter={one} />
            <Line dataKey="stocks" name="Stocks and funds" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="homes" name="Owner-occupied real estate" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title={measure === "average" ? "Average net worth per household" : "Gain in net worth over a year"}
        subtitle={measure === "average" ? `${last.q}. An average, not a typical household` : `2025 Q3 to ${last.q}, trillions of dollars. Model estimates`}
        controls={<Segmented label="Show" options={[{ value: "average", label: "Average" }, { value: "gain", label: "Year's gain" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={200}>
          <BarChart data={perGroup} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={(v) => (measure === "average" ? usd(Number(v)) : `$${v}T`)} />
            <YAxis type="category" dataKey="name" {...AXIS} width={80} interval={0} />
            <Tooltip {...TOOLTIP} formatter={(v: unknown) => (measure === "average" ? usd(Number(v)) : `$${Number(v).toFixed(2)}T`)} />
            <Bar dataKey="value" name={measure === "average" ? "Average net worth" : "Gain"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Share of net worth, third quarter of each year"
        head={["Year", ...LABELS]}
        rows={QUARTERS.filter((r) => r.q.endsWith("Q3")).reverse().map((r) => [r.q.slice(0, 4), ...r.wealth.map(one)])}
      />
    </VizShell>
  );
}
