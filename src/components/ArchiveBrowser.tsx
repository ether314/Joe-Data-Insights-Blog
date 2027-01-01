"use client";

import { Suspense, useLayoutEffect, useState, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";
import Link from "@/components/Link";
import { DeskBanner } from "@/components/DeskBanner";
import { DeskChips } from "@/components/DeskChips";
import { MonthTimeline } from "@/components/MonthTimeline";
import { PostCard } from "@/components/PostCard";
import {
  archiveQuery,
  filterPosts,
  monthName,
  parseArchiveQuery,
  type ArchiveFilter,
  type ArchiveSummary,
} from "@/lib/archive";
import { CATEGORY_THEMES } from "@/lib/category-themes";
import type { Category, PostCardData } from "@/types/post";

interface ArchiveBrowserProps {
  /** The desk's stories on a desk page, otherwise the whole archive. Newest first. */
  posts: PostCardData[];
  /** Of the whole archive, also on a desk page. */
  summary: ArchiveSummary;
  /** Set on a desk page: the chips then link to the other desks. */
  desk?: Category;
  /** Stories per "Load more" step. Without it the page lists them all. */
  pageSize?: number;
}

/*
 * The filter lives in the address, so a filtered view can be shared and is still
 * there after Back. The static page is built unfiltered and hydrates as built:
 * only AddressReader suspends on the address, so no card is drawn a second time.
 */
export function ArchiveBrowser({ posts, summary, desk, pageSize = posts.length }: ArchiveBrowserProps) {
  const [search, setSearch] = useState("");
  const query = parseArchiveQuery(search, summary.months);
  const filter: ArchiveFilter = { desk: desk ?? query.desk, month: query.month };
  const key = archiveQuery(filter);

  /** "Load more" belongs to one filter: choosing another starts again at the top. */
  const [more, setMore] = useState({ key, count: pageSize });
  const limit = more.key === key ? more.count : pageSize;

  const onDesk = filterPosts(posts, { desk: filter.desk });
  const matches = filterPosts(onDesk, { month: filter.month });
  const shown = matches.slice(0, limit);
  const months = summary.months.map((month) => ({ month, count: filterPosts(onDesk, { month }).length }));

  const theme = filter.desk ? CATEGORY_THEMES[filter.desk] : undefined;
  const color = theme?.accent ?? "var(--accent)";
  const stories = (count: number) => `${count} ${count === 1 ? "story" : "stories"}`;

  const select = (next: ArchiveFilter) => {
    // A month the next desk was quiet in would leave nothing to show.
    if (next.desk !== filter.desk && next.month && !filterPosts(posts, next).length) next.month = undefined;
    // A desk page's address already names its desk. Next keeps useSearchParams in step.
    const address = archiveQuery(desk ? { month: next.month } : next);
    window.history.replaceState(null, "", `${window.location.pathname}${address}`);
  };

  return (
    <div className="w-full" style={{ "--desk": color } as CSSProperties}>
      <Suspense fallback={null}>
        <AddressReader onRead={setSearch} />
      </Suspense>

      <DeskBanner
        color={color}
        eyebrow={desk ? "Research desk" : "Publication archive"}
        title={filter.desk ?? "Research essays & visual analyses"}
        lede={
          theme
            ? `${theme.tagline}. Original visual essays, each with its own figure and sourced argument.`
            : "Every original chart-and-analysis piece, newest first. Pick a desk or a month."
        }
        count={onDesk.length}
        countLabel={onDesk.length === 1 ? "story" : "stories"}
      />

      <div className="site-container space-y-8 py-8">
        <DeskChips
          desks={summary.desks}
          total={summary.total}
          selected={filter.desk}
          onSelect={desk ? undefined : (next) => select({ ...filter, desk: next })}
        />

        {posts.length === 0 ? (
          <p className="text-center text-slate-600">
            No stories in this topic in the current archive. Browse{" "}
            <Link href="/categories" className="font-semibold text-cyan-800 underline underline-offset-2">
              all topics
            </Link>{" "}
            or the{" "}
            <Link href="/blog" className="font-semibold text-cyan-800 underline underline-offset-2">
              full catalog
            </Link>
            .
          </p>
        ) : (
          <>
            <section aria-labelledby="timeline-heading">
              <h2 id="timeline-heading" className="mb-3 font-serif text-xl font-bold text-slate-900">
                Publishing by month
              </h2>
              <MonthTimeline
                months={months}
                selected={filter.month}
                onSelect={(month) => select({ ...filter, month })}
              />
            </section>

            <section aria-labelledby="stories-heading">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
                <h2 id="stories-heading" className="font-serif text-xl font-bold text-slate-900">
                  {filter.month ? monthName(filter.month) : "Newest first"}
                </h2>
                <p className="text-sm text-slate-500" role="status" data-archive-status>
                  {shown.length} of {stories(matches.length)}
                </p>
                {((!desk && filter.desk) || filter.month) && (
                  <button type="button" className="archive-clear" onClick={() => select({})}>
                    Clear filters
                  </button>
                )}
              </div>

              {matches.length === 0 ? (
                <p className="py-8 text-center text-slate-600">No stories match these filters.</p>
              ) : (
                <div className="archive-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                  {shown.map((post) => (
                    <PostCard key={post.id} post={post} variant="tile" hideCategory={Boolean(desk)} />
                  ))}
                </div>
              )}

              {shown.length < matches.length && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    className="archive-more"
                    onClick={() => setMore({ key, count: limit + pageSize })}
                  >
                    Load more ({Math.min(pageSize, matches.length - shown.length)} more)
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}

/** Reports the address's query. Draws nothing. */
function AddressReader({ onRead }: { onRead: (search: string) => void }) {
  const search = useSearchParams().toString();
  // Before paint, so a filtered view does not show the whole archive first.
  useLayoutEffect(() => onRead(search), [search, onRead]);
  return null;
}
