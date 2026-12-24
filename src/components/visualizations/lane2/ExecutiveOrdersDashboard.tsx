"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { CURVE, LAST_SIGNED, MONTHS, RETRIEVED, TERMS, WINDOW_DAYS, YEARS } from "@/data/lane2/executive-orders.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const now = TERMS[TERMS.length - 1];
const thisYear = YEARS[YEARS.length - 1];
const lastYear = YEARS[YEARS.length - 2];
const surname = (name: string) => (name.includes("Biden") ? "Biden" : name.split(" ").pop()!);
const label = (t: (typeof TERMS)[number]) => `${surname(t.president)} ${t.start}`;
const whole = (v: unknown) => Math.round(Number(v)).toLocaleString("en-US");
const sameDate = new Date(`${LAST_SIGNED}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

type YearMode = "full" | "same";
type TermMode = "byNow" | "firstYear" | "total";
type Compare = "2021" | "2017" | "2009" | "2001";

export default function ExecutiveOrdersDashboard() {
  const [yearMode, setYearMode] = useState<YearMode>("full");
  const [termMode, setTermMode] = useState<TermMode>("byNow");
  const [compare, setCompare] = useState<Compare>("2021");

  const other = TERMS.find((t) => String(t.start) === compare)!;
  const years = YEARS.map((y) => ({ year: y.year, count: yearMode === "full" ? y.count : y.sameDate }));
  const terms = TERMS.filter((t) => termMode !== "total" || t !== now).map((t) => ({ term: String(t.start), count: t[termMode] }));
  if (termMode === "total") terms.push({ term: "2025*", count: now.total });

  return (
    <VizShell
      slug="l2-orders"
      title="Counting executive orders"
      deck={`Orders signed by each president, through ${sameDate}, ${thisYear.year}.`}
      source={`Source: Office of the Federal Register. Counts do not measure an order's importance. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "This term", value: whole(now.total), note: `in ${whole(WINDOW_DAYS)} days` },
          { label: `${lastYear.year}`, value: whole(lastYear.count), note: "whole year" },
          { label: `${thisYear.year}`, value: whole(thisYear.count), note: `through ${sameDate}` },
          { label: "Same point, 2021 term", value: whole(TERMS[TERMS.length - 2].byNow), note: TERMS[TERMS.length - 2].president },
        ]}
      />
      <Panel
        title="Running total by day of term"
        subtitle="Orders signed since January 20 of the term's first year"
        legend={[{ label: label(now), color: SERIES[1] }, { label: label(other), color: SERIES[0] }]}
        controls={<Segmented label="Compare with" options={(["2021", "2017", "2009", "2001"] as const).map((v) => ({ value: v, label: label(TERMS.find((t) => String(t.start) === v)!) }))} value={compare} onChange={setCompare} />}
      >
        <Chart height={250}>
          <LineChart data={CURVE} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="day" type="number" domain={[0, 1462]} ticks={[1, 365, 730, 1095, 1460]} tickFormatter={(d: number) => (d === 1 ? "Start" : `Year ${Math.round(d / 365)}`)} {...AXIS} />
            <YAxis {...AXIS} width={34} />
            <Tooltip {...TOOLTIP} formatter={whole} labelFormatter={(d) => `Day ${d}`} />
            <Line dataKey={`t${now.start}`} name={label(now)} stroke={SERIES[1]} strokeWidth={2.5} dot={false} isAnimationActive={false} />
            <Line dataKey={`t${compare}`} name={label(other)} stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Orders by term"
        subtitle={termMode === "total" ? "Whole term; * the term that began in 2025 is not over" : termMode === "firstYear" ? "First 365 days of each term" : `First ${whole(WINDOW_DAYS)} days of each term`}
        controls={<Segmented label="Span" options={[{ value: "byNow", label: "Same point" }, { value: "firstYear", label: "First year" }, { value: "total", label: "Whole term" }]} value={termMode} onChange={setTermMode} />}
      >
        <Chart height={210}>
          <BarChart data={terms} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="term" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={34} />
            <Tooltip {...TOOLTIP} formatter={whole} labelFormatter={(y) => `Term from ${y}`} />
            <Bar dataKey="count" name="Orders" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Orders by year"
        subtitle={yearMode === "full" ? `Calendar years; ${thisYear.year} runs through ${sameDate}` : `January 1 through ${sameDate} of each year`}
        controls={<Segmented label="Dates" options={[{ value: "full", label: "Whole year" }, { value: "same", label: `Through ${sameDate}` }]} value={yearMode} onChange={setYearMode} />}
      >
        <Chart height={210}>
          <BarChart data={years} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={34} />
            <Tooltip {...TOOLTIP} formatter={whole} />
            <Bar dataKey="count" name="Orders" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Month by month" subtitle={`${lastYear.year} and ${thisYear.year}; the last month is incomplete`}>
        <Chart height={190}>
          <BarChart data={MONTHS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" {...AXIS} tickFormatter={(m: string) => new Date(`${m}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" })} />
            <YAxis {...AXIS} width={34} />
            <Tooltip {...TOOLTIP} formatter={whole} />
            <Bar dataKey="count" name="Orders" fill={SERIES[5]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every term since 1997"
        head={["Term began", "President", `First ${whole(WINDOW_DAYS)} days`, "First year", "Whole term"]}
        rows={[...TERMS].reverse().map((t) => [String(t.start), t.president, whole(t.byNow), whole(t.firstYear), t === now ? "Not over" : whole(t.total)])}
      />
    </VizShell>
  );
}
