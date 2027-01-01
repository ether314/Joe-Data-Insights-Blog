import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArchiveBrowser } from "@/components/ArchiveBrowser";
import { summarizeArchive } from "@/lib/archive";
import { getAllPosts, getPostsByCategory, toCardData } from "@/lib/posts";
import { CATEGORIES, categorySlug, slugToCategory } from "@/types/post";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: categorySlug(cat) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = slugToCategory(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: category,
    description: `Theta Scribe — original visual analysis in ${category}. Public datasets, cited sources.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = slugToCategory(slug);

  if (!category) notFound();

  const posts = (await getPostsByCategory(category)).map(toCardData);
  const summary = summarizeArchive(await getAllPosts());

  return <ArchiveBrowser posts={posts} summary={summary} desk={category} />;
}
