"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, CURVE, HEADLINE, HISTORY_M7, RETRIEVED, STATIONS } from "@/data/lane2/earthquake-counts.data";
import { AXIS, Chart, compact, DataTable, GRID, MUTED, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const THRESHOLDS = [
  { value: "m25", label: "2.5+" },
  { value: "m4", label: "4+" },
  { value: "m5", label: "5+" },
  { value: "m6", label: "6+" },
  { value: "m7", label: "7+" },
] as const;
type Threshold = (typeof THRESHOLDS)[number]["value"];

const TYPES = [
  { key: "surface", label: "Surface-wave (Ms)", color: SERIES[0] },
  { key: "body", label: "Body-wave (mb)", color: SERIES[1] },
  { key: "moment", label: "Moment (Mw)", color: SERIES[2] },
];

export default function EarthquakeRecordsDashboard() {
  const [threshold, setThreshold] = useState<Threshold>("m25");
  const [scale, setScale] = useState<"log" | "linear">("log");
  const [since, setSince] = useState<"1900" | "1973">("1900");

  const label = THRESHOLDS.find((t) => t.value === threshold)!.label;
  const history = HISTORY_M7.filter((y) => y.year >= Number(since));
  const types = [
    { era: HEADLINE.earlyLabel, surface: HEADLINE.earlyTypes.surfaceWavePct, body: HEADLINE.earlyTypes.bodyWavePct, moment: HEADLINE.earlyTypes.momentPct },
    { era: HEADLINE.recentLabel, surface: HEADLINE.recentTypes.surfaceWavePct, body: HEADLINE.recentTypes.bodyWavePct, moment: HEADLINE.recentTypes.momentPct },
  ];

  return (
    <VizShell
      slug="l2-earthquake-records"
      title="More quakes, or better ears?"
      deck={`Earthquakes in the USGS catalog, ${HEADLINE.firstYear}–${HEADLINE.lastYear}. Choose a size and watch the trend change.`}
      source={`Sources: USGS ANSS Comprehensive Catalog; EarthScope station service. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Magnitude 2.5+", value: `${(HEADLINE.recent.m25 / HEADLINE.early.m25).toFixed(1)}×`, note: `${HEADLINE.recentLabel} vs ${HEADLINE.earlyLabel}` },
          { label: "Magnitude 5+", value: `+${Math.round((100 * (HEADLINE.recent.m5 - HEADLINE.early.m5)) / HEADLINE.early.m5)}%`, note: "same two periods" },
          { label: "Magnitude 7+, last decade", value: `${(ANNUAL.slice(-10).reduce((s, y) => s + y.m7, 0) / 10).toFixed(1)}/yr`, note: `${HEADLINE.historyM7Mean}/yr since 1900` },
          { label: "Archived stations", value: compact(HEADLINE.stationsLatest.stations), note: `${HEADLINE.stationsBaseline.stations} in ${HEADLINE.stationsBaseline.year}` },
        ]}
      />
      <Panel
        title={`Earthquakes of magnitude ${label} per year`}
        controls={<Segmented label="Magnitude" options={THRESHOLDS} value={threshold} onChange={setThreshold} />}
      >
        <Chart>
          <LineChart data={ANNUAL} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Line type="linear" dataKey={threshold} name={`Magnitude ${label}`} stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="The gap closes as quakes get bigger"
          subtitle="Average events per year at or above each magnitude"
          controls={<Segmented label="Scale" options={[{ value: "log", label: "Log" }, { value: "linear", label: "Linear" }]} value={scale} onChange={setScale} />}
          legend={[{ label: HEADLINE.earlyLabel, color: SERIES[0] }, { label: HEADLINE.recentLabel, color: SERIES[1] }]}
        >
          <Chart height={260}>
            <LineChart data={CURVE} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} />
              <XAxis dataKey="magnitude" {...AXIS} />
              <YAxis {...AXIS} width={44} scale={scale === "log" ? "log" : "linear"} domain={scale === "log" ? [1, 40000] : [0, "auto"]} ticks={scale === "log" ? [1, 10, 100, 1000, 10000] : undefined} tickFormatter={compact} allowDataOverflow />
              <Tooltip {...TOOLTIP} labelFormatter={(m) => `Magnitude ${m} and up`} />
              <Line dataKey="early" name={HEADLINE.earlyLabel} stroke={SERIES[0]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
              <Line dataKey="recent" name={HEADLINE.recentLabel} stroke={SERIES[1]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
            </LineChart>
          </Chart>
        </Panel>
        <Panel title="The listening network grew" subtitle="Broadband vertical-channel stations in the EarthScope archive, mid-year">
          <Chart height={260}>
            <AreaChart data={STATIONS} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} />
              <YAxis {...AXIS} width={44} tickFormatter={compact} />
              <Tooltip {...TOOLTIP} />
              <Area dataKey="stations" name="Stations" stroke={SERIES[0]} strokeWidth={2} fill={SERIES[0]} fillOpacity={0.18} isAnimationActive={false} />
            </AreaChart>
          </Chart>
        </Panel>
      </div>
      <Panel
        title="Magnitude 7 and up, year by year"
        subtitle={`Dashed line: ${HEADLINE.historyM7Mean} a year, the 1900–${HEADLINE.lastYear} average`}
        controls={<Segmented label="From" options={[{ value: "1900", label: "1900" }, { value: "1973", label: "1973" }]} value={since} onChange={setSince} />}
      >
        <Chart height={240}>
          <BarChart data={history} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barCategoryGap={1}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={32} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="m7" name="Magnitude 7+" fill={SERIES[0]} isAnimationActive={false} />
            <ReferenceLine y={HEADLINE.historyM7Mean} stroke={MUTED} strokeDasharray="4 3" />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="The ruler changed" subtitle="Magnitude type recorded for events of magnitude 6 and up, percent" legend={TYPES}>
        <Chart height={150}>
          <BarChart data={types} layout="vertical" margin={{ top: 0, right: 8, left: 8, bottom: 0 }}>
            <XAxis type="number" domain={[0, 100]} unit="%" {...AXIS} allowDataOverflow />
            <YAxis type="category" dataKey="era" width={72} {...AXIS} />
            <Tooltip {...TOOLTIP} itemSorter={() => 0} />
            {TYPES.map((t) => (
              <Bar key={t.key} dataKey={t.key} name={t.label} stackId="t" fill={t.color} stroke="#fff" strokeWidth={1} />
            ))}
          </BarChart>
        </Chart>
        <DataTable summary="Table: magnitude types" head={["Period", "Ms %", "mb %", "Mw %"]} rows={types.map((t) => [t.era, t.surface, t.body, t.moment])} />
      </Panel>
      <DataTable
        summary="Table: yearly counts"
        head={["Year", "2.5+", "4+", "5+", "6+", "7+"]}
        rows={[...ANNUAL].reverse().map((y) => [y.year, y.m25.toLocaleString("en-US"), y.m4.toLocaleString("en-US"), y.m5.toLocaleString("en-US"), y.m6, y.m7])}
      />
    </VizShell>
  );
}
