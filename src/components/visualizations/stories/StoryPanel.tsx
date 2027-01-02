"use client";

/** Shared dark panel with tabs, plus horizontal bars and a small line chart, for data stories. */
import { useState, type ReactNode } from "react";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

export interface Tab {
  key: string;
  label: string;
  body: ReactNode;
  note?: string;
}

export function StoryPanel({ title, sub, tabs, source }: { title: string; sub: string; tabs: Tab[]; source: string }) {
  const [key, setKey] = useState(tabs[0].key);
  const tab = tabs.find((t) => t.key === key) ?? tabs[0];
  return (
    // data-chart-raw: drawn dark to begin with, so the site theme must not redraw its colors.
    <section data-chart-raw className="overflow-hidden rounded-2xl bg-[#070d1f] text-slate-200 shadow-2xl ring-1 ring-cyan-400/20">
      <div className="px-4 pt-5 sm:px-6">
        <h3 className="font-serif text-2xl font-bold text-white">{title}</h3>
        <p className="mt-1 text-sm text-slate-400">{sub}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setKey(t.key)}
              aria-pressed={t.key === tab.key}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${t.key === tab.key ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-white/30 text-slate-200 hover:bg-white/10"} ${FOCUS}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 py-4 sm:px-6">{tab.body}</div>
      {tab.note ? <p className="px-4 pb-3 text-sm text-slate-300 sm:px-6">{tab.note}</p> : null}
      <p className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:px-6">{source}</p>
    </section>
  );
}

export interface Bar {
  label: string;
  /** Segments stacked left to right; one for a plain bar. */
  parts: { value: number; color: string; name?: string }[];
  text: string;
  sub?: string;
  faded?: boolean;
}

/** Labels sit above their bars, so long names stay readable on a phone. */
export function Bars({ bars, max }: { bars: Bar[]; max?: number }) {
  const widest = max ?? Math.max(...bars.map((b) => b.parts.reduce((sum, p) => sum + p.value, 0)));
  return (
    <ul className="space-y-2.5">
      {bars.map((bar) => (
        <li key={bar.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-slate-200">{bar.label}</span>
            <span className="shrink-0 font-semibold tabular-nums text-white">{bar.text}</span>
          </div>
          <div className={`mt-1 flex h-3 overflow-hidden rounded bg-white/10 ${bar.faded ? "opacity-55" : ""}`}>
            {bar.parts.map((p, i) => (
              <span
                key={p.name ?? i}
                title={p.name}
                style={{ width: `${(100 * p.value) / widest}%`, minWidth: p.value > 0 ? 2 : 0, background: p.color }}
              />
            ))}
          </div>
          {bar.sub ? <p className="mt-0.5 text-xs text-slate-400">{bar.sub}</p> : null}
        </li>
      ))}
    </ul>
  );
}

export function Legend({ items }: { items: { name: string; color: string }[] }) {
  return (
    <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
      {items.map((item) => (
        <li key={item.name}>
          <span aria-hidden className="mr-1.5 inline-block h-2 w-3 rounded-sm" style={{ background: item.color }} />
          {item.name}
        </li>
      ))}
    </ul>
  );
}

const WIDTH = 600;
const HEIGHT = 340;

export function Lines({
  series,
  from,
  to,
  format,
  label,
}: {
  series: { name: string; color: string; points: [number, number][] }[];
  from: number;
  to: number;
  format: (value: number) => string;
  label: string;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const top = Math.max(...series.flatMap((s) => s.points.map((p) => p[1])));
  const x = (year: number) => 58 + ((year - from) / (to - from)) * (WIDTH - 74);
  const y = (value: number) => HEIGHT - 28 - (value / top) * (HEIGHT - 44);
  const ranked = [...series].sort((a, b) => b.points[b.points.length - 1][1] - a.points[a.points.length - 1][1]);
  return (
    <div>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label} className="block w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1="58" x2={WIDTH - 16} y1={y(top * f)} y2={y(top * f)} stroke="#35588f" strokeOpacity="0.5" />
            <text x="52" y={y(top * f) + 4} textAnchor="end" fill="#94a3b8" className="text-[20px] sm:text-[13px]">
              {format(top * f)}
            </text>
          </g>
        ))}
        {[from, Math.round((from + to) / 2), to].map((year) => (
          <text key={year} x={x(year)} y={HEIGHT - 6} textAnchor={year === to ? "end" : "middle"} fill="#cbd5e1" className="text-[20px] sm:text-[13px]">
            {year}
          </text>
        ))}
        {series.map((s) => (
          <polyline
            key={s.name}
            points={s.points.map(([year, value]) => `${x(year).toFixed(1)},${y(value).toFixed(1)}`).join(" ")}
            fill="none"
            stroke={s.color}
            strokeWidth={picked === s.name ? 5 : 2.5}
            strokeOpacity={picked && picked !== s.name ? 0.2 : 1}
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
        {ranked.map((s) => (
          <li key={s.name}>
            <button
              type="button"
              onClick={() => setPicked(picked === s.name ? null : s.name)}
              aria-pressed={picked === s.name}
              className={`flex w-full items-baseline justify-between gap-3 rounded px-2 py-1 text-left text-sm ${picked === s.name ? "bg-white/15" : "hover:bg-white/10"} ${FOCUS}`}
            >
              <span>
                <span aria-hidden className="mr-2 inline-block h-1 w-4 align-middle" style={{ background: s.color }} />
                {s.name}
              </span>
              <span className="tabular-nums text-white">{format(s.points[s.points.length - 1][1])}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
