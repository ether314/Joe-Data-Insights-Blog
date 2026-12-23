"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ComposedChart, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { HEADLINE, MONTHS, RETRIEVED, YEARS } from "@/data/lane2/customs-duties.data";
import { AXIS, Chart, DataTable, GRID, MUTED, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const bn = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(1)}bn`;
const axisBn = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v)}bn`;
const FISCAL_MONTHS = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const fiscalYear = (month: string) => Number(month.slice(0, 4)) + (Number(month.slice(5)) >= 10 ? 1 : 0);
const fiscalIndex = (month: string) => (Number(month.slice(5)) + 2) % 12;
const COMPARE = [2024, 2025, 2026, 2027];

export default function CustomsDutiesDashboard() {
  const [since, setSince] = useState<"2015" | "2024" | "2026">("2024");
  const [measure, setMeasure] = useState<"gross" | "refunds" | "net">("net");
  const [running, setRunning] = useState<"gross" | "net">("net");

  const months = MONTHS.filter((m) => m.month >= `${since}-01`).map((m) => ({ ...m, out: -m.refunds }));
  const cumulative = FISCAL_MONTHS.map((label, i) => {
    const row: Record<string, string | number> = { label };
    for (const fy of COMPARE) {
      const list = MONTHS.filter((m) => fiscalYear(m.month) === fy);
      if (list.some((m) => fiscalIndex(m.month) === i)) {
        row[fy] = Math.round(list.filter((m) => fiscalIndex(m.month) <= i).reduce((s, m) => s + m[running], 0) * 100) / 100;
      }
    }
    return row;
  });
  const fullYears = YEARS.filter((y) => y.months === 12);
  const shares = fullYears.map((y) => ({ fy: y.fy, share: Math.round((1000 * y.net) / y.receipts) / 10 }));

  return (
    <VizShell
      slug="l2-customs-duties"
      title="Collected, then returned"
      deck={`Federal customs duties by month through ${HEADLINE.latest.month}: what came in, what went back, and what stayed.`}
      source={`Source: U.S. Treasury, Monthly Treasury Statement (Fiscal Data). Retrieved ${RETRIEVED}. Refunds include all customs refunds.`}
    >
      <Stats
        items={[
          { label: "Highest month collected", value: bn(HEADLINE.peakGross.gross), note: HEADLINE.peakGross.month },
          { label: "2024 monthly average", value: bn(HEADLINE.average2024Gross), note: "collected" },
          { label: "Refunded since May 2026", value: bn(HEADLINE.refundWave.refunds), note: `against ${bn(HEADLINE.refundWave.gross)} collected` },
          { label: "Latest month, net", value: bn(HEADLINE.latest.net), note: HEADLINE.latest.month },
        ]}
      />
      <Panel
        title="Money in, money back"
        controls={<Segmented label="Since" options={[{ value: "2015", label: "2015" }, { value: "2024", label: "2024" }, { value: "2026", label: "2026" }]} value={since} onChange={setSince} />}
        legend={[{ label: "Collected", color: SERIES[0] }, { label: "Refunded (shown below zero)", color: SERIES[1] }, { label: "Net", color: "#0f172a" }]}
      >
        <Chart height={340}>
          <ComposedChart data={months} stackOffset="sign" margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} minTickGap={32} />
            <YAxis {...AXIS} width={52} tickFormatter={axisBn} />
            <Tooltip {...TOOLTIP} formatter={(v) => bn(Number(v))} />
            <ReferenceLine y={0} stroke={MUTED} />
            <Bar dataKey="gross" name="Collected" stackId="flow" fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="out" name="Refunded" stackId="flow" fill={SERIES[1]} isAnimationActive={false} />
            <Line dataKey="net" name="Net" stroke="#0f172a" strokeWidth={2} dot={false} isAnimationActive={false} />
          </ComposedChart>
        </Chart>
      </Panel>
      <Panel
        title="Running total through the fiscal year"
        subtitle="Fiscal years start in October. Fiscal 2027 has two months so far."
        controls={<Segmented label="Show" options={[{ value: "net", label: "Net" }, { value: "gross", label: "Collected" }]} value={running} onChange={setRunning} />}
        legend={COMPARE.map((fy, i) => ({ label: `FY${fy}`, color: SERIES[i] }))}
      >
        <Chart>
          <LineChart data={cumulative} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} />
            <YAxis {...AXIS} width={52} tickFormatter={axisBn} />
            <Tooltip {...TOOLTIP} formatter={(v) => bn(Number(v))} />
            {COMPARE.map((fy, i) => (
              <Line key={fy} dataKey={String(fy)} name={`FY${fy}`} stroke={SERIES[i]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
            ))}
          </LineChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="By full fiscal year"
          controls={<Segmented label="Show" options={[{ value: "gross", label: "Collected" }, { value: "refunds", label: "Refunded" }, { value: "net", label: "Net" }]} value={measure} onChange={setMeasure} />}
        >
          <Chart height={260}>
            <BarChart data={fullYears} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="fy" {...AXIS} />
              <YAxis {...AXIS} width={52} tickFormatter={axisBn} />
              <Tooltip {...TOOLTIP} formatter={(v) => bn(Number(v))} />
              <Bar dataKey={measure} name={measure === "gross" ? "Collected" : measure === "net" ? "Net" : "Refunded"} fill={SERIES[0]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel title="Share of all federal receipts" subtitle="Net customs duties, full fiscal years">
          <Chart height={260}>
            <AreaChart data={shares} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="fy" {...AXIS} />
              <YAxis {...AXIS} width={40} unit="%" domain={[0, 4]} ticks={[0, 1, 2, 3, 4]} />
              <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
              <Area dataKey="share" name="Share of receipts" stroke={SERIES[0]} strokeWidth={2} fill={SERIES[0]} fillOpacity={0.15} isAnimationActive={false} />
            </AreaChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        summary="Every month as a table"
        head={["Month", "Collected", "Refunded", "Net"]}
        rows={[...MONTHS].reverse().map((m) => [m.month, bn(m.gross), bn(m.refunds), bn(m.net)])}
      />
    </VizShell>
  );
}
