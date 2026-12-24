import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import { CATEGORIES, categorySlug, type Post } from "@/types/post";

export const dynamic = "force-static";

/** When the newest article in a listing was published or last corrected. */
function newestChange(posts: Post[]): Date | undefined {
  const times = posts.map((p) => Date.parse(p.updatedAt ?? p.publishedAt));
  return times.length ? new Date(Math.max(...times)) : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${SITE_URL}/category/${categorySlug(category)}`,
    lastModified: newestChange(posts.filter((p) => p.category === category)),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const staticEntries: MetadataRoute.Sitemap = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/categories", priority: 0.6, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/methodology", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    // Only these pages list articles, so only their dates follow them.
    lastModified: ["", "/blog", "/categories"].includes(path) ? newestChange(posts) : undefined,
    changeFrequency,
    priority,
  }));

  return [...staticEntries, ...categoryEntries, ...postEntries];
}
