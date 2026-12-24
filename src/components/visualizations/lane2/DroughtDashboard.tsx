"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RETRIEVED, STATES, WEEKS } from "@/data/lane2/drought.data";
import type { State } from "@/data/lane2/drought.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

type Level = "d1" | "d2" | "d3";
const LEVELS: { value: Level; label: string }[] = [
  { value: "d1", label: "Moderate+" },
  { value: "d2", label: "Severe+" },
  { value: "d3", label: "Extreme+" },
];
const YEARS = [...new Set(WEEKS.map((w) => w.date.slice(0, 4)))];
const latest = WEEKS[WEEKS.length - 1];
const YEAR = latest.date.slice(0, 4);
const inYear = (y: string) => WEEKS.filter((w) => w.date.startsWith(y));
const average = (y: string, key: Level) => Math.round((inYear(y).reduce((s, w) => s + w[key], 0) / inYear(y).length) * 10) / 10;
const peak = inYear(YEAR).reduce((a, b) => (b.d1 > a.d1 ? b : a));
const COMPARE = ["2012", "2022", YEAR];
const pct = (v: unknown) => `${v}%`;
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export default function DroughtDashboard() {
  const [from, setFrom] = useState<"2000" | "2012" | "2021">("2000");
  const [level, setLevel] = useState<Level>("d1");
  const [compare, setCompare] = useState<Level>("d1");
  const [measure, setMeasure] = useState<"year" | "latest" | "change">("year");
  const weekly = WEEKS.filter((w) => w.date >= `${from}-01-01`).map((w) => ({ ...w, t: Date.parse(w.date) }));
  const annual = YEARS.map((y) => ({ year: y, share: average(y, level) }));
  const paths = Array.from({ length: 52 }, (_, i) => ({ week: i + 1, ...Object.fromEntries(COMPARE.map((y) => [y, inYear(y)[i]?.[compare] ?? null])) }));
  const value = (s: State) => (measure === "year" ? s.year : measure === "latest" ? s.latest : Math.round((s.year - s.before) * 10) / 10);
  const ranked = [...STATES].sort((a, b) => value(b) - value(a));
  const bars = (measure === "latest" ? ranked.slice(0, 12) : [...ranked.slice(0, 8), ...ranked.slice(-4)]).map((s) => ({ name: s.state, v: value(s) }));

  return (
    <VizShell
      slug="l2-drought"
      title="Drought in the lower 48"
      deck={`Weekly share of land area, 2000 to ${day(latest.date)}, ${YEAR}.`}
      source={`Source: U.S. Drought Monitor (NDMC at the University of Nebraska-Lincoln, USDA, NOAA and NASA). Data courtesy of NDMC, via https://droughtmonitor.unl.edu. Shares of area, not of people or crops. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `${YEAR} average`, value: `${average(YEAR, "d1")}%`, note: "moderate drought or worse" },
          { label: `${YEAR} peak`, value: `${peak.d1}%`, note: day(peak.date) },
          { label: "Latest", value: `${latest.d1}%`, note: day(latest.date) },
          { label: "States above their own average", value: String(STATES.filter((s) => s.year > s.before).length), note: `of ${STATES.length}, ${YEAR}` },
        ]}
      />
      <Panel
        title="Week by week"
        subtitle="Percent of area; each class includes the worse ones"
        controls={<Segmented label="From" options={[{ value: "2000", label: "2000" }, { value: "2012", label: "2012" }, { value: "2021", label: "2021" }]} value={from} onChange={setFrom} />}
        legend={[{ label: "Moderate or worse", color: SERIES[3] }, { label: "Severe or worse", color: SERIES[1] }, { label: "Extreme or worse", color: SERIES[0] }]}
      >
        <Chart height={260}>
          <LineChart data={weekly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="t" type="number" domain={["dataMin", "dataMax"]} {...AXIS} ticks={(from === "2000" ? [2000, 2005, 2010, 2015, 2020, 2025] : from === "2012" ? [2012, 2016, 2020, 2024] : [2021, 2023, 2025]).map((y) => Date.UTC(y, 0, 1))} tickFormatter={(t) => String(new Date(t).getUTCFullYear())} />
            <YAxis {...AXIS} width={32} domain={[0, 80]} />
            <Tooltip {...TOOLTIP} formatter={pct} labelFormatter={(t) => new Date(Number(t)).toISOString().slice(0, 10)} />
            <Line dataKey="d1" name="Moderate or worse" stroke={SERIES[3]} strokeWidth={1.5} dot={false} isAnimationActive={false} />
            <Line dataKey="d2" name="Severe or worse" stroke={SERIES[1]} strokeWidth={1.5} dot={false} isAnimationActive={false} />
            <Line dataKey="d3" name="Extreme or worse" stroke={SERIES[0]} strokeWidth={1.5} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Average by year"
        subtitle={`Percent of area on an average week; ${YEAR} runs to ${day(latest.date)}`}
        controls={<Segmented label="Class" options={LEVELS} value={level} onChange={setLevel} />}
      >
        <Chart height={240}>
          <BarChart data={annual} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={32} domain={[0, 60]} />
            <Tooltip {...TOOLTIP} formatter={pct} />
            <Bar dataKey="share" name="Average share" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Three wide drought years"
        subtitle="Percent of area by week of the year"
        controls={<Segmented label="Class" options={LEVELS} value={compare} onChange={setCompare} />}
        legend={COMPARE.map((y, i) => ({ label: y, color: [SERIES[3], SERIES[1], SERIES[0]][i] }))}
      >
        <Chart height={240}>
          <LineChart data={paths} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="week" type="number" domain={[1, 52]} ticks={[1, 14, 27, 40, 52]} {...AXIS} />
            <YAxis {...AXIS} width={32} domain={[0, 80]} />
            <Tooltip {...TOOLTIP} formatter={pct} labelFormatter={(w) => `Week ${w}`} />
            {COMPARE.map((y, i) => <Line key={y} dataKey={y} name={y} stroke={[SERIES[3], SERIES[1], SERIES[0]][i]} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="State by state"
        subtitle={measure === "change" ? `8 highest and 4 lowest states: ${YEAR} average minus 2000–2025 average, percentage points` : measure === "year" ? `8 highest and 4 lowest states: percent of area in drought, ${YEAR} average` : `12 states with the most: percent of area in drought, ${day(latest.date)}`}
        controls={<Segmented label="Show" options={[{ value: "year", label: `${YEAR}` }, { value: "latest", label: "Latest" }, { value: "change", label: "Vs. usual" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={330}>
          <BarChart data={bars} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={36} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="v" name={measure === "change" ? "Points vs. 2000–2025" : "Percent of area"} fill={SERIES[1]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Share of each contiguous state in moderate drought or worse (%)"
        head={["State", `${YEAR} average`, `${YEAR} peak`, "Latest", "2000–2025 average"]}
        rows={STATES.map((s) => [s.state, String(s.year), String(s.peak), String(s.latest), String(s.before)])}
      />
    </VizShell>
  );
}
