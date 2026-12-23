"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { NINE_MONTHS, PER_PERSON, RETRIEVED, SHIPMENTS, SIZES, STRENGTH } from "@/data/lane2/beer.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const last = PER_PERSON[PER_PERSON.length - 1];
const latest = SHIPMENTS[SHIPMENTS.length - 1];
const lastStrength = STRENGTH[STRENGTH.length - 1];
const gal = (v: number) => `${v.toFixed(2)} gal`;
const millions = (v: number) => `${(v / 1e6).toFixed(1)}M`;
const DRINKS = [
  { key: "beer", label: "Beer", color: SERIES[0] },
  { key: "spirits", label: "Spirits", color: SERIES[1] },
  { key: "wine", label: "Wine", color: SERIES[2] },
];
const BANDS = SIZES.filter((s) => s.year === 2025).map((s) => s.band).filter((b) => b !== "None produced");

export default function BeerDashboard() {
  const [from, setFrom] = useState<"1934" | "1977" | "2000">("1977");
  const [method, setMethod] = useState<"fixed" | "varying">("fixed");
  const [measure, setMeasure] = useState<"shipped" | "produced">("shipped");
  const [sizeView, setSizeView] = useState<"barrels" | "breweries">("barrels");
  const persons = PER_PERSON.filter((r) => r.year >= Number(from));
  const compare = STRENGTH.map((r) => ({
    year: r.year,
    beer: method === "fixed" ? r.beerFixed : r.beerVarying,
    spirits: method === "fixed" ? r.spiritsFixed : r.spiritsVarying,
  }));
  const spiritsStrength = STRENGTH.map((r) => ({ year: r.year, varying: r.spiritsAbv, fixed: 41.1 }));
  const shipments = SHIPMENTS.map((r) => ({ year: r.year, value: r[measure] }));
  const sizes = BANDS.map((band) => {
    const value = (year: number) => {
      const row = SIZES.find((s) => s.year === year && s.band === band)!;
      if (sizeView === "breweries") return row.breweries;
      const total = SIZES.filter((s) => s.year === year).reduce((a, s) => a + s.barrels, 0);
      return Math.round((1000 * row.barrels) / total) / 10;
    };
    return { band, y2015: value(2015), y2025: value(2025) };
  });

  return (
    <VizShell
      slug="l2-beer"
      title="Beer, spirits and how strong they are"
      deck="Alcohol per person in the United States, and what American brewers produce and ship."
      source={`Sources: National Institute on Alcohol Abuse and Alcoholism, Surveillance Report #124 and data file; Alcohol and Tobacco Tax and Trade Bureau, beer statistics. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Spirits, ${last.year}`, value: gal(last.spirits), note: "pure alcohol per person, fixed strengths" },
          { label: `Beer, ${last.year}`, value: gal(last.beer), note: "pure alcohol per person, fixed strengths" },
          { label: `Brewers' shipments, ${latest.year}`, value: millions(latest.shipped), note: "barrels, taxable removals" },
          { label: `First nine months of ${NINE_MONTHS.year}`, value: `${(100 * (NINE_MONTHS.current / NINE_MONTHS.previous - 1)).toFixed(1).replace("-", "−")}%`, note: "preliminary shipments, against a year earlier" },
        ]}
      />
      <Panel
        title="Pure alcohol per person"
        subtitle="Gallons a year by type of drink, ages 14+ (15+ before 1970), fixed strengths"
        controls={<Segmented label="From" options={[{ value: "1934", label: "1934" }, { value: "1977", label: "1977" }, { value: "2000", label: "2000" }]} value={from} onChange={setFrom} />}
        legend={DRINKS.map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={270}>
          <LineChart data={persons} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={["dataMin", "dataMax"]} {...AXIS} tickCount={6} />
            <YAxis {...AXIS} width={32} domain={[0, 1.6]} />
            <Tooltip {...TOOLTIP} formatter={(v) => gal(Number(v))} />
            {DRINKS.map((d) => <Line key={d.key} dataKey={d.key} name={d.label} stroke={d.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Beer against spirits, two ways"
        subtitle={`Gallons of pure alcohol per person 14+, 1977–${lastStrength.year}`}
        controls={<Segmented label="Strength" options={[{ value: "fixed", label: "Fixed" }, { value: "varying", label: "Year by year" }]} value={method} onChange={setMethod} />}
        legend={DRINKS.slice(0, 2).map(({ label, color }) => ({ label, color }))}
      >
        <Chart height={250}>
          <LineChart data={compare} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={["dataMin", "dataMax"]} {...AXIS} tickCount={6} />
            <YAxis {...AXIS} width={32} domain={[0, 1.6]} />
            <Tooltip {...TOOLTIP} formatter={(v) => gal(Number(v))} />
            {DRINKS.slice(0, 2).map((d) => <Line key={d.key} dataKey={d.key} name={d.label} stroke={d.color} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Assumed strength of spirits" subtitle="Percent alcohol by volume" legend={[{ label: "Year-by-year estimate", color: SERIES[1] }, { label: "Fixed value", color: SERIES[3] }]}>
        <Chart height={200}>
          <LineChart data={spiritsStrength} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={["dataMin", "dataMax"]} {...AXIS} tickCount={6} />
            <YAxis {...AXIS} width={32} domain={[30, 45]} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${v}%`} />
            <Line dataKey="varying" name="Year-by-year estimate" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="fixed" name="Fixed value" stroke={SERIES[3]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="U.S. brewery output"
        subtitle="Barrels of 31 gallons; imports are not included"
        controls={<Segmented label="Show" options={[{ value: "shipped", label: "Taxable shipments" }, { value: "produced", label: "Production" }]} value={measure} onChange={setMeasure} />}
      >
        <Chart height={240}>
          <BarChart data={shipments} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={12} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => `${millions(Number(v))} barrels`} />
            <Bar dataKey="value" name={measure === "shipped" ? "Taxable shipments" : "Production"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Breweries by size"
        subtitle={sizeView === "barrels" ? "Share of barrels produced (%), by each brewery's annual output in barrels" : "Number of brewery permits reporting production, by annual output in barrels"}
        controls={<Segmented label="Count" options={[{ value: "barrels", label: "Share of barrels" }, { value: "breweries", label: "Breweries" }]} value={sizeView} onChange={setSizeView} />}
        legend={[{ label: "2015", color: SERIES[3] }, { label: "2025", color: SERIES[0] }]}
      >
        <Chart height={270}>
          <BarChart data={sizes} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={compact} />
            <YAxis type="category" dataKey="band" {...AXIS} width={130} interval={0} />
            <Tooltip {...TOOLTIP} formatter={(v) => (sizeView === "barrels" ? `${v}%` : Number(v).toLocaleString("en-US"))} />
            <Bar dataKey="y2015" name="2015" fill={SERIES[3]} isAnimationActive={false} />
            <Bar dataKey="y2025" name="2025" fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Alcohol per person by year, fixed strengths (gallons)"
        head={["Year", "Beer", "Wine", "Spirits", "All"]}
        rows={[...PER_PERSON].reverse().map((r) => [String(r.year), r.beer.toFixed(2), r.wine.toFixed(2), r.spirits.toFixed(2), r.all.toFixed(2)])}
      />
    </VizShell>
  );
}
