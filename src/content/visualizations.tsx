"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";

/**
 * Dashboards for lane posts, keyed by the post's `visualization` value ("lane-<slug>").
 * Register with `node lanes/register-post.mjs <slug>`. Keep the marker comment.
 */
function Loading() {
  return (
    <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
      <p className="text-sm text-slate-500">Loading interactive charts…</p>
    </div>
  );
}

export const laneDashboards: Record<string, ComponentType> = {
  // lane-map
  "lane-global-balance-sheets": dynamic(
    () => import("@/components/visualizations/GlobalBalanceSheets").then((m) => m.GlobalBalanceSheets),
    { ssr: false, loading: Loading },
  ),
};
