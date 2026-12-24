/**
 * Click-bait headlines and thumbnails, laid over posts by src/lib/posts.ts.
 * Each batch file is {slug: {title, imageUrl, imageAlt}}. A post's slug never changes.
 * scripts/thumbs/overrides.mjs checks them (see scripts/thumbs/README.md).
 */
import type { Post } from "@/types/post";
import batch01 from "./batch-01.json";
import batch02 from "./batch-02.json";
import batch03 from "./batch-03.json";
import batch04 from "./batch-04.json";
import batch05 from "./batch-05.json";
import batch06 from "./batch-06.json";
import batch07 from "./batch-07.json";
import batch08 from "./batch-08.json";
import batch09 from "./batch-09.json";
import batch10 from "./batch-10.json";
import batch11 from "./batch-11.json";
import batch12 from "./batch-12.json";
import batch13 from "./batch-13.json";
import batchNew from "./batch-new.json";

export type PostOverride = Pick<Post, "title" | "imageUrl" | "imageAlt">;

export const clickbait: Record<string, PostOverride> = {
  ...batch01,
  ...batch02,
  ...batch03,
  ...batch04,
  ...batch05,
  ...batch06,
  ...batch07,
  ...batch08,
  ...batch09,
  ...batch10,
  ...batch11,
  ...batch12,
  ...batch13,
  ...batchNew,
};
