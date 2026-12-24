"use client";

import { useEffect, useState } from "react";
import { CYCLE_STARTS, MONTHLY } from "@/data/stories/sunspots.data";
import {
  CYCLE_COLORS,
  averageBetween,
  dialMonths,
  dialXY,
  lastT,
  longMonth,
  monthAt,
  pointAt,
  recentPoints,
  sharedFrom,
  smoothedPath,
  splitCycles,
  type Cycle,
  type Dial,
} from "@/data/stories/sunspots.stats";

const CYCLES = splitCycles(MONTHLY, CYCLE_STARTS);
const CURRENT = CYCLES[CYCLES.length - 1];
const FROM = sharedFrom(CYCLES);
const NOW = lastT(CURRENT);
const END = Math.max(...CYCLES.map(lastT));
const DIAL: Dial = { cx: 300, cy: 300, inner: 46, outer: 258, months: dialMonths(CYCLES), max: 200 };
const RINGS = [0, 50, 100, 150, 200];
const SPOKES = Array.from({ length: DIAL.months / 12 }, (_, year) => year);
const LINE = { left: 46, right: 578, top: 10, bottom: 226, max: 200 };
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

const onDial = (t: number, value: number) => dialXY(DIAL, t, value);
const onLine = (t: number, value: number): [number, number] => [
  LINE.left + (t / END) * (LINE.right - LINE.left),
  LINE.bottom - (value / LINE.max) * (LINE.bottom - LINE.top),
];

