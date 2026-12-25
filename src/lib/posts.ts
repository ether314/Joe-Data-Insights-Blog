import { lanePosts } from "@/content/posts";
import { clickbait } from "@/data/clickbait";
import { samplePosts } from "@/data/posts";
import type { Category, Post, PostCardData, PostSearchRecord } from "@/types/post";
import { categorySlug } from "@/types/post";

/**
 * Static-export blog: posts always come from local `samplePosts` and `lanePosts`.
 * Live Firestore is intentionally not used at build/export time (API may be
 * disabled; static hosting must not depend on it).
 */

/**
 * Lays the headline and thumbnail from src/data/clickbait/ over a post. A withdrawn post keeps
 * its neutral notice.
 */
function withOverride(post: Post): Post {
  const override = clickbait[post.slug];
  if (!override || post.withdrawn) return post;
  const { title, imageUrl, imageAlt } = override;
  return { ...post, title, imageUrl, imageAlt };
}

/** Every entry, including withdrawn ones, which keep their URL. */
const everyPost: Post[] = [...lanePosts, ...samplePosts].map(withOverride);
const published = everyPost.filter((p) => !p.withdrawn);

function sortByDate(posts: Post[]): Post[] {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getAllPosts(): Promise<Post[]> {
  return sortByDate(published);
}

/** Every URL that needs a page, including withdrawn posts that now show a notice. */
export async function getAllPostSlugs(): Promise<string[]> {
  return everyPost.map((p) => p.slug);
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
  return sortByDate(published.filter((p) => p.category === category));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return everyPost.find((p) => p.slug === slug);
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


export function toCardData(post: Post): PostCardData {
  const { id, slug, title, excerpt, category, publishedAt, imageUrl, imageAlt } = post;
  return { id, slug, title, excerpt, category, publishedAt, imageUrl, imageAlt };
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
    imageUrl: post.imageUrl,
    imageAlt: post.imageAlt,
  }));
}
export { categorySlug };
