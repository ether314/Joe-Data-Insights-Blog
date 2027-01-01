import type { Metadata } from "next";
import Link from "@/components/Link";
import { ArchiveBrowser } from "@/components/ArchiveBrowser";
import { summarizeArchive } from "@/lib/archive";
import { getAllPosts, toCardData } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "The Theta Scribe archive: original visual analyses of public datasets, organized from newest to oldest. Each story is written to stand on its own.",
};

export default async function ArchivePage() {
  const posts = (await getAllPosts()).map(toCardData);

  return (
    <div className="w-full">
      <ArchiveBrowser posts={posts} summary={summarizeArchive(posts)} pageSize={24} />

      <div className="site-container pb-12">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <h2 className="font-serif text-lg font-bold text-slate-900">How to read this archive</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Open any title for the interactive figure, the written argument, named sources, and
            publisher standards. Prefer browsing by{" "}
            <Link href="/categories" className="font-semibold text-cyan-800 underline underline-offset-2">
              topic
            </Link>{" "}
            if you want a beat rather than a date sort. New readers can start with{" "}
            <Link href="/about" className="font-semibold text-cyan-800 underline underline-offset-2">
              About
            </Link>{" "}
            and{" "}
            <Link href="/methodology" className="font-semibold text-cyan-800 underline underline-offset-2">
              editorial standards
            </Link>{" "}
            before diving the full catalog.
          </p>
        </div>
      </div>
    </div>
  );
}
