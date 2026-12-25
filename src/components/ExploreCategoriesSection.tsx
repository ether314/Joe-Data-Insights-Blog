import type { CSSProperties } from "react";
import Link from "@/components/Link";
import type { Category } from "@/types/post";
import { categorySlug } from "@/types/post";
import { CATEGORY_THEMES } from "@/lib/category-themes";

export interface Desk {
  category: Category;
  count: number;
  latest?: { slug: string; title: string };
}

/** Tiles per row of the wide-screen map, biggest desks first; the last row takes any extra. */
const ROW_SIZES = [2, 3, 4, 5];

/**
 * Added to every story count before sizing, so the smallest desk still has room
 * for a headline. A bigger desk still always gets the bigger tile.
 */
const WEIGHT_FLOOR = 8;

const tileWeight = (desk: Desk) => desk.count + WEIGHT_FLOOR;

const totalWeight = (desks: Desk[]) => desks.reduce((sum, desk) => sum + tileWeight(desk), 0);

/** A row's height follows its total weight and a tile's width its share of the row. */
function toRows(desks: Desk[]): Desk[][] {
  const sorted = [...desks].sort((a, b) => b.count - a.count);
  return ROW_SIZES.map((size, row) => {
    const start = ROW_SIZES.slice(0, row).reduce((sum, n) => sum + n, 0);
    const end = row === ROW_SIZES.length - 1 ? sorted.length : start + size;
    return sorted.slice(start, end);
  }).filter((row) => row.length > 0);
}

function DeskTile({ desk, largest }: { desk: Desk; largest: number }) {
  const { category, count, latest } = desk;

  return (
    <div
      className="desk-tile"
      data-desk={categorySlug(category)}
      style={
        {
          "--desk": CATEGORY_THEMES[category].accent,
          "--weight": tileWeight(desk),
        } as CSSProperties
      }
    >
      <p className="flex items-baseline gap-1.5">
        <span className="desk-count">{count}</span>
        <span className="text-xs font-medium text-slate-300">
          {count === 1 ? "story" : "stories"}
        </span>
      </p>
      <h3 className="mt-1 text-base font-bold leading-snug text-white">
        <Link href={`/category/${categorySlug(category)}`} className="desk-link">
          {category}
        </Link>
      </h3>
      <span className="desk-share" aria-hidden>
        <span style={{ width: `${(count / largest) * 100}%` }} />
      </span>
      {latest && (
        <Link href={`/blog/${latest.slug}`} className="desk-headline line-clamp-3">
          {latest.title}
        </Link>
      )}
    </div>
  );
}

export function ExploreCategoriesSection({ desks }: { desks: Desk[] }) {
  const largest = Math.max(1, ...desks.map((desk) => desk.count));

  return (
    <section id="categories" className="bg-band py-12 sm:py-16">
      <div className="site-container">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Browse topics
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              Explore by Category
            </h2>
            <p className="mt-3 max-w-xl text-slate-300">
              Each desk shows how many stories it holds. Open a desk for its collection, or its
              headline for the newest piece.
            </p>
          </div>
          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300 sm:self-auto"
          >
            View all categories
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="topic-map" style={{ "--map-weight": totalWeight(desks) } as CSSProperties}>
          {toRows(desks).map((row) => (
            <div
              key={row[0].category}
              className="topic-map-row"
              style={
                {
                  "--row-weight": totalWeight(row),
                } as CSSProperties
              }
            >
              {row.map((desk) => (
                <DeskTile key={desk.category} desk={desk} largest={largest} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
