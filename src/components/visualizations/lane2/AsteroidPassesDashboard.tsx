"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ReferenceLine, Scatter, ScatterChart, XAxis, YAxis, ZAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { FOCUS_PASSES, HEADLINE, NOT_OBSERVED, PASSES_BY_YEAR, RETRIEVED, SURVEY_YEARS } from "@/data/lane2/asteroid-passes.data";
import { AXIS, Chart, DataTable, GRID, NEUTRAL, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const WARNING = [
  { key: "after", label: "First seen after", color: "#7c2d12" },
  { key: "sameDay", label: "Same day", color: "#b43c0c" },
  { key: "oneToTwo", label: "1–2 days before", color: "#ea580c" },
  { key: "earlier", label: "3+ days before", color: "#fb923c" },
] as const;

const SURVEYS = ["Catalina", "Pan-STARRS", "ATLAS", "Bok NEO Survey", "LINEAR", "Spacewatch", "Other"] as const;
const surveyColor = (name: string, i: number) => (name === "Other" ? NEUTRAL : SERIES[i]);

/** CNEOS relation between brightness and size: rescale the 0.14 estimate to another albedo. */
const resize = (sizeM: number, albedo: number) => sizeM * Math.sqrt(0.14 / albedo);
const DAY = 86_400_000;
const dayOfYear = (iso: string) => Math.round((Date.parse(iso) - Date.parse(`${HEADLINE.focusYear}-01-01`)) / DAY) + 1;
const MONTH_TICKS = [1, 60, 121, 182, 244, 305];
const monthName = (day: number) => ["Jan", "Mar", "May", "Jul", "Sep", "Nov"][MONTH_TICKS.indexOf(day)] ?? "";
const firstSeen = (lead: number) => (lead < 0 ? `${-lead} d after` : lead === 0 ? "same day" : `${lead} d before`);

function PassTooltip({ active, payload }: { active?: boolean; payload?: readonly { payload: { des: string; date: string; ld: number; size: number; lead: number } }[] }) {
  if (!active || !payload?.length) return null;
  const pass = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-2 text-xs shadow">
      <p className="font-bold">{pass.des}</p>
      <p>{pass.date}</p>
      <p>{pass.ld.toFixed(2)} lunar distances</p>
      <p>About {pass.size.toFixed(1)} m across</p>
      <p>First seen {firstSeen(pass.lead)}</p>
    </div>
  );
}

