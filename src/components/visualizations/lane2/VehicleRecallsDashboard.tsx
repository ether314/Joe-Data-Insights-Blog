"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, BANDS, COMPONENTS, FROM, HEADLINE, LARGEST, MAKERS_BY_AFFECTED, MAKERS_BY_CAMPAIGNS, RETRIEVED, TO } from "@/data/lane2/vehicle-recalls.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const n = (v: number) => v.toLocaleString("en-US");
const pct = (part: number, whole: number) => Math.round((1000 * part) / whole) / 10;
const shortName = (name: string) => name.replace(/ \(.*\)$/, "").replace(/ of North America\b/i, "").replace(/,? (LLC|Inc|Corporation|Company|North America|USA)\b\.?/gi, "").replace(" Motor Engineering & Manufacturing", "").trim();

export default function VehicleRecallsDashboard() {
  const [yearMeasure, setYearMeasure] = useState<"affected" | "campaigns" | "median">("affected");
  const [since, setSince] = useState<"1980" | "2000" | "2016">("2000");
  const [rankBy, setRankBy] = useState<"affected" | "campaigns">("affected");
  const [ranked, setRanked] = useState<"makers" | "components">("makers");

  const bands = BANDS.map((b) => ({ label: b.label, campaigns: pct(b.campaigns, HEADLINE.campaigns), vehicles: pct(b.affected, HEADLINE.affected) }));
  const annual = ANNUAL.filter((a) => a.year >= Number(since));
  const source = ranked === "components" ? COMPONENTS : rankBy === "affected" ? MAKERS_BY_AFFECTED : MAKERS_BY_CAMPAIGNS;
  const rows = [...source].sort((a, b) => b[rankBy] - a[rankBy]).slice(0, 10).map((r) => ({ ...r, short: shortName(r.name) }));

  return (
    <VizShell
      slug="l2-vehicle-recalls"
      title="A few filings, most of the cars"
      deck={`Vehicle recall campaigns filed with NHTSA, ${FROM}–${TO}, unless a panel says otherwise.`}
      source={`Source: NHTSA Recalls Data (data.transportation.gov). Vehicle counts are "potentially affected"; one vehicle can be in several campaigns. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Vehicle campaigns", value: n(HEADLINE.campaigns), note: `${FROM}–${TO}` },
          { label: "Vehicles listed", value: compact(HEADLINE.affected), note: "counted per campaign" },
          { label: "Held by the largest 1%", value: `${Math.round(pct(HEADLINE.top1.affected, HEADLINE.affected))}%`, note: `${HEADLINE.top1.campaigns} campaigns` },
          { label: "Median campaign", value: n(HEADLINE.median), note: "vehicles" },
        ]}
      />
      <Panel
        title="Share of campaigns against share of vehicles"
        subtitle="Campaigns grouped by the number of vehicles each covers"
        legend={[{ label: "Share of campaigns", color: SERIES[0] }, { label: "Share of vehicles", color: SERIES[1] }]}
      >
        <Chart>
          <BarChart data={bands} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} />
            <YAxis {...AXIS} width={40} unit="%" />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <Bar dataKey="campaigns" name="Share of campaigns" fill={SERIES[0]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
            <Bar dataKey="vehicles" name="Share of vehicles" fill={SERIES[1]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Year by year"
        subtitle="Vehicle campaigns by the year NHTSA received the report. 2026 is not yet complete."
        controls={
          <>
            <Segmented label="Show" options={[{ value: "affected", label: "Vehicles" }, { value: "campaigns", label: "Campaigns" }, { value: "median", label: "Median size" }]} value={yearMeasure} onChange={setYearMeasure} />
            <Segmented label="Since" options={[{ value: "1980", label: "1980" }, { value: "2000", label: "2000" }, { value: "2016", label: "2016" }]} value={since} onChange={setSince} />
          </>
        }
      >
        <Chart height={260}>
          <LineChart data={annual} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={20} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
            <Line dataKey={yearMeasure} name={yearMeasure === "affected" ? "Vehicles" : yearMeasure === "campaigns" ? "Campaigns" : "Median vehicles"} stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title={ranked === "makers" ? "Leading manufacturers" : "Leading components"}
          controls={
            <>
              <Segmented label="Rank" options={[{ value: "makers", label: "Manufacturers" }, { value: "components", label: "Components" }]} value={ranked} onChange={setRanked} />
              <Segmented label="By" options={[{ value: "affected", label: "Vehicles" }, { value: "campaigns", label: "Campaigns" }]} value={rankBy} onChange={setRankBy} />
            </>
          }
        >
          <Chart height={320}>
            <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} tickFormatter={compact} />
              <YAxis type="category" dataKey="short" {...AXIS} width={118} interval={0} />
              <Tooltip {...TOOLTIP} formatter={(v) => n(Number(v))} />
              <Bar dataKey={rankBy} name={rankBy === "affected" ? "Vehicles" : "Campaigns"} fill={SERIES[0]} radius={[0, 4, 4, 0]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title="Urgent advisories"
          subtitle="Vehicle campaigns per year, 2012–2026. 2026 is not complete."
          legend={[{ label: "Do not drive", color: SERIES[1] }, { label: "Park outside", color: SERIES[0] }]}
        >
          <Chart height={320}>
            <AreaChart data={ANNUAL.filter((a) => a.year >= 2012)} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} />
              <YAxis {...AXIS} width={28} allowDecimals={false} />
              <Tooltip {...TOOLTIP} />
              <Area dataKey="stop" name="Do not drive" stroke={SERIES[1]} strokeWidth={2} fill={SERIES[1]} fillOpacity={0.12} isAnimationActive={false} />
              <Area dataKey="park" name="Park outside" stroke={SERIES[0]} strokeWidth={2} fill={SERIES[0]} fillOpacity={0.12} isAnimationActive={false} />
            </AreaChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        summary={`Ten largest campaigns, ${FROM}–${TO}`}
        head={["Year", "Manufacturer", "Component", "Vehicles", "NHTSA number"]}
        rows={LARGEST.map((c) => [c.year, shortName(c.maker), c.component, n(c.affected), c.id])}
      />
    </VizShell>
  );
}
