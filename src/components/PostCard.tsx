import type { CSSProperties } from "react";
import Link from "@/components/Link";
import type { PostCardData } from "@/types/post";
import { CATEGORY_THEMES } from "@/lib/category-themes";
import { formatPostDate } from "@/lib/utils";
import { PostImage } from "./PostImage";

interface PostCardProps {
  post: PostCardData;
  variant?: "default" | "compact" | "featured" | "tile";
  /** The large card of the featured row: bigger headline, and the excerpt. */
  lead?: boolean;
  /** A desk page's tiles: the date takes the place of the desk's name. */
  hideCategory?: boolean;
}

export function PostCard({ post, variant = "default", lead = false, hideCategory = false }: PostCardProps) {
  const accent = CATEGORY_THEMES[post.category].accent;
  const style = { "--card-accent": accent } as CSSProperties;

  if (variant === "featured") {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="story-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        style={style}
      >
        <div className="post-art">
          <PostImage
            src={post.imageUrl}
            alt={post.imageAlt}
            fill
            sizes={
              lead
                ? "(max-width: 1023px) calc(100vw - 42px), 66vw"
                : "(max-width: 767px) calc(100vw - 42px), (max-width: 1023px) 50vw, 33vw"
            }
            priority
          />
        </div>
        <div className={`flex flex-1 flex-col ${lead ? "p-5 sm:p-7" : "p-5"}`}>
          <span className="mb-2 w-fit text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
            {post.category}
          </span>
          <h3
            className={`font-serif font-bold leading-snug text-slate-900 group-hover:underline ${
              lead ? "text-2xl lg:text-3xl" : "text-lg"
            }`}
          >
            {post.title}
          </h3>
          {lead && (
            <p className="mt-3 line-clamp-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {post.excerpt}
            </p>
          )}
          <p className="mt-auto pt-3 text-xs font-medium text-slate-500">
            Theta Scribe · {formatPostDate(post.publishedAt)}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "tile") {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="story-card group flex min-w-0 flex-col overflow-hidden rounded-lg bg-white"
        style={style}
      >
        <div className="post-art">
          <PostImage
            src={post.imageUrl}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 25vw, 17vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-2.5 sm:p-3">
          <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: accent }}>
            {hideCategory ? formatPostDate(post.publishedAt) : post.category}
          </span>
          <h3 className="mt-1 line-clamp-3 break-words font-serif text-sm font-bold leading-snug text-slate-900 group-hover:underline">
            {post.title}
          </h3>
          {!hideCategory && (
            <p className="mt-auto pt-2 text-[11px] font-medium text-slate-500">
              {formatPostDate(post.publishedAt)}
            </p>
          )}
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="group flex items-start gap-4 border-b border-slate-100 py-4 transition hover:bg-slate-50"
        style={style}
      >
        <div className="post-art w-28 shrink-0 rounded-lg">
          <PostImage src={post.imageUrl} alt={post.imageAlt} fill sizes="112px" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-xs font-medium uppercase tracking-wide" style={{ color: accent }}>
            {post.category}
          </span>
          <h3 className="mt-0.5 font-serif text-sm font-semibold text-slate-900 group-hover:underline">
            {post.title}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Theta Scribe · {formatPostDate(post.publishedAt)}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="story-card group flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm"
      style={style}
    >
      <div className="post-art">
        <PostImage
          src={post.imageUrl}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 639px) calc(100vw - 42px), (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 424px"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 w-fit text-xs font-semibold uppercase tracking-wide" style={{ color: accent }}>
          {post.category}
        </span>
        <h3 className="line-clamp-3 font-serif text-lg font-bold leading-snug text-slate-900 group-hover:underline">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
          {post.excerpt}
        </p>
        <p className="mt-3 text-xs font-medium text-slate-500">
          Theta Scribe · {formatPostDate(post.publishedAt)}
        </p>
      </div>
    </Link>
  );
}
