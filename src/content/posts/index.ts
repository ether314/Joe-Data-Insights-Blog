import type { Post } from "@/types/post";

/**
 * Posts written by the lane flow (see lanes/README.md), one module per article.
 * Register with `node lanes/register-post.mjs <slug>`. Keep the two marker comments.
 */
// lane-imports
import { post as p_global_balance_sheets } from "./global-balance-sheets";
import { post as p_volcanic_eruptions } from "./volcanic-eruptions";
export const lanePosts: Post[] = [
  // lane-entries
  p_global_balance_sheets,
  p_volcanic_eruptions,
];
