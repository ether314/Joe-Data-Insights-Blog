"use client";

import { GlobalBalanceSheetsStory } from "./stories/GlobalBalanceSheetsStory";

/** The entry point lanes/register-post.mjs loads; the charts live in stories/. */
export function GlobalBalanceSheets() {
  return <GlobalBalanceSheetsStory />;
}
