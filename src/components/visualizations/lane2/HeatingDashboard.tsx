"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { APARTMENTS, FUEL, RETRIEVED, SYSTEM, WITHIN } from "@/data/lane2/heating.data";
import type { Region } from "@/data/lane2/heating.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = SYSTEM.us[SYSTEM.us.length - 1];
const REGIONS: { value: Region; label: string }[] = [
  { value: "us", label: "U.S." },
  { value: "northeast", label: "Northeast" },
  { value: "midwest", label: "Midwest" },
  { value: "south", label: "South" },
  { value: "west", label: "West" },
];
const SYSTEMS = [
  { key: "furnace", label: "Forced-air furnace", color: SERIES[1] },
  { key: "heatPump", label: "Heat pump", color: SERIES[0] },
  { key: "hotWater", label: "Hot water or steam", color: SERIES[2] },
  { key: "other", label: "Other or none", color: SERIES[3] },
];
const pct = (v: unknown) => `${v}%`;

export default function HeatingDashboard() {
  const [region, setRegion] = useState<Region>("us");
  const [from, setFrom] = useState<"1978" | "2000" | "2015">("1978");
  const [fuelRegion, setFuelRegion] = useState<Region>("us");
  const [compare, setCompare] = useState<"heatPump" | "electricity">("heatPump");
  const name = REGIONS.find((r) => r.value === region)!.label;
  const systems = SYSTEM[region].filter((r) => r.year >= Number(from));
  const byRegion = REGIONS.map(({ value, label }) => {
    const at = (year: number) => (compare === "heatPump" ? SYSTEM[value].find((r) => r.year === year)!.heatPump : FUEL[value].find((r) => r.year === year)!.electricity);
    return { name: label, y2000: at(2000), y2015: at(2015), latest: at(last.year) };
  });
  const electric = FUEL[fuelRegion].map((r) => ({
    year: r.year,
    houses: r.electricity,
    apartments: APARTMENTS[fuelRegion].find((a) => a.year === r.year)?.electricity ?? null,
    gas: r.gas,
  }));
  const within = [
    { name: "Forced-air furnace", electricity: WITHIN.furnace.electricity, gas: WITHIN.furnace.gas },
    { name: "Heat pump", electricity: WITHIN.heatPump.electricity, gas: WITHIN.heatPump.gas },
  ];
  const usFuel = FUEL.us[FUEL.us.length - 1];
  const usApt = APARTMENTS.us[APARTMENTS.us.length - 1];

  return (
    <VizShell
      slug="l2-heating"
      title="How new American homes are heated"
      deck={`Homes completed each year, through ${last.year}.`}
      source={`Source: U.S. Census Bureau, Characteristics of New Housing. Sample estimates; new construction only, not the whole housing stock. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Heat pump, ${last.year}`, value: `${last.heatPump}%`, note: "of new single-family houses" },
          { label: `Forced-air furnace, ${last.year}`, value: `${last.furnace}%`, note: "of new single-family houses" },
          { label: "Electric heat", value: `${usFuel.electricity}%`, note: `houses; gas ${usFuel.gas}%` },
          { label: "Apartments, electric", value: `${usApt.electricity}%`, note: "new multifamily units" },
        ]}
      />
      <Panel
        title="Heating system in new single-family houses"
        subtitle={`Percent of completed houses, ${name}. Heat pumps: ducted central systems only`}
        controls={
          <>
            <Segmented label="Region" options={REGIONS} value={region} onChange={setRegion} />
            <Segmented label="From" options={[{ value: "1978", label: "1978" }, { value: "2000", label: "2000" }, { value: "2015", label: "2015" }]} value={from} onChange={setFrom} />
          </>
        }
        legend={SYSTEMS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={270}>
          <LineChart data={systems} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={["dataMin", "dataMax"]} {...AXIS} tickCount={6} allowDecimals={false} />
            <YAxis {...AXIS} width={32} domain={[0, 100]} />
            <Tooltip {...TOOLTIP} formatter={pct} />
            {SYSTEMS.map((s) => <Line key={s.key} dataKey={s.key} name={s.label} stroke={s.color} strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Fuel behind each system"
        subtitle={`Percent of new U.S. single-family houses with that system, ${last.year}; other fuels not shown`}
        legend={[{ label: "Electricity", color: SERIES[0] }, { label: "Gas, including propane", color: SERIES[1] }]}
      >
        <Chart height={150}>
          <BarChart data={within} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} domain={[0, 100]} allowDataOverflow />
            <YAxis type="category" dataKey="name" {...AXIS} width={120} interval={0} />
            <Tooltip {...TOOLTIP} formatter={pct} />
            <Bar dataKey="electricity" name="Electricity" stackId="fuel" fill={SERIES[0]} stroke="#fff" isAnimationActive={false} />
            <Bar dataKey="gas" name="Gas, including propane" stackId="fuel" fill={SERIES[1]} stroke="#fff" isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Region by region"
        subtitle={compare === "heatPump" ? "Percent of new single-family houses with a heat pump" : "Percent of new single-family houses heated mainly with electricity"}
        controls={<Segmented label="Compare" options={[{ value: "heatPump", label: "Heat pumps" }, { value: "electricity", label: "Electric heat" }]} value={compare} onChange={setCompare} />}
        legend={[{ label: "2000", color: SERIES[3] }, { label: "2015", color: SERIES[2] }, { label: String(last.year), color: SERIES[0] }]}
      >
        <Chart height={250}>
          <BarChart data={byRegion} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="name" {...AXIS} interval={0} />
            <YAxis {...AXIS} width={32} domain={[0, 100]} />
            <Tooltip {...TOOLTIP} formatter={pct} />
            <Bar dataKey="y2000" name="2000" fill={SERIES[3]} isAnimationActive={false} />
            <Bar dataKey="y2015" name="2015" fill={SERIES[2]} isAnimationActive={false} />
            <Bar dataKey="latest" name={String(last.year)} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Electric heat: houses and apartments"
        subtitle="Percent of completed homes; gas share of houses shown for comparison"
        controls={<Segmented label="Region" options={REGIONS} value={fuelRegion} onChange={setFuelRegion} />}
        legend={[{ label: "Houses, electric", color: SERIES[0] }, { label: "Apartments, electric", color: SERIES[4] }, { label: "Houses, gas", color: SERIES[1] }]}
      >
        <Chart height={250}>
          <LineChart data={electric} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={["dataMin", "dataMax"]} {...AXIS} tickCount={6} allowDecimals={false} />
            <YAxis {...AXIS} width={32} domain={[0, 100]} />
            <Tooltip {...TOOLTIP} formatter={pct} />
            <Line dataKey="houses" name="Houses, electric" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="apartments" name="Apartments, electric" stroke={SERIES[4]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="gas" name="Houses, gas" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Heating systems in new U.S. single-family houses by year (%). Before 1978, heat pumps were not shown separately and are included in Other or none"
        head={["Year", "Furnace", "Heat pump", "Hot water or steam", "Other or none"]}
        rows={[...SYSTEM.us].reverse().map((r) => [String(r.year), ...[r.furnace, r.heatPump, r.hotWater, r.other].map((v) => (v === null ? "not published" : String(v)))])}
      />
    </VizShell>
  );
}
