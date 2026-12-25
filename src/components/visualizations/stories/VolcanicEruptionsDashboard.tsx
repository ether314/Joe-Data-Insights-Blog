"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import json from "@/data/stories/volcanic-eruptions.data.json";
import {
  ERAS,
  GIANT,
  centuryCounts,
  deadliest,
  inEra,
  isGiant,
  pointRadius,
  yearLabel,
  type Era,
  type Eruption,
  type EruptionData,
} from "@/data/stories/volcanic-eruptions";
import { LAND_PATH, MAP } from "@/data/stories/world-land.data";

const data: EruptionData = json;
const CENTURIES = centuryCounts(data.eruptions);
const TALLEST = Math.max(...CENTURIES.map((row) => row.total));

const COLOR = "#fb923c";
const GIANT_COLOR = "#fde047";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

/** A point's place on a map `width` pixels wide, and the radius of its core. */
function place(eruption: Eruption, width: number) {
  const scale = width / MAP.width;
  return {
    x: ((((eruption.lon - MAP.west) % 360) + 360) % 360) * scale,
    y: (MAP.north - eruption.lat) * scale,
    r: pointRadius(eruption.vei, width),
  };
}

function glowSprite(color: string) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const context = sprite.getContext("2d")!;
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, `${color}aa`);
  gradient.addColorStop(0.35, `${color}44`);
  gradient.addColorStop(1, `${color}00`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return sprite;
}

function circle(context: CanvasRenderingContext2D, x: number, y: number, r: number) {
  context.beginPath();
  context.arc(x, y, r, 0, 2 * Math.PI);
}

function draw(canvas: HTMLCanvasElement, width: number, eruptions: Eruption[], selected: Eruption | null) {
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
  const sprites = { other: glowSprite(COLOR), giant: glowSprite(GIANT_COLOR) };
  // Small first, so the giants are never buried.
  const ordered = [...eruptions].sort((a, b) => (a.vei ?? -1) - (b.vei ?? -1));
  context.globalCompositeOperation = "lighter";
  context.globalAlpha = 0.35;
  for (const eruption of ordered) {
    if (eruption.vei === null) continue;
    const { x, y, r } = place(eruption, width);
    const glow = r * 2.4;
    context.drawImage(isGiant(eruption) ? sprites.giant : sprites.other, x - glow, y - glow, 2 * glow, 2 * glow);
  }
  context.globalCompositeOperation = "source-over";
  for (const eruption of ordered) {
    const { x, y, r } = place(eruption, width);
    circle(context, x, y, r);
    if (eruption.vei === null) {
      context.globalAlpha = 0.8;
      context.strokeStyle = "#94a3b8";
      context.lineWidth = 1;
      context.stroke();
    } else {
      context.globalAlpha = 0.85;
      context.fillStyle = isGiant(eruption) ? GIANT_COLOR : COLOR;
      context.fill();
    }
  }
  context.globalAlpha = 1;
  if (selected) {
    const { x, y, r } = place(selected, width);
    circle(context, x, y, r + 5);
    context.strokeStyle = "#ffffff";
    context.lineWidth = 2;
    context.stroke();
  }
}

const describe = (eruption: Eruption) =>
  [
    `${eruption.name}${eruption.country ? `, ${eruption.country}` : ""}`,
    yearLabel(eruption.year),
    eruption.vei === null ? "not rated" : `VEI ${eruption.vei}`,
    eruption.deaths === null ? "no death toll recorded" : `${eruption.deaths.toLocaleString("en-US")} recorded deaths`,
  ].join(" · ");

const centuryName = (century: number) => {
  if (century === 0) return "BCE";
  const tens = century % 100;
  const suffix = tens > 10 && tens < 14 ? "th" : (["th", "st", "nd", "rd"][century % 10] ?? "th");
  return `${century}${suffix}`;
};

