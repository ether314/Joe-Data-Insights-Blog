"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/** Lane 2 charts, keyed by `Post.visualization`. Keys start with "l2-". */

const loading = () => (
  <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
    <p className="text-sm text-slate-500">Loading interactive charts…</p>
  </div>
);

export const LANE2_VISUALIZATIONS: Record<string, ComponentType> = {
  "l2-asteroid-passes": dynamic(() => import("./AsteroidPassesDashboard"), { ssr: false, loading }),
  "l2-earthquake-records": dynamic(() => import("./EarthquakeRecordsDashboard"), { ssr: false, loading }),
  "l2-irs-migration": dynamic(() => import("./IrsMigrationDashboard"), { ssr: false, loading }),
};
