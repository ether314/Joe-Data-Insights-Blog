"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { MONTHS, RETRIEVED, YEARS } from "@/data/lane2/corporate-tax.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const now = YEARS[YEARS.length - 1];
const last = YEARS[YEARS.length - 2];
const Y = now.fy;
const first = YEARS[0];
const MONTH_NAMES = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const bn = (v: unknown) => `$${Number(v).toFixed(1)}B`;
const one = (v: unknown) => Number(v).toFixed(1);
const pctText = (v: unknown) => `${Number(v).toFixed(2)}%`;
const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(1)}%`;

type Basis = "dollars" | "gdp" | "receipts";
type Flow = "net" | "gross" | "refunds";

export default function CorporateTaxDashboard() {
  const [basis, setBasis] = useState<Basis>("dollars");
  const [flow, setFlow] = useState<Flow>("net");

  const annual = YEARS.map((y) => ({
    fy: y.fy,
    value: basis === "dollars" ? y.net : (100 * y.net) / (basis === "gdp" ? y.gdp : y.receipts),
  }));
  const fiscalYears = [Y - 1, Y, Y + 1];
  const monthly = MONTH_NAMES.map((name, i) => {
    const row: Record<string, string | number> = { name };
    for (const fy of fiscalYears) {
      const m = MONTHS.find((x) => x.fy === fy && x.n === i + 1);
      if (m) row[`fy${fy}`] = m[flow];
    }
    return row;
  });
  const indexed = YEARS.map((y) => ({
    fy: y.fy,
    cash: (100 * y.net) / first.net,
    accrued: (100 * y.accrued) / first.accrued,
    profits: (100 * y.profits) / first.profits,
  }));

  return (
    <VizShell
      slug="l2-corporate-tax"
      title="Corporate income tax receipts"
      deck={`Federal fiscal years ${first.fy} to ${Y}, October to September.`}
      source={`Source: Monthly Treasury Statement; Bureau of Economic Analysis. Treasury figures are cash; BEA figures are estimates. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Net receipts, FY${Y}`, value: bn(now.net), note: `FY${Y - 1}: ${bn(last.net)}` },
          { label: "Change", value: signed(100 * (now.net / last.net - 1)), note: "after refunds" },
          { label: `Refunds, FY${Y}`, value: bn(now.refunds), note: `FY${Y - 1}: ${bn(last.refunds)}` },
          { label: "Profits before tax", value: signed(100 * (now.profits / last.profits - 1)), note: "BEA estimate" },
        ]}
      />
      <Panel
        title="Net receipts by fiscal year"
        subtitle={basis === "dollars" ? "Billions of dollars, not adjusted for inflation" : basis === "gdp" ? "Percent of gross domestic product" : "Percent of all federal receipts"}
        controls={<Segmented label="Show" options={[{ value: "dollars", label: "Dollars" }, { value: "gdp", label: "% of GDP" }, { value: "receipts", label: "% of receipts" }]} value={basis} onChange={setBasis} />}
      >
        <Chart height={240}>
          <BarChart data={annual} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="fy" {...AXIS} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} formatter={basis === "dollars" ? bn : pctText} />
            <Bar dataKey="value" name="Net receipts" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Payments and refunds"
        subtitle="Billions of dollars by fiscal year. Net receipts are payments less refunds"
        legend={[{ label: "Payments", color: SERIES[0] }, { label: "Refunds", color: SERIES[1] }]}
      >
        <Chart height={230}>
          <BarChart data={YEARS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="fy" {...AXIS} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} formatter={bn} />
            <Bar dataKey="gross" name="Payments" fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="refunds" name="Refunds" fill={SERIES[1]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Month by month"
        subtitle="Billions of dollars, as first reported"
        controls={<Segmented label="Show" options={[{ value: "net", label: "Net" }, { value: "gross", label: "Payments" }, { value: "refunds", label: "Refunds" }]} value={flow} onChange={setFlow} />}
        legend={fiscalYears.map((fy, i) => ({ label: `FY${fy}`, color: SERIES[[3, 0, 1][i]] }))}
      >
        <Chart height={240}>
          <LineChart data={monthly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="name" {...AXIS} interval={1} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} formatter={bn} />
            {fiscalYears.map((fy, i) => (
              <Line key={fy} dataKey={`fy${fy}`} name={`FY${fy}`} stroke={SERIES[[3, 0, 1][i]]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
            ))}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Cash, tax payable and profits"
        subtitle={`Index, FY${first.fy} = 100. Profits are before tax, unadjusted`}
        legend={[{ label: "Treasury receipts", color: SERIES[0] }, { label: "BEA tax payable", color: SERIES[1] }, { label: "BEA profits", color: SERIES[2] }]}
      >
        <Chart height={240}>
          <LineChart data={indexed} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="fy" {...AXIS} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} formatter={one} />
            <Line dataKey="cash" name="Treasury receipts" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="accrued" name="BEA tax payable" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="profits" name="BEA profits" stroke={SERIES[2]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="All fiscal years, billions of dollars"
        head={["Fiscal year", "Payments", "Refunds", "Net", "Profits (BEA)"]}
        rows={[...YEARS].reverse().map((y) => [String(y.fy), bn(y.gross), bn(y.refunds), bn(y.net), `$${Math.round(y.profits).toLocaleString("en-US")}B`])}
      />
    </VizShell>
  );
}
