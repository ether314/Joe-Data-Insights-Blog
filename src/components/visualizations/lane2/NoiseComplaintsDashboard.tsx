"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ADDRESSES, ANNUAL, BANDS, BY_BOROUGH, BY_CHANNEL, FOCUS_YEAR, LATEST_DATE, RETRIEVED, TOP_ADDRESS, WEEK } from "@/data/lane2/noise-complaints.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, Select, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const BOROUGHS = [
  { value: "BRONX", label: "Bronx" },
  { value: "BROOKLYN", label: "Brooklyn" },
  { value: "MANHATTAN", label: "Manhattan" },
  { value: "QUEENS", label: "Queens" },
  { value: "STATEN ISLAND", label: "Staten Island" },
];
const CHANNELS = [
  { key: "PHONE", label: "Phone", color: SERIES[0] },
  { key: "ONLINE", label: "Online", color: SERIES[1] },
  { key: "MOBILE", label: "Mobile app", color: SERIES[2] },
  { key: "Other", label: "Other or unknown", color: SERIES[3] },
];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const n = (v: number) => v.toLocaleString("en-US");
const PARTIAL = FOCUS_YEAR + 1;
const yearLabel = (year: number) => (year === PARTIAL ? `${year}*` : String(year));
const shade = (t: number) => `rgba(180, 60, 12, ${(0.06 + 0.94 * t).toFixed(3)})`;

function WeekGrid({ grid }: { grid: number[][] }) {
  const [active, setActive] = useState<[number, number]>([6, 23]);
  const max = Math.max(...grid.flat());
  const [d, h] = active;
  return (
    <div>
      <p className="text-xs text-slate-600" aria-live="polite">
        <span className="font-semibold text-slate-900">{DAYS[d]} {String(h).padStart(2, "0")}:00</span>: {n(grid[d][h])} complaints in {FOCUS_YEAR}
      </p>
      <div className="mt-2 grid gap-px" style={{ gridTemplateColumns: "2.2rem repeat(24, minmax(0, 1fr))" }}>
        {grid.map((row, day) => (
          <div key={DAYS[day]} className="contents">
            <span className="text-[10px] leading-5 text-slate-600">{DAYS[day]}</span>
            {row.map((value, hour) => (
              <button
                key={hour}
                type="button"
                aria-label={`${DAYS[day]} ${hour}:00, ${value} complaints`}
                onMouseEnter={() => setActive([day, hour])}
                onFocus={() => setActive([day, hour])}
                onClick={() => setActive([day, hour])}
                className={`h-5 rounded-[2px] ${day === d && hour === h ? "ring-2 ring-slate-900" : ""}`}
                style={{ background: shade(value / max) }}
              />
            ))}
          </div>
        ))}
        <span />
        {Array.from({ length: 24 }, (_, hour) => (
          <span key={hour} className="text-center text-[9px] text-slate-500">{hour % 6 === 0 ? hour : ""}</span>
        ))}
      </div>
    </div>
  );
}

