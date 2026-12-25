"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { FIREBALLS, type Fireball } from "@/data/stories/fireballs.data";
import {
  coordinates,
  dayOf,
  fireballsInView,
  formatTotalKt,
  isLocated,
  largest,
  mapPoint,
  pointRadius,
  totalKt,
  yearCounts,
  yearOf,
} from "@/data/stories/fireballs.stats";
import { longDate } from "@/data/stories/great-earthquakes.stats";
import { LAND_PATH, MAP } from "@/data/stories/world-land.data";

const YEARS = yearCounts(FIREBALLS);
const FIRST = YEARS[0].year;
const LAST = YEARS[YEARS.length - 1].year;
const TALLEST = Math.max(...YEARS.map((y) => y.count));
/** Fireballs from this impact energy up get the hot color. */
const BIG_KT = 10;
const COLOR = "#fbbf24";
const BIG_COLOR = "#fb3f6c";
/** The whole globe, pole to pole. The land path starts at latitude MAP.north, not at 90°. */
const HEIGHT = 180;
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

/** A point's place on a map `width` pixels wide, and the radius of its core. */
function place(fireball: Fireball, width: number) {
  const scale = width / MAP.width;
  const { x, y } = mapPoint(fireball[1]!, fireball[2]!, MAP.west);
  return { x: x * scale, y: y * scale, r: pointRadius(fireball[3]) * Math.min(1.3, Math.max(0.55, width / 900)) };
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

function ring(context: CanvasRenderingContext2D, x: number, y: number, r: number, lineWidth: number) {
  context.beginPath();
  context.arc(x, y, r, 0, 2 * Math.PI);
  context.strokeStyle = "#ffffff";
  context.lineWidth = lineWidth;
  context.stroke();
}

function draw(canvas: HTMLCanvasElement, width: number, fireballs: Fireball[], year: number, selected: Fireball | null) {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(((width * HEIGHT) / MAP.width) * ratio);
  const context = canvas.getContext("2d");
  if (!context) return;

  const scale = width / MAP.width;
  context.setTransform(ratio * scale, 0, 0, ratio * scale, 0, ratio * scale * (90 - MAP.north));
  const land = new Path2D(LAND_PATH);
  context.fillStyle = "#1a2245";
  context.fill(land);
  context.strokeStyle = "#454f86";
  context.lineWidth = 0.6 / scale;
  context.stroke(land);

  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const sprites = { usual: glowSprite(COLOR), big: glowSprite(BIG_COLOR) };
  // Biggest first, so a small point inside a big one stays visible.
  const ordered = fireballs.filter(isLocated).sort((a, b) => b[3] - a[3]);
  context.globalCompositeOperation = "lighter";
  for (const fireball of ordered) {
    const { x, y, r } = place(fireball, width);
    context.globalAlpha = yearOf(fireball) === year ? 0.9 : 0.25;
    const glow = r * 3;
    context.drawImage(fireball[3] >= BIG_KT ? sprites.big : sprites.usual, x - glow, y - glow, 2 * glow, 2 * glow);
  }
  context.globalCompositeOperation = "source-over";
  for (const fireball of ordered) {
    const { x, y, r } = place(fireball, width);
    const current = yearOf(fireball) === year;
    context.globalAlpha = current ? 0.95 : 0.65;
    context.beginPath();
    context.arc(x, y, r, 0, 2 * Math.PI);
    context.fillStyle = fireball[3] >= BIG_KT ? BIG_COLOR : COLOR;
    context.fill();
    if (current) ring(context, x, y, r + 1.5, 1);
  }
  context.globalAlpha = 1;
  if (selected && isLocated(selected)) {
    const { x, y, r } = place(selected, width);
    ring(context, x, y, r + 5, 2);
  }
}

const kt = (value: number) => `${value.toLocaleString("en-US", { maximumFractionDigits: 3 })} kt`;

const describe = (fireball: Fireball) =>
  [
    longDate(dayOf(fireball)),
    `${kt(fireball[3])} impact energy`,
    isLocated(fireball) ? coordinates(fireball) : "location not reported",
    fireball[4] === null ? "" : `${fireball[4]} km up`,
    fireball[5] === null ? "" : `${fireball[5]} km/s`,
  ]
    .filter(Boolean)
    .join(" · ");

export default function FireballsDashboard() {
  const [year, setYear] = useState(LAST);
  const [onlyYear, setOnlyYear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<Fireball | null>(null);
  const [width, setWidth] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const visible = useMemo(() => fireballsInView(FIREBALLS, year, onlyYear), [year, onlyYear]);
  const top = useMemo(() => largest(visible, 5), [visible]);
  const mapped = visible.filter(isLocated).length;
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
    // With reduced motion the map changes five years at a time, far less often.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(
      () => setYear((current) => Math.min(LAST, current + (calm ? 5 : 1))),
      calm ? 1500 : 400,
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
    let best: Fireball | null = null;
    let bestDistance = 14;
    let bestRadius = Infinity;
    for (const fireball of visible) {
      if (!isLocated(fireball)) continue;
      const { x, y, r } = place(fireball, box.width);
      // Distance to the edge of the point; inside several, the smallest (drawn on top) wins.
      const distance = Math.max(0, Math.hypot(px - x, py - y) - r);
      if (distance < bestDistance || (distance === bestDistance && r < bestRadius)) {
        best = fireball;
        bestDistance = distance;
        bestRadius = r;
      }
    }
    setSelected(best);
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-[#0a0a18] text-slate-200 shadow-2xl ring-1 ring-amber-400/20">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 pt-5 sm:px-6">
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">The fireball map</h3>
          <p className="mt-1 text-sm text-slate-400">Bigger points carry more impact energy (not to scale).</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
            <span><span aria-hidden className="mr-1.5 inline-block h-2 w-2 rounded-full bg-amber-400" />under {BIG_KT} kt</span>
            <span><span aria-hidden className="mr-1.5 inline-block h-3 w-3 rounded-full" style={{ background: BIG_COLOR }} />{BIG_KT} kt and up</span>
            <span><span aria-hidden className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border border-white" />recorded in {year}</span>
          </p>
        </div>
        <dl className="flex gap-5 text-right sm:gap-6">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Fireballs</dt>
            <dd data-testid="shown" className="font-serif text-3xl font-bold tabular-nums text-amber-300">{visible.length.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">On the map</dt>
            <dd data-testid="mapped" className="font-serif text-3xl font-bold tabular-nums text-white">{mapped.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Total kt</dt>
            <dd data-testid="total" className="font-serif text-3xl font-bold tabular-nums text-rose-300">{formatTotalKt(totalKt(visible))}</dd>
          </div>
        </dl>
      </div>

      <div ref={frame} className="mt-4 w-full">
        <canvas
          ref={canvas}
          role="img"
          aria-label={`World map of ${mapped} fireballs with a reported location, ${onlyYear ? `in ${year}` : `from ${FIRST} to ${year}`}. The largest are listed below.`}
          className="block w-full cursor-crosshair"
          style={{ aspectRatio: `${MAP.width} / ${HEIGHT}` }}
          onPointerDown={pick}
          onPointerMove={(event) => event.pointerType === "mouse" && pick(event)}
        />
      </div>
      <p className="min-h-[3rem] px-4 py-2 text-sm text-slate-300 sm:px-6">
        {picked ? describe(picked) : "Tap or point at a fireball to read its record."}
      </p>

      <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-4 py-4 sm:px-6">
        <button
          type="button"
          onClick={togglePlay}
          className={`rounded-full bg-amber-300 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-amber-200 ${FOCUS}`}
        >
          {isPlaying ? "Pause" : "Play the years"}
        </button>
        <span data-testid="year" className="font-serif text-3xl font-bold tabular-nums text-white">{year}</span>
        <label className="flex items-center gap-2 text-sm text-slate-300 sm:ml-auto">
          <input type="checkbox" checked={onlyYear} onChange={(event) => setOnlyYear(event.target.checked)} className={`h-4 w-4 accent-amber-400 ${FOCUS}`} />
          This year only
        </label>
        <input
          type="range"
          min={FIRST}
          max={LAST}
          value={year}
          onChange={(event) => goTo(Number(event.target.value))}
          aria-label="Year"
          className={`w-full accent-amber-400 ${FOCUS}`}
        />
      </div>

      <div className="grid gap-6 border-t border-white/10 px-4 py-5 sm:px-6 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <h3 className="text-sm font-semibold text-white">Fireballs listed per year</h3>
          <p className="text-xs text-slate-400">Choose a bar to move the map to that year. Counts show what was listed, not how often fireballs happen.</p>
          <div className="mt-3 flex gap-px">
            {YEARS.map((y) => (
              <button
                key={y.year}
                type="button"
                onClick={() => goTo(y.year)}
                aria-pressed={year === y.year}
                aria-label={`${y.year}: ${y.count} fireballs`}
                title={`${y.year}: ${y.count}`}
                className={`flex h-32 min-w-0 flex-1 flex-col justify-end ${year === y.year ? "bg-white/15" : "hover:bg-white/10"} ${FOCUS}`}
              >
                <span
                  className={`block w-full rounded-t-sm ${year === y.year ? "bg-[#fff]" : "bg-amber-400"}`}
                  style={{ height: `${(100 * y.count) / TALLEST}%` }}
                />
              </button>
            ))}
          </div>
          <div aria-hidden className="mt-1 flex justify-between text-[0.625rem] tabular-nums text-slate-400">
            <span>{FIRST}</span>
            <span>Tallest bar: {TALLEST}</span>
            <span>{LAST} (part)</span>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-2">
          <h3 className="text-sm font-semibold text-white">Most energetic in view</h3>
          {top.length === 0 ? <p className="mt-2 text-sm text-slate-400">None listed for this year.</p> : null}
          <ol className="mt-2 space-y-1">
            {top.map((fireball) => (
              <li key={fireball[0]}>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setSelected(fireball);
                  }}
                  aria-pressed={picked === fireball}
                  className={`flex w-full gap-3 rounded px-2 py-1.5 text-left text-sm ${picked === fireball ? "bg-white/10" : "hover:bg-white/5"} ${FOCUS}`}
                >
                  <span className={`w-14 shrink-0 font-bold tabular-nums ${fireball[3] >= BIG_KT ? "text-rose-300" : "text-amber-300"}`}>{kt(fireball[3])}</span>
                  <span className="min-w-0 break-words text-slate-200">
                    {longDate(dayOf(fireball))} <span className="text-slate-400">({isLocated(fireball) ? coordinates(fireball) : "no location"})</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:px-6">
        This is not every fireball: the list holds only the brightest ones recorded by US government sensors, and some
        entries have no location. Source: NASA/JPL CNEOS; map outline from Natural Earth.
      </p>
    </section>
  );
}
