"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, MONTHS, RETRIEVED } from "@/data/lane2/gambling.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = ANNUAL[ANNUAL.length - 1];
const lastMonth = MONTHS[MONTHS.length - 1];
const peak = ANNUAL.reduce((a, b) => (b.total / b.pce > a.total / a.pce ? b : a));
const TYPES = [
  { key: "casino", label: "Casinos", color: SERIES[0] },
  { key: "lottery", label: "Lotteries", color: SERIES[1] },
  { key: "racing", label: "Race betting", color: SERIES[2] },
] as const;
const percent = (v: unknown) => `${Number(v).toFixed(2)}%`;
const billions = (v: unknown) => `$${Number(v).toLocaleString("en-US", { maximumFractionDigits: 1 })}B`;
const dollars = (v: unknown) => `$${Math.round(Number(v)).toLocaleString("en-US")}`;
const month = (period: string) => new Date(`${period.slice(0, 4)}-${period.slice(5)}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" });

type Split = "total" | "type";
type Dollars = "current" | "real";
type Since = "1959" | "1990";

export default function GamblingDashboard() {
  const [split, setSplit] = useState<Split>("type");
  const [basis, setBasis] = useState<Dollars>("real");
  const [since, setSince] = useState<Since>("1990");

  const rows = ANNUAL.filter((r) => r.period >= since).map((r) => {
    const factor = basis === "real" ? last.pcePrice / r.pcePrice : 1;
    return {
      year: r.period,
      share: (100 * r.total) / r.pce,
      casinoShare: (100 * r.casino) / r.pce,
      lotteryShare: (100 * r.lottery) / r.pce,
      racingShare: (100 * r.racing) / r.pce,
      casino: (r.casino * factor) / 1000,
      lottery: (r.lottery * factor) / 1000,
      racing: (r.racing * factor) / 1000,
      perPerson: ((r.total * 1000) / r.population) * factor,
    };
  });
  const months = MONTHS.map((r) => ({ period: r.period, casino: r.casino / 1000, lottery: r.lottery / 1000, racing: r.racing / 1000 }));
  const dollarNote = basis === "real" ? `${last.period} dollars` : "dollars of each year";

  return (
    <VizShell
      slug="l2-gambling"
      title="Gambling in U.S. consumer spending"
      deck={`Consumer spending on gambling, net of winnings, 1959 to ${month(lastMonth.period)}.`}
      source={`Source: Bureau of Economic Analysis, national accounts. Legal gambling only; includes visitors' spending. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: last.period, value: billions(last.total / 1000), note: "spent on gambling" },
          { label: `${last.period} share`, value: percent((100 * last.total) / last.pce), note: "of consumer spending" },
          { label: `${peak.period} share`, value: percent((100 * peak.total) / peak.pce), note: "the highest year" },
          { label: "Per person", value: dollars((last.total * 1000) / last.population), note: `average in ${last.period}` },
        ]}
      />
      <Panel
        title="Share of consumer spending"
        subtitle={`Percent of all consumer spending, ${since} to ${last.period}`}
        legend={split === "type" ? TYPES.map((t) => ({ label: t.label, color: t.color })) : undefined}
        controls={
          <>
            <Segmented label="Show" options={[{ value: "type", label: "By type" }, { value: "total", label: "Total" }]} value={split} onChange={setSplit} />
            <Segmented label="From" options={[{ value: "1990", label: "1990" }, { value: "1959", label: "1959" }]} value={since} onChange={setSince} />
          </>
        }
      >
        <Chart height={230}>
          <AreaChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} formatter={percent} />
            {split === "total" ? (
              <Area dataKey="share" name="All gambling" stroke={SERIES[0]} strokeWidth={2} fill={SERIES[0]} fillOpacity={0.25} isAnimationActive={false} />
            ) : (
              TYPES.map((t) => <Area key={t.key} stackId="s" dataKey={`${t.key}Share`} name={t.label} stroke={t.color} fill={t.color} fillOpacity={0.75} isAnimationActive={false} />)
            )}
          </AreaChart>
        </Chart>
      </Panel>
      <Panel
        title="Spending by type"
        subtitle={`Billions, in ${dollarNote}`}
        legend={TYPES.map((t) => ({ label: t.label, color: t.color }))}
        controls={<Segmented label="Dollars" options={[{ value: "real", label: "Inflation adjusted" }, { value: "current", label: "As reported" }]} value={basis} onChange={setBasis} />}
      >
        <Chart height={230}>
          <BarChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} formatter={billions} />
            {TYPES.map((t) => <Bar key={t.key} stackId="s" dataKey={t.key} name={t.label} fill={t.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Per person" subtitle={`Total divided by the whole population, in ${dollarNote}`}>
        <Chart height={200}>
          <LineChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} />
            <Tooltip {...TOOLTIP} formatter={dollars} />
            <Line dataKey="perPerson" name="Per person" stroke={SERIES[5]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Month by month" subtitle="Billions at seasonally adjusted annual rates; early estimates" legend={TYPES.map((t) => ({ label: t.label, color: t.color }))}>
        <Chart height={200}>
          <LineChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="period" {...AXIS} tickFormatter={month} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} formatter={billions} labelFormatter={(k) => month(String(k))} />
            {TYPES.map((t) => <Line key={t.key} dataKey={t.key} name={t.label} stroke={t.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every year since 1959"
        head={["Year", "Total", "Share", "Casinos", "Lotteries", "Race betting"]}
        rows={[...ANNUAL].reverse().map((r) => [r.period, billions(r.total / 1000), percent((100 * r.total) / r.pce), billions(r.casino / 1000), billions(r.lottery / 1000), billions(r.racing / 1000)])}
      />
    </VizShell>
  );
}
