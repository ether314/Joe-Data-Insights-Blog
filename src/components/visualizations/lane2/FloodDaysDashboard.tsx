"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, Scatter, ScatterChart, XAxis, YAxis, ZAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, DECADE_LABELS, HEADLINE, RETRIEVED, STATIONS } from "@/data/lane2/flood-days.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, Select, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const LEVELS = [
  { key: "minor", label: "Minor only", color: SERIES[0] },
  { key: "moderate", label: "Moderate", color: SERIES[1] },
  { key: "major", label: "Major", color: SERIES[2] },
];
const short = (name: string) => name.split(",")[0].replace(" (Bar Pilots Dock)", "");

export default function FloodDaysDashboard() {
  const [split, setSplit] = useState<"total" | "levels">("total");
  const [order, setOrder] = useState<"latest" | "increase">("latest");
  const [station, setStation] = useState(STATIONS.find((s) => s.name.startsWith("The Battery"))?.id ?? STATIONS[0].id);

  const picked = STATIONS.find((s) => s.id === station)!;
  const pickedDecades = DECADE_LABELS.map((label, i) => ({ label, days: picked.decades[i] }));
  const ranked = STATIONS.map((s) => ({ name: short(s.name), first: s.decades[0]!, last: s.decades.at(-1)! })).sort((a, b) =>
    order === "latest" ? b.last - a.last : b.last - b.first - (a.last - a.first),
  );
  const mapped = STATIONS.map((s) => ({ name: short(s.name), lng: s.lng, lat: s.lat, days: s.decades.at(-1)! }));

  return (
    <VizShell
      slug="l2-flood-days"
      title="The line the tide keeps crossing"
      deck={`Days above the NOAA minor flood threshold at ${HEADLINE.longStations} long-record tide gauges.`}
      source={`Source: NOAA CO-OPS annual high tide flood counts (NOS minor threshold). Calendar years with at least 90% of data. Pacific island gauges, whose thresholds were lowered, are left out. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: DECADE_LABELS[0], value: HEADLINE.firstMean.toFixed(1), note: "days a year, average gauge" },
          { label: DECADE_LABELS.at(-1)!, value: HEADLINE.lastMean.toFixed(1), note: "days a year, average gauge" },
          { label: "Gauges with more days", value: `${HEADLINE.stationsUp} of ${HEADLINE.longStations}`, note: "latest vs first decade" },
          { label: "Gauges in NOAA file", value: String(HEADLINE.allStations), note: `${HEADLINE.longStations} compared here` },
        ]}
      />
      <Panel
        title="Average flood days per gauge, by year"
        controls={<Segmented label="Show" options={[{ value: "total", label: "All flood days" }, { value: "levels", label: "By severity" }]} value={split} onChange={setSplit} />}
        legend={split === "levels" ? LEVELS : undefined}
      >
        <Chart>
          <BarChart data={ANNUAL} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={32} />
            <Tooltip {...TOOLTIP} />
            {split === "total" ? (
              <Bar dataKey="total" name="Flood days" fill={SERIES[0]} isAnimationActive={false} />
            ) : (
              LEVELS.map((l) => <Bar key={l.key} dataKey={l.key} name={l.label} stackId="s" fill={l.color} isAnimationActive={false} />)
            )}
          </BarChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="One gauge, decade by decade"
          controls={<Select label="Gauge" options={[...STATIONS].sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({ value: s.id, label: `${short(s.name)}${s.state.length === 2 ? `, ${s.state}` : ""}` }))} value={station} onChange={setStation} />}
        >
          <Chart height={260}>
            <LineChart data={pickedDecades} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="label" {...AXIS} />
              <YAxis {...AXIS} width={32} />
              <Tooltip {...TOOLTIP} />
              <Line dataKey="days" name="Flood days a year" stroke={SERIES[0]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
            </LineChart>
          </Chart>
        </Panel>
        <Panel title={`Where the gauges are, ${DECADE_LABELS.at(-1)}`} subtitle="Placed by longitude and latitude. Bigger dots, more flood days a year.">
          <Chart height={260}>
            <ScatterChart margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} />
              <XAxis type="number" dataKey="lng" name="Longitude" domain={[-126, -66]} ticks={[-120, -105, -90, -75]} {...AXIS} />
              <YAxis type="number" dataKey="lat" name="Latitude" domain={[23, 50]} ticks={[25, 35, 45]} width={32} {...AXIS} />
              <ZAxis type="number" dataKey="days" name="Days a year" range={[20, 380]} />
              <Tooltip {...TOOLTIP} labelFormatter={() => ""} formatter={(v, key, item) => [v, key === "Longitude" ? `${item.payload.name}: longitude` : key]} />
              <Scatter data={mapped} fill={SERIES[0]} fillOpacity={0.7} stroke="#fff" isAnimationActive={false} />
            </ScatterChart>
          </Chart>
        </Panel>
      </div>
      <Panel
        title="Every gauge, first decade against latest"
        controls={<Segmented label="Order by" options={[{ value: "latest", label: "Latest decade" }, { value: "increase", label: "Days gained" }]} value={order} onChange={setOrder} />}
        legend={[{ label: DECADE_LABELS[0], color: SERIES[1] }, { label: DECADE_LABELS.at(-1)!, color: SERIES[0] }]}
      >
        <Chart height={Math.max(220, ranked.length * 26 + 40)}>
          <BarChart data={ranked} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={104} interval={0} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="first" name={DECADE_LABELS[0]} fill={SERIES[1]} isAnimationActive={false} />
            <Bar dataKey="last" name={DECADE_LABELS.at(-1)} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every gauge as a table"
        head={["Gauge", "State", ...DECADE_LABELS]}
        rows={STATIONS.map((s) => [short(s.name), s.state, ...s.decades.map((d) => (d === null ? "–" : d.toFixed(1)))])}
      />
    </VizShell>
  );
}
