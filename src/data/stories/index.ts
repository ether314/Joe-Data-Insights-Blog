/**
 * Data stories. A new story adds its post here and its chart to
 * src/components/visualizations/stories/registry.tsx; nothing else needs editing
 * beyond scripts/stories/smoke-posts.mjs.
 */
import type { Post } from "@/types/post";
import { post as majorEarthquakes } from "./posts/major-earthquakes-since-1900.ts";
import { post as maunaLoaCo2 } from "./posts/mauna-loa-co2-spiral.ts";
import { post as solarCycles } from "./posts/solar-cycles-since-1996.ts";
import { post as fireballMap } from "./posts/fireball-map-us-government-sensors.ts";
import { post as pentagonBalance } from "./posts/pentagon-balance-sheet-fy2026.ts";
import { post as debtIncome } from "./posts/debt-and-income-eight-countries-2026.ts";
import { post as ironOutput } from "./posts/world-iron-production-since-300-bc.ts";
import { post as lowIncome } from "./posts/where-20000-dollars-goes-furthest-2027.ts";

export const STORY_POSTS: Post[] = [majorEarthquakes, maunaLoaCo2, solarCycles, fireballMap, pentagonBalance, debtIncome, ironOutput, lowIncome];
