"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, GLOBAL, GROWTH, MONTHLY, RETRIEVED } from "@/data/lane2/co2.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const latest = MONTHLY[MONTHLY.length - 1];
const YEAR = latest.year;
const peak = MONTHLY.reduce((a, b) => (b.ppm > a.ppm ? b : a));
const lastAnnual = ANNUAL[ANNUAL.length - 1];
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const RECENT = [YEAR - 2, YEAR - 1, YEAR];
const COLORS = [SERIES[3], SERIES[1], SERIES[0]];
const DECADES = [1960, 1970, 1980, 1990, 2000, 2010, 2020];
const ppm = (v: unknown) => `${v} ppm`;
const at = (year: number, month: number) => MONTHLY.find((m) => m.year === year && m.month === month)?.ppm ?? null;

export default function Co2Dashboard() {
  const [from, setFrom] = useState<"1958" | "2000" | "2015">("1958");
  const [line, setLine] = useState<"both" | "trend">("both");
  const [since, setSince] = useState<"1959" | "1990">("1959");
  const [cycle, setCycle] = useState<"level" | "change">("level");
  const months = MONTHLY.filter((m) => m.year >= Number(from)).map((m) => ({ ...m, t: m.year + (m.month - 0.5) / 12 }));
  const growth = GROWTH.filter((r) => r.year >= Number(since));
  const decades = DECADES.map((d) => {
    const v = GROWTH.filter((r) => r.year >= d && r.year < d + 10);
    return { name: d === 2020 ? "2020+" : `${d}s`, rate: Math.round((100 * v.reduce((s, r) => s + r.ppm, 0)) / v.length) / 100 };
  });
  const seasons = SHORT.map((label, i) => ({
    month: label,
    ...Object.fromEntries(
      RECENT.map((y) => {
        const now = at(y, i + 1);
        const before = at(y - 1, i + 1);
        return [String(y), cycle === "level" ? now : now === null || before === null ? null : Math.round((now - before) * 100) / 100];
      }),
    ),
  }));

  return (
    <VizShell
      slug="l2-co2"
      title="Carbon dioxide in the air"
      deck={`Mauna Loa, ${SHORT[MONTHLY[0].month - 1]} ${MONTHLY[0].year} to ${SHORT[latest.month - 1]} ${YEAR}.`}
      source={`Data: NOAA Global Monitoring Laboratory and Scripps Institution of Oceanography. Recent values are preliminary. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Highest month", value: `${peak.ppm} ppm`, note: `${SHORT[peak.month - 1]} ${peak.year}` },
          { label: "Latest month", value: `${latest.ppm} ppm`, note: `${SHORT[latest.month - 1]} ${YEAR}` },
          { label: `Annual average, ${lastAnnual.year}`, value: `${lastAnnual.ppm} ppm`, note: "Mauna Loa" },
          { label: `Yearly rise, 2020–${lastAnnual.year}`, value: `${decades[decades.length - 1].rate} ppm`, note: `average; 1960s: ${decades[0].rate}` },
        ]}
      />
      <Panel
        title="Monthly level"
        subtitle="Parts per million"
        controls={
          <>
            <Segmented label="From" options={[{ value: "1958", label: "1958" }, { value: "2000", label: "2000" }, { value: "2015", label: "2015" }]} value={from} onChange={setFrom} />
            <Segmented label="Show" options={[{ value: "both", label: "Monthly and trend" }, { value: "trend", label: "Season removed" }]} value={line} onChange={setLine} />
          </>
        }
        legend={[...(line === "both" ? [{ label: "Monthly mean", color: SERIES[1] }] : []), { label: "Seasonal cycle removed", color: SERIES[0] }]}
      >
        <Chart height={260}>
          <LineChart data={months} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="t" type="number" domain={["dataMin", "dataMax"]} {...AXIS} ticks={from === "1958" ? [1960, 1975, 1990, 2005, 2020] : from === "2000" ? [2005, 2010, 2015, 2020, 2025] : [2017, 2020, 2023, 2026]} tickFormatter={(t) => String(Math.floor(t))} />
            <YAxis {...AXIS} width={36} domain={["auto", "auto"]} />
            <Tooltip {...TOOLTIP} formatter={ppm} labelFormatter={(t) => `${SHORT[Math.floor((Number(t) % 1) * 12)]} ${Math.floor(Number(t))}`} />
            {line === "both" && <Line dataKey="ppm" name="Monthly mean" stroke={SERIES[1]} strokeWidth={1.5} dot={false} isAnimationActive={false} />}
            <Line dataKey="trend" name="Seasonal cycle removed" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="How much each year added"
        subtitle="Change from January 1 to December 31, seasonal cycle removed, ppm"
        controls={<Segmented label="From" options={[{ value: "1959", label: "1959" }, { value: "1990", label: "1990" }]} value={since} onChange={setSince} />}
      >
        <Chart height={220}>
          <BarChart data={growth} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={32} domain={[0, 4]} ticks={[0, 1, 2, 3, 4]} />
            <Tooltip {...TOOLTIP} formatter={ppm} />
            <Bar dataKey="ppm" name="Increase" fill={SERIES[1]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Average yearly increase by decade" subtitle={`Parts per million per year; the 2020s run to ${GROWTH[GROWTH.length - 1].year}`}>
        <Chart height={210}>
          <BarChart data={decades} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="name" {...AXIS} />
            <YAxis {...AXIS} width={32} domain={[0, 3]} ticks={[0, 1, 2, 3]} />
            <Tooltip {...TOOLTIP} formatter={ppm} />
            <Bar dataKey="rate" name="Average increase" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="The seasonal cycle"
        subtitle={cycle === "level" ? "Monthly mean, ppm" : "Change from the same month a year earlier, ppm"}
        controls={<Segmented label="Show" options={[{ value: "level", label: "Level" }, { value: "change", label: "Change on a year ago" }]} value={cycle} onChange={setCycle} />}
        legend={RECENT.map((y, i) => ({ label: String(y), color: COLORS[i] }))}
      >
        <Chart height={230}>
          <LineChart data={seasons} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} interval={1} />
            <YAxis {...AXIS} width={36} domain={cycle === "level" ? ["auto", "auto"] : [0, "auto"]} />
            <Tooltip {...TOOLTIP} formatter={ppm} />
            {RECENT.map((y, i) => <Line key={y} dataKey={String(y)} name={String(y)} stroke={COLORS[i]} strokeWidth={2} dot={{ r: 2 }} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Annual carbon dioxide at Mauna Loa and globally (ppm)"
        head={["Year", "Mauna Loa average", "Increase in year", "Global average"]}
        rows={[...ANNUAL].reverse().map((r) => [String(r.year), String(r.ppm), String(GROWTH.find((g) => g.year === r.year)?.ppm ?? ""), String(GLOBAL.find((g) => g.year === r.year)?.ppm ?? "not available")])}
      />
    </VizShell>
  );
}
