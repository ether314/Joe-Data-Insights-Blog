"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { QUAKES, type Quake } from "@/data/stories/great-earthquakes.data";
import {
  GREAT,
  decadeCounts,
  largest,
  longDate,
  quakesInView,
  yearOf,
} from "@/data/stories/great-earthquakes.stats";
import { LAND_PATH, MAP } from "@/data/stories/world-land.data";

const FIRST = yearOf(QUAKES[0]);
const LAST = yearOf(QUAKES[QUAKES.length - 1]);
const DECADES = decadeCounts(QUAKES);
const TALLEST = Math.max(...DECADES.map((d) => d.total));
const MAJOR_COLOR = "#22d3ee";
const GREAT_COLOR = "#a78bfa";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

/** A point's place on a map `width` pixels wide, and the radius of its core. */
function place(quake: Quake, width: number) {
  const scale = width / MAP.width;
  return {
    x: ((((quake[2] - MAP.west) % 360) + 360) % 360) * scale,
    y: (MAP.north - quake[1]) * scale,
    r: (0.9 + (quake[4] - 7) ** 1.5 * 2.4) * Math.min(1.3, Math.max(0.55, width / 900)),
  };
}

function glowSprite(color: string) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const context = sprite.getContext("2d")!;
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, `${color}cc`);
  gradient.addColorStop(0.35, `${color}55`);
  gradient.addColorStop(1, `${color}00`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return sprite;
}

function ring(context: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, lineWidth: number) {
  context.beginPath();
  context.arc(x, y, r, 0, 2 * Math.PI);
  context.strokeStyle = color;
  context.lineWidth = lineWidth;
  context.stroke();
}

function draw(canvas: HTMLCanvasElement, width: number, quakes: Quake[], year: number, selected: Quake | null) {
  const ratio = window.devicePixelRatio || 1;
  const height = (width * MAP.height) / MAP.width;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  if (!context) return;

  const scale = width / MAP.width;
  context.setTransform(ratio * scale, 0, 0, ratio * scale, 0, 0);
  const land = new Path2D(LAND_PATH);
  context.fillStyle = "#14254a";
  context.fill(land);
  context.strokeStyle = "#35588f";
  context.lineWidth = 0.6 / scale;
  context.stroke(land);

  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const sprites = { major: glowSprite(MAJOR_COLOR), great: glowSprite(GREAT_COLOR) };
  // Small first, so the giants are never buried.
  const ordered = [...quakes].sort((a, b) => a[4] - b[4]);
  context.globalCompositeOperation = "lighter";
  for (const quake of ordered) {
    const { x, y, r } = place(quake, width);
    const current = yearOf(quake) === year;
    context.globalAlpha = current ? 0.95 : 0.22;
    const glow = r * 3.5;
    context.drawImage(quake[4] >= GREAT ? sprites.great : sprites.major, x - glow, y - glow, 2 * glow, 2 * glow);
  }
  context.globalCompositeOperation = "source-over";
  for (const quake of ordered) {
    const { x, y, r } = place(quake, width);
    const current = yearOf(quake) === year;
    context.globalAlpha = current ? 1 : 0.7;
    context.beginPath();
    context.arc(x, y, r, 0, 2 * Math.PI);
    context.fillStyle = quake[4] >= GREAT ? GREAT_COLOR : MAJOR_COLOR;
    context.fill();
    if (current) ring(context, x, y, r + 1.5, "#ffffff", 1);
  }
  context.globalAlpha = 1;
  if (selected) {
    const { x, y, r } = place(selected, width);
    ring(context, x, y, r + 5, "#ffffff", 2);
  }
}

const describe = (quake: Quake) =>
  `Magnitude ${quake[4].toFixed(1)}, ${quake[5]}, ${longDate(quake[0])}${quake[3] === null ? "" : `, ${quake[3]} km deep`}`;

