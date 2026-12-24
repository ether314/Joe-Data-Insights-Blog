"use client";

import type { ReactNode } from "react";
import { ResponsiveContainer } from "recharts";

/** Shared pieces for lane 2 dashboards. Light surface only, like the article pages. */

export const SERIES = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"];
export const MUTED = "#475569";
export const GRID = "#e2e8f0";
export const NEUTRAL = "#94a3b8";

export const AXIS = {
  tick: { fill: MUTED, fontSize: 11 },
  tickLine: false,
  axisLine: { stroke: GRID },
} as const;

export const TOOLTIP = { contentStyle: { fontSize: 12, borderRadius: 8, borderColor: GRID }, labelStyle: { fontWeight: 700 } };

export const compact = (value: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);

export function VizShell({ slug, title, deck, source, children }: { slug: string; title: string; deck: string; source: string; children: ReactNode }) {
  return (
    <div data-viz={slug} className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left text-slate-900 shadow-sm">
      <div className="bg-slate-900 px-5 py-4">
        <p className="font-serif text-xl font-bold text-white">{title}</p>
        <p className="mt-1 text-sm text-slate-300">{deck}</p>
      </div>
      <div className="space-y-5 p-3 sm:p-5">{children}</div>
      <p className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">{source}</p>
    </div>
  );
}

export function Stats({ items }: { items: { label: string; value: string; note?: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <dt className="text-xs text-slate-600">{item.label}</dt>
          <dd className="mt-1 text-2xl font-bold text-slate-900">{item.value}</dd>
          {item.note ? <dd className="text-xs text-slate-500">{item.note}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

export function Panel({ title, subtitle, controls, legend, children }: { title: string; subtitle?: string; controls?: ReactNode; legend?: { label: string; color: string }[]; children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-xl border border-slate-200 p-3 sm:p-4">
      <p className="text-sm font-bold text-slate-900">{title}</p>
      {subtitle ? <p className="text-xs text-slate-500">{subtitle}</p> : null}
      {controls ? <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">{controls}</div> : null}
      {legend ? (
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: item.color }} />
              {item.label}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function Chart({ height = 300, children }: { height?: number; children: React.ReactElement }) {
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}

export function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { value: T; label: string }[]; value: T; onChange: (value: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1">
      <span className="mr-1 text-xs font-semibold text-slate-600">{label}</span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`rounded-md border px-2.5 py-1 text-xs ${option.value === value ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Select({ label, options, value, onChange }: { label: string; options: readonly { value: string; label: string }[]; value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-normal text-slate-800">
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function DataTable({ summary, head, rows, open }: { summary: string; head: string[]; rows: (string | number)[][]; open?: boolean }) {
  return (
    <details open={open} className="text-xs">
      <summary className="cursor-pointer font-semibold text-slate-600">{summary}</summary>
      <div className="mt-2 max-h-72 overflow-auto" tabIndex={0} role="group" aria-label="Data table">
        <table className="w-full border-collapse tabular-nums">
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col" className="sticky top-0 border-b border-slate-300 bg-white px-2 py-1 text-left font-semibold text-slate-700">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className="border-b border-slate-100 px-2 py-1 text-slate-700">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
