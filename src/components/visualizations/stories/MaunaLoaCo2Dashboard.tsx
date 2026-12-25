"use client";

import { useEffect, useMemo, useState } from "react";
import { MONTHS } from "@/data/stories/mauna-loa-co2.data";
import {
  MONTH_NAMES,
  SPIRAL,
  monthName,
  passedPeak,
  seasonByDecade,
  spiralPath,
  spiralPoint,
  yearCycles,
} from "@/data/stories/mauna-loa-co2.stats";

const LAST = MONTHS.length - 1;
const FIRST_YEAR = MONTHS[0][0];
const LAST_YEAR = MONTHS[LAST][0];
const CYCLES = yearCycles(MONTHS);
const DECADES = seasonByDecade(MONTHS);
const RINGS = [320, 360, 400, 440];
/** Radius of the outer ring in drawing units. */
const SIZE = 250;
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

/** Cool colors for early years, warm ones for recent years. */
const yearColor = (year: number) => {
  const t = Math.min(1, (year - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR));
  return `hsl(${Math.round(570 - 215 * t) % 360} 85% 62%)`;
};

/** Where each year starts in MONTHS, and the last month its loop reaches (the next January). */
const LOOPS = MONTHS.map((m, i) => ({ year: m[0], month: m[1], from: i }))
  .filter((m) => m.month === 1 || m.from === 0)
  .map(({ year, from }, i, list) => ({ year, from, to: i + 1 < list.length ? list[i + 1].from : LAST }));
const FULL_PATHS = LOOPS.map((loop) => spiralPath(MONTHS, loop.from, loop.to, SIZE));

function Spiral({ index, ring }: { index: number; ring: number | null }) {
  const [year, month, ppm] = MONTHS[index];
  const dot = spiralPoint(month, ppm);
  const radius = (level: number) => ((level - SPIRAL.center) / (SPIRAL.edge - SPIRAL.center)) * SIZE;
  return (
    <svg
      viewBox="-290 -290 580 580"
      role="img"
      aria-label={`Spiral of monthly carbon dioxide at Mauna Loa, ${monthName(MONTHS[0])} to ${monthName(MONTHS[index])}. Each turn is a year; farther from the center is more carbon dioxide.`}
      className="mx-auto block w-full max-w-xl"
    >
      {RINGS.map((level) => (
        <circle key={level} r={radius(level)} fill="none" stroke="#35588f" strokeWidth="1" strokeOpacity="0.7" />
      ))}
      {MONTH_NAMES.map((name, i) => {
        const angle = (i / 12) * 2 * Math.PI;
        return (
          <text key={name} x={270 * Math.sin(angle)} y={-270 * Math.cos(angle) + 5} textAnchor="middle" fill="#cbd5e1" className="text-[22px] sm:text-[15px]">
            {name.slice(0, 3)}
          </text>
        );
      })}
      {LOOPS.map((loop, i) =>
        loop.from > index ? null : (
          <path
            key={loop.year}
            data-year={loop.year}
            d={index >= loop.to ? FULL_PATHS[i] : spiralPath(MONTHS, loop.from, index, SIZE)}
            fill="none"
            stroke={yearColor(loop.year)}
            strokeWidth={loop.year === year ? 3 : 1.4}
            strokeOpacity={loop.year === year ? 1 : 0.75}
            strokeLinejoin="round"
          />
        ),
      )}
      {ring === null ? null : <circle data-testid="ring" r={radius(ring)} fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="5 5" />}
      {/* Above the loops, with a dark edge, so the levels stay readable where lines cross them. */}
      {RINGS.map((level) => (
        <text key={level} y={-radius(level) + 4} textAnchor="middle" className="text-[20px] sm:text-[13px]" fill="#e2e8f0" stroke="#070d1f" strokeWidth="4" paintOrder="stroke">
          {level} ppm
        </text>
      ))}
      <circle cx={dot.x * SIZE} cy={dot.y * SIZE} r="6" fill="#ffffff" stroke={yearColor(year)} strokeWidth="3" />
    </svg>
  );
}

const WIDTH = 600;
const HEIGHT = 340;
const x = (month: number) => 46 + ((month - 1) / 11) * (WIDTH - 62);
const y = (value: number) => (HEIGHT - 28) / 2 - (value / 4) * ((HEIGHT - 28) / 2 - 12);

