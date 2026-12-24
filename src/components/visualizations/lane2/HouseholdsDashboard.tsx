"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ADULTS, AVERAGE, RETRIEVED, SIZES, TYPES } from "@/data/lane2/households.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const first = AVERAGE[0];
const last = AVERAGE[AVERAGE.length - 1];
const sizeLast = SIZES[SIZES.length - 1];
const adultLast = ADULTS[ADULTS.length - 1];
const share = (part: number, whole: number) => Math.round((1000 * part) / whole) / 10;
const SIZE_KEYS = [
  { key: "one", label: "One", color: "#bcd7f7" },
  { key: "two", label: "Two", color: "#86b7ee" },
  { key: "three", label: "Three", color: "#4b93e6" },
  { key: "four", label: "Four", color: "#2470c8" },
  { key: "more", label: "Five or more", color: "#124381" },
] as const;
const TYPE_KEYS = [
  { key: "married", label: "Married couples", color: SERIES[0] },
  { key: "otherFamily", label: "Other families", color: SERIES[1] },
  { key: "menNonfamily", label: "Nonfamily, male", color: SERIES[2] },
  { key: "womenNonfamily", label: "Nonfamily, female", color: SERIES[3] },
] as const;
const ARRANGEMENTS = [
  { key: "spouse", label: "With a spouse", color: SERIES[0] },
  { key: "alone", label: "Alone", color: SERIES[1] },
  { key: "parent", label: "Child of householder", color: SERIES[2] },
  { key: "partner", label: "With a partner", color: SERIES[3] },
] as const;

