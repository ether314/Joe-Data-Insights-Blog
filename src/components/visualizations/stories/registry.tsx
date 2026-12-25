"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/** Data story charts, keyed by `Post.visualization`. Keys start with "story-". */

const loading = () => (
  <div className="flex h-96 items-center justify-center rounded-2xl bg-[#070d1f]">
    <p className="text-sm text-slate-300">Loading interactive charts…</p>
  </div>
);

export const STORY_VISUALIZATIONS: Record<string, ComponentType> = {
  "story-great-earthquakes": dynamic(() => import("./GreatEarthquakesDashboard"), { ssr: false, loading }),
  "story-mauna-loa-co2": dynamic(() => import("./MaunaLoaCo2Dashboard"), { ssr: false, loading }),
  "story-sunspot-cycles": dynamic(() => import("./SunspotCyclesDashboard"), { ssr: false, loading }),
  "story-fireballs": dynamic(() => import("./FireballsDashboard"), { ssr: false, loading }),
};
