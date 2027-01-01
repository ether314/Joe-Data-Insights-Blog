import type { Metadata } from "next";
import Link from "@/components/Link";
import { CategoryLandingCard } from "@/components/CategoryLandingCard";
import { DeskBanner } from "@/components/DeskBanner";
import { DeskChips } from "@/components/DeskChips";
import { summarizeArchive } from "@/lib/archive";
import { getAllPosts, getPostsGroupedByCategory } from "@/lib/posts";
import { CATEGORIES } from "@/types/post";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Browse original visual analyses by topic — Economics, Politics, Finance, Technology, and the other Theta Scribe desks.",
};

export default async function CategoriesPage() {
  const grouped = await getPostsGroupedByCategory();
  const summary = summarizeArchive(await getAllPosts());

  return (
    <div className="w-full">
      <DeskBanner
        color="var(--accent)"
        eyebrow="Browse by desk"
        title="Topics"
        lede={`Original visual essays across ${CATEGORIES.length} research desks. Each category is a beat, from economics and energy to health and logistics. Pick a desk to read the essays in that collection.`}
        count={summary.total}
        countLabel="stories"
      >
        <Link href="/" className="mt-4 inline-flex text-sm font-medium text-cyan-400 transition hover:text-cyan-300">
          ← Back to home
        </Link>
      </DeskBanner>

      <div className="site-container pt-8">
        <DeskChips desks={summary.desks} total={summary.total} />
      </div>

      <div className="site-container py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          {CATEGORIES.map((cat) => (
            <CategoryLandingCard
              key={cat}
              category={cat}
              posts={grouped[cat] ?? []}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
