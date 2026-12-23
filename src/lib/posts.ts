import { lanePosts } from "@/content/posts";
import { samplePosts } from "@/data/posts";
import type { Category, Post, PostSearchRecord } from "@/types/post";
import { categorySlug } from "@/types/post";

/**
 * Static-export blog: posts always come from local `samplePosts` and `lanePosts`.
 * Live Firestore is intentionally not used at build/export time (API may be
 * disabled; static hosting must not depend on it).
 */

const allPosts: Post[] = [...lanePosts, ...samplePosts];

function sortByDate(posts: Post[]): Post[] {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getAllPosts(): Promise<Post[]> {
  return sortByDate(allPosts);
}

export async function getRecentPosts(limit = 8): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.slice(0, limit);
}

export async function getFeaturedPosts(limit = 3): Promise<Post[]> {
  const posts = await getAllPosts();
  const featured = posts.filter((p) => p.featured);
  return (featured.length ? featured : posts).slice(0, limit);
}

export async function getPostsByCategory(category: Category): Promise<Post[]> {
  return sortByDate(allPosts.filter((p) => p.category === category));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return allPosts.find((p) => p.slug === slug);
}

export async function getPostsGroupedByCategory(): Promise<
  Record<Category, Post[]>
> {
  const posts = await getAllPosts();
  const grouped = {} as Record<Category, Post[]>;

  for (const post of posts) {
    if (!grouped[post.category]) grouped[post.category] = [];
    grouped[post.category].push(post);
  }

  return grouped;
}


export async function getPostSearchIndex(): Promise<PostSearchRecord[]> {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    themeId: post.themeId,
    tags: post.tags,
  }));
}
export { categorySlug };
