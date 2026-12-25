"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { MONTHS, RATES, RETRIEVED } from "@/data/lane2/savings-bonds.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = MONTHS[MONTHS.length - 1];
const previous = MONTHS[MONTHS.length - 2];
const rate = RATES[RATES.length - 1];
const short = (key: string) => new Date(`${key}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" });
const millions = (v: unknown) => `$${Number(v).toLocaleString("en-US", { maximumFractionDigits: 0 })}M`;
const percent = (v: unknown) => `${Number(v).toFixed(2)}%`;
const dollars = (v: unknown) => `$${Math.round(Number(v)).toLocaleString("en-US")}`;
const years = [...new Set(MONTHS.map((x) => x.month.slice(0, 4)))];

type Range = "all" | "recent";
type Part = "both" | "fixed";
type Measure = "value" | "count";

export default function IBondDashboard() {
  const [range, setRange] = useState<Range>("recent");
  const [part, setPart] = useState<Part>("both");
  const [measure, setMeasure] = useState<Measure>("value");

  const months = (range === "recent" ? MONTHS.slice(-24) : MONTHS).map((x) => ({ month: x.month, value: x.i / 1e6, average: x.i / x.iCount }));
  const annual = years.map((year) => {
    const list = MONTHS.filter((x) => x.month.startsWith(year));
    return { year, value: list.reduce((s, x) => s + x.i, 0) / 1e6, count: list.reduce((s, x) => s + x.iCount, 0) };
  });
  const rates = RATES.map((r) => ({ start: r.start, composite: r.composite, fixed: r.fixed }));

  return (
    <VizShell
      slug="l2-ibonds"
      title="Who is buying I bonds, and when"
      deck={`I bonds bought through TreasuryDirect, ${years[0]} to ${short(last.month)}.`}
      source={`Source: Treasury Fiscal Data; TreasuryDirect. Paper bonds are not included. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: short(last.month), value: millions(last.i / 1e6), note: "bought in the month" },
          { label: short(previous.month), value: millions(previous.i / 1e6), note: "the month before" },
          { label: "Fixed rate", value: percent(rate.fixed), note: "for bonds bought now" },
          { label: "Combined rate", value: percent(rate.composite), note: "first six months" },
        ]}
      />
      <Panel
        title="Monthly purchases"
        subtitle="Millions of dollars, after returned purchases"
        controls={<Segmented label="Months" options={[{ value: "recent", label: "Last 24" }, { value: "all", label: `Since ${years[0]}` }]} value={range} onChange={setRange} />}
      >
        <Chart height={230}>
          <BarChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} tickFormatter={short} />
            <YAxis {...AXIS} width={44} />
            <Tooltip {...TOOLTIP} formatter={millions} labelFormatter={(k) => short(String(k))} />
            <Bar dataKey="value" name="I bonds" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Rate for new buyers"
        subtitle={`Percent, by the six-month window a bond was bought in, since ${short(RATES[0].start)}`}
        legend={part === "both" ? [{ label: "Combined, first six months", color: SERIES[1] }, { label: "Fixed part", color: SERIES[2] }] : [{ label: "Fixed part", color: SERIES[2] }]}
        controls={<Segmented label="Show" options={[{ value: "both", label: "Both" }, { value: "fixed", label: "Fixed only" }]} value={part} onChange={setPart} />}
      >
        <Chart height={220}>
          <LineChart data={rates} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="start" {...AXIS} tickFormatter={(k: string) => k.slice(0, 4)} />
            <YAxis {...AXIS} width={34} />
            <Tooltip {...TOOLTIP} formatter={percent} labelFormatter={(k) => `Bought from ${short(String(k))}`} />
            {part === "both" && <Line type="stepAfter" dataKey="composite" name="Combined" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />}
            <Line type="stepAfter" dataKey="fixed" name="Fixed" stroke={SERIES[2]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="By year"
        subtitle={`${measure === "value" ? "Millions of dollars" : "Number of purchases"}; ${last.month.slice(0, 4)} runs to ${short(last.month)}`}
        controls={<Segmented label="Measure" options={[{ value: "value", label: "Dollars" }, { value: "count", label: "Purchases" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={210}>
          <BarChart data={annual} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={52} tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : String(v))} />
            <Tooltip {...TOOLTIP} formatter={measure === "value" ? millions : (v) => Number(v).toLocaleString("en-US")} />
            <Bar dataKey={measure} name={measure === "value" ? "Bought" : "Purchases"} fill={SERIES[5]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Average purchase" subtitle="Dollars per purchase, same months as the first chart">
        <Chart height={190}>
          <LineChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} tickFormatter={short} />
            <YAxis {...AXIS} width={52} />
            <Tooltip {...TOOLTIP} formatter={dollars} labelFormatter={(k) => short(String(k))} />
            <Line dataKey="average" name="Average" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Latest 24 months"
        head={["Month", "I bonds", "Purchases", "EE bonds"]}
        rows={MONTHS.slice(-24).reverse().map((x) => [short(x.month), millions(x.i / 1e6), x.iCount.toLocaleString("en-US"), millions(x.ee / 1e6)])}
      />
    </VizShell>
  );
}
