"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { BUSIEST, change, inYear, LAST, MONTHS, thanksgiving, toDate, total, WEEKDAYS, weekdayAverage, YEAR, YEARS } from "@/data/lane2/screenings";
import { RETRIEVED } from "@/data/lane2/screenings.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const full = (v: unknown) => Number(v).toLocaleString("en-US");
const millions = (v: number) => `${(v / 1e6).toFixed(1)}M`;
const signed = (v: number) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`;
const COMPARE = [2019, YEAR - 1, YEAR];
const COLORS = [SERIES[3], SERIES[1], SERIES[0]];

/** Seven-day average by calendar date, for one year. */
function smoothed(year: number) {
  const rows = inYear(year);
  return new Map(rows.slice(6).map(([d], i) => [d.slice(5), Math.round(rows.slice(i, i + 7).reduce((s, [, v]) => s + v, 0) / 7)]));
}
const LINES = COMPARE.map(smoothed);
const DAILY = inYear(2025).map(([d], i) => ({ i, day: d.slice(5), ...Object.fromEntries(COMPARE.map((y, k) => [String(y), LINES[k].get(d.slice(5)) ?? null])) }));
const STARTS = DAILY.filter((r) => r.day.endsWith("-01")).map((r) => r.i);

export default function ScreeningsDashboard() {
  const [show, setShow] = useState<"two" | "three">("two");
  const [basis, setBasis] = useState<"todate" | "full">("todate");
  const [holiday, setHoliday] = useState<"sunday" | "wednesday" | "thursday">("sunday");
  const years = show === "two" ? COMPARE.slice(1) : COMPARE;
  const yearly = (basis === "todate" ? YEARS : YEARS.slice(0, -1)).map((y) => ({ year: y, screened: basis === "todate" ? toDate(y) : total(y) }));
  const monthly = MONTHS.map((m) => ({ month: SHORT[m.month - 1], pct: Math.round(change(m.now, m.before) * 10) / 10 }));
  const thanks = YEARS.map(thanksgiving);
  const week = WEEKDAYS.map((name, i) => ({ day: name.slice(0, 3), ...Object.fromEntries(COMPARE.map((y) => [String(y), Math.round(weekdayAverage(y, i))])) }));

  return (
    <VizShell
      slug="l2-screenings"
      title="People screened at U.S. airports"
      deck={`Daily checkpoint counts, January 2019 to ${LAST}.`}
      source={`Source: Transportation Security Administration. A screening is not a unique traveler. Archived years include Known Crewmembers; ${YEAR} figures may be updated. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `${YEAR} to date`, value: millions(toDate(YEAR)), note: `through ${LAST}` },
          { label: "Change on a year earlier", value: signed(change(toDate(YEAR), toDate(YEAR - 1))), note: "same calendar dates" },
          { label: "Against 2019", value: signed(change(toDate(YEAR), toDate(2019))), note: "same calendar dates" },
          { label: "Busiest day", value: millions(BUSIEST[0][1]), note: BUSIEST[0][0] },
        ]}
      />
      <Panel
        title="Daily screenings, seven-day average"
        subtitle="People a day, by calendar date"
        controls={<Segmented label="Years" options={[{ value: "two", label: `${YEAR - 1} and ${YEAR}` }, { value: "three", label: "Add 2019" }]} value={show} onChange={setShow} />}
        legend={years.map((y) => ({ label: String(y), color: COLORS[COMPARE.indexOf(y)] }))}
      >
        <Chart height={250}>
          <LineChart data={DAILY} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="i" type="number" domain={[0, DAILY.length - 1]} {...AXIS} ticks={STARTS.filter((_, i) => i % 2 === 0)} tickFormatter={(i) => SHORT[Number(DAILY[i]?.day.slice(0, 2)) - 1] ?? ""} />
            <YAxis {...AXIS} width={40} domain={["auto", "auto"]} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={full} labelFormatter={(i) => DAILY[Number(i)]?.day ?? ""} />
            {years.map((y) => <Line key={y} dataKey={String(y)} name={String(y)} stroke={COLORS[COMPARE.indexOf(y)]} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title={`Change by month, ${YEAR} against ${YEAR - 1}`} subtitle={`Percent; December runs through ${LAST}`}>
        <Chart height={210}>
          <BarChart data={monthly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} interval={1} />
            <YAxis {...AXIS} width={36} domain={[-6, 4]} ticks={[-6, -3, 0, 3]} tickFormatter={(v) => `${v}%`} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <ReferenceLine y={0} stroke="#64748b" />
            <Bar dataKey="pct" name="Change" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Screenings by year"
        subtitle={basis === "todate" ? `January 1 to ${LAST.slice(5)} of each year` : "Complete years only"}
        controls={<Segmented label="Compare" options={[{ value: "todate", label: "Same dates" }, { value: "full", label: "Full years" }]} value={basis} onChange={setBasis} />}
      >
        <Chart height={210}>
          <BarChart data={yearly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={full} />
            <Bar dataKey="screened" name="Screened" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Thanksgiving travel"
        subtitle="People screened on one day"
        controls={<Segmented label="Day" options={[{ value: "sunday", label: "Sunday after" }, { value: "wednesday", label: "Wednesday before" }, { value: "thursday", label: "Thanksgiving" }]} value={holiday} onChange={setHoliday} />}
      >
        <Chart height={210}>
          <BarChart data={thanks} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={full} />
            <Bar dataKey={holiday} name="Screened" fill={SERIES[4]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Average by day of the week" subtitle={`People a day; earlier years are complete, ${YEAR} runs through ${LAST}`} legend={COMPARE.map((y, i) => ({ label: String(y), color: COLORS[i] }))}>
        <Chart height={220}>
          <BarChart data={week} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="day" {...AXIS} />
            <YAxis {...AXIS} width={40} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={full} />
            {COMPARE.map((y, i) => <Bar key={y} dataKey={String(y)} name={String(y)} fill={COLORS[i]} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Ten busiest days since 2019"
        head={["Date", "People screened"]}
        rows={BUSIEST.map(([d, v]) => [d, full(v)])}
      />
    </VizShell>
  );
}
