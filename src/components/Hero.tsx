import type { CSSProperties } from "react";
import { HeroStoryMap } from "@/components/HeroStoryMap";
import Link from "@/components/Link";
import { PostImage } from "@/components/PostImage";
import { CATEGORY_THEMES } from "@/lib/category-themes";
import { formatPostDate } from "@/lib/utils";
import type { PostCardData } from "@/types/post";

/** `stories` is every published story, newest first. */
export function Hero({ stories }: { stories: PostCardData[] }) {
  const newest = stories[0];
  const desks = new Set(stories.map((story) => story.category)).size;

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-background text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(ellipse_at_90%_35%,rgba(99,102,241,0.16),transparent_55%)]" />
      <div className="relative site-container py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Theta Scribe · Research desk
            </p>
            <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
              Public data,{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                charted in public
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We build original interactive figures from official datasets, then write the analysis
              those figures support — units, vintages, and caveats included. This is a research
              publication, not a scraped-stats gallery or an ads-first doorway.
            </p>
            <dl className="mt-7 flex gap-10">
              {[
                ["stories", stories.length],
                ["desks", desks],
              ].map(([label, count]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    {label}
                  </dt>
                  <dd data-count={label} className="font-serif text-4xl font-bold tabular-nums text-cyan-300">
                    {count}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#0a0f1c] transition hover:bg-cyan-300"
              >
                About the desk
              </Link>
              <Link
                href="/methodology"
                className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
              >
                Editorial standards
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center px-2 py-2.5 text-sm font-semibold text-slate-300 underline-offset-4 hover:text-cyan-300 hover:underline"
              >
                Browse the archive
              </Link>
            </div>
          </div>

          {newest && (
            <Link
              href={`/blog/${newest.slug}`}
              data-spotlight
              style={{ "--card-accent": CATEGORY_THEMES[newest.category].accent } as CSSProperties}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-surface-1 shadow-[var(--glow-line)] transition hover:border-cyan-400/50"
            >
              <div className="post-art">
                <PostImage
                  src={newest.imageUrl}
                  alt={newest.imageAlt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 42px), 520px"
                  priority
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Newest story ·{" "}
                  <span style={{ color: CATEGORY_THEMES[newest.category].accent }}>
                    {newest.category}
                  </span>
                </p>
                <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-white group-hover:underline sm:text-2xl">
                  {newest.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
                  {newest.excerpt}
                </p>
                <p className="mt-3 text-xs text-slate-400">{formatPostDate(newest.publishedAt)}</p>
              </div>
            </Link>
          )}
        </div>

        <div className="mt-12">
          <a
            href="#after-story-map"
            className="sr-only focus:not-sr-only focus:mb-3 focus:inline-block focus:text-sm focus:text-cyan-300"
          >
            Skip the story map
          </a>
          <HeroStoryMap stories={stories} />
          <div id="after-story-map" tabIndex={-1} />
        </div>
      </div>
    </section>
  );
}
