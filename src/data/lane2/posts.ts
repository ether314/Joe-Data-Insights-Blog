import type { Post } from "@/types/post";
import { post as earthquakes } from "./posts/are-earthquakes-getting-more-frequent";
import { post as asteroids } from "./posts/asteroids-closer-than-the-moon";
import { post as irsMigration } from "./posts/irs-state-income-migration-2011-2024";

/** Lane 2 posts. Spread into `samplePosts` in src/data/posts.ts. */
export const lane2Posts: Post[] = [asteroids, earthquakes, irsMigration];
