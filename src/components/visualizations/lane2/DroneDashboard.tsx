"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ALTITUDE, CITIES, HOURS, MONTHS, RETRIEVED, STATES, TOTAL, YEARS } from "@/data/lane2/drone-sightings.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const year = (y: number) => YEARS.find((r) => r.year === y)!.count;
const count = (v: unknown) => Number(v).toLocaleString("en-US");
const month = (key: string) => new Date(`${key}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" });
const hourName = (h: number) => `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? "a.m." : "p.m."}`;

type Range = "all" | "recent";
type Place = "states" | "cities";
type View = "time" | "height";

export default function DroneDashboard() {
  const [range, setRange] = useState<Range>("all");
  const [place, setPlace] = useState<Place>("states");
  const [view, setView] = useState<View>("time");

  const months = range === "recent" ? MONTHS.slice(-24) : MONTHS;
  const places: { name: string; before: number | null; after: number }[] = place === "states"
    ? STATES.map((s) => ({ name: s.state === "District of Columbia" ? "D.C." : s.state, before: s.fy2025, after: s.fy2026 }))
    : CITIES.map((c) => ({ name: c.city, before: null, after: c.count }));

  return (
    <VizShell
      slug="l2-drones"
      title="Drone sightings reported to the FAA"
      deck={`Reports by month, ${month(TOTAL.first)} to ${month(TOTAL.last)}.`}
      source={`Source: FAA UAS sighting reports. Reports are not confirmed drones. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Fiscal 2026", value: count(year(2026)), note: "reports" },
          { label: "Fiscal 2025", value: count(year(2025)), note: "reports" },
          { label: "Fiscal 2021", value: count(year(2021)), note: "the peak year" },
          { label: "Middle altitude", value: `${count(ALTITUDE.median)} ft`, note: "of the reporting aircraft" },
        ]}
      />
      <Panel
        title="Reports by month"
        subtitle="Sighting reports, after removing repeats"
        controls={<Segmented label="Months" options={[{ value: "all", label: "Since 2019" }, { value: "recent", label: "Last 24" }]} value={range} onChange={setRange} />}
      >
        <Chart height={220}>
          <BarChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} tickFormatter={month} />
            <YAxis {...AXIS} width={38} />
            <Tooltip {...TOOLTIP} formatter={count} labelFormatter={(k) => month(String(k))} />
            <Bar dataKey="count" name="Reports" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title={view === "time" ? "Time of day" : "Reported altitude"}
        subtitle={view === "time" ? "Reports by local hour, all years" : "Altitude of the reporting aircraft, all years"}
        controls={<Segmented label="Show" options={[{ value: "time", label: "Hour" }, { value: "height", label: "Altitude" }]} value={view} onChange={setView} />}
      >
        <Chart height={220}>
          {view === "time" ? (
            <BarChart data={HOURS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="hour" {...AXIS} tickFormatter={hourName} />
              <YAxis {...AXIS} width={44} />
              <Tooltip {...TOOLTIP} formatter={count} labelFormatter={(k) => hourName(Number(k))} />
              <Bar dataKey="count" name="Reports" fill={SERIES[1]} isAnimationActive={false} />
            </BarChart>
          ) : (
            <BarChart data={ALTITUDE.bands} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} />
              <YAxis type="category" dataKey="band" {...AXIS} width={104} interval={0} />
              <Tooltip {...TOOLTIP} formatter={count} />
              <Bar dataKey="count" name="Reports" fill={SERIES[2]} isAnimationActive={false} />
            </BarChart>
          )}
        </Chart>
      </Panel>
      <Panel
        title="Where"
        subtitle={place === "states" ? "Top states by fiscal 2026 reports" : "City named in the report, fiscal 2026"}
        legend={place === "states" ? [{ label: "Fiscal 2025", color: SERIES[0] }, { label: "Fiscal 2026", color: SERIES[5] }] : undefined}
        controls={<Segmented label="Place" options={[{ value: "states", label: "States" }, { value: "cities", label: "Cities" }]} value={place} onChange={setPlace} />}
      >
        <Chart height={320}>
          <BarChart data={places} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} />
            <YAxis type="category" dataKey="name" {...AXIS} width={96} interval={0} />
            <Tooltip {...TOOLTIP} formatter={count} />
            {place === "states" && <Bar dataKey="before" name="Fiscal 2025" fill={SERIES[0]} isAnimationActive={false} />}
            <Bar dataKey="after" name="Fiscal 2026" fill={SERIES[5]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="By fiscal year" subtitle="October to September">
        <Chart height={190}>
          <BarChart data={YEARS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} />
            <Tooltip {...TOOLTIP} formatter={count} />
            <Bar dataKey="count" name="Reports" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable summary="Every month" head={["Month", "Reports"]} rows={[...MONTHS].reverse().map((m) => [month(m.month), count(m.count)])} />
    </VizShell>
  );
}
