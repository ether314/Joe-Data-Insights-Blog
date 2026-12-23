"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { FIRST_CLASS, HISTORY, RETRIEVED } from "@/data/lane2/mail-volume.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const num = (v: number) => v.toLocaleString("en-US");
const tenth = (v: number) => Math.round(v * 10) / 10;
const LETTERS = FIRST_CLASS.filter((v): v is { year: number; millions: number } => v.millions !== null);
const last = LETTERS[LETTERS.length - 1];
const peak = LETTERS.reduce((a, b) => (b.millions > a.millions ? b : a));
const latest = HISTORY[HISTORY.length - 1];

export default function MailVolumeDashboard() {
  const [range, setRange] = useState<"all" | "1990">("all");
  const [mix, setMix] = useState<"pieces" | "share">("pieces");
  const [offices, setOffices] = useState<"all" | "1900">("all");
  const [money, setMoney] = useState<"gap" | "both">("gap");

  const letters = FIRST_CLASS.filter((v) => range === "all" || v.year >= 1990).map((v) => ({ year: v.year, billions: v.millions === null ? null : tenth(v.millions / 1e3) }));
  const all = HISTORY.filter((v) => v.year >= 1970).map((v) => {
    const fc = (LETTERS.find((f) => f.year === v.year)!.millions * 1e6) / v.pieces!;
    const total = v.pieces! / 1e9;
    return mix === "pieces" ? { year: v.year, first: tenth(total * fc), other: tenth(total * (1 - fc)) } : { year: v.year, first: tenth(100 * fc), other: tenth(100 * (1 - fc)) };
  });
  const counts = HISTORY.filter((v) => offices === "all" || v.year >= 1900).map((v) => ({ year: v.year, offices: v.offices }));
  const dollars = HISTORY.filter((v) => v.year >= 1983).map((v) => ({
    year: v.year,
    gap: tenth((v.income! - v.expenses!) / 1e9),
    income: tenth(v.income! / 1e9),
    expenses: tenth(v.expenses! / 1e9),
  }));

  return (
    <VizShell
      slug="l2-mail-volume"
      title="A century of American mail"
      deck={`First-class mail since ${FIRST_CLASS[0].year}; post offices since ${HISTORY[0].year}.`}
      source={`Source: United States Postal Service historian. From 2008, first-class figures exclude first-class parcels and international pieces. Dollars are not adjusted for inflation. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `First-class, ${last.year}`, value: `${tenth(last.millions / 1e3)}B`, note: "pieces" },
          { label: "Change since peak", value: `−${Math.round(100 * (1 - last.millions / peak.millions))}%`, note: `peak in ${peak.year}` },
          { label: `All mail, ${latest.year}`, value: `${tenth(latest.pieces! / 1e9)}B`, note: "pieces" },
          { label: "Post offices", value: num(latest.offices!), note: `in ${latest.year}` },
        ]}
      />
      <Panel
        title="First-class mail"
        subtitle="Billions of pieces per fiscal year"
        controls={<Segmented label="Years" options={[{ value: "all", label: "Since 1926" }, { value: "1990", label: "Since 1990" }]} value={range} onChange={setRange} />}
      >
        <Chart height={260}>
          <AreaChart data={letters} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            <Area dataKey="billions" name="Billions of pieces" stroke={SERIES[0]} fill={SERIES[0]} fillOpacity={0.15} strokeWidth={2} isAnimationActive={false} />
          </AreaChart>
        </Chart>
      </Panel>
      <Panel
        title="Letters within all mail"
        subtitle={mix === "pieces" ? "Billions of pieces since 1970" : "Percent of all pieces since 1970"}
        controls={<Segmented label="Show" options={[{ value: "pieces", label: "Pieces" }, { value: "share", label: "Percent" }]} value={mix} onChange={setMix} />}
        legend={[{ label: "First-class", color: SERIES[0] }, { label: "All other mail", color: "#cbd5e1" }]}
      >
        <Chart height={260}>
          <BarChart data={all} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={24} />
            <YAxis {...AXIS} width={36} domain={mix === "share" ? [0, 100] : [0, "auto"]} />
            <Tooltip {...TOOLTIP} />
            <Bar dataKey="first" name="First-class" stackId="s" fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="other" name="All other mail" stackId="s" fill="#cbd5e1" isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Post offices"
        subtitle="Number of post offices"
        controls={<Segmented label="Years" options={[{ value: "all", label: "Since 1789" }, { value: "1900", label: "Since 1900" }]} value={offices} onChange={setOffices} />}
      >
        <Chart height={240}>
          <LineChart data={counts} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} minTickGap={32} />
            <YAxis {...AXIS} width={40} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="offices" name="Post offices" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Money since the last taxpayer subsidy"
        subtitle="Billions of dollars of each year, from 1983; a one-time $57 billion gain in 2022 is not included"
        controls={<Segmented label="Show" options={[{ value: "gap", label: "Income minus expenses" }, { value: "both", label: "Both totals" }]} value={money} onChange={setMoney} />}
        legend={money === "both" ? [{ label: "Income", color: SERIES[0] }, { label: "Expenses", color: SERIES[1] }] : undefined}
      >
        <Chart height={240}>
          {money === "gap" ? (
            <BarChart data={dollars} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} minTickGap={24} />
              <YAxis {...AXIS} width={40} />
              <Tooltip {...TOOLTIP} />
              <ReferenceLine y={0} stroke="#94a3b8" />
              <Bar dataKey="gap" name="Income minus expenses" fill={SERIES[0]} isAnimationActive={false} />
            </BarChart>
          ) : (
            <LineChart data={dollars} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="year" {...AXIS} minTickGap={24} />
              <YAxis {...AXIS} width={40} />
              <Tooltip {...TOOLTIP} />
              <Line dataKey="income" name="Income" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line dataKey="expenses" name="Expenses" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          )}
        </Chart>
      </Panel>
      <DataTable
        summary="First-class mail and post offices by year since 1970"
        head={["Fiscal year", "First-class (millions)", "All pieces (billions)", "Post offices"]}
        rows={[...HISTORY].reverse().filter((v) => v.year >= 1970).map((v) => [String(v.year), num(LETTERS.find((f) => f.year === v.year)!.millions), String(tenth(v.pieces! / 1e9)), num(v.offices!)])}
      />
    </VizShell>
  );
}