/** One cycle on either chart: faint in full, bright up to month `t`, with a marker there. */
function CycleLine({ cycle, t, xy }: { cycle: Cycle; t: number; xy: typeof onDial }) {
  const color = CYCLE_COLORS[cycle.number];
  const current = cycle === CURRENT;
  const point = pointAt(cycle, t);
  const marker = point ? xy(t, point.smoothed ?? point.observed) : null;
  return (
    <g data-cycle={cycle.number}>
      <path d={smoothedPath(cycle, xy)} fill="none" stroke={color} strokeOpacity={0.22} strokeWidth={2} />
      <path
        d={smoothedPath(cycle, xy, t)}
        fill="none"
        stroke={color}
        strokeWidth={current ? 4 : 2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        style={current ? { filter: `drop-shadow(0 0 5px ${color})` } : undefined}
      />
      {recentPoints(cycle).map((p) => {
        const [x, y] = xy(p.t, p.observed);
        return <circle key={p.month} cx={x} cy={y} r={3} fill={color} fillOpacity={p.t <= t ? 0.9 : 0.22} />;
      })}
      {marker ? <circle cx={marker[0]} cy={marker[1]} r={6} fill={color} stroke="#ffffff" strokeWidth={2} /> : null}
    </g>
  );
}

export default function SunspotCyclesDashboard() {
  const [t, setT] = useState(NOW);
  const [hidden, setHidden] = useState<number[]>([]);
  const [playing, setPlaying] = useState(false);
  const isPlaying = playing && t < NOW;
  const shown = CYCLES.filter((c) => !hidden.includes(c.number));

  useEffect(() => {
    if (!isPlaying) return;
    // With reduced motion the lines grow a year at a time, far less often.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(() => setT((value) => Math.min(NOW, value + (calm ? 12 : 1))), calm ? 1200 : 90);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const togglePlay = () => {
    if (isPlaying) {
      setPlaying(false);
      return;
    }
    if (t >= NOW) setT(FROM);
    setPlaying(true);
  };

  const toggleCycle = (number: number) =>
    setHidden((list) => (list.includes(number) ? list.filter((n) => n !== number) : [...list, number]));

  const age = `Month ${t} of the cycle`;
  const described = `sunspot numbers of solar cycle${shown.length === 1 ? "" : "s"} ${shown.map((c) => c.number).join(", ") || "none"} by months since each began`;

  return (
    <section className="overflow-hidden rounded-2xl bg-[#070d1f] text-slate-200 shadow-2xl ring-1 ring-cyan-400/20">
      <div className="px-4 pt-5 sm:px-6">
        <h3 className="font-serif text-2xl font-bold text-white">The solar cycle dial</h3>
        <p className="mt-1 text-sm text-slate-400">
          Clockwise from the top is time since a cycle began. Farther from the center means more sunspots. Lines are
          13-month averages; dots are the latest single months.
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Cycles shown">
          {CYCLES.map((c) => (
            <button
              key={c.number}
              type="button"
              aria-pressed={!hidden.includes(c.number)}
              onClick={() => toggleCycle(c.number)}
              className={`flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm ${hidden.includes(c.number) ? "text-slate-400 line-through" : "bg-white/10 text-white"} ${FOCUS}`}
            >
              <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: CYCLE_COLORS[c.number] }} />
              Cycle {c.number}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 600 600" role="img" aria-label={`Round chart of ${described}. The table below gives the values.`} className="mx-auto mt-2 block w-full max-w-xl">
        {RINGS.map((value) => (
          <circle key={value} cx={DIAL.cx} cy={DIAL.cy} r={DIAL.cy - onDial(0, value)[1]} fill="none" stroke="#35588f" strokeOpacity={0.5} />
        ))}
        {SPOKES.map((year) => {
          const [x1, y1] = onDial(year * 12, 0);
          const [x2, y2] = onDial(year * 12, DIAL.max);
          const [x, y] = onDial(year * 12, DIAL.max * 1.1);
          return (
            <g key={year}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#35588f" strokeOpacity={0.35} />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize={19} fill="#94a3b8">
                {year === 0 ? "start" : `${year}y`}
              </text>
            </g>
          );
        })}
        {RINGS.slice(1).map((value) => (
          <text key={value} x={DIAL.cx + 4} y={onDial(0, value)[1] + 16} fontSize={18} fill="#cbd5e1">
            {value}
          </text>
        ))}
        {shown.map((c) => (
          <CycleLine key={c.number} cycle={c} t={t} xy={onDial} />
        ))}
      </svg>

      <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-4 py-4 sm:px-6">
        <button type="button" onClick={togglePlay} className={`rounded-full bg-cyan-300 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-200 ${FOCUS}`}>
          {isPlaying ? "Pause" : `Play cycle ${CURRENT.number}`}
        </button>
        <span data-testid="age" className="font-serif text-xl font-bold tabular-nums text-white">{age}</span>
        <input
          type="range"
          min={FROM}
          max={END}
          value={t}
          onChange={(event) => {
            setPlaying(false);
            setT(Number(event.target.value));
          }}
          aria-label="Months since the cycle began"
          aria-valuetext={age}
          className={`w-full accent-cyan-400 ${FOCUS}`}
        />
      </div>

      <div className="px-4 pb-4 sm:px-6">
        <table className="w-full table-fixed text-left text-xs sm:text-sm">
          <caption className="sr-only">Each cycle at the same age</caption>
          <thead className="text-slate-400">
            <tr>
              <th scope="col" className="w-[16%] py-1 font-medium">Cycle</th>
              <th scope="col" className="w-[36%] font-medium">That month</th>
              <th scope="col" className="w-[22%] text-right font-medium">Sunspot number</th>
              <th scope="col" className="w-[26%] text-right font-medium">Average since month {FROM}</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {CYCLES.map((c) => {
              const point = pointAt(c, t);
              const average = averageBetween(c, FROM, t);
              const ahead = monthAt(c.start, t) > MONTHLY[MONTHLY.length - 1][0];
              return (
                <tr key={c.number} data-testid={`row-${c.number}`} className="border-t border-white/10">
                  <th scope="row" className="py-1.5 font-bold" style={{ color: CYCLE_COLORS[c.number] }}>{c.number}</th>
                  <td>{point ? longMonth(point.month) : ahead ? "Not there yet" : "Cycle over"}</td>
                  <td className="text-right text-white">{point ? point.observed.toFixed(1) : "–"}</td>
                  <td className="text-right text-white">{average === null ? "–" : average.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="border-t border-white/10 px-4 py-5 sm:px-6">
        <h3 className="text-sm font-semibold text-white">Laid flat: 13-month average by months into the cycle</h3>
        <svg viewBox="0 0 600 258" role="img" aria-label={`Line chart of ${described}.`} className="mx-auto mt-3 block w-full max-w-2xl">
          {[0, 50, 100, 150, 200].map((value) => (
            <g key={value}>
              <line x1={LINE.left} x2={LINE.right} y1={onLine(0, value)[1]} y2={onLine(0, value)[1]} stroke="#35588f" strokeOpacity={0.4} />
              <text x={LINE.left - 8} y={onLine(0, value)[1] + 5} textAnchor="end" fontSize={19} fill="#94a3b8">{value}</text>
            </g>
          ))}
          {[0, 24, 48, 72, 96, 120, 144].map((month) => (
            <text key={month} x={onLine(month, 0)[0]} y={250} textAnchor="middle" fontSize={19} fill="#94a3b8">{month}</text>
          ))}
          <line x1={onLine(t, 0)[0]} x2={onLine(t, 0)[0]} y1={LINE.top} y2={LINE.bottom} stroke="#ffffff" strokeOpacity={0.45} strokeDasharray="4 4" />
          {shown.map((c) => (
            <CycleLine key={c.number} cycle={c} t={t} xy={onLine} />
          ))}
        </svg>
      </div>

      <p className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:px-6">
        NOAA&apos;s own count, which starts in {MONTHLY[0][0].slice(0, 4)} and differs from the international sunspot
        number. Source: NOAA Space Weather Prediction Center.
      </p>
    </section>
  );
}