function Season({ index }: { index: number }) {
  const year = MONTHS[index][0];
  const current = MONTHS.slice(0, index + 1).filter((m) => m[0] === year);
  const line = (points: [number, number][]) => points.map(([month, value]) => `${x(month).toFixed(1)},${y(value).toFixed(1)}`).join(" ");
  return (
    <div className="mx-auto w-full max-w-2xl">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Seasonal cycle of carbon dioxide at Mauna Loa: the average for each decade and ${year}, in ppm above or below NOAA's trend.`}
        className="block w-full"
      >
        {[-4, -2, 0, 2, 4].map((value) => (
          <g key={value}>
            <line x1="46" x2={WIDTH - 16} y1={y(value)} y2={y(value)} stroke="#35588f" strokeOpacity={value === 0 ? 1 : 0.45} />
            <text x="38" y={y(value) + 4} textAnchor="end" fill="#94a3b8" className="text-[22px] sm:text-[13px]">{value > 0 ? `+${value}` : value}</text>
          </g>
        ))}
        {MONTH_NAMES.map((name, i) => (
          <text key={name} x={x(i + 1)} y={HEIGHT - 6} textAnchor="middle" fill="#cbd5e1" className="text-[22px] sm:text-[13px]">{name.slice(0, 3)}</text>
        ))}
        {DECADES.map((d) => (
          <polyline key={d.decade} points={line(d.values.map((v, i) => [i + 1, v]))} fill="none" stroke={yearColor(d.decade + 5)} strokeWidth="2" />
        ))}
        <polyline data-testid="season-year" points={line(current.map((m) => [m[1], m[2] - m[3]]))} fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="7 4" />
        {current.length ? <circle cx={x(current[current.length - 1][1])} cy={y(current[current.length - 1][2] - current[current.length - 1][3])} r="5" fill="#ffffff" /> : null}
      </svg>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-300">
        {DECADES.map((d) => (
          <li key={d.decade}>
            <span aria-hidden className="mr-1.5 inline-block h-1 w-4 align-middle" style={{ background: yearColor(d.decade + 5) }} />
            {/* The first decade on the chart holds a single full year, so it is named for that year. */}
            {d.decade < CYCLES[0].year ? CYCLES[0].year : `${d.decade}s${d.decade + 9 >= LAST_YEAR ? "*" : ""}`}
          </li>
        ))}
        <li><span aria-hidden className="mr-1.5 inline-block w-4 border-t-2 border-dashed border-white align-middle" />{year}</li>
      </ul>
      <p className="mt-2 text-center text-xs text-slate-400">
        ppm above or below NOAA&apos;s trend. Decade lines are averages of full years. * Not a full decade yet.
      </p>
    </div>
  );
}

export default function MaunaLoaCo2Dashboard() {
  const [index, setIndex] = useState(LAST);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<"spiral" | "season">("spiral");
  const [year, month, ppm] = MONTHS[index];
  const isPlaying = playing && index < LAST;
  // The comparison needs a whole year: until the chart reaches December, show the latest full year before this one.
  const through = month === 12 ? year : year - 1;
  const summary = useMemo(() => CYCLES.filter((c) => c.year <= through).at(-1), [through]);
  const old = summary ? passedPeak(CYCLES, summary.year, summary.low[2]) : null;

  useEffect(() => {
    if (!isPlaying) return;
    // With reduced motion the chart jumps ten years at a time, far less often.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(
      () => setIndex((current) => Math.min(LAST, current + (calm ? 120 : 4))),
      calm ? 1500 : 60,
    );
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const togglePlay = () => {
    if (isPlaying) {
      setPlaying(false);
      return;
    }
    if (index >= LAST) setIndex(0);
    setPlaying(true);
  };

  return (
    // data-chart-raw: drawn dark to begin with, so the site theme must not redraw its white ring and lines.
    <section data-chart-raw className="overflow-hidden rounded-2xl bg-[#070d1f] text-slate-200 shadow-2xl ring-1 ring-cyan-400/20">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 pt-5 sm:px-6">
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">The CO2 spiral</h3>
          <p className="mt-1 text-sm text-slate-400">Monthly carbon dioxide at Mauna Loa, parts per million.</p>
          <div className="mt-3 flex gap-2">
            {(["spiral", "season"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                aria-pressed={view === key}
                // A literal white: the site's dark theme redraws the named white background as a dark surface.
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${view === key ? "border-white bg-[#fff] text-slate-950" : "border-white/30 text-slate-200 hover:bg-white/10"} ${FOCUS}`}
              >
                {key === "spiral" ? "Spiral" : "Seasonal cycle"}
              </button>
            ))}
          </div>
        </div>
        <div className="text-right">
          <p data-testid="when" className="text-xs uppercase tracking-wide text-slate-400">{monthName(MONTHS[index])}</p>
          <p className="font-serif text-4xl font-bold tabular-nums" style={{ color: yearColor(year) }}>
            <span data-testid="ppm">{ppm.toFixed(2)}</span> <span className="text-base text-slate-400">ppm</span>
          </p>
        </div>
      </div>

      <div className="px-2 py-4 sm:px-6">
        {view === "spiral" ? <Spiral index={index} ring={old ? old.peak[2] : null} /> : <Season index={index} />}
      </div>

      <p data-testid="passed" className="min-h-[4rem] px-4 pb-3 text-center text-sm text-slate-200 sm:px-6">
        {!summary || summary.year === CYCLES[0].year
          ? `The record starts in ${monthName(MONTHS[0])}.`
          : old
            ? `In ${summary.year}, even the lowest month (${summary.low[2].toFixed(2)} ppm) was higher than every month of ${old.year}.${view === "spiral" ? ` The dashed ring marks the ${old.year} peak.` : ""}`
            : `In ${summary.year}, the lowest month had not yet topped the peak of any earlier full year (the first is ${CYCLES[0].year}).`}
      </p>

      <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-4 py-4 sm:px-6">
        <button type="button" onClick={togglePlay} className={`rounded-full bg-cyan-300 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-200 ${FOCUS}`}>
          {isPlaying ? "Pause" : "Play the record"}
        </button>
        <input
          type="range"
          min={0}
          max={LAST}
          value={index}
          onChange={(event) => {
            setPlaying(false);
            setIndex(Number(event.target.value));
          }}
          aria-label="Month"
          aria-valuetext={`${monthName(MONTHS[index])}, ${ppm.toFixed(2)} ppm`}
          className={`min-w-0 flex-1 basis-52 accent-cyan-400 ${FOCUS}`}
        />
      </div>

      <p className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:px-6">
        The center of the spiral is {SPIRAL.center} ppm, not zero. Source: NOAA Global Monitoring Laboratory and Scripps
        Institution of Oceanography. December 2022 to early July 2023 was measured on nearby Maunakea.
      </p>
    </section>
  );
}
