import type { PostSearchRecord } from "@/types/post";

export const MAX_RESULTS = 8;

export type SearchResults = {
  /** The best matches, at most MAX_RESULTS. */
  results: PostSearchRecord[];
  /** Every match, so the UI can say how many were left out. */
  total: number;
};

export function normalize(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

function haystack(post: PostSearchRecord): { title: string; rest: string } {
  return {
    title: normalize(post.title),
    rest: normalize(
      [post.excerpt, post.category, post.themeId, ...(post.tags ?? [])]
        .filter(Boolean)
        .join(" "),
    ),
  };
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// True when the token starts a word, so "ai" matches "AI chips" but not "rail".
function startsWord(text: string, token: string): boolean {
  return new RegExp(`(?:^|[^\\p{L}\\p{N}])${escapeRegExp(token)}`, "u").test(
    text,
  );
}

/**
 * Ranks posts for a query. Tier 0: every token starts a word in the title.
 * Tier 1: every token starts a word somewhere in the post. Tier 2: the tokens
 * only occur inside words, which still matches but ranks last. Within a tier
 * the input order is kept, and the index is already newest first.
 */
export function filterPosts(
  posts: PostSearchRecord[],
  query: string,
): SearchResults {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return { results: [], total: 0 };

  const scored: { post: PostSearchRecord; score: number }[] = [];
  for (const post of posts) {
    const { title, rest } = haystack(post);
    const all = `${title} ${rest}`;
    if (!tokens.every((token) => all.includes(token))) continue;
    const titleWord = tokens.every((token) => startsWord(title, token));
    const anyWord =
      titleWord || tokens.every((token) => startsWord(all, token));
    scored.push({ post, score: titleWord ? 0 : anyWord ? 1 : 2 });
  }

  // Array.prototype.sort is stable, so only the tier decides the order.
  scored.sort((a, b) => a.score - b.score);
  return {
    results: scored.slice(0, MAX_RESULTS).map((row) => row.post),
    total: scored.length,
  };
}
