"use client";

/**
 * Restored from the published page: the original source was never committed.
 * Converted from the compiled script in recovered/humanoid-robot-platforms-compared-2026/,
 * so names inside functions are still short. The data is in ./data.json.
 */
import { createContext, useContext, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import data from "./data.json";

const {
  AS_OF,
  TAKEAWAYS,
  RESEARCH_GAPS,
  ROWS,
  MAKERS,
  OTHER_PRODUCERS,
  CENSUS_GAPS,
  MARKET_FIGURES,
  SHIPMENTS,
  FORECASTS,
  PRICE_BENCHMARKS,
  COST_ITEMS,
  BATTERY_NOTES,
  MEMORY_NOTES,
  COMPUTE_MODULES,
  PHOTOS,
  VIDEOS,
} = data;
let o;
let CLASS_LABEL = {
    B: "Full-size biped",
    W: "Wheeled base",
    S: "Small / consumer / education",
  },
  k = [
    "Not verified: AMD Versal AI Edge Gen 2, Black Sesame Wudang/Huashan, Huawei Ascend/Atlas, Ambarella CV, Axera AX650, NVIDIA DRIVE Thor and Mobileye EyeQ6 specs (pages returned 403/503, were garbled, or the search quota ran out).",
    "Mobileye agreed to acquire Mentee Robotics for about $900M (announced Jan 2026, Wikipedia); no humanoid chip spec found.",
    "No Bernstein, Citi, UBS or TrendForce BOM split found (TrendForce appears only as a shipment forecast above 50,000 units in 2026); Goldman, Morgan Stanley and McKinsey primaries were unreadable.",
    "Cell suppliers, chemistry, Wh/kg and pack certifications are undisclosed for nearly all robots; Atlas, Digit, Apollo, Walker S2 and Optimus Gen 2/3 capacities are not published.",
    "The shared web-search quota ran out after about 20 searches; null here means not found on fetched pages, not proof the maker withholds it.",
    "AgiBot product brochures (over 10 MB) could not be fetched; they may hold A2/A3/X2 compute details. Fourier, Tiangong, Noetix, Dobot and Sanctuary pages gave no compute or battery specs.",
  ];
function formatUsd(e) {
  return null != e && Number.isFinite(e)
    ? e >= 1e9
      ? `$${(e / 1e9).toFixed(e >= 1e10 ? 0 : 1)}B`
      : e >= 1e6
        ? `$${(e / 1e6).toFixed(e >= 1e7 ? 0 : 1)}M`
        : e >= 1e4
          ? `$${(e / 1e3).toFixed(1)}k`
          : `$${Math.round(e).toLocaleString("en-US")}`
    : "—";
}
function formatNumber(e, o = 0) {
  return null != e && Number.isFinite(e)
    ? e.toLocaleString("en-US", {
        maximumFractionDigits: o,
      })
    : "—";
}
function SourceLink({ src: e }) {
  return e && e[1] ? (
    <a
      href={e[1]}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-900"
    >
      {e[0] || "Source"}
    </a>
  ) : (
    <span className="text-slate-400">—</span>
  );
}
function DataTable({
  rows: e,
  cols: o,
  caption: n,
  pageSize: t = 12,
  searchText: s,
  initialSort: r,
  rowKey: c,
  extraControls: d,
}) {
  let [l, u] = (0, useState)(0),
    [p, m] = (0, useState)(""),
    [h, b] = (0, useState)(r ?? null),
    g = (0, useMemo)(() => {
      let i = p.trim().toLowerCase(),
        a = i && s ? e.filter((e) => s(e).toLowerCase().includes(i)) : e,
        n = h ? o.find((e) => e.key === h.key) : undefined;
      if (n?.sort && h) {
        let e = n.sort,
          o = "asc" === h.dir ? 1 : -1;
        a = [...a].sort((i, a) => {
          let n = e(i),
            t = e(a);
          return null == n && null == t
            ? 0
            : null == n
              ? 1
              : null == t
                ? -1
                : "number" == typeof n && "number" == typeof t
                  ? (n - t) * o
                  : String(n).localeCompare(String(t)) * o;
        });
      }
      return a;
    }, [e, o, p, h, s]),
    f = Math.max(1, Math.ceil(g.length / t)),
    w = Math.min(l, f - 1),
    y = g.slice(w * t, w * t + t);
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {s ? (
          <input
            type="search"
            value={p}
            onChange={(e) => {
              (m(e.target.value), u(0));
            }}
            placeholder="Search this table"
            aria-label={`Search: ${n}`}
            className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 sm:w-64"
          />
        ) : null}
        {d}
        <span className="text-xs text-slate-500" role="status">
          {g.length.toLocaleString("en-US")}
          {" row"}
          {1 === g.length ? "" : "s"}
        </span>
      </div>
      <div
        className="overflow-x-auto rounded-lg border border-slate-200"
        role="group"
        aria-label={n}
        tabIndex={0}
      >
        <table className="min-w-full border-collapse text-left text-sm">
          <caption className="sr-only">{n}</caption>
          <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              {o.map((e) => {
                let o = h?.key === e.key;
                return (
                  <th
                    key={e.key}
                    scope="col"
                    aria-sort={
                      o
                        ? h?.dir === "asc"
                          ? "ascending"
                          : "descending"
                        : undefined
                    }
                    className={`whitespace-nowrap px-3 py-2 font-semibold ${e.num ? "text-right" : ""}`}
                  >
                    {e.sort ? (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 uppercase tracking-wide hover:text-slate-900"
                        onClick={() => {
                          (b((o) =>
                            o?.key === e.key
                              ? {
                                  key: e.key,
                                  dir: "asc" === o.dir ? "desc" : "asc",
                                }
                              : {
                                  key: e.key,
                                  dir: e.num ? "desc" : "asc",
                                },
                          ),
                            u(0));
                        }}
                      >
                        {e.label}
                        <span aria-hidden="true" className="text-[10px]">
                          {o ? (h?.dir === "asc" ? "▲" : "▼") : ""}
                        </span>
                      </button>
                    ) : (
                      e.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {y.map((e, a) => (
              <tr
                key={c(e, a)}
                className="border-t border-slate-100 align-top odd:bg-white even:bg-slate-50/60"
              >
                {o.map((o) => (
                  <td
                    key={o.key}
                    className={`px-3 py-2 ${o.num ? "whitespace-nowrap text-right tabular-nums" : ""} ${o.wrap ? "min-w-[14rem] max-w-md text-xs leading-snug text-slate-600" : "whitespace-nowrap"}`}
                  >
                    {o.render(e)}
                  </td>
                ))}
              </tr>
            ))}
            {0 === y.length ? (
              <tr>
                <td
                  colSpan={o.length}
                  className="px-3 py-6 text-center text-slate-500"
                >
                  No rows match.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      {f > 1 ? (
        <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
          <button
            type="button"
            disabled={0 === w}
            onClick={() => u(w - 1)}
            className="rounded-lg bg-slate-100 px-3 py-1.5 font-medium hover:bg-slate-200 disabled:opacity-40"
          >
            Previous
          </button>
          <span>
            {"Page "}
            {w + 1}
            {" of "}
            {f}
          </span>
          <button
            type="button"
            disabled={w >= f - 1}
            onClick={() => u(w + 1)}
            className="rounded-lg bg-slate-100 px-3 py-1.5 font-medium hover:bg-slate-200 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}
let GALLERY_CLASSES = ["B", "W", "S"],
  VIDEO_KIND = {
    official: "Maker channel",
    press: "Press video",
    other: "Third-party video",
  },
  unveilYear = (e) => {
    let o = e.u ? Number(String(e.u).slice(0, 4)) : NaN;
    return Number.isFinite(o) ? o : null;
  },
  fullName = (e) => `${e.p} ${e.m}`.replace(/\s+/g, " ").trim();
function MediaGallery({
  versions: e,
  statusLabel: o,
  statusOrder: n,
  classColor: t,
}) {
  let [s, r] = (0, useState)("all"),
    [c, d] = (0, useState)("new"),
    [l, u] = (0, useState)("all"),
    [p, m] = (0, useState)(null),
    [h, b] = (0, useState)({
      B: 12,
      W: 12,
      S: 12,
    }),
    g = (0, useMemo)(() => e.filter((e) => PHOTOS[e.id] || VIDEOS[e.id]), [e]),
    w = (0, useMemo)(
      () =>
        [
          ...g.filter(
            (e) =>
              ("all" === s || e.s === s) &&
              ("video" === l
                ? !!VIDEOS[e.id]
                : "exact" !== l || PHOTOS[e.id]?.k === "exact"),
          ),
        ].sort((e, o) => {
          if ("az" === c) return fullName(e).localeCompare(fullName(o));
          let i = unveilYear(e),
            a = unveilYear(o);
          return null == i && null == a
            ? fullName(e).localeCompare(fullName(o))
            : null == i
              ? 1
              : null == a
                ? -1
                : "new" === c
                  ? a - i
                  : i - a;
        }),
      [g, s, l, c],
    ),
    y = w.filter((e) => PHOTOS[e.id]).length,
    k = w.filter((e) => VIDEOS[e.id]).length,
    v = (e) =>
      `rounded-md px-3 py-1.5 text-sm font-medium transition ${e ? "bg-slate-900 text-white shadow-sm" : "text-slate-700 hover:bg-white"}`;
  return (
    <div className="space-y-6">
      <div className="rounded-lg border-l-4 border-teal-600 bg-teal-50 px-4 py-3 text-sm leading-relaxed text-slate-800">
        {w.length.toLocaleString("en-US")}
        {" versions in your year range have a photo or a demo video:"}{" "}
        {y.toLocaleString("en-US")}
        {" photos and "}
        {k.toLocaleString("en-US")}
        {
          " videos. Only openly licensed photos are shown, each with its credit, license and source page. Videos load from YouTube only when you press play. "
        }
        {e.length - g.length}
        {" versions in the range have neither."}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label="Show"
          className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
        >
          {[
            ["all", "All with media"],
            ["video", "Has a demo video"],
            ["exact", "Photo of this exact model"],
          ].map(([e, o]) => (
            <button
              key={e}
              type="button"
              aria-pressed={l === e}
              onClick={() => u(e)}
              className={v(l === e)}
            >
              {o}
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label="Sort"
          className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
        >
          {[
            ["new", "Newest first"],
            ["old", "Oldest first"],
            ["az", "A to Z"],
          ].map(([e, o]) => (
            <button
              key={e}
              type="button"
              aria-pressed={c === e}
              onClick={() => d(e)}
              className={v(c === e)}
            >
              {o}
            </button>
          ))}
        </div>
        <select
          aria-label="Status filter"
          value={s}
          onChange={(e) => r(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm"
        >
          <option value="all">All statuses</option>
          {n.map((e) => (
            <option key={e} value={e}>
              {o[e] ?? e}
            </option>
          ))}
        </select>
      </div>
      {GALLERY_CLASSES.map((e) => {
        let a = w.filter((o) => o.c === e),
          n = h[e] ?? 12;
        return (
          <section key={e} aria-label={CLASS_LABEL[e]}>
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{
                  background: t[e],
                }}
                aria-hidden="true"
              />
              {CLASS_LABEL[e]}
              <span className="text-sm font-medium text-slate-500">
                {a.length}
                {" version"}
                {1 === a.length ? "" : "s"}
              </span>
            </h3>
            {0 === a.length ? (
              <p className="rounded-lg border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                No versions of this type match the current filters.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {a.slice(0, n).map((e) => (
                  <MediaCard
                    key={e.id}
                    m={e}
                    statusText={o[e.s] ?? e.s}
                    playing={p === e.id}
                    onPlay={() => m((o) => (o === e.id ? null : e.id))}
                  />
                ))}
              </div>
            )}
            {a.length > n ? (
              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={() =>
                    b((o) => ({
                      ...o,
                      [e]: n + 12,
                    }))
                  }
                  className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200"
                >
                  {"Show "}
                  {Math.min(12, a.length - n)}
                  {" more ("}
                  {a.length - n}
                  {" left)"}
                </button>
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
function MediaCard({ m: e, statusText: o, playing: a, onPlay: n }) {
  let t = PHOTOS[e.id],
    s = VIDEOS[e.id],
    r = unveilYear(e),
    c = fullName(e);
  return (
    <figure className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[4/5] bg-slate-100">
        {a && s ? (
          <div className="absolute inset-0 flex items-center bg-black">
            <iframe
              className="aspect-video w-full"
              src={`https://www.youtube-nocookie.com/embed/${s.i}?autoplay=1&rel=0`}
              title={`Demo video: ${s.t}`}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen={true}
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        ) : t ? (
          <img
            src={`/images/humanoids/${t.f}`}
            alt={`${c}${"family" === t.k ? " (photo of a related model in the same family)" : ""}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-slate-600">
            No openly licensed photo to show
          </div>
        )}
        {s ? (
          <button
            type="button"
            onClick={n}
            aria-pressed={a}
            className="absolute bottom-2 right-2 rounded-full bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-white shadow hover:bg-slate-900"
          >
            {a ? "Close video" : "▶ Demo video"}
          </button>
        ) : null}
      </div>
      <figcaption className="flex flex-1 flex-col gap-1 p-3 text-sm">
        <p className="font-semibold leading-snug text-slate-900">{c}</p>
        <p className="text-xs text-slate-600">
          {o}
          {null != r ? ` \xb7 unveiled ${e.u}` : " · no unveiling date"}
        </p>
        {t ? (
          <p className="text-[11px] leading-snug text-slate-500">
            {"family" === t.k ? (
              <span className="font-medium text-amber-700">
                {"Photo of a related model. "}
              </span>
            ) : null}
            {"Photo: "}
            {t.a ?? "credit not given"}
            {t.l ? (
              <>
                {" · "}
                {t.lu ? (
                  <a
                    href={t.lu}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="underline"
                  >
                    {t.l}
                  </a>
                ) : (
                  t.l
                )}
              </>
            ) : null}
            {t.u ? (
              <>
                {" · "}
                <a
                  href={t.u}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-teal-700 underline"
                >
                  source
                </a>
              </>
            ) : null}
          </p>
        ) : null}
        {s ? (
          <p className="text-[11px] leading-snug text-slate-500">
            <span className="font-medium text-slate-700">
              {VIDEO_KIND[s.k ?? "other"] ?? "Video"}:
            </span>{" "}
            {s.t}
            {s.ch ? ` (${s.ch})` : ""}
            {" · "}
            <a
              href={`https://www.youtube.com/watch?v=${s.i}`}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-teal-700 underline"
            >
              open on YouTube
            </a>
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}
let INK = "#0f172a",
  TEAL = "#0d9488",
  AMBER = "#d97706",
  SKY = "#0284c7",
  ROSE = "#e11d48",
  SLATE = "#64748b",
  PALE = "#cbd5e1",
  CLASSES = ["B", "W", "S"],
  CLASS_COLOR = {
    B: SKY,
    W: TEAL,
    S: AMBER,
  },
  // Darker shades of CLASS_COLOR, so white label text on them stays readable.
  CLASS_PILL = {
    B: "#0369a1",
    W: "#0f766e",
    S: "#b45309",
  },
  CLASS_SHORT = {
    B: "Full-size",
    W: "Wheeled",
    S: "Small",
  },
  STATUS_ORDER = [
    "shipping",
    "limited-pilot",
    "preorder",
    "announced",
    "prototype",
    "discontinued",
  ],
  STATUS_LABEL = {
    shipping: "Shipping",
    "limited-pilot": "Pilot",
    preorder: "Preorder",
    announced: "Announced",
    prototype: "Prototype",
    discontinued: "Retired",
  },
  STATUS_COLOR = {
    shipping: TEAL,
    "limited-pilot": SKY,
    preorder: "#7c3aed",
    announced: AMBER,
    prototype: SLATE,
    discontinued: PALE,
  },
  ON_OFFER = new Set(["shipping", "limited-pilot", "preorder"]),
  VERSIONS = ROWS.filter((e) => !e.cfg),
  median = (e) => {
    if (!e.length) return null;
    let o = [...e].sort((e, o) => e - o),
      i = Math.floor(o.length / 2);
    return o.length % 2 ? o[i] : (o[i - 1] + o[i]) / 2;
  },
  countBy = (e, o) => {
    let i = {};
    return (
      e.forEach((e) => {
        let a = o(e);
        i[a] = (i[a] ?? 0) + 1;
      }),
      i
    );
  },
  isOrderable = (e) =>
    ON_OFFER.has(e.s) &&
    ("list" === e.pb || "preorder" === e.pb) &&
    "number" == typeof e.usd,
  yearOf = (e) => {
    let o = e.u ? Number(String(e.u).slice(0, 4)) : NaN;
    return Number.isFinite(o) ? o : null;
  },
  DATED_YEARS = VERSIONS.map(yearOf).filter((e) => null != e),
  FIRST_YEAR = Math.min(...DATED_YEARS),
  LAST_YEAR = Math.max(...DATED_YEARS),
  YEARS = Array.from(
    {
      length: LAST_YEAR - FIRST_YEAR + 1,
    },
    (e, o) => FIRST_YEAR + o,
  ),
  DATED_COUNT = DATED_YEARS.length,
  RECENT_COUNT = DATED_YEARS.filter((e) => e >= 2024).length,
  VERSIONS_PER_YEAR =
    ((o = {}),
    VERSIONS.forEach((e) => {
      let i = e.u ? Number(String(e.u).slice(0, 4)) : NaN,
        a = Number.isNaN(i) ? "Unknown" : String(i);
      o[a] = (o[a] ?? 0) + 1;
    }),
    [...YEARS.map(String), "Unknown"].map((e) => ({
      name: e,
      versions: o[e] ?? 0,
    }))),
  ef = {
    list: "List price",
    preorder: "Preorder price",
    "quote-range": "Quoted range",
    estimate: "Estimate (not orderable)",
    target: "Target (not orderable)",
    "lease/RaaS": "Lease or per-hour",
    subscription: "Subscription",
    none: "No public price",
  },
  ew = {
    rated: "Rated by maker",
    "demo-claimed": "Claimed in a demo",
    target: "Target",
    measured: "Measured independently",
    undisclosed: "Basis not stated",
  },
  ey = ["open-source", "open-sdk", "closed-sdk", "closed", "unknown"],
  ek = {
    "open-source": "Open source",
    "open-sdk": "Open SDK",
    "closed-sdk": "Closed SDK",
    closed: "Closed",
    unknown: "Not stated",
  },
  ev = {
    "open-source": TEAL,
    "open-sdk": SKY,
    "closed-sdk": AMBER,
    closed: ROSE,
    unknown: PALE,
  },
  eA = [
    "independent-verification",
    "customer-deployment",
    "company-demo",
    "claim-only",
  ],
  ex = {
    "independent-verification": "Independently verified",
    "customer-deployment": "Named customer deployment",
    "company-demo": "Company demo",
    "claim-only": "Claim only",
  },
  eS = {
    "independent-verification": INK,
    "customer-deployment": TEAL,
    "company-demo": AMBER,
    "claim-only": PALE,
  },
  eR = ["mostly-autonomous", "mixed", "teleop-heavy", "unknown"],
  eI = {
    "mostly-autonomous": "Mostly autonomous",
    mixed: "Mixed",
    "teleop-heavy": "Teleoperation-heavy",
    unknown: "Not stated",
  },
  eD = {
    "mostly-autonomous": TEAL,
    mixed: SKY,
    "teleop-heavy": ROSE,
    unknown: PALE,
  };
function eB(e, o, i) {
  return CLASSES.map((a) => {
    let n = e.filter((e) => e.c === a),
      t = countBy(n, (e) => i(e) ?? "unknown"),
      s = o.map((e) =>
        n.length ? Math.round(((t[e] ?? 0) / n.length) * 1e3) : 0,
      );
    if (n.length) {
      let e = 1e3 - s.reduce((e, o) => e + o, 0);
      0 !== e && (s[s.indexOf(Math.max(...s))] += e);
    }
    return {
      name: CLASS_LABEL[a],
      n: n.length,
      ...Object.fromEntries(o.map((e, o) => [e, s[o] / 10])),
      ...Object.fromEntries(o.map((e) => [`${e}#`, t[e] ?? 0])),
    };
  });
}
let StatsContext = (0, createContext)(null);
function useStats() {
  let e = (0, useContext)(StatsContext);
  if (!e) throw Error("Stats context missing");
  return e;
}
let VALUATIONS = MAKERS.filter((e) => e.val)
    .map((e) => ({
      name: e.n.replace(/\s*\(.*\)$/, ""),
      billions: e.val / 1e9,
    }))
    .sort((e, o) => o.billions - e.billions),
  FUNDING = MAKERS.filter((e) => e.fund)
    .map((e) => ({
      name: e.n.replace(/\s*\(.*\)$/, ""),
      billions: e.fund / 1e9,
    }))
    .sort((e, o) => o.billions - e.billions),
  eT = {
    official: 3,
    reported: 2,
    estimated: 1,
  },
  eO = {
    official: INK,
    reported: TEAL,
    estimated: "#5eead4",
  },
  eP = Array.from(
    new Set(SHIPMENTS.map((e) => e.year).filter((e) => "number" == typeof e)),
  ).sort((e, o) => o - e),
  eE = SHIPMENTS.filter((e) => "number" != typeof e.units).length;
function Segmented({ value: e, onChange: o, options: a, label: n }) {
  return (
    <div
      role="group"
      aria-label={n}
      className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
    >
      {a.map((a) => (
        <button
          key={a.id}
          type="button"
          aria-pressed={e === a.id}
          onClick={() => o(a.id)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${e === a.id ? "bg-slate-900 text-white shadow-sm" : "text-slate-700 hover:bg-white"}`}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}
function Card({ title: e, sub: o, children: a }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="text-base font-bold text-slate-900">{e}</h3>
      {o ? <p className="mt-1 text-sm text-slate-600">{o}</p> : null}
      <div className="mt-3">{a}</div>
    </section>
  );
}
function Stat({ value: e, label: o }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p className="text-2xl font-bold tabular-nums text-slate-900">{e}</p>
      <p className="mt-0.5 text-xs leading-snug text-slate-600">{o}</p>
    </div>
  );
}
function Callout({ children: e }) {
  return (
    <p className="rounded-lg border-l-4 border-teal-600 bg-teal-50 px-4 py-3 text-sm leading-relaxed text-slate-800">
      {e}
    </p>
  );
}
function Note({ children: e }) {
  return <p className="mt-2 text-xs leading-relaxed text-slate-500">{e}</p>;
}
function ChartFrame({ height: e = 320, label: o, children: a }) {
  return (
    <div
      role="img"
      aria-label={o}
      style={{
        height: e,
      }}
      className="w-full"
    >
      {a}
    </div>
  );
}
function ScatterTip({ active: e, payload: o }) {
  let a = o?.[0]?.payload;
  return e && a ? (
    <div className="max-w-xs rounded-lg border border-slate-200 bg-white p-2 text-xs shadow-md">
      <p className="font-semibold text-slate-900">{a.title}</p>
      {a.lines.map((e) => (
        <p key={e} className="text-slate-600">
          {e}
        </p>
      ))}
    </div>
  ) : null;
}
let eV = (e) =>
    function ScatterDot(o) {
      let { cx: a, cy: n } = o;
      return null == a || null == n ? (
        <g />
      ) : (
        <circle
          cx={a}
          cy={n}
          r={5}
          fill={e}
          fillOpacity={0.7}
          stroke="#ffffff"
          strokeWidth={0.75}
        />
      );
    },
  eK = (e) => `${e.p} ${e.m}`.replace(/\s+/g, " ").trim(),
  e$ = (e) => (
    <span
      className="inline-block rounded-full px-2 py-0.5 text-xs font-medium text-white"
      style={{
        background: CLASS_PILL[e],
      }}
    >
      {CLASS_SHORT[e]}
    </span>
  );
function OverviewTab() {
  let e = useStats();
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat
          value={formatNumber(e.versions.length)}
          label={`robot versions profiled (plus ${e.models.length - e.versions.length} configuration options)`}
        />
        <Stat
          value={formatNumber(133)}
          label="producers found, 125 with a humanoid on record"
        />
        <Stat
          value={formatNumber(e.SHIPPING_N)}
          label="versions shipping to customers today"
        />
        <Stat
          value={formatUsd(e.ORDERABLE_MEDIAN)}
          label={`median orderable price across ${e.ORDERABLE.length} versions`}
        />
        <Stat
          value={`${e.ALL_FIVE.length} of ${e.versions.length}`}
          label="disclose price, runtime, battery, chip and memory together"
        />
        <Stat
          value={formatNumber(247)}
          label="makers in the industry census behind the profiles"
        />
      </div>
      <Card
        title="What stands out"
        sub={`Eight takeaways from the full dataset, as of ${AS_OF}${e.filtered ? ". They do not change with the year filter, but the charts below do." : "."}`}
      >
        <ol className="space-y-3">
          {TAKEAWAYS.map(([e, o], a) => (
            <li key={e} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                {a + 1}
              </span>
              <span>
                <span className="block font-semibold text-slate-900">{e}</span>
                <span className="block text-sm leading-relaxed text-slate-600">
                  {o}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </Card>
      <Card
        title="Most humanoids are not for sale yet"
        sub="Versions by status and robot class. Shipping means customers can receive units now; a pilot reaches selected customers only."
      >
        <ChartFrame
          label="Stacked bars of robot versions by status within each class"
          height={260}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={e.STATUS_BY_CLASS}
              layout="vertical"
              margin={{
                left: 8,
                right: 16,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="name"
                width={150}
                tick={{
                  fontSize: 12,
                }}
              />
              <Tooltip />
              <Legend />
              {STATUS_ORDER.map((e) => (
                <Bar
                  key={e}
                  dataKey={e}
                  name={STATUS_LABEL[e]}
                  stackId="a"
                  fill={STATUS_COLOR[e]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card
          title="Where the versions come from"
          sub="Top ten countries by versions profiled; the darker bar is how many ship today."
        >
          <ChartFrame label="Bar chart of versions by country" height={320}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={e.BY_COUNTRY}
                layout="vertical"
                margin={{
                  left: 8,
                  right: 24,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={110}
                  tick={{
                    fontSize: 12,
                  }}
                />
                <Tooltip />
                <Legend />
                <Bar dataKey="versions" name="Versions" fill={PALE} />
                <Bar dataKey="shipping" name="Shipping" fill={TEAL} />
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>
        <Card
          title="Versions unveiled each year"
          sub={`Year of public unveiling, every year from ${FIRST_YEAR} to ${LAST_YEAR}. ${RECENT_COUNT} of ${DATED_COUNT} dated versions were unveiled in 2024 or later; ${VERSIONS.length - DATED_COUNT} have no date. Dark bars are inside your year filter.`}
        >
          <ChartFrame
            label="Bar chart of versions by unveiling year"
            height={320}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={VERSIONS_PER_YEAR}
                margin={{
                  left: 0,
                  right: 8,
                  bottom: 40,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  angle={-40}
                  textAnchor="end"
                  interval={0}
                  tick={{
                    fontSize: 11,
                  }}
                  height={60}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="versions" name="Versions" fill={INK}>
                  {VERSIONS_PER_YEAR.map((o) => {
                    let a, n;
                    return (
                      <Cell
                        key={o.name}
                        fill={
                          ((a = o.name),
                          (n = e.range),
                          "Unknown" === a
                            ? n.undated
                            : Number(a) >= n.from && Number(a) <= n.to)
                            ? INK
                            : PALE
                        }
                      />
                    );
                  })}
                  <LabelList
                    dataKey="versions"
                    position="top"
                    fontSize={11}
                    formatter={(e) => (Number(e) > 0 ? String(e) : "")}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>
      </div>
    </div>
  );
}
function PriceTab() {
  let e = useStats(),
    [o, r] = (0, useState)("orderable"),
    g = "orderable" === o ? e.ORDERABLE : e.PRICED,
    w = CLASSES.map((e) => ({
      c: e,
      data: g
        .filter((o) => o.c === e)
        .map((o) => ({
          x: o.usd,
          y:
            ("S" === e ? 1 : "W" === e ? 2 : 3) +
            ((e) => {
              let o = 0;
              for (let i = 0; i < e.length; i++)
                o = (31 * o + e.charCodeAt(i)) >>> 0;
              return ((o % 100) / 100 - 0.5) * 0.6;
            })(o.id),
          title: eK(o),
          lines: [
            `${formatUsd(o.usd)} (${ef[o.pb ?? "none"] ?? o.pb})`,
            `${CLASS_LABEL[e]}, ${STATUS_LABEL[o.s] ?? o.s}`,
          ],
        })),
    })),
    y = [
      {
        key: "m",
        label: "Version",
        render: (e) => eK(e),
        sort: (e) => eK(e),
      },
      {
        key: "c",
        label: "Class",
        render: (e) => e$(e.c),
        sort: (e) => e.c,
      },
      {
        key: "s",
        label: "Status",
        render: (e) => STATUS_LABEL[e.s] ?? e.s,
        sort: (e) => STATUS_ORDER.indexOf(e.s),
      },
      {
        key: "usd",
        label: "Price",
        num: true,
        render: (e) => formatUsd(e.usd),
        sort: (e) => e.usd,
      },
      {
        key: "pb",
        label: "Price type",
        render: (e) => ef[e.pb ?? "none"] ?? e.pb,
        sort: (e) => e.pb,
      },
    ];
  return (
    <div className="space-y-5">
      <Callout>
        {"Orderable prices run from "}
        {formatUsd(Math.min(...e.ORDERABLE.map((e) => e.usd)))}
        {" to"} {formatUsd(Math.max(...e.ORDERABLE.map((e) => e.usd)))}
        {", with a median near "}
        {formatUsd(e.ORDERABLE_MEDIAN)}
        {" across"} {e.ORDERABLE.length}
        {
          " versions that are shipping, in pilot or open to preorder with a list or preorder price."
        }{" "}
        {formatNumber(e.versions.length - e.PRICED.length)}
        {" of "}
        {formatNumber(e.versions.length)}
        {" versions have no public price at all."}
      </Callout>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {e.BY_CLASS_STATS.map((e) => (
          <Stat
            key={e.c}
            value={formatUsd(e.priceMedian)}
            label={`median orderable price, ${e.name.toLowerCase()} (${e.priceN} versions)`}
          />
        ))}
      </div>
      <Card
        title="Every priced version, one dot each"
        sub="Horizontal position is price on a logarithmic scale, so each gridline is about three times the one before. Vertical position only separates classes; the small offsets just keep dots from overlapping."
      >
        <div className="mb-3">
          <Segmented
            label="Price scope"
            value={o}
            onChange={r}
            options={[
              {
                id: "orderable",
                label: `Orderable now (${e.ORDERABLE.length})`,
              },
              {
                id: "all",
                label: `Every price on record (${e.PRICED.length})`,
              },
            ]}
          />
        </div>
        <ChartFrame
          label="Scatter of version prices on a log scale, grouped by robot class"
          height={340}
        >
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart
              margin={{
                left: 8,
                right: 16,
                top: 8,
                bottom: 8,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="x"
                scale="log"
                domain={[1e3, 3e5]}
                ticks={[1e3, 3e3, 1e4, 3e4, 1e5, 3e5]}
                tickFormatter={(e) => formatUsd(e)}
                allowDataOverflow={true}
              />
              <YAxis
                type="number"
                dataKey="y"
                domain={[0.4, 3.6]}
                ticks={[1, 2, 3]}
                tickFormatter={(e) =>
                  1 === e ? "Small" : 2 === e ? "Wheeled" : "Full-size"
                }
                width={72}
              />
              <Tooltip content={<ScatterTip />} />
              <Legend />
              {w.map((e) => (
                <Scatter
                  key={e.c}
                  name={CLASS_LABEL[e.c]}
                  data={e.data}
                  fill={CLASS_COLOR[e.c]}
                  shape={eV(CLASS_COLOR[e.c])}
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </ChartFrame>
        <Note>
          Monthly subscription and per-hour lease prices are shown in the table
          but are not comparable with purchase prices. Foreign currencies are
          converted at about the rate on the source date. A price marked
          estimate or target is not something you can order.
        </Note>
      </Card>
      <Card
        title="What kind of price is on record"
        sub={`The ${e.versions.length} versions in your year range, by the type of price the sources give.`}
      >
        <ChartFrame label="Bar chart of versions by price type" height={300}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={e.PRICE_BASIS}
              layout="vertical"
              margin={{
                left: 8,
                right: 32,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="name"
                width={170}
                tick={{
                  fontSize: 12,
                }}
              />
              <Tooltip />
              <Bar dataKey="versions" name="Versions" fill={INK}>
                <LabelList dataKey="versions" position="right" fontSize={11} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
      </Card>
      <Card title="The data behind the dots" sub="Sortable and searchable.">
        <DataTable
          rows={[...g].sort((e, o) => e.usd - o.usd)}
          cols={y}
          caption="Versions with a price on record"
          searchText={(e) => `${eK(e)} ${e.c} ${e.s}`}
          rowKey={(e) => e.id}
          initialSort={{
            key: "usd",
            dir: "asc",
          }}
        />
      </Card>
    </div>
  );
}
function RangeTab() {
  let e = useStats(),
    o = e.WITH_BATTERY.filter((e) => "number" == typeof e.rh),
    a = CLASSES.map((e) => ({
      c: e,
      data: o
        .filter((o) => o.c === e)
        .map((e) => ({
          x: e.wh,
          y: e.rh,
          title: eK(e),
          lines: [
            `${formatNumber(e.wh)} Wh pack, ${e.rh} h runtime (${ew[e.rb ?? "undisclosed"] ?? e.rb})`,
            `Average draw about ${formatNumber(e.wh / e.rh)} W`,
          ],
        })),
    })),
    r = e.versions.filter((e) => true === e.sw).length,
    g = e.versions.filter((e) => false === e.sw).length;
  return (
    <div className="space-y-5">
      <Callout>
        {"The median version runs about "}
        {formatNumber(median(e.WITH_RUNTIME.map((e) => e.rh)))}
        {" hours per charge on a pack near"}{" "}
        {formatNumber(median(e.WITH_BATTERY.map((e) => e.wh)))}
        {" Wh. Only "}
        {e.RUNTIME_BASIS.find((e) => "Measured independently" === e.name)
          ?.versions ?? 0}{" "}
        {
          "runtimes were measured independently; most are the maker's rating or a demo claim. "
        }
        {r}
        {" of the "}
        {r + g}
        {" versions that say either way have swappable batteries."}
      </Callout>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          value={formatNumber(e.WITH_RUNTIME.length)}
          label="versions state a runtime per charge"
        />
        <Stat
          value={formatNumber(e.WITH_BATTERY.length)}
          label="versions state a battery capacity"
        />
        <Stat
          value={`${formatNumber(Math.min(...e.WITH_BATTERY.map((e) => e.wh)))}–${formatNumber(Math.max(...e.WITH_BATTERY.map((e) => e.wh)))} Wh`}
          label="range of stated pack sizes"
        />
        <Stat value={`${r} of ${r + g}`} label="stated packs are swappable" />
      </div>
      <Card
        title="Battery size against runtime"
        sub={`Both axes are logarithmic. Only the ${o.length} versions that state both values appear. Versions above a diagonal of constant power draw run longer on the same pack, so they draw less.`}
      >
        <ChartFrame
          label="Scatter of battery capacity against runtime per charge on log scales"
          height={360}
        >
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart
              margin={{
                left: 8,
                right: 16,
                top: 8,
                bottom: 24,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="x"
                scale="log"
                domain={[20, 4e3]}
                ticks={[30, 100, 300, 1e3, 3e3]}
                allowDataOverflow={true}
                label={{
                  value: "Battery capacity (Wh)",
                  position: "bottom",
                  offset: 4,
                  fontSize: 12,
                }}
              />
              <YAxis
                type="number"
                dataKey="y"
                scale="log"
                domain={[0.3, 30]}
                ticks={[0.5, 1, 2, 5, 10, 24]}
                allowDataOverflow={true}
                width={48}
                label={{
                  value: "Hours",
                  angle: -90,
                  position: "insideLeft",
                  fontSize: 12,
                }}
              />
              <Tooltip content={<ScatterTip />} />
              <Legend verticalAlign="top" />
              {a.map((e) => (
                <Scatter
                  key={e.c}
                  name={CLASS_LABEL[e.c]}
                  data={e.data}
                  fill={CLASS_COLOR[e.c]}
                  shape={eV(CLASS_COLOR[e.c])}
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </ChartFrame>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card
          title="Median runtime by class"
          sub="Hours per charge; the label shows how many versions state a runtime."
        >
          <ChartFrame
            label="Bar chart of median runtime by robot class"
            height={240}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={e.BY_CLASS_STATS.map((e) => ({
                  name: `${e.name} (n=${e.runtimeN})`,
                  hours: e.runtimeMedian,
                  max: e.runtimeMax,
                }))}
                margin={{
                  left: 0,
                  right: 8,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{
                    fontSize: 11,
                  }}
                  interval={0}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="hours" name="Median hours" fill={TEAL}>
                  <LabelList dataKey="hours" position="top" fontSize={11} />
                </Bar>
                <Bar dataKey="max" name="Longest stated" fill={PALE} />
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>
        <Card
          title="How runtimes are backed up"
          sub={`${e.WITH_RUNTIME.length} versions with a runtime, by the basis behind it.`}
        >
          <ChartFrame
            label="Bar chart of runtimes by evidence basis"
            height={240}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={e.RUNTIME_BASIS}
                layout="vertical"
                margin={{
                  left: 8,
                  right: 32,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={160}
                  tick={{
                    fontSize: 12,
                  }}
                />
                <Tooltip />
                <Bar dataKey="versions" name="Versions" fill={INK}>
                  <LabelList
                    dataKey="versions"
                    position="right"
                    fontSize={11}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>
      </div>
      <Card
        title="Batteries: what the sources say"
        sub="Themes first (capacity, chemistry, suppliers, swapping, charging, safety), then each maker's pack as published. Chemistry and cell suppliers are undisclosed for most robots."
      >
        <DataTable
          rows={BATTERY_NOTES}
          caption="Battery landscape notes"
          pageSize={8}
          searchText={(e) => `${e.item} ${e.detail}`}
          rowKey={(e, o) => `${e.item}-${o}`}
          cols={[
            {
              key: "item",
              label: "Topic",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.item}</span>
              ),
              wrap: true,
            },
            {
              key: "detail",
              label: "What the sources say",
              render: (e) => e.detail,
              wrap: true,
            },
            {
              key: "src",
              label: "Source",
              render: (e) => <SourceLink src={e.src} />,
              wrap: true,
            },
          ]}
        />
      </Card>
    </div>
  );
}
function ChipsTab() {
  let e = useStats(),
    o = e.versions.filter(
      (e) => "number" == typeof e.tops && "number" == typeof e.ram,
    ),
    a = [
      {
        c: "all",
        data: o.map((e) => ({
          x: e.tops,
          y: e.ram,
          c: e.c,
          title: eK(e),
          lines: [
            `${formatNumber(e.tops)} TOPS, ${formatNumber(e.ram)} GB RAM${"inferred" === e.rc ? " (inferred from module)" : ""}`,
            e.chip ?? e.ch ?? "",
          ],
        })),
      },
    ],
    c = e.versions.filter((e) => "NVIDIA" === e.ch).length;
  return (
    <div className="space-y-5">
      <Callout>
        {"NVIDIA is the default brain: "}
        {c}
        {" of the "}
        {e.NAMED_CHIP.length}
        {" versions that name a main chip use its modules. Only "}
        {e.WITH_RAM.length}
        {" versions disclose RAM, and "}
        {e.RAM_INFERRED}
        {
          " of those figures are inferred from a named module’s standard memory."
        }
      </Callout>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card
          title="Who supplies the main compute"
          sub="Versions by the maker of their main AI chip or module. Most makers do not say."
        >
          <ChartFrame
            label="Bar chart of versions by main chip vendor"
            height={320}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={e.CHIP_VENDORS}
                layout="vertical"
                margin={{
                  left: 8,
                  right: 32,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  tick={{
                    fontSize: 12,
                  }}
                />
                <Tooltip />
                <Bar dataKey="versions" name="Versions">
                  {e.CHIP_VENDORS.map((e) => (
                    <Cell
                      key={e.name}
                      fill={
                        "Undisclosed" === e.name
                          ? PALE
                          : "NVIDIA" === e.name
                            ? TEAL
                            : INK
                      }
                    />
                  ))}
                  <LabelList
                    dataKey="versions"
                    position="right"
                    fontSize={11}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>
        <Card
          title="RAM on the main computer"
          sub={`${e.WITH_RAM.length} versions that disclose memory, by size. Median ${formatNumber(median(e.WITH_RAM.map((e) => e.ram)))} GB.`}
        >
          <ChartFrame label="Bar chart of versions by RAM size" height={320}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={e.RAM_BUCKETS}
                margin={{
                  left: 0,
                  right: 8,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{
                    fontSize: 11,
                  }}
                  interval={0}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="versions" name="Versions" fill={INK}>
                  <LabelList dataKey="versions" position="top" fontSize={11} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>
      </div>
      <Card
        title="AI compute against RAM"
        sub={`Both axes are logarithmic; ${o.length} versions state both. TOPS use each vendor's own precision and sparsity convention, so compare within a chip family rather than across vendors.`}
      >
        <ChartFrame
          label="Scatter of AI compute in TOPS against RAM in gigabytes on log scales"
          height={340}
        >
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart
              margin={{
                left: 8,
                right: 16,
                top: 8,
                bottom: 24,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="x"
                scale="log"
                domain={[1, 4e3]}
                ticks={[1, 10, 100, 1e3]}
                allowDataOverflow={true}
                label={{
                  value: "AI compute (TOPS)",
                  position: "bottom",
                  offset: 4,
                  fontSize: 12,
                }}
              />
              <YAxis
                type="number"
                dataKey="y"
                scale="log"
                domain={[2, 600]}
                ticks={[4, 8, 16, 32, 64, 128, 256]}
                allowDataOverflow={true}
                width={48}
                label={{
                  value: "GB",
                  angle: -90,
                  position: "insideLeft",
                  fontSize: 12,
                }}
              />
              <Tooltip content={<ScatterTip />} />
              {a.map((e) => (
                <Scatter
                  key={e.c}
                  name="Versions"
                  data={e.data}
                  fill={SKY}
                  shape={eV(SKY)}
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </ChartFrame>
      </Card>
      <Card
        title="The chips behind them"
        sub="Reference specs for the compute platforms that appear most often, with the models that use them."
      >
        <DataTable
          rows={COMPUTE_MODULES}
          caption="Compute platforms used in humanoid robots"
          pageSize={8}
          searchText={(e) => `${e.n} ${e.v ?? ""} ${(e.used ?? []).join(" ")}`}
          rowKey={(e) => e.n}
          cols={[
            {
              key: "n",
              label: "Platform",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.n}</span>
              ),
              sort: (e) => e.n,
            },
            {
              key: "v",
              label: "Vendor",
              render: (e) => e.v ?? "—",
              sort: (e) => e.v,
            },
            {
              key: "tops",
              label: "AI TOPS",
              num: true,
              render: (e) => formatNumber(e.tops),
              sort: (e) => e.tops,
            },
            {
              key: "ram",
              label: "RAM (GB)",
              num: true,
              render: (e) => formatNumber(e.ram),
              sort: (e) => e.ram,
            },
            {
              key: "w",
              label: "Power (W)",
              num: true,
              render: (e) => e.w ?? "—",
            },
            {
              key: "usd",
              label: "Module price",
              num: true,
              render: (e) => formatUsd(e.usd),
              sort: (e) => e.usd,
            },
            {
              key: "used",
              label: "Used in",
              render: (e) => (e.used ?? []).join("; ") || "—",
              wrap: true,
            },
          ]}
        />
      </Card>
      <Card
        title="Memory is getting pricier"
        sub="Dated facts behind the memory-supply note."
      >
        <p className="text-sm leading-relaxed text-slate-700">
          2026 DRAM/NAND squeeze: NVIDIA raised Jetson prices 33-101% (22 Jul
          2026, CNX) and ended LPDDR4 modules (30 Apr 2026, CNX); Tesla AI4
          costs ~2x and AI5/AI4.5 RAM was cut (Electrek, 27 Nov 2026); Micron:
          200 GB+ per humanoid (Gadget Review). No memory BOM share found
        </p>
        <div className="mt-3">
          <DataTable
            rows={MEMORY_NOTES}
            caption="Memory supply facts"
            pageSize={8}
            rowKey={(e, o) => `${e.item}-${o}`}
            cols={[
              {
                key: "item",
                label: "Fact",
                render: (e) => (
                  <span className="font-medium text-slate-800">{e.item}</span>
                ),
                wrap: true,
              },
              {
                key: "detail",
                label: "Detail",
                render: (e) => e.detail,
                wrap: true,
              },
              {
                key: "src",
                label: "Source",
                render: (e) => <SourceLink src={e.src} />,
                wrap: true,
              },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}
function ShareBars({ data: e, order: o, labels: a, colors: r, label: d }) {
  return (
    <ChartFrame label={d} height={250}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={e}
          layout="vertical"
          margin={{
            left: 8,
            right: 16,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            allowDataOverflow={true}
            tickFormatter={(e) => `${e}%`}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={150}
            tick={{
              fontSize: 12,
            }}
          />
          <Tooltip formatter={(e, o) => [`${e}%`, String(o)]} />
          <Legend />
          {o.map((e) => (
            <Bar key={e} dataKey={e} name={a[e]} stackId="s" fill={r[e]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}
function SoftwareTab() {
  let e = useStats();
  return (
    <div className="space-y-5">
      <Callout>
        {e.OPEN_TOTAL.open}
        {" of "}
        {e.versions.length}
        {" versions give developers an open SDK or open source code; "}
        {e.OPEN_TOTAL.closed}
        {" are closed and"} {e.OPEN_TOTAL.unknown}
        {
          " do not say. Open stacks are most common in small, consumer and education models and least common in full-size bipeds."
        }
      </Callout>
      <Card
        title="How open the developer stack is, by class"
        sub="Share of versions in each class, ordered from most open to least."
      >
        <ShareBars
          data={e.OPEN_BY_CLASS}
          order={ey}
          labels={ek}
          colors={ev}
          label="100% stacked bars of developer stack openness by robot class"
        />
        <Note>
          {e.OPEN_BY_CLASS.map(
            (e) =>
              `${e.name}: ${e["open-source#"] + e["open-sdk#"]} open of ${e.n}`,
          ).join(". ")}
          .
        </Note>
      </Card>
    </div>
  );
}
function SkillsTab() {
  let e = useStats(),
    o = countBy(e.versions, (e) => e.ev ?? "claim-only"),
    a = countBy(e.versions, (e) => e.au ?? "unknown");
  return (
    <div className="space-y-5">
      <Callout>
        {"Skills evidence is thin: "}
        {o["independent-verification"] ?? 0}
        {" versions have independent verification and, by strongest evidence, "}
        {o["customer-deployment"] ?? 0}
        {" a customer deployment. "}
        {e.DEPLOYMENTS.length}
        {" versions name a customer. "}
        {o["company-demo"] ?? 0}
        {" rest on the maker's own demos and "}
        {o["claim-only"] ?? 0}
        {" on claims alone. Of the"} {e.versions.length - (a.unknown ?? 0)}
        {" versions that say how autonomous they are, "}
        {a["mostly-autonomous"] ?? 0}
        {" are mostly autonomous, "}
        {a.mixed ?? 0}
        {" mixed and"} {a["teleop-heavy"] ?? 0}
        {" teleoperation-heavy."}
      </Callout>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card
          title="How well the skills are backed up"
          sub="Share of versions by the strongest evidence on record."
        >
          <ShareBars
            data={e.EVID_BY_CLASS}
            order={eA}
            labels={ex}
            colors={eS}
            label="100% stacked bars of skills evidence by robot class"
          />
        </Card>
        <Card
          title="How much is autonomous"
          sub="Share of versions by how much of the demonstrated work runs without a human operator."
        >
          <ShareBars
            data={e.AUT_BY_CLASS}
            order={eR}
            labels={eI}
            colors={eD}
            label="100% stacked bars of autonomy by robot class"
          />
        </Card>
      </div>
      <Card
        title="Documented deployments"
        sub={`${e.DEPLOYMENTS.length} versions with a deployment or field use on record, with the strength of evidence behind each.`}
      >
        <DataTable
          rows={e.DEPLOYMENTS}
          caption="Versions with documented deployments"
          pageSize={10}
          searchText={(e) => `${eK(e)} ${e.dep ?? ""}`}
          rowKey={(e) => e.id}
          cols={[
            {
              key: "m",
              label: "Version",
              render: (e) => (
                <span className="font-medium text-slate-800">{eK(e)}</span>
              ),
              sort: (e) => eK(e),
            },
            {
              key: "ev",
              label: "Evidence",
              render: (e) => ex[e.ev ?? ""] ?? e.ev,
              sort: (e) => eA.indexOf(e.ev ?? ""),
            },
            {
              key: "dep",
              label: "What is on record",
              render: (e) => e.dep ?? "—",
              wrap: true,
            },
          ]}
        />
      </Card>
    </div>
  );
}
function MarketTab() {
  useStats();
  let [e, o] = (0, useState)(eP.includes(2025) ? 2025 : eP[0]),
    c = (0, useMemo)(() => {
      let o = new Map();
      return (
        SHIPMENTS.filter(
          (o) => o.year === e && "number" == typeof o.units,
        ).forEach((e) => {
          let i = o.get(e.p);
          (!i || (eT[e.basis] ?? 0) > (eT[i.basis] ?? 0)) && o.set(e.p, e);
        }),
        [...o.values()]
          .map((e) => ({
            name: e.p.replace(/\s*\(.*\)$/, ""),
            units: e.units,
            basis: e.basis,
          }))
          .sort((e, o) => o.units - e.units)
      );
    }, [e]);
  return (
    <div className="space-y-5">
      <Callout>
        Volume sits in China, and valuations run ahead of revenue. The{" "}
        {formatNumber(MARKET_FIGURES.length)}
        {" market figures, "}
        {FORECASTS.length}
        {" forecasts, "}
        {PRICE_BENCHMARKS.length}
        {" price benchmarks and "}
        {COST_ITEMS.length}
        {
          " cost estimates below come from analysts, filings and press; most reach this dataset through secondary sources."
        }
      </Callout>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card
          title="Humanoids shipped"
          sub="Units reported or estimated per producer, one figure each, using the firmest source. Darker bars are firmer."
        >
          <div className="mb-3">
            <Segmented
              label="Shipment year"
              value={String(e)}
              onChange={(e) => o(Number(e))}
              options={eP.map((e) => ({
                id: String(e),
                label: String(e),
              }))}
            />
          </div>
          <ChartFrame
            label={`Bar chart of humanoid units shipped by producer in ${e}`}
            height={Math.max(220, 34 * c.length + 40)}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={c}
                layout="vertical"
                margin={{
                  left: 8,
                  right: 48,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  tick={{
                    fontSize: 12,
                  }}
                />
                <Tooltip
                  formatter={(e) => [formatNumber(Number(e)), "Units"]}
                />
                <Bar dataKey="units" name="Units">
                  {c.map((e) => (
                    <Cell key={e.name} fill={eO[e.basis] ?? SLATE} />
                  ))}
                  <LabelList
                    dataKey="units"
                    position="right"
                    fontSize={11}
                    formatter={(e) => formatNumber(Number(e))}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
          <Note>
            Basis: navy is official (maker-stated), teal is reported by a
            credible third party, light teal is an analyst estimate. A year
            still in progress holds forecasts and partial counts.
          </Note>
        </Card>
        <Card
          title="Latest valuation"
          sub="Producers with a reported valuation, in US$ billions. Private-round valuations are not audited."
        >
          <ChartFrame
            label="Bar chart of producer valuations in billions of US dollars"
            height={Math.max(300, 28 * Math.min(VALUATIONS.length, 14) + 40)}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={VALUATIONS.slice(0, 14)}
                layout="vertical"
                margin={{
                  left: 8,
                  right: 48,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  tick={{
                    fontSize: 12,
                  }}
                />
                <Tooltip
                  formatter={(e) => [`$${Number(e).toFixed(1)}B`, "Valuation"]}
                />
                <Bar dataKey="billions" name="US$ billions" fill={INK}>
                  <LabelList
                    dataKey="billions"
                    position="right"
                    fontSize={11}
                    formatter={(e) => `$${Number(e).toFixed(1)}B`}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>
      </div>
      <Card
        title="Total funding raised"
        sub={`The ${Math.min(FUNDING.length, 12)} largest of ${FUNDING.length} producers with a funding total on record, in US$ billions.`}
      >
        <ChartFrame
          label="Bar chart of total funding raised by producer"
          height={28 * Math.min(FUNDING.length, 12) + 40}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={FUNDING.slice(0, 12)}
              layout="vertical"
              margin={{
                left: 8,
                right: 48,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="name"
                width={130}
                tick={{
                  fontSize: 12,
                }}
              />
              <Tooltip
                formatter={(e) => [`$${Number(e).toFixed(2)}B`, "Raised"]}
              />
              <Bar dataKey="billions" name="US$ billions" fill={TEAL}>
                <LabelList
                  dataKey="billions"
                  position="right"
                  fontSize={11}
                  formatter={(e) => `$${Number(e).toFixed(2)}B`}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
      </Card>
      <Card
        title="Shipment figures by producer"
        sub={`Every row in the dataset, including competing estimates for the same maker, cumulative counts (no year) and ${eE} rows where a source names a maker but gives no unit count.`}
      >
        <DataTable
          rows={SHIPMENTS}
          caption="Humanoid shipments by producer"
          pageSize={10}
          searchText={(e) => `${e.p} ${e.year} ${e.basis}`}
          rowKey={(e, o) => `${e.p}-${e.year}-${e.basis}-${o}`}
          cols={[
            {
              key: "p",
              label: "Producer",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.p}</span>
              ),
              sort: (e) => e.p,
            },
            {
              key: "year",
              label: "Year",
              num: true,
              render: (e) => e.year ?? "—",
              sort: (e) => e.year,
            },
            {
              key: "units",
              label: "Units",
              num: true,
              render: (e) => formatNumber(e.units),
              sort: (e) => e.units,
            },
            {
              key: "basis",
              label: "Basis",
              render: (e) => e.basis,
              sort: (e) => e.basis,
            },
            {
              key: "src",
              label: "Source",
              render: (e) => <SourceLink src={e.src} />,
              wrap: true,
            },
          ]}
        />
      </Card>
      <Card title="Market figures">
        <DataTable
          rows={MARKET_FIGURES}
          caption="Humanoid market figures"
          pageSize={10}
          searchText={(e) =>
            `${e.metric} ${e.value} ${e.by ?? ""} ${e.note ?? ""}`
          }
          rowKey={(e, o) => `${e.metric}-${e.year}-${o}`}
          cols={[
            {
              key: "metric",
              label: "Metric",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.metric}</span>
              ),
              sort: (e) => e.metric,
              wrap: true,
            },
            {
              key: "value",
              label: "Value",
              render: (e) => e.value,
              wrap: true,
            },
            {
              key: "year",
              label: "Year",
              num: true,
              render: (e) => e.year ?? "—",
              sort: (e) => e.year,
            },
            {
              key: "by",
              label: "By",
              render: (e) => e.by ?? "—",
              wrap: true,
            },
            {
              key: "note",
              label: "Note",
              render: (e) => e.note ?? "—",
              wrap: true,
            },
            {
              key: "src",
              label: "Source",
              render: (e) => <SourceLink src={e.src} />,
              wrap: true,
            },
          ]}
        />
      </Card>
      <Card
        title="What a humanoid costs to build"
        sub="Bill-of-materials estimates, cost curves and unit economics from analysts and teardowns. Several primary reports could not be opened."
      >
        <DataTable
          rows={COST_ITEMS}
          caption="Bill of materials and cost estimates"
          pageSize={8}
          searchText={(e) => `${e.item} ${e.value}`}
          rowKey={(e, o) => `${e.item}-${o}`}
          cols={[
            {
              key: "item",
              label: "Item",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.item}</span>
              ),
              wrap: true,
            },
            {
              key: "value",
              label: "Estimate",
              render: (e) => e.value,
              wrap: true,
            },
            {
              key: "src",
              label: "Source",
              render: (e) => <SourceLink src={e.src} />,
              wrap: true,
            },
          ]}
        />
      </Card>
      <Card title="Forecasts">
        <DataTable
          rows={FORECASTS}
          caption="Humanoid market forecasts"
          pageSize={10}
          searchText={(e) => `${e.metric} ${e.value} ${e.by ?? ""}`}
          rowKey={(e, o) => `${e.metric}-${e.year}-${o}`}
          cols={[
            {
              key: "metric",
              label: "Metric",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.metric}</span>
              ),
              wrap: true,
            },
            {
              key: "value",
              label: "Forecast",
              render: (e) => e.value,
              wrap: true,
            },
            {
              key: "year",
              label: "Year",
              num: true,
              render: (e) => e.year ?? "—",
              sort: (e) => e.year,
            },
            {
              key: "by",
              label: "By",
              render: (e) => e.by ?? "—",
              wrap: true,
            },
            {
              key: "src",
              label: "Source",
              render: (e) => <SourceLink src={e.src} />,
              wrap: true,
            },
          ]}
        />
      </Card>
      <Card title="Price benchmarks">
        <DataTable
          rows={PRICE_BENCHMARKS}
          caption="Humanoid price benchmarks"
          pageSize={10}
          searchText={(e) => `${e.item} ${e.value}`}
          rowKey={(e, o) => `${e.item}-${o}`}
          cols={[
            {
              key: "item",
              label: "Benchmark",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.item}</span>
              ),
              wrap: true,
            },
            {
              key: "value",
              label: "Value",
              render: (e) => e.value,
              wrap: true,
            },
            {
              key: "src",
              label: "Source",
              render: (e) => <SourceLink src={e.src} />,
              wrap: true,
            },
          ]}
        />
      </Card>
    </div>
  );
}
function ModelsTab() {
  let e = useStats(),
    [o, n] = (0, useState)("all"),
    [t, s] = (0, useState)("all"),
    [r, c] = (0, useState)(""),
    d = (0, useMemo)(
      () =>
        e.models.filter(
          (e) => ("all" === o || e.c === o) && ("all" === t || e.s === t),
        ),
      [o, t],
    ),
    l = [
      {
        key: "m",
        label: "Version",
        render: (e) => (
          <span>
            <span className="font-medium text-slate-800">{eK(e)}</span>
            {e.cfg ? (
              <span className="ml-1 text-xs text-slate-500">
                {"(option of "}
                {e.of})
              </span>
            ) : null}
          </span>
        ),
        sort: (e) => eK(e),
      },
      {
        key: "co",
        label: "Country",
        render: (e) => e.co ?? "—",
        sort: (e) => e.co,
      },
      {
        key: "c",
        label: "Class",
        render: (e) => e$(e.c),
        sort: (e) => e.c,
      },
      {
        key: "s",
        label: "Status",
        render: (e) => STATUS_LABEL[e.s] ?? e.s,
        sort: (e) => STATUS_ORDER.indexOf(e.s),
      },
      {
        key: "u",
        label: "Unveiled",
        render: (e) => e.u ?? "—",
        sort: (e) => e.u,
      },
      {
        key: "usd",
        label: "Price",
        num: true,
        render: (e) => formatUsd(e.usd),
        sort: (e) => e.usd,
      },
      {
        key: "rh",
        label: "Runtime (h)",
        num: true,
        render: (e) => formatNumber(e.rh, 1),
        sort: (e) => e.rh,
      },
      {
        key: "wh",
        label: "Battery (Wh)",
        num: true,
        render: (e) => formatNumber(e.wh),
        sort: (e) => e.wh,
      },
      {
        key: "ch",
        label: "Chip vendor",
        render: (e) => (e.ch && "Undisclosed" !== e.ch ? e.ch : "—"),
        sort: (e) => ("Undisclosed" === e.ch ? null : e.ch),
      },
      {
        key: "ram",
        label: "RAM (GB)",
        num: true,
        render: (e) => formatNumber(e.ram),
        sort: (e) => e.ram,
      },
      {
        key: "op",
        label: "Developer stack",
        render: (e) => ek[e.op ?? "unknown"] ?? e.op,
        sort: (e) => e.op,
      },
      {
        key: "ev",
        label: "Evidence",
        render: (e) => ex[e.ev ?? ""] ?? "—",
        sort: (e) => e.ev,
      },
      {
        key: "url",
        label: "Maker page",
        render: (e) =>
          e.url ? (
            <a
              href={e.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-teal-700 underline underline-offset-2"
            >
              Open
            </a>
          ) : (
            "—"
          ),
      },
      {
        key: "vid",
        label: "Demo video",
        render: (e) =>
          VIDEOS[e.id] ? (
            <a
              href={`https://www.youtube.com/watch?v=${VIDEOS[e.id].i}`}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-teal-700 underline underline-offset-2"
            >
              Watch
            </a>
          ) : (
            "—"
          ),
      },
    ],
    u = async () => {
      let e = (e) => `"${String(e ?? "").replace(/"/g, '""')}"`,
        o = d.map((o) =>
          [
            o.p,
            o.m,
            o.co,
            CLASS_LABEL[o.c],
            o.s,
            o.u,
            o.usd,
            o.pb,
            o.rh,
            o.wh,
            o.ch,
            o.ram,
            o.op,
            o.ev,
            o.au,
            o.h,
            o.kg,
            o.dof,
            o.pl,
            o.url,
          ]
            .map(e)
            .join(","),
        );
      try {
        (await navigator.clipboard.writeText(
          [
            [
              "Maker",
              "Model",
              "Country",
              "Class",
              "Status",
              "Unveiled",
              "Price USD",
              "Price type",
              "Runtime h",
              "Battery Wh",
              "Chip vendor",
              "RAM GB",
              "Developer stack",
              "Evidence",
              "Autonomy",
              "Height cm",
              "Weight kg",
              "DoF",
              "Payload kg",
              "URL",
            ]
              .map(e)
              .join(","),
            ...o,
          ].join("\n"),
        ),
          c(`Copied ${d.length} rows`));
      } catch {
        c("Copy blocked by the browser");
      }
    };
  return (
    <div className="space-y-5">
      <Card
        title={`All ${e.models.length} versions and configuration options`}
        sub="Every robot in the dataset. Click a column heading to sort; search matches maker, model, country, class and status."
      >
        <DataTable
          rows={d}
          cols={l}
          caption="All humanoid robot versions"
          pageSize={15}
          searchText={(e) =>
            `${eK(e)} ${e.co ?? ""} ${CLASS_LABEL[e.c]} ${STATUS_LABEL[e.s] ?? e.s} ${e.ch ?? ""}`
          }
          rowKey={(e) => e.id}
          initialSort={{
            key: "m",
            dir: "asc",
          }}
          extraControls={
            <>
              <Segmented
                label="Class filter"
                value={o}
                onChange={n}
                options={[
                  {
                    id: "all",
                    label: "All classes",
                  },
                  ...CLASSES.map((e) => ({
                    id: e,
                    label: CLASS_SHORT[e],
                  })),
                ]}
              />
              <select
                aria-label="Status filter"
                value={t}
                onChange={(e) => s(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm"
              >
                <option value="all">All statuses</option>
                {STATUS_ORDER.map((e) => (
                  <option key={e} value={e}>
                    {STATUS_LABEL[e]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={u}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
              >
                Copy as CSV
              </button>
              <span role="status" className="text-xs text-slate-500">
                {r}
              </span>
            </>
          }
        />
      </Card>
    </div>
  );
}
let e1 = (e) =>
  e
    .replace(/\s*\(.*$/, "")
    .replace(/,.*$/, "")
    .trim()
    .toLowerCase();
function MakersTab() {
  let e = useStats(),
    o = (0, useMemo)(() => {
      if (!e.filtered) return MAKERS;
      let o = new Map();
      return (
        e.versions.forEach((e) => {
          let i = e1(e.p),
            a = o.get(i);
          a ? a.push(e) : o.set(i, [e]);
        }),
        MAKERS.flatMap((e) => {
          let i = o.get(e1(e.n));
          if (!i) return [];
          let a = i.map((e) => e.usd).filter((e) => "number" == typeof e);
          return [
            {
              ...e,
              nm: i.length,
              ns: i.filter((e) => "shipping" === e.s).length,
              pmin: a.length ? Math.min(...a) : undefined,
              cl: CLASSES.filter((e) => i.some((o) => o.c === e)),
            },
          ];
        })
      );
    }, [e]);
  return (
    <div className="space-y-5">
      <Callout>
        {e.filtered ? (
          <>
            {o.length}
            {" of "}
            {125}
            {
              " profiled producers have a version unveiled in your year range, with "
            }
            {e.versions.length}
            {
              " versions between them. Their version, shipping, class and cheapest-price figures count only that range. The two lists below are not tied to a year."
            }
          </>
        ) : (
          <>
            {125}
            {" producers and "}
            {361}
            {" versions are profiled in detail. "}
            {8}
            {
              " well-known names were checked and have nothing to buy. A separate census of "
            }
            {247}
            {" makers found "}
            {12}
            {" more notable ones that are not profiled and"} {292}
            {
              " early-stage, research-only, component or software firms and passing mentions."
            }
          </>
        )}
      </Callout>
      <Card
        title={
          e.filtered
            ? `Producers with a version unveiled in your years (${o.length})`
            : "Every producer in the dataset"
        }
        sub="With at least one humanoid version on record. Units, valuation and red flags are quoted from the sources, shortened, and cover all years."
      >
        <DataTable
          rows={o}
          caption="Producers with a humanoid on record"
          pageSize={10}
          searchText={(e) => `${e.n} ${e.co ?? ""} ${e.l ?? ""}`}
          rowKey={(e) => e.n}
          initialSort={{
            key: "nm",
            dir: "desc",
          }}
          cols={[
            {
              key: "n",
              label: "Producer",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.n}</span>
              ),
              sort: (e) => e.n,
            },
            {
              key: "co",
              label: "Country",
              render: (e) => e.co ?? "—",
              sort: (e) => e.co,
            },
            {
              key: "nm",
              label: "Versions",
              num: true,
              render: (e) => formatNumber(e.nm),
              sort: (e) => e.nm,
            },
            {
              key: "ns",
              label: "Shipping",
              num: true,
              render: (e) => formatNumber(e.ns),
              sort: (e) => e.ns,
            },
            {
              key: "cl",
              label: "Classes",
              render: (e) =>
                (e.cl ?? []).map((e) => CLASS_SHORT[e] ?? e).join(", ") || "—",
            },
            {
              key: "pmin",
              label: "Cheapest priced",
              num: true,
              render: (e) => formatUsd(e.pmin),
              sort: (e) => e.pmin,
            },
            {
              key: "l",
              label: "Listing",
              render: (e) => e.l ?? "—",
              sort: (e) => e.l,
              wrap: true,
            },
            {
              key: "val",
              label: "Valuation",
              num: true,
              render: (e) => formatUsd(e.val),
              sort: (e) => e.val,
            },
            {
              key: "fund",
              label: "Raised",
              num: true,
              render: (e) => formatUsd(e.fund),
              sort: (e) => e.fund,
            },
            {
              key: "ship",
              label: "Units shipped (as reported)",
              render: (e) => e.ship ?? "—",
              wrap: true,
            },
            {
              key: "flag",
              label: "Red flags",
              render: (e) => e.flag ?? "—",
              wrap: true,
            },
          ]}
        />
      </Card>
      <Card
        title="Checked, but no humanoid on offer"
        sub="Well-known names researched that have no humanoid product you can buy or pilot today. Their stated plans are shown so you can watch them."
      >
        <DataTable
          rows={OTHER_PRODUCERS}
          caption="Makers with no humanoid on offer"
          pageSize={8}
          rowKey={(e) => e.n}
          cols={[
            {
              key: "n",
              label: "Maker",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.n}</span>
              ),
            },
            {
              key: "co",
              label: "Country",
              render: (e) => e.co ?? "—",
            },
            {
              key: "l",
              label: "Listing",
              render: (e) => e.l ?? "—",
              wrap: true,
            },
            {
              key: "found",
              label: "What was found",
              render: (e) => e.found ?? "—",
              wrap: true,
            },
            {
              key: "plan",
              label: "Stated plans",
              render: (e) => e.plan ?? "—",
              wrap: true,
            },
          ]}
        />
      </Card>
      <Card
        title="Notable makers found but not profiled in detail"
        sub="From the census, ranked by importance: shipping products, notable funding or major-OEM backing."
      >
        <DataTable
          rows={CENSUS_GAPS}
          caption="Notable makers not profiled in detail"
          pageSize={12}
          rowKey={(e) => e.n}
          cols={[
            {
              key: "n",
              label: "Maker",
              render: (e) => (
                <span className="font-medium text-slate-800">{e.n}</span>
              ),
            },
            {
              key: "co",
              label: "Country",
              render: (e) => e.co ?? "—",
            },
            {
              key: "imp",
              label: "Importance",
              render: (e) => e.imp ?? "—",
            },
            {
              key: "mod",
              label: "Known models",
              render: (e) => e.mod ?? "—",
              wrap: true,
            },
            {
              key: "why",
              label: "Why it matters",
              render: (e) => e.why ?? "—",
              wrap: true,
            },
            {
              key: "fund",
              label: "Funding",
              render: (e) => e.fund ?? "—",
              wrap: true,
            },
          ]}
        />
      </Card>
    </div>
  );
}
let e6 = [
  [
    "What this is",
    `A comparison of humanoid robots from every producer found, built from public sources on ${AS_OF}: maker spec sheets and filings first, then press and analyst reports, then social posts labeled as claims. Nothing was tested hands-on. The research was done by AI agents searching public sources and has not been audited by hand, so open the linked source before relying on a figure.`,
  ],
  [
    "Classes",
    "Full-size biped: walks on two legs, about 1.3 m or taller. Wheeled base: humanoid torso, arms and head on wheels or a fixed base. Small / consumer / education: under about 1.3 m, or sold to consumers, schools and labs for up to about $25k, with at least 20 actuated joints and a programmable interface.",
  ],
  [
    "Status",
    "Shipping: customers can receive units now. Pilot: selected customers or early access. Preorder: orders open, little or no delivery. Announced: shown or promised, no orders. Prototype: lab or demo only. Retired: superseded or discontinued.",
  ],
  [
    "Price",
    "List price is the published price. Preorder is a deposit-backed price before delivery. An estimate or target is not something you can order. Subscription and lease prices are monthly or hourly and are not comparable with purchase prices. Foreign currencies are converted at about the rate on the source date.",
  ],
  [
    "Range",
    "Runtime per charge in hours, plus distance per charge where a maker gives one. Rated runtime comes from the maker, demo-claimed from a demo or interview, measured from independent testing. Average power draw is battery capacity divided by runtime.",
  ],
  [
    "Chips and memory",
    "Main compute is the module that runs perception and AI. TOPS are vendor peak figures with different precision and sparsity conventions. RAM is the main module's memory unless a note says otherwise. When a maker names the module but not the memory, the module's standard memory is used and marked inferred.",
  ],
  [
    "Skills evidence",
    "Independent verification: a third party measured or audited it. Customer deployment: a named customer uses it. Company demo: shown in the maker's own video or event. Claim only: stated without a demo.",
  ],
  [
    "Shipments and valuations",
    "Shipment bars show one figure per maker, the firmest one available: official (maker-stated), reported (credible third party) or estimated (analyst estimate). A year still in progress holds forecasts and partial counts. Valuations are the latest reported values and are not audited.",
  ],
  [
    "Coverage",
    "Producers were found through a separate census of industry lists, analyst reports and trade-show rosters. Makers listed as not profiled in detail were seen but not researched version by version.",
  ],
  [
    "Limits",
    "Many specs are undisclosed, and marketing claims, prices and availability change quickly, so confirm with the maker before ordering. Retired research platforms from other makers are not included. Honda's ASIMO is not included.",
  ],
];
function MethodTab() {
  let e = useStats();
  return (
    <div className="space-y-5">
      <Card title="Method, definitions and limits">
        <dl className="grid gap-4 sm:grid-cols-2">
          {e6.map(([e, o]) => (
            <div key={e}>
              <dt className="text-sm font-bold text-slate-900">{e}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                {o}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card
        title="Where this research is thin"
        sub="The research agents shared a limited web-search budget and it ran out before every sweep finished. Absence below is unverified, not proof that nothing exists."
      >
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {[...RESEARCH_GAPS, ...k].map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </Card>
      <Card
        title="How much of each field is disclosed"
        sub={`Of the ${e.versions.length} versions in your year range, how many state each headline field.`}
      >
        <ChartFrame
          label="Bar chart of versions that disclose each headline field"
          height={260}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={[
                {
                  name: "Runtime",
                  n: e.WITH_RUNTIME.length,
                },
                {
                  name: "Main chip",
                  n: e.NAMED_CHIP.length,
                },
                {
                  name: "Price",
                  n: e.PRICED.length,
                },
                {
                  name: "Battery capacity",
                  n: e.WITH_BATTERY.length,
                },
                {
                  name: "RAM",
                  n: e.WITH_RAM.length,
                },
                {
                  name: "All five",
                  n: e.ALL_FIVE.length,
                },
              ]}
              layout="vertical"
              margin={{
                left: 8,
                right: 40,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" domain={[0, e.versions.length]} />
              <YAxis
                type="category"
                dataKey="name"
                width={120}
                tick={{
                  fontSize: 12,
                }}
              />
              <Tooltip />
              <Bar dataKey="n" name="Versions" fill={INK}>
                <LabelList dataKey="n" position="right" fontSize={11} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
      </Card>
    </div>
  );
}
let TABS = [
    {
      id: "overview",
      label: "Overview",
    },
    {
      id: "media",
      label: "Photos and videos",
    },
    {
      id: "price",
      label: "Price",
    },
    {
      id: "range",
      label: "Range and battery",
    },
    {
      id: "chips",
      label: "Chips and memory",
    },
    {
      id: "software",
      label: "Software",
    },
    {
      id: "skills",
      label: "Skills",
    },
    {
      id: "market",
      label: "Market and money",
    },
    {
      id: "models",
      label: "All models",
    },
    {
      id: "makers",
      label: "Makers",
    },
    {
      id: "method",
      label: "Method",
    },
  ],
  YEAR_PRESETS = [
    {
      label: "All years",
      range: {
        from: FIRST_YEAR,
        to: LAST_YEAR,
        undated: true,
      },
    },
    {
      label: `${FIRST_YEAR} to 2023`,
      range: {
        from: FIRST_YEAR,
        to: 2023,
        undated: false,
      },
    },
    {
      label: "2024 and later",
      range: {
        from: 2024,
        to: LAST_YEAR,
        undated: false,
      },
    },
  ];
export function HumanoidRobotPlatformsCompared2026Dashboard() {
  let [e, o] = (0, useState)("overview"),
    [n, t] = (0, useState)(YEAR_PRESETS[0].range),
    s = (0, useMemo)(() => {
      var e, o;
      let i,
        a,
        t,
        s,
        r,
        c,
        d,
        l,
        u,
        p,
        m,
        h,
        b,
        g,
        w,
        y,
        k,
        A,
        x,
        S,
        R,
        I,
        D,
        B = (e) => {
          let o = yearOf(e);
          return null == o ? n.undated : o >= n.from && o <= n.to;
        };
      return (
        (e = VERSIONS.filter(B)),
        (o = ROWS.filter(B)),
        (i = e.filter(isOrderable)),
        (a = e.filter((e) => "number" == typeof e.usd)),
        (t = median(i.map((e) => e.usd))),
        (s = e.filter((e) => e.ch && "Undisclosed" !== e.ch)),
        (r = e.filter((e) => "number" == typeof e.rh)),
        (c = e.filter((e) => "number" == typeof e.wh)),
        (d = e.filter((e) => "number" == typeof e.ram)),
        (l = e.filter(
          (e) =>
            null != e.usd &&
            null != e.rh &&
            null != e.wh &&
            e.ch &&
            "Undisclosed" !== e.ch &&
            null != e.ram,
        )),
        (u = e.filter((e) => "shipping" === e.s).length),
        (p = CLASSES.map((o) => {
          let i = e.filter((e) => e.c === o),
            a = countBy(i, (e) => e.s);
          return {
            name: CLASS_LABEL[o],
            total: i.length,
            ...Object.fromEntries(STATUS_ORDER.map((e) => [e, a[e] ?? 0])),
          };
        })),
        (m = Object.entries(countBy(e, (e) => e.co ?? "Unknown"))
          .map(([o, i]) => ({
            name: o,
            versions: i,
            shipping: e.filter((e) => e.co === o && "shipping" === e.s).length,
          }))
          .sort((e, o) => o.versions - e.versions)
          .slice(0, 10)),
        (h = Object.entries(countBy(e, (e) => e.pb ?? "none"))
          .map(([e, o]) => ({
            name: ef[e] ?? e,
            versions: o,
          }))
          .sort((e, o) => o.versions - e.versions)),
        (b = Object.entries(countBy(r, (e) => e.rb ?? "undisclosed"))
          .map(([e, o]) => ({
            name: ew[e] ?? e,
            versions: o,
          }))
          .sort((e, o) => o.versions - e.versions)),
        (g = CLASSES.map((e) => {
          let o = i.filter((o) => o.c === e).map((e) => e.usd),
            a = r.filter((o) => o.c === e).map((e) => e.rh);
          return {
            c: e,
            name: CLASS_LABEL[e],
            priceN: o.length,
            priceMedian: median(o),
            runtimeN: a.length,
            runtimeMedian: median(a),
            runtimeMax: a.length ? Math.max(...a) : null,
          };
        })),
        (w = Object.entries(countBy(e, (e) => e.ch ?? "Undisclosed"))
          .map(([e, o]) => ({
            name: e,
            versions: o,
          }))
          .sort((e, o) =>
            "Undisclosed" === e.name
              ? 1
              : "Undisclosed" === o.name
                ? -1
                : o.versions - e.versions,
          )),
        (y = {
          "8 GB or less": 0,
          "16 GB": 0,
          "32 GB": 0,
          "64 GB": 0,
          "128 GB or more": 0,
        }),
        d.forEach((e) => {
          let o = e.ram;
          o <= 8
            ? y["8 GB or less"]++
            : o <= 16
              ? y["16 GB"]++
              : o <= 32
                ? y["32 GB"]++
                : o <= 64
                  ? y["64 GB"]++
                  : y["128 GB or more"]++;
        }),
        (k = Object.entries(y).map(([e, o]) => ({
          name: e,
          versions: o,
        }))),
        (A = d.filter((e) => "inferred" === e.rc).length),
        (x = eB(e, ey, (e) => e.op)),
        (S = eB(e, eA, (e) => e.ev)),
        (R = eB(e, eR, (e) => e.au)),
        (I = {
          open: e.filter((e) => "open-source" === e.op || "open-sdk" === e.op)
            .length,
          closed: e.filter((e) => "closed" === e.op || "closed-sdk" === e.op)
            .length,
          unknown: e.filter((e) => !e.op || "unknown" === e.op).length,
        }),
        (D = e.filter((e) => e.dep)),
        {
          versions: e,
          models: o,
          range: n,
          filtered: n.from !== FIRST_YEAR || n.to !== LAST_YEAR || !n.undated,
          ORDERABLE: i,
          PRICED: a,
          ORDERABLE_MEDIAN: t,
          NAMED_CHIP: s,
          WITH_RUNTIME: r,
          WITH_BATTERY: c,
          WITH_RAM: d,
          ALL_FIVE: l,
          SHIPPING_N: u,
          STATUS_BY_CLASS: p,
          BY_COUNTRY: m,
          PRICE_BASIS: h,
          RUNTIME_BASIS: b,
          BY_CLASS_STATS: g,
          CHIP_VENDORS: w,
          RAM_BUCKETS: k,
          RAM_INFERRED: A,
          OPEN_BY_CLASS: x,
          EVID_BY_CLASS: S,
          AUT_BY_CLASS: R,
          OPEN_TOTAL: I,
          DEPLOYMENTS: D,
        }
      );
    }, [n]),
    r = VERSIONS.length - DATED_COUNT,
    c =
      "rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-800";
  return (
    <div
      className="space-y-6"
      data-viz="humanoid-robot-platforms-compared-2026"
    >
      <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 p-5 text-white sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
          {"Public sources, checked "}
          {AS_OF}
        </p>
        <h2 className="mt-1 text-xl font-bold sm:text-2xl">
          {"Humanoid robot platforms compared, "}
          {FIRST_YEAR}
          {" to "}
          {LAST_YEAR}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-300">
          {361}
          {" versions from "}
          {125}
          {" makers: "}
          {VERSIONS.filter((e) => "shipping" === e.s).length}
          {" ship to customers today, and"} {RECENT_COUNT}
          {" of the "}
          {DATED_COUNT}
          {" versions with a known unveiling year appeared in 2024 or later."}
        </p>
      </div>
      <nav
        aria-label="Dashboard sections"
        className="-mx-1 overflow-x-auto px-1"
      >
        <Segmented
          label="Dashboard section"
          value={e}
          onChange={o}
          options={TABS}
        />
      </nav>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
        <span className="font-semibold text-slate-800">Year unveiled</span>
        <label className="flex items-center gap-1.5 text-slate-700">
          From
          <select
            aria-label="From year"
            value={n.from}
            onChange={(e) => {
              let o = Number(e.target.value);
              t((e) => ({
                ...e,
                from: o,
                to: Math.max(e.to, o),
              }));
            }}
            className={c}
          >
            {YEARS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-slate-700">
          To
          <select
            aria-label="To year"
            value={n.to}
            onChange={(e) => {
              let o = Number(e.target.value);
              t((e) => ({
                ...e,
                to: o,
                from: Math.min(e.from, o),
              }));
            }}
            className={c}
          >
            {YEARS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-slate-700">
          <input
            type="checkbox"
            checked={n.undated}
            onChange={(e) =>
              t((o) => ({
                ...o,
                undated: e.target.checked,
              }))
            }
          />
          {"Include "}
          {r}
          {" versions with no date"}
        </label>
        <span className="inline-flex flex-wrap gap-1">
          {YEAR_PRESETS.map((e) => (
            <button
              key={e.label}
              type="button"
              onClick={() => t(e.range)}
              className="rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100"
            >
              {e.label}
            </button>
          ))}
        </span>
        <span role="status" className="ml-auto text-xs text-slate-600">
          {"Showing "}
          {s.versions.length}
          {" of "}
          {VERSIONS.length}
          {" versions"}
        </span>
      </div>
      {s.filtered && "market" === e ? (
        <p className="text-xs text-slate-500">
          The year filter applies to robot versions. Shipment, valuation,
          forecast and cost figures describe companies and markets, so this tab
          covers all years.
        </p>
      ) : null}
      <StatsContext.Provider value={s}>
        {0 === s.versions.length &&
        "market" !== e &&
        "makers" !== e &&
        "method" !== e ? (
          <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
            No versions match this year range. Widen the years or include
            versions with no date.
          </p>
        ) : (
          <>
            {"overview" === e && <OverviewTab />}
            {"media" === e && (
              <MediaGallery
                versions={s.versions}
                statusLabel={STATUS_LABEL}
                statusOrder={STATUS_ORDER}
                classColor={CLASS_COLOR}
              />
            )}
            {"price" === e && <PriceTab />}
            {"range" === e && <RangeTab />}
            {"chips" === e && <ChipsTab />}
            {"software" === e && <SoftwareTab />}
            {"skills" === e && <SkillsTab />}
            {"market" === e && <MarketTab />}
            {"models" === e && <ModelsTab />}
            {"makers" === e && <MakersTab />}
            {"method" === e && <MethodTab />}
          </>
        )}
      </StatsContext.Provider>
    </div>
  );
}
