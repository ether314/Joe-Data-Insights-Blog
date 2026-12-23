"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Tooltip } from "@/components/charts/SortedTooltip";
import { AIRPORTS, CARRIERS, CAUSE_NAMES, HOURS, MONTH_HOUR, RETRIEVED, TOTAL, YEAR } from "@/data/lane2/flight-delays.data";
import { AXIS, Chart, compact, DataTable, GRID, Panel, Segmented, SERIES, Stats, TOOLTIP, VizShell } from "./kit";

const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const CARRIER_NAMES: Record<string, string> = {
  "9E": "Endeavor", AA: "American", AS: "Alaska", B6: "JetBlue", DL: "Delta", F9: "Frontier", G4: "Allegiant", HA: "Hawaiian",
  MQ: "Envoy", NK: "Spirit", OH: "PSA", OO: "SkyWest", UA: "United", WN: "Southwest", YX: "Republic",
};
const clock = (hour: number) => `${hour % 12 || 12} ${hour < 12 ? "a.m." : "p.m."}`;
/** Hours with enough flights for a stable share. */
const BUSY = HOURS.filter((h) => h.flights >= 5000);

function Heatmap() {
  const hours = BUSY.map((h) => h.hour);
  const max = Math.max(...MONTH_HOUR.flatMap((row) => hours.map((h) => row[h] ?? 0)));
  const [picked, setPicked] = useState({ month: 6, hour: 18 });
  const value = MONTH_HOUR[picked.month][picked.hour];
  return (
    <div>
      <p className="mb-2 text-xs text-slate-700" aria-live="polite">
        <strong>
          {MONTH[picked.month]}, {clock(picked.hour)}
        </strong>
        : {value === null ? "too few flights to show" : `${value}% arrived late`}
      </p>
      <div className="overflow-x-auto">
        <div className="grid min-w-[520px] gap-0.5" style={{ gridTemplateColumns: `36px repeat(${hours.length}, minmax(0, 1fr))` }}>
          {MONTH_HOUR.map((row, m) => [
            <span key={`m${m}`} className="pr-1 text-right text-[11px] leading-6 text-slate-600">{MONTH[m]}</span>,
            ...hours.map((h) => (
              <button
                key={`${m}-${h}`}
                type="button"
                aria-label={`${MONTH[m]}, ${clock(h)}: ${row[h] === null ? "too few flights" : `${row[h]}% late`}`}
                onMouseEnter={() => setPicked({ month: m, hour: h })}
                onFocus={() => setPicked({ month: m, hour: h })}
                onClick={() => setPicked({ month: m, hour: h })}
                className="h-6 rounded-sm border border-slate-100"
                style={{ backgroundColor: row[h] === null ? "#f8fafc" : `rgba(180, 60, 10, ${0.06 + (0.94 * row[h]!) / max})` }}
              />
            )),
          ])}
          <span />
          {hours.map((h) => (
            <span key={h} className="text-center text-[10px] text-slate-500">{h % 3 === 0 ? h : ""}</span>
          ))}
        </div>
      </div>
      <p className="mt-1 text-center text-[11px] text-slate-500">Scheduled departure hour (24-hour clock, local). Darker means a larger share arrived late.</p>
    </div>
  );
}

