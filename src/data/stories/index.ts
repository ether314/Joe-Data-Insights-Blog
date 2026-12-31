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

export const STORY_POSTS: Post[] = [majorEarthquakes, maunaLoaCo2, solarCycles, fireballMap];
