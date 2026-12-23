"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, Scatter, ScatterChart, XAxis, YAxis } from "recharts";
import { Tooltip as ScatterTooltip } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { AWARDS, RETRIEVED } from "@/data/lane2/nobel-ages.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const SCIENCE = ["Physics", "Chemistry", "Physiology or Medicine"];
const OTHER = ["Literature", "Peace", "Economic Sciences"];
const CATEGORIES = [...SCIENCE, ...OTHER];
/** One color per category, whichever group is shown. */
const COLOR = Object.fromEntries(CATEGORIES.map((c, i) => [c, SERIES[i]]));
const SHORT: Record<string, string> = { "Physiology or Medicine": "Medicine", "Economic Sciences": "Economics" };
const short = (c: string) => SHORT[c] ?? c;
const decade = (year: number) => Math.floor(year / 10) * 10;
const LAST = Math.max(...AWARDS.map((a) => a.year));
const DECADES = [...new Set(AWARDS.map((a) => decade(a.year)))].sort((a, b) => a - b);
const label = (d: number) => (d === decade(LAST) ? `${d}–${String(LAST).slice(2)}` : `${d}s`);
const median = (values: number[]) => {
  if (!values.length) return null;
  const v = [...values].sort((a, b) => a - b);
  return v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2;
};
const medianFor = (categories: string[], d: number) =>
  median(AWARDS.filter((a) => a.age !== null && categories.includes(a.category) && decade(a.year) === d).map((a) => a.age!));

type Point = { year: number; age: number; name: string };

function PointTip({ active, payload }: { active?: boolean; payload?: { payload: Point }[] }) {
  const p = active ? payload?.[0]?.payload : undefined;
  return p ? (
    <div className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 shadow-sm">
      <strong>{p.name}</strong>
      <br />
      {p.year}, age {p.age}
    </div>
  ) : null;
}

export default function NobelAgesDashboard() {
  const [group, setGroup] = useState<"science" | "other">("science");
  const [category, setCategory] = useState("Physics");
  const [measure, setMeasure] = useState<"share" | "count">("share");
  const [scope, setScope] = useState<"all" | "science">("all");

  const shown = group === "science" ? SCIENCE : OTHER;
  const lines = DECADES.map((d) => ({ label: label(d), ...Object.fromEntries(shown.map((c) => [c, medianFor([c], d)])) }));
  const points: Point[] = AWARDS.filter((a) => a.category === category && a.age !== null).map((a) => ({ year: a.year, age: a.age!, name: a.name }));

  const sharing = DECADES.map((d) => {
    const prizes = new Map<string, number>();
    for (const a of AWARDS) if (decade(a.year) === d && SCIENCE.includes(a.category)) prizes.set(`${a.year}|${a.category}`, (prizes.get(`${a.year}|${a.category}`) ?? 0) + 1);
    const values = [...prizes.values()];
    const of = (n: number) => {
      const count = values.filter((v) => v === n).length;
      return measure === "count" ? count : Math.round((1000 * count) / values.length) / 10;
    };
    return { label: label(d), one: of(1), two: of(2), three: of(3) };
  });
  const women = DECADES.map((d) => {
    const people = AWARDS.filter((a) => decade(a.year) === d && a.sex !== "organization" && (scope === "all" || SCIENCE.includes(a.category)));
    return { label: label(d), share: Math.round((1000 * people.filter((a) => a.sex === "female").length) / people.length) / 10 };
  });

  const ramp = [
    { key: "one", label: "One laureate", color: "#9cc3ef" },
    { key: "two", label: "Two", color: "#4a90e2" },
    { key: "three", label: "Three", color: "#14508f" },
  ];
  const now = decade(LAST);

  return (
    <VizShell
      slug="l2-nobel-ages"
      title="Science laureates are getting older"
      deck={`Age at award, 1901–${LAST}.`}
      source={`Source: Nobel Prize API. Age is as of December 10 of the award year; organizations have no age. Economic sciences is not one of the prizes set up by Alfred Nobel's will. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Science median, 1950s", value: String(medianFor(SCIENCE, 1950)), note: "years of age" },
          { label: `Science median, ${label(now)}`, value: String(medianFor(SCIENCE, now)), note: "years of age" },
          { label: "Physics median, 1930s", value: String(medianFor(["Physics"], 1930)), note: "years of age" },
          { label: `Physics median, ${label(now)}`, value: String(medianFor(["Physics"], now)), note: "years of age" },
        ]}
      />
      <Panel
        title="Median age by decade"
        controls={<Segmented label="Prizes" options={[{ value: "science", label: "Sciences" }, { value: "other", label: "Literature, peace, economics" }]} value={group} onChange={setGroup} />}
        legend={shown.map((c) => ({ label: short(c), color: COLOR[c] }))}
      >
        <Chart height={280}>
          <LineChart data={lines} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} minTickGap={8} />
            <YAxis {...AXIS} width={32} domain={[30, 90]} />
            <Tooltip {...TOOLTIP} />
            {shown.map((c) => <Line key={c} dataKey={c} name={short(c)} stroke={COLOR[c]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Every laureate"
        subtitle="One dot per award to a person: year across, age up"
        controls={<Segmented label="Prize" options={CATEGORIES.map((c) => ({ value: c, label: short(c) }))} value={category} onChange={setCategory} />}
      >
        <Chart height={320}>
          <ScatterChart margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} />
            <XAxis type="number" dataKey="year" {...AXIS} domain={[1900, 2030]} ticks={[1900, 1930, 1960, 1990, 2020]} />
            <YAxis type="number" dataKey="age" {...AXIS} width={32} domain={[10, 100]} />
            <ScatterTooltip content={<PointTip />} />
            <Scatter data={points} fill={COLOR[category]} fillOpacity={0.75} isAnimationActive={false} />
          </ScatterChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="How science prizes are shared"
          controls={<Segmented label="Show" options={[{ value: "share", label: "Percent" }, { value: "count", label: "Number of prizes" }]} value={measure} onChange={setMeasure} />}
          legend={ramp.map(({ label: l, color }) => ({ label: l, color }))}
        >
          <Chart height={260}>
            <BarChart data={sharing} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="label" {...AXIS} minTickGap={1} />
              <YAxis {...AXIS} width={32} domain={measure === "share" ? [0, 100] : [0, 30]} />
              <Tooltip {...TOOLTIP} />
              {ramp.map((r) => <Bar key={r.key} dataKey={r.key} name={r.label} stackId="s" fill={r.color} isAnimationActive={false} />)}
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title="Women among individual laureates"
          subtitle="Percent of awards to people"
          controls={<Segmented label="Prizes" options={[{ value: "all", label: "All six" }, { value: "science", label: "Sciences" }]} value={scope} onChange={setScope} />}
        >
          <Chart height={260}>
            <BarChart data={women} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="label" {...AXIS} minTickGap={1} />
              <YAxis {...AXIS} width={36} unit="%" />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="share" name="Women (%)" fill={SERIES[0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        summary="Median age by decade as a table"
        head={["Decade", ...CATEGORIES.map(short)]}
        rows={DECADES.map((d) => [label(d), ...CATEGORIES.map((c) => String(medianFor([c], d) ?? "–"))])}
      />
    </VizShell>
  );
}
