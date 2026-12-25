import fs from "node:fs";
import path from "node:path";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AnalysisNote } from "@/components/AnalysisNote";
import { ArticleTrustFooter } from "@/components/ArticleTrustFooter";
import { Byline } from "@/components/Byline";
import { ChartFrame } from "@/components/ChartFrame";
import { FullscreenShell } from "@/components/FullscreenShell";
import { ArticleJsonLd } from "@/components/JsonLd";
import { PostImage, shareImagePath } from "@/components/PostImage";
import { PostVisualization } from "@/components/PostVisualization";
import { ReadingProgress } from "@/components/ReadingProgress";
import { RelatedPosts } from "@/components/RelatedPosts";
import { TableOfContents } from "@/components/TableOfContents";
import { CATEGORY_THEMES } from "@/lib/category-themes";
import { countCitedSources, getPostHeadings, renderPostContent } from "@/lib/markdown";
import { getAllPosts, getAllPostSlugs, getPostBySlug } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";
import { categorySlug } from "@/types/post";
import { WithdrawnNotice } from "@/components/WithdrawnNotice";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Hand-built articles ship as ready-made HTML in public/blog/<slug>.html. Next must not
 * generate a competing page for them, but the post entry still feeds the archive, search,
 * related posts and the sitemap.
 */
function hasStaticArticle(slug: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "blog", `${slug}.html`));
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.filter((slug) => !hasStaticArticle(slug)).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  if (post.withdrawn) {
    return { title: post.title, description: post.excerpt, robots: { index: false, follow: true } };
  }

  // Search results cut titles off at about 60 characters, so the " | Theta Scribe"
  // ending is only added where it fits.
  const fitsSiteName = `${post.title} | ${SITE_NAME}`.length <= 60;

  return {
    title: fitsSiteName ? post.title : { absolute: post.title },
    description: post.excerpt,
    authors: [{ name: SITE_NAME }],
    publisher: SITE_NAME,
    openGraph: {
      type: "article",
      url: "./",
      siteName: SITE_NAME,
      locale: "en_US",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      authors: [SITE_NAME],
      images: [{ url: shareImagePath(post.imageUrl), alt: post.imageAlt }],
    },
  };
}

