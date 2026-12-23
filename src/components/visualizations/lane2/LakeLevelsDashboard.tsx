"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { LAKES, RETRIEVED } from "@/data/lane2/lake-levels.data";
import { FEET, fullYears, highest, lake, latest, lowest, mean, monthStats, MONTHS, monthsAt, season } from "@/data/lane2/lake-stats";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const short = (m: number) => MONTHS[m].slice(0, 3);
const round = (v: number) => Math.round(v * 100) / 100;

export default function LakeLevelsDashboard() {
  const [id, setId] = useState("miHuron");
  const [unit, setUnit] = useState<"ft" | "m">("ft");

  const k = unit === "ft" ? FEET : 1;
  const chosen = lake(id);
  const picker = <Segmented label="Lake" options={LAKES.map((l) => ({ value: l.id, label: l.name }))} value={id} onChange={setId} />;
  const annual = fullYears(chosen).map((y) => ({
    year: y.year,
    high: round(Math.max(...(y.months as number[])) * k),
    average: round(mean(y.months as number[]) * k),
    low: round(Math.min(...(y.months as number[])) * k),
  }));
  const current = latest(chosen).year;
  const months = MONTHS.map((_, m) => {
    const s = monthStats(chosen, m);
    const at = (year: number) => {
      const v = chosen.years.find((y) => y.year === year)?.months[m];
      return v === null || v === undefined ? null : round(v * k);
    };
    return { month: short(m), low: round(s.low * k), average: round(s.mean * k), high: round(s.high * k), y2013: at(2013), y2020: at(2020), now: at(current) };
  });
  const seasonal = MONTHS.map((_, m) => ({
    month: short(m),
    ...Object.fromEntries(LAKES.map((l) => [l.id, round(season(l)[m] * k * (unit === "ft" ? 12 : 100))])),
  }));
  const ranges = LAKES.map((l) => ({ name: l.name, range: round((highest(l).level - lowest(l).level) * k) }));

  const bands = [
    { key: "high", label: "Highest", color: SERIES[0] },
    { key: "average", label: "Average", color: "#64748b" },
    { key: "low", label: "Lowest", color: SERIES[1] },
  ];
  const years = [
    { key: "y2013", label: "2013", color: SERIES[1] },
    { key: "y2020", label: "2020", color: SERIES[0] },
    { key: "now", label: String(current), color: SERIES[2] },
    { key: "average", label: "Average", color: "#64748b" },
    { key: "high", label: "Highest on record", color: "#cbd5e1" },
    { key: "low", label: "Lowest on record", color: "#cbd5e1" },
  ];
  const mh = lake("miHuron");

  return (
    <VizShell
      slug="l2-lake-levels"
      title="A century of Great Lakes water levels"
      deck="Monthly lake-wide averages since 1918."
      source={`Source: NOAA Great Lakes Environmental Research Laboratory. Levels are heights above the International Great Lakes Datum of 1985, not depths. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Michigan-Huron record low", value: String(lowest(mh).year), note: MONTHS[lowest(mh).month] },
          { label: "Record high", value: String(highest(mh).year), note: MONTHS[highest(mh).month] },
          { label: "Between the two", value: `${((highest(mh).level - lowest(mh).level) * FEET).toFixed(1)} ft`, note: "Michigan-Huron" },
          { label: "Latest month", value: `${MONTHS[latest(mh).month].slice(0, 3)} ${latest(mh).year}`, note: "in this file" },
        ]}
      />
      <Segmented label="Units" options={[{ value: "ft", label: "Feet" }, { value: "m", label: "Meters" }]} value={unit} onChange={setUnit} />
      <Panel title={`${chosen.name}, year by year`} subtitle="Highest, average and lowest month of each complete year" controls={picker} legend={bands.map(({ label, color }) => ({ label, color }))}>
        <Chart height={300}>
          <LineChart data={annual} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={48} domain={["auto", "auto"]} />
            <Tooltip {...TOOLTIP} />
            {bands.map((b) => <Line key={b.key} dataKey={b.key} name={b.label} stroke={b.color} strokeWidth={1.5} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title={`${chosen.name}, month by month`} subtitle="Three years against the average and the extremes of each month" legend={years.slice(0, 5).map(({ label, color }, i) => ({ label: i === 4 ? "Record high and low" : label, color }))}>
        <Chart height={300}>
          <LineChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} />
            <YAxis {...AXIS} width={48} domain={["auto", "auto"]} />
            <Tooltip {...TOOLTIP} />
            {years.map((y) => <Line key={y.key} dataKey={y.key} name={y.label} stroke={y.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="The seasonal cycle" subtitle={`Average departure from the year's mean, in ${unit === "ft" ? "inches" : "centimeters"}`} legend={LAKES.map((l, i) => ({ label: l.name, color: SERIES[i] }))}>
          <Chart height={280}>
            <LineChart data={seasonal} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="month" {...AXIS} minTickGap={1} />
              <YAxis {...AXIS} width={36} />
              <Tooltip {...TOOLTIP} />
              {LAKES.map((l, i) => <Line key={l.id} dataKey={l.id} name={l.name} stroke={SERIES[i]} strokeWidth={2} dot={false} isAnimationActive={false} />)}
            </LineChart>
          </Chart>
        </Panel>
        <Panel title="Distance between record low and record high" subtitle={unit === "ft" ? "Feet" : "Meters"}>
          <Chart height={280}>
            <BarChart data={ranges} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} />
              <YAxis type="category" dataKey="name" {...AXIS} width={96} interval={0} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="range" name="Range" fill={SERIES[0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        summary="Records for each lake (meters)"
        head={["Lake", "Lowest (m)", "When", "Highest (m)", "When"]}
        rows={LAKES.map((l) => [l.name, lowest(l).level.toFixed(2), monthsAt(l, lowest(l).level), highest(l).level.toFixed(2), monthsAt(l, highest(l).level)])}
      />
    </VizShell>
  );
}
