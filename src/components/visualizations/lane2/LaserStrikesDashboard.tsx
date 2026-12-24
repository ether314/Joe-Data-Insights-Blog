"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RETRIEVED, YEARS } from "@/data/lane2/laser-strikes.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const num = (v: number) => v.toLocaleString("en-US");
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const at = (year: number) => YEARS.find((y) => y.year === year)!;
const toNovember = (y: (typeof YEARS)[number]) => y.months.slice(0, 11).reduce((a, b) => a + b, 0);
const share = (part: number, whole: number) => Math.round((1000 * part) / whole) / 10;
const ALTITUDE = [
  { key: "low", label: "Up to 3,000 ft", color: "#9cc3f2" },
  { key: "mid", label: "3,001–10,000 ft", color: "#4b93e6" },
  { key: "high", label: "Above 10,000 ft", color: "#1b5aa8" },
  { key: "noAltitude", label: "Not given", color: "#cbd5e1" },
] as const;

export default function LaserStrikesDashboard() {
  const [basis, setBasis] = useState<"full" | "nov">("nov");
  const [year, setYear] = useState<"2015" | "2023" | "2025">("2023");
  const [measure, setMeasure] = useState<"share" | "count">("share");
  const annual = YEARS.filter((y) => basis === "nov" || y.year <= 2025).map((y) => ({ year: y.year, reports: basis === "nov" ? toNovember(y) : y.reports }));
  const months = SHORT.map((month, i) => ({ month, chosen: at(Number(year)).months[i], current: i < 11 ? at(2026).months[i] : null }));
  const colors = YEARS.map((y) => ({ year: y.year, green: share(y.green, y.reports), blue: share(y.blue, y.reports), unknown: share(y.unknown, y.reports) }));
  const altitude = YEARS.map((y) => ({
    year: y.year,
    ...Object.fromEntries(ALTITUDE.map((a) => [a.key, measure === "count" ? y[a.key] : share(y[a.key], y.reports)])),
  }));

  return (
    <VizShell
      slug="l2-laser-strikes"
      title="Lasers aimed at aircraft"
      deck="Reports to the Federal Aviation Administration, 2010 to November 2026."
      source={`Source: FAA laser incident data. A report is not the same as an incident; many 2025 rows lack color and altitude. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Reports, 2025", value: num(at(2025).reports), note: "full year" },
          { label: "Peak year, 2023", value: num(at(2023).reports), note: "full year" },
          { label: "Jan–Nov 2026", value: num(toNovember(at(2026))), note: `${num(toNovember(at(2025)))} a year earlier` },
          { label: "Reports, 2010", value: num(at(2010).reports), note: "first year in the files" },
        ]}
      />
      <Panel
        title="Reports per year"
        subtitle={basis === "nov" ? "January to November of each year" : "Full years, 2010–2025"}
        controls={<Segmented label="Count" options={[{ value: "nov", label: "Jan–Nov" }, { value: "full", label: "Full year" }]} value={basis} onChange={setBasis} />}
      >
        <Chart height={260}>
          <BarChart data={annual} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="reports" name="Reports" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Month by month against 2026"
        subtitle="Reports per month"
        controls={<Segmented label="Compare with" options={[{ value: "2015", label: "2015" }, { value: "2023", label: "2023" }, { value: "2025", label: "2025" }]} value={year} onChange={setYear} />}
        legend={[{ label: year, color: "#94a3b8" }, { label: "2026", color: SERIES[0] }]}
      >
        <Chart height={250}>
          <BarChart data={months} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="chosen" name={year} fill="#94a3b8" isAnimationActive={false} />
            <Bar dataKey="current" name="2026" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Reported beam color"
        subtitle="Percent of each year's reports. In 2025, color is missing for most reports from September to December."
        legend={[{ label: "Green", color: SERIES[2] }, { label: "Blue", color: SERIES[0] }, { label: "Not recorded", color: "#94a3b8" }]}
      >
        <Chart height={240}>
          <LineChart data={colors} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={36} domain={[0, 100]} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="green" name="Green" stroke={SERIES[2]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="blue" name="Blue" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="unknown" name="Not recorded" stroke="#94a3b8" strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Altitude of the aircraft"
        subtitle={`${measure === "share" ? "Percent of each year's reports" : "Number of reports"}. Most 2025 reports from September to December give no altitude.`}
        controls={<Segmented label="Show" options={[{ value: "share", label: "Percent" }, { value: "count", label: "Reports" }]} value={measure} onChange={setMeasure} />}
        legend={ALTITUDE.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={260}>
          <BarChart data={altitude} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} domain={measure === "share" ? [0, 100] : [0, "auto"]} allowDataOverflow={measure === "share"} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            {ALTITUDE.map((a) => <Bar key={a.key} dataKey={a.key} name={a.label} stackId="s" fill={a.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Reports by year as a table"
        head={["Year", "Reports", "Jan–Nov", "Injury recorded"]}
        rows={[...YEARS].reverse().map((y) => [String(y.year), y.year === 2026 ? "not finished" : num(y.reports), num(toNovember(y)), y.year >= 2015 ? num(y.injuryYes) : "not captured"])}
      />
    </VizShell>
  );
}
