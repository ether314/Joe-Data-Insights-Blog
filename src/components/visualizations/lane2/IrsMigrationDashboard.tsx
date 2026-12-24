"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { HEADLINE, NATIONAL, RETRIEVED, STATE_NAMES, STATES, TOP_FLOWS, YEARS } from "@/data/lane2/irs-migration.data";
import { AXIS, Chart, compact, DataTable, GRID, MUTED, Panel, Segmented, Select, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const GAIN = "#257de0";
const LOSS = "#ec4647";

const MEASURES = [
  { value: "households", label: "Households" },
  { value: "people", label: "People" },
  { value: "income", label: "Income ($bn)" },
] as const;
type Measure = (typeof MEASURES)[number]["value"];

function net(state: string, year: number, measure: Measure): number {
  const [inReturns, outReturns, inAgi, outAgi, netPeople] = STATES[state][year];
  if (measure === "households") return inReturns - outReturns;
  if (measure === "people") return netPeople;
  return Math.round((inAgi - outAgi) / 1e3) / 1e3;
}

const signed = (value: number, measure: Measure) =>
  `${value < 0 ? "−" : "+"}${measure === "income" ? `$${Math.abs(value).toFixed(1)}bn` : Math.abs(value).toLocaleString("en-US")}`;

export default function IrsMigrationDashboard() {
  const [measure, setMeasure] = useState<Measure>("households");
  const [yearIndex, setYearIndex] = useState(YEARS.length - 1);
  const [state, setState] = useState("FL");
  const [scope, setScope] = useState<"ends" | "all">("ends");

  const ranked = Object.keys(STATES)
    .map((code) => ({ code, name: STATE_NAMES[code], value: net(code, yearIndex, measure) }))
    .sort((a, b) => b.value - a.value);
  const rows = scope === "all" ? ranked : [...ranked.slice(0, 10), ...ranked.slice(-10)];
  const series = YEARS.map((year, i) => ({ year, value: net(state, i, measure) }));
  const incomes = YEARS.map((year, i) => {
    const [inReturns, outReturns, inAgi, outAgi] = STATES[state][i];
    return { year, arriving: Math.round((inAgi * 1000) / inReturns), leaving: Math.round((outAgi * 1000) / outReturns) };
  });
  const stateOptions = Object.keys(STATES)
    .map((code) => ({ value: code, label: STATE_NAMES[code] }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const measureControl = <Segmented label="Measure" options={MEASURES} value={measure} onChange={setMeasure} />;

  return (
    <VizShell
      slug="l2-irs-migration"
      title="Where tax filers moved"
      deck={`Net moves between states, from matched IRS tax returns, ${HEADLINE.firstYear} to ${HEADLINE.latestYear}.`}
      source={`Source: IRS Statistics of Income, state-to-state migration files. Returns approximate households. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Florida net households, ${HEADLINE.latestYear}`, value: signed(HEADLINE.latest.FL.netReturns, "households"), note: `peak ${signed(HEADLINE.flPeak.value, "households")} (${HEADLINE.flPeak.year})` },
          { label: "Florida net income", value: signed(HEADLINE.latest.FL.netAgiBn, "income"), note: "largest of any state" },
          { label: `Most households: ${HEADLINE.gainersReturns[0].name}`, value: signed(HEADLINE.gainersReturns[0].value, "households") },
          { label: `Largest loss: ${HEADLINE.losersReturns[0].name}`, value: signed(HEADLINE.losersReturns[0].value, "households") },
        ]}
      />
      <Panel
        title={`Gainers and losers, ${YEARS[yearIndex]}`}
        subtitle="Arrivals minus departures"
        controls={
          <>
            {measureControl}
            <Select label="Filing years" options={YEARS.map((y, i) => ({ value: String(i), label: y }))} value={String(yearIndex)} onChange={(v) => setYearIndex(Number(v))} />
            <Segmented label="Show" options={[{ value: "ends", label: "Top and bottom 10" }, { value: "all", label: "All 51" }]} value={scope} onChange={setScope} />
          </>
        }
        legend={[{ label: "Net gain", color: GAIN }, { label: "Net loss", color: LOSS }]}
      >
        <Chart height={rows.length * 18 + 40}>
          <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 12, left: 4, bottom: 0 }} barCategoryGap={3}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" {...AXIS} tickFormatter={compact} />
            <YAxis type="category" dataKey="name" width={118} interval={0} {...AXIS} />
            <Tooltip {...TOOLTIP} formatter={(v) => signed(Number(v), measure)} />
            <ReferenceLine x={0} stroke={MUTED} />
            <Bar dataKey="value" name="Net" radius={[0, 3, 3, 0]} isAnimationActive={false}>
              {rows.map((row) => (
                <Cell key={row.code} fill={row.value >= 0 ? GAIN : LOSS} />
              ))}
            </Bar>
          </BarChart>
        </Chart>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title={`${STATE_NAMES[state]}: net moves over time`}
          controls={
            <>
              <Select label="State" options={stateOptions} value={state} onChange={setState} />
              {measureControl}
            </>
          }
        >
          <Chart height={260}>
            <BarChart data={series} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} />
              <YAxis {...AXIS} width={46} tickFormatter={compact} />
              <Tooltip {...TOOLTIP} formatter={(v) => signed(Number(v), measure)} />
              <ReferenceLine y={0} stroke={MUTED} />
              <Bar dataKey="value" name="Net" radius={[3, 3, 0, 0]} isAnimationActive={false}>
                {series.map((row) => (
                  <Cell key={row.year} fill={row.value >= 0 ? GAIN : LOSS} />
                ))}
              </Bar>
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title={`${STATE_NAMES[state]}: income per mover`}
          subtitle="Average adjusted gross income per return, nominal dollars"
          legend={[{ label: "Arriving", color: SERIES[0] }, { label: "Leaving", color: SERIES[1] }]}
        >
          <Chart height={260}>
            <LineChart data={incomes} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} />
              <YAxis {...AXIS} width={48} tickFormatter={(v) => `$${compact(v)}`} />
              <Tooltip {...TOOLTIP} formatter={(v) => `$${Number(v).toLocaleString("en-US")}`} />
              <Line dataKey="arriving" name="Arriving" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line dataKey="leaving" name="Leaving" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </Chart>
        </Panel>
      </div>
      <Panel title="Interstate movers, all states" subtitle="Returns. Swings such as 2014–15 and 2016–17 may reflect IRS processing, not behavior.">
        <Chart height={220}>
          <BarChart data={NATIONAL} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={(v) => Number(v).toLocaleString("en-US")} />
            <Bar dataKey="returns" name="Returns that moved" fill={SERIES[0]} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        open
        summary={`Table: largest state-to-state routes, ${HEADLINE.latestYear}`}
        head={["From", "To", "Households", "Income ($bn)"]}
        rows={TOP_FLOWS.map((f) => [f.from, f.to, f.returns.toLocaleString("en-US"), f.agiBn.toFixed(3)])}
      />
      <DataTable
        summary={`Table: every state, ${YEARS[yearIndex]}`}
        head={["State", "Net households", "Net people", "Net income ($bn)"]}
        rows={ranked.map((r) => [r.name, signed(net(r.code, yearIndex, "households"), "households"), signed(net(r.code, yearIndex, "people"), "people"), signed(net(r.code, yearIndex, "income"), "income")])}
      />
    </VizShell>
  );
}
