"use client";

import { CITIES } from "@/data/stories/low-income-cities.data";
import { Bars, Legend, StoryPanel } from "./StoryPanel";

const dollars = (v: number) => `$${v.toLocaleString("en-US")}`;

export default function LowIncomeCitiesDashboard() {
  return (
    <StoryPanel
      title="What is left of $20,000"
      sub="One adult, no children, renting a one-bedroom. Yearly figures in dollars."
      tabs={[
        {
          key: "left",
          label: "Left after bills",
          body: <Bars bars={CITIES.map((c) => ({ label: `${c.city}, ${c.state}`, parts: [{ value: c.left, color: "#4ade80" }], text: dollars(c.left), sub: `rent ${dollars(c.rent)} a month` }))} />,
          note: "Money left for food beyond food aid, phone, clothes, car payments, fuel and everything else.",
        },
        {
          key: "rent",
          label: "Rent vs. what's left",
          body: (
            <>
              <Legend items={[{ name: "Rent for a year", color: "#fb923c" }, { name: "Left after bills", color: "#4ade80" }]} />
              <Bars
                bars={CITIES.map((c) => ({
                  label: `${c.city}, ${c.state}`,
                  parts: [
                    { value: c.rent * 12, color: "#fb923c", name: "Rent for a year" },
                    { value: c.left, color: "#4ade80", name: "Left after bills" },
                  ],
                  text: `${dollars(c.rent * 12)} rent`,
                }))}
              />
            </>
          ),
          note: "The two together are the money left before rent.",
        },
      ]}
      source="Rent: HUD FY2027 one-bedroom Fair Market Rent by county, as published by fmr.fyi. Benefits, taxes, utilities, health and car insurance are modeled estimates from December 2026 research."
    />
  );
}
