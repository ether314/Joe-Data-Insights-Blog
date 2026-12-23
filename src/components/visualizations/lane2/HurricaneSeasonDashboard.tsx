"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { FIRST_YEAR, LAST_YEAR, RETRIEVED, STORMS } from "@/data/lane2/hurricane-season.data";
import { between, dateText, days, LEVELS, median, MONTH_NAMES, pct, YEARS, type Level } from "@/data/lane2/hurricane-stats";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const COLOR: Record<Level, string> = { named: SERIES[0], hurricane: SERIES[1], major: SERIES[2] };
const two = (n: number) => String(n).padStart(2, "0");
/** Ten-day slices of May to December. */
const BINS = [5, 6, 7, 8, 9, 10, 11, 12].flatMap((m) =>
  [["01", "10"], ["11", "20"], ["21", "31"]].map(([a, b]) => ({ from: `${two(m)}-${a}`, to: `${two(m)}-${b}`, label: `${MONTH_NAMES[m - 1].slice(0, 3)} ${Number(a)}` })),
);
const YEAR_LIST = Array.from({ length: YEARS }, (_, i) => FIRST_YEAR + i);

export default function HurricaneSeasonDashboard() {
  const [level, setLevel] = useState<Level>("major");
  const [yearLevel, setYearLevel] = useState<Level>("named");
  const [span, setSpan] = useState<"count" | "share">("count");

  const bins = BINS.map((b) => ({ label: b.label, count: between(level, b.from, b.to) }));
  const curve = BINS.map((b) => ({ label: b.label, ...Object.fromEntries(LEVELS.map((l) => [l.id, pct(between(l.id, "01-01", b.to), days(l.id).length)])) }));
  const annual = YEAR_LIST.map((year) => ({ year, count: days(yearLevel, STORMS.filter((s) => s.year === year)).length }));
  const periods = [[1966, 1985], [1986, 2005], [2006, 2025]].map(([a, b]) => {
    const storms = STORMS.filter((s) => s.year >= a && s.year <= b);
    return {
      label: `${a}–${b}`,
      ...Object.fromEntries(
        LEVELS.map((l) => [l.id, span === "count" ? Math.round((10 * days(l.id, storms).length) / (b - a + 1)) / 10 : pct(between(l.id, "08-20", "09-30", storms), days(l.id, storms).length)]),
      ),
    };
  });
  const legend = LEVELS.map((l) => ({ label: l.label, color: COLOR[l.id] }));
  const share = (l: Level) => `${pct(between(l, "08-20", "09-30"), days(l).length)}%`;

  return (
    <VizShell
      slug="l2-hurricane-season"
      title="When Atlantic storms reach full strength"
      deck={`Every named storm from ${FIRST_YEAR} to ${LAST_YEAR}, by the date it first reached each strength.`}
      source={`Source: National Hurricane Center HURDAT2. Named storms reached 34 knots (named or not), hurricanes 64, major hurricanes 96; the groups are nested. Basin-wide storms, not landfalls. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Major, Aug 20–Sep 30", value: share("major"), note: `of ${days("major").length}` },
          { label: "Named, Aug 20–Sep 30", value: share("named"), note: `of ${days("named").length}` },
          { label: "Middle date, major", value: dateText(median("major")), note: "half before, half after" },
          { label: "Seasons", value: String(YEARS), note: `${FIRST_YEAR}–${LAST_YEAR}` },
        ]}
      />
      <Panel title="Through the year, ten days at a time" subtitle="Storms first reaching the strength, May to December" controls={<Segmented label="Strength" options={LEVELS.map((l) => ({ value: l.id, label: l.label }))} value={level} onChange={setLevel} />}>
        <Chart height={270}>
          <BarChart data={bins} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={36} allowDecimals={false} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="count" name="Storms" fill={COLOR[level]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Share of the year's storms so far" subtitle="Cumulative percent by date" legend={legend}>
        <Chart height={260}>
          <LineChart data={curve} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} unit="%" domain={[0, 100]} />
            <Tooltip {...TOOLTIP} />
            {LEVELS.map((l) => <Line key={l.id} dataKey={l.id} name={l.label} stroke={COLOR[l.id]} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Season by season" controls={<Segmented label="Strength" options={LEVELS.map((l) => ({ value: l.id, label: l.label }))} value={yearLevel} onChange={setYearLevel} />}>
        <Chart height={260}>
          <BarChart data={annual} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={36} allowDecimals={false} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="count" name="Storms" fill={COLOR[yearLevel]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Twenty-year periods"
        subtitle={span === "count" ? "Average storms per season" : "Percent first reaching the strength between August 20 and September 30"}
        controls={<Segmented label="Show" options={[{ value: "count", label: "Storms per season" }, { value: "share", label: "Share in the late-summer window" }]} value={span} onChange={setSpan} />}
        legend={legend}
      >
        <Chart height={240}>
          <BarChart data={periods} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            {LEVELS.map((l) => <Bar key={l.id} dataKey={l.id} name={l.label} fill={COLOR[l.id]} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Storms by month as a table"
        head={["Month", ...LEVELS.map((l) => l.label)]}
        rows={MONTH_NAMES.map((name, i) => [name, ...LEVELS.map((l) => String(between(l.id, `${two(i + 1)}-01`, `${two(i + 1)}-31`)))])}
      />
    </VizShell>
  );
}