export default function HouseholdsDashboard() {
  const [who, setWho] = useState<"all" | "split">("all");
  const [sizeMode, setSizeMode] = useState<"share" | "count">("share");
  const [typeMode, setTypeMode] = useState<"share" | "count">("share");
  const [view, setView] = useState<"adults" | "alone">("adults");
  const average = AVERAGE.map((r) => ({ year: r.year, people: r.people, children: r.children, adults: r.adults }));
  const sizes = SIZES.map((r) => {
    const v = { one: r.one, two: r.two, three: r.three, four: r.four, more: r.five + r.six + r.sevenPlus };
    return { year: r.year, ...(sizeMode === "count" ? v : Object.fromEntries(Object.entries(v).map(([k, n]) => [k, share(n, r.households)]))) };
  });
  const types = TYPES.map((r) => ({
    year: r.year,
    ...Object.fromEntries(TYPE_KEYS.map((t) => [t.key, typeMode === "count" ? r[t.key] : share(r[t.key], r.households)])),
  }));
  const alone = ADULTS.flatMap((a) => {
    const s = SIZES.find((r) => r.year === a.year);
    return s ? [{ year: a.year, adults: a.alone, homes: share(s.one, s.households) }] : [];
  });
  // Count views are in thousands of households.
  const households = (v: number) => compact(v * 1000);

  return (
    <VizShell
      slug="l2-households"
      title="How American households have shrunk"
      deck={`Size and make-up of U.S. households, ${first.year}–${last.year}.`}
      source={`Source: U.S. Census Bureau historical household tables HH-1, HH-4, HH-6 and living arrangements table AD-3. 1940 is from the census and later years are survey estimates; 2025–2026 reflect new population methods. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `People per household, ${last.year}`, value: last.people.toFixed(2), note: "lowest in the series" },
          { label: `People per household, ${first.year}`, value: first.people.toFixed(2), note: "first year" },
          { label: `One-person homes, ${sizeLast.year}`, value: `${share(sizeLast.one, sizeLast.households)}%`, note: "of households" },
          { label: `Adults living alone, ${adultLast.year}`, value: `${adultLast.alone}%`, note: "of adults" },
        ]}
      />
      <Panel
        title="Average people per household"
        subtitle={who === "all" ? "All ages" : "Split by age"}
        controls={<Segmented label="Show" options={[{ value: "all", label: "Everyone" }, { value: "split", label: "Adults and children" }]} value={who} onChange={setWho} />}
        legend={who === "all" ? undefined : [{ label: "18 and older", color: SERIES[0] }, { label: "Under 18", color: SERIES[1] }]}
      >
        <Chart height={270}>
          <LineChart data={average} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={[first.year, last.year]} ticks={[1940, 1960, 1980, 2000, 2026]} {...AXIS} />
            <YAxis {...AXIS} width={36} domain={[0, 4]} />
            <Tooltip {...TOOLTIP} />
            {who === "all" && <Line dataKey="people" name="People" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />}
            {who === "split" && <Line dataKey="adults" name="18 and older" stroke={SERIES[0]} strokeWidth={2} dot={false} connectNulls isAnimationActive={false} />}
            {who === "split" && <Line dataKey="children" name="Under 18" stroke={SERIES[1]} strokeWidth={2} dot={false} connectNulls isAnimationActive={false} />}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Households by number of people"
        subtitle={sizeMode === "share" ? "Percent of households" : "Number of households"}
        controls={<Segmented label="Show" options={[{ value: "share", label: "Percent" }, { value: "count", label: "Households" }]} value={sizeMode} onChange={setSizeMode} />}
        legend={SIZE_KEYS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <BarChart data={sizes} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={20} />
            <YAxis {...AXIS} width={44} domain={sizeMode === "share" ? [0, 100] : [0, "auto"]} allowDataOverflow={sizeMode === "share"} tickFormatter={sizeMode === "count" ? households : undefined} />
            <Tooltip {...TOOLTIP} formatter={sizeMode === "count" ? (v) => households(Number(v)) : undefined} />
            {SIZE_KEYS.map((s) => <Bar key={s.key} dataKey={s.key} name={s.label} stackId="s" fill={s.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Types of household"
        subtitle={typeMode === "share" ? "Percent of households" : "Number of households"}
        controls={<Segmented label="Show" options={[{ value: "share", label: "Percent" }, { value: "count", label: "Households" }]} value={typeMode} onChange={setTypeMode} />}
        legend={TYPE_KEYS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={260}>
          <LineChart data={types} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={[first.year, last.year]} ticks={[1940, 1960, 1980, 2000, 2026]} {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={typeMode === "count" ? households : undefined} />
            <Tooltip {...TOOLTIP} formatter={typeMode === "count" ? (v) => households(Number(v)) : undefined} />
            {TYPE_KEYS.map((t) => <Line key={t.key} dataKey={t.key} name={t.label} stroke={t.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title={view === "adults" ? "How adults live" : "Living alone, counted two ways"}
        subtitle={view === "adults" ? `Percent of people 18 and over, to ${adultLast.year}` : "Percent of households with one person, and percent of adults living alone"}
        controls={<Segmented label="View" options={[{ value: "adults", label: "Arrangements" }, { value: "alone", label: "Homes vs adults" }]} value={view} onChange={setView} />}
        legend={view === "adults" ? ARRANGEMENTS.map(({ label, color }) => ({ label, color })) : [{ label: "Share of households", color: SERIES[0] }, { label: "Share of adults", color: SERIES[1] }]}
      >
        <Chart height={260}>
          {view === "adults" ? (
            <LineChart data={ADULTS} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} minTickGap={20} />
              <YAxis {...AXIS} width={36} />
              <Tooltip {...TOOLTIP} />
              {ARRANGEMENTS.map((a) => <Line key={a.key} dataKey={a.key} name={a.label} stroke={a.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
            </LineChart>
          ) : (
            <LineChart data={alone} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} minTickGap={20} />
              <YAxis {...AXIS} width={36} domain={[0, "auto"]} />
              <Tooltip {...TOOLTIP} />
              <Line dataKey="homes" name="Share of households" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line dataKey="adults" name="Share of adults" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          )}
        </Chart>
      </Panel>
      <DataTable
        summary="Average household size by year"
        head={["Year", "People", "Under 18", "18 and older"]}
        rows={[...AVERAGE].reverse().map((r) => [String(r.year), r.people.toFixed(2), r.children === null ? "not given" : r.children.toFixed(2), r.adults === null ? "not given" : r.adults.toFixed(2)])}
      />
    </VizShell>
  );
}