export function VolcanicEruptionsDashboard() {
  const [era, setEra] = useState<Era>(ERAS[0]);
  const [selected, setSelected] = useState<Eruption | null>(null);
  const [width, setWidth] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const visible = useMemo(() => inEra(data.eruptions, era), [era]);
  const top = useMemo(() => deadliest(visible, 5), [visible]);
  const picked = selected && visible.includes(selected) ? selected : null;

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (canvas.current && width) draw(canvas.current, width, visible, picked);
  }, [width, visible, picked]);

  const pick = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - box.left;
    const py = event.clientY - box.top;
    let best: Eruption | null = null;
    let bestDistance = 14;
    for (const eruption of visible) {
      const { x, y, r } = place(eruption, box.width);
      // Distance to the edge of the point, so a big eruption wins over a small one under it.
      const distance = Math.hypot(px - x, py - y) - r;
      if (distance < bestDistance) {
        best = eruption;
        bestDistance = distance;
      }
    }
    setSelected(best);
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-[#070d1f] text-slate-200 shadow-2xl ring-1 ring-cyan-400/20">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 pt-5 sm:px-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Fire on the map</p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-white">Significant eruptions on record</h3>
          <p className="mt-1 text-sm text-slate-400">Bigger points rate higher for explosive size (VEI).</p>
        </div>
        <dl className="flex gap-6 text-right">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Eruptions shown</dt>
            <dd data-testid="shown" className="font-serif text-3xl font-bold tabular-nums text-orange-300">{visible.length.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">VEI {GIANT} and up</dt>
            <dd className="font-serif text-3xl font-bold tabular-nums text-yellow-200">{visible.filter(isGiant).length}</dd>
          </div>
        </dl>
      </div>

      <div role="group" aria-label="Era" className="flex flex-wrap gap-2 px-4 pt-4 sm:px-6">
        {ERAS.map((option) => (
          <button
            key={option.key}
            type="button"
            aria-pressed={era === option}
            onClick={() => setEra(option)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${FOCUS} ${
              era === option ? "bg-cyan-300 text-slate-950" : "border border-white/25 text-slate-200 hover:bg-white/10"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div ref={frame} className="mt-4 w-full">
        <canvas
          ref={canvas}
          role="img"
          aria-label={`World map of ${visible.length} significant volcanic eruptions, ${era.label.toLowerCase()}. The deadliest are listed below.`}
          className="block w-full cursor-crosshair"
          style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}
          onPointerDown={pick}
          onPointerMove={(event) => event.pointerType === "mouse" && pick(event)}
        />
      </div>
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 pt-3 text-xs text-slate-300 sm:px-6">
        {[0, 2, 4, GIANT].map((vei) => (
          <span key={vei} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block rounded-full"
              data-testid="swatch"
              style={{ width: 2 * pointRadius(vei, width), height: 2 * pointRadius(vei, width), background: vei >= GIANT ? GIANT_COLOR : COLOR }}
            />
            VEI {vei}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            data-testid="swatch"
            className="inline-block rounded-full border border-slate-400"
            style={{ width: 2 * pointRadius(null, width), height: 2 * pointRadius(null, width) }}
          />
          Not rated
        </span>
      </p>
      <p data-testid="readout" className="min-h-[3.75rem] px-4 py-2 text-sm text-slate-200 sm:px-6">
        {picked ? describe(picked) : "Tap or point at an eruption to see what it was."}
      </p>

      <div className="grid gap-6 border-t border-white/10 px-4 py-5 sm:px-6 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <h3 className="text-sm font-semibold text-white">Eruptions listed per century</h3>
          <p className="text-xs leading-relaxed text-slate-400">
            Years CE after the BCE row. Yellow is VEI {GIANT} and up. The chosen era stays lit. The latest century is not over.
          </p>
          <ol className="mt-3 space-y-1">
            {CENTURIES.map((row) => {
              const lit = row.from >= era.from && row.to <= era.to;
              return (
                <li key={row.century} data-testid="century" data-lit={lit} className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.25rem] items-center gap-2">
                  <span className={`text-xs tabular-nums ${lit ? "text-slate-200" : "text-slate-400"}`}>{centuryName(row.century)}</span>
                  <span aria-hidden="true" className={`flex h-3 overflow-hidden rounded-sm bg-white/5 motion-safe:transition-opacity ${lit ? "" : "opacity-30"}`}>
                    <span className="bg-yellow-300" style={{ width: `${(100 * row.giant) / TALLEST}%` }} />
                    <span className="bg-orange-400" style={{ width: `${(100 * (row.total - row.giant)) / TALLEST}%` }} />
                  </span>
                  <span className={`text-right text-xs tabular-nums ${lit ? "font-semibold text-white" : "text-slate-400"}`}>
                    {row.total}
                    <span className="sr-only">
                      {" "}
                      eruptions, {row.giant} of VEI {GIANT} or higher
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="min-w-0 lg:col-span-2">
          <h3 className="text-sm font-semibold text-white">Most recorded deaths in this era</h3>
          <p className="text-xs text-slate-400">Linked tsunamis and earthquakes included.</p>
          {top.length === 0 ? <p className="mt-2 text-sm text-slate-400">No death tolls recorded.</p> : null}
          <ol className="mt-2 space-y-1">
            {top.map((eruption) => (
              <li key={eruption.id}>
                <button
                  type="button"
                  onClick={() => setSelected(eruption)}
                  aria-pressed={picked === eruption}
                  className={`flex w-full gap-3 rounded px-2 py-1.5 text-left text-sm ${picked === eruption ? "bg-white/10" : "hover:bg-white/5"} ${FOCUS}`}
                >
                  <span className="w-14 shrink-0 font-bold tabular-nums text-orange-300">{eruption.deaths!.toLocaleString("en-US")}</span>
                  <span className="min-w-0 break-words text-slate-200">
                    {eruption.name}{" "}
                    <span className="text-slate-400">
                      ({yearLabel(eruption.year)}, {eruption.vei === null ? "not rated" : `VEI ${eruption.vei}`})
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-lg border border-amber-300/30 bg-amber-300/10 p-3 text-xs leading-relaxed text-amber-100">
            <strong className="font-semibold">Early records are thin.</strong> Few early eruptions were written down or have
            been reconstructed since, so a short bar long ago does not mean quiet volcanoes. A blank death toll means no
            number is recorded, not that nobody died.
          </p>
        </div>
      </div>

      <p className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:px-6">
        Source: NOAA National Centers for Environmental Information, Significant Volcanic Eruptions Database, retrieved{" "}
        {data.retrieved}; map outline from Natural Earth. Death tolls include linked tsunamis and earthquakes.
      </p>
    </section>
  );
}