export default function NoiseComplaintsDashboard() {
  const [view, setView] = useState<"all" | "withoutTop">("all");
  const [year, setYear] = useState(String(FOCUS_YEAR));
  const [channelMode, setChannelMode] = useState<"count" | "share">("count");
  const [bandMeasure, setBandMeasure] = useState<"addresses" | "complaints">("complaints");

  const annual = ANNUAL.map((a) => ({ year: yearLabel(a.year), rest: a.total - a.top1, top: view === "all" ? a.top1 : 0 }));
  const boroughs = BOROUGHS.map((b) => ({
    borough: b.label,
    all: BY_BOROUGH.all.find((r) => r.year === Number(year))![b.value],
    withoutTop: BY_BOROUGH.withoutTop.find((r) => r.year === Number(year))![b.value],
  }));
  const channels = BY_CHANNEL[view].map((row) => {
    const total = CHANNELS.reduce((s, c) => s + row[c.key], 0);
    const out: Record<string, number | string> = { year: yearLabel(row.year) };
    for (const c of CHANNELS) out[c.key] = channelMode === "share" ? Math.round((1000 * row[c.key]) / total) / 10 : row[c.key];
    return out;
  });
  const focus = ANNUAL.find((a) => a.year === FOCUS_YEAR)!;
  const toggle = (
    <Segmented label="Biggest address" options={[{ value: "all", label: "Included" }, { value: "withoutTop", label: "Removed" }]} value={view} onChange={setView} />
  );

  return (
    <VizShell
      slug="l2-noise-complaints"
      title="What one address can do"
      deck={`New York City 311 noise complaints, 2010 to ${LATEST_DATE}. Remove each year's busiest address and compare.`}
      source={`Source: NYC Open Data, 311 Service Requests. Retrieved ${RETRIEVED}. A complaint is a report, not a sound measurement. *${PARTIAL} is a partial year.`}
    >
      <Stats
        items={[
          { label: `Complaints in ${FOCUS_YEAR}`, value: compact(focus.total), note: "highest since records begin in 2010" },
          { label: "At one address", value: compact(TOP_ADDRESS.complaints), note: `${Math.round((1000 * focus.top1) / focus.total) / 10}% of the year` },
          { label: "Addresses named", value: compact(ADDRESSES.total), note: `${compact(ADDRESSES.once)} only once` },
          { label: "Busiest 1% of addresses", value: `${Math.round((1000 * ADDRESSES.top1.complaints) / ADDRESSES.located) / 10}%`, note: "of located complaints" },
        ]}
      />
      <Panel
        title="Noise complaints per year"
        controls={toggle}
        legend={[{ label: "All other addresses", color: SERIES[0] }, ...(view === "all" ? [{ label: "That year's busiest address", color: SERIES[1] }] : [])]}
      >
        <Chart>
          <BarChart data={annual} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={8} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
            <Bar dataKey="rest" name="All other addresses" stackId="a" fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="top" name="Busiest address" stackId="a" fill={SERIES[1]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title={`The week, hour by hour, ${FOCUS_YEAR}`} subtitle="Darker means more complaints. Point at or tab to a cell." controls={toggle}>
        <WeekGrid grid={WEEK[view]} />
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="By borough"
          controls={<Select label="Year" options={ANNUAL.map((a) => ({ value: String(a.year), label: yearLabel(a.year) }))} value={year} onChange={setYear} />}
          legend={[{ label: "All complaints", color: SERIES[0] }, { label: "Busiest address removed", color: SERIES[2] }]}
        >
          <Chart height={260}>
            <BarChart data={boroughs} layout="vertical" margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} tickFormatter={compact} />
              <YAxis type="category" dataKey="borough" {...AXIS} width={80} />
              <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
              <Bar dataKey="all" name="All complaints" fill={SERIES[0]} radius={[0, 3, 3, 0]} isAnimationActive={false} />
              <Bar dataKey="withoutTop" name="Busiest address removed" fill={SERIES[2]} radius={[0, 3, 3, 0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title={`Addresses grouped by complaint count, ${FOCUS_YEAR}`}
          controls={<Segmented label="Count" options={[{ value: "complaints", label: "Complaints" }, { value: "addresses", label: "Addresses" }]} value={bandMeasure} onChange={setBandMeasure} />}
        >
          <Chart height={260}>
            <BarChart data={BANDS} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="label" {...AXIS} interval={0} />
              <YAxis {...AXIS} width={44} tickFormatter={compact} />
              <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
              <Bar dataKey={bandMeasure} name={bandMeasure === "complaints" ? "Complaints" : "Addresses"} fill={SERIES[0]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <Panel
        title="How complaints arrive"
        controls={
          <>
            <Segmented label="Show" options={[{ value: "count", label: "Count" }, { value: "share", label: "Share" }]} value={channelMode} onChange={setChannelMode} />
            {toggle}
          </>
        }
        legend={CHANNELS}
      >
        <Chart height={280}>
          <AreaChart data={channels} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={8} />
            <YAxis {...AXIS} width={44} tickFormatter={channelMode === "share" ? (v: number) => `${v}%` : compact} domain={channelMode === "share" ? [0, 100] : [0, "auto"]} allowDataOverflow />
            <Tooltip {...TOOLTIP} formatter={(v) => (channelMode === "share" ? `${v}%` : n(Number(v)))} />
            {CHANNELS.map((c) => (
              <Area key={c.key} dataKey={c.key} name={c.label} stackId="c" stroke={c.color} fill={c.color} fillOpacity={0.8} isAnimationActive={false} />
            ))}
          </AreaChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Yearly totals as a table"
        head={["Year", "All complaints", "Busiest address", "Without it", "Ten busiest"]}
        rows={ANNUAL.map((a) => [yearLabel(a.year), n(a.total), n(a.top1), n(a.total - a.top1), n(a.top10)])}
      />
    </VizShell>
  );
}
