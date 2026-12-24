"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { CYCLES, RETRIEVED } from "@/data/lane2/campaign-money.data";
import { AXIS, Chart, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const now = CYCLES[CYCLES.length - 1];
const mid = CYCLES[CYCLES.length - 3];
const Y = now.year;
const bn = (m: number) => `$${(m / 1000).toFixed(2)}B`;
const money = (v: unknown) => `$${Math.round(Number(v)).toLocaleString("en-US")}M`;
const one = (v: unknown) => `${Number(v).toFixed(1)}%`;
const whole = (v: unknown) => Math.round(Number(v)).toLocaleString("en-US");

type Basis = "reported" | "real";
type Which = "all" | "midterm";
type Share = "gross" | "net";

export default function CampaignMoneyDashboard() {
  const [basis, setBasis] = useState<Basis>("real");
  const [which, setWhich] = useState<Which>("all");
  const [share, setShare] = useState<Share>("gross");

  const pick = CYCLES.filter((c) => which === "all" || c.year % 4 === 2);
  const adj = (c: (typeof CYCLES)[number], v: number) => (basis === "real" ? v / c.price : v);
  const totals = pick.map((c) => ({ year: c.year, own: adj(c, c.own), rest: adj(c, c.receipts - c.own) }));
  const shares = CYCLES.map((c) => ({ year: c.year, value: (100 * (share === "gross" ? c.own : c.own - c.repaid)) / c.receipts }));
  const parties = CYCLES.map((c) => ({ year: c.year, dem: adj(c, c.dem), rep: adj(c, c.rep) }));

  return (
    <VizShell
      slug="l2-campaign"
      title="Money in House campaigns"
      deck={`Receipts reported by U.S. House candidates, ${CYCLES[0].year} to ${Y} election cycles.`}
      source={`Source: Federal Election Commission; Bureau of Economic Analysis prices. ${Y} is not final. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Receipts, ${Y}`, value: bn(now.receipts), note: `${mid.year}: ${bn(mid.receipts)}` },
          { label: "Candidates' own", value: one((100 * now.own) / now.receipts), note: "gifts and loans" },
          { label: "Put in $1M+", value: whole(now.bigSelf), note: `${mid.year}: ${whole(mid.bigSelf)}` },
          { label: "With receipts", value: whole(now.candidates), note: `${mid.year}: ${whole(mid.candidates)}` },
        ]}
      />
      <Panel
        title="Total receipts"
        subtitle={basis === "real" ? `Millions of dollars in ${Y - 1}–${String(Y).slice(2)} prices` : "Millions of dollars as reported"}
        legend={[{ label: "All other receipts", color: SERIES[0] }, { label: "Candidates' own", color: SERIES[1] }]}
        controls={
          <>
            <Segmented label="Dollars" options={[{ value: "real", label: "Inflation-adjusted" }, { value: "reported", label: "As reported" }]} value={basis} onChange={setBasis} />
            <Segmented label="Cycles" options={[{ value: "all", label: "All" }, { value: "midterm", label: "Midterms" }]} value={which} onChange={setWhich} />
          </>
        }
      >
        <Chart height={250}>
          <BarChart data={totals} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} formatter={money} />
            <Bar dataKey="rest" name="All other receipts" stackId="t" fill={SERIES[0]} isAnimationActive={false} />
            <Bar dataKey="own" name="Candidates' own" stackId="t" fill={SERIES[1]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Candidates' own share"
        subtitle={share === "gross" ? "Gifts and loans as a percent of receipts" : "Gifts and loans less loan repayments, percent of receipts"}
        controls={<Segmented label="Measure" options={[{ value: "gross", label: "Before repayments" }, { value: "net", label: "After" }]} value={share} onChange={setShare} />}
      >
        <Chart height={220}>
          <LineChart data={shares} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} domain={[0, 16]} />
            <Tooltip {...TOOLTIP} formatter={one} />
            <Line dataKey="value" name="Own share" stroke={SERIES[1]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel title="Candidates putting in $1 million or more" subtitle="Number of House candidates in each cycle, not adjusted for inflation">
        <Chart height={200}>
          <BarChart data={CYCLES} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} formatter={whole} />
            <Bar dataKey="bigSelf" name="Candidates" fill={SERIES[2]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Receipts by party"
        subtitle={basis === "real" ? `Millions of dollars in ${Y - 1}–${String(Y).slice(2)} prices` : "Millions of dollars as reported"}
        legend={[{ label: "Democratic", color: SERIES[0] }, { label: "Republican", color: SERIES[1] }]}
      >
        <Chart height={220}>
          <LineChart data={parties} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} formatter={money} />
            <Line dataKey="dem" name="Democratic" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line dataKey="rep" name="Republican" stroke={SERIES[1]} strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <DataTable
        summary="Every cycle, millions of dollars as reported"
        head={["Cycle", "Receipts", "Own money", "Individuals", "With receipts"]}
        rows={[...CYCLES].reverse().map((c) => [String(c.year), money(c.receipts), money(c.own), money(c.people), whole(c.candidates)])}
      />
    </VizShell>
  );
}
