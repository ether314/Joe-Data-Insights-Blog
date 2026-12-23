"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, DEATHS_BY_RATING, DECADES, HEADLINE, MONTHS, RETRIEVED, STATES } from "@/data/lane2/tornadoes.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

/** Ratings are ordered, so they use one hue from light to dark. */
const RATINGS = [
  { key: "ef0", label: "EF0 or unrated", color: "#86b6ef" },
  { key: "ef1", label: "EF1", color: "#5598e7" },
  { key: "ef2", label: "EF2", color: "#2a78d6" },
  { key: "ef3", label: "EF3", color: "#1c5cab" },
  { key: "ef45", label: "EF4 and EF5", color: "#0d366b" },
];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Floor = "0" | "1" | "2";
type Which = "all" | "ef1";
const WHICH: { value: Which; label: string }[] = [{ value: "all", label: "All ratings" }, { value: "ef1", label: "EF1 and stronger" }];

export default function TornadoRatingsDashboard() {
  const [floor, setFloor] = useState<Floor>("0");
  const [monthly, setMonthly] = useState<Which>("all");
  const [stateSet, setStateSet] = useState<Which>("ef1");
  const [cluster, setCluster] = useState<"days" | "share">("share");

  const first = DECADES[0];
  const latest = DECADES.at(-1)!;
  const shown = RATINGS.slice(Number(floor));
  const months = MONTHS.map((m) => ({
    month: MONTH[m.month - 1],
    first: monthly === "all" ? m.firstAll : m.firstEf1,
    last: monthly === "all" ? m.lastAll : m.lastEf1,
  }));
  const states = STATES.map((s) => ({
    state: s.state,
    first: stateSet === "all" ? s.firstAll : s.firstEf1,
    last: stateSet === "all" ? s.lastAll : s.lastEf1,
  }))
    .sort((a, b) => b.last - a.last)
    .slice(0, 15);
  const totalTornadoes = DEATHS_BY_RATING.reduce((s, r) => s + r.tornadoes, 0);
  const totalDeaths = DEATHS_BY_RATING.reduce((s, r) => s + r.deaths, 0);
  const deaths = DEATHS_BY_RATING.map((r) => ({
    rating: RATINGS.find((x) => x.key === r.key)!.label,
    tornadoes: Math.round((1000 * r.tornadoes) / totalTornadoes) / 10,
    deaths: Math.round((1000 * r.deaths) / totalDeaths) / 10,
  }));
  const decadeLegend = [{ label: first.label, color: SERIES[1] }, { label: latest.label, color: SERIES[0] }];

  return (
    <VizShell
      slug="l2-tornadoes"
      title="More reports, mostly weak ones"
      deck="U.S. tornadoes in the 48 contiguous states and D.C., by damage rating."
      source={`Source: NOAA Storm Prediction Center tornado database, 1950–${HEADLINE.lastYear}. Unrated tornadoes are grouped with EF0. F-scale ratings before 2007 are shown as EF. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: first.label, value: compact(Math.round(first.total)), note: "tornadoes a year" },
          { label: latest.label, value: compact(Math.round(latest.total)), note: "tornadoes a year" },
          { label: "EF2+, first decade", value: String(Math.round(first.ef2plus)), note: "a year" },
          { label: "EF2+, latest decade", value: String(Math.round(latest.ef2plus)), note: "a year" },
        ]}
      />
      <Panel
        title="Tornadoes each year, by rating"
        subtitle="Records before 1953 are likely incomplete."
        controls={<Segmented label="Include" options={[{ value: "0", label: "All" }, { value: "1", label: "EF1+" }, { value: "2", label: "EF2+" }]} value={floor} onChange={setFloor} />}
        legend={shown}
      >
        <Chart>
          <BarChart data={ANNUAL} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} />
            {shown.map((r) => <Bar key={r.key} dataKey={r.key} name={r.label} stackId="s" fill={r.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Which months"
          subtitle="Average tornadoes a year"
          controls={<Segmented label="Show" options={WHICH} value={monthly} onChange={setMonthly} />}
          legend={decadeLegend}
        >
          <Chart height={260}>
            <LineChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="month" {...AXIS} />
              <YAxis {...AXIS} width={32} />
              <Tooltip {...TOOLTIP} />
              <Line dataKey="first" name={first.label} stroke={SERIES[1]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
              <Line dataKey="last" name={latest.label} stroke={SERIES[0]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
            </LineChart>
          </Chart>
        </Panel>
        <Panel
          title="Clustering into outbreaks"
          subtitle={cluster === "share" ? "Share of EF1+ tornadoes on days with ten or more" : "Days a year with at least one EF1+ tornado"}
          controls={<Segmented label="Measure" options={[{ value: "share", label: "Outbreak share" }, { value: "days", label: "Tornado days" }]} value={cluster} onChange={setCluster} />}
        >
          <Chart height={260}>
            <BarChart data={DECADES} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="label" {...AXIS} interval={0} tickFormatter={(v: string) => v.slice(0, 4)} />
              <YAxis {...AXIS} width={36} unit={cluster === "share" ? "%" : ""} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey={cluster === "share" ? "bigDayShare" : "daysEf1"} name={cluster === "share" ? "Percent" : "Days a year"} fill={SERIES[0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Fifteen leading states"
          subtitle="Average tornadoes a year, ranked by the latest decade"
          controls={<Segmented label="Show" options={WHICH} value={stateSet} onChange={setStateSet} />}
          legend={decadeLegend}
        >
          <Chart height={440}>
            <BarChart data={states} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} />
              <YAxis type="category" dataKey="state" {...AXIS} width={32} interval={0} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="first" name={first.label} fill={SERIES[1]} isAnimationActive={false} />
              <Bar dataKey="last" name={latest.label} fill={SERIES[0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title="Share of tornadoes and of deaths"
          subtitle={`${HEADLINE.deathsFrom}–${HEADLINE.lastYear}, by rating`}
          legend={[{ label: "Tornadoes", color: SERIES[0] }, { label: "Deaths", color: SERIES[1] }]}
        >
          <Chart height={440}>
            <BarChart data={deaths} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} unit="%" />
              <YAxis type="category" dataKey="rating" {...AXIS} width={96} interval={0} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="tornadoes" name="% of tornadoes" fill={SERIES[0]} isAnimationActive={false} />
              <Bar dataKey="deaths" name="% of deaths" fill={SERIES[1]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        summary="Every decade as a table"
        head={["Decade", "All", ...RATINGS.map((r) => r.label)]}
        rows={DECADES.map((d) => [d.label, d.total.toFixed(0), d.ef0.toFixed(0), d.ef1.toFixed(0), d.ef2.toFixed(0), d.ef3.toFixed(0), d.ef45.toFixed(1)])}
      />
    </VizShell>
  );
}
