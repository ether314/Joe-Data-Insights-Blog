"use client";

import { CENTURIES, TOP_2025 } from "@/data/stories/iron-output.data";
import { Bars, Legend, StoryPanel } from "./StoryPanel";

const REGIONS = [
  { name: "Europe & Mediterranean", color: "#22d3ee" },
  { name: "China", color: "#fb7185" },
  { name: "India", color: "#fde047" },
  { name: "Other Asia & Middle East", color: "#a78bfa" },
  { name: "Africa", color: "#4ade80" },
  { name: "Americas", color: "#fb923c" },
  { name: "Other / unallocated", color: "#94a3b8" },
];

const tons = (v: number) =>
  v >= 1e9 ? `${(v / 1e9).toFixed(2)} billion t` : v >= 1e6 ? `${(v / 1e6).toFixed(1)} million t` : `${(Math.round(v / 100) * 100).toLocaleString("en-US")} t`;

// A log scale from 10,000 tons, so the ancient centuries stay visible next to today's.
const scale = (v: number) => Math.log10(v / 10_000);
const LOG_MAX = scale(Math.max(...CENTURIES.map((c) => c.total)));

export default function IronOutputDashboard() {
  return (
    <StoryPanel
      title="Iron output by century"
      sub="World primary iron a year, 300 BC to 2025. Faded bars are reconstructions, not statistics."
      tabs={[
        {
          key: "total",
          label: "World total",
          body: (
            <Bars
              max={LOG_MAX}
              bars={CENTURIES.map((c) => ({
                label: c.label,
                parts: [{ value: scale(c.total), color: "#22d3ee" }],
                text: tons(c.total),
                sub: c.statistics ? undefined : `likely ${tons(c.low)} to ${tons(c.high)}`,
                faded: !c.statistics,
              }))}
            />
          ),
          note: "Bar lengths use a log scale: each step of the same length is ten times more iron.",
        },
        {
          key: "share",
          label: "Share by region",
          body: (
            <>
              <Legend items={REGIONS} />
              <Bars
                max={1}
                bars={CENTURIES.map((c) => {
                  const [region, share] = Object.entries(c.shares).sort((a, b) => b[1] - a[1])[0];
                  return {
                    label: c.label,
                    parts: REGIONS.map((r) => ({ value: c.shares[r.name] ?? 0, color: r.color, name: r.name })),
                    text: `${region.replace("Other Asia & Middle East", "Other Asia")} ${Math.round(100 * share)}%`,
                    faded: !c.statistics,
                  };
                })}
              />
            </>
          ),
        },
        {
          key: "top",
          label: "Top producers 2025",
          body: <Bars bars={TOP_2025.map(([label, v]) => ({ label, parts: [{ value: v, color: "#fb923c" }], text: tons(v) }))} />,
          note: "Pig iron plus direct-reduced iron.",
        },
      ]}
      source="Sources: US Bureau of Mines, USGS, worldsteel and Midrex statistics; before modern statistics, a reconstruction from published anchors (Craddock, Hartwell, Wagner and others) and population-based assumptions."
    />
  );
}
