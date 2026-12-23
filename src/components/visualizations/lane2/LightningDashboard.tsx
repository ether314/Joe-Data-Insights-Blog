"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { RETRIEVED, YEARS } from "@/data/lane2/lightning-deaths.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const num = (v: number) => v.toLocaleString("en-US");
const first = YEARS[0];
const last = YEARS[YEARS.length - 1];
const HAZARDS = [
  { key: "lightning", label: "Lightning", color: SERIES[0] },
  { key: "tornado", label: "Tornado", color: SERIES[1] },
  { key: "flood", label: "Flood", color: SERIES[2] },
  { key: "hurricane", label: "Hurricane", color: SERIES[3] },
] as const;
type Key = (typeof HAZARDS)[number]["key"];
const DECADES = [1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const inDecade = (d: number) => YEARS.filter((y) => y.year >= d && y.year < d + 10);
const perMillion = (y: (typeof YEARS)[number]) => (1e6 * y.lightning) / y.population;
const fortiesRate = mean(inDecade(1940).map(perMillion));

export default function LightningDashboard() {
  const [measure, setMeasure] = useState<"count" | "rate">("count");
  const [hazard, setHazard] = useState<Key | "all">("all");
  const [range, setRange] = useState<"all" | "1980">("all");

  const annual = YEARS.map((y) => ({ year: y.year, value: measure === "count" ? y.lightning : Math.round(100 * perMillion(y)) / 100 }));
  const shown = HAZARDS.filter((h) => hazard === "all" || h.key === hazard);
  const decades = DECADES.map((d) => ({
    decade: `${d}s`,
    ...Object.fromEntries(HAZARDS.map((h) => [h.key, Math.round(mean(inDecade(d).map((y) => y[h.key])))])),
  }));
  const whatIf = YEARS.filter((y) => range === "all" || y.year >= 1980).map((y) => ({ year: y.year, actual: y.lightning, old: Math.round((fortiesRate * y.population) / 1e6) }));
  const share = DECADES.map((d) => {
    const rows = inDecade(d);
    const total = rows.reduce((a, y) => a + y.lightning + y.tornado + y.flood + y.hurricane, 0);
    return { decade: `${d}s`, share: Math.round((1000 * rows.reduce((a, y) => a + y.lightning, 0)) / total) / 10 };
  });

  return (
    <VizShell
      slug="l2-lightning"
      title="Eight decades of lightning deaths"
      deck={`United States, ${first.year}–${last.year}, with tornado, flood and hurricane deaths for comparison.`}
      source={`Source: National Weather Service 81-year hazard table; U.S. Census Bureau July 1 population. Definitions and collection methods changed over the period; 2025 is preliminary. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Deaths, ${first.year}`, value: num(first.lightning), note: "lightning" },
          { label: `Deaths, ${last.year}`, value: num(last.lightning), note: "lightning" },
          { label: "Rate in the 1940s", value: fortiesRate.toFixed(2), note: "per million a year" },
          { label: `Rate, ${last.year}`, value: perMillion(last).toFixed(2), note: "per million" },
        ]}
      />
      <Panel
        title="Lightning deaths by year"
        subtitle={measure === "count" ? "Number of deaths" : "Deaths per million people"}
        controls={<Segmented label="Show" options={[{ value: "count", label: "Deaths" }, { value: "rate", label: "Per million" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={260}>
          <BarChart data={annual} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="value" name={measure === "count" ? "Deaths" : "Per million"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Four hazards by decade"
        subtitle="Average deaths per year; the 2020s cover 2020–2025"
        controls={<Segmented label="Hazard" options={[{ value: "all", label: "All four" }, ...HAZARDS.map((h) => ({ value: h.key, label: h.label }))]} value={hazard} onChange={setHazard} />}
        legend={shown.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={280}>
          <BarChart data={decades} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="decade" {...AXIS} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            {shown.map((h) => <Bar key={h.key} dataKey={h.key} name={h.label} fill={h.color} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Actual deaths against the 1940s rate"
        subtitle="The gray line applies the 1940s death rate to each year's population"
        controls={<Segmented label="Years" options={[{ value: "all", label: "Since 1940" }, { value: "1980", label: "Since 1980" }]} value={range} onChange={setRange} />}
        legend={[{ label: "Actual", color: SERIES[0] }, { label: "At the 1940s rate", color: "#94a3b8" }]}
      >
        <Chart height={240}>
          <LineChart data={whatIf} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="old" name="At the 1940s rate" stroke="#94a3b8" strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="actual" name="Actual" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Lightning's share of the four hazards" subtitle="Percent of deaths from the four, by decade">
        <Chart height={220}>
          <LineChart data={share} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="decade" {...AXIS} />
            <YAxis {...AXIS} width={36} domain={[0, "auto"]} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="share" name="Lightning share (%)" stroke={SERIES[0]} strokeWidth={2} dot isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every year as a table"
        head={["Year", "Lightning", "Tornado", "Flood", "Hurricane"]}
        rows={[...YEARS].reverse().map((y) => [String(y.year), num(y.lightning), num(y.tornado), num(y.flood), num(y.hurricane)])}
      />
    </VizShell>
  );
}
