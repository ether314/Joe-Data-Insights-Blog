"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";
// Imported as `Loading`, the name lanes/register-post.mjs writes into new entries.
import { ChartSkeleton as Loading } from "@/components/ChartSkeleton";

/**
 * Dashboards for lane posts, keyed by the post's `visualization` value ("lane-<slug>").
 * Register with `node lanes/register-post.mjs <slug>`. Keep the marker comment.
 */
export const laneDashboards: Record<string, ComponentType> = {
  // lane-map
  "lane-volcanic-eruptions": dynamic(
    () =>
      import("@/components/visualizations/stories/VolcanicEruptionsDashboard").then(
        (m) => m.VolcanicEruptionsDashboard,
      ),
    { ssr: false, loading: Loading },
  ),
  "lane-global-balance-sheets": dynamic(
    () => import("@/components/visualizations/GlobalBalanceSheets").then((m) => m.GlobalBalanceSheets),
    { ssr: false, loading: Loading },
  ),
};
