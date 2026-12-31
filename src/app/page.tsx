import { DeskStandardsBand } from "@/components/DeskStandardsBand";
import { Hero } from "@/components/Hero";
import { ExploreCategoriesSection } from "@/components/ExploreCategoriesSection";
import { LatestPostsSection } from "@/components/LatestPostsSection";
import { PostCard } from "@/components/PostCard";
import {
  getAllPosts,
  getFeaturedPosts,
  getPostsGroupedByCategory,
  toCardData,
} from "@/lib/posts";
import { CATEGORIES } from "@/types/post";

export default async function HomePage() {
  const [featured, allPosts, grouped] = await Promise.all([
    getFeaturedPosts(3),
    getAllPosts(),
    getPostsGroupedByCategory(),
  ]);

  const desks = CATEGORIES.map((category) => {
    const posts = grouped[category] ?? [];
    const latest = posts[0] && { slug: posts[0].slug, title: posts[0].title };
    return { category, count: posts.length, latest };
  });

  return (
    <>
      <Hero stories={allPosts.map(toCardData)} />

      {featured.length > 0 && (
        <section className="bg-band py-12">
          <div className="site-container">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-700">
              Featured original work
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900">
              Start with these visual essays
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Curated from the desk — not a chronological dump of the full library. Each piece has
              an original figure and a sourced argument you can check against the agency file.
            </p>
            {/* One large story and two stacked beside it; on a tablet the large one spans the row. */}
            <div className="featured-bento mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((post, i) => (
                <div
                  key={post.id}
                  className={`min-w-0 ${i === 0 ? "md:col-span-2 lg:row-span-2" : ""}`}
                >
                  <PostCard post={post} variant="featured" lead={i === 0} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <LatestPostsSection
        posts={allPosts.slice(0, 9).map(toCardData)}
        totalCount={allPosts.length}
        title="From the desk"
        description="Newest original stories. The homepage is a magazine front — the full catalog is the archive."
        maxVisible={9}
        archiveHref="/blog"
        archiveLabel="Open the full archive"
      />

      <ExploreCategoriesSection desks={desks} />

      <DeskStandardsBand />
    </>
  );
}
