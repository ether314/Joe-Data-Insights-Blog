"use client";

import { useState, type ReactNode } from "react";
import json from "@/data/stories/global-balance-sheets.data.json";
import {
  comparedDebt,
  debtSummary,
  rankedDebt,
  rankedPositions,
  type BalanceSheetData,
  type DebtSector,
  type Ranked,
} from "@/data/stories/global-balance-sheets";

const data: BalanceSheetData = json;
const summary = debtSummary(data);
const compared = comparedDebt(data);

const SHORT = 12;
const SECTORS: { key: DebtSector; label: string }[] = [
  { key: "total", label: "All non-financial" },
  { key: "government", label: "Government" },
  { key: "households", label: "Households" },
  { key: "companies", label: "Companies" },
];

const percent = (value: number) => `${Math.round(value)}%`;
const signed = (value: number, unit: string) =>
  `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.round(Math.abs(value)).toLocaleString("en-US")}${unit}`;

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

function Panel({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/10 px-4 py-6 sm:px-7">
      <h3 className="font-serif text-xl font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-300">{note}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

interface Row {
  code: string;
  name: string;
  value: number;
  /** End-2020 value, drawn as a white tick. */
  previous: number | null;
  label: string;
  detail: string;
  accent: boolean;
}

/** Horizontal bars from a zero line, with negative values running left. */
function Bars({ rows }: { rows: Row[] }) {
  const [all, setAll] = useState(false);
  const values = rows.flatMap((row) => [row.value, row.previous ?? 0]);
  const low = Math.min(0, ...values);
  const span = Math.max(0, ...values) - low || 1;
  const at = (value: number) => ((value - low) / span) * 100;
  const shown = all ? rows : rows.slice(0, SHORT);

  return (
    <>
      <ol className="space-y-2">
        {shown.map((row) => (
          <li
            key={row.code}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)_6rem] items-center gap-2 sm:grid-cols-[10rem_minmax(0,1fr)_8rem] sm:gap-3"
          >
            <span className="text-xs leading-tight text-slate-200 sm:text-sm">{row.name}</span>
            <span aria-hidden="true" className="relative block h-4 rounded bg-white/5">
              <span
                className={`absolute inset-y-0 rounded motion-safe:transition-all motion-safe:duration-500 ${
                  row.accent
                    ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.55)]"
                    : "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.45)]"
                }`}
                style={{
                  left: `${Math.min(at(0), at(row.value))}%`,
                  width: `${Math.abs(at(row.value) - at(0))}%`,
                }}
              />
              {row.previous === null ? null : (
                <span className="absolute -inset-y-0.5 w-0.5 bg-white" style={{ left: `calc(${at(row.previous)}% - 1px)` }} />
              )}
              {low < 0 ? (
                <span className="absolute -inset-y-1 w-px bg-slate-400" style={{ left: `${at(0)}%` }} />
              ) : null}
            </span>
            <span className="text-right">
              <span className="block text-sm font-semibold tabular-nums text-white">{row.label}</span>
              <span className="block text-[0.6875rem] tabular-nums text-slate-400">{row.detail}</span>
            </span>
          </li>
        ))}
      </ol>
      {rows.length > SHORT ? (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll(!all)}
          className={`mt-4 rounded-full border border-cyan-300/50 px-4 py-1.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-300/10 ${focus}`}
        >
          {all ? `Show the first ${SHORT}` : `Show all ${rows.length}`}
        </button>
      ) : null}
    </>
  );
}

const levelRows = (rows: Ranked[], label: (value: number) => string): Row[] =>
  rows.map((row) => ({
    ...row,
    label: label(row.value),
    detail: row.previous === null ? "2020: no data" : `2020: ${label(row.previous)}`,
    accent: row.value < 0,
  }));

export function GlobalBalanceSheetsStory() {
  const [sector, setSector] = useState<DebtSector>("total");
  const changes: Row[] = compared.map((row) => ({
    code: row.code,
    name: row.name,
    value: row.change,
    previous: null,
    label: signed(row.change, " pts"),
    detail: `money ${signed(row.moneyChangePct, "%")}`,
    accent: row.moneyChangePct < 0,
  }));

  return (
    <div className="overflow-hidden rounded-2xl bg-[#0b1224] text-slate-100 shadow-xl">
      <header className="px-4 py-6 sm:px-7">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Who owes, who owns</p>
        <dl className="mt-4 grid grid-cols-3 gap-3">
          {[
            [`${summary.ratioDown} of ${summary.economies}`, "debt ratios fell, 2020 to 2025"],
            [`${summary.owesLess.length}`, "owes less money than in 2020"],
            [`${summary.ratioDownSince2019}`, "are below their 2019 ratio"],
          ].map(([figure, caption]) => (
            <div key={caption} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-xs leading-snug text-slate-300">{caption}</dt>
              <dd className="font-serif text-2xl font-bold text-cyan-300 sm:text-4xl">{figure}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Panel
        title="The ratio fell. The bill did not."
        note="Change in the debt of households, non-financial companies and government as a share of GDP, end-2020 to end-2025, in percentage points. Banks and other financial firms are not counted. Under each: the change in the same debt counted in national currency, not adjusted for inflation. Amber marks an economy that owes less money."
      >
        <Bars rows={changes} />
      </Panel>

      <Panel
        title="Who carries the most debt"
        note="Debt of households, non-financial companies and government as a share of GDP at end-2025; banks and other financial firms are not counted. The white tick is end-2020. An economy with no published figure is left out."
      >
        <div role="group" aria-label="Borrowing sector" className="mb-4 flex flex-wrap gap-2">
          {SECTORS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={sector === key}
              onClick={() => setSector(key)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${focus} ${
                sector === key ? "bg-cyan-300 text-slate-950" : "border border-white/25 text-slate-200 hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <Bars rows={levelRows(rankedDebt(data, sector), percent)} />
      </Panel>

      <Panel
        title="Who the world owes, and who owes the world"
        note="Net international investment position of OECD members at end-2025, as a share of GDP: foreign assets minus foreign liabilities. Right of the line is a net creditor, left (amber) a net debtor. The white tick is end-2020."
      >
        <Bars rows={levelRows(rankedPositions(data.netPosition.countries), (v) => signed(v, "%"))} />
      </Panel>

      <Panel
        title="Where households hold the most financial wealth"
        note="Financial assets minus debts of households (including non-profits that serve them) at end-2025, as a share of GDP, for OECD members with data. Homes and land are not counted. The white tick is end-2020."
      >
        <Bars rows={levelRows(rankedPositions(data.householdWealth.countries), percent)} />
      </Panel>

      <p className="border-t border-white/10 px-4 py-4 text-xs leading-relaxed text-slate-400 sm:px-7">
        Sources: BIS total credit statistics; OECD international investment position, financial balance sheets and
        annual national accounts. Retrieved {data.retrieved}.
      </p>
    </div>
  );
}
