"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { ANNUAL, AVERAGE, CAUSES, RETRIEVED, TO_DATE } from "@/data/lane2/wildfire.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

type Measure = "acres" | "fires";
const MEASURES: { value: Measure; label: string }[] = [
  { value: "acres", label: "Acres" },
  { value: "fires", label: "Fires" },
];
const now = TO_DATE[TO_DATE.length - 1];
const THROUGH = new Date(`${now.year}/${now.through}`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const full = (v: unknown) => Number(v).toLocaleString("en-US");

export default function WildfireDashboard() {
  const [toDate, setToDate] = useState<Measure>("acres");
  const [annual, setAnnual] = useState<Measure>("acres");
  const [from, setFrom] = useState<"1985" | "2001" | "2016">("1985");
  const [cause, setCause] = useState<"count" | "share">("count");
  const years = ANNUAL.filter((r) => r.year >= Number(from));
  const perFire = ANNUAL.filter((r) => r.year >= 1985).map((r) => ({ year: r.year, size: Math.round(r.acres / r.fires) }));
  const causes = CAUSES.map((c) =>
    cause === "count" ? { year: c.year, human: c.human, lightning: c.lightning } : { year: c.year, human: Math.round((1000 * c.human) / (c.human + c.lightning)) / 10, lightning: Math.round((1000 * c.lightning) / (c.human + c.lightning)) / 10 },
  );

  return (
    <VizShell
      slug="l2-wildfire"
      title="U.S. wildfires, year by year"
      deck={`Fires and acres burned, with ${now.year} to ${THROUGH}.`}
      source={`Source: National Interagency Fire Center. Annual series from 1983; 2004 excludes North Carolina state lands. ${now.year} figures as posted for ${THROUGH}. Averages to date are the Center's stated figures. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: `Acres, ${now.year} to date`, value: compact(now.acres), note: `through ${THROUGH}` },
          { label: "Ten-year average to date", value: compact(AVERAGE.acres), note: `${AVERAGE.from}–${AVERAGE.to}` },
          { label: `Fires, ${now.year} to date`, value: compact(now.fires), note: `through ${THROUGH}` },
          { label: "Ten-year average fires", value: compact(AVERAGE.fires), note: "same dates" },
        ]}
      />
      <Panel
        title="Same dates, eleven years"
        subtitle={`${toDate === "acres" ? "Acres burned" : "Fires"}, January 1 to ${THROUGH}`}
        controls={<Segmented label="Show" options={MEASURES} value={toDate} onChange={setToDate} />}
      >
        <Chart height={240}>
          <BarChart data={TO_DATE} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={full} />
            <Bar dataKey={toDate} name={toDate === "acres" ? "Acres" : "Fires"} fill={SERIES[1]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel
        title="Full years"
        subtitle={`${annual === "acres" ? "Acres burned" : "Fires"} each calendar year, through ${ANNUAL[ANNUAL.length - 1].year}`}
        controls={
          <>
            <Segmented label="Show" options={MEASURES} value={annual} onChange={setAnnual} />
            <Segmented label="From" options={[{ value: "1985", label: "1985" }, { value: "2001", label: "2001" }, { value: "2016", label: "2016" }]} value={from} onChange={setFrom} />
          </>
        }
      >
        <Chart height={240}>
          <BarChart data={years} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} />
            <Tooltip {...TOOLTIP} formatter={full} />
            <Bar dataKey={annual} name={annual === "acres" ? "Acres" : "Fires"} fill={SERIES[0]} isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Average acres per fire" subtitle="Acres burned divided by number of fires; a few very large fires can move it">
        <Chart height={220}>
          <LineChart data={perFire} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" type="number" domain={["dataMin", "dataMax"]} {...AXIS} tickCount={6} allowDecimals={false} />
            <YAxis {...AXIS} width={36} />
            <Tooltip {...TOOLTIP} />
            <Line dataKey="size" name="Acres per fire" stroke={SERIES[2]} strokeWidth={2} dot={{ r: 2 }} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Who starts the fires"
        subtitle={cause === "count" ? "Number of fires by cause" : "Percent of fires by cause; not the share of acres"}
        controls={<Segmented label="Show" options={[{ value: "count", label: "Count" }, { value: "share", label: "Share" }]} value={cause} onChange={setCause} />}
        legend={[{ label: "Human-caused", color: SERIES[3] }, { label: "Lightning", color: SERIES[0] }]}
      >
        <Chart height={240}>
          <BarChart data={causes} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="year" {...AXIS} />
            <YAxis {...AXIS} width={44} tickFormatter={compact} domain={cause === "share" ? [0, 100] : [0, "auto"]} allowDataOverflow={cause === "share"} />
            <Tooltip {...TOOLTIP} formatter={full} />
            <Bar dataKey="human" name="Human-caused" stackId="c" fill={SERIES[3]} stroke="#fff" isAnimationActive={false} />
            <Bar dataKey="lightning" name="Lightning" stackId="c" fill={SERIES[0]} stroke="#fff" isAnimationActive={false} />
          </BarChart>
        </Chart>
      </Panel>
      <DataTable
        summary="U.S. wildfires and acres burned by year"
        head={["Year", "Fires", "Acres"]}
        rows={[...ANNUAL].reverse().map((r) => [String(r.year), full(r.fires), full(r.acres)])}
      />
    </VizShell>
  );
}