export default function AsteroidPassesDashboard() {
  const [mode, setMode] = useState<"count" | "share">("count");
  const [albedo, setAlbedo] = useState<"0.05" | "0.14" | "0.25">("0.14");
  const [minSize, setMinSize] = useState<"0" | "10" | "25">("0");

  const byYear = PASSES_BY_YEAR.filter((y) => y.year >= 2010).map((y) => {
    const row = { year: y.year, after: y.after, sameDay: y.sameDay, oneToTwo: y.oneToTwo, earlier: y.threeToSeven + y.eightToThirty + y.overThirty };
    if (mode === "count") return row;
    const pct = (v: number) => Math.round((1000 * v) / y.passes) / 10;
    return { year: y.year, after: pct(row.after), sameDay: pct(row.sameDay), oneToTwo: pct(row.oneToTwo), earlier: pct(row.earlier) };
  });

  const passes = FOCUS_PASSES.map((p) => ({ ...p, size: resize(p.sizeM, Number(albedo)), day: dayOfYear(p.date) }));
  const shown = passes.filter((p) => p.size >= Number(minSize));
  const bins = [
    { label: "under 3 m", min: 0, max: 3 },
    { label: "3–5 m", min: 3, max: 5 },
    { label: "5–10 m", min: 5, max: 10 },
    { label: "10–25 m", min: 10, max: 25 },
    { label: "25 m and up", min: 25, max: Infinity },
  ].map((bin) => ({ label: bin.label, passes: passes.filter((p) => p.size >= bin.min && p.size < bin.max).length }));
  const nearest = [...FOCUS_PASSES].sort((a, b) => a.km - b.km).slice(0, 25);
  const latePct = Math.round((100 * HEADLINE.lateCount) / HEADLINE.passes);

  return (
    <VizShell
      slug="l2-asteroid-passes"
      title="Who saw them coming?"
      deck={`Known asteroids passing within one lunar distance of Earth. ${HEADLINE.focusYear} runs through December 22.`}
      source={`Sources: NASA/JPL close-approach and small-body databases; CNEOS discovery statistics. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Passes in ${HEADLINE.focusYear}`, value: String(HEADLINE.passes), note: "inside the Moon's distance" },
          { label: "First seen afterwards", value: String(HEADLINE.after), note: `${HEADLINE.afterPct}% of passes` },
          { label: "Two days' record or less", value: `${latePct}%`, note: "including those seen after" },
          { label: "Median size", value: `${HEADLINE.medianSizeM} m`, note: `${HEADLINE.medianSizeLowM}–${HEADLINE.medianSizeHighM} m by reflectivity` },
        ]}
      />
      <Panel
        title="Recorded passes by year and warning time"
        subtitle="Calendar days between first observation on record and closest approach"
        controls={<Segmented label="Show" options={[{ value: "count", label: "Count" }, { value: "share", label: "Share" }]} value={mode} onChange={setMode} />}
        legend={WARNING.map((w) => ({ label: w.label, color: w.color }))}
      >
        <Chart>
          <BarChart data={byYear} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={36} domain={mode === "share" ? [0, 100] : [0, "auto"]} unit={mode === "share" ? "%" : ""} allowDataOverflow />
            <Tooltip {...TOOLTIP} itemSorter={() => 0} />
            {WARNING.map((w) => (
              <Bar key={w.key} dataKey={w.key} name={w.label} stackId="w" fill={w.color} stroke="#fff" strokeWidth={1} />
            ))}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title={`Every pass of ${HEADLINE.focusYear}`}
        subtitle={`${shown.length} of ${passes.length} shown. Lower is closer; bigger dots are bigger rocks.`}
        controls={
          <>
            <Segmented label="Smallest shown" options={[{ value: "0", label: "All" }, { value: "10", label: "10 m+" }, { value: "25", label: "25 m+" }]} value={minSize} onChange={setMinSize} />
            <Segmented label="Assumed albedo" options={[{ value: "0.05", label: "Dark 0.05" }, { value: "0.14", label: "0.14" }, { value: "0.25", label: "Bright 0.25" }]} value={albedo} onChange={setAlbedo} />
          </>
        }
        legend={[{ label: "First seen after closest approach", color: "#c2410c" }, { label: "Seen that day or earlier", color: SERIES[0] }]}
      >
        <Chart height={320}>
          <ScatterChart margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} />
            <XAxis type="number" dataKey="day" domain={[1, 366]} ticks={MONTH_TICKS} tickFormatter={monthName} {...AXIS} />
            <YAxis type="number" dataKey="ld" domain={[0, 1]} {...AXIS} width={36} />
            <ZAxis type="number" dataKey="size" domain={[0, 60]} range={[30, 420]} />
            <Tooltip content={<PassTooltip />} />
            <Scatter name="Seen after" data={shown.filter((p) => p.lead < 0)} fill="#c2410c" stroke="#fff" />
            <Scatter name="Seen that day or earlier" data={shown.filter((p) => p.lead >= 0)} fill={SERIES[0]} stroke="#fff" />
          </ScatterChart>
        </Chart>
        <p className="mt-1 text-xs text-slate-500">Vertical axis: distance from Earth&apos;s center in lunar distances. {NOT_OBSERVED.map((o) => o.des).join(" and ")} were not observed this time, so their distances are far less certain.</p>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="How big were they?" subtitle={`Estimated diameter, assumed albedo ${albedo}`}>
          <Chart height={260}>
            <BarChart data={bins} margin={{ top: 18, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="label" {...AXIS} interval={0} />
              <YAxis {...AXIS} width={32} />
              <Tooltip {...TOOLTIP} />
              <ReferenceLine x="25 m and up" stroke={NEUTRAL} label={{ value: "25 m", position: "top", fontSize: 11 }} />
              <Bar dataKey="passes" name="Passes" fill={SERIES[0]} radius={[4, 4, 0, 0]} label={{ position: "top", fontSize: 11 }} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title="Who does the looking"
          subtitle="Near-Earth objects discovered per year, by survey (all distances)"
          legend={SURVEYS.map((name, i) => ({ label: name, color: surveyColor(name, i) }))}
        >
          <Chart height={260}>
            <BarChart data={SURVEY_YEARS} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} />
              <YAxis {...AXIS} width={36} />
              <Tooltip {...TOOLTIP} itemSorter={() => 0} />
              {SURVEYS.map((name, i) => (
                <Bar key={name} dataKey={name} stackId="s" fill={surveyColor(name, i)} stroke="#fff" strokeWidth={0.5} />
              ))}
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        open
        summary={`Table: the 25 closest passes of ${HEADLINE.focusYear}`}
        head={["Object", "Date", "Km from Earth's center", "Size (m, albedo 0.14)", "First seen"]}
        rows={nearest.map((p) => [p.des, p.date, p.km.toLocaleString("en-US"), p.sizeM, firstSeen(p.lead)])}
      />
      <DataTable
        summary="Table: passes by year"
        head={["Year", "Passes", "Seen after", "Same day", "1–2 days", "3+ days"]}
        rows={PASSES_BY_YEAR.map((y) => [y.year, y.passes, y.after, y.sameDay, y.oneToTwo, y.threeToSeven + y.eightToThirty + y.overThirty])}
      />
    </VizShell>
  );
}