/** Rough reading time: strip markdown syntax, then words/200. */
function estimateReadingMinutes(markdown: string): number {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#>*_`|-]/g, " ");
  const words = plain.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();
  if (post.withdrawn) return <WithdrawnNotice post={post} withdrawn={post.withdrawn} />;

  const allPosts = await getAllPosts();

  const hasVisualization = Boolean(post.visualization);
  const isFullscreenLayout = post.layout === "fullscreen";
  const isCanvasLayout = post.layout === "canvas" || isFullscreenLayout;
  const showsTakeaways = Boolean(post.keyPoints?.length) && !isCanvasLayout;
  // Most dashboards title their charts with h3. The figure leads the page, so screen
  // readers get an h2 to hang them from.
  const chartsHeading = <h2 className="sr-only">Charts</h2>;
  const sourceCount = countCitedSources(post.content);
  const readingMinutes = estimateReadingMinutes(post.content);

  if (isFullscreenLayout && hasVisualization) {
    return (
      <FullscreenShell>
        <ArticleJsonLd post={post} />
        <article className="flex h-full min-h-0 w-full flex-col">
          <div className="blog-header-compact shrink-0 w-full border-b border-white/10 bg-band text-white">
            <div className="site-container">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0">
                  <Link
                    href={`/category/${categorySlug(post.category)}`}
                    className="blog-header-meta shrink-0 font-semibold uppercase text-cyan-400 hover:text-cyan-300"
                  >
                    {post.category}
                  </Link>
                  <span className="blog-header-meta text-slate-600">·</span>
                  <span className="blog-header-meta shrink-0 text-slate-400">Visual essay</span>
                  <span className="blog-header-meta text-slate-600">·</span>
                  <h1 className="site-page-title min-w-0">{post.title}</h1>
                  <span className="blog-header-meta hidden text-slate-600 sm:inline">·</span>
                  <Byline
                    publishedAt={post.publishedAt}
                    className="blog-header-meta hidden text-slate-400 sm:inline"
                    compact
                  />
                </div>
                <Link
                  href="/blog"
                  className="shrink-0 text-sm font-medium text-slate-400 hover:text-cyan-300"
                >
                  ← Archive
                </Link>
              </div>
            </div>
          </div>
          <div className="site-viz-frame site-content flex min-h-0 flex-1 flex-col site-container py-2">
            {chartsHeading}
            <PostVisualization type={post.visualization!} />
          </div>
          <div className="shrink-0 border-t border-slate-200 bg-white">
            <div className="site-container py-4">
              <ArticleTrustFooter category={post.category} compact />
            </div>
          </div>
        </article>
      </FullscreenShell>
    );
  }

  const headings = getPostHeadings(post.content);
  const hasTags = Boolean(post.format || post.tags?.length);

  return (
    <article
      className="article-page w-full"
      style={{ "--article-accent": CATEGORY_THEMES[post.category].accent } as CSSProperties}
    >
      <ArticleJsonLd post={post} />
      <ReadingProgress targetId="article-reading" />
      <div id="article-reading">
        <div className="w-full bg-band text-white">
          <div className="site-container">
            <div className="article-wrap blog-header">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/category/${categorySlug(post.category)}`}
                  className="blog-header-meta article-kicker font-semibold uppercase"
                >
                  {post.category}
                </Link>
                <span className="blog-header-meta text-slate-600">·</span>
                <span className="blog-header-meta rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-slate-300">
                  Visual essay · original analysis
                </span>
              </div>
              <h1 className="site-page-title article-title mt-2">{post.title}</h1>
              <p className="article-standfirst">{post.excerpt}</p>
              <Byline
                publishedAt={post.publishedAt}
                updatedAt={post.updatedAt}
                readingMinutes={readingMinutes}
                className="blog-header-meta mt-3 text-slate-400"
                showIntent
              />
            </div>
          </div>
        </div>

        <div className="site-content site-container py-6 sm:py-8">
          <div className="article-wrap">
            {hasVisualization ? (
              <div className="site-viz-frame site-content mb-10 w-full min-w-0">
                <ChartFrame label={post.title}>
                  {chartsHeading}
                  <PostVisualization type={post.visualization!} embedded={isCanvasLayout} />
                </ChartFrame>
              </div>
            ) : (
              <div className="relative mb-10 w-full overflow-hidden rounded-2xl shadow-xl">
                <PostImage
                  src={post.imageUrl}
                  alt={post.imageAlt}
                  width={1200}
                  height={675}
                  className="h-auto w-full"
                  priority
                />
              </div>
            )}

            <div className="article-columns">
              {headings.length > 1 && <TableOfContents headings={headings} />}
              <div className="article-story">
                {showsTakeaways && (
                  <aside className="key-takeaways mb-8 rounded-xl border-l-4 bg-slate-50 p-5">
                    <h2 className="key-takeaways-title">Key takeaways</h2>
                    <ul className="mt-3 space-y-2">
                      {post.keyPoints!.slice(0, 3).map((point, j) => (
                        <li key={j} className="text-sm leading-relaxed text-slate-700">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </aside>
                )}

                {post.content.trim() && (
                  <div className="prose-content border-t border-slate-200 pt-8">
                    {renderPostContent(post.content)}
                  </div>
                )}

                {hasTags && (
                  <div className="mt-8 flex flex-wrap items-center gap-2">
                    {post.format ? (
                      <span className="rounded-full border border-cyan-600/30 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-700">
                        {post.format}
                      </span>
                    ) : null}
                    {post.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="site-content site-container pb-10">
        <div className="article-wrap space-y-8 border-t border-slate-200 pt-8">
          <AnalysisNote hasVisualization={hasVisualization} sourceCount={sourceCount} />
          <ArticleTrustFooter category={post.category} />
          <RelatedPosts current={post} posts={allPosts} />
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-cyan-800"
          >
            ← Back to the archive
          </Link>
        </div>
      </div>
    </article>
  );
}
