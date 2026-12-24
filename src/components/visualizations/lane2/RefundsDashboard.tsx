"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { DEDUCTIONS, RETRIEVED } from "@/data/lane2/refunds.data";
import { change, FIRST, LATEST, real, refundRate, series, week, type Season } from "@/data/lane2/refunds";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const whole = (v: unknown) => Math.round(Number(v)).toLocaleString("en-US");
const usd = (v: unknown) => `$${whole(v)}`;
const SEASONS = [{ value: "autumn" as const, label: "Autumn" }, { value: "spring" as const, label: "Spring" }];

export default function RefundsDashboard() {
  const [season, setSeason] = useState<Season>("autumn");
  const [prices, setPrices] = useState<"both" | "stated">("both");
  const [total, setTotal] = useState<"stated" | "real">("stated");
  const autumn = week(LATEST, "autumn");
  const gap = season === "autumn" ? "; there is none for 2017" : "";

  const rows = series(season).map((w) => ({
    year: w.year,
    stated: w.average,
    adjusted: Math.round(real(w.average, w.year)),
    refunds: Math.round(w.refunds / 1e5) / 10,
    amount: Math.round((total === "stated" ? w.amount : real(w.amount, w.year)) / 1e8) / 10,
    rate: Math.round(refundRate(w) * 10) / 10,
  }));
  const deductions = DEDUCTIONS.map((d) => ({ name: d.name.replace("Enhanced deduction for seniors", "Seniors").replace("Overtime pay", "Overtime"), filers: d.filers / 1e6 }));

  return (
    <VizShell
      slug="l2-refunds"
      title="Federal income tax refunds"
      deck={`Internal Revenue Service weekly statistics, ${FIRST} to ${LATEST}.`}
      source={`Sources: IRS filing season statistics; Treasury, June ${LATEST}; Bureau of Economic Analysis price index. October 2020 excludes interest-only payments. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Average refund, ${LATEST}`, value: usd(autumn.average), note: `through ${autumn.date}` },
          { label: "Change on a year earlier", value: `+${change(autumn.average, autumn.averageBefore).toFixed(1)}%`, note: "same point of the year" },
          { label: `${FIRST} average in ${LATEST} dollars`, value: usd(real(week(FIRST, "autumn").average, FIRST)), note: "April prices" },
          { label: "Refunds issued", value: `${(autumn.refunds / 1e6).toFixed(1)}M`, note: `through ${autumn.date}` },
        ]}
      />
      <Panel
        title="Average refund"
        subtitle={`${season === "autumn" ? "Last October week" : "Week nearest May 10"} of each year${gap}`}
        controls={
          <>
            <Segmented label="Week" options={SEASONS} value={season} onChange={setSeason} />
            <Segmented label="Dollars" options={[{ value: "both", label: "Add inflation-adjusted" }, { value: "stated", label: "As paid" }]} value={prices} onChange={setPrices} />
          </>
        }
        legend={[{ label: "As paid", color: SERIES[0] }, ...(prices === "both" ? [{ label: `In April ${LATEST} dollars`, color: SERIES[1] }] : [])]}
      >
        <Chart height={250}>
          <LineChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={48} domain={[2000, 4000]} ticks={[2000, 2500, 3000, 3500, 4000]} tickFormatter={usd} />
            <Tooltip {...TOOLTIP} formatter={usd} />
            <Line dataKey="stated" name="As paid" stroke={SERIES[0]} strokeWidth={2} isAnimationActive={false} />
            {prices === "both" && <Line dataKey="adjusted" name={`In ${LATEST} dollars`} stroke={SERIES[1]} strokeWidth={2} isAnimationActive={false} />}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Number of refunds" subtitle={`Millions, ${season} weeks${gap}`}>
        <Chart height={210}>
          <BarChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v} million`} />
            <Bar dataKey="refunds" name="Refunds" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Total amount refunded"
        subtitle={`$ billions, ${season} weeks${gap}`}
        controls={<Segmented label="Dollars" options={[{ value: "stated", label: "As paid" }, { value: "real", label: `${LATEST} prices` }]} value={total} onChange={setTotal} />}
      >
        <Chart height={210}>
          <BarChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} tickFormatter={(v) => `$${v}`} />
            <Tooltip {...TOOLTIP} formatter={(v) => `$${v} billion`} />
            <Bar dataKey="amount" name="Refunded" fill={SERIES[4]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Refunds per 100 returns" subtitle={`Refunds issued for every 100 returns received, ${season} weeks${gap}. 2020 and 2021 returns include stimulus-only filings`}>
        <Chart height={210}>
          <BarChart data={rows} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={36} domain={[0, 80]} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="rate" name="Refunds per 100 returns" fill={SERIES[3]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title={`Claims of the new deductions, ${LATEST}`} subtitle="Millions, at least; one return can claim several">
        <Chart height={170}>
          <BarChart data={deductions} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={72} />
            <Tooltip {...TOOLTIP} formatter={(v) => `over ${v} million`} />
            <Bar dataKey="filers" name="Claims" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Average refund by year, autumn and spring weeks"
        head={["Year", "Autumn", "Spring"]}
        rows={series("spring").map((s) => {
          const a = series("autumn").find((w) => w.year === s.year);
          return [String(s.year), a ? usd(a.average) : "–", usd(s.average)];
        })}
      />
    </VizShell>
  );
}