export default function GreatEarthquakesDashboard() {
  const [year, setYear] = useState(LAST);
  const [onlyYear, setOnlyYear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<Quake | null>(null);
  const [width, setWidth] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const visible = useMemo(() => quakesInView(QUAKES, year, onlyYear), [year, onlyYear]);
  const top = useMemo(() => largest(visible, 5), [visible]);
  const greatCount = visible.filter((q) => q[4] >= GREAT).length;
  const picked = selected && visible.includes(selected) ? selected : null;
  const isPlaying = playing && year < LAST;

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (canvas.current && width) draw(canvas.current, width, visible, year, picked);
  }, [width, visible, year, picked]);

  useEffect(() => {
    if (!isPlaying) return;
    // With reduced motion the map changes a decade at a time, far less often.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(
      () => setYear((current) => Math.min(LAST, current + (calm ? 10 : 1))),
      calm ? 1500 : 220,
    );
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const goTo = (next: number) => {
    setPlaying(false);
    setYear(next);
  };

  const togglePlay = () => {
    if (isPlaying) {
      setPlaying(false);
      return;
    }
    if (year >= LAST) setYear(FIRST);
    setPlaying(true);
  };

  const pick = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - box.left;
    const py = event.clientY - box.top;
    let best: Quake | null = null;
    let bestDistance = 14;
    for (const quake of visible) {
      const { x, y, r } = place(quake, box.width);
      // Distance to the edge of the point, so a big quake wins over a small one under it.
      const distance = Math.hypot(px - x, py - y) - r;
      if (distance < bestDistance) {
        best = quake;
        bestDistance = distance;
      }
    }
    setSelected(best);
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-[#070d1f] text-slate-200 shadow-2xl ring-1 ring-cyan-400/20">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 pt-5 sm:px-6">
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">The map of major quakes</h3>
          <p className="mt-1 text-sm text-slate-400">Magnitude 7 and up. Bigger points are stronger quakes.</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
            <span><span aria-hidden className="mr-1.5 inline-block h-2 w-2 rounded-full bg-cyan-400" />7 to 7.9</span>
            <span><span aria-hidden className="mr-1.5 inline-block h-3 w-3 rounded-full bg-violet-400" />8 and up</span>
            <span><span aria-hidden className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border border-white" />struck in {year}</span>
          </p>
        </div>
        <dl className="flex gap-6 text-right">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Quakes shown</dt>
            <dd data-testid="shown" className="font-serif text-3xl font-bold tabular-nums text-cyan-300">{visible.length.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Magnitude 8+</dt>
            <dd className="font-serif text-3xl font-bold tabular-nums text-violet-300">{greatCount}</dd>
          </div>
        </dl>
      </div>

      <div ref={frame} className="mt-4 w-full">
        <canvas
          ref={canvas}
          role="img"
          aria-label={`World map of ${visible.length} earthquakes of magnitude 7 and up, ${onlyYear ? `in ${year}` : `from ${FIRST} to ${year}`}. The largest are listed below.`}
          className="block w-full cursor-crosshair"
          style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}
          onPointerDown={pick}
          onPointerMove={(event) => event.pointerType === "mouse" && pick(event)}
        />
      </div>
      <p className="min-h-[3rem] px-4 py-2 text-sm text-slate-300 sm:px-6">
        {picked ? describe(picked) : "Tap or point at a quake to see what it was."}
      </p>

      <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-4 py-4 sm:px-6">
        <button
          type="button"
          onClick={togglePlay}
          className={`rounded-full bg-cyan-300 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-200 ${FOCUS}`}
        >
          {isPlaying ? "Pause" : "Play the century"}
        </button>
        <output data-testid="year" className="font-serif text-3xl font-bold tabular-nums text-white">{year}</output>
        <label className="flex items-center gap-2 text-sm text-slate-300 sm:ml-auto">
          <input type="checkbox" checked={onlyYear} onChange={(event) => setOnlyYear(event.target.checked)} className={`h-4 w-4 accent-cyan-400 ${FOCUS}`} />
          This year only
        </label>
        <input
          type="range"
          min={FIRST}
          max={LAST}
          value={year}
          onChange={(event) => goTo(Number(event.target.value))}
          aria-label="Year"
          className={`w-full accent-cyan-400 ${FOCUS}`}
        />
      </div>

      <div className="grid gap-6 border-t border-white/10 px-4 py-5 sm:px-6 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <h3 className="text-sm font-semibold text-white">Quakes per decade</h3>
          <p className="text-xs text-slate-400">Choose a bar to move the map to the end of that decade.</p>
          <div className="mt-3 flex items-end gap-0.5 sm:gap-1.5">
            {DECADES.map((d) => {
              const end = Math.min(LAST, d.decade + 9);
              const active = year >= d.decade && year <= d.decade + 9;
              return (
                <button
                  key={d.decade}
                  type="button"
                  onClick={() => goTo(end)}
                  aria-pressed={active}
                  aria-label={`${d.decade}s: ${d.total} quakes, ${d.great} of magnitude 8 or higher`}
                  className={`flex min-w-0 flex-1 flex-col items-center rounded pb-1 pt-1 ${active ? "bg-white/10" : "hover:bg-white/5"} ${FOCUS}`}
                >
                  <span className="text-[0.625rem] tabular-nums text-slate-300">{d.total}</span>
                  <span className="mt-1 flex h-28 w-full flex-col justify-end px-px">
                    <span className="block w-full rounded-t-sm bg-violet-400" style={{ height: `${(100 * d.great) / TALLEST}%` }} />
                    <span className="block w-full bg-cyan-400" style={{ height: `${(100 * d.major) / TALLEST}%` }} />
                  </span>
                  <span className="mt-1 text-[0.625rem] tabular-nums text-slate-400">
                    {d.decade}
                    {d.decade + 9 >= LAST ? "*" : ""}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate-400">* Not a full decade yet.</p>
        </div>

        <div className="min-w-0 lg:col-span-2">
          <h3 className="text-sm font-semibold text-white">Largest on the map now</h3>
          {top.length === 0 ? <p className="mt-2 text-sm text-slate-400">No quakes to show.</p> : null}
          <ol className="mt-2 space-y-1">
            {top.map((quake) => (
              <li key={`${quake[0]}:${quake[1]}:${quake[2]}`}>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setSelected(quake);
                  }}
                  aria-pressed={picked === quake}
                  className={`flex w-full gap-3 rounded px-2 py-1.5 text-left text-sm ${picked === quake ? "bg-white/10" : "hover:bg-white/5"} ${FOCUS}`}
                >
                  <span className={`w-8 shrink-0 font-bold tabular-nums ${quake[4] >= GREAT ? "text-violet-300" : "text-cyan-300"}`}>{quake[4].toFixed(1)}</span>
                  <span className="min-w-0 break-words text-slate-200">
                    {quake[5]} <span className="text-slate-400">({yearOf(quake)})</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:px-6">
        Early detection was far sparser: with few seismographs, some early quakes may be missing and others have rough
        magnitudes and locations. Source: USGS earthquake catalog; map outline from Natural Earth.
      </p>
    </section>
  );
}