export default function FlightDelaysDashboard() {
  const [threshold, setThreshold] = useState<"latePct" | "late60Pct">("latePct");
  const [airportSort, setAirportSort] = useState<"size" | "evening" | "gap">("size");
  const [carrierView, setCarrierView] = useState<"split" | "day">("split");

  const hourly = BUSY.map((h) => ({ label: clock(h.hour), latePct: h.latePct, late60Pct: h.late60Pct, ...Object.fromEntries(h.causes.map((v, i) => [`c${i}`, v])) }));
  const airports = [...AIRPORTS]
    .sort((a, b) => (airportSort === "size" ? b.flights - a.flights : airportSort === "evening" ? b.eveningPct! - a.eveningPct! : b.eveningPct! - b.morningPct! - (a.eveningPct! - a.morningPct!)))
    .slice(0, 20)
    .map((a) => ({ code: a.code, morning: a.morningPct, evening: a.eveningPct }));
  const carriers = [...CARRIERS]
    .sort((a, b) => a.latePct! - b.latePct!)
    .map((c) => ({ name: CARRIER_NAMES[c.code] ?? c.code, morning: c.morningPct, evening: c.eveningPct, day: c.latePct }));
  const times = [{ label: "5–9 a.m. departures", color: SERIES[0] }, { label: "5–9 p.m. departures", color: SERIES[1] }];

  return (
    <VizShell
      slug="l2-flight-delays"
      title="Later in the day, later to arrive"
      deck={`U.S. domestic flights in ${YEAR} by scheduled departure hour.`}
      source={`Source: Bureau of Transportation Statistics on-time performance data for reporting carriers. Late means arriving 15 minutes or more after schedule; cancelled and diverted flights are not in the late share. Retrieved ${RETRIEVED}.`}
    >
      <Stats
        items={[
          { label: "Flights", value: compact(TOTAL.flights), note: `scheduled in ${YEAR}` },
          { label: "Arrived late", value: `${TOTAL.latePct}%`, note: "of completed flights" },
          { label: "Morning departures", value: `${TOTAL.morning.latePct}%`, note: "late, 5–9 a.m." },
          { label: "Evening departures", value: `${TOTAL.evening.latePct}%`, note: "late, 5–9 p.m." },
        ]}
      />
      <Panel
        title="Share arriving late, by departure hour"
        controls={<Segmented label="Late by" options={[{ value: "latePct", label: "15 minutes or more" }, { value: "late60Pct", label: "An hour or more" }]} value={threshold} onChange={setThreshold} />}
      >
        <Chart height={260}>
          <LineChart data={hourly} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} unit="%" />
            <Tooltip {...TOOLTIP} />
            <Line dataKey={threshold} name="Percent late" stroke={SERIES[0]} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
          </LineChart>
        </Chart>
      </Panel>
      <Panel
        title="Where the delay minutes come from"
        subtitle="Reported delay minutes per completed flight, by departure hour"
        legend={CAUSE_NAMES.map((label, i) => ({ label, color: SERIES[i] }))}
      >
        <Chart height={280}>
          <BarChart data={hourly} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" {...AXIS} minTickGap={16} />
            <YAxis {...AXIS} width={40} />
            <Tooltip {...TOOLTIP} />
            {CAUSE_NAMES.map((name, i) => <Bar key={name} dataKey={`c${i}`} name={name} stackId="s" fill={SERIES[i]} isAnimationActive={false} />)}
          </BarChart>
        </Chart>
      </Panel>
      <Panel title="Month and hour together">
        <Heatmap />
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Morning against evening, by airport"
          subtitle="Twenty of the forty busiest departure airports, percent arriving late"
          controls={<Segmented label="Order by" options={[{ value: "size", label: "Busiest" }, { value: "evening", label: "Worst evenings" }, { value: "gap", label: "Widest gap" }]} value={airportSort} onChange={setAirportSort} />}
          legend={times}
        >
          <Chart height={620}>
            <BarChart data={airports} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} unit="%" />
              <YAxis type="category" dataKey="code" {...AXIS} width={40} interval={0} />
              <Tooltip {...TOOLTIP} />
              <Bar dataKey="morning" name="Morning" fill={SERIES[0]} isAnimationActive={false} />
              <Bar dataKey="evening" name="Evening" fill={SERIES[1]} isAnimationActive={false} />
            </BarChart>
          </Chart>
        </Panel>
        <Panel
          title="By airline"
          subtitle="The airline operating the flight, percent arriving late"
          controls={<Segmented label="Show" options={[{ value: "split", label: "Morning and evening" }, { value: "day", label: "Whole day" }]} value={carrierView} onChange={setCarrierView} />}
          legend={carrierView === "split" ? times : undefined}
        >
          <Chart height={620}>
            <BarChart data={carriers} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} unit="%" />
              <YAxis type="category" dataKey="name" {...AXIS} width={76} interval={0} />
              <Tooltip {...TOOLTIP} />
              {carrierView === "split" ? <Bar dataKey="morning" name="Morning" fill={SERIES[0]} isAnimationActive={false} /> : null}
              {carrierView === "split" ? <Bar dataKey="evening" name="Evening" fill={SERIES[1]} isAnimationActive={false} /> : null}
              {carrierView === "day" ? <Bar dataKey="day" name="Whole day" fill={SERIES[0]} isAnimationActive={false} /> : null}
            </BarChart>
          </Chart>
        </Panel>
      </div>
      <DataTable
        summary="Every departure hour as a table"
        head={["Departure hour", "Flights", "Late 15+ (%)", "Late 60+ (%)", "Cancelled (%)"]}
        rows={HOURS.map((h) => [clock(h.hour), h.flights.toLocaleString("en-US"), String(h.latePct ?? "–"), String(h.late60Pct ?? "–"), String(h.cancelledPct ?? "–")])}
      />
    </VizShell>
  );
}
