"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { ChartSkeleton as loading } from "@/components/ChartSkeleton";

/** Data story charts, keyed by `Post.visualization`. Keys start with "story-". */

export const STORY_VISUALIZATIONS: Record<string, ComponentType> = {
  "story-great-earthquakes": dynamic(() => import("./GreatEarthquakesDashboard"), { ssr: false, loading }),
  "story-mauna-loa-co2": dynamic(() => import("./MaunaLoaCo2Dashboard"), { ssr: false, loading }),
  "story-sunspot-cycles": dynamic(() => import("./SunspotCyclesDashboard"), { ssr: false, loading }),
  "story-fireballs": dynamic(() => import("./FireballsDashboard"), { ssr: false, loading }),
  "story-pentagon-balance-sheet": dynamic(() => import("./PentagonBalanceSheetDashboard"), { ssr: false, loading }),
  "story-debt-income": dynamic(() => import("./DebtIncomeDashboard"), { ssr: false, loading }),
  "story-iron-output": dynamic(() => import("./IronOutputDashboard"), { ssr: false, loading }),
  "story-low-income-cities": dynamic(() => import("./LowIncomeCitiesDashboard"), { ssr: false, loading }),
};
