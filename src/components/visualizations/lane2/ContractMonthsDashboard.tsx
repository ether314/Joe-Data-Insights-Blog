"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ALL, BY_AGENCY, RETRIEVED } from "@/data/lane2/contract-months.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const SHORT = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
const bn = (v: number) => Math.round(v / 1e8) / 10;
const share = (months: number[], m = 11) => Math.round((1000 * months[m]) / sum(months)) / 10;
const last = ALL[ALL.length - 1];
const AGENCY_SHORT: Record<string, string> = {
  "Department of Defense": "Defense",
  "Department of Veterans Affairs": "Veterans Affairs",
  "Department of Energy": "Energy",
  "Department of Health and Human Services": "Health",
  "Department of Homeland Security": "Homeland Security",
  "General Services Administration": "General Services",
  "National Aeronautics and Space Administration": "NASA",
  "Department of State": "State",
};

export default function ContractMonthsDashboard() {
  const [year, setYear] = useState<string>(String(last.year));
  const [measure, setMeasure] = useState<"dollars" | "share">("dollars");
  const [who, setWho] = useState<string>("All agencies");
  const [span, setSpan] = useState<"one" | "five">("five");

  const chosen = ALL.find((y) => String(y.year) === year)!;
  const profile = SHORT.map((month, m) => ({ month, value: measure === "dollars" ? bn(chosen.months[m]) : share(chosen.months, m) }));
  const series = (who === "All agencies" ? ALL : BY_AGENCY.find((a) => a.name === who)!.years).map((y) => ({ year: y.year, september: share(y.months) }));
  const agencies = BY_AGENCY.map((a) => {
    const rows = a.years.slice(span === "one" ? -1 : -5);
    return { name: AGENCY_SHORT[a.name], september: Math.round((10 * sum(rows.map((y) => share(y.months)))) / rows.length) / 10 };
  }).sort((a, b) => b.september - a.september);
  const totals = ALL.map((y) => ({ year: y.year, september: bn(y.months[11]), rest: bn(sum(y.months) - y.months[11]) }));

  return (
    <VizShell
      slug="l2-contract-months"
      title="The September contract rush"
      deck={`Federal contract obligations by month, fiscal ${ALL[0].year}–${last.year}.`}
      source={`Source: USAspending.gov. Net obligations on contracts and indefinite delivery vehicles, in dollars of each year. Fiscal years run October to September. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `September ${last.year}`, value: `$${Math.round(last.months[11] / 1e9)}B`, note: "obligated on contracts" },
          { label: "Share of the year", value: `${share(last.months)}%`, note: "an even month is 8.3%" },
          { label: "Years September led", value: `${ALL.length} of ${ALL.length}`, note: `${ALL[0].year}–${last.year}` },
          { label: `All of ${last.year}`, value: `$${Math.round(sum(last.months) / 1e9)}B`, note: "contract obligations" },
        ]}
      />
      <Panel
        title="One fiscal year, month by month"
        subtitle={measure === "dollars" ? "Billions of dollars" : "Percent of the year"}
        controls={
          <>
            <Segmented label="Year" options={["2010", "2015", "2020", "2025"].map((v) => ({ value: v, label: v }))} value={year} onChange={setYear} />
            <Segmented label="Show" options={[{ value: "dollars", label: "Dollars" }, { value: "share", label: "Percent" }]} value={measure} onChange={setMeasure} />
          </>
        }
      >
        <Chart height={260}>
          <BarChart data={profile} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="value" name={measure === "dollars" ? "Billions of dollars" : "Percent of year"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="September's share, year by year"
        subtitle="Percent of the fiscal year's contract dollars; the dashed line marks an even month"
        controls={<Segmented label="Buyer" options={["All agencies", "Department of Defense", "Department of State", "Department of Energy"].map((v) => ({ value: v, label: AGENCY_SHORT[v] ?? v }))} value={who} onChange={setWho} />}
      >
        <Chart height={240}>
          <LineChart data={series} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={36} domain={[0, "auto"]} />
            <Tooltip {...TOOLTIP} />
            <ReferenceLine y={8.3} stroke="#94a3b8" strokeDasharray="4 4" />
            <Line dataKey="september" name="September share (%)" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="September's share by department"
        subtitle="Percent of each buyer's yearly contract dollars"
        controls={<Segmented label="Period" options={[{ value: "five", label: "Five-year average" }, { value: "one", label: String(last.year) }]} value={span} onChange={setSpan} />}
      >
        <Chart height={300}>
          <BarChart data={agencies} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={112} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="september" name="September share (%)" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="September against the other eleven months" subtitle="Billions of dollars, not adjusted for inflation" legend={[{ label: "September", color: SERIES[0] }, { label: "October to August", color: "#cbd5e1" }]}>
        <Chart height={260}>
          <BarChart data={totals} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="september" name="September" stackId="s" fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="rest" name="October to August" stackId="s" fill="#cbd5e1" isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="September by fiscal year"
        head={["Fiscal year", "All contracts ($B)", "September ($B)", "September share"]}
        rows={[...ALL].reverse().map((y) => [String(y.year), String(bn(sum(y.months))), String(bn(y.months[11])), `${share(y.months)}%`])}
      />
    </VizShell>
  );
}
