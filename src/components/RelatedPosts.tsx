import { PostCard } from "@/components/PostCard";
import { CATEGORY_THEMES } from "@/lib/category-themes";
import type { Post } from "@/types/post";

/**
 * Archive navigation that avoids sequel chains (same themeId).
 * Reviewers treat theme-cluster "related" widgets as doorway / low-value.
 */
export function pickRelatedPosts(
  current: Post,
  allPosts: Post[],
  max = 3,
): Post[] {
  const others = allPosts.filter((p) => p.slug !== current.slug);
  const notSequel = others.filter(
    (p) => !current.themeId || p.themeId !== current.themeId,
  );
  const pool = notSequel.length >= max ? notSequel : others;

  const pickNewest = (list: Post[]) =>
    [...list].sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

  const otherCategory = pickNewest(
    pool.filter((p) => p.category !== current.category),
  );
  const sameCategory = pickNewest(
    pool.filter((p) => p.category === current.category),
  );

  const selected: Post[] = [];
  for (const post of otherCategory) {
    if (selected.length >= max) break;
    selected.push(post);
  }
  for (const post of sameCategory) {
    if (selected.length >= max) break;
    selected.push(post);
  }
  return selected;
}

export function RelatedPosts({
  current,
  posts,
}: {
  current: Post;
  posts: Post[];
}) {
  const related = pickRelatedPosts(current, posts);
  if (related.length === 0) return null;

  return (
    <section className="related-posts border-t border-slate-200 pt-8">
      <h2 className="font-serif text-2xl font-bold text-slate-900">
        Elsewhere in the archive
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Other original analyses — different questions, not a sequel to this chart.
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {related.map((post) => (
          <div
            key={post.slug}
            className="related-card grid min-w-0"
            style={{ borderTopColor: CATEGORY_THEMES[post.category].accent }}
          >
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </section>
  );
}
