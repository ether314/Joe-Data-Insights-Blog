"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RATES, RETRIEVED, TO_DATE, YEARS } from "@/data/lane2/interest.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = YEARS[YEARS.length - 1];
const marketable = RATES.filter((r) => r.marketable !== undefined);
const rateNow = marketable[marketable.length - 1];
const money = (v: unknown) => `$${Number(v).toLocaleString("en-US")}B`;
const trillions = (v: number) => `$${(v / 1000).toFixed(2)}T`;
const percent = (v: unknown) => `${v}%`;
const RATE_LINES = [
  { key: "marketable", label: "Marketable, excl. TIPS and FRNs", color: SERIES[0] },
  { key: "bills", label: "Bills", color: SERIES[1] },
  { key: "notes", label: "Notes", color: SERIES[2] },
  { key: "bonds", label: "Bonds", color: SERIES[3] },
];

export default function InterestDashboard() {
  const [view, setView] = useState<"public" | "both">("public");
  const [from, setFrom] = useState<"2001" | "2016" | "2021">("2001");
  const [show, setShow] = useState<"all" | "total">("total");
  const [measure, setMeasure] = useState<"debtPublic" | "receipts">("debtPublic");
  const rates = RATES.filter((r) => r.date >= `${from}-01-01`).map((r) => ({ ...r, t: Date.parse(r.date) }));
  const lines = show === "total" ? RATE_LINES.slice(0, 1) : RATE_LINES;
  const shares = YEARS.filter((r) => r.receipts !== null).map((r) => ({ year: r.year, share: Math.round((1000 * r.publicInterest) / r.receipts!) / 10 }));
  const sizes = YEARS.filter((r) => r[measure] !== null);

  return (
    <VizShell
      slug="l2-interest"
      title="What the federal debt costs in interest"
      deck={`Fiscal years ${YEARS[0].year} to ${last.year}. A fiscal year ends September 30.`}
      source={`Source: U.S. Treasury, Fiscal Data. Interest on public issues is largely accrued; interest to government accounts is mostly recorded on a cash basis. Neither is the budget's net interest. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Interest, fiscal ${last.year}`, value: trillions(last.publicInterest), note: "on public issues" },
          { label: "Debt held by the public", value: trillions(last.debtPublic), note: `end of fiscal ${last.year}` },
          { label: "Average rate", value: `${rateNow.marketable!.toFixed(2)}%`, note: `marketable, excl. TIPS and FRNs, ${rateNow.date.slice(0, 7)}` },
          { label: "Per $100 of receipts", value: `$${shares[shares.length - 1].share}`, note: `fiscal ${last.year}` },
        ]}
      />
      <Panel
        title="Interest expense by fiscal year"
        subtitle="Billions of dollars"
        controls={<Segmented label="Include" options={[{ value: "public", label: "Public issues" }, { value: "both", label: "Plus government accounts" }]} value={view} onChange={setView} />}
        legend={[{ label: "Public issues", color: SERIES[0] }, ...(view === "both" ? [{ label: "Government accounts", color: SERIES[3] }] : [])]}
      >
        <Chart height={260}>
          <BarChart data={YEARS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} />
            <Tooltip {...TOOLTIP} formatter={money} />
            <Bar dataKey="publicInterest" name="Public issues" stackId="i" fill={SERIES[0]} stroke="#fff" isAnimationActive={false} />
            {view === "both" && <Bar dataKey="accountInterest" name="Government accounts" stackId="i" fill={SERIES[3]} stroke="#fff" isAnimationActive={false} />}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Average interest rate"
        subtitle="Percent, by month"
        controls={
          <>
            <Segmented label="From" options={[{ value: "2001", label: "2001" }, { value: "2016", label: "2016" }, { value: "2021", label: "2021" }]} value={from} onChange={setFrom} />
            <Segmented label="Show" options={[{ value: "total", label: "Excl. TIPS, FRNs" }, { value: "all", label: "By type" }]} value={show} onChange={setShow} />
          </>
        }
        legend={lines.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={250}>
          <LineChart data={rates} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis
              dataKey="t"
              type="number"
              domain={["dataMin", "dataMax"]}
              {...AXIS}
              ticks={(from === "2001" ? [2005, 2010, 2015, 2020, 2025] : from === "2016" ? [2016, 2019, 2022, 2025] : [2021, 2023, 2025]).map((y) => Date.UTC(y, 0, 1))}
              tickFormatter={(t) => String(new Date(t).getUTCFullYear())}
            />
            <YAxis {...AXIS} width={32} />
            <Tooltip {...TOOLTIP} formatter={percent} labelFormatter={(t) => new Date(Number(t)).toISOString().slice(0, 7)} />
            {lines.map((s) => <Line key={s.key} dataKey={s.key} name={s.label} stroke={s.color} strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Interest per $100 of federal receipts" subtitle="Public issues only; a rough gauge, since interest is accrued and receipts are cash">
        <Chart height={220}>
          <BarChart data={shares} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={32} />
            <Tooltip {...TOOLTIP} formatter={(v) => `$${v}`} />
            <Bar dataKey="share" name="Per $100" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="The amounts behind it"
        subtitle={`Dollars; ${measure === "debtPublic" ? "debt at the end of each fiscal year" : "receipts during each fiscal year"}`}
        controls={<Segmented label="Show" options={[{ value: "debtPublic", label: "Debt held by the public" }, { value: "receipts", label: "Receipts" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={220}>
          <BarChart data={sizes} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={48} tickFormatter={(v) => `${Math.round(v / 1000)}T`} />
            <Tooltip {...TOOLTIP} formatter={money} />
            <Bar dataKey={measure} name={measure === "debtPublic" ? "Debt held by the public" : "Receipts"} fill={SERIES[4]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary={`Interest expense by fiscal year, billions of dollars (fiscal ${TO_DATE.year} not included)`}
        head={["Fiscal year", "Public issues", "Government accounts", "Debt held by public", "Avg. marketable rate at Sep 30 (excl. TIPS, FRNs)"]}
        rows={[...YEARS].reverse().map((r) => [String(r.year), String(r.publicInterest), String(r.accountInterest), String(r.debtPublic), `${r.rate}%`])}
      />
    </VizShell>
  );
}
